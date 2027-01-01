// Công cụ dùng chung: số ngẫu nhiên theo mã đề, viết số/đa thức ra công thức, kho câu hỏi
const T = String.raw;
// Lớp đang mở (index.html đặt theo ?lop=9, 10 hoặc 11). Mã đề gửi lên máy chủ của lớp khác 12 có tiền tố, ví dụ 9_ck1
const LOPT = globalThis.LOPT_ || 12, KG = 'toan' + LOPT, LOPS = [9, 10, 11, 12], urlLop = (n, h = '#/toan') => (n === 12 ? './' : `./?lop=${n}`) + h;
const maK = k => LOPT === 12 ? k : `${LOPT}_${k}`, lopK = k => +(/^(\d+)_/.exec(k)?.[1] || 12), moK = k => lopK(k) !== LOPT ? null : LOPT === 12 ? k : String(k).replace(/^\d+_/, '');
const onCu = b => LOPT === 12 && b >= 20; // riêng Toán 12: bài 20 đến 25 là phần ôn lớp 10, 11
const BAI = {}, CAU = [];
const ucln = (a, b) => b ? ucln(b, a % b) : Math.abs(a);
const tron = (x, n = 2) => { const k = 10 ** n; return Math.round((x + Math.sign(x) * 1e-9) * k) / k; };
const so = x => String(tron(x, 6)).replace('.', '{,}');            // số trong công thức
const soV = x => String(tron(x, 6)).replace('.', ',').replace('-', '−'); // số trong chữ
const fr = (a, b = 1) => { if (b < 0) { a = -a; b = -b; } const g = ucln(a, b) || 1; a /= g; b /= g; return b === 1 ? String(a) : (a < 0 ? '-' : '') + `\\frac{${Math.abs(a)}}{${b}}`; };
const pm = a => (a < 0 ? '-' : '+') + so(Math.abs(a));
// c: hệ số từ bậc cao xuống thấp; hệ số có thể là [tử, mẫu]
const poly = (c, x = 'x') => {
  let s = ''; const n = c.length - 1;
  c.forEach((h, i) => {
    const [a, b] = Array.isArray(h) ? h : [h, 1]; if (!a) return;
    const k = n - i, d = Array.isArray(h) ? fr(Math.abs(a), b) : so(Math.abs(a)), neg = a / b < 0;
    s += (neg ? '-' : s ? '+' : '') + (d === '1' && k ? '' : d) + (k ? x + (k > 1 ? `^{${k}}` : '') : '');
  });
  return s || '0';
};
const tru = (x, a) => a === 0 ? x : `${x}${pm(-a)}`;                 // x - a
const ngoac = (x, a) => a === 0 ? x : `(${tru(x, a)})`;
const vt = v => `(${v.map(so).join(';')})`;                         // tọa độ
const am = a => a < 0 ? `(${so(a)})` : so(a);
const mpT = (a, b, c, d) => {                                       // vế trái phương trình mặt phẳng
  let s = ''; [[a, 'x'], [b, 'y'], [c, 'z'], [d, '']].forEach(([h, x]) => { if (h) s += (h < 0 ? '-' : s ? '+' : '') + (Math.abs(h) === 1 && x ? '' : so(Math.abs(h))) + x; });
  return s;
};
const ts = (m, u, t = 't') => T`\begin{cases}` + ['x', 'y', 'z'].map((x, i) => `${x}=` + (u[i] ? (m[i] ? so(m[i]) + (u[i] < 0 ? '-' : '+') : u[i] < 0 ? '-' : '') + (Math.abs(u[i]) === 1 ? '' : Math.abs(u[i])) + t : so(m[i]))).join(T`\\`) + T`\end{cases}`;
const cauPT = (I, R2) => ['x', 'y', 'z'].map((x, i) => I[i] ? `(${tru(x, I[i])})^2` : `${x}^2`).join('+') + '=' + so(R2);
const vh = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const ch = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

const RNG = s => {
  let h = 1779033703 ^ s; const f = () => { h |= 0; h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  for (let i = 0; i < 4; i++) f();
  const r = { f, i: (a, b) => a + Math.floor(f() * (b - a + 1)), nz: (a, b) => { let x; do x = r.i(a, b); while (!x); return x; }, ch: a => a[Math.floor(f() * a.length)],
    tron: a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; } };
  return r;
};
// Đăng ký câu: b bài, id, loai mc|tf|sa, muc 1..3, d tên dạng, g hàm sinh
const cau = (b, id, loai, muc, d, g) => CAU.push({ b, id, loai, muc, d, g });
// Dạng thêm từ đợt hai (cờ v2): chỉ vào đề có mã từ 2000000 và đề nâng cao, để đề cũ và bài đã làm không đổi
const cau2 = (...a) => { cau(...a); CAU.at(-1).v2 = 1; };
const timCau = id => CAU.find(c => c.id === id);
// Cùng id + seed luôn ra đúng một câu, nhờ vậy lưu và chia sẻ đề rất gọn
const sinh = (id, seed) => {
  const c = timCau(id); if (!c) return null;
  for (let k = 0; k < 400; k++) {
    const r = RNG(seed * 401 + k), q = (seed >= 1e6 && c.moi || c.g)(r); if (!q) continue;
    if (c.loai === 'mc') {
      const o = [...new Set(q.o)]; if (o.length < 4) continue;
      const ds = [o[0], ...r.tron(o.slice(1)).slice(0, 3)], x = r.tron([0, 1, 2, 3]);
      q.pa = x.map(i => ds[i]); q.dung = x.indexOf(0);
    }
    return { ...q, id, seed, b: c.b, loai: c.loai, muc: c.muc, d: c.d };
  }
  throw new Error('Không sinh được câu ' + id);
};
