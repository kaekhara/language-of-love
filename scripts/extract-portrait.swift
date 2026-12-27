import Foundation
import CoreGraphics
import ImageIO
import Vision

struct Rng {
    var state: UInt32
    init(seed: UInt32 = 20261227) { self.state = seed }
    mutating func next() -> Double {
        state = state &+ 0x6D2B79F5
        var t = state
        t = (t ^ (t >> 15)) &* (t | 1)
        t ^= t &+ ((t ^ (t >> 7)) &* (t | 61))
        return Double(t ^ (t >> 14)) / 4294967296.0
    }
}

struct SamplePoint {
    var x: Float
    var y: Float
    var z: Float
    var r: UInt8
    var g: UInt8
    var b: UInt8
    var scaleH: UInt8
    var bright: UInt8
    var order: UInt8 // bit 7 (0x80) = back hemisphere, bits 0..6 = morph stagger
}

func clamp01(_ v: Double) -> Double { max(0.0, min(1.0, v)) }
func lerp(_ a: Double, _ b: Double, _ t: Double) -> Double { a + (b - a) * t }

func loadCGImage(path: String) -> CGImage {
    let url = URL(fileURLWithPath: path)
    guard let src = CGImageSourceCreateWithURL(url as CFURL, nil),
          let img = CGImageSourceCreateImageAtIndex(src, 0, nil) else {
        fatalError("Failed to load image at \(path)")
    }
    return img
}

func renderRGBA(img: CGImage, w: Int, h: Int) -> [UInt8] {
    var bytes = [UInt8](repeating: 0, count: w * h * 4)
    let cs = CGColorSpaceCreateDeviceRGB()
    let ctx = CGContext(
        data: &bytes,
        width: w,
        height: h,
        bitsPerComponent: 8,
        bytesPerRow: w * 4,
        space: cs,
        bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue
    )!
    ctx.interpolationQuality = .high
    ctx.draw(img, in: CGRect(x: 0, y: 0, width: w, height: h))
    return bytes
}

func extractMask(img: CGImage, w: Int, h: Int) -> [Float] {
    let handler = VNImageRequestHandler(cgImage: img, options: [:])
    let req = VNGeneratePersonSegmentationRequest()
    req.qualityLevel = .accurate
    req.outputPixelFormat = kCVPixelFormatType_OneComponent8

    try! handler.perform([req])
    guard let obs = req.results?.first else {
        fatalError("No person segmentation result")
    }
    let pb = obs.pixelBuffer
    CVPixelBufferLockBaseAddress(pb, .readOnly)
    defer { CVPixelBufferUnlockBaseAddress(pb, .readOnly) }

    let mw = CVPixelBufferGetWidth(pb)
    let mh = CVPixelBufferGetHeight(pb)
    let bpr = CVPixelBufferGetBytesPerRow(pb)
    let base = CVPixelBufferGetBaseAddress(pb)!.assumingMemoryBound(to: UInt8.self)

    var mask = [Float](repeating: 0, count: w * h)
    for y in 0..<h {
        let fy = (Double(y) + 0.5) / Double(h) * Double(mh) - 0.5
        let y0 = max(0, min(mh - 1, Int(floor(fy))))
        let y1 = min(mh - 1, y0 + 1)
        let wy = Float(max(0.0, min(1.0, fy - Double(y0))))
        for x in 0..<w {
            let fx = (Double(x) + 0.5) / Double(w) * Double(mw) - 0.5
            let x0 = max(0, min(mw - 1, Int(floor(fx))))
            let x1 = min(mw - 1, x0 + 1)
            let wx = Float(max(0.0, min(1.0, fx - Double(x0))))

            let v00 = Float(base[y0 * bpr + x0]) / 255.0
            let v10 = Float(base[y0 * bpr + x1]) / 255.0
            let v01 = Float(base[y1 * bpr + x0]) / 255.0
            let v11 = Float(base[y1 * bpr + x1]) / 255.0

            let top = v00 + (v10 - v00) * wx
            let bot = v01 + (v11 - v01) * wx
            mask[y * w + x] = top + (bot - top) * wy
        }
    }
    return mask
}

struct FaceData {
    var box: CGRect
    var noseCenter: CGPoint
    var eyeCenter: CGPoint
    var darkMask: [Float]     // pupils, lashes, brows, mouth interior -> keep dark for likeness!
    var lipMask: [Float]      // warm rose-tinted smile highlight
    var glassesAvoid: [Float] // exclude pupil interior from glasses rim glow
}

