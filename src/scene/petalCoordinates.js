import * as THREE from 'three';
import { TOTAL_SENTENCES } from '../data/languageData.js';

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

function createRng(seed = 20261227) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function setColorHex(arr, idx, c) {
  arr[idx * 3 + 0] = c.r;
  arr[idx * 3 + 1] = c.g;
  arr[idx * 3 + 2] = c.b;
}

function rotateAroundY(x, y, z, angle) {
  const ca = Math.cos(angle);
  const sa = Math.sin(angle);
  return [x * ca + z * sa, y, -x * sa + z * ca];
}

function stemCenter(y) {
  // Subtle graceful S-curve for organic realism
  const t = (y + 4.3) / 4.1;
  return [Math.sin(t * Math.PI * 1.15) * 0.14, Math.cos(t * Math.PI * 0.9) * 0.08 - 0.04];
}

function samplePetal(u, v, openAngle, len, width, phi, swirlTwist, baseY, baseRadius) {
  // Rose / peony cupped teardrop profile
  const widthProfile = Math.pow(Math.sin(Math.pow(v, 0.65) * Math.PI), 0.78);
  const edgeWave = Math.sin(u * 3.8 + phi * 2.0) * 0.055 * v * v;

  // Cup curvature wraps gently around the center axis
  const cup = (u * u) * 0.42 * width * (1.0 - v * 0.35);
  // Outward tip curl increases with opening angle
  const curl = Math.pow(v, 2.4) * (0.28 + openAngle * 0.46);

  const localX = u * width * 0.5 * widthProfile;
  const localY = v * len;
  const localZ = -cup + curl + edgeWave;

  // Tilt petal outward around X (local base at Z = baseRadius)
  const cosO = Math.cos(openAngle);
  const sinO = Math.sin(openAngle);
  const rx = localX;
  const ry = localY * cosO - localZ * sinO;
  const rz = baseRadius + localY * sinO + localZ * cosO;

  // Slight tangential overlap twist so adjacent petals nest cleanly like a real rose
  const twist = swirlTwist * v;
  return rotateAroundY(rx, baseY + ry, rz, phi + twist);
}

const PETAL_RINGS = [
  { count: 5,  share: 0.10, budOpen: 0.10, bloomOpen: 0.34, budLen: 1.50, bloomLen: 1.48, budW: 0.80, bloomW: 0.92, baseY: 0.22, baseR: 0.22, twist: 0.22 },
  { count: 6,  share: 0.13, budOpen: 0.18, bloomOpen: 0.56, budLen: 1.66, bloomLen: 1.76, budW: 0.94, bloomW: 1.12, baseY: 0.12, baseR: 0.30, twist: 0.20 },
  { count: 7,  share: 0.16, budOpen: 0.26, bloomOpen: 0.80, budLen: 1.80, bloomLen: 2.04, budW: 1.06, bloomW: 1.28, baseY: 0.02, baseR: 0.38, twist: 0.17 },
  { count: 8,  share: 0.19, budOpen: 0.34, bloomOpen: 1.04, budLen: 1.90, bloomLen: 2.30, budW: 1.14, bloomW: 1.44, baseY: -0.06, baseR: 0.45, twist: 0.14 },
  { count: 9,  share: 0.20, budOpen: 0.42, bloomOpen: 1.26, budLen: 1.98, bloomLen: 2.52, budW: 1.20, bloomW: 1.56, baseY: -0.14, baseR: 0.50, twist: 0.10 },
  { count: 10, share: 0.22, budOpen: 0.48, bloomOpen: 1.46, budLen: 2.02, bloomLen: 2.68, budW: 1.26, bloomW: 1.66, baseY: -0.22, baseR: 0.55, twist: 0.07 },
];

