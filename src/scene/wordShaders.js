export const WORD_VERTEX_SHADER = /* glsl */ `
  // Packed instanced attributes (total 10 attributes — well under WebGL's 16 limit)
  attribute vec4 aScatterDelay;      // xyz = scatterPos, w = delay
  attribute vec4 aBudRole;           // xyz = budPos, w = role
  attribute vec3 aBloomPos;          // xyz = bloomPos
  attribute vec4 aColorBright;       // rgb = flowerColor, w = flowerBrightness
  attribute vec4 aScales;            // xy = flowerScale, zw = portraitScale
  attribute vec4 aUvRect;            // xy = uvMin, zw = uvMax

  attribute vec4 aPortraitPosOrder;  // xyz = portraitPos, w = bit7(isBack) + stagger
  attribute vec4 aPortraitColBright; // rgb = portraitColor, w = portraitBrightness

  uniform float uTime;
  uniform float uIdleTime;
  uniform float uIdleBlend; // 1.0 before Play, 0.0 once started
  uniform vec3 uCamDir;     // normalized camera direction from origin

  varying vec2 vUv;
  varying vec3 vColor;
  varying float vBrightness;
  varying float vAlpha;

  float easeOutCubic(float t) {
    float f = 1.0 - t;
    return 1.0 - f * f * f;
  }

  float easeInOutCubic(float t) {
    return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
  }

  vec3 rotateY(vec3 p, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
  }

  void main() {
    vec3 aScatterPos = aScatterDelay.xyz;
    float aDelay = aScatterDelay.w;
    vec3 aBudPos = aBudRole.xyz;
    float aRole = aBudRole.w;
    vec3 aColor = aColorBright.rgb;
    float aBrightness = aColorBright.w;
    vec2 aScale = aScales.xy;
    vec2 aPortraitScale = aScales.zw;
    vec3 aPortraitPos = aPortraitPosOrder.xyz;

    // Decode packed hemisphere flag (0 = front portrait, 1 = back/side 3D volume) and morph stagger
    float rawOrder = aPortraitPosOrder.w;
    float isBack = step(0.5, rawOrder);
    float aPortraitOrder = fract(rawOrder * 2.0);

    vec3 aPortraitColor = aPortraitColBright.rgb;
    float aPortraitBright = aPortraitColBright.w;

    // 1. Graceful assembly phase: 0.0s -> 5.2s
    float startA = aDelay * 1.35;
    float assembleRaw = clamp((uTime - startA) / 3.85, 0.0, 1.0);
    float assembleT = easeOutCubic(assembleRaw) * (1.0 - uIdleBlend);

    float swirlAngle = pow(1.0 - assembleT, 2.0) * (2.6 + aDelay * 2.2)
                     + uIdleBlend * (uIdleTime * 0.045 + aDelay * 0.35);
    vec3 swirledScatter = rotateY(aScatterPos, swirlAngle);
    swirledScatter.xz *= 1.0 + (1.0 - assembleT) * 0.22;

    // 2. Bloom phase: 4.8s -> 11.2s
    float ringLag = max(0.0, aRole - 2.0) * 1.45;
    float startB = 4.8 + ringLag * 0.95 + aDelay * 0.45;
    float bloomRaw = clamp((uTime - startB) / 4.8, 0.0, 1.0);
    float bloomT = easeInOutCubic(bloomRaw) * (1.0 - uIdleBlend);

    vec3 targetFlower = mix(aBudPos, aBloomPos, bloomT);
    vec3 flowerPos = mix(swirledScatter, targetFlower, assembleT);

    // 3. Morph phase (flower -> 3D volumetric portrait): 20.2s -> 26.2s
    float morphStart = 20.2 + aPortraitOrder * 1.65;
    float morphRaw = clamp((uTime - morphStart) / 4.15, 0.0, 1.0);
    float morphT = easeInOutCubic(morphRaw) * (1.0 - uIdleBlend);

    // Dreamy helical vortex swirl at mid-morph
    float vortexEnv = sin(morphT * 3.14159265);
    vec3 morphedPos = mix(flowerPos, aPortraitPos, morphT);
    if (vortexEnv > 0.001) {
      float vAngle = vortexEnv * (1.15 + aPortraitOrder * 1.45);
      morphedPos = rotateY(morphedPos, vAngle);
      morphedPos.xz *= 1.0 + vortexEnv * 0.28;
      morphedPos.y += vortexEnv * (sin(aDelay * 14.0) * 0.35);
    }

    // Gentle living breath
    float motionT = mix(uTime, uIdleTime, uIdleBlend);
    float flowerBreath = 0.015 + (aRole > 2.5 ? 0.095 : 0.014);
    float portraitBreath = 0.006;
    float breathAmp = mix(mix(flowerBreath, portraitBreath, morphT), 0.16, uIdleBlend);
    float phase = aDelay * 18.0 + morphedPos.x * 0.65 + morphedPos.y * 0.45;
    morphedPos.y += sin(motionT * 0.9 + phase) * breathAmp;
    morphedPos.x += cos(motionT * 0.68 + phase * 1.3) * breathAmp * 0.55;
    if (aRole > 2.5 && morphT < 0.5) {
      morphedPos = rotateY(morphedPos, motionT * 0.055 * (1.0 - morphT * 2.0));
    }

    // Hemisphere visibility so front face stays razor crisp from 0° and back/side volume shines at 65°–180°
    float frontVis = mix(0.16, 1.0, smoothstep(-0.38, 0.18, uCamDir.z));
    float backVis = mix(0.12, 1.0, smoothstep(0.32, -0.18, uCamDir.z));
    // Soft transition boost around side profile (|z| near 0) so 3D silhouette stays full from 65°–110°
    float sideBoost = (1.0 - smoothstep(0.0, 0.55, abs(uCamDir.z))) * 0.26;
    float hemiVis = mix(1.0, min(1.0, mix(frontVis, backVis, isBack) + sideBoost), morphT);

    // Billboard horizontally toward camera while preserving 3D perspective
    vec3 camRight = vec3(modelViewMatrix[0][0], modelViewMatrix[1][0], modelViewMatrix[2][0]);
    vec3 camUp = vec3(modelViewMatrix[0][1], modelViewMatrix[1][1], modelViewMatrix[2][1]);

    float flowerSizeMul = mix(1.42, 1.0, assembleT);
    if (aRole > 1.5 && aRole < 2.6) {
      flowerSizeMul *= mix(0.92, 1.05, bloomT);
    }
    vec2 curScale = mix(aScale * flowerSizeMul, aPortraitScale, morphT);
    curScale *= mix(1.0, 0.9, uIdleBlend);

    vec3 worldOffset = camRight * (position.x * curScale.x)
                     + camUp * (position.y * curScale.y);

    vec4 mvPosition = modelViewMatrix * vec4(morphedPos + worldOffset, 1.0);
    float dist = max(0.01, -mvPosition.z);

    float nearFade = smoothstep(0.75, 1.9, dist);
    float farFade = 1.0 - smoothstep(13.0, 28.0, dist);

    float introFade = mix(smoothstep(0.0, 0.55, uTime + (1.0 - aDelay) * 0.25), 1.0, uIdleBlend);
    float densityFade = mix(mix(0.45, 1.0, assembleT), 0.26, uIdleBlend);
    float roleAlpha = mix(aRole > 2.5 ? 0.68 : 1.0, 1.0, morphT);

    float idleHeroBoost = (aRole > 2.5 || aBrightness > 0.42) ? 1.0 : 0.42;
    float idleMask = mix(1.0, idleHeroBoost, uIdleBlend);

    vUv = vec2(
      mix(aUvRect.x, aUvRect.z, uv.x),
      mix(aUvRect.y, aUvRect.w, uv.y)
    );
    vColor = mix(aColor, aPortraitColor, morphT);
    float fBright = aBrightness * mix(1.08, 1.0, bloomT * 0.12);
    vBrightness = mix(fBright, aPortraitBright, morphT) + vortexEnv * 0.08;
    vAlpha = nearFade * farFade * introFade * densityFade * roleAlpha * idleMask * hemiVis;

    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const WORD_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uAtlas;

  varying vec2 vUv;
  varying vec3 vColor;
  varying float vBrightness;
  varying float vAlpha;

  void main() {
    vec4 tex = texture2D(uAtlas, vUv);
    float alpha = tex.a * vAlpha;
    if (alpha < 0.03) discard;

    vec3 col = vColor * tex.rgb * vBrightness;
    gl_FragColor = vec4(col, alpha * 0.48);
  }
`;

export const STARDUST_VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aSeed;
  attribute vec3 aColor;
  uniform float uTime;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    p.y += sin(uTime * 0.28 + aSeed * 12.0) * 0.22;
    p.x += cos(uTime * 0.2 + aSeed * 9.0) * 0.16;
    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = aSize * (190.0 / max(1.0, -mvPos.z));
    gl_Position = projectionMatrix * mvPos;
    vColor = aColor;
    vAlpha = 0.28 + 0.34 * sin(uTime * 1.2 + aSeed * 25.0);
  }
`;

export const STARDUST_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c) * 2.0;
    float falloff = smoothstep(1.0, 0.0, d);
    falloff = pow(falloff, 2.2);
    if (falloff < 0.02) discard;
    gl_FragColor = vec4(vColor, falloff * vAlpha);
  }
`;