func polygonPoints(_ region: VNFaceLandmarkRegion2D?, bb: CGRect, w: Int, h: Int) -> [CGPoint] {
    guard let r = region else { return [] }
    return r.normalizedPoints.map { p in
        CGPoint(
            x: (bb.minX + p.x * bb.width) * Double(w),
            y: (1.0 - (bb.minY + p.y * bb.height)) * Double(h)
        )
    }
}

func paintDisc(_ buf: inout [Float], w: Int, h: Int, cx: Double, cy: Double, radius: Double, val: Float) {
    let minX = max(0, Int(floor(cx - radius)))
    let maxX = min(w - 1, Int(ceil(cx + radius)))
    let minY = max(0, Int(floor(cy - radius)))
    let maxY = min(h - 1, Int(ceil(cy + radius)))
    let r2 = radius * radius
    for y in minY...maxY {
        let dy = Double(y) - cy
        for x in minX...maxX {
            let dx = Double(x) - cx
            let d2 = dx * dx + dy * dy
            if d2 <= r2 {
                let falloff = Float(1.0 - d2 / (r2 + 0.001))
                let idx = y * w + x
                buf[idx] = max(buf[idx], val * min(1.0, falloff * 1.6))
            }
        }
    }
}

func paintStroke(_ buf: inout [Float], w: Int, h: Int, pts: [CGPoint], closed: Bool, radius: Double, val: Float) {
    guard pts.count >= 2 else { return }
    let count = closed ? pts.count : pts.count - 1
    for i in 0..<count {
        let a = pts[i]
        let b = pts[(i + 1) % pts.count]
        let dist = hypot(b.x - a.x, b.y - a.y)
        let steps = max(1, Int(ceil(dist / max(1.0, radius * 0.45))))
        for s in 0...steps {
            let t = Double(s) / Double(steps)
            paintDisc(&buf, w: w, h: h, cx: lerp(a.x, b.x, t), cy: lerp(a.y, b.y, t), radius: radius, val: val)
        }
    }
}