export function generateFlowerAttributes(aspectRatios, cellUV) {
  const rng = createRng(20261227);
  const langCount = aspectRatios.length;

  const scatterPos = new Float32Array(TOTAL_SENTENCES * 3);
  const budPos = new Float32Array(TOTAL_SENTENCES * 3);
  const bloomPos = new Float32Array(TOTAL_SENTENCES * 3);
  const colors = new Float32Array(TOTAL_SENTENCES * 3);
  const scales = new Float32Array(TOTAL_SENTENCES * 2);
  const uvRects = new Float32Array(TOTAL_SENTENCES * 4);
  const delays = new Float32Array(TOTAL_SENTENCES);
  const brightness = new Float32Array(TOTAL_SENTENCES);
  const roles = new Float32Array(TOTAL_SENTENCES); // 0=stem/leaf, 1=core, 2=petal, 3=ambient

  // Palettes
  const stemDark = new THREE.Color('#16a34a');
  const stemMid = new THREE.Color('#4ade80');
  const stemBright = new THREE.Color('#86efac');
  const stemMint = new THREE.Color('#34d399');

  const petalDeep = new THREE.Color('#be185d');
  const petalMagenta = new THREE.Color('#ec4899');
  const petalRose = new THREE.Color('#f472b6');
  const petalBlush = new THREE.Color('#f9a8d4');
  const petalLight = new THREE.Color('#fce7f3');

  const coreGold = new THREE.Color('#fde68a');
  const corePeach = new THREE.Color('#fda4af');
  const coreSoft = new THREE.Color('#fbcfe8');

  const tmpColor = new THREE.Color();

  // Hero phrases indices for stem & ambient close-ups (Kazakh indices 49 & 117 weighted heavily!)
  const kazakhIdxA = 49; // Мен сені жақсы көремін
  const kazakhIdxB = Math.min(langCount - 1, 117); // Мен сені сүйемін
  const heroLangs = [
    kazakhIdxA, kazakhIdxA, kazakhIdxB, kazakhIdxB, kazakhIdxA, kazakhIdxB,
    0, 1, 2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 16, 17, 18, 21, 22, 32, 50, 73, 83, 84,
  ];

  const writeCommon = (i, langIdx, hScale, bright, role, delayVal) => {
    const aspect = aspectRatios[langIdx];
    scales[i * 2 + 0] = hScale * aspect;
    scales[i * 2 + 1] = hScale;

    uvRects[i * 4 + 0] = cellUV[langIdx * 4 + 0];
    uvRects[i * 4 + 1] = cellUV[langIdx * 4 + 1];
    uvRects[i * 4 + 2] = cellUV[langIdx * 4 + 2];
    uvRects[i * 4 + 3] = cellUV[langIdx * 4 + 3];

    brightness[i] = bright;
    roles[i] = role;
    delays[i] = delayVal;

    // Slightly taller, airier horizontal swirling scatter field for clean convergence
    const angle = rng() * Math.PI * 2;
    const rad = 2.8 + Math.pow(rng(), 0.68) * 9.5;
    const sy = (rng() - 0.5) * 10.6;
    scatterPos[i * 3 + 0] = Math.cos(angle) * rad * 1.22;
    scatterPos[i * 3 + 1] = sy;
    scatterPos[i * 3 + 2] = Math.sin(angle) * rad * 0.92;
  };

  let idx = 0;

  // 1. Stem (3,750 instances for 32,000 density)
  const stemCount = 3750;
  for (let s = 0; s < stemCount; s++, idx++) {
    const isHero = s < 240;
    const t = Math.pow(rng(), 0.92);
    const y = lerp(-4.25, -0.22, t);
    const [cx, cz] = stemCenter(y);
    const radiusBase = lerp(0.24, 0.16, t);
    const r = isHero
      ? radiusBase + 0.25 + rng() * 0.95
      : radiusBase * (0.28 + Math.pow(rng(), 0.55) * 0.85);
    const ang = rng() * Math.PI * 2;

    const px = cx + Math.cos(ang) * r;
    const pz = cz + Math.sin(ang) * r;

    budPos[idx * 3 + 0] = px;
    budPos[idx * 3 + 1] = y;
    budPos[idx * 3 + 2] = pz;

    bloomPos[idx * 3 + 0] = px;
    bloomPos[idx * 3 + 1] = y;
    bloomPos[idx * 3 + 2] = pz;

    const cMix = rng();
    if (cMix < 0.35) tmpColor.copy(stemDark).lerp(stemMid, rng());
    else if (cMix < 0.75) tmpColor.copy(stemMid).lerp(stemBright, rng());
    else tmpColor.copy(stemMint).lerp(stemBright, rng());
    setColorHex(colors, idx, tmpColor);

    const langIdx = isHero
      ? heroLangs[Math.floor(rng() * heroLangs.length)]
      : (rng() < 0.08 ? (rng() < 0.5 ? kazakhIdxA : kazakhIdxB) : Math.floor(rng() * langCount));

    const hScale = isHero ? 0.105 + rng() * 0.06 : 0.034 + rng() * 0.024;
    const bright = isHero ? 0.56 + rng() * 0.16 : 0.11 + rng() * 0.09;
    writeCommon(idx, langIdx, hScale, bright, 0.0, t * 0.55 + rng() * 0.25);
  }

  // 2. Leaves (2,150 instances across 3 graceful curved leaves)
  const leavesConfig = [
    { baseY: -2.45, phi: 0.45, len: 2.35, width: 1.02, droop: 0.48 },
    { baseY: -1.78, phi: 2.65, len: 2.15, width: 0.96, droop: 0.36 },
    { baseY: -1.25, phi: 4.55, len: 1.78, width: 0.82, droop: 0.28 },
  ];
  const leafTotal = 2150;
  for (let l = 0; l < leafTotal; l++, idx++) {
    const leaf = leavesConfig[l % leavesConfig.length];
    const [cx, cz] = stemCenter(leaf.baseY);
    const v = Math.pow(rng(), 0.78);
    const u = (rng() - 0.5) * 2.0;
    const wProfile = Math.sin(Math.pow(v, 0.65) * Math.PI);

    const isLeafHero = l < 110;
    const dist = v * leaf.len;
    const lx = dist;
    const ly = Math.sin(v * Math.PI * 0.65) * 0.45 - Math.pow(v, 2.0) * leaf.droop + (isLeafHero ? (rng() - 0.5) * 0.18 : 0);
    const lz = u * leaf.width * 0.5 * wProfile;

    const [bx, by, bz] = rotateAroundY(lx, ly, lz, leaf.phi);

    const budLift = v * 0.48;
    budPos[idx * 3 + 0] = cx + bx * 0.76;
    budPos[idx * 3 + 1] = leaf.baseY + by + budLift;
    budPos[idx * 3 + 2] = cz + bz * 0.76;

    bloomPos[idx * 3 + 0] = cx + bx;
    bloomPos[idx * 3 + 1] = leaf.baseY + by;
    bloomPos[idx * 3 + 2] = cz + bz;

    tmpColor.copy(stemDark).lerp(stemBright, 0.25 + v * 0.55 + (1 - Math.abs(u)) * 0.15);
    setColorHex(colors, idx, tmpColor);

    const langIdx = isLeafHero
      ? heroLangs[Math.floor(rng() * heroLangs.length)]
      : (rng() < 0.08 ? (rng() < 0.5 ? kazakhIdxA : kazakhIdxB) : Math.floor(rng() * langCount));
    const hScale = isLeafHero ? 0.10 + rng() * 0.048 : 0.036 + rng() * 0.023;
    const bright = isLeafHero ? 0.52 + rng() * 0.16 : 0.12 + rng() * 0.085;
    writeCommon(idx, langIdx, hScale, bright, 0.0, 0.25 + v * 0.45 + rng() * 0.2);
  }

  // 3. Calyx Sepals (1,000 instances, 5 sepals cradling the bloom base)
  const sepalCount = 1000;
  for (let sp = 0; sp < sepalCount; sp++, idx++) {
    const sepalIdx = sp % 5;
    const phi = (sepalIdx / 5) * Math.PI * 2 + 0.3;
    const v = rng();
    const u = (rng() - 0.5) * 2.0;

    const [bpx, bpy, bpz] = samplePetal(u, v, 0.52, 1.32, 0.58, phi, 0.04, -0.32, 0.22);
    const [opx, opy, opz] = samplePetal(u, v, 1.56, 1.48, 0.62, phi, 0.02, -0.32, 0.28);

    budPos[idx * 3 + 0] = bpx;
    budPos[idx * 3 + 1] = bpy;
    budPos[idx * 3 + 2] = bpz;

    bloomPos[idx * 3 + 0] = opx;
    bloomPos[idx * 3 + 1] = opy;
    bloomPos[idx * 3 + 2] = opz;

    tmpColor.copy(stemDark).lerp(stemMid, v * 0.7 + rng() * 0.3);
    setColorHex(colors, idx, tmpColor);

    const langIdx = Math.floor(rng() * langCount);
    writeCommon(idx, langIdx, 0.034 + rng() * 0.02, 0.125 + rng() * 0.075, 0.0, 0.3 + v * 0.35);
  }

  // 4. Warm Glowing Center / Stamen Core (2,600 instances)
  const coreCount = 2600;
  for (let c = 0; c < coreCount; c++, idx++) {
    const t = c / coreCount;
    const theta = c * GOLDEN_ANGLE;
    const r = Math.sqrt(t) * 0.78;
    const yCore = 0.08 + (1.0 - t) * 0.72 + (rng() - 0.5) * 0.22;

    const px = Math.cos(theta) * r;
    const pz = Math.sin(theta) * r;

    budPos[idx * 3 + 0] = px * 0.55;
    budPos[idx * 3 + 1] = yCore + 0.16;
    budPos[idx * 3 + 2] = pz * 0.55;

    bloomPos[idx * 3 + 0] = px * 1.15;
    bloomPos[idx * 3 + 1] = yCore * 0.85;
    bloomPos[idx * 3 + 2] = pz * 1.15;

    if (t < 0.35) tmpColor.copy(coreGold).lerp(corePeach, t / 0.35);
    else tmpColor.copy(corePeach).lerp(coreSoft, (t - 0.35) / 0.65);
    setColorHex(colors, idx, tmpColor);

    const langIdx = Math.floor(rng() * langCount);
    writeCommon(idx, langIdx, 0.03 + rng() * 0.018, 0.068 + (1 - t) * 0.065, 1.0, 0.15 + rng() * 0.4);
  }

  // 5. Floating Ambient Halo Phrases (600 instances around the flower silhouette)
  const ambientCount = 600;
  const petalBudget = TOTAL_SENTENCES - idx - ambientCount;

  // 6. Multi-layered 3D Petals (~15,200 instances across 6 concentric rings)
  let petalWritten = 0;
  let globalPetalNumber = 0;

  for (let rIdx = 0; rIdx < PETAL_RINGS.length; rIdx++) {
    const ring = PETAL_RINGS[rIdx];
    const isLast = rIdx === PETAL_RINGS.length - 1;
    const ringParticles = isLast
      ? petalBudget - petalWritten
      : Math.round(petalBudget * ring.share);

    const ringOffsetAngle = rIdx * 0.71;

    for (let p = 0; p < ringParticles; p++, idx++, petalWritten++) {
      const pSlot = p % ring.count;
      const phi = (pSlot / ring.count) * Math.PI * 2 + ringOffsetAngle + (rng() - 0.5) * 0.06;

      // Concentrate density near the curved petal edges/tips so each individual petal contour reads clearly in 3D
      const onRim = rng() < 0.46;
      const v = onRim ? 0.52 + Math.pow(rng(), 0.55) * 0.48 : Math.pow(rng(), 0.85);
      const uRand = (rng() - 0.5) * 2.0;
      const u = onRim
        ? (Math.sign(uRand || 1) * (0.68 + rng() * 0.32))
        : (Math.sign(uRand) * Math.pow(Math.abs(uRand), 0.72));

      const jitter = (rng() - 0.5) * 0.04;
      const jitterY = (rng() - 0.5) * 0.04;

      const [bpx, bpy, bpz] = samplePetal(
        u,
        v,
        ring.budOpen + (rng() - 0.5) * 0.04,
        ring.budLen,
        ring.budW,
        phi,
        ring.twist,
        ring.baseY + 0.08,
        ring.baseR * 0.85
      );
      const [opx, opy, opz] = samplePetal(
        u,
        v,
        ring.bloomOpen + (rng() - 0.5) * 0.06,
        ring.bloomLen,
        ring.bloomW,
        phi,
        ring.twist * 0.7,
        ring.baseY,
        ring.baseR
      );

      budPos[idx * 3 + 0] = bpx + jitter;
      budPos[idx * 3 + 1] = bpy + jitterY;
      budPos[idx * 3 + 2] = bpz + jitter;

      bloomPos[idx * 3 + 0] = opx + jitter;
      bloomPos[idx * 3 + 1] = opy + jitterY;
      bloomPos[idx * 3 + 2] = opz + jitter;

      // High-contrast velvet wine core -> crisp glowing blush petal rims so layers separate cleanly
      const ringFrac = rIdx / (PETAL_RINGS.length - 1);
      const edgeDist = Math.max(Math.abs(u), Math.pow(v, 1.6));
      if (edgeDist > 0.82) {
        tmpColor.copy(petalBlush).lerp(petalLight, Math.min(1, (edgeDist - 0.82) * 4.0));
      } else if (ringFrac > 0.55) {
        tmpColor.copy(petalDeep).lerp(petalMagenta, Math.min(1, v * 0.85));
      } else if (ringFrac > 0.25) {
        tmpColor.copy(petalMagenta).lerp(petalRose, Math.min(1, v * 0.9));
      } else {
        tmpColor.copy(petalRose).lerp(petalBlush, Math.min(1, v * 0.85));
      }
      setColorHex(colors, idx, tmpColor);

      const isEdgeHero = edgeDist > 0.88 && rng() < 0.04;
      const langIdx = isEdgeHero
        ? heroLangs[Math.floor(rng() * heroLangs.length)]
        : (rng() < 0.08 ? (rng() < 0.5 ? kazakhIdxA : kazakhIdxB) : Math.floor(rng() * langCount));

      const hScale = isEdgeHero
        ? 0.064 + rng() * 0.028
        : 0.027 + rng() * 0.018 + ringFrac * 0.006;
      // Slightly gentler brightness (~0.84x) for richer velvet glow at 32k density
      const bright = isEdgeHero
        ? 0.49 + rng() * 0.14
        : 0.046 + v * 0.08 + (edgeDist > 0.8 ? 0.135 : 0.0) + rng() * 0.025;

      const delayVal = 0.2 + ringFrac * 0.42 + v * 0.22 + rng() * 0.16;
      writeCommon(idx, langIdx, hScale, bright, 2.0 + ringFrac * 0.5, delayVal);
    }
    globalPetalNumber += ring.count;
  }

  // Write remaining Floating Ambient Halo Phrases
  while (idx < TOTAL_SENTENCES) {
    const phi = rng() * Math.PI * 2;
    const rad = 2.4 + rng() * 3.1;
    const hy = lerp(-3.8, 2.8, rng());

    const px = Math.cos(phi) * rad;
    const pz = Math.sin(phi) * rad;

    budPos[idx * 3 + 0] = px * 0.92;
    budPos[idx * 3 + 1] = hy;
    budPos[idx * 3 + 2] = pz * 0.92;

    bloomPos[idx * 3 + 0] = px * 1.08;
    bloomPos[idx * 3 + 1] = hy + (rng() - 0.5) * 0.25;
    bloomPos[idx * 3 + 2] = pz * 1.08;

    const isLower = hy < -0.5;
    if (isLower) {
      tmpColor.copy(stemMid).lerp(stemBright, rng());
    } else {
      tmpColor.copy(petalRose).lerp(petalLight, rng());
    }
    setColorHex(colors, idx, tmpColor);

    const langIdx = heroLangs[Math.floor(rng() * heroLangs.length)];
    const hScale = 0.07 + rng() * 0.075;
    const bright = 0.28 + rng() * 0.28;
    writeCommon(idx, langIdx, hScale, bright, 3.0, 0.35 + rng() * 0.6);
    idx++;
  }

  return {
    scatterPos,
    budPos,
    bloomPos,
    colors,
    scales,
    uvRects,
    delays,
    brightness,
    roles,
    totalPetals: globalPetalNumber,
  };
}
