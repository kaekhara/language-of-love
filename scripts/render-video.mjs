import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT, 'dist');
const OUT_DIR = path.join(ROOT, 'output');
const PREVIEW_DIR = path.join(OUT_DIR, 'preview-frames');
const OUTPUT_MP4 = path.join(OUT_DIR, 'language-of-love-reel.mp4');

const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const FFMPEG_PATH = '/opt/homebrew/bin/ffmpeg';

const FPS = 30;
const DURATION_SEC = 22;
const TOTAL_FRAMES = FPS * DURATION_SEC; // 660
const PREVIEW_ONLY = process.argv.includes('--preview-only');
const PREVIEW_TIMES = [1.5, 3.8, 7.2, 11.2, 15.2, 19.8];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
};

function startStaticServer() {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const rawUrl = (req.url || '/').split('?')[0];
      const safePath = rawUrl === '/' ? '/index.html' : rawUrl;
      const filePath = path.join(DIST_DIR, path.normalize(safePath).replace(/^(\.\.(\/|\\|$))+/, ''));
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath);
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function launchBrowserWithWebGL(url) {
  const configs = [
    {
      name: 'Metal ANGLE',
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--use-gl=angle',
        '--use-angle=metal',
        '--enable-webgl',
        '--ignore-gpu-blocklist',
      ],
    },
    {
      name: 'SwiftShader WebGL',
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--use-gl=angle',
        '--use-angle=swiftshader',
        '--enable-unsafe-swiftshader',
        '--enable-webgl',
        '--ignore-gpu-blocklist',
      ],
    },
  ];

  for (const cfg of configs) {
    let browser;
    try {
      console.log(`[render] Trying Chrome launch with ${cfg.name}...`);
      browser = await puppeteer.launch({
        executablePath: CHROME_PATH,
        headless: 'new',
        protocolTimeout: 60000,
        args: [...cfg.args, '--window-size=540,960'],
      });
      const page = await browser.newPage();
      await page.setViewport({ width: 540, height: 960, deviceScaleFactor: 2 });

      const consoleErrors = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('pageerror', (err) => consoleErrors.push(err.message));

      await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
      await page.waitForFunction(() => window.__READY__ !== undefined, { timeout: 15000 });
      await Promise.race([
        page.evaluate(() => window.__READY__),
        new Promise((_, reject) => setTimeout(() => reject(new Error('window.__READY__ timed out after 15s')), 15000)),
      ]);
      // Give fonts a tick to settle and re-render first frame
      await page.evaluate(async () => {
        await document.fonts.ready;
        window.__SET_TIME__(1.5);
      });

      const webglOk = await page.evaluate(() => {
        const c = document.querySelector('canvas');
        if (!c || c.width === 0 || c.height === 0) return false;
        const gl = c.getContext('webgl2') || c.getContext('webgl');
        return Boolean(gl && !gl.isContextLost());
      });

      if (!webglOk) {
        throw new Error(`WebGL context missing or lost (${cfg.name}). Errors: ${consoleErrors.join(' | ')}`);
      }

      console.log(`[render] WebGL ready using ${cfg.name}. Console errors: ${consoleErrors.length}`);
      if (consoleErrors.length) {
        console.warn('[render] Console errors:', consoleErrors);
      }
      return { browser, page };
    } catch (err) {
      console.warn(`[render] ${cfg.name} failed:`, err.message);
      if (browser) await browser.close().catch(() => {});
    }
  }
  throw new Error('Could not initialize WebGL in headless Chrome with either Metal or SwiftShader.');
}

async function run() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error('dist/ not found. Run "npm run build" first.');
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });
  if (PREVIEW_ONLY) {
    fs.mkdirSync(PREVIEW_DIR, { recursive: true });
  }

  const { server, port } = await startStaticServer();
  const url = `http://127.0.0.1:${port}/?capture=1`;
  let browser;

  try {
    const launched = await launchBrowserWithWebGL(url);
    browser = launched.browser;
    const { page } = launched;

    if (PREVIEW_ONLY) {
      for (const t of PREVIEW_TIMES) {
        await page.evaluate((sec) => window.__SET_TIME__(sec), t);
        // Wait one animation frame for DOM HUD React commit
        await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
        const filename = `frame_${t.toFixed(1).replace('.', 's')}.png`;
        const filePath = path.join(PREVIEW_DIR, filename);
        await page.screenshot({ path: filePath, type: 'png' });
        console.log(`[preview] Saved ${filePath}`);
      }
      return;
    }

    console.log(`[render] Rendering ${TOTAL_FRAMES} frames (${DURATION_SEC}s @ ${FPS}fps) -> ${OUTPUT_MP4}`);
    const ffmpeg = spawn(FFMPEG_PATH, [
      '-y',
      '-f', 'image2pipe',
      '-vcodec', 'png',
      '-framerate', String(FPS),
      '-i', '-',
      '-c:v', 'libx264',
      '-preset', 'medium',
      '-crf', '18',
      '-pix_fmt', 'yuv420p',
      '-profile:v', 'high',
      '-level', '4.1',
      '-movflags', '+faststart',
      OUTPUT_MP4,
    ], { stdio: ['pipe', 'inherit', 'inherit'] });

    const ffmpegDone = new Promise((resolve, reject) => {
      ffmpeg.on('error', reject);
      ffmpeg.on('close', (code) => {
        if (code === 0) resolve();
        else reject(new Error(`ffmpeg exited with code ${code}`));
      });
    });

    const startTs = Date.now();
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const t = i / FPS;
      await page.evaluate((sec) => window.__SET_TIME__(sec), t);
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(r)));
      const buf = await page.screenshot({ type: 'png', optimizeForSpeed: true });
      const ok = ffmpeg.stdin.write(buf);
      if (!ok) {
        await new Promise((resolve) => ffmpeg.stdin.once('drain', resolve));
      }

      if ((i + 1) % 60 === 0 || i === TOTAL_FRAMES - 1) {
        const elapsed = ((Date.now() - startTs) / 1000).toFixed(1);
        console.log(`[render] Frame ${i + 1}/${TOTAL_FRAMES} (${(((i + 1) / TOTAL_FRAMES) * 100).toFixed(0)}%) - ${elapsed}s`);
      }
    }

    ffmpeg.stdin.end();
    await ffmpegDone;

    const stats = fs.statSync(OUTPUT_MP4);
    console.log(`[render] Done! ${OUTPUT_MP4} (${(stats.size / (1024 * 1024)).toFixed(2)} MB)`);
  } finally {
    if (browser) await browser.close().catch(() => {});
    server.close();
  }
}

run().catch((err) => {
  console.error('[render] FATAL:', err);
  process.exit(1);
});