func detectFaceData(img: CGImage, w: Int, h: Int) -> FaceData {
    let handler = VNImageRequestHandler(cgImage: img, options: [:])
    let req = VNDetectFaceLandmarksRequest()
    try! handler.perform([req])

    var darkMask = [Float](repeating: 0, count: w * h)
    var lipMask = [Float](repeating: 0, count: w * h)
    var glassesAvoid = [Float](repeating: 0, count: w * h)

    guard let face = req.results?.first else {
        return FaceData(
            box: CGRect(x: Double(w) * 0.3, y: Double(h) * 0.35, width: Double(w) * 0.38, height: Double(h) * 0.28),
            noseCenter: CGPoint(x: Double(w) * 0.45, y: Double(h) * 0.48),
            eyeCenter: CGPoint(x: Double(w) * 0.45, y: Double(h) * 0.45),
            darkMask: darkMask,
            lipMask: lipMask,
            glassesAvoid: glassesAvoid
        )
    }

    let bb = face.boundingBox
    let faceRect = CGRect(
        x: bb.minX * Double(w),
        y: (1.0 - bb.maxY) * Double(h),
        width: bb.width * Double(w),
        height: bb.height * Double(h)
    )
    var noseCenter = CGPoint(x: faceRect.midX, y: faceRect.midY)
    var eyeCenter = CGPoint(x: faceRect.midX, y: faceRect.minY + faceRect.height * 0.36)

    if let lm = face.landmarks {
        let lEye = polygonPoints(lm.leftEye, bb: bb, w: w, h: h)
        let rEye = polygonPoints(lm.rightEye, bb: bb, w: w, h: h)
        let lPup = polygonPoints(lm.leftPupil, bb: bb, w: w, h: h)
        let rPup = polygonPoints(lm.rightPupil, bb: bb, w: w, h: h)
        let lBrow = polygonPoints(lm.leftEyebrow, bb: bb, w: w, h: h)
        let rBrow = polygonPoints(lm.rightEyebrow, bb: bb, w: w, h: h)
        let oLips = polygonPoints(lm.outerLips, bb: bb, w: w, h: h)
        let iLips = polygonPoints(lm.innerLips, bb: bb, w: w, h: h)
        let nose = polygonPoints(lm.nose, bb: bb, w: w, h: h)

        // Keep pupils, eyelashes, brows, and inner mouth interior dark so likeness reads immediately
        paintStroke(&darkMask, w: w, h: h, pts: lEye, closed: true, radius: 5.5, val: 0.92)
        paintStroke(&darkMask, w: w, h: h, pts: rEye, closed: true, radius: 5.5, val: 0.92)
        for p in lPup { paintDisc(&darkMask, w: w, h: h, cx: p.x, cy: p.y, radius: 8.5, val: 1.0) }
        for p in rPup { paintDisc(&darkMask, w: w, h: h, cx: p.x, cy: p.y, radius: 8.5, val: 1.0) }
        paintStroke(&darkMask, w: w, h: h, pts: lBrow, closed: false, radius: 6.5, val: 0.78)
        paintStroke(&darkMask, w: w, h: h, pts: rBrow, closed: false, radius: 6.5, val: 0.78)
        paintStroke(&darkMask, w: w, h: h, pts: iLips, closed: true, radius: 3.5, val: 0.55)

        // Avoid placing bright glasses-edge words directly inside her eyes
        for p in lEye { paintDisc(&glassesAvoid, w: w, h: h, cx: p.x, cy: p.y, radius: 13.0, val: 1.0) }
        for p in rEye { paintDisc(&glassesAvoid, w: w, h: h, cx: p.x, cy: p.y, radius: 13.0, val: 1.0) }
        for p in lPup { paintDisc(&glassesAvoid, w: w, h: h, cx: p.x, cy: p.y, radius: 15.0, val: 1.0) }
        for p in rPup { paintDisc(&glassesAvoid, w: w, h: h, cx: p.x, cy: p.y, radius: 15.0, val: 1.0) }

        // Soft warm rose tint on lips
        paintStroke(&lipMask, w: w, h: h, pts: oLips, closed: true, radius: 5.5, val: 1.0)

        if !nose.isEmpty {
            let sx = nose.reduce(0.0) { $0 + $1.x } / Double(nose.count)
            let sy = nose.reduce(0.0) { $0 + $1.y } / Double(nose.count)
            noseCenter = CGPoint(x: sx, y: sy)
        }
        if !lEye.isEmpty && !rEye.isEmpty {
            let all = lEye + rEye
            let sx = all.reduce(0.0) { $0 + $1.x } / Double(all.count)
            let sy = all.reduce(0.0) { $0 + $1.y } / Double(all.count)
            eyeCenter = CGPoint(x: sx, y: sy)
        }
    }

    return FaceData(
        box: faceRect,
        noseCenter: noseCenter,
        eyeCenter: eyeCenter,
        darkMask: darkMask,
        lipMask: lipMask,
        glassesAvoid: glassesAvoid
    )
}

func stylizeFrontColor(
    r: Double, g: Double, b: Double, l: Double,
    inFace: Bool, lipFactor: Double, isContour: Bool, rng: inout Rng
) -> (UInt8, UInt8, UInt8) {
    let isRedShirt = (r - max(g, b)) > 0.16 && r > 0.30
    let isWarmHair = r > 0.44 && g > 0.32 && b < r - 0.07 && !inFace

    var tr = r
    var tg = g
    var tb = b

    if lipFactor > 0.35 && inFace {
        // Soft natural rose-berry smile tint
        tr = lerp(r, 0.98, 0.45)
        tg = lerp(g, 0.42, 0.36)
        tb = lerp(b, 0.56, 0.42)
    } else if isRedShirt {
        // Luminous ruby-rose / magenta harmonizing with flower petals
        tr = lerp(r, 0.98, 0.52)
        tg = lerp(g, 0.22, 0.46)
        tb = lerp(b, 0.52, 0.62)
    } else if inFace {
        // Warm pearl-peach natural skin tone (preserves subtle photographic shading)
        tr = lerp(r, 1.0, 0.22)
        tg = lerp(g, 0.84, 0.16)
        tb = lerp(b, 0.82, 0.18)
    } else if isWarmHair {
        // Radiant champagne-gold wavy hair
        tr = lerp(r, 1.0, 0.36)
        tg = lerp(g, 0.87, 0.28)
        tb = lerp(b, 0.68, 0.20)
    } else {
        tr = lerp(r, 0.95, 0.20)
        tg = lerp(g, 0.72, 0.16)
        tb = lerp(b, 0.78, 0.22)
    }

    if isContour {
        let lift = l < 0.28 ? 0.28 : 0.14
        tr = min(1.0, tr + lift)
        tg = min(1.0, tg + lift * 0.86)
        tb = min(1.0, tb + lift * 0.90)
    }

    // Tiny subtle sparkle variation for living shimmer
    let j = (rng.next() - 0.5) * 0.04
    return (
        UInt8(clamp01(tr + j) * 255.0),
        UInt8(clamp01(tg + j) * 255.0),
        UInt8(clamp01(tb + j) * 255.0)
    )
}

