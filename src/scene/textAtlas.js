import * as THREE from 'three';
import { LANGUAGE_DATA, EXTRA_KAZAKH_PHRASE } from '../data/languageData.js';

const ATLAS_WIDTH = 2048;
const ATLAS_HEIGHT = 2048;
const COLS = 4;
const ROWS = 30;
const CELL_W = ATLAS_WIDTH / COLS; // 512
const CELL_H = ATLAS_HEIGHT / ROWS; // ~68.26

const FONT_STACK =
  '"SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "PingFang TC", "Hiragino Sans", "Apple SD Gothic Neo", "Geeza Pro", "Kohinoor Devanagari", "Kohinoor Bangla", "Noto Sans", "Arial Unicode MS", sans-serif';

export function createTextAtlas() {
  const canvas = document.createElement('canvas');
  canvas.width = ATLAS_WIDTH;
  canvas.height = ATLAS_HEIGHT;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, ATLAS_WIDTH, ATLAS_HEIGHT);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const phrases = [...LANGUAGE_DATA.map((item) => item.text), EXTRA_KAZAKH_PHRASE];
  const count = phrases.length; // 118 phrases in 4x30=120 grid
  const aspectRatios = new Float32Array(count);
  const uvHalfWidths = new Float32Array(count);
  const cellUV = new Float32Array(count * 4); // u0, v0, u1, v1

  const maxTextWidth = CELL_W - 36;
  const baseFontSize = 36;

  for (let i = 0; i < count; i++) {
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const xCenter = col * CELL_W + CELL_W * 0.5;
    const yCenter = row * CELL_H + CELL_H * 0.5;
    const phrase = phrases[i];

    let fontSize = baseFontSize;
    ctx.font = `600 ${fontSize}px ${FONT_STACK}`;
    let metrics = ctx.measureText(phrase);

    while (metrics.width > maxTextWidth && fontSize > 16) {
      fontSize -= 2;
      ctx.font = `600 ${fontSize}px ${FONT_STACK}`;
      metrics = ctx.measureText(phrase);
    }

    const textW = Math.min(CELL_W - 12, Math.max(48, metrics.width + 18));
    const textH = CELL_H - 8;

    // Subtle soft white halo inside the atlas for crispness and legibility
    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(255, 255, 255, 0.45)';
    ctx.shadowBlur = 4;
    ctx.fillText(phrase, xCenter, yCenter + 1);
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(phrase, xCenter, yCenter + 1);
    ctx.restore();

    const halfWFraction = Math.min(0.49, (textW * 0.5) / CELL_W);
    const padVFraction = 0.04;

    const uCenter = (col + 0.5) / COLS;
    const uSpan = halfWFraction / COLS;
    const u0 = uCenter - uSpan;
    const u1 = uCenter + uSpan;

    // THREE.CanvasTexture flipY = true => canvas row 0 is at v = 1.0
    const vTop = 1.0 - (row + padVFraction) / ROWS;
    const vBot = 1.0 - (row + 1 - padVFraction) / ROWS;

    cellUV[i * 4 + 0] = u0;
    cellUV[i * 4 + 1] = vBot;
    cellUV[i * 4 + 2] = u1;
    cellUV[i * 4 + 3] = vTop;

    aspectRatios[i] = Math.max(1.5, Math.min(5.6, textW / textH));
    uvHalfWidths[i] = halfWFraction;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.flipY = true;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.anisotropy = 8;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;

  return {
    texture,
    cols: COLS,
    rows: ROWS,
    aspectRatios,
    uvHalfWidths,
    cellUV,
    count,
  };
}
