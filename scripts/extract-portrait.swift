import Foundation
import CoreGraphics
import ImageIO
import Vision
import AppKit

// Deterministic Mulberry32 PRNG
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
    var order: UInt8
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

    // Bilinear resample mask to (w, h)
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

struct FaceInfo {
    var box: CGRect // top-down pixel coordinates
    var landmarkMask: [Float] // boost mask around eyes, brows, nose, lips, contour
    var noseCenter: CGPoint
}

func detectFace(img: CGImage, w: Int, h: Int) -> FaceInfo {
    let handler = VNImageRequestHandler(cgImage: img, options: [:])
    let req = VNDetectFaceLandmarksRequest()
    try! handler.perform([req])

    var lmMask = [Float](repeating: 0, count: w * h)
    guard let face = req.results?.first else {
        print("[portrait] Warning: no face detected, using fallback box")
        return FaceInfo(
            box: CGRect(x: Double(w) * 0.3, y: Double(h) * 0.35, width: Double(w) * 0.38, height: Double(h) * 0.28),
            landmarkMask: lmMask,
            noseCenter: CGPoint(x: Double(w) * 0.45, y: Double(h) * 0.48)
        )
    }

    let bb = face.boundingBox
    let fx = bb.minX * Double(w)
    let fy = (1.0 - bb.maxY) * Double(h)
    let fw = bb.width * Double(w)
    let fh = bb.height * Double(h)
    let faceRect = CGRect(x: fx, y: fy, width: fw, height: fh)

    var nosePt = CGPoint(x: faceRect.midX, y: faceRect.midY)

    let drawCurve = { (region: VNFaceLandmarkRegion2D?, radius: Int, strength: Float) in
        guard let region = region else { return }
        let pts = region.normalizedPoints
        if pts.isEmpty { return }
        for p in pts {
            let nx = bb.minX + p.x * bb.width
            let ny = bb.minY + p.y * bb.height
            let px = Int(round(nx * Double(w)))
            let py = Int(round((1.0 - ny) * Double(h)))
            for dy in -radius...radius {
                for dx in -radius...radius {
                    let tx = px + dx
                    let ty = py + dy
                    if tx >= 0 && tx < w && ty >= 0 && ty < h {
                        let d2 = Float(dx * dx + dy * dy)
                        let r2 = Float(radius * radius)
                        if d2 <= r2 {
                            let val = strength * (1.0 - d2 / (r2 + 0.001))
                            let idx = ty * w + tx
                            lmMask[idx] = max(lmMask[idx], val)
                        }
                    }
                }
            }
        }
    }

    if let lm = face.landmarks {
        drawCurve(lm.leftEye, 6, 1.0)
        drawCurve(lm.rightEye, 6, 1.0)
        drawCurve(lm.leftPupil, 5, 1.0)
        drawCurve(lm.rightPupil, 5, 1.0)
        drawCurve(lm.leftEyebrow, 6, 0.9)
        drawCurve(lm.rightEyebrow, 6, 0.9)
        drawCurve(lm.outerLips, 6, 1.0)
        drawCurve(lm.innerLips, 4, 0.95)
        drawCurve(lm.nose, 5, 0.85)
        drawCurve(lm.noseCrest, 5, 0.8)
        drawCurve(lm.faceContour, 7, 0.85)

        if let nose = lm.nose, let first = nose.normalizedPoints.first {
            nosePt = CGPoint(
                x: (bb.minX + first.x * bb.width) * Double(w),
                y: (1.0 - (bb.minY + first.y * bb.height)) * Double(h)
            )
        }
    }

    return FaceInfo(box: faceRect, landmarkMask: lmMask, noseCenter: nosePt)
}