func makeOrderByte(stagger01: Double, isBack: Bool) -> UInt8 {
    let s = UInt8(clamp01(stagger01) * 127.0)
    return isBack ? (128 | s) : s
}

func weightedPick(_ cdf: [Double], total: Double, rng: inout Rng) -> Int {
    let target = rng.next() * total
    var lo = 0
    var hi = cdf.count - 1
    while lo < hi {
        let mid = (lo + hi) >> 1
        if cdf[mid] < target { lo = mid + 1 } else { hi = mid }
    }
    return lo
}

// ---------- Main ----------
let inputPath = "/Users/beibarysyermakhan/.gemini/antigravity/brain/093449e0-f74f-4d9b-9d3d-2e6c56b965b0/.user_uploaded/media_1798365382655_227e5214.jpg"
let outBinPath = "/Users/beibarysyermakhan/.gemini/antigravity/scratch/language-of-love/public/portrait.bin"
try? FileManager.default.createDirectory(atPath: "/Users/beibarysyermakhan/.gemini/antigravity/scratch/language-of-love/public", withIntermediateDirectories: true)

let img = loadCGImage(path: inputPath)
let w = img.width
let h = img.height
let rgba = renderRGBA(img: img, w: w, h: h)
var mask = extractMask(img: img, w: w, h: h)
let face = detectFaceData(img: img, w: w, h: h)

// Smoothly fade out lower table/ferns below her crossed arms
let softCutStart = Double(h) * 0.795
let softCutEnd = Double(h) * 0.855
for y in 0..<h {
    let yf = Double(y)
    if yf > softCutStart {
        let fade = Float(clamp01(1.0 - (yf - softCutStart) / (softCutEnd - softCutStart)))
        for x in 0..<w { mask[y * w + x] *= fade }
    }
}

// Tight subject bounding box
var minX = w, maxX = 0, minY = h, maxY = 0
for y in 0..<h {
    for x in 0..<w {
        if mask[y * w + x] > 0.35 {
            if x < minX { minX = x }
            if x > maxX { maxX = x }
            if y < minY { minY = y }
            if y > maxY { maxY = y }
        }
    }
}
let padX = max(10, Int(Double(maxX - minX) * 0.04))
let padY = max(10, Int(Double(maxY - minY) * 0.035))
minX = max(0, minX - padX)
maxX = min(w - 1, maxX + padX)
minY = max(0, minY - padY)
maxY = min(h - 1, maxY + padY)
let cw = maxX - minX + 1
let ch = maxY - minY + 1
print("[portrait] Crop: (\(minX),\(minY)) \(cw)x\(ch), face: \(face.box)")

// Luminance + Sobel edge magnitude
var lum = [Float](repeating: 0, count: w * h)
for i in 0..<(w * h) {
    let r = Float(rgba[i * 4 + 0]) / 255.0
    let g = Float(rgba[i * 4 + 1]) / 255.0
    let b = Float(rgba[i * 4 + 2]) / 255.0
    lum[i] = 0.299 * r + 0.587 * g + 0.114 * b
}

var edge = [Float](repeating: 0, count: w * h)
for y in 1..<(h - 1) {
    for x in 1..<(w - 1) {
        let tl = lum[(y - 1) * w + (x - 1)]
        let tc = lum[(y - 1) * w + x]
        let tr = lum[(y - 1) * w + (x + 1)]
        let ml = lum[y * w + (x - 1)]
        let mr = lum[y * w + (x + 1)]
        let bl = lum[(y + 1) * w + (x - 1)]
        let bc = lum[(y + 1) * w + x]
        let br = lum[(y + 1) * w + (x + 1)]
        let gx = -tl + tr - 2 * ml + 2 * mr - bl + br
        let gy = -tl - 2 * tc - tr + bl + 2 * bc + br
        edge[y * w + x] = min(1.0, sqrt(gx * gx + gy * gy))
    }
}

