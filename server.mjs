import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const port = 5173;
const types = {
  '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8',
  '.json':'application/json; charset=utf-8', '.sql':'text/plain; charset=utf-8', '.ttf':'font/ttf', '.png':'image/png', '.svg':'image/svg+xml; charset=utf-8', '.webp':'image/webp', '.jpg':'image/jpeg'
};

const server = http.createServer((req, res) => {
  const requested = decodeURIComponent((req.url || '/').split('?')[0]);
  const relative = requested === '/' ? 'index.html' : requested.replace(/^\/+/, '');
  const file = path.resolve(root, relative);
  if (!file.startsWith(root)) { res.writeHead(403); res.end('Forbidden'); return; }
  fs.stat(file, (err, info) => {
    if (err || !info.isFile()) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, {'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream'});
    fs.createReadStream(file).pipe(res);
  });
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Tro tan tra mang dang chay tai http://localhost:${port}`);
  const nets = os.networkInterfaces();
  const ips = Object.values(nets).flat().filter(x => x && x.family === 'IPv4' && !x.internal).map(x => x.address);
  for (const ip of ips) console.log(`Nguoi cung Wi-Fi truy cap tai http://${ip}:${port}`);
  console.log('Dong cua so nay de dung web.');
});