func saveDebugPNG(rgba: [UInt8], mask: [Float], edge: [Float], crop: CGRect, w: Int, h: Int, outPath: String) {
    var out = [UInt8](repeating: 0, count: w * h * 4)
    for y in 0..<h {
        for x in 0..<w {
            let idx = y * w + x
            let m = mask[idx]
            let e = min(1.0, edge[idx] * 2.2)
            let r = Double(rgba[idx * 4 + 0])
            let g = Double(rgba[idx * 4 + 1])
            let b = Double(rgba[idx * 4 + 2])
            let inCrop = x >= Int(crop.minX) && x <= Int(crop.maxX) && y >= Int(crop.minY) && y <= Int(crop.maxY)
            let factor = inCrop ? Double(m) : Double(m) * 0.18
            out[idx * 4 + 0] = UInt8(min(255, r * factor + Double(e) * 120.0 * Double(m)))
            out[idx * 4 + 1] = UInt8(min(255, g * factor + Double(e) * 60.0 * Double(m)))
            out[idx * 4 + 2] = UInt8(min(255, b * factor + Double(e) * 100.0 * Double(m)))
            out[idx * 4 + 3] = 255
        }
    }
    let cs = CGColorSpaceCreateDeviceRGB()
    let ctx = CGContext(data: &out, width: w, height: h, bitsPerComponent: 8, bytesPerRow: w * 4, space: cs, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
    let outImg = ctx.makeImage()!
    let url = URL(fileURLWithPath: outPath)
    let dest = CGImageDestinationCreateWithURL(url as CFURL, "public.png" as CFString, 1, nil)!
    CGImageDestinationAddImage(dest, outImg, nil)
    CGImageDestinationFinalize(dest)
}

func weightedPick(_ weights: [Double], total: Double, rng: inout Rng) -> Int {
    let target = rng.next() * total
    var lo = 0
    var hi = weights.count - 1
    while lo < hi {
        let mid = (lo + hi) >> 1
        if weights[mid] < target {
            lo = mid + 1
        } else {
            hi = mid
        }
    }
    return lo
}

// ---------- Main ----------
let inputPath = "/Users/beibarysyermakhan/.gemini/antigravity/brain/093449e0-f74f-4d9b-9d3d-2e6c56b965b0/.user_uploaded/media_1798365382655_227e5214.jpg"
let outBinPath = "/Users/beibarysyermakhan/.gemini/antigravity/scratch/language-of-love/public/portrait.bin"
let debugDir = "/Users/beibarysyermakhan/.gemini/antigravity/scratch/language-of-love/output/portrait-debug"
try? FileManager.default.createDirectory(atPath: debugDir, withIntermediateDirectories: true)
try? FileManager.default.createDirectory(atPath: "/Users/beibarysyermakhan/.gemini/antigravity/scratch/language-of-love/public", withIntermediateDirectories: true)

let img = loadCGImage(path: inputPath)
let w = img.width
let h = img.height
print("[portrait] Loaded image \(w)x\(h)")

let rgba = renderRGBA(img: img, w: w, h: h)
var mask = extractMask(img: img, w: w, h: h)
let face = detectFace(img: img, w: w, h: h)
print("[portrait] Face box: \(face.box)")

// Trim lower table/fern clutter below her crossed arm (~86.5% height) with soft vertical fade
let softCutStart = Double(h) * 0.805
let softCutEnd = Double(h) * 0.862
for y in 0..<h {
    let yf = Double(y)
    if yf > softCutStart {
        let fade = Float(clamp01(1.0 - (yf - softCutStart) / (softCutEnd - softCutStart)))
        for x in 0..<w {
            mask[y * w + x] *= fade
        }
    }
}

// Compute tight subject crop box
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
let padX = max(12, Int(Double(maxX - minX) * 0.05))
let padY = max(12, Int(Double(maxY - minY) * 0.04))
minX = max(0, minX - padX)
maxX = min(w - 1, maxX + padX)
minY = max(0, minY - padY)
maxY = min(h - 1, maxY + padY)
let cropRect = CGRect(x: minX, y: minY, width: maxX - minX, height: maxY - minY)
print("[portrait] Crop box: \(cropRect)")

// Compute luminance & Sobel edge magnitude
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

saveDebugPNG(rgba: rgba, mask: mask, edge: edge, crop: cropRect, w: w, h: h, outPath: "\(debugDir)/cutout_check.png")
print("[portrait] Saved cutout_check.png")

// Build prefix-sum CDFs over cropped region for importance sampling
let cw = Int(cropRect.width) + 1
let ch = Int(cropRect.height) + 1
let nCrop = cw * ch

var edgeCDF = [Double](repeating: 0, count: nCrop)
var fillCDF = [Double](repeating: 0, count: nCrop)
var rimCDF = [Double](repeating: 0, count: nCrop)

var edgeTotal = 0.0
var fillTotal = 0.0
var rimTotal = 0.0

// Glasses region sits tightly over upper-mid face box
let glassesRect = CGRect(
    x: face.box.minX - face.box.width * 0.12,
    y: face.box.minY + face.box.height * 0.20,
    width: face.box.width * 1.24,
    height: face.box.height * 0.36
)

for cy in 0..<ch {
    let y = minY + cy
    for cx in 0..<cw {
        let x = minX + cx
        let idx = y * w + x
        let ci = cy * cw + cx
        let m = Double(mask[idx])
        let e = Double(edge[idx])
        let l = Double(lum[idx])
        let lm = Double(face.landmarkMask[idx])
        let pt = CGPoint(x: Double(x), y: Double(y))
        let inFace = face.box.insetBy(dx: -16, dy: -20).contains(pt)
        let inGlasses = glassesRect.contains(pt)

        // 1. Edge / feature weight
        var ew = 0.0
        if m > 0.35 {
            var boost = 1.0
            if inFace { boost = 3.4 }
            if inGlasses { boost = 4.6 }
            if lm > 0.2 { boost += lm * 3.0 }
            // Keep upper portrait crisp; soften lower table/arm edge slightly
            let yFade = cy > Int(Double(ch) * 0.78) ? 0.55 : 1.0
            ew = pow(max(0.0, e - 0.042), 1.2) * boost * m * yFade
            if lm > 0.35 { ew += lm * 0.45 * m }
        }
        edgeTotal += ew
        edgeCDF[ci] = edgeTotal

        // 2. Tonal fill weight (rich lit face, hair, and shirt; slightly softer lower arm)
        var fw = 0.0
        if m > 0.55 {
            let r = Double(rgba[idx * 4 + 0]) / 255.0
            let g = Double(rgba[idx * 4 + 1]) / 255.0
            let redBoost = (r > 0.42 && g < 0.28) ? 1.55 : 1.0
            let faceSoft = inFace ? 1.45 : 1.0
            let yArmFade = cy > Int(Double(ch) * 0.80) ? 0.45 : 1.0
            fw = pow(max(0.06, l), 1.08) * m * redBoost * faceSoft * yArmFade
        }
        fillTotal += fw
        fillCDF[ci] = fillTotal

        // 3. Silhouette rim weight (clean luminous edge outline)
        var rw = 0.0
        if m > 0.14 && m < 0.88 {
            rw = 1.0 - abs(m - 0.5) * 1.6
            rw = max(0.0, rw)
        }
        rimTotal += rw
        rimCDF[ci] = rimTotal
    }
}

print("[portrait] CDF totals — edge: \(Int(edgeTotal)), fill: \(Int(fillTotal)), rim: \(Int(rimTotal))")

let TOTAL = 22186
let EDGE_COUNT = 8430   // ~38% sharp facial features, glasses, hair strands, hand, smile
let FILL_COUNT = 10427  // ~47% lush tonal volume
let RIM_COUNT = 2219    // ~10% luminous silhouette outline
// remaining 1,110 (~5%) ambient floating halo

var rng = Rng(seed: 20261227)
var points = [SamplePoint]()
points.reserveCapacity(TOTAL)

let portraitH = 5.05
let portraitW = portraitH * (Double(cw) / Double(ch))

func stylizeColor(r: Double, g: Double, b: Double, l: Double, isEdge: Bool, isRim: Bool, inFace: Bool, rng: inout Rng) -> (UInt8, UInt8, UInt8) {
    if isRim {
        // Luminous champagne-blush outline matching the glowing rose aesthetic
        return (
            UInt8(min(255, lerp(248, 255, rng.next()))),
            UInt8(min(255, lerp(192, 224, rng.next()))),
            UInt8(min(255, lerp(216, 240, rng.next())))
        )
    }

    // Detect red T-shirt hues -> shift harmoniously toward glowing rose-crimson / magenta
    let isRedShirt = (r - max(g, b)) > 0.16 && r > 0.34
    // Detect golden-blonde hair vs skin
    let isWarmLight = r > 0.48 && g > 0.36 && b < r - 0.08 && !inFace

    var tr = r
    var tg = g
    var tb = b

    if isRedShirt {
        tr = lerp(r, 1.0, 0.58)
        tg = lerp(g, 0.24, 0.48)
        tb = lerp(b, 0.58, 0.65)
    } else if inFace {
        // Luminous warm pearl-blush skin with natural expression contrast
        tr = lerp(r, 1.0, 0.36)
        tg = lerp(g, 0.84, 0.26)
        tb = lerp(b, 0.88, 0.32)
    } else if isWarmLight {
        // Radiant champagne-gold / rose-gold wavy hair shimmer
        tr = lerp(r, 1.0, 0.45)
        tg = lerp(g, 0.88, 0.34)
        tb = lerp(b, 0.72, 0.28)
    } else {
        tr = lerp(r, 0.96, 0.28)
        tg = lerp(g, 0.70, 0.22)
        tb = lerp(b, 0.80, 0.28)
    }

    if isEdge {
        let lift = l < 0.28 ? 0.38 : 0.22
        tr = min(1.0, tr + lift)
        tg = min(1.0, tg + lift * 0.84)
        tb = min(1.0, tb + lift * 0.92)
    }

    return (
        UInt8(clamp01(tr) * 255.0),
        UInt8(clamp01(tg) * 255.0),
        UInt8(clamp01(tb) * 255.0)
    )
}

func computeDepth(x: Double, y: Double, l: Double, inFace: Bool, isRim: Bool) -> Double {
    let dx = (x - Double(face.noseCenter.x)) / (Double(face.box.width) * 1.15)
    let dy = (y - Double(face.noseCenter.y)) / (Double(face.box.height) * 1.15)
    let faceDist = sqrt(dx * dx + dy * dy)
    let headDome = max(0.0, 1.0 - faceDist * 0.85) * 0.44
    let torsoCurve = (1.0 - abs((x - Double(minX + cw / 2)) / Double(cw) * 2.0)) * 0.22
    var z = torsoCurve + headDome + (l - 0.5) * 0.22
    if inFace { z += 0.12 }
    if isRim { z -= 0.16 }
    return max(-0.55, min(0.58, z))
}

func makePoint(ci: Int, kind: Int, rng: inout Rng) -> SamplePoint {
    let cy = ci / cw
    let cx = ci % cw
    let x = minX + cx
    let y = minY + cy
    let idx = y * w + x

    // Sub-pixel jitter for organic smoothness
    let jx = (rng.next() - 0.5) * 0.9
    let jy = (rng.next() - 0.5) * 0.9
    let wx = ((Double(cx) + jx) / Double(cw) - 0.5) * portraitW
    let wy = (0.5 - (Double(cy) + jy) / Double(ch)) * portraitH + 0.15

    let r = Double(rgba[idx * 4 + 0]) / 255.0
    let g = Double(rgba[idx * 4 + 1]) / 255.0
    let b = Double(rgba[idx * 4 + 2]) / 255.0
    let l = Double(lum[idx])
    let lm = Double(face.landmarkMask[idx])
    let pt = CGPoint(x: Double(x), y: Double(y))
    let inFace = face.box.insetBy(dx: -12, dy: -16).contains(pt)

    let wz = computeDepth(x: Double(x), y: Double(y), l: l, inFace: inFace, isRim: kind == 2)

    let (cr, cg, cb) = stylizeColor(r: r, g: g, b: b, l: l, isEdge: kind == 0, isRim: kind == 2, inFace: inFace, rng: &rng)

    var scaleVal = 0.025
    var brightVal = 0.2

    if kind == 0 {
        // Feature / contour edge words (sharp, luminous, expressive)
        scaleVal = inFace ? (0.015 + rng.next() * 0.010) : (0.019 + rng.next() * 0.014)
        brightVal = inFace ? (0.58 + lm * 0.22 + rng.next() * 0.16) : (0.44 + rng.next() * 0.20)
    } else if kind == 1 {
        // Radiant velvet tonal fill
        scaleVal = inFace ? (0.020 + rng.next() * 0.012) : (0.026 + rng.next() * 0.019)
        brightVal = (0.145 + l * 0.24 + rng.next() * 0.065) * (inFace ? 1.24 : 1.05)
    } else {
        // Luminous outer silhouette rim
        scaleVal = 0.022 + rng.next() * 0.016
        brightVal = 0.56 + rng.next() * 0.24
    }

    // Radial morph stagger: center face resolves gracefully slightly after outer silhouette swirl
    let normY = Double(cy) / Double(ch)
    let orderVal = clamp01(normY * 0.55 + rng.next() * 0.45)

    return SamplePoint(
        x: Float(wx),
        y: Float(wy),
        z: Float(wz),
        r: cr, g: cg, b: cb,
        scaleH: UInt8(clamp01((scaleVal - 0.008) / 0.070) * 255.0),
        bright: UInt8(clamp01(brightVal) * 255.0),
        order: UInt8(orderVal * 255.0)
    )
}

for _ in 0..<EDGE_COUNT {
    let ci = weightedPick(edgeCDF, total: edgeTotal, rng: &rng)
    points.append(makePoint(ci: ci, kind: 0, rng: &rng))
}
for _ in 0..<FILL_COUNT {
    let ci = weightedPick(fillCDF, total: fillTotal, rng: &rng)
    points.append(makePoint(ci: ci, kind: 1, rng: &rng))
}
for _ in 0..<RIM_COUNT {
    let ci = weightedPick(rimCDF, total: rimTotal, rng: &rng)
    points.append(makePoint(ci: ci, kind: 2, rng: &rng))
}

// Fill remaining 5% with delicate floating blush/gold halo dust around her silhouette
while points.count < TOTAL {
    let ang = rng.next() * Double.pi * 2.0
    let radX = 1.9 + rng.next() * 2.2
    let radY = 2.1 + rng.next() * 2.2
    let wx = cos(ang) * radX
    let wy = sin(ang) * radY + 0.2
    let wz = -0.35 - rng.next() * 0.65
    let warm = rng.next() < 0.45
    points.append(SamplePoint(
        x: Float(wx), y: Float(wy), z: Float(wz),
        r: warm ? 253 : 244,
        g: warm ? 230 : 114,
        b: warm ? 138 : 182,
        scaleH: UInt8(clamp01((0.036 + rng.next() * 0.034 - 0.008) / 0.070) * 255.0),
        bright: UInt8((0.20 + rng.next() * 0.24) * 255.0),
        order: UInt8(rng.next() * 255.0)
    ))
}

// Pack deterministically shuffled array? No need, each index gets its own flower word/lang!
// Just write 12-byte compact little-endian records (22,186 * 12 = 266,232 bytes)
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
print("[portrait] Wrote \(points.count) points (\(data.count) bytes) -> \(outBinPath)")