let portraitH = 5.0
let portraitW = portraitH * (Double(cw) / Double(ch))

// Head ellipsoid center & radii in world coords (used for both front relief & true 3D back/side hair volume)
let headCx = ((face.noseCenter.x - Double(minX)) / Double(cw) - 0.5) * portraitW
let headCy = (0.5 - (face.eyeCenter.y - Double(minY)) / Double(ch)) * portraitH + 0.18
let headRx = (face.box.width * 0.68 / Double(cw)) * portraitW
let headRy = (face.box.height * 0.78 / Double(ch)) * portraitH

func frontDepth(px: Double, py: Double, l: Double, inFace: Bool) -> Double {
    let wx = ((px - Double(minX)) / Double(cw) - 0.5) * portraitW
    let wy = (0.5 - (py - Double(minY)) / Double(ch)) * portraitH + 0.15

    // True 3D rounded head dome peaking at nose bridge
    let hdx = (wx - headCx) / max(0.4, headRx * 1.15)
    let hdy = (wy - headCy) / max(0.4, headRy * 1.12)
    let hr2 = hdx * hdx + hdy * hdy
    let headZ = hr2 < 1.0 ? sqrt(1.0 - hr2) * 0.72 : 0.0

    // Curved upper torso & shoulders wrapping cleanly into side profile
    let tx = ((px - Double(minX)) / Double(cw) - 0.5) * 2.0
    let torsoZ = max(0.0, 1.0 - tx * tx * 0.95) * 0.44

    // Hand under chin sits forward
    let chinY = face.box.maxY
    let inHandZone = (py > chinY - 22 && py < chinY + face.box.height * 0.78 && abs(px - face.box.midX) < face.box.width * 0.85)
    let handZ = inHandZone ? 0.24 : 0.0

    var z = max(headZ, torsoZ) + handZ * 0.55 + (l - 0.45) * 0.14
    if inFace { z += 0.10 }
    return max(-0.08, min(0.92, z))
}

let glassesBand = CGRect(
    x: face.box.minX - face.box.width * 0.10,
    y: face.box.minY + face.box.height * 0.22,
    width: face.box.width * 1.20,
    height: face.box.height * 0.34
)

let TOTAL = 32000
let FRONT_TONAL_COUNT = 16600   // stratified photographic tonal portrait
let FRONT_CONTOUR_COUNT = 4400  // sharp hair strands, glasses rim (outside eyes), fingers, necklace
let FRONT_RIM_COUNT = 1600      // luminous rose-champagne outline
let BACK_HAIR_COUNT = 4800      // true 3D wavy champagne-gold hair over back/sides of head
let BACK_TORSO_COUNT = 3600     // curved ruby-rose shoulders/back for complete 360° silhouette
// remaining 1,000 -> soft floating ambient halo

var rng = Rng(seed: 20261227)
var points = [SamplePoint]()
points.reserveCapacity(TOTAL)

// Build CDFs for front tonal & contour & rim
let nCrop = cw * ch
var toneCDF = [Double](repeating: 0, count: nCrop)
var contourCDF = [Double](repeating: 0, count: nCrop)
var rimCDF = [Double](repeating: 0, count: nCrop)
var toneTotal = 0.0
var contourTotal = 0.0
var rimTotal = 0.0

