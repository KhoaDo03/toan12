// Toán 10, bài 15 đến 22: hàm số, tam thức bậc hai, phương pháp tọa độ trong mặt phẳng
{
const S = (...a) => a, half = r => r.f() < .5, B4 = r => [0, 0, 0, 0].map(() => half(r)), RR = '\\mathbb R', vo = '+\\infty', amv = '-\\infty', td = a => `(${a.map(so).join(';')})`, V = (a, b) => `\\overrightarrow{${a}${b}}`;
const BA = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 6, 10], [6, 8, 10]], dt2 = (a, b, c) => pt2(a, b, 0).replace('=0', '') + (c ? pm(c) : '') + '=0';
// ---- Bài 15. Hàm số
cau(15, 'k15a', 'mc', 1, 'Tìm tập xác định', r => {
  const t = r.i(0, 2), a = r.nz(-7, 7), b = r.nz(-7, 7), k = r.i(1, 4), d = half(r); if (a === b) return; const ax = d ? poly([k, -k * a]) : poly([-k, k * a]);
  const K = { ne: `${RR}\\setminus\\{${a}\\}`, ge: `[${a};${vo})`, le: `(${amv};${a}]`, gt: `(${a};${vo})`, lt: `(${amv};${a})`, R: RR }, f = [`\\frac{${poly([r.i(1, 4), b])}}{${ax}}`, `\\sqrt{${ax}}`, `\\frac{${r.i(1, 9)}}{\\sqrt{${ax}}}`][t], v = t === 0 ? 'ne' : t === 1 ? (d ? 'ge' : 'le') : (d ? 'gt' : 'lt');
  return { p: { t, a, k, d }, q: `Tập xác định của hàm số $y=${f}$ là`, o: [K[v], ...['ne', 'ge', 'le', 'gt', 'lt'].filter(x => x !== v).map(x => K[x])].map(x => `$${x}$`), s: t === 0 ? S(`Mẫu khác $0$: $${ax}\\ne0$ khi $x\\ne${a}$.`) : S(t === 1 ? `Biểu thức dưới căn không âm: $${ax}\\ge0$.` : `Căn nằm ở mẫu nên biểu thức dưới căn phải dương: $${ax}>0$.`, d ? `$x${t === 1 ? '\\ge' : '>'}${t === 1 ? ' ' : ''}${a}$.` : `Chia cho $${-k}$ là số âm nên đổi chiều: $x${t === 1 ? '\\le ' : '<'}${a}$.`) };
});
cau(15, 'k15b', 'sa', 1, 'Tính giá trị của hàm số cho bởi nhiều công thức', r => {
  const m = r.i(-3, 4), a = r.nz(-4, 5), b = r.i(-8, 8), c = r.nz(-3, 3), d = r.i(-8, 8), x = m + r.i(-5, 5), lon = x >= m, v = lon ? a * x + b : c * x * x + d;
  return { p: { m, a, b, c, d, x }, q: `Cho hàm số $f(x)=\\begin{cases}${poly([a, b])}&\\text{nếu }x\\ge${m}\\\\${poly([c, 0, d])}&\\text{nếu }x<${m}\\end{cases}$. Tính $f(${x})$.`, a: v, s: S(`$${x}${lon ? '\\ge ' : '<'}${m}$ nên dùng công thức $f(x)=${lon ? poly([a, b]) : poly([c, 0, d])}$.`, `$f(${x})=${v}$.`) };
});
cau(15, 'k15c', 'mc', 2, 'Đọc khoảng đồng biến, nghịch biến trên đồ thị', r => {
  const h = r.i(-3, 3), a = r.ch([1, -1, .5, -.5]), k = a > 0 ? r.i(-4, -1) : r.i(1, 4), db = half(r), len = (a > 0) === db; // đồng biến bên phải nếu a>0
  const P = `(${h};${vo})`, Q = `(${amv};${h})`, P2 = `(${k};${vo})`, Q2 = `(${amv};${k})`, d = len ? P : Q;
  return { p: { h, a, k, db }, q: `Hàm số $y=f(x)$ có đồ thị như hình vẽ. Hàm số ${db ? 'đồng biến' : 'nghịch biến'} trên khoảng nào?${veDT({ x: [-6, 6], y: [-5, 5], f: [{ f: x => a * (x - h) ** 2 + k }], pt: [[h, k, '', 0, 0, 1]], h: 220, nhan: 'Đồ thị là một parabol' })}`, o: [d, len ? Q : P, P2, Q2, `(${-h || 1};${vo})`, RR].map(x => `$${x}$`), s: S(`Nhìn từ trái sang phải, đồ thị ${db ? 'đi lên' : 'đi xuống'} ở bên ${len ? 'phải' : 'trái'} đường thẳng $x=${h}$.`, `Khoảng cần tìm tính theo $x$: $${d}$.`) };
});
cau(15, 'k15d', 'tf', 2, 'Xét một hàm số', r => {
  const a = r.nz(-5, 5), b = r.nz(-8, 8), [A, B, C, D] = B4(r), x0 = r.i(-4, 4), y0 = a * x0 + b, c = r.nz(-5, 5);
  return { p: { a, b, x0, c, A, B, C, D }, q: `Cho hai hàm số $f(x)=${poly([a, b])}$ và $g(x)=\\sqrt{${poly([1, -c])}}$.`, y: [yDS(A, `Hàm số $f(x)$ ${a > 0 ? 'đồng biến' : 'nghịch biến'} trên $${RR}$.`, `Hàm số $f(x)$ ${a > 0 ? 'nghịch biến' : 'đồng biến'} trên $${RR}$.`, `Hệ số của $x$ là $${a}${a > 0 ? '>' : '<'}0$.`), yDS(B, `Đồ thị của $f(x)$ đi qua điểm $(${x0};${y0})$.`, `Đồ thị của $f(x)$ đi qua điểm $(${x0};${y0 + 1})$.`, `$f(${x0})=${a}\\cdot${am(x0)}${pm(b)}=${y0}$.`), yDS(C, `Tập xác định của $g(x)$ là $[${c};${vo})$.`, `Tập xác định của $g(x)$ là $(${amv};${c}]$.`, `$${poly([1, -c])}\\ge0$ khi $x\\ge${c}$.`), yDS(D, `$g(${c + 9})=3$.`, `$g(${c + 9})=9$.`, `$g(${c + 9})=\\sqrt{9}=3$.`)] };
});
cau(15, 'k15e', 'sa', 2, 'Hàm số trong bài toán tính cước', r => {
  const t = half(r), a = r.i(10, 20), n = r.ch([1, 2, 5, 10]), b = r.i(8, 16), x = n + r.i(2, 15), m = half(r) ? 0 : 1, v = n * a + (x - n) * b;
  return { p: { a, n, b, x, t }, q: t ? `Một hãng xe thu $${a}$ nghìn đồng mỗi km cho $${n}$ km đầu, từ km thứ $${n + 1}$ trở đi thu $${b}$ nghìn đồng mỗi km. Đi $${x}$ km phải trả bao nhiêu nghìn đồng?` : `Một cửa hàng in ảnh lấy $${a}$ nghìn đồng mỗi tấm cho $${n}$ tấm đầu, từ tấm thứ $${n + 1}$ lấy $${b}$ nghìn đồng mỗi tấm. In $${x}$ tấm hết bao nhiêu nghìn đồng?`, a: v, s: S(`$x>${n}$: số tiền $T(x)=${n}\\cdot${a}+(x-${n})\\cdot${b}$.`, `$T(${x})=${n * a}+${x - n}\\cdot${b}=${v}$.`) };
});
// ---- Bài 16. Hàm số bậc hai
const dinh = (r, k = 4) => { const a = r.ch([1, 1, -1, 2, -2, 3]), h = r.nz(-k, k), m = r.i(-7, 7); return { a, h, m, b: -2 * a * h, c: a * h * h + m }; };
cau(16, 'k16a', 'mc', 1, 'Tìm đỉnh của parabol', r => {
  const { a, h, m, b, c } = dinh(r); if (!m) return; return { p: { a, b, c }, q: `Đỉnh của parabol $y=${poly([a, b, c])}$ là`, o: [[h, m], [-h, m], [h, -m], [-h, -m], [2 * h, c], [h, c]].map(x => `$I${td(x)}$`), s: S(`$x_I=-\\frac b{2a}=${fr(-b, 2 * a)}$.`, `$y_I=${a === 1 ? '' : a === -1 ? '-' : a + '\\cdot'}${am(h)}^2${b < 0 ? '-' : '+'}${Math.abs(b)}\\cdot${am(h)}${c ? pm(c) : ''}=${m}$.`) };
});
cau(16, 'k16b', 'mc', 1, 'Trục đối xứng, khoảng đồng biến, nghịch biến', r => {
  const { a, h, b, c } = dinh(r), t = r.i(0, 2), db = t === 1, ph = (a > 0) === db;
  if (!t) return { p: { a, b, c, t }, q: `Trục đối xứng của parabol $y=${poly([a, b, c])}$ là đường thẳng`, o: [h, -h, 2 * h, -2 * h, h + 1].map(x => `$x=${x}$`), s: S(`$x=-\\frac b{2a}=-\\frac{${b}}{${2 * a}}=${h}$.`) };
  return { p: { a, b, c, t }, q: `Hàm số $y=${poly([a, b, c])}$ ${db ? 'đồng biến' : 'nghịch biến'} trên khoảng`, o: [ph ? `(${h};${vo})` : `(${amv};${h})`, ph ? `(${amv};${h})` : `(${h};${vo})`, `(${-h};${vo})`, `(${amv};${-h})`, `(${2 * h};${vo})`].map(x => `$${x}$`), s: S(`$-\\frac b{2a}=${h}$, $a=${a}${a > 0 ? '>' : '<'}0$.`, `Với $a${a > 0 ? '>' : '<'}0$, hàm số ${a > 0 ? 'nghịch biến rồi đồng biến' : 'đồng biến rồi nghịch biến'}, đổi chiều tại $x=${h}$.`) };
});
cau(16, 'k16c', 'sa', 2, 'Giá trị lớn nhất, nhỏ nhất của hàm số bậc hai', r => {
  const { a, h, m, b, c } = dinh(r, 5); return { p: { a, b, c }, q: `Tìm giá trị ${a > 0 ? 'nhỏ' : 'lớn'} nhất của hàm số $y=${poly([a, b, c])}$.`, a: m, s: S(`$a=${a}${a > 0 ? '>' : '<'}0$ nên hàm số đạt giá trị ${a > 0 ? 'nhỏ' : 'lớn'} nhất tại đỉnh.`, `$x=-\\frac b{2a}=${h}$, $y=${m}$.`) };
});
cau(16, 'k16d', 'tf', 2, 'Xét một parabol', r => {
  const a = r.ch([1, 1, -1, 2, -2]), x = r.i(-5, 5), k = r.i(1, 3), y = x + 2 * k, h = x + k, b = -a * (x + y), c = a * x * y, m = -a * k * k, [A, B, C, D] = B4(r); if (!c || !h) return;
  return { p: { a, b, c, A, B, C, D }, q: `Cho hàm số $y=${poly([a, b, c])}$ có đồ thị là parabol $(P)$.`, y: [yDS(A, `$(P)$ có bề lõm quay ${a > 0 ? 'lên trên' : 'xuống dưới'}.`, `$(P)$ có bề lõm quay ${a > 0 ? 'xuống dưới' : 'lên trên'}.`, `$a=${a}${a > 0 ? '>' : '<'}0$.`), yDS(B, `$(P)$ có đỉnh $I(${h};${m})$.`, `$(P)$ có đỉnh $I(${-h};${m})$.`, `$x_I=-\\frac b{2a}=${h}$, $y_I=${m}$.`), yDS(C, `$(P)$ cắt trục tung tại điểm $(0;${c})$.`, `$(P)$ cắt trục tung tại điểm $(0;${-c})$.`, `Cho $x=0$ được $y=${c}$.`), yDS(D, `$(P)$ cắt trục hoành tại hai điểm có hoành độ $${x}$ và $${y}$.`, '$(P)$ không cắt trục hoành.', `$${poly([a, b, c])}=0$ có hai nghiệm $x=${x}$, $x=${y}$.`)] };
});
cau(16, 'k16e', 'sa', 3, 'Parabol trong thực tế', r => {
  const t = r.i(0, 1);
  if (t) { const a = r.ch([1, 2, 5]), h = r.i(1, 5), c = r.i(0, 4), b = 2 * a * h, v = a * h * h + c; return { p: { t, a, b, c }, q: `Quả bóng được đá lên, độ cao sau $t$ giây là $h(t)=${poly([-a, b, c], 't')}$ (mét). Độ cao lớn nhất của quả bóng là bao nhiêu mét?`, a: v, s: S(`$h(t)$ là hàm bậc hai có hệ số $a=${-a}<0$ nên lớn nhất tại $t=-\\frac b{2a}=\\frac{${b}}{${2 * a}}=${h}$.`, `$h(${h})=-${a}\\cdot${h}^2+${b}\\cdot${h}${c ? pm(c) : ''}=${v}$ (m).`) }; }
  const p = r.i(4, 12) * 5, n = r.i(4, 12) * 10, k = r.i(1, 4), x = (n / k - p) / 2; if (!Number.isInteger(x) || x <= 0) return; const v = (p + x) * (n - k * x); // tăng x nghìn thì bớt k·x khách
  return { p: { t, pp: p, n, k }, q: `Giá vé là $${p}$ nghìn đồng thì có $${n}$ khách. Cứ tăng giá thêm $1$ nghìn đồng thì bớt $${k}$ khách. Doanh thu lớn nhất là bao nhiêu nghìn đồng?`, a: v, s: S(`Tăng thêm $x$ nghìn đồng: doanh thu $T=(${p}+x)(${n}-${hs(k)}x)=${poly([-k, n - k * p, p * n])}$.`, `$T$ lớn nhất khi $x=-\\frac b{2a}=${x}$.`, `$T=${p + x}\\cdot${n - k * x}=${v}$ (nghìn đồng).`) };
});
cau(16, 'k16f', 'mc', 2, 'Nhận ra hàm số bậc hai từ đồ thị', r => {
  const a = r.ch([1, -1]), h = r.nz(-3, 3), m = a > 0 ? r.i(-4, 0) : r.i(0, 4), F = (a, h, m) => `$y=${poly([a, -2 * a * h, a * h * h + m])}$`;
  return { p: { a, h, m }, q: `Đồ thị trong hình là của hàm số nào?${veDT({ x: [-6, 6], y: [-5, 5], f: [{ f: x => a * (x - h) ** 2 + m }], pt: [[h, m, `(${soV(h)}; ${soV(m)})`, 8, a > 0 ? 16 : -8, 1]], h: 220, nhan: 'Parabol có đỉnh được đánh dấu' })}`, o: [F(a, h, m), F(a, -h, m), F(-a, h, m), F(-a, -h, m), F(a, h, m + 1)], s: S(`Bề lõm quay ${a > 0 ? 'lên nên $a>0$' : 'xuống nên $a<0$'}.`, `Đỉnh $(${h};${m})$ nên $-\\frac b{2a}=${h}$.`, `Kiểm tra: $x=${h}$ thì $y=${m}$, đúng với ${F(a, h, m)}.`) };
});
// ---- Bài 17. Dấu của tam thức bậc hai
const DAU = ['>0', '<0', '\\ge0', '\\le0'], ngh = (x, y, trong, bang) => trong ? (bang ? `[${x};${y}]` : `(${x};${y})`) : bang ? `(${amv};${x}]\\cup[${y};${vo})` : `(${amv};${x})\\cup(${y};${vo})`;
cau(17, 'k17a', 'mc', 1, 'Giải bất phương trình bậc hai', r => {
  const a = r.ch([1, 1, -1, 2, -2]), x = r.i(-6, 4), y = x + r.i(1, 7), d = r.i(0, 3), dg = d % 2 === 0, bang = d > 1, trong = (a > 0) !== dg;
  return { p: { a, x, y, d }, q: `Tập nghiệm của bất phương trình $${poly([a, -a * (x + y), a * x * y])}${DAU[d]}$ là`, o: [ngh(x, y, trong, bang), ngh(x, y, !trong, bang), ngh(x, y, trong, !bang), ngh(x, y, !trong, !bang), ngh(-y, -x, trong, bang)].map(t => `$${t}$`), s: S(`Tam thức có hai nghiệm $x=${x}$, $x=${y}$ và $a=${a}${a > 0 ? '>' : '<'}0$.`, `Trong khoảng hai nghiệm tam thức trái dấu với $a$, ngoài khoảng hai nghiệm cùng dấu với $a$.`, `Tập nghiệm: $${ngh(x, y, trong, bang)}$.`) };
});
cau(17, 'k17b', 'mc', 1, 'Xét dấu tam thức nhờ biệt thức', r => {
  const t = r.i(0, 3), a = (t === 1 ? -1 : t === 0 || t === 2 ? 1 : r.ch([1, -1])) * r.i(1, 3), h = r.i(-4, 4), x = r.i(-4, 1), y = x + r.i(1, 5), m = r.i(1, 7) * Math.sign(a), [A, b, c] = t === 3 ? [a, -a * (x + y), a * x * y] : [a, -2 * a * h, a * h * h + (t === 2 ? 0 : m)], D = b * b - 4 * A * c, K = [`$f(x)>0$ với mọi $x\\in${RR}$`, `$f(x)<0$ với mọi $x\\in${RR}$`, `$f(x)\\ge0$ với mọi $x\\in${RR}$ và có $x$ để $f(x)=0$`, `$f(x)$ nhận cả giá trị dương và giá trị âm`]; if (!b && !c) return;
  return { p: { a: A, b, c }, q: `Cho tam thức $f(x)=${poly([A, b, c])}$. Khẳng định nào đúng?`, o: [K[t], ...K.filter((_, i) => i !== t)], s: S(`$a=${A}$, $\\Delta=${am(b)}^2-4\\cdot${am(A)}\\cdot${am(c)}=${D}$.`, ['$\\Delta<0$ và $a>0$: $f(x)$ luôn dương.', '$\\Delta<0$ và $a<0$: $f(x)$ luôn âm.', '$\\Delta=0$ và $a>0$: $f(x)$ không âm, bằng $0$ tại nghiệm kép.', '$\\Delta>0$: $f(x)$ có hai nghiệm phân biệt nên đổi dấu.'][t]) };
});
cau(17, 'k17c', 'sa', 2, 'Đếm nghiệm nguyên của bất phương trình bậc hai', r => {
  const a = r.ch([1, 1, 2, -1]), b = r.i(-9, 9), c = r.i(-20, 15), D = b * b - 4 * a * c, bang = half(r); if (D <= 0) return; const u = (-b - Math.sqrt(D)) / 2 / a, v = (-b + Math.sqrt(D)) / 2 / a, [x, y] = [Math.min(u, v), Math.max(u, v)], f = t => a * t * t + b * t + c, L = []; for (let t = Math.floor(x) - 1; t <= y + 1; t++) if (a > 0 ? (bang ? f(t) <= 0 : f(t) < 0) : (bang ? f(t) >= 0 : f(t) > 0)) L.push(t); if (L.length < 2 || L.length > 14) return; const e = Number.isInteger(Math.sqrt(D));
  return { p: { a, b, c, bang }, q: `Bất phương trình $${poly([a, b, c])}${a > 0 ? (bang ? '\\le' : '<') : (bang ? '\\ge' : '>')}0$ có bao nhiêu nghiệm nguyên?`, a: L.length, s: S(`Tam thức có hai nghiệm $x_1${e ? '=' : '\\approx '}${e ? fr(Math.round(-b - Math.sign(a) * Math.sqrt(D)), 2 * a) : so(tron(x, 2))}$, $x_2${e ? '=' : '\\approx '}${e ? fr(Math.round(-b + Math.sign(a) * Math.sqrt(D)), 2 * a) : so(tron(y, 2))}$.`, `Tập nghiệm là ${bang ? 'đoạn' : 'khoảng'} giữa hai nghiệm${bang ? ', lấy cả hai đầu' : ''}.`, `Các số nguyên: từ $${L[0]}$ đến $${L[L.length - 1]}$, có $${L.length}$ số.`) };
});
cau(17, 'k17d', 'tf', 2, 'Xét dấu một tam thức', r => {
  const a = r.ch([1, -1, 2, -2]), x = r.i(-5, 3), y = x + r.i(2, 6), b = -a * (x + y), c = a * x * y, [A, B, C, D] = B4(r), g = x + 1, n = y + r.i(1, 3), f = t => a * t * t + b * t + c;
  return { p: { a, b, c, n, A, B, C, D }, q: `Cho tam thức bậc hai $f(x)=${poly([a, b, c])}$.`, y: [yDS(A, `$f(x)$ có hai nghiệm $x=${x}$ và $x=${y}$.`, '$f(x)$ vô nghiệm.', `$\\Delta=${b * b - 4 * a * c}>0$, hai nghiệm là $${x}$ và $${y}$.`), yDS(B, `$f(x)${a > 0 ? '<' : '>'}0$ với mọi $x\\in(${x};${y})$.`, `$f(x)${a > 0 ? '>' : '<'}0$ với mọi $x\\in(${x};${y})$.`, `Trong khoảng hai nghiệm, $f(x)$ trái dấu với $a=${a}$. Thử $f(${g})=${f(g)}$.`), yDS(C, `$f(${n})${f(n) > 0 ? '>' : '<'}0$.`, `$f(${n})${f(n) > 0 ? '<' : '>'}0$.`, `$f(${n})=${f(n)}$.`), yDS(D, `Tập nghiệm của $f(x)\\ge0$ là $${ngh(x, y, a < 0, true)}$.`, `Tập nghiệm của $f(x)\\ge0$ là $${ngh(x, y, a > 0, true)}$.`, `$a=${a}$ nên $f(x)\\ge0$ ${a < 0 ? 'trong đoạn' : 'ngoài khoảng'} hai nghiệm: $${ngh(x, y, a < 0, true)}$.`)] };
});
cau(17, 'k17e', 'sa', 3, 'Tìm m để tam thức luôn dương', r => {
  const t = half(r), h = r.i(-4, 4), k = r.i(1, 6); // x^2 - 2(m-h)x + k^2 > 0 => |m-h| < k
  if (t) return { p: { t, h, k }, q: `Có bao nhiêu số nguyên $m$ để $x^2-2${h ? `(m${pm(-h)})` : 'm'}x+${k * k}>0$ với mọi $x\\in${RR}$?`, a: 2 * k - 1, s: S(`$a=1>0$ nên cần $\\Delta'<0$.`, `$\\Delta'=${h ? `(m${pm(-h)})` : 'm'}^2-${k * k}<0$, tức $-${k}<${h ? `m${pm(-h)}` : 'm'}<${k}$.`, `$${h - k}<m<${h + k}$: có $${2 * k - 1}$ số nguyên.`) };
  const b = r.nz(-5, 5) * 2, n = r.nz(-9, 9), v = b * b / 4 - n; return { p: { t, b, n }, q: `Tìm số nguyên $m$ nhỏ nhất để $${poly([1, b, 0])}+m${pm(n)}>0$ với mọi $x\\in${RR}$.`, a: v + 1, s: S(`$a=1>0$ nên cần $\\Delta'=${am(b / 2)}^2-(m${pm(n)})<0$.`, `$m>${b * b / 4}${pm(-n)}=${v}$.`, `Số nguyên nhỏ nhất là $${v + 1}$.`) };
});
// ---- Bài 18. Phương trình quy về phương trình bậc hai
const cap2 = r => { const x = r.i(-6, 5), y = x + r.i(1, 7); return [x, y]; }, tapN = L => L.length ? `$S=\\{${L.join(';')}\\}$` : '$S=\\varnothing$';
cau(18, 'k18a', 'mc', 2, 'Phương trình hai vế là căn bậc hai', r => {
  const [x, y] = cap2(r), k = r.ch([1, 1, 2, -1]), c = r.nz(-3, 3), d = r.i(-8, 8), a = r.i(0, 2), g = t => a * t * t + c * t + d, f = [a + k, c - k * (x + y), d + k * x * y], L = [x, y].filter(t => g(t) >= 0); if (!f[0] || a < 0 || L.length === 2 && r.f() < .6) return;
  return { p: { f, g: [a, c, d] }, q: `Tập nghiệm của phương trình $\\sqrt{${poly(f)}}=\\sqrt{${poly([a, c, d])}}$ là`, o: [L, [x, y], [x], [y], []].map(tapN), s: S(`Bình phương hai vế và thu gọn: $${poly([k, -k * (x + y), k * x * y])}=0$, được $x=${x}$ hoặc $x=${y}$.`, `Thay vào $${poly([a, c, d])}$: tại $x=${x}$ được $${g(x)}$, tại $x=${y}$ được $${g(y)}$.`, L.length === 2 ? 'Cả hai giá trị đều không âm nên nhận cả hai.' : L.length ? `Giá trị âm làm căn không xác định nên chỉ nhận $x=${L[0]}$.` : 'Cả hai đều âm nên phương trình vô nghiệm.') };
});
const canBac = r => { const [x, y] = cap2(r), d = r.ch([1, 1, -1, 2]), e = r.i(-6, 8), k = r.ch([1, 2, 3, -1]), f = [d * d - k, 2 * d * e + k * (x + y), e * e - k * x * y], g = t => d * t + e; if (!f[0] || !f[1] && !f[2] || Math.max(...f.map(Math.abs)) > 60) return; return { x, y, d, e, k, f, g, L: [x, y].filter(t => g(t) >= 0) }; };
cau(18, 'k18b', 'mc', 2, 'Phương trình có một vế là căn bậc hai', r => {
  const z = canBac(r); if (!z) return; const { x, y, d, e, k, f, g, L } = z; if (L.length === 2 && r.f() < .6) return;
  return { p: { f, d, e }, q: `Tập nghiệm của phương trình $\\sqrt{${poly(f)}}=${poly([d, e])}$ là`, o: [L, [x, y], [x], [y], []].map(tapN), s: S(`Bình phương hai vế: $${poly(f)}=(${poly([d, e])})^2$, thu gọn được $${poly([1, -(x + y), x * y])}=0$.`, `$x=${x}$ hoặc $x=${y}$.`, `Vế phải phải không âm: tại $x=${x}$ được $${g(x)}$, tại $x=${y}$ được $${g(y)}$.`, L.length === 2 ? 'Nhận cả hai nghiệm.' : L.length ? `Chỉ nhận $x=${L[0]}$.` : 'Loại cả hai, phương trình vô nghiệm.') };
});
cau(18, 'k18c', 'sa', 2, 'Tính tổng các nghiệm của phương trình chứa căn', r => {
  const z = canBac(r); if (!z || !z.L.length) return; const { x, y, d, e, f, g, L } = z;
  return { p: { f, d, e }, q: `Tính tổng các nghiệm của phương trình $\\sqrt{${poly(f)}}=${poly([d, e])}$ (nếu chỉ có một nghiệm thì ghi nghiệm đó).`, a: L.reduce((a, b) => a + b), s: S(`Bình phương và thu gọn: $${poly([1, -(x + y), x * y])}=0$, $x=${x}$ hoặc $x=${y}$.`, `Thử vế phải: $x=${x}$ cho $${g(x)}$, $x=${y}$ cho $${g(y)}$. Chỉ nhận giá trị làm vế phải không âm.`, `Nghiệm: $${L.join(';\\ ')}$. Tổng bằng $${L.reduce((a, b) => a + b)}$.`) };
});
cau(18, 'k18d', 'tf', 2, 'Xét từng bước giải phương trình chứa căn', r => {
  const z = canBac(r); if (!z || z.L.length !== 1) return; const { x, y, d, e, f, g, L } = z, [A, B, C, D] = B4(r), bo = L[0] === x ? y : x, x0 = fr(-e, d);
  return { p: { f, d, e, A, B, C, D }, q: `Cho phương trình $\\sqrt{${poly(f)}}=${poly([d, e])}$.`, y: [yDS(A, `Nghiệm của phương trình phải thỏa mãn $${poly([d, e])}\\ge0$.`, `Nghiệm của phương trình phải thỏa mãn $${poly([d, e])}\\le0$.`, 'Căn bậc hai không âm nên vế phải phải không âm.'), yDS(B, `Bình phương hai vế rồi thu gọn được $${poly([1, -(x + y), x * y])}=0$.`, `Bình phương hai vế rồi thu gọn được $${poly([1, x + y, x * y]) === poly([1, -(x + y), x * y]) ? poly([1, 1, x * y]) : poly([1, x + y, x * y])}=0$.`, `$(${poly([d, e])})^2=${poly([d * d, 2 * d * e, e * e])}$, chuyển vế và thu gọn được $${poly([1, -(x + y), x * y])}=0$.`), yDS(C, `$x=${L[0]}$ là nghiệm của phương trình.`, `$x=${bo}$ là nghiệm của phương trình.`, `Tại $x=${L[0]}$ vế phải bằng $${g(L[0])}\\ge0$; tại $x=${bo}$ vế phải bằng $${g(bo)}<0$.`), yDS(D, 'Phương trình có đúng một nghiệm.', 'Phương trình có hai nghiệm phân biệt.', `Trong hai giá trị $${x}$ và $${y}$ chỉ nhận $${L[0]}$.`)] };
});
cau(18, 'k18e', 'sa', 3, 'Bài toán thực tế dẫn đến phương trình chứa căn', r => {
  const [a, b, c] = r.ch([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]), d = b + r.i(2, 15), T_ = c + d - b; // AB=a vuông góc BC, BC=d; M trên BC: AM + MC = T
  return { p: { a, d, T_ }, q: `Nhà An ở $A$ cách đường thẳng $BC$ một đoạn $AB=${a}$ km ($AB\\perp BC$), trường ở $C$ với $BC=${d}$ km. An đi thẳng từ $A$ đến điểm $M$ trên đoạn $BC$ rồi đi dọc đường đến $C$. Cả quãng đường dài $${T_}$ km. Tính $BM$ theo km.`, a: b, s: S(`Đặt $BM=x$ $(0\\le x\\le${d})$: $AM=\\sqrt{x^2+${a * a}}$, $MC=${d}-x$.`, `$\\sqrt{x^2+${a * a}}+${d}-x=${T_}$, tức $\\sqrt{x^2+${a * a}}=x${pm(T_ - d)}$.`.replace('x+0$', 'x$'), `Bình phương: $${a * a}=${2 * (T_ - d)}x+${(T_ - d) ** 2}$, $x=${b}$.`) };
});
// ---- Bài 19. Phương trình đường thẳng
const quaM = (n, M) => `${hs(n[0])}${ngoac('x', M[0])}${n[1] < 0 ? '-' : '+'}${hs(Math.abs(n[1]))}${ngoac('y', M[1])}`, P2 = (r, k = 6) => [r.i(-k, k), r.i(-k, k)], gon = (a, b, c) => { const g = ucln(ucln(a, b), c) || 1; [a, b, c] = [a / g, b / g, c / g]; if (a < 0 || !a && b < 0) [a, b, c] = [-a, -b, -c]; return [a, b, c].map(x => x || 0); }, tsD = (m, u) => `\\begin{cases}x=${m[0] || !u[0] ? so(m[0]) : ''}${u[0] ? (u[0] < 0 ? '-' : m[0] ? '+' : '') + hs(Math.abs(u[0])) + 't' : ''}\\\\y=${m[1] || !u[1] ? so(m[1]) : ''}${u[1] ? (u[1] < 0 ? '-' : m[1] ? '+' : '') + hs(Math.abs(u[1])) + 't' : ''}\\end{cases}`;
cau(19, 'k19a', 'mc', 1, 'Vectơ pháp tuyến, vectơ chỉ phương', r => {
  const a = r.nz(-7, 7), b = r.nz(-7, 7), c = r.i(-9, 9), t = r.i(0, 2), M = P2(r), n = [a, b], u = [b, -a]; if (Math.abs(a) === Math.abs(b)) return;
  return { p: { a, b, t }, q: t < 2 ? `Đường thẳng $${dt2(a, b, c)}$ có một vectơ ${t ? 'chỉ phương' : 'pháp tuyến'} là` : `Đường thẳng $${tsD(M, n)}$ có một vectơ pháp tuyến là`, o: (t ? [u, n, [b, a], [a, -b]] : [n, [b, a], u, [a, -b]]).map(x => `$${td(x)}$`), s: t < 2 ? S(`$ax+by+c=0$ có vectơ pháp tuyến $\\vec n=(a;b)=${td(n)}$.`, ...(t ? [`Vectơ chỉ phương vuông góc với $\\vec n$: $\\vec u=(b;-a)=${td(u)}$.`] : [])) : S(`Hệ số của $t$ cho vectơ chỉ phương $\\vec u=${td(n)}$.`, `Vectơ pháp tuyến vuông góc với $\\vec u$: $\\vec n=${td(u)}$.`) };
});
cau(19, 'k19b', 'mc', 1, 'Viết phương trình tổng quát', r => {
  const M = P2(r), n = [r.nz(-5, 5), r.nz(-5, 5)], t = half(r), N = t ? n : [n[1], -n[0]], c = -(N[0] * M[0] + N[1] * M[1]); if (!c || Math.abs(n[0]) === Math.abs(n[1])) return; const E = (a, b, c) => `$${dt2(a, b, c)}$`;
  return { p: { M, n, t }, q: `Đường thẳng đi qua $M${td(M)}$ và có vectơ ${t ? 'pháp tuyến $\\vec n' : 'chỉ phương $\\vec u'}=${td(n)}$ có phương trình là`, o: [E(...N, c), E(...N, -c), E(N[1], N[0], -(N[1] * M[0] + N[0] * M[1])), E(N[1], -N[0], -(N[1] * M[0] - N[0] * M[1])), E(...N, c + 1)], s: S(...(t ? [] : [`Vectơ pháp tuyến vuông góc với $\\vec u$: $\\vec n=${td(N)}$.`]), `$${quaM(N, M)}=0$.`, `Thu gọn: ${E(...N, c)}.`) };
});
cau(19, 'k19c', 'mc', 2, 'Viết phương trình tham số qua hai điểm', r => {
  const A = P2(r), B = P2(r), u = [B[0] - A[0], B[1] - A[1]]; if (!u[0] || !u[1] || Math.abs(u[0]) === Math.abs(u[1])) return; if (A[0] * B[1] === A[1] * B[0]) return;
  return { p: { A, B }, q: `Phương trình tham số của đường thẳng đi qua $A${td(A)}$ và $B${td(B)}$ là`, o: [tsD(A, u), tsD(A, [-u[1], u[0]]), tsD(u, A), tsD(A, [u[0], -u[1]]), tsD(A, B)].map(x => `$${x}$`), s: S(`Vectơ chỉ phương: $${V('A', 'B')}=${td(u)}$.`, `Đi qua $A${td(A)}$: $${tsD(A, u)}$.`) };
});
cau(19, 'k19d', 'tf', 2, 'Xét một đường thẳng', r => {
  const a = r.nz(-4, 4), b = r.nz(-4, 4), M = P2(r, 4), c = -(a * M[0] + b * M[1]), [A, B, C, D] = B4(r), N = [M[0] + 1, M[1]], k = [-a, b]; if (!c || Math.abs(a) === Math.abs(b)) return;
  return { p: { a, b, c, A, B, C, D }, q: `Cho đường thẳng $d$: $${dt2(a, b, c)}$.`, y: [yDS(A, `$d$ có vectơ pháp tuyến $\\vec n=${td([a, b])}$.`, `$d$ có vectơ pháp tuyến $\\vec n=${td([b, -a])}$.`, `Hệ số của $x$, $y$ cho $\\vec n=${td([a, b])}$.`), yDS(B, `$d$ đi qua điểm $M${td(M)}$.`, `$d$ đi qua điểm $N${td(N)}$.`, `Thay tọa độ vào vế trái được $${B ? 0 : a}$.`), yDS(C, `$d$ có hệ số góc $k=${fr(...k)}$.`, `$d$ có hệ số góc $k=${fr(k[1], k[0])}$.`, `Viết lại $y=${fr(...k) === '1' ? '' : fr(...k) === '-1' ? '-' : fr(...k)}x${-c / b < 0 ? '-' : '+'}${fr(Math.abs(c), Math.abs(b))}$.`), yDS(D, `$d$ cắt trục $Oy$ tại điểm có tung độ $${fr(-c, b)}$.`, `$d$ cắt trục $Oy$ tại điểm có tung độ $${fr(c, b)}$.`, `Cho $x=0$: $${hs(b)}y${pm(c)}=0$, $y=${fr(-c, b)}$.`)] };
});
cau(19, 'k19e', 'sa', 2, 'Tìm điểm thuộc đường thẳng qua hai điểm', r => {
  const A = P2(r), k = r.nz(-4, 4), d = r.nz(-4, 4), B = [A[0] + d, A[1] + k * d], x = r.i(-8, 8), y = A[1] + k * (x - A[0]); if (x === A[0] || x === B[0]) return;
  return { p: { A, B, x }, q: `Đường thẳng đi qua $A${td(A)}$ và $B${td(B)}$ chứa điểm $C(${x};m)$. Tìm $m$.`, a: y, s: S(`$${V('A', 'B')}=${td([d, k * d])}$ nên một vectơ pháp tuyến là $${td([k, -1])}$.`, `Phương trình $AB$: $${dt2(k, -1, A[1] - k * A[0])}$.`, `Thay $x=${x}$: $m=${y}$.`) };
});
cau(19, 'k19f', 'mc', 2, 'Viết phương trình đường cao, đường trung tuyến', r => {
  const A = P2(r, 5), B = P2(r, 5), C = P2(r, 5), t = half(r), BC = [C[0] - B[0], C[1] - B[1]], I = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2], cr = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]); if (!cr || !BC[0] || !BC[1] || I.some(x => !Number.isInteger(x))) return; const AI = [I[0] - A[0], I[1] - A[1]]; if (!AI[0] || !AI[1]) return;
  const L = n => gon(n[0], n[1], -(n[0] * A[0] + n[1] * A[1])), dc = L(BC), tt = L([AI[1], -AI[0]]), F = v => `$${dt2(...v)}$`, K = t ? [dc, L([BC[1], -BC[0]]), tt, L([BC[0], -BC[1]]), L([BC[1], BC[0]])] : [tt, dc, L(AI), L([AI[1], AI[0]]), L([BC[1], -BC[0]])];
  return { p: { t, A, B, C }, q: `Tam giác $ABC$ có $A${td(A)}$, $B${td(B)}$, $C${td(C)}$. Phương trình ${t ? 'đường cao' : 'đường trung tuyến'} kẻ từ $A$ là`, o: K.map(F), s: t ? S(`Đường cao qua $A$ vuông góc với $BC$ nên nhận $${V('B', 'C')}=${td(BC)}$ làm vectơ pháp tuyến.`, `Kết quả: ${F(dc)}.`) : S(`Trung điểm của $BC$ là $M${td(I)}$, $${V('A', 'M')}=${td(AI)}$ là vectơ chỉ phương.`, `Vectơ pháp tuyến $${td([AI[1], -AI[0]])}$. Kết quả: ${F(tt)}.`) };
});
// ---- Bài 20. Vị trí tương đối, góc, khoảng cách
cau(20, 'k20a', 'mc', 1, 'Xét vị trí tương đối của hai đường thẳng', r => {
  const t = r.i(0, 3), a = r.nz(-4, 4), b = r.nz(-4, 4), c = r.nz(-6, 6), k = r.ch([-2, 2, 3, -1]), e = t === 0 ? [k * a, k * b, k * c + r.nz(-4, 4)] : t === 1 ? [k * a, k * b, k * c] : t === 2 ? [b, -a, r.nz(-6, 6)] : [r.nz(-4, 4), r.nz(-4, 4), r.nz(-6, 6)], D = a * e[1] - b * e[0], vg = a * e[0] + b * e[1]; if (t === 3 && (!D || !vg)) return; const L = ['Song song', 'Trùng nhau', 'Vuông góc', 'Cắt nhau nhưng không vuông góc'];
  return { p: { a, b, c, e }, q: `Xét vị trí tương đối của hai đường thẳng $d_1$: $${dt2(a, b, c)}$ và $d_2$: $${dt2(...e)}$.`, o: [L[t], ...L.filter((_, i) => i !== t)], s: S(`$\\vec{n_1}=${td([a, b])}$, $\\vec{n_2}=${td([e[0], e[1]])}$.`, [`$\\vec{n_2}=${so(k)}\\vec{n_1}$ nhưng $${e[2]}\\ne${k}\\cdot${am(c)}$ nên song song.`.replace('=-1\\vec', '=-\\vec'), `Phương trình sau bằng phương trình đầu nhân với $${k}$ nên trùng nhau.`, `$\\vec{n_1}\\cdot\\vec{n_2}=0$ nên vuông góc.`, `Hai vectơ pháp tuyến không cùng phương, $\\vec{n_1}\\cdot\\vec{n_2}=${vg}\\ne0$.`][t]) };
});
cau(20, 'k20b', 'sa', 2, 'Khoảng cách từ một điểm đến đường thẳng', r => {
  const [p, q, z] = r.ch(BA), a = p * r.ch([1, -1]), b = q * r.ch([1, -1]), M = P2(r), c = r.i(-20, 20), v = Math.abs(a * M[0] + b * M[1] + c), d = v / z; if (!Number.isInteger(d * 10) || !v) return;
  return { p: { a, b, c, M }, q: `Tính khoảng cách từ $M${td(M)}$ đến đường thẳng $${dt2(a, b, c)}$.`, a: d, s: S('$d(M,\\Delta)=\\frac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}$.', `$=\\frac{|${a}\\cdot${am(M[0])}${b < 0 ? '-' : '+'}${Math.abs(b)}\\cdot${am(M[1])}${c ? pm(c) : ''}|}{\\sqrt{${am(a)}^2+${am(b)}^2}}=\\frac{${v}}{${z}}=${so(d)}$.`) };
});
cau(20, 'k20c', 'sa', 2, 'Góc giữa hai đường thẳng', r => {
  const n = [r.nz(-5, 5), r.nz(-5, 5)], m = [r.nz(-5, 5), r.nz(-5, 5)], h = Math.abs(vh(n, m)), c = h / Math.hypot(...n) / Math.hypot(...m), g = Math.acos(Math.min(1, c)) * 180 / Math.PI; if (g < 1 || Math.abs(g % 1 - .5) < .02) return;
  return { p: { n, m }, q: `Góc giữa hai đường thẳng $${dt2(...n, r.i(-9, 9))}$ và $${dt2(...m, r.i(-9, 9))}$ bằng bao nhiêu độ (làm tròn đến hàng đơn vị)?`, a: Math.round(g), s: S(`$\\vec{n_1}=${td(n)}$, $\\vec{n_2}=${td(m)}$.`, `$\\cos\\varphi=\\frac{|\\vec{n_1}\\cdot\\vec{n_2}|}{|\\vec{n_1}||\\vec{n_2}|}=\\frac{${h}}{\\sqrt{${vh(n, n)}}\\cdot\\sqrt{${vh(m, m)}}}$.`, `$\\varphi\\approx${so(tron(g, 1))}^\\circ$, làm tròn được $${Math.round(g)}^\\circ$.`) };
});
cau(20, 'k20d', 'tf', 2, 'Xét hai đường thẳng', r => {
  const a = r.nz(-4, 4), b = r.nz(-4, 4), M = P2(r, 4), e = [r.nz(-4, 4), r.nz(-4, 4)], c = -(a * M[0] + b * M[1]), f = -(e[0] * M[0] + e[1] * M[1]), D = a * e[1] - b * e[0], h = a * e[0] + b * e[1], [A, B, C, W] = B4(r); if (!D || !c || !f || !M[0] || M[0] === M[1]) return; const vg = !h, n2 = a * a + b * b;
  return { p: { a, b, c, e, f, A, B, C, W }, q: `Cho hai đường thẳng $d_1$: $${dt2(a, b, c)}$ và $d_2$: $${dt2(...e, f)}$.`, y: [yDS(A, '$d_1$ và $d_2$ cắt nhau.', '$d_1$ và $d_2$ song song.', `$${am(a)}\\cdot${am(e[1])}-${am(b)}\\cdot${am(e[0])}=${D}\\ne0$ nên hai vectơ pháp tuyến không cùng phương.`), yDS(B, `Giao điểm của $d_1$ và $d_2$ là $${td(M)}$.`, `Giao điểm của $d_1$ và $d_2$ là $${td([M[1], M[0]])}$.`, `Giải hệ hai phương trình được $x=${M[0]}$, $y=${M[1]}$.`), yDS(C, `$d_1$ ${vg ? 'vuông góc' : 'không vuông góc'} với $d_2$.`, `$d_1$ ${vg ? 'không vuông góc' : 'vuông góc'} với $d_2$.`, `$\\vec{n_1}\\cdot\\vec{n_2}=${h}$.`), yDS(W, `Khoảng cách từ gốc $O$ đến $d_1$ bằng $\\frac{${Math.abs(c)}}{\\sqrt{${n2}}}$.`, `Khoảng cách từ gốc $O$ đến $d_1$ bằng $\\frac{${Math.abs(c)}}{${n2}}$.`, `$d(O,d_1)=\\frac{|${c}|}{\\sqrt{${am(a)}^2+${am(b)}^2}}=\\frac{${Math.abs(c)}}{\\sqrt{${n2}}}$.`)] };
});
cau(20, 'k20e', 'mc', 2, 'Viết đường thẳng song song, vuông góc', r => {
  const a = r.nz(-5, 5), b = r.nz(-5, 5), c = r.nz(-9, 9), M = P2(r), ss = half(r); if (Math.abs(a) === Math.abs(b) || !(a * M[0] + b * M[1] + c)) return; const L = n => dt2(n[0], n[1], -(n[0] * M[0] + n[1] * M[1])), n = [a, b], m = [b, -a];
  return { p: { a, b, c, M, ss }, q: `Đường thẳng đi qua $M${td(M)}$ và ${ss ? 'song song' : 'vuông góc'} với $d$: $${dt2(a, b, c)}$ có phương trình là`, o: [L(ss ? n : m), L(ss ? m : n), L([b, a]), L([a, -b]), dt2(...(ss ? n : m), c)].map(x => `$${x}$`), s: S(ss ? `Song song với $d$ nên dùng chung vectơ pháp tuyến $${td(n)}$.` : `Vuông góc với $d$ nên lấy vectơ pháp tuyến vuông góc với $${td(n)}$, chẳng hạn $${td(m)}$.`, `Đi qua $M${td(M)}$: $${L(ss ? n : m)}$.`) };
});
cau(20, 'k20f', 'sa', 3, 'Diện tích tam giác, khoảng cách hai đường song song', r => {
  const t = half(r); if (t) { const A = P2(r), B = P2(r), C = P2(r), u = [B[0] - A[0], B[1] - A[1]], v = [C[0] - A[0], C[1] - A[1]], d = Math.abs(u[0] * v[1] - u[1] * v[0]) / 2, n = gon(C[1] - B[1], B[0] - C[0], -((C[1] - B[1]) * B[0] + (B[0] - C[0]) * B[1])), a2 = (B[0] - C[0]) ** 2 + (B[1] - C[1]) ** 2, n2 = n[0] ** 2 + n[1] ** 2, w = Math.abs(n[0] * A[0] + n[1] * A[1] + n[2]); if (!d) return;
    return { p: { t, A, B, C }, q: `Tính diện tích tam giác $ABC$ với $A${td(A)}$, $B${td(B)}$, $C${td(C)}$.`, a: d, s: S(`$BC=${canT(a2)}$, phương trình $BC$: $${dt2(...n)}$.`, `$d(A,BC)=\\frac{${w}}{${canT(n2)}}$.`, `$S=\\frac12\\cdot BC\\cdot d(A,BC)=${so(d)}$.`) }; }
  const [p, q, z] = r.ch(BA), b = q * r.ch([1, -1]), c = r.i(-20, 20), e = r.i(-20, 20), d = Math.abs(c - e) / z; if (!d || !Number.isInteger(d * 10)) return;
  return { p: { t, pp: p, b, c, e }, q: `Tính khoảng cách giữa hai đường thẳng song song $${dt2(p, b, c)}$ và $${dt2(p, b, e)}$.`, a: d, s: S('Lấy một điểm bất kì trên đường này, tính khoảng cách đến đường kia.', `$d=\\frac{|c_1-c_2|}{\\sqrt{a^2+b^2}}=\\frac{|${c}-${am(e)}|}{\\sqrt{${p}^2+${am(b)}^2}}=\\frac{${Math.abs(c - e)}}{${z}}=${so(d)}$.`) };
});
// ---- Bài 21. Đường tròn trong mặt phẳng tọa độ
const dtr = (I, R2) => cauPT(I, R2), cau2D = (I, R2) => ['x', 'y'].map((x, i) => I[i] ? `(${tru(x, I[i])})^2` : `${x}^2`).join('+') + '=' + so(R2), kt2 = (I, R2) => { const c = I[0] ** 2 + I[1] ** 2 - R2; return `x^2+y^2${I[0] ? (I[0] > 0 ? '-' : '+') + 2 * Math.abs(I[0]) + 'x' : ''}${I[1] ? (I[1] > 0 ? '-' : '+') + 2 * Math.abs(I[1]) + 'y' : ''}${c ? pm(c) : ''}=0`; };
cau(21, 'k21a', 'mc', 1, 'Tìm tâm và bán kính', r => {
  const I = [r.nz(-7, 7), r.nz(-7, 7)], R = r.i(2, 9), F = (i, x) => `$I${td(i)}$, $R=${x}$`, J = I.map(x => -x); return { p: { I, R }, q: `Đường tròn $${cau2D(I, R * R)}$ có tâm $I$ và bán kính $R$ là`, o: [F(I, R), F(J, R), F(I, R * R), F(J, R * R)], s: S('$(x-a)^2+(y-b)^2=R^2$ có tâm $I(a;b)$.', `$a=${I[0]}$, $b=${I[1]}$, $R=\\sqrt{${R * R}}=${R}$.`) };
});
cau(21, 'k21b', 'mc', 1, 'Viết phương trình đường tròn', r => {
  const t = half(r), I = P2(r, 5), u = [r.nz(-5, 5), r.nz(-5, 5)], A = [I[0] + u[0], I[1] + u[1]], B = [I[0] - u[0], I[1] - u[1]], R2 = u[0] ** 2 + u[1] ** 2, J = I.map(x => -x); if (!I[0] || !I[1]) return;
  return { p: { t, I, A, B }, q: t ? `Đường tròn tâm $I${td(I)}$ đi qua $A${td(A)}$ có phương trình là` : `Đường tròn đường kính $AB$ với $A${td(A)}$, $B${td(B)}$ có phương trình là`, o: [cau2D(I, R2), cau2D(J, R2), cau2D(I, 4 * R2), cau2D(J, 4 * R2), cau2D(A, R2)].map(x => `$${x}$`), s: t ? S(`$R^2=IA^2=${am(u[0])}^2+${am(u[1])}^2=${R2}$.`, `Phương trình: $${cau2D(I, R2)}$.`) : S(`Tâm là trung điểm của $AB$: $I${td(I)}$.`, `$R^2=IA^2=${am(u[0])}^2+${am(u[1])}^2=${R2}$.`, `Phương trình: $${cau2D(I, R2)}$.`) };
});
cau(21, 'k21c', 'sa', 2, 'Tính bán kính từ dạng khai triển', r => {
  const I = P2(r, 7), R = r.i(1, 10), c = I[0] ** 2 + I[1] ** 2 - R * R; if (!I[0] && !I[1]) return; return { p: { I, R }, q: `Tính bán kính của đường tròn $${kt2(I, R * R)}$.`, a: R, s: S('$x^2+y^2-2ax-2by+c=0$ có tâm $I(a;b)$, $R=\\sqrt{a^2+b^2-c}$.', `$a=${I[0]}$, $b=${I[1]}$, $c=${c}$: $R=\\sqrt{${I[0] ** 2}+${I[1] ** 2}-${am(c)}}=\\sqrt{${R * R}}=${R}$.`) };
});
cau(21, 'k21d', 'tf', 2, 'Xét một đường tròn', r => {
  const I = [r.nz(-5, 5), r.nz(-5, 5)], [p, q, z] = r.ch([[3, 4, 5], [4, 3, 5], [6, 8, 10], [5, 12, 13]]), M = [I[0] + p, I[1] + q], [A, B, C, D] = B4(r), O2 = I[0] ** 2 + I[1] ** 2, N = [I[0], I[1] + 1]; if (O2 === z * z) return;
  return { p: { I, z, A, B, C, D }, q: `Cho đường tròn $(C)$: $${kt2(I, z * z)}$.`, y: [yDS(A, `$(C)$ có tâm $I${td(I)}$.`, `$(C)$ có tâm $I${td(I.map(x => -x))}$.`, `$a=${I[0]}$, $b=${I[1]}$: lấy hệ số của $x$, $y$ chia cho $-2$.`), yDS(B, `$(C)$ có bán kính $${z}$.`, `$(C)$ có bán kính $${z * z}$.`, `$R=\\sqrt{a^2+b^2-c}=\\sqrt{${z * z}}=${z}$.`), yDS(C, `Điểm $M${td(M)}$ thuộc $(C)$.`, `Điểm $N${td(N)}$ thuộc $(C)$.`, C ? `$IM=\\sqrt{${p}^2+${q}^2}=${z}=R$.` : `$IN=1\\ne${z}$.`), yDS(D, `Gốc tọa độ nằm ${O2 < z * z ? 'trong' : 'ngoài'} $(C)$.`, `Gốc tọa độ nằm ${O2 < z * z ? 'ngoài' : 'trong'} $(C)$.`, `$IO^2=${O2}$ ${O2 < z * z ? 'nhỏ' : 'lớn'} hơn $R^2=${z * z}$.`)] };
});
cau(21, 'k21e', 'mc', 2, 'Viết phương trình tiếp tuyến tại một điểm', r => {
  const I = P2(r, 4), u = [r.nz(-5, 5), r.nz(-5, 5)], M = [I[0] + u[0], I[1] + u[1]], R2 = u[0] ** 2 + u[1] ** 2, L = (n, P) => dt2(...gon(n[0], n[1], -(n[0] * P[0] + n[1] * P[1]))); if (Math.abs(u[0]) === Math.abs(u[1]) || !(I[0] || I[1])) return;
  return { p: { I, M }, q: `Tiếp tuyến của đường tròn $${cau2D(I, R2)}$ tại điểm $M${td(M)}$ có phương trình là`, o: [L(u, M), L([u[1], -u[0]], M), L(u, I), L([u[1], u[0]], M), L([u[0], -u[1]], M)].map(x => `$${x}$`), s: S(`Tâm $I${td(I)}$. Tiếp tuyến vuông góc với $IM$ nên nhận $${V('I', 'M')}=${td(u)}$ làm vectơ pháp tuyến.`, `Đi qua $M$: $${quaM(u, M)}=0$.`, `Thu gọn: $${L(u, M)}$.`) };
});
cau(21, 'k21f', 'sa', 3, 'Tính độ dài dây cung', r => {
  const [p, q, z] = r.ch(BA), [h, d, R] = r.ch([[4, 3, 5], [3, 4, 5], [12, 5, 13], [5, 12, 13], [8, 6, 10], [6, 8, 10]]), I = P2(r, 4), b = q * r.ch([1, -1]), c = d * z * r.ch([1, -1]) - p * I[0] - b * I[1];
  return { p: { pp: p, b, c, I, R }, q: `Đường thẳng $${dt2(p, b, c)}$ cắt đường tròn $${cau2D(I, R * R)}$ tại hai điểm $A$, $B$. Tính độ dài $AB$.`, a: 2 * h, s: S(`Tâm $I${td(I)}$, $R=${R}$. $d(I,\\Delta)=\\frac{${d * z}}{${z}}=${d}$.`, `$AB=2\\sqrt{R^2-d^2}=2\\sqrt{${R}^2-${d}^2}=${2 * h}$.`) };
});
// ---- Bài 22. Ba đường conic
const ELI = [[5, 4, 3], [5, 3, 4], [10, 8, 6], [10, 6, 8], [13, 12, 5], [13, 5, 12], [15, 12, 9], [15, 9, 12], [17, 15, 8], [17, 8, 15]], el = (a, b, s = '+') => `\\frac{x^2}{${a * a}}${s}\\frac{y^2}{${b * b}}=1`;
cau(22, 'k22a', 'mc', 1, 'Tìm tiêu điểm của elip, hypebol', r => {
  const t = half(r), [z, x, y] = r.ch(ELI), a = t ? z : x, b = t ? x : y, c = t ? y : z, F = k => `$F_1(-${k};0)$, $F_2(${k};0)$`, sai = t ? z * z + x * x : Math.abs(x * x - y * y);
  return { p: { t, a, b }, q: `Các tiêu điểm của ${t ? 'elip' : 'hypebol'} $${el(a, b, t ? '+' : '-')}$ là`, o: [F(c), F(a), F(b), F(canT(sai)), F(c * c), `$F_1(0;-${c})$, $F_2(0;${c})$`], s: S(`$a^2=${a * a}$, $b^2=${b * b}$.`, t ? `Elip: $c=\\sqrt{a^2-b^2}=\\sqrt{${c * c}}=${c}$.` : `Hypebol: $c=\\sqrt{a^2+b^2}=\\sqrt{${c * c}}=${c}$.`, `Tiêu điểm: ${F(c)}.`) };
});
cau(22, 'k22b', 'mc', 1, 'Tiêu điểm, đường chuẩn của parabol', r => {
  const p = r.i(1, 12), t = half(r), h = fr(p, 2); return { p: { pp: p, t }, q: `Cho parabol $y^2=${2 * p}x$. ${t ? 'Tiêu điểm của parabol là' : 'Đường chuẩn của parabol có phương trình là'}`, o: t ? [`F\\left(${h};0\\right)`, `F(${p};0)`, `F\\left(0;${h}\\right)`, `F\\left(-${h};0\\right)`, `F(${2 * p};0)`].map(x => `$${x}$`) : [`x=-${h}`, `x=${h}`, `y=-${h}`, `x=-${p}`, `x=-${2 * p}`].map(x => `$${x}$`), s: S(`$y^2=2px$ với $2p=${2 * p}$ nên $p=${p}$.`, t ? `Tiêu điểm $F\\left(\\frac p2;0\\right)=\\left(${h};0\\right)$.` : `Đường chuẩn $x=-\\frac p2=-${h}$.`) };
});
cau(22, 'k22c', 'sa', 2, 'Tiêu cự, tổng và hiệu khoảng cách đến hai tiêu điểm', r => {
  const t = r.i(0, 3), [z, x, y] = r.ch(ELI), el_ = t < 2, a = el_ ? z : x, b = el_ ? x : y, c = el_ ? y : z, v = t % 2 ? 2 * c : 2 * a;
  return { p: { t, a, b }, q: `Cho ${el_ ? 'elip' : 'hypebol'} $${el(a, b, el_ ? '+' : '-')}$. ${t % 2 ? 'Tính tiêu cự.' : el_ ? 'Điểm $M$ thuộc elip, tính tổng khoảng cách từ $M$ đến hai tiêu điểm.' : 'Điểm $M$ thuộc hypebol, tính $|MF_1-MF_2|$.'}`, a: v, s: t % 2 ? S(`$c=\\sqrt{a^2${el_ ? '-' : '+'}b^2}=\\sqrt{${a * a}${el_ ? '-' : '+'}${b * b}}=${c}$.`, `Tiêu cự $2c=${2 * c}$.`) : S(`$a^2=${a * a}$ nên $a=${a}$.`, el_ ? `$MF_1+MF_2=2a=${2 * a}$.` : `$|MF_1-MF_2|=2a=${2 * a}$.`) };
});
cau(22, 'k22d', 'tf', 2, 'Xét một elip', r => {
  const [a, b, c] = r.ch(ELI), [A, B, C, D] = B4(r), k = r.i(2, 5), y = half(r); return { p: { a, b, A, B, C, D, k }, q: `Cho elip $(E)$: $${el(a, b)}$ có hai tiêu điểm $F_1$, $F_2$ và điểm $M$ thuộc $(E)$ với $MF_1=${a - 1 + (k % 3)}$.`, y: [yDS(A, `Tiêu cự của $(E)$ bằng $${2 * c}$.`, `Tiêu cự của $(E)$ bằng $${c}$.`, `$c=\\sqrt{${a * a}-${b * b}}=${c}$, tiêu cự là $2c=${2 * c}$.`), yDS(B, `$MF_2=${a + 1 - (k % 3)}$.`, `$MF_2=${a + 2 - (k % 3) + k}$.`, `$MF_1+MF_2=2a=${2 * a}$.`), yDS(C, `Điểm $B(0;${b})$ thuộc $(E)$.`, `Điểm $B(0;${a})$ thuộc $(E)$.`, `Cho $x=0$ thì $y^2=${b * b}$, $y=\\pm${b}$.`), yDS(D, `$(E)$ cắt trục $Ox$ tại $(-${a};0)$ và $(${a};0)$.`, `$(E)$ cắt trục $Ox$ tại $(-${c};0)$ và $(${c};0)$.`, `Cho $y=0$ thì $x^2=${a * a}$, $x=\\pm${a}$.`)] };
});
cau(22, 'k22e', 'mc', 2, 'Viết phương trình chính tắc của elip', r => {
  const [a, b, c] = r.ch(ELI), t = r.i(0, 2), g = (A, B) => `$\\frac{x^2}{${A}}+\\frac{y^2}{${B}}=1$`; return { p: { a, b, c, t }, q: [`Elip có $F_2(${c};0)$ là một tiêu điểm và đi qua $A(${a};0)$ có phương trình chính tắc là`, `Elip có tiêu cự bằng $${2 * c}$ và tổng khoảng cách từ mỗi điểm đến hai tiêu điểm bằng $${2 * a}$ có phương trình chính tắc là`, `Elip đi qua hai điểm $A(${a};0)$ và $B(0;${b})$ có phương trình chính tắc là`][t], o: [g(a * a, b * b), g(b * b, a * a), g(a * a, c * c), g(4 * a * a, 4 * b * b), g(a, b), g(a * a, a * a + c * c)], s: [S(`$c=${c}$, $a=${a}$.`, `$b^2=a^2-c^2=${a * a}-${c * c}=${b * b}$.`), S(`$2c=${2 * c}$ nên $c=${c}$; $2a=${2 * a}$ nên $a=${a}$.`, `$b^2=a^2-c^2=${b * b}$.`), S(`Cho $y=0$: $a=${a}$. Cho $x=0$: $b=${b}$.`)][t].concat(`Phương trình: ${g(a * a, b * b)}.`) };
});
cau(22, 'k22f', 'sa', 3, 'Conic trong thực tế', r => {
  const t = half(r); if (t) { const a = r.i(3, 15), b = r.i(2, 9), x = r.i(1, a - 1), v = b * Math.sqrt(1 - x * x / a / a); return { p: { t, a, b, x }, q: `Một mái vòm có mặt cắt là nửa elip, chân vòm rộng $${2 * a}$ m, chỗ cao nhất $${b}$ m. Tại điểm cách tâm chân vòm $${x}$ m, vòm cao bao nhiêu mét (làm tròn đến hàng phần trăm)?`, a: tron(v, 2), s: S(`Chọn gốc tại tâm chân vòm: $\\frac{x^2}{${a * a}}+\\frac{y^2}{${b * b}}=1$.`, `$x=${x}$: $y=${b}\\sqrt{1-\\frac{${x * x}}{${a * a}}}\\approx${so(tron(v, 2))}$.`) }; }
  const d = r.i(2, 20) * 10, h = r.i(5, 40), v = (d / 2) ** 2 / (4 * h); return { p: { t, d, h }, q: `Chảo ăng-ten có mặt cắt là parabol, đường kính miệng $${d}$ cm, chiều sâu $${h}$ cm. Bộ thu đặt ở tiêu điểm cách đỉnh bao nhiêu xentimét (làm tròn đến hàng phần mười)?`, a: tron(v, 1), s: S(`Gốc ở đỉnh, trục $Ox$ là trục đối xứng: $y^2=2px$ đi qua $(${h};${d / 2})$.`, `$2p=\\frac{${d / 2}^2}{${h}}$, khoảng cách từ đỉnh đến tiêu điểm là $\\frac p2=\\frac{${(d / 2) ** 2}}{4\\cdot${h}}\\approx${so(tron(v, 1))}$.`) };
});
}
