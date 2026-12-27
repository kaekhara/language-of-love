import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { TOTAL_SENTENCES } from '../data/languageData.js';
import { createTextAtlas } from './textAtlas.js';
import { generateFlowerAttributes } from './petalCoordinates.js';
import {
  WORD_VERTEX_SHADER,
  WORD_FRAGMENT_SHADER,
  STARDUST_VERTEX_SHADER,
  STARDUST_FRAGMENT_SHADER,
} from './wordShaders.js';

export const DURATION_INTRO = 28.5;

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function easeInOutQuad(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function unpackPortraitBin(buffer, flowerScales) {
  const view = new DataView(buffer);
  const count = Math.min(TOTAL_SENTENCES, Math.floor(buffer.byteLength / 12));

  const pPosOrder = new Float32Array(TOTAL_SENTENCES * 4);
  const pColBright = new Float32Array(TOTAL_SENTENCES * 4);
  const packedScales = new Float32Array(TOTAL_SENTENCES * 4);

  for (let i = 0; i < count; i++) {
    const off = i * 12;
    const x = view.getInt16(off + 0, true) / 4096.0;
    const y = view.getInt16(off + 2, true) / 4096.0;
    const z = view.getInt16(off + 4, true) / 4096.0;
    const r = view.getUint8(off + 6) / 255.0;
    const g = view.getUint8(off + 7) / 255.0;
    const b = view.getUint8(off + 8) / 255.0;
    const rawScaleH = 0.008 + (view.getUint8(off + 9) / 255.0) * 0.070;
    const bright = view.getUint8(off + 10) / 255.0;
    const order = view.getUint8(off + 11) / 255.0;

    pPosOrder[i * 4 + 0] = x;
    pPosOrder[i * 4 + 1] = y;
    pPosOrder[i * 4 + 2] = z;
    pPosOrder[i * 4 + 3] = order;

    pColBright[i * 4 + 0] = r;
    pColBright[i * 4 + 1] = g;
    pColBright[i * 4 + 2] = b;
    pColBright[i * 4 + 3] = bright;

    // Preserve natural glyph aspect ratio while capping width so features never smear horizontally
    const fW = flowerScales[i * 2 + 0];
    const fH = Math.max(0.001, flowerScales[i * 2 + 1]);
    const origAspect = fW / fH;
    const adjH = rawScaleH * Math.min(1.0, 2.95 / Math.max(1.0, origAspect));
    packedScales[i * 4 + 0] = fW;
    packedScales[i * 4 + 1] = fH;
    packedScales[i * 4 + 2] = adjH * origAspect;
    packedScales[i * 4 + 3] = adjH;
  }

  return { pPosOrder, pColBright, packedScales };
}

function computeCameraPose(timeSec, aspect, idle, yawOffset, pitchOffset, outPos, outLook) {
  const aspectScale = aspect < 0.85 ? Math.pow(0.85 / Math.max(0.42, aspect), 0.86) : 1.0;

  let baseR = 9.0;
  let baseY = 0.0;
  let baseAngle = 0.0;
  let lookY = -0.5;

  if (idle) {
    baseAngle = timeSec * 0.055;
    baseR = 9.6 * aspectScale;
    baseY = 0.4 + Math.sin(timeSec * 0.25) * 0.3;
    lookY = -0.2;
  } else if (timeSec < 5.2) {
    // 0.0 -> 5.2s: Bud & stem assembly
    const p = smoothstep(0.0, 5.2, timeSec);
    baseAngle = THREE.MathUtils.lerp(-0.12, 0.24, p);
    baseR = THREE.MathUtils.lerp(9.6, 7.9, p) * aspectScale;
    baseY = THREE.MathUtils.lerp(-0.25, 0.05, p);
    lookY = THREE.MathUtils.lerp(-0.9, -0.58, p);
  } else if (timeSec < 11.2) {
    // 5.2 -> 11.2s: Slow arc around unfurling bloom
    const p = easeInOutQuad((timeSec - 5.2) / 6.0);
    baseAngle = THREE.MathUtils.lerp(0.24, 0.92, p);
    baseR = THREE.MathUtils.lerp(7.9, 6.7, p) * aspectScale;
    baseY = THREE.MathUtils.lerp(0.05, 1.9, p);
    lookY = THREE.MathUtils.lerp(-0.58, 0.12, p);
  } else if (timeSec < 15.8) {
    // 11.2 -> 15.8s: Macro sweep past green stem phrases then upward beneath canopy
    const p = smoothstep(11.2, 15.8, timeSec);
    baseAngle = THREE.MathUtils.lerp(0.92, 2.08, p);
    const closeScale = aspect < 0.85 ? THREE.MathUtils.lerp(1.0, aspectScale, 0.55) : 1.0;
    baseR = (THREE.MathUtils.lerp(6.7, 3.85, Math.min(1, p * 1.25)) - Math.sin(p * Math.PI) * 0.2) * closeScale;
    baseY = THREE.MathUtils.lerp(1.9, -1.35, Math.min(1, p * 1.15)) + Math.max(0, p - 0.58) * 3.1;
    lookY = THREE.MathUtils.lerp(0.12, -0.88, Math.sin(p * Math.PI * 0.85));
  } else if (timeSec < 20.2) {
    // 15.8 -> 20.2s: High three-quarter top-down hero shot of the full bloomed rose
    const p = smoothstep(15.8, 20.2, timeSec);
    baseAngle = THREE.MathUtils.lerp(2.08, 3.45, p);
    baseR = THREE.MathUtils.lerp(3.85, 5.95, p) * aspectScale;
    baseY = THREE.MathUtils.lerp(1.45, 5.75, p) * (aspect < 0.85 ? 1.12 : 1.0);
    lookY = THREE.MathUtils.lerp(0.1, 0.05, p);
  } else if (timeSec < 26.2) {
    // 20.2 -> 26.2s: Smooth forward turn around to face her emerging 3D typographic portrait
    const p = smoothstep(20.2, 26.2, timeSec);
    baseAngle = THREE.MathUtils.lerp(3.45, Math.PI * 2.0, p);
    const portraitDist = aspect < 0.85 ? 6.85 * Math.pow(0.85 / Math.max(0.42, aspect), 0.78) : 7.0;
    const startR = 5.95 * aspectScale;
    baseR = THREE.MathUtils.lerp(startR, portraitDist, p);
    const startY = 5.75 * (aspect < 0.85 ? 1.12 : 1.0);
    baseY = THREE.MathUtils.lerp(startY, 0.36, p);
    const endLookY = aspect < 0.85 ? -0.58 : -0.18;
    lookY = THREE.MathUtils.lerp(0.05, endLookY, p);
  } else {
    // 26.2s+: Gentle living front-facing sway so her portrait shows subtle 3D parallax
    const swayT = timeSec - 26.2;
    baseAngle = Math.PI * 2.0 + Math.sin(swayT * 0.28) * 0.13;
    const portraitDist = aspect < 0.85 ? 6.85 * Math.pow(0.85 / Math.max(0.42, aspect), 0.78) : 7.0;
    baseR = portraitDist + Math.sin(swayT * 0.2) * 0.18;
    baseY = 0.36 + Math.cos(swayT * 0.24) * 0.14;
    lookY = aspect < 0.85 ? -0.58 : -0.18;
  }

  const maxYaw = timeSec >= 20.2 ? 0.42 : 0.75;
  const clampedYaw = THREE.MathUtils.clamp(yawOffset, -maxYaw, maxYaw);
  const finalAngle = baseAngle + clampedYaw;
  const finalY = Math.max(-2.6, baseY + pitchOffset * 2.6);

  outPos.set(Math.sin(finalAngle) * baseR, finalY, Math.cos(finalAngle) * baseR);
  outLook.set(0, lookY, 0);
}

export default function FlowerScene({ renderApiRef, onReady }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x020206, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.96;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x020206);

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 90);
    const camPos = new THREE.Vector3();
    const camLook = new THREE.Vector3();

    // Deep-space background stardust
    const dustCount = 520;
    const dustPos = new Float32Array(dustCount * 3);
    const dustSize = new Float32Array(dustCount);
    const dustSeed = new Float32Array(dustCount);
    const dustColor = new Float32Array(dustCount * 3);
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    const dPink = new THREE.Color('#f9a8d4');
    const dWhite = new THREE.Color('#f8fafc');
    const dGold = new THREE.Color('#fde68a');
    const dTmp = new THREE.Color();
    for (let i = 0; i < dustCount; i++) {
      const r = 4.2 + rand() * 16.5;
      const th = rand() * Math.PI * 2;
      const ph = Math.acos(2 * rand() - 1);
      dustPos[i * 3 + 0] = r * Math.sin(ph) * Math.cos(th);
      dustPos[i * 3 + 1] = r * Math.cos(ph) * 0.9;
      dustPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
      dustSize[i] = 0.08 + rand() * 0.24;
      dustSeed[i] = rand();
      const pick = rand();
      if (pick < 0.45) dTmp.copy(dPink);
      else if (pick < 0.8) dTmp.copy(dWhite);
      else dTmp.copy(dGold);
      dustColor[i * 3 + 0] = dTmp.r;
      dustColor[i * 3 + 1] = dTmp.g;
      dustColor[i * 3 + 2] = dTmp.b;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute('aSize', new THREE.BufferAttribute(dustSize, 1));
    dustGeo.setAttribute('aSeed', new THREE.BufferAttribute(dustSeed, 1));
    dustGeo.setAttribute('aColor', new THREE.BufferAttribute(dustColor, 3));
    const dustMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: STARDUST_VERTEX_SHADER,
      fragmentShader: STARDUST_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    scene.add(new THREE.Points(dustGeo, dustMat));

    const atlas = createTextAtlas();
    const attrs = generateFlowerAttributes(atlas.aspectRatios, atlas.cellUV);

    const basePlane = new THREE.PlaneGeometry(1, 1);
    const instGeo = new THREE.InstancedBufferGeometry();
    instGeo.index = basePlane.index;
    instGeo.attributes.position = basePlane.attributes.position;
    instGeo.attributes.uv = basePlane.attributes.uv;
    instGeo.instanceCount = TOTAL_SENTENCES;

    // Pack flower + portrait attributes cleanly into 8 instanced vec3/vec4 attributes (10 total with position & uv)
    const scatterDelay = new Float32Array(TOTAL_SENTENCES * 4);
    const budRole = new Float32Array(TOTAL_SENTENCES * 4);
    const colorBright = new Float32Array(TOTAL_SENTENCES * 4);
    const initialScales = new Float32Array(TOTAL_SENTENCES * 4);
    const initialPortraitPosOrder = new Float32Array(TOTAL_SENTENCES * 4);
    const initialPortraitColBright = new Float32Array(TOTAL_SENTENCES * 4);

    for (let i = 0; i < TOTAL_SENTENCES; i++) {
      scatterDelay[i * 4 + 0] = attrs.scatterPos[i * 3 + 0];
      scatterDelay[i * 4 + 1] = attrs.scatterPos[i * 3 + 1];
      scatterDelay[i * 4 + 2] = attrs.scatterPos[i * 3 + 2];
      scatterDelay[i * 4 + 3] = attrs.delays[i];

      budRole[i * 4 + 0] = attrs.budPos[i * 3 + 0];
      budRole[i * 4 + 1] = attrs.budPos[i * 3 + 1];
      budRole[i * 4 + 2] = attrs.budPos[i * 3 + 2];
      budRole[i * 4 + 3] = attrs.roles[i];

      colorBright[i * 4 + 0] = attrs.colors[i * 3 + 0];
      colorBright[i * 4 + 1] = attrs.colors[i * 3 + 1];
      colorBright[i * 4 + 2] = attrs.colors[i * 3 + 2];
      colorBright[i * 4 + 3] = attrs.brightness[i];

      initialScales[i * 4 + 0] = attrs.scales[i * 2 + 0];
      initialScales[i * 4 + 1] = attrs.scales[i * 2 + 1];
      initialScales[i * 4 + 2] = attrs.scales[i * 2 + 0];
      initialScales[i * 4 + 3] = attrs.scales[i * 2 + 1];

      initialPortraitPosOrder[i * 4 + 0] = attrs.bloomPos[i * 3 + 0];
      initialPortraitPosOrder[i * 4 + 1] = attrs.bloomPos[i * 3 + 1];
      initialPortraitPosOrder[i * 4 + 2] = attrs.bloomPos[i * 3 + 2];
      initialPortraitPosOrder[i * 4 + 3] = 0;

      initialPortraitColBright[i * 4 + 0] = attrs.colors[i * 3 + 0];
      initialPortraitColBright[i * 4 + 1] = attrs.colors[i * 3 + 1];
      initialPortraitColBright[i * 4 + 2] = attrs.colors[i * 3 + 2];
      initialPortraitColBright[i * 4 + 3] = attrs.brightness[i];
    }

    instGeo.setAttribute('aScatterDelay', new THREE.InstancedBufferAttribute(scatterDelay, 4));
    instGeo.setAttribute('aBudRole', new THREE.InstancedBufferAttribute(budRole, 4));
    instGeo.setAttribute('aBloomPos', new THREE.InstancedBufferAttribute(attrs.bloomPos, 3));
    instGeo.setAttribute('aColorBright', new THREE.InstancedBufferAttribute(colorBright, 4));
    instGeo.setAttribute('aUvRect', new THREE.InstancedBufferAttribute(attrs.uvRects, 4));

    const scalesAttr = new THREE.InstancedBufferAttribute(initialScales, 4);
    const portraitPosOrderAttr = new THREE.InstancedBufferAttribute(initialPortraitPosOrder, 4);
    const portraitColBrightAttr = new THREE.InstancedBufferAttribute(initialPortraitColBright, 4);

    instGeo.setAttribute('aScales', scalesAttr);
    instGeo.setAttribute('aPortraitPosOrder', portraitPosOrderAttr);
    instGeo.setAttribute('aPortraitColBright', portraitColBrightAttr);
    instGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 32);

    const wordMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uIdleTime: { value: 0 },
        uIdleBlend: { value: 1.0 },
        uAtlas: { value: atlas.texture },
      },
      vertexShader: WORD_VERTEX_SHADER,
      fragmentShader: WORD_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
    });

    const flowerMesh = new THREE.Mesh(instGeo, wordMat);
    flowerMesh.frustumCulled = false;
    scene.add(flowerMesh);

    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.32,
      0.40,
      0.46
    );
    composer.addPass(bloomPass);

    // Gentle touch / mouse tilt
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let targetYaw = 0;
    let targetPitch = 0;
    let curYaw = 0;
    let curPitch = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetYaw = THREE.MathUtils.clamp(targetYaw - dx * 0.0045, -0.75, 0.75);
      targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.0032, -0.35, 0.38);
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.style.touchAction = 'none';
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    let idleBlend = 1.0;

    const renderAtTime = (t, opts = {}) => {
      const idle = Boolean(opts.idle);
      const instant = Boolean(opts.instant);

      const targetIdle = idle ? 1.0 : 0.0;
      idleBlend = instant ? targetIdle : THREE.MathUtils.lerp(idleBlend, targetIdle, 0.06);

      if (!isDragging && !instant) {
        targetYaw *= 0.99;
        targetPitch *= 0.99;
      }
      curYaw = instant ? 0 : curYaw + (targetYaw - curYaw) * 0.09;
      curPitch = instant ? 0 : curPitch + (targetPitch - curPitch) * 0.09;

      const idleClock = typeof opts.idleTime === 'number' ? opts.idleTime : t;
      wordMat.uniforms.uTime.value = idle ? 0 : t;
      wordMat.uniforms.uIdleTime.value = idleClock;
      wordMat.uniforms.uIdleBlend.value = idleBlend;
      dustMat.uniforms.uTime.value = idle ? idleClock : t;

      // Subtle glowing halo around her portrait while keeping eyes/glasses/smile crisp
      const portraitBloomFade = idle ? 0.0 : smoothstep(20.2, 26.2, t);
      bloomPass.strength = THREE.MathUtils.lerp(0.32, 0.28, portraitBloomFade);
      bloomPass.threshold = THREE.MathUtils.lerp(0.46, 0.44, portraitBloomFade);

      computeCameraPose(
        idle ? idleClock : t,
        camera.aspect,
        idle,
        curYaw,
        curPitch,
        camPos,
        camLook
      );
      camera.position.copy(camPos);
      camera.lookAt(camLook);
      composer.render();
    };

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer.setSize(w, h);
      bloomPass.resolution.set(w, h);
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    if (renderApiRef) {
      renderApiRef.current = { renderAtTime };
    }

    // Load portrait point cloud before signaling ready so both capture & live playback have it immediately
    fetch('./portrait.bin')
      .then((res) => (res.ok ? res.arrayBuffer() : Promise.reject(new Error(`portrait.bin HTTP ${res.status}`))))
      .then((buf) => {
        if (disposed) return;
        const unpacked = unpackPortraitBin(buf, attrs.scales);
        portraitPosOrderAttr.array.set(unpacked.pPosOrder);
        portraitColBrightAttr.array.set(unpacked.pColBright);
        scalesAttr.array.set(unpacked.packedScales);
        portraitPosOrderAttr.needsUpdate = true;
        portraitColBrightAttr.needsUpdate = true;
        scalesAttr.needsUpdate = true;
      })
      .catch((err) => {
        console.warn('[FlowerScene] Could not load portrait.bin:', err);
      })
      .finally(() => {
        if (disposed) return;
        renderAtTime(0, { idle: true, instant: true });
        if (onReady) onReady();
      });

    return () => {
      disposed = true;
      ro.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      if (renderApiRef) renderApiRef.current = null;
      basePlane.dispose();
      instGeo.dispose();
      wordMat.dispose();
      atlas.texture.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      bloomPass.dispose();
      composer.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, [renderApiRef, onReady]);

  return <div ref={containerRef} className="scene-canvas-host" />;
}