for cy in 0..<ch {
    let y = minY + cy
    let yArmFade = cy > Int(Double(ch) * 0.78) ? 0.42 : 1.0
    for cx in 0..<cw {
        let x = minX + cx
        let idx = y * w + x
        let ci = cy * cw + cx
        let m = Double(mask[idx])
        let l = Double(lum[idx])
        let e = Double(edge[idx])
        let dm = Double(face.darkMask[idx])
        let avoid = Double(face.glassesAvoid[idx])
        let pt = CGPoint(x: Double(x), y: Double(y))
        let inFace = face.box.insetBy(dx: -10, dy: -14).contains(pt)
        let inGlasses = glassesBand.contains(pt)

        // 1. Photographic tone weight: keep dark eyes/pupils/brows/mouth interior naturally dark!
        var tw = 0.0
        if m > 0.50 {
            let r = Double(rgba[idx * 4 + 0]) / 255.0
            let g = Double(rgba[idx * 4 + 1]) / 255.0
            let isRed = (r - max(g, Double(rgba[idx * 4 + 2]) / 255.0)) > 0.16 && r > 0.30
            let baseTone = inFace ? pow(max(0.02, l), 1.48) : pow(max(0.04, l), 1.22)
            let darkKeep = dm > 0.25 && l < 0.38 ? (1.0 - dm * 0.90) : 1.0
            let faceBoost = inFace ? 1.85 : (isRed ? 1.42 : 1.05)
            tw = baseTone * darkKeep * faceBoost * m * yArmFade
        }
        toneTotal += tw
        toneCDF[ci] = toneTotal

        // 2. Crisp contour weight (hair waves, fingers, pendant, glasses rims strictly OUTSIDE pupils!)
        var ew = 0.0
        if m > 0.40 {
            let darkBlock = dm > 0.35 ? 0.06 : 1.0
            var boost = inFace ? 1.8 : 1.15
            if inGlasses && avoid < 0.35 {
                // Fine glasses wire frame glint ONLY outside the eye/pupil region
                boost = 3.2
            } else if inGlasses && avoid >= 0.35 {
                boost = 0.08
            }
            ew = pow(max(0.0, e - 0.055), 1.35) * boost * darkBlock * m * yArmFade
        }
        contourTotal += ew
        contourCDF[ci] = contourTotal

        // 3. Silhouette rim
        var rw = 0.0
        if m > 0.16 && m < 0.86 {
            rw = max(0.0, 1.0 - abs(m - 0.5) * 1.7) * yArmFade
        }
        rimTotal += rw
        rimCDF[ci] = rimTotal
    }
}

print("[portrait] CDF totals — tone: \(Int(toneTotal)), contour: \(Int(contourTotal)), rim: \(Int(rimTotal))")

// Emit Front Tonal Portrait (crisp glowing skin/hair/shirt while keeping dark eyes/brows naturally dark!)
for _ in 0..<FRONT_TONAL_COUNT {
    let ci = weightedPick(toneCDF, total: toneTotal, rng: &rng)
    let cy = ci / cw
    let cx = ci % cw
    let x = minX + cx
    let y = minY + cy
    let idx = y * w + x

    let jx = (rng.next() - 0.5) * 0.75
    let jy = (rng.next() - 0.5) * 0.75
    let wx = ((Double(cx) + jx) / Double(cw) - 0.5) * portraitW
    let wy = (0.5 - (Double(cy) + jy) / Double(ch)) * portraitH + 0.15

    let r = Double(rgba[idx * 4 + 0]) / 255.0
    let g = Double(rgba[idx * 4 + 1]) / 255.0
    let b = Double(rgba[idx * 4 + 2]) / 255.0
    let l = Double(lum[idx])
    let dm = Double(face.darkMask[idx])
    let lip = Double(face.lipMask[idx])
    let pt = CGPoint(x: Double(x), y: Double(y))
    let inFace = face.box.insetBy(dx: -8, dy: -12).contains(pt)

    let wz = frontDepth(px: Double(x), py: Double(y), l: l, inFace: inFace)
    let (cr, cg, cb) = stylizeFrontColor(r: r, g: g, b: b, l: l, inFace: inFace, lipFactor: lip, isContour: false, rng: &rng)

    let scaleH = inFace ? (0.017 + rng.next() * 0.011) : (0.024 + rng.next() * 0.017)
    var bright = inFace ? (0.30 + pow(l, 1.1) * 0.44) : (0.22 + pow(l, 1.05) * 0.34)
    if dm > 0.25 && l < 0.38 { bright *= 0.16 }
    let normY = Double(cy) / Double(ch)
    let order = makeOrderByte(stagger01: normY * 0.55 + rng.next() * 0.45, isBack: false)

    points.append(SamplePoint(
        x: Float(wx), y: Float(wy), z: Float(wz),
        r: cr, g: cg, b: cb,
        scaleH: UInt8(clamp01((scaleH - 0.008) / 0.068) * 255.0),
        bright: UInt8(clamp01(bright) * 255.0),
        order: order
    ))
}

