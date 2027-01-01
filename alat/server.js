const http = require('http'), fs = require('fs'), path = require('path'), akar = path.resolve(__dirname, '..');
const TIPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webp': 'image/webp', '.woff2': 'font/woff2' };
http.createServer((q, r) => {
  const f = path.join(akar, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!f.startsWith(akar + path.sep)) return r.writeHead(403).end();
  fs.readFile(f, (e, b) => e ? r.writeHead(404).end() : r.writeHead(200, { 'Content-Type': TIPE[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }).end(b));
}).listen(5184, process.argv[2] === 'ponsel' ? '0.0.0.0' : '127.0.0.1', () => {
  if (process.argv[2] === 'ponsel') for (const a of Object.values(require('os').networkInterfaces()).flat()) if (a.family === 'IPv4' && !a.internal) console.log(`Buka di ponsel: http://${a.address}:5184/`);
});
