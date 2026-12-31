// Mở web trên máy này: node may-chu.js rồi vào http://localhost:5212/web-toan-12/ (tua video được)
const http = require('http'), fs = require('fs'), path = require('path'), G = path.join(__dirname, '..');
const K = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.mp4': 'video/mp4', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg' };
http.createServer((q, s) => {
  let u; try { u = decodeURIComponent(q.url.split('?')[0]); } catch { s.writeHead(400); return s.end(); } if (u === '/') { s.writeHead(302, { Location: '/web-toan-12/' }); return s.end(); }
  if (u.endsWith('/')) u += 'index.html'; const f = path.normalize(path.join(G, u)), k = K[path.extname(f)];
  if (!f.startsWith(G + path.sep) || !k || !(f.startsWith(__dirname + path.sep) || path.extname(f) === '.mp4') || !fs.existsSync(f)) { s.writeHead(404); return s.end('Không có trang này'); }
  const n = fs.statSync(f).size, r = /bytes=(\d*)-(\d*)/.exec(q.headers.range || ''); let a = 0, b = n - 1; if (r) { if (r[1]) { a = +r[1]; if (r[2]) b = Math.min(+r[2], n - 1); } else a = Math.max(0, n - +r[2]); if (a > b) { s.writeHead(416); return s.end(); } }
  s.writeHead(r ? 206 : 200, { 'Content-Type': k, 'Content-Length': b - a + 1, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache', ...(r && { 'Content-Range': `bytes ${a}-${b}/${n}` }) }); fs.createReadStream(f, { start: a, end: b }).on('error', () => s.destroy()).pipe(s);
}).listen(5212, '127.0.0.1', () => console.log('http://localhost:5212/web-toan-12/'));
