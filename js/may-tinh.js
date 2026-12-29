// Phần tính toán của máy tính cầm tay: đọc biểu thức (không dùng eval), đổi ra phân số, căn, bội của π
const MT = (() => {
  const HAM = ['sin⁻¹', 'cos⁻¹', 'tan⁻¹', 'sin', 'cos', 'tan', 'ln', 'log', '³√', '√', 'abs'], gt = n => { if (n < 0 || n > 170 || n % 1) throw Error('Giai thừa cần số tự nhiên'); let k = 1; for (let i = 2; i <= n; i++) k *= i; return k; };
  // Trả về hàm theo x. do: true thì góc tính bằng độ
  const doc = (s, { do: D = true, ans = 0 } = {}) => {
    s = s.replace(/\s/g, '').replace(/,/g, '.').replace(/[−–]/g, '-').replace(/[*·]/g, '×').replace(/:/g, '÷').replace(/\//g, '÷').replace(/pi/gi, 'π').replace(/sqrt/g, '√'); let i = 0;
    const k = D ? Math.PI / 180 : 1, loi = t => { throw Error(t); }, co = c => s.startsWith(c, i) && (i += c.length, true);
    const gon = v => Math.abs(v) < 1e-14 ? 0 : v;
    const F = { sin: v => gon(Math.sin(v * k)), cos: v => gon(Math.cos(v * k)), tan: v => { const c = Math.cos(v * k); if (Math.abs(c) < 1e-14) loi('tan không xác định'); return gon(Math.tan(v * k)); }, 'sin⁻¹': v => Math.abs(v) > 1 ? loi('sin⁻¹ cần số từ −1 đến 1') : Math.asin(v) / k, 'cos⁻¹': v => Math.abs(v) > 1 ? loi('cos⁻¹ cần số từ −1 đến 1') : Math.acos(v) / k, 'tan⁻¹': v => Math.atan(v) / k, ln: v => v <= 0 ? loi('ln cần số dương') : Math.log(v), log: v => v <= 0 ? loi('log cần số dương') : Math.log10(v), '√': v => v < 0 ? loi('Căn bậc hai của số âm') : Math.sqrt(v), '³√': v => Math.cbrt(v), abs: Math.abs };
    const tong = () => { let a = tich(); for (; ;) { if (co('+')) { const p = a, q = tich(); a = x => p(x) + q(x); } else if (co('-')) { const p = a, q = tich(); a = x => p(x) - q(x); } else return a; } };
    const tich = () => { let a = ngam(); for (; ;) { if (co('×')) { const p = a, q = ngam(); a = x => p(x) * q(x); } else if (co('÷')) { const p = a, q = ngam(); a = x => { const m = q(x); return m === 0 ? loi('Chia cho 0') : p(x) / m; }; } else return a; } };
    // Nhân ngầm (2π, 3(4)) làm trước phép chia, giống máy cầm tay
    const ngam = () => { let a = dau(); while (i < s.length && /[\dπexA(√³sctla]/.test(s[i])) { const p = a, q = mu(); a = x => p(x) * q(x); } return a; };
    const dau = () => { if (co('-')) { const p = dau(); return x => -p(x); } if (co('+')) return dau(); return mu(); };
    const mu = () => { let a = goc(); for (; ;) { const p = a; if (co('²')) a = x => p(x) ** 2; else if (s[i] === '³' && s[i + 1] !== '√') { i++; a = x => p(x) ** 3; } else if (co('⁻¹')) a = x => { const m = p(x); return m === 0 ? loi('Chia cho 0') : 1 / m; }; else if (co('!')) a = x => gt(p(x)); else if (co('%')) a = x => p(x) / 100; else break; } if (co('^')) { const p = a, q = dau(); return x => { const u = p(x), v = q(x), t = u ** v; if (Number.isNaN(t)) { const n = Math.round(1 / v); if (n % 2 && Math.abs(1 / v - n) < 1e-9) return -((-u) ** v); loi('Lũy thừa không xác định'); } return t; }; } return a; };
    const goc = () => {
      const m = /^\d*\.?\d+(?:E-?\d+)?|^\d+\.?/.exec(s.slice(i)); if (m) { i += m[0].length; const v = +m[0]; return () => v; }
      if (co('(')) { const a = tong(); if (!co(')') && i < s.length) loi('Thiếu dấu ngoặc'); return a; }
      if (co('π')) return () => Math.PI; if (co('Ans')) return () => ans;
      const h = HAM.find(h => s.startsWith(h, i));
      if (h) { i += h.length; if (h === 'log' && s[i] === '(') { const j = i; i++; const a = tong(); if (co(';')) { const c = tong(); if (!co(')') && i < s.length) loi('Thiếu dấu ngoặc'); return x => { const u = a(x), v = c(x); return u <= 0 || u === 1 || v <= 0 ? loi('Cơ số hoặc số trong log không hợp lệ') : Math.log(v) / Math.log(u); }; } i = j; } const a = s[i] === '(' ? goc() : mu(); return x => F[h](a(x)); }
      if (co('e')) return () => Math.E; if (co('x')) return x => x === undefined ? loi('Chữ x chỉ dùng ở mục Tích phân, Đạo hàm') : x;
      loi(i >= s.length ? 'Biểu thức chưa xong' : 'Không hiểu chỗ “' + s[i] + '”');
    };
    if (!s) loi('Chưa nhập gì'); const f = tong(); if (i < s.length) loi(s[i] === ')' ? 'Thừa dấu ngoặc' : 'Không hiểu chỗ “' + s[i] + '”'); return f;
  };
  const tinh = (s, o) => { const v = doc(s, o)(); if (!Number.isFinite(v)) throw Error('Kết quả quá lớn'); return v; };
  const ps = (v, M, e = 3e-14) => { const a = Math.abs(v); let [h0, k0, h, k, x] = [0, 1, 1, 0, a]; for (let n = 0; n < 30; n++) { const q = Math.floor(x); [h0, h] = [h, q * h + h0]; [k0, k] = [k, q * k + k0]; if (k > M) return null; if (Math.abs(h / k - a) <= e * Math.max(1, a)) return [v < 0 ? -h : h, k]; if (x - q < 1e-13) return null; x = 1 / (x - q); } return null; };
  const thap = v => { if (v === 0) return '0'; const a = Math.abs(v), t = a >= 1e10 || a < 1e-9 ? v.toExponential(9).replace(/\.?0+e/, 'e').replace(/e\+?(-?\d+)/, '×10^$1') : String(+v.toPrecision(10)); return t.replace('.', ',').replace(/-/g, '−'); };
  // Dạng gọn: số nguyên, phân số, a√b/c, aπ/b; không có thì null
  const dep = (v, e) => {
    if (Math.abs(v) > 1e9 || (v && Math.abs(v) < 1e-6)) return null; const viet = (t, m, d) => (t < 0 ? '−' : '') + (Math.abs(t) === 1 && d ? '' : Math.abs(t)) + d + (m > 1 ? '/' + m : ''); let p = ps(v, e ? 999 : 9999, e); if (p) return viet(p[0], p[1], '');
    p = ps(v / Math.PI, 360, e); if (p && Math.abs(p[0]) < 1e5) return viet(p[0], p[1], 'π');
    p = ps(v * v, e ? 400 : 2500, e); if (p && p[0] < 1e6) { let n = p[0] * p[1], a = 1, d = p[1]; for (let q = 2; q * q <= n; q++) while (n % (q * q) === 0) { n /= q * q; a *= q; } const g = (x, y) => y ? g(y, x % y) : x, c = g(a, d); a /= c; d /= c; if (n < 1000) return viet(v < 0 ? -a : a, d, '√' + n); } return null;
  };
  const tichPhan = (s, a, b, o) => { const f = doc(s, { ...o, do: false }), X = [-.9914553711208126, -.9491079123427585, -.8648644233597691, -.7415311855993945, -.5860872354676911, -.4058451513773972, -.2077849550078985, 0], W = [.0229353220105292, .0630920926299786, .1047900103222502, .1406532597155259, .1690047266392679, .1903505780647854, .2044329400752989, .2094821410847278], G = [0, .1294849661688697, 0, .2797053914892767, 0, .3818300505051189, 0, .4179591836734694]; let dem = 0, co = 0;
    const doan = (a, b) => { const c = (a + b) / 2, h = (b - a) / 2; let k = 0, g = 0; X.forEach((x, i) => { const y = x ? f(c + h * x) + f(c - h * x) : f(c); k += W[i] * y; g += G[i] * y; }); return [k * h, Math.abs(k - g) * Math.abs(h)]; };
    const chia = (a, b, e, n) => { const [k, l] = doan(a, b); if (!Number.isFinite(k) || ++dem > 20000) throw Error('Hàm không xác định trên đoạn này'); co = Math.max(co, Math.abs(k)); if (l < Math.max(e, 1e-13 * co) || n > 40) { if (n > 40 && l > 1e-6) throw Error('Hàm không xác định trên đoạn này'); return k; } const m = (a + b) / 2; return chia(a, m, e / 2, n + 1) + chia(m, b, e / 2, n + 1); }; return a === b ? 0 : chia(a, b, 1e-11, 0); };
  const daoHam = (s, x, o) => { const f = doc(s, { ...o, do: false }), D = h => (f(x + h) - f(x - h)) / (2 * h); f(x); const h = 1e-2 * Math.max(1, Math.abs(x)), T = [[D(h)]]; let tot = T[0][0], e = Infinity; for (let i = 1; i < 8; i++) { T[i] = [D(h / 2 ** i)]; for (let j = 1; j <= i; j++) T[i][j] = T[i][j - 1] + (T[i][j - 1] - T[i - 1][j - 1]) / (4 ** j - 1); const l = Math.abs(T[i][i] - T[i - 1][i - 1]); if (l < e) { e = l; tot = T[i][i]; } } if (!Number.isFinite(tot) || e > 1e-3 * Math.max(1, Math.abs(tot))) throw Error('Không có đạo hàm tại điểm này'); const n = +tot.toPrecision(9); return Math.abs(n - Math.round(n)) < 1e-8 ? Math.round(n) : n; };
  const pt2 = (a, b, c) => { if (!a) throw Error('Hệ số a phải khác 0'); const d = b * b - 4 * a * c; if (d < -1e-12 * b * b) return []; if (Math.abs(d) <= 1e-12 * Math.max(b * b, 1e-300)) return [-b / (2 * a) || 0]; const q = -(b + (b < 0 ? -1 : 1) * Math.sqrt(d)) / 2; return [q / a, c / q].map(x => x || 0).sort((x, y) => x - y); };
  const pt3 = (a, b, c, d) => {
    if (!a) throw Error('Hệ số a phải khác 0'); [b, c, d] = [b / a, c / a, d / a]; const p = c - b * b / 3, q = 2 * b ** 3 / 27 - b * c / 3 + d, D = q * q / 4 + p ** 3 / 27, eps = 1e-12 * Math.max(1, q * q, Math.abs(p) ** 3); let r;
    if (D > eps) { const s = Math.sqrt(D); r = [Math.cbrt(-q / 2 + s) + Math.cbrt(-q / 2 - s)]; } else if (Math.abs(p) < 1e-9) r = [0]; else if (D > -eps) r = [3 * q / p, -1.5 * q / p]; else { const m = 2 * Math.sqrt(-p / 3), t = Math.acos(Math.max(-1, Math.min(1, 3 * q / (p * m)))) / 3; r = [0, 1, 2].map(k => m * Math.cos(t - 2 * Math.PI * k / 3)); }
    const f = x => ((x + b) * x + c) * x + d; return [...new Set(r.map(t => { let x = t - b / 3; if (D < -eps || D > eps) for (let i = 0; i < 4; i++) { const g = (3 * x + 2 * b) * x + c; if (g) x -= f(x) / g; } const n = Math.round(x * 1e6) / 1e6; return +(Math.abs(f(n)) < 1e-12 ? n : x).toPrecision(13) || 0; }))].sort((x, y) => x - y);
  };
  return { doc, tinh, dep, thap, tichPhan, daoHam, pt2, pt3 };
})();