// Emit Front Crisp Contours (glasses rim outside eyes, hair waves, hand fingers, smile line, necklace)
for _ in 0..<FRONT_CONTOUR_COUNT {
    let ci = weightedPick(contourCDF, total: contourTotal, rng: &rng)
    let cy = ci / cw
    let cx = ci % cw
    let x = minX + cx
    let y = minY + cy
    let idx = y * w + x

    let wx = ((Double(cx) + (rng.next() - 0.5) * 0.5) / Double(cw) - 0.5) * portraitW
    let wy = (0.5 - (Double(cy) + (rng.next() - 0.5) * 0.5) / Double(ch)) * portraitH + 0.15

    let r = Double(rgba[idx * 4 + 0]) / 255.0
    let g = Double(rgba[idx * 4 + 1]) / 255.0
    let b = Double(rgba[idx * 4 + 2]) / 255.0
    let l = Double(lum[idx])
    let lip = Double(face.lipMask[idx])
    let pt = CGPoint(x: Double(x), y: Double(y))
    let inFace = face.box.insetBy(dx: -8, dy: -12).contains(pt)

    let wz = frontDepth(px: Double(x), py: Double(y), l: l, inFace: inFace) + (inFace ? 0.025 : 0.01)
    let (cr, cg, cb) = stylizeFrontColor(r: r, g: g, b: b, l: l, inFace: inFace, lipFactor: lip, isContour: true, rng: &rng)

    let scaleH = inFace ? (0.015 + rng.next() * 0.009) : (0.021 + rng.next() * 0.013)
    let bright = inFace ? (0.54 + rng.next() * 0.24) : (0.44 + rng.next() * 0.22)
    let order = makeOrderByte(stagger01: (Double(cy) / Double(ch)) * 0.55 + rng.next() * 0.45, isBack: false)

    points.append(SamplePoint(
        x: Float(wx), y: Float(wy), z: Float(wz),
        r: cr, g: cg, b: cb,
        scaleH: UInt8(clamp01((scaleH - 0.008) / 0.068) * 255.0),
        bright: UInt8(clamp01(bright) * 255.0),
        order: order
    ))
}

// Emit Luminous Silhouette Rim
for _ in 0..<FRONT_RIM_COUNT {
    let ci = weightedPick(rimCDF, total: rimTotal, rng: &rng)
    let cy = ci / cw
    let cx = ci % cw
    let wx = ((Double(cx) + (rng.next() - 0.5) * 0.8) / Double(cw) - 0.5) * portraitW
    let wy = (0.5 - (Double(cy) + (rng.next() - 0.5) * 0.8) / Double(ch)) * portraitH + 0.15
    let wz = (rng.next() - 0.5) * 0.24

    points.append(SamplePoint(
        x: Float(wx), y: Float(wy), z: Float(wz),
        r: UInt8(lerp(248, 255, rng.next())),
        g: UInt8(lerp(195, 226, rng.next())),
        b: UInt8(lerp(212, 238, rng.next())),
        scaleH: UInt8(clamp01((0.024 + rng.next() * 0.014 - 0.008) / 0.068) * 255.0),
        bright: UInt8((0.56 + rng.next() * 0.24) * 255.0),
        order: makeOrderByte(stagger01: rng.next(), isBack: false)
    ))
}

