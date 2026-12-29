// Vẽ đồ thị và bảng biến thiên bằng SVG
const xmlE = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const veDT = ({ x: [a, b], y: [c, d], f = [], to = [], pt = [], tc = [], w = 360, h = 250, nhan = '' }) => {
  const m = 14, X = v => m + (v - a) / (b - a) * (w - 2 * m), Y = v => h - m - (v - c) / (d - c) * (h - 2 * m), n = v => v.toFixed(1);
  let s = `<svg class="dt" viewBox="0 0 ${w} ${h}" role="img" aria-label="${xmlE(nhan || 'Đồ thị')}">`, g = '';
  for (let i = Math.ceil(a); i <= b; i++) g += `M${n(X(i))} ${m}V${h - m}`;
  for (let i = Math.ceil(c); i <= d; i++) g += `M${m} ${n(Y(i))}H${w - m}`;
  s += `<path class="luoi" d="${g}"/>`;
  to.forEach(t => { let p = `M${n(X(t.a))} ${n(Y(t.g ? t.g(t.a) : 0))}`; for (let i = 0; i <= 80; i++) { const x = t.a + (t.b - t.a) * i / 80; p += `L${n(X(x))} ${n(Y(t.f(x)))}`; } for (let i = 80; i >= 0; i--) { const x = t.a + (t.b - t.a) * i / 80; p += `L${n(X(x))} ${n(Y(t.g ? t.g(x) : 0))}`; } s += `<path class="to" d="${p}Z"/>`; });
  const x0 = Math.min(Math.max(0, a), b), y0 = Math.min(Math.max(0, c), d);
  s += `<path class="truc" d="M${m} ${n(Y(y0))}H${w - 6}m-7 -4l7 4l-7 4M${n(X(x0))} ${h - m}V6m-4 7l4 -7l4 7"/><text x="${w - 12}" y="${n(Y(y0) - 8)}">x</text><text x="${n(X(x0) + 9)}" y="14">y</text><text x="${n(X(x0) - 11)}" y="${n(Y(y0) + 14)}">O</text>`;
  tc.forEach(t => s += t.f ? `<path class="tc" d="M${n(X(a))} ${n(Y(t.f(a)))}L${n(X(b))} ${n(Y(t.f(b)))}"/>` : 'x' in t ? `<path class="tc" d="M${n(X(t.x))} ${m}V${h - m}"/>` : `<path class="tc" d="M${m} ${n(Y(t.y))}H${w - m}"/>`);
  f.forEach((q, k) => { let p = '', on = false; for (let i = 0; i <= 400; i++) { const x = a + (b - a) * i / 400, y = q.f(x); if (!(y > c - .02 * (d - c) && y < d + .02 * (d - c))) { on = false; continue; } p += (on ? 'L' : 'M') + n(X(x)) + ' ' + n(Y(y)); on = true; } s += `<path class="do do${k}" d="${p}"/>`; });
  pt.forEach(([x, y, t, dx = 7, dy = -7, dong]) => { if (dong) s += `<path class="tc" d="M${n(X(x))} ${n(Y(y0))}V${n(Y(y))}H${n(X(x0))}"/>`; s += `<circle class="cham" cx="${n(X(x))}" cy="${n(Y(y))}" r="3.6"/>`; if (t) s += `<text class="nh" x="${n(X(x) + dx)}" y="${n(Y(y) + dy)}">${xmlE(t)}</text>`; });
  return s + '</svg>';
};
// x: các mốc; s: dấu y' trên từng khoảng; y: giá trị tại mốc, mảng [trái, phải] nếu không xác định; kh: bỏ dòng giá trị
const veBBT = ({ x, s, y, ten = 'y', dao = "y'" }) => {
  const n = x.length, w = Math.max(340, 70 + (n - 1) * 100), X = i => 82 + i * (w - 112) / (n - 1), up = 92, dn = 158, mid = 125;
  const lay = v => String(v).replace('-', '−');
  let o = `<svg class="bbt" viewBox="0 0 ${w} 176" role="img" aria-label="Bảng biến thiên"><path class="ke" d="M50 4V172M4 34H${w - 4}M4 66H${w - 4}"/><text x="26" y="24">x</text><text x="26" y="55">${dao}</text><text x="26" y="${mid + 5}">${ten}</text>`;
  // vị trí cao/thấp ở hai phía của mốc, suy ra từ dấu đạo hàm
  const T_ = i => s[i - 1] === '+' ? up : dn, P_ = i => s[i] === '+' ? dn : up;
  const mt = (x1, y1, x2, y2) => { const d = Math.hypot(x2 - x1, y2 - y1), c = (x2 - x1) / d, g = (y2 - y1) / d; return `<path class="mt" d="M${x1} ${y1}L${x2} ${y2}m${-8 * c + 4 * g} ${-8 * g - 4 * c}L${x2} ${y2}l${-8 * c - 4 * g} ${-8 * g + 4 * c}"/>`; };
  x.forEach((v, i) => {
    o += `<text x="${X(i)}" y="24">${lay(v)}</text>`; const g = Array.isArray(y[i]);
    if (i && i < n - 1) o += g ? `<path class="ke" d="M${X(i) - 2} 34V172M${X(i) + 2} 34V172"/>` : `<text x="${X(i)}" y="55">0</text>`;
    if (g) o += `<text x="${X(i) - 20}" y="${T_(i) + 5}">${lay(y[i][0])}</text><text x="${X(i) + 20}" y="${P_(i) + 5}">${lay(y[i][1])}</text>`;
    else o += `<text x="${X(i)}" y="${(i ? T_(i) : P_(0)) + 5}">${lay(y[i])}</text>`;
    if (i < n - 1) { const l = X(i) + (g ? 38 : 20), r = X(i + 1) - (Array.isArray(y[i + 1]) ? 38 : 20); o += `<text x="${(X(i) + X(i + 1)) / 2}" y="55">${s[i] === '-' ? '−' : '+'}</text>` + mt(l, P_(i), r, T_(i + 1)); }
  });
  return `<div class="cuon">${o}</svg></div>`;
};
const bangGN = (ten, nhom, ts, donvi = 'Số lượng') => `<div class="cuon"><table class="gn"><tr><th>${ten}</th>${nhom.map(([a, b]) => `<td>$[${so(a)};${so(b)})$</td>`).join('')}</tr><tr><th>${donvi}</th>${ts.map(t => `<td>${t}</td>`).join('')}</tr></table></div>`;
