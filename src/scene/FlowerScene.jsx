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

export const DURATION_INTRO = 24.0;

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function easeInOutQuad(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function computeCameraPose(timeSec, aspect, idle, yawOffset, pitchOffset, outPos, outLook) {
  // Automatically pull back on narrow portrait phone screens so no petals clip horizontally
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
  } else if (timeSec < 5.6) {
    // 0.0 -> 5.6s: Phrases swirl inward and form glowing rosebud + stem
    const p = smoothstep(0.0, 5.6, timeSec);
    baseAngle = THREE.MathUtils.lerp(-0.12, 0.24, p);
    baseR = THREE.MathUtils.lerp(9.6, 7.9, p) * aspectScale;
    baseY = THREE.MathUtils.lerp(-0.25, 0.05, p);
    lookY = THREE.MathUtils.lerp(-0.9, -0.58, p);
  } else if (timeSec < 11.8) {
    // 5.6 -> 11.8s: Slow graceful arc as all 6 petal rings unfurl
    const p = easeInOutQuad((timeSec - 5.6) / 6.2);
    baseAngle = THREE.MathUtils.lerp(0.24, 0.92, p);
    baseR = THREE.MathUtils.lerp(7.9, 6.7, p) * aspectScale;
    baseY = THREE.MathUtils.lerp(0.05, 1.9, p);
    lookY = THREE.MathUtils.lerp(-0.58, 0.12, p);
  } else if (timeSec < 16.8) {
    // 11.8 -> 16.8s: Macro sweep past crisp green stem phrases then upward beneath the canopy
    const p = smoothstep(11.8, 16.8, timeSec);
    baseAngle = THREE.MathUtils.lerp(0.92, 2.08, p);
    const closeScale = aspect < 0.85 ? THREE.MathUtils.lerp(1.0, aspectScale, 0.55) : 1.0;
    baseR = (THREE.MathUtils.lerp(6.7, 3.85, Math.min(1, p * 1.25)) - Math.sin(p * Math.PI) * 0.2) * closeScale;
    baseY = THREE.MathUtils.lerp(1.9, -1.35, Math.min(1, p * 1.15)) + Math.max(0, p - 0.58) * 3.1;
    lookY = THREE.MathUtils.lerp(0.12, -0.88, Math.sin(p * Math.PI * 0.85));
  } else if (timeSec < 21.8) {
    // 16.8 -> 21.8s: Pull smoothly up into a high three-quarter top-down hero shot
    const p = smoothstep(16.8, 21.8, timeSec);
    baseAngle = THREE.MathUtils.lerp(2.08, 3.25, p);
    baseR = THREE.MathUtils.lerp(3.85, 5.95, p) * aspectScale;
    baseY = THREE.MathUtils.lerp(1.45, 5.85, p) * (aspect < 0.85 ? 1.12 : 1.0);
    // Shift look target slightly down at end so flower sits beautifully above the final quote
    const endLookY = aspect < 0.85 ? -0.92 : -0.45;
    lookY = THREE.MathUtils.lerp(0.1, endLookY, p);
  } else {
    // 21.8s+: Infinite tranquil hero orbit around the bloomed flower (never resets abruptly)
    const orbitT = timeSec - 21.8;
    baseAngle = 3.25 + orbitT * 0.14;
    baseR = (5.95 + Math.sin(orbitT * 0.22) * 0.28) * aspectScale;
    baseY = (5.85 + Math.cos(orbitT * 0.18) * 0.28) * (aspect < 0.85 ? 1.12 : 1.0);
    lookY = aspect < 0.85 ? -0.92 : -0.45;
  }

  const finalAngle = baseAngle + yawOffset;
  const finalY = Math.max(-2.6, baseY + pitchOffset * 3.4);

  outPos.set(Math.sin(finalAngle) * baseR, finalY, Math.cos(finalAngle) * baseR);
  outLook.set(0, lookY, 0);
}

export default function FlowerScene({ renderApiRef, onReady }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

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
    renderer.toneMappingExposure = 0.94;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x020206);

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 90);
    const camPos = new THREE.Vector3();
    const camLook = new THREE.Vector3();

    // Subtle deep-space background stardust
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
    const dMint = new THREE.Color('#86efac');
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
      if (pick < 0.5) dTmp.copy(dPink);
      else if (pick < 0.85) dTmp.copy(dWhite);
      else dTmp.copy(dMint);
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
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    // Build Unicode text atlas & 22,186 instanced word quads
    const atlas = createTextAtlas();
    const attrs = generateFlowerAttributes(atlas.aspectRatios, atlas.cellUV);

    const basePlane = new THREE.PlaneGeometry(1, 1);
    const instGeo = new THREE.InstancedBufferGeometry();
    instGeo.index = basePlane.index;
    instGeo.attributes.position = basePlane.attributes.position;
    instGeo.attributes.uv = basePlane.attributes.uv;
    instGeo.instanceCount = TOTAL_SENTENCES;

    instGeo.setAttribute('aScatterPos', new THREE.InstancedBufferAttribute(attrs.scatterPos, 3));
    instGeo.setAttribute('aBudPos', new THREE.InstancedBufferAttribute(attrs.budPos, 3));
    instGeo.setAttribute('aBloomPos', new THREE.InstancedBufferAttribute(attrs.bloomPos, 3));
    instGeo.setAttribute('aColor', new THREE.InstancedBufferAttribute(attrs.colors, 3));
    instGeo.setAttribute('aScale', new THREE.InstancedBufferAttribute(attrs.scales, 2));
    instGeo.setAttribute('aUvRect', new THREE.InstancedBufferAttribute(attrs.uvRects, 4));
    instGeo.setAttribute('aDelay', new THREE.InstancedBufferAttribute(attrs.delays, 1));
    instGeo.setAttribute('aBrightness', new THREE.InstancedBufferAttribute(attrs.brightness, 1));
    instGeo.setAttribute('aRole', new THREE.InstancedBufferAttribute(attrs.roles, 1));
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

    // Postprocessing bloom
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.32,
      0.42,
      0.46
    );
    composer.addPass(bloomPass);

    // Gentle touch / mouse tilt interaction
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
      targetYaw = THREE.MathUtils.clamp(targetYaw - dx * 0.005, -0.75, 0.75);
      targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.0035, -0.35, 0.42);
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

    renderAtTime(0, { idle: true, instant: true });
    if (onReady) onReady();

    return () => {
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
