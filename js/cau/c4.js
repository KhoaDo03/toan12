// Chương 4: Nguyên hàm và tích phân (bài 11–13)
{
const b = r => r.f() < .5, I = (a, c) => `\\int_{${a}}^{${c}}`, F = (c, x) => c.reduce((s, h) => s * x + h, 0);
const nhp = c => [...c.map((h, i) => h / (c.length - i)), 0];            // nguyên hàm đa thức, hằng số 0
const thay = (G, a, c) => `$F(${c})-F(${a})=${so(tron(F(G, c), 3))}-${am(tron(F(G, a), 3))}$`;
cau(11, 'c11a', 'mc', 1, 'Nguyên hàm đa thức', r => {
  const G = [r.nz(-3, 3), r.nz(-4, 4), r.nz(-6, 6), 0], f = [3 * G[0], 2 * G[1], G[2]], o = g => `$${poly(g)}+C$`;
  return { p: { f }, q: `Họ tất cả các nguyên hàm của hàm số $f(x)=${poly(f)}$ là`, o: [o(G), o([6 * G[0], 2 * G[1], 0]), o([3 * G[0], 2 * G[1], G[2], 0]), o([G[0], G[1], 0, 0]), o([G[0], -G[1], G[2], 0])],
    s: ['Tăng số mũ thêm $1$ rồi chia cho số mũ mới, làm từng số hạng.', `$\\int(${poly(f)})dx=${poly(G)}+C$.`, `Thử lại: $(${poly(G)})'=${poly(f)}$.`] };
});
cau(11, 'c11b', 'mc', 1, 'Nguyên hàm các hàm số cơ bản', r => {
  const a = r.i(2, 5), c = r.i(2, 6), h = (k, t) => (k < 0 ? '-' : '') + (Math.abs(k) === 1 ? '' : Math.abs(k)) + t, sn = T`\sin x`, cs = T`\cos x`;
  const L = [[a, cs, 1, sn, -1, sn], [a, sn, -1, cs, 1, cs], [a, 'e^x', 1, 'e^x', 1, T`e^{x+1}`], [a, T`\frac{1}{x}`, 1, T`\ln|x|`, -1, T`\frac{1}{x^2}`], [a, T`\frac{1}{\cos^2x}`, 1, T`\tan x`, -1, T`\tan x`], [a, T`\frac{1}{\sin^2x}`, -1, T`\cot x`, 1, T`\cot x`]];
  const [, f, s1, g, s2, g2] = r.ch(L);
  const nhan = t => t.startsWith('\\frac{1}') ? t.replace('{1}', `{${a}}`) : a + t;
  return { p: { a, c, f }, q: `Họ tất cả các nguyên hàm của hàm số $f(x)=${nhan(f)}+${c}$ là`, o: [`$${h(s1 * a, g)}+${c}x+C$`, `$${h(s2 * a, g2)}+${c}x+C$`, `$${h(s1 * a, g)}+C$`, `$${h(s1, g)}+${c}x+C$`, `$${h(s1 * a, g)}+${c}+C$`],
    s: [`Theo bảng nguyên hàm: $\\int ${f}\\,dx=${h(s1, g)}+C$.`, `Hằng số $${a}$ đưa ra ngoài, còn $\\int ${c}\\,dx=${c}x$.`] };
});
cau(11, 'c11c', 'mc', 2, 'Nguyên hàm của lũy thừa có căn hoặc mẫu', r => {
  const a = r.i(1, 5), k = r.i(0, 2), n = r.i(2, 4), h = a === 1 ? '' : a;
  const L = [[`\\frac{${a * (n - 1)}}{x^{${n}}}`, `-\\frac{${a}}{x^{${n - 1}}}`, [`\\frac{${a}}{x^{${n - 1}}}`, `-\\frac{${a * (n - 1)}}{x^{${n + 1}}}`, `${a * (n - 1)}\\ln x^{${n}}`]], [`${3 * a}\\sqrt{x}`, `${2 * a}x\\sqrt{x}`, [`${3 * a}x\\sqrt{x}`, `\\frac{${3 * a}}{2\\sqrt{x}}`, `${a}x\\sqrt{x}`]], [`\\frac{${a}}{\\sqrt{x}}`, `${2 * a}\\sqrt{x}`, [`${h}\\sqrt{x}`, `\\frac{${a}}{2}\\sqrt{x}`, `${a}\\ln\\sqrt{x}`]]];
  const [f, g, w] = L[k];
  return { p: { f }, q: `Trên khoảng $(0;+\\infty)$, họ tất cả các nguyên hàm của hàm số $f(x)=${f}$ là`, o: [g, ...w].map(x => `$${x}+C$`),
    s: [k === 0 ? `Viết $f(x)=${a * (n - 1)}x^{-${n}}$. Tăng số mũ thành $-${n - 1}$ rồi chia cho $-${n - 1}$.` : k === 1 ? `Viết $\\sqrt{x}=x^{\\frac12}$. Tăng số mũ thành $\\frac32$, chia cho $\\frac32$ (tức nhân $\\frac23$).` : `Viết $\\frac{1}{\\sqrt{x}}=x^{-\\frac12}$. Tăng số mũ thành $\\frac12$, chia cho $\\frac12$ (tức nhân $2$).`, `Kết quả: $${g}+C$.`] };
});
cau(11, 'c11d', 'tf', 2, 'Tìm nguyên hàm thỏa điều kiện', r => {
  const G = [r.nz(-2, 2), r.nz(-4, 4), r.i(-5, 5)], f = [2 * G[0], G[1]], x0 = r.i(0, 2), y0 = F(G, x0), x1 = x0 + 1, [A, B, C, D] = [b(r), b(r), b(r), b(r)];
  return { p: { f, x0, y0, x1, A: A ? f[0] : f[0] + 1, B: B ? G : [G[0], G[1], G[2] + 2], C: C ? F(G, x1) : F(G, x1) - 3, D }, q: `Cho $F(x)$ là một nguyên hàm của $f(x)=${poly(f)}$ và $F(${x0})=${y0}$.`, y: [
    [`$f'(x)=${A ? f[0] : f[0] + 1}$.`, A, `Đạo hàm của $${poly(f)}$ là $${f[0]}$.`],
    [`$F(x)=${poly(B ? G : [G[0], G[1], G[2] + 2])}$.`, B, `$F(x)=${poly([G[0], G[1], 0])}+C$, thay $F(${x0})=${y0}$ được $C=${G[2]}$.`],
    [`$F(${x1})=${C ? F(G, x1) : F(G, x1) - 3}$.`, C, `Thay $x=${x1}$ vào $F(x)=${poly(G)}$: được $${F(G, x1)}$.`],
    [D ? `Hàm số $G(x)=F(x)+5$ cũng là một nguyên hàm của $f(x)$.` : `Hàm số $G(x)=5F(x)$ cũng là một nguyên hàm của $f(x)$.`, D, D ? 'Cộng thêm hằng số không làm thay đổi đạo hàm.' : `$G'(x)=5f(x)$, khác $f(x)$.`]] };
});
cau(11, 'c11e', 'sa', 2, 'Tính giá trị nguyên hàm tại một điểm', r => {
  const G = [r.i(1, 2), r.nz(-3, 3), r.nz(-4, 4), r.i(-6, 6)], f = [3 * G[0], 2 * G[1], G[2]], x0 = r.i(-1, 1), x1 = r.i(2, 3);
  return { p: { f, x0, y0: F(G, x0), x1 }, q: `Cho $F(x)$ là một nguyên hàm của $f(x)=${poly(f)}$ thỏa mãn $F(${x0})=${F(G, x0)}$. Tính $F(${x1})$.`, a: F(G, x1),
    s: [`$F(x)=${poly([...G.slice(0, 3), 0])}+C$.`, `$F(${x0})=${F(G, x0)}$ nên $C=${G[3]}$.`, `$F(${x1})=${F(G, x1)}$.`] };
});
cau(11, 'c11f', 'sa', 3, 'Từ vận tốc tìm độ cao', r => {
  const v0 = 10 * r.i(1, 4), h0 = 5 * r.i(0, 6), t = v0 / 10;
  return { p: { v0, h0 }, q: `Một quả bóng được ném thẳng đứng lên từ độ cao $${h0}$ m với vận tốc $v(t)=${v0}-10t$ (m/s), $t$ tính bằng giây. Độ cao lớn nhất của quả bóng so với mặt đất là bao nhiêu mét?`, a: h0 + v0 * t - 5 * t * t,
    s: [`Độ cao là nguyên hàm của vận tốc: $h(t)=${v0}t-5t^2+C$, $h(0)=${h0}\\Rightarrow C=${h0}$.`, `Cao nhất khi $v(t)=0\\Leftrightarrow t=${t}$.`, `$h(${t})=${v0 * t}-${5 * t * t}+${h0}=${h0 + v0 * t - 5 * t * t}$ (m).`] };
});

cau(12, 'c12a', 'mc', 1, 'Tính chất của tích phân', r => {
  const a = r.i(-1, 1), c = a + r.i(2, 4), u = r.nz(-4, 6), v = r.nz(-4, 6), m = r.i(2, 4), n = r.ch([-3, -2, 2, 3]), t = m * u + n * v;
  return { p: { u, v, m, n }, q: `Cho $${I(a, c)}f(x)dx=${u}$ và $${I(a, c)}g(x)dx=${v}$. Khi đó $${I(a, c)}\\left[${m}f(x)${n < 0 ? '-' : '+'}${Math.abs(n)}g(x)\\right]dx$ bằng`, o: [t, m * u - n * v, u + v, m * v + n * u, t + 1, u * v].map(x => `$${x}$`),
    s: ['Tách tích phân của tổng, đưa hằng số ra ngoài.', `$${m}\\cdot${am(u)}${n < 0 ? '-' : '+'}${Math.abs(n)}\\cdot${am(v)}=${t}$.`] };
});
cau(12, 'c12b', 'mc', 1, 'Tính tích phân đa thức', r => {
  const G = [r.nz(-2, 2), r.nz(-4, 4), 0], f = [2 * G[0], G[1]], a = r.i(-1, 1), c = a + r.i(1, 3), t = F(G, c) - F(G, a);
  return { p: { f, a, c }, q: `$${I(a, c)}(${poly(f)})dx$ bằng`, o: [t, -t, F(G, c) + F(G, a), F(f, c) - F(f, a), F(G, c), t + 2].map(x => `$${x}$`),
    s: [`Một nguyên hàm: $F(x)=${poly(G)}$.`, `$F(${c})-F(${a})=${F(G, c)}-${am(F(G, a))}=${t}$.`] };
});
cau(12, 'c12c', 'mc', 1, 'Dùng công thức Newton – Leibniz', r => {
  const a = r.i(-2, 2), c = a + r.i(1, 4), u = r.i(-6, 8), v = r.i(-6, 8), k = r.i(0, 1);
  return { p: { u, v, k }, q: k ? `Hàm số $f(x)$ có đạo hàm liên tục trên $\\mathbb{R}$, $f(${a})=${u}$ và $${I(a, c)}f'(x)dx=${v - u}$. Giá trị $f(${c})$ bằng` : `Hàm số $f(x)$ có đạo hàm liên tục trên $\\mathbb{R}$, $f(${a})=${u}$ và $f(${c})=${v}$. Tích phân $${I(a, c)}f'(x)dx$ bằng`, o: (k ? [v, v - 2 * u, u - v, -v, v + 1, v - u] : [v - u, u - v, u + v, u * v, v - u + 1]).map(x => `$${x}$`),
    s: [`$f$ là một nguyên hàm của $f'$ nên $${I(a, c)}f'(x)dx=f(${c})-f(${a})$.`, k ? `$f(${c})=${v - u}+${am(u)}=${v}$.` : `$=${v}-${am(u)}=${v - u}$.`] };
});
cau(12, 'c12d', 'tf', 2, 'Xét tính chất tích phân', r => {
  const a = r.i(-1, 1), m = a + r.i(1, 2), c = m + r.i(1, 3), u = r.nz(-4, 6), v = r.nz(-4, 6), [A, B, C, D] = [b(r), b(r), b(r), b(r)], k = r.i(1, 3);
  if (u + v === 0) return null;
  return { p: { a, m, c, u, v, k, A: A ? u + v : u - v, B: B ? -u : u, C: C ? 3 * v : v + 3, D: D ? u + k * (m - a) : u + k }, q: `Cho hàm số $f(x)$ liên tục trên $\\mathbb{R}$, $${I(a, m)}f(x)dx=${u}$ và $${I(m, c)}f(x)dx=${v}$.`, y: [
    [`$${I(a, c)}f(x)dx=${A ? u + v : u - v}$.`, A, `Nối hai đoạn: $${u}+${am(v)}=${u + v}$.`],
    [`$${I(m, a)}f(x)dx=${B ? -u : u}$.`, B, 'Đổi hai cận thì tích phân đổi dấu.'],
    [`$${I(m, c)}3f(x)dx=${C ? 3 * v : v + 3}$.`, C, `Đưa $3$ ra ngoài: $3\\cdot${am(v)}=${3 * v}$.`],
    [`$${I(a, m)}\\left[f(x)+${k}\\right]dx=${D ? u + k * (m - a) : u + k}$.`, D || m - a === 1, `$${I(a, m)}${k}\\,dx=${k * (m - a)}$, nên kết quả là $${u + k * (m - a)}$.`]] };
});
cau(12, 'c12e', 'sa', 2, 'Quãng đường từ vận tốc', r => {
  const a = r.i(1, 3), k = r.i(1, 10), t1 = r.i(0, 2), t2 = t1 + r.i(2, 4), G = [a, k, 0];
  return { p: { a, k, t1, t2 }, q: `Một ô tô chạy với vận tốc $v(t)=${poly([2 * a, k], 't')}$ (m/s). Quãng đường ô tô đi được từ giây thứ $${t1}$ đến giây thứ $${t2}$ (tức $${t1}\\le t\\le${t2}$) là bao nhiêu mét?`, a: F(G, t2) - F(G, t1),
    s: [`Vận tốc luôn dương nên $s=${I(t1, t2)}(${poly([2 * a, k], 't')})dt$.`, `$=\\left.\\left(${poly(G, 't')}\\right)\\right|_{${t1}}^{${t2}}=${F(G, t2)}-${F(G, t1)}=${F(G, t2) - F(G, t1)}$ (m).`] };
});
cau(12, 'c12f', 'sa', 3, 'Tích phân có dấu giá trị tuyệt đối', r => {
  const m = r.i(1, 3), a = m - r.i(1, 3), c = m + r.i(1, 4), k = r.ch([2, 4]), t = k * ((m - a) ** 2 + (c - m) ** 2) / 2;
  return { p: { k, m, a, c }, q: `Tính $${I(a, c)}\\left|${poly([k, -k * m])}\\right|dx$.`, a: t,
    s: [`$${poly([k, -k * m])}=0\\Leftrightarrow x=${m}$, tách tích phân tại $x=${m}$.`, `Trên $[${a};${m}]$ biểu thức âm nên đổi dấu, tích phân bằng $${k * (m - a) ** 2 / 2}$. Trên $[${m};${c}]$ tích phân bằng $${k * (c - m) ** 2 / 2}$.`, `Tổng: $${t}$.`] };
});

cau(13, 'c13a', 'mc', 1, 'Chọn đúng công thức diện tích', r => {
  const a = r.i(-2, 1), c = a + r.i(1, 4), k = b(r), f = k ? 'f(x)' : 'f(x)-g(x)';
  return { p: { k }, q: k ? `Diện tích hình phẳng giới hạn bởi đồ thị $y=f(x)$ (liên tục trên $[${a};${c}]$), trục hoành và hai đường thẳng $x=${a}$, $x=${c}$ được tính theo công thức` : `Diện tích hình phẳng giới hạn bởi hai đồ thị $y=f(x)$, $y=g(x)$ (liên tục trên $[${a};${c}]$) và hai đường thẳng $x=${a}$, $x=${c}$ được tính theo công thức`,
    o: [`$S=${I(a, c)}\\left|${f}\\right|dx$`, `$S=${I(a, c)}${k ? f : `\\left[${f}\\right]`}dx$`, `$S=\\pi${I(a, c)}\\left[${f}\\right]^2dx$`, `$S=\\left|${I(a, c)}${k ? f : `\\left[${f}\\right]`}dx\\right|$`], s: ['Diện tích luôn dùng giá trị tuyệt đối **bên trong** tích phân.', 'Đặt giá trị tuyệt đối bên ngoài là sai khi đồ thị đổi vị trí trên/dưới: phần dương và phần âm triệt tiêu nhau.'] };
});
cau(13, 'c13b', 'mc', 2, 'Thể tích khối tròn xoay', r => {
  const k = r.i(1, 3), a = r.i(0, 1), c = a + r.i(1, 3), L = r.i(0, 1), t = L ? k * k * (c * c - a * a) / 2 : null, tu = k * k * (c ** 3 - a ** 3);
  const f = L ? `${k === 1 ? '' : k}\\sqrt{x}` : `${k === 1 ? '' : k}x`, v = L ? [k * k * (c * c - a * a), 2] : [tu, 3], w = (n, m, p = '\\pi') => { const q = fr(n, m); return `$${q === '1' && p ? p : q + p}$`; };
  return { p: { k, a, c, L }, q: `Quay hình phẳng giới hạn bởi $y=${f}$, trục $Ox$, $x=${a}$, $x=${c}$ quanh trục $Ox$. Thể tích khối tròn xoay tạo thành bằng`, o: [w(...v), w(...v, ''), w(v[0] * 2, v[1]), w(k * (c * c - a * a), 2), w(v[0] + v[1], v[1])],
    s: [`$V=\\pi${I(a, c)}\\left(${f}\\right)^2dx=\\pi${I(a, c)}${k * k === 1 ? '' : k * k}${L ? 'x' : 'x^2'}dx$.`, `Kết quả: ${w(...v)}. Nhớ bình phương hàm số và nhân $\\pi$.`] };
});
cau(13, 'c13c', 'mc', 2, 'Diện tích giữa parabol và trục hoành', r => {
  const u = r.i(-2, 1), k = r.i(1, 4), v = u + k, s = r.ch([1, -1]), f = [s, -s * (u + v), s * u * v], S = [k ** 3, 6];
  return { p: { f }, q: `Diện tích hình phẳng giới hạn bởi đồ thị $y=${poly(f)}$ và trục hoành bằng`, o: [fr(...S), fr(-S[0], 6), fr(k ** 3, 3), fr(k ** 3, 2), fr(k * k, 2), fr(k ** 3 + 6, 6)].map(x => `$${x}$`),
    s: [`$${poly(f)}=0\\Leftrightarrow x=${u}$ hoặc $x=${v}$.`, `$S=${I(u, v)}\\left|${poly(f)}\\right|dx=${fr(...S)}$.`] };
});
cau(13, 'c13d', 'tf', 2, 'Diện tích phần trên và phần dưới trục hoành', r => {
  const k = r.ch([2, 4]), c = k + r.ch([1, 2]) * (k / 2 >= 1 ? 1 : 1), f = [2, -2 * k], S1 = k * k, S2 = (c - k) ** 2, [A, B, C, D] = [b(r), b(r), b(r), b(r)];
  return { p: { k, c, A: A ? k : 2 * k, B: B ? S2 - S1 : S1 + S2, C: C ? S1 : S1 / 2, D: D ? S1 + S2 : Math.abs(S2 - S1) }, q: `Cho hình phẳng $(H)$ giới hạn bởi $y=${poly(f)}$, trục $Ox$, $x=0$ và $x=${c}$.` + veDT({ x: [-1, c + 1], y: [-2 * k - 1, 2 * (c - k) + 2], f: [{ f: x => 2 * x - 2 * k }], to: [{ a: 0, b: k, f: x => 2 * x - 2 * k }, { a: k, b: c, f: x => 2 * x - 2 * k }], h: 220, nhan: 'Hình phẳng H' }), y: [
    [`Đồ thị cắt trục $Ox$ tại $x=${A ? k : 2 * k}$.`, A, `$${poly(f)}=0\\Leftrightarrow x=${k}$.`],
    [`$${I(0, c)}(${poly(f)})dx=${B ? S2 - S1 : S1 + S2}$.`, B, `$F(x)=x^2-${2 * k}x$, $F(${c})-F(0)=${S2 - S1}$.`],
    [`Phần của $(H)$ nằm dưới trục $Ox$ có diện tích $${C ? S1 : S1 / 2}$.`, C, `Tam giác vuông: $\\frac12\\cdot${k}\\cdot${2 * k}=${S1}$.`],
    [`Diện tích của $(H)$ bằng $${D ? S1 + S2 : Math.abs(S2 - S1)}$.`, D, `Cộng hai phần: $${S1}+${S2}=${S1 + S2}$. Không được trừ cho nhau.`]] };
});
cau(13, 'c13e', 'sa', 2, 'Diện tích giữa hai đồ thị', r => {
  const u = r.i(-2, 1), k = r.ch([1, 2, 3, 4, 6]), v = u + k, m = r.i(-2, 3), t = tron(k ** 3 / 6, 2);
  const g = [m, r.i(-2, 3)], f = [1, -(u + v) + g[0], u * v + g[1]];
  return { p: { f, g }, q: `Tính diện tích hình phẳng giới hạn bởi $y=${poly(f)}$ và $y=${poly(g)}$${Number.isInteger(t * 10) ? '' : ' (làm tròn đến hàng phần trăm)'}.`, a: t,
    s: [`Phương trình hoành độ giao điểm: $${poly([1, -(u + v), u * v])}=0\\Leftrightarrow x=${u}$ hoặc $x=${v}$.`, `Giữa hai giao điểm, ${poly(g).includes('x') ? 'đường thẳng' : `đường $y=${poly(g)}$`} nằm trên parabol: $S=${I(u, v)}\\left(${poly([-1, u + v, -u * v])}\\right)dx=${fr(k ** 3, 6)}${Number.isInteger(k ** 3 / 6) ? '' : `\\approx${so(t)}`}$.`] };
});
cau(13, 'c13f', 'sa', 3, 'Bài toán cổng parabol', r => {
  const n = r.i(1, 4), w = 2 * n, h = 3 * r.i(1, 3), c = r.i(2, 9) * 100, S = 2 * w * h / 3;
  return { p: { w, h, c }, q: `Một chiếc cổng hình parabol có chân rộng $${w}$ m và cao $${h}$ m. Người ta làm cánh cửa kín toàn bộ cổng với giá $${c}$ nghìn đồng/m². Tổng chi phí là bao nhiêu nghìn đồng?`, a: S * c,
    s: [`Đặt gốc tọa độ ở giữa chân cổng: $y=${h}-${fr(h, n * n)}x^2$, chân cổng tại $x=\\pm${n}$.`, `$S=${I(-n, n)}\\left(${h}-${fr(h, n * n)}x^2\\right)dx=${S}\\text{ m}^2$.`, `Chi phí: $${S}\\cdot${c}=${S * c}$ nghìn đồng.`] };
});
}
