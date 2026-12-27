import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT, 'dist');
const OUT_DIR = path.join(ROOT, 'output', 'mobile-preview');
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const rawUrl = (req.url || '/').split('?')[0];
      const safePath = rawUrl === '/' ? '/index.html' : rawUrl;
      const filePath = path.join(DIST_DIR, path.normalize(safePath).replace(/^(\.\.(\/|\\|$))+/, ''));
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

async function run() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const { server, port } = await startServer();
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    protocolTimeout: 60000,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--use-gl=angle',
      '--use-angle=metal',
      '--enable-webgl',
      '--ignore-gpu-blocklist',
      '--window-size=390,844',
    ],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });

    const errors = [];
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    page.on('pageerror', (e) => errors.push(e.message));

    await page.goto(`http://127.0.0.1:${port}/?capture=1`, { waitUntil: 'networkidle0', timeout: 30000 });
    await page.waitForFunction(() => window.__READY__ !== undefined, { timeout: 15000 });
    await page.evaluate(() => window.__READY__);
    await page.evaluate(() => document.fonts.ready);

    const shots = [
      { file: '01_start_play.png', started: false, time: 1.0 },
      { file: '02_flower_hero.png', started: true, time: 18.8 },
      { file: '03_morph_swirl.png', started: true, time: 23.0 },
      { file: '04_portrait.png', started: true, time: 26.6 },
      { file: '05_final_quote.png', started: true, time: 29.0 },
    ];

    for (const s of shots) {
      await page.evaluate((view) => window.__SET_VIEW__(view), { started: s.started, time: s.time });
      // Allow CSS opacity transition to settle (disable transitions cleanly only if needed)
      await page.addStyleTag({ content: '*, *::before, *::after { transition-duration: 0s !important; }' }).catch(() => {});
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      const outPath = path.join(OUT_DIR, s.file);
      await page.screenshot({ path: outPath, type: 'png' });
      console.log(`[mobile-preview] Saved ${outPath}`);
    }

    console.log(`[mobile-preview] Console errors: ${errors.length}`);
    if (errors.length) console.warn(errors);
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