// Emit True 3D Back & Side Shell directly mirroring her ACTUAL segmented silhouette (zero boxy edges!)
let BACK_SHELL_COUNT = BACK_HAIR_COUNT + BACK_TORSO_COUNT
for _ in 0..<BACK_SHELL_COUNT {
    let ci = weightedPick(toneCDF, total: toneTotal, rng: &rng)
    let cy = ci / cw
    let cx = ci % cw
    let x = minX + cx
    let y = minY + cy
    let idx = y * w + x

    let wx = ((Double(cx) + (rng.next() - 0.5) * 0.9) / Double(cw) - 0.5) * portraitW
    let wy = (0.5 - (Double(cy) + (rng.next() - 0.5) * 0.9) / Double(ch)) * portraitH + 0.15
    let l = Double(lum[idx])
    let rSrc = Double(rgba[idx * 4 + 0]) / 255.0
    let gSrc = Double(rgba[idx * 4 + 1]) / 255.0
    let bSrc = Double(rgba[idx * 4 + 2]) / 255.0

    // Mirror her real curved 3D depth seamlessly into the back hemisphere
    let frontZ = frontDepth(px: Double(x), py: Double(y), l: l, inFace: false)
    // Add gentle wavy volume along hair on back of head
    let normY = Double(cy) / Double(ch)
    // Organic wavy hair ends curving naturally across the upper back instead of a flat horizontal line
    let hairEdge = 0.56 + sin(wx * 3.6 + 0.6) * 0.065 + cos(wx * 6.8) * 0.028
    let hairBlend = clamp01((hairEdge + 0.06 - normY) / 0.12)
    let wave = sin(wy * 7.2 + wx * 4.5) * 0.06 * hairBlend
    let wz = -frontZ * 0.92 + wave - 0.06

    let wMix = rng.next()
    let hairR = lerp(238, 255, wMix)
    let hairG = lerp(196, 226, wMix) - normY * 28.0
    let hairB = lerp(136, 188, normY * 1.1)
    let hairBright = 0.30 + sin(wy * 9.0 + wx * 3.8) * 0.08 + rng.next() * 0.14

    let cMix = rng.next()
    let shirtR = (rSrc - max(gSrc, bSrc)) > 0.12 || normY < 0.80 ? lerp(210, 252, cMix) : 240.0
    let shirtG = (rSrc - max(gSrc, bSrc)) > 0.12 || normY < 0.80 ? lerp(48, 102, cMix) : 186.0
    let shirtB = (rSrc - max(gSrc, bSrc)) > 0.12 || normY < 0.80 ? lerp(108, 162, cMix) : 198.0
    let shirtBright = 0.24 + (1.0 - normY * 0.4) * 0.18 + rng.next() * 0.12

    let cr = lerp(shirtR, hairR, hairBlend)
    let cg = lerp(shirtG, hairG, hairBlend)
    let cb = lerp(shirtB, hairB, hairBlend)
    let bright = lerp(shirtBright, hairBright, hairBlend)

    points.append(SamplePoint(
        x: Float(wx), y: Float(wy), z: Float(wz),
        r: UInt8(max(0, min(255, cr))),
        g: UInt8(max(0, min(255, cg))),
        b: UInt8(max(0, min(255, cb))),
        scaleH: UInt8(clamp01((0.025 + rng.next() * 0.017 - 0.008) / 0.068) * 255.0),
        bright: UInt8(clamp01(bright) * 255.0),
        order: makeOrderByte(stagger01: rng.next(), isBack: true)
    ))
}

// Remaining 1,000 points: delicate floating blush/gold 3D halo encircling her
while points.count < TOTAL {
    let theta = rng.next() * Double.pi * 2.0
    let phi = acos(2.0 * rng.next() - 1.0)
    let rad = 2.6 + rng.next() * 2.0
    let wx = rad * sin(phi) * cos(theta)
    let wy = rad * cos(phi) * 0.95 + 0.15
    let wz = rad * sin(phi) * sin(theta)
    let warm = rng.next() < 0.45

    points.append(SamplePoint(
        x: Float(wx), y: Float(wy), z: Float(wz),
        r: warm ? 253 : 244,
        g: warm ? 230 : 114,
        b: warm ? 138 : 182,
        scaleH: UInt8(clamp01((0.032 + rng.next() * 0.028 - 0.008) / 0.068) * 255.0),
        bright: UInt8((0.20 + rng.next() * 0.24) * 255.0),
        order: makeOrderByte(stagger01: rng.next(), isBack: wz < 0)
    ))
}

// Write 12-byte packed binary records (32,000 * 12 = 384,000 bytes)
var data = Data(capacity: TOTAL * 12)
func appendI16(_ v: Float) {
    let iv = Int16(max(-32767, min(32767, Int(round(v * 4096.0)))))
    var le = iv.littleEndian
    withUnsafeBytes(of: &le) { data.append(contentsOf: $0) }
}
for p in points {
    appendI16(p.x)
    appendI16(p.y)
    appendI16(p.z)
    data.append(p.r)
    data.append(p.g)
    data.append(p.b)
    data.append(p.scaleH)
    data.append(p.bright)
    data.append(p.order)
}

try! data.write(to: URL(fileURLWithPath: outBinPath))
print("[portrait] Wrote \(points.count) 3D points (\(data.count) bytes) -> \(outBinPath)")
