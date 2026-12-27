export const WORD_VERTEX_SHADER = /* glsl */ `
  attribute vec3 aScatterPos;
  attribute vec3 aBudPos;
  attribute vec3 aBloomPos;
  attribute vec3 aColor;
  attribute vec2 aScale;
  attribute vec4 aUvRect;
  attribute float aDelay;
  attribute float aBrightness;
  attribute float aRole;

  uniform float uTime;
  uniform float uIdleTime;
  uniform float uIdleBlend; // 1.0 before Play, 0.0 once started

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
    // 1. Slow, graceful assembly phase: 0.0s -> 5.8s
    float startA = aDelay * 1.45;
    float assembleRaw = clamp((uTime - startA) / 4.2, 0.0, 1.0);
    float assembleT = easeOutCubic(assembleRaw) * (1.0 - uIdleBlend);

    // Helical swirl decays cleanly as phrases settle into bud/stem
    float swirlAngle = pow(1.0 - assembleT, 2.0) * (2.6 + aDelay * 2.2)
                     + uIdleBlend * (uIdleTime * 0.045 + aDelay * 0.35);
    vec3 swirledScatter = rotateY(aScatterPos, swirlAngle);
    swirledScatter.xz *= 1.0 + (1.0 - assembleT) * 0.22;

    // 2. Slow bloom phase: 5.1s -> 12.2s (inner rings open first, outer rings follow)
    float ringLag = max(0.0, aRole - 2.0) * 1.6;
    float startB = 5.1 + ringLag * 1.05 + aDelay * 0.55;
    float bloomRaw = clamp((uTime - startB) / 5.2, 0.0, 1.0);
    float bloomT = easeInOutCubic(bloomRaw) * (1.0 - uIdleBlend);

    vec3 targetPos = mix(aBudPos, aBloomPos, bloomT);
    vec3 pos = mix(swirledScatter, targetPos, assembleT);

    // Gentle living motion in both idle constellation and bloomed flower
    float motionT = mix(uTime, uIdleTime, uIdleBlend);
    float breathAmp = mix(0.015 + (aRole > 2.5 ? 0.095 : 0.014), 0.16, uIdleBlend);
    float phase = aDelay * 18.0 + pos.x * 0.65 + pos.y * 0.45;
    pos.y += sin(motionT * 0.85 + phase) * breathAmp;
    pos.x += cos(motionT * 0.62 + phase * 1.3) * breathAmp * 0.65;
    if (aRole > 2.5) {
      pos = rotateY(pos, motionT * 0.055);
    }

    // Billboard horizontally toward camera while preserving 3D perspective
    vec3 camRight = vec3(modelViewMatrix[0][0], modelViewMatrix[1][0], modelViewMatrix[2][0]);
    vec3 camUp = vec3(modelViewMatrix[0][1], modelViewMatrix[1][1], modelViewMatrix[2][1]);

    float sizeMul = mix(1.42, 1.0, assembleT);
    if (aRole > 1.5 && aRole < 2.6) {
      sizeMul *= mix(0.92, 1.05, bloomT);
    }
    sizeMul *= mix(1.0, 0.9, uIdleBlend);

    vec3 worldOffset = camRight * (position.x * aScale.x * sizeMul)
                     + camUp * (position.y * aScale.y * sizeMul);

    vec4 mvPosition = modelViewMatrix * vec4(pos + worldOffset, 1.0);
    float dist = max(0.01, -mvPosition.z);

    // Smooth near-camera fade so macro sweep never flashes white
    float nearFade = smoothstep(0.95, 2.35, dist);
    float farFade = 1.0 - smoothstep(11.5, 24.0, dist);

    float introFade = mix(smoothstep(0.0, 0.55, uTime + (1.0 - aDelay) * 0.25), 1.0, uIdleBlend);
    float densityFade = mix(mix(0.45, 1.0, assembleT), 0.26, uIdleBlend);
    float roleAlpha = aRole > 2.5 ? 0.68 : 1.0;

    // Only keep a whisper of sparse phrases bright during idle pre-play screen
    float idleHeroBoost = (aRole > 2.5 || aBrightness > 0.42) ? 1.0 : 0.42;
    float idleMask = mix(1.0, idleHeroBoost, uIdleBlend);

    vUv = vec2(
      mix(aUvRect.x, aUvRect.z, uv.x),
      mix(aUvRect.y, aUvRect.w, uv.y)
    );
    vColor = aColor;
    vBrightness = aBrightness * mix(1.08, 1.0, bloomT * 0.12);
    vAlpha = nearFade * farFade * introFade * densityFade * roleAlpha * idleMask;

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
    gl_FragColor = vec4(col, alpha * 0.42);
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
