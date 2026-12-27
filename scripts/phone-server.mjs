import os from 'node:os';
import { spawn } from 'node:child_process';
import qrcode from 'qrcode-terminal';

function getLanIp() {
  const ifaces = os.networkInterfaces();
  for (const name of Object.keys(ifaces)) {
    for (const net of ifaces[name] || []) {
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return null;
}

const PORT = 5173;
const lanIp = getLanIp();

console.log('\n=== Language_of_Love — Mobile Preview ===\n');
if (lanIp) {
  const url = `http://${lanIp}:${PORT}`;
  console.log(`Открой на телефоне (в той же Wi-Fi сети): ${url}\n`);
  qrcode.generate(url, { small: true });
} else {
  console.log(`Не удалось определить LAN IP. Проверь Wi-Fi и открой http://<IP-твоего-Mac>:${PORT}`);
}
console.log(`\nЛокально на Mac: http://localhost:${PORT}\n`);

const child = spawn('npx', ['vite', '--host', '0.0.0.0', '--port', String(PORT)], {
  stdio: 'inherit',
  shell: true,
});

child.on('exit', (code) => process.exit(code ?? 0));
