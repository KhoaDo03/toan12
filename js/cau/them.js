// Dạng bài bổ sung cho cả 19 bài
{
const V = x => T`\overrightarrow{${x}}`, b = r => r.f() < .5, D3 = (r, m = 4) => [r.i(-m, m), r.i(-m, m), r.i(-m, m)], N3 = (r, m = 3) => { let v; do v = D3(r, m); while (v.filter(x => x).length < 2 || ucln(ucln(v[0], v[1]), v[2]) !== 1); return v; };
const cg = (a, c) => a.map((x, i) => x + c[i]), tr = (a, c) => a.map((x, i) => x - c[i]), nh = (k, a) => a.map(x => k * x || 0), F = (c, x) => c.reduce((s, h) => s * x + h, 0), I = (a, c) => `\\int_{${a}}^{${c}}`;
const DV = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11]], dv = r => { const [x, y, z, k] = r.ch(DV); return [r.tron([x, y, z]).map(t => t * r.ch([1, -1])), k]; };
const O = 'Trong không gian $Oxyz$, ', mp = (n, d) => `$${mpT(...n, d)}=0$`, dt = (M, u) => `$${ts(M, u)}$`, D$ = a => a.map(x => `$${x}$`), b3 = (p, q, d) => [1, -3 * p, 3 * (p * p - q * q), d], pt = x => so(tron(x, 6));
const ptuc = (a, b, c) => `\\frac{${poly([a, b])}}{${poly([1, c])}}`;

cau(1, 't1a', 'mc', 2, 'Tính đơn điệu của hàm phân thức', r => {
  const len = b(r), L = []; let n = 0; while (L.length < 4 && n++ < 90) { const a = r.nz(-4, 4), d = r.nz(-5, 5), c = r.nz(-4, 4), D = a * c - d; if (!D || (D > 0) !== (L.length ? !len : len)) continue; const s = `$y=${ptuc(a, d, c)}$`; if (!L.includes(s)) L.push(s); } if (L.length < 4) return null;
  return { p: { len }, q: `Hàm số nào ${len ? 'đồng biến' : 'nghịch biến'} trên từng khoảng xác định của nó?`, o: L, s: [`Với $y=\\frac{ax+b}{x+c}$, dấu của $y'$ là dấu của $ac-b$.`, `Cần $ac-b${len ? '>' : '<'}0$. Chỉ có ${L[0]} thỏa mãn.`] };
});
cau(1, 't1b', 'sa', 2, 'Tìm hệ số khi biết hai điểm cực trị', r => {
  const p = r.i(-2, 3), q = r.i(1, 3), m = -3 * p, n = 3 * (p * p - q * q);
  return { p: { x: [p - q, p + q] }, q: `Hàm số $y=x^3+ax^2+bx+1$ đạt cực trị tại $x=${p - q}$ và $x=${p + q}$. Tính $a+b$.`, a: m + n, s: [`$y'=3x^2+2ax+b$ có hai nghiệm $${p - q}$ và $${p + q}$.`, `Tổng hai nghiệm: $-\\frac{2a}{3}=${2 * p}\\Rightarrow a=${m}$. Tích: $\\frac b3=${p * p - q * q}\\Rightarrow b=${n}$.`, `$a+b=${m + n}$.`] };
});
cau(1, 't1c', 'mc', 1, 'Đọc cực trị từ bảng biến thiên', r => {
  const a = r.i(-4, 0), c = a + r.i(2, 5), M = r.i(1, 7), m = M - r.i(3, 8), cd = b(r); if (new Set([a, c, M, m]).size < 4) return null;
  return { p: { M, m, cd }, q: `Hàm số $y=f(x)$ có bảng biến thiên như hình. Giá trị cực ${cd ? 'đại' : 'tiểu'} của hàm số bằng` + veBBT({ x: ['-∞', a, c, '+∞'], s: '+-+', y: ['-∞', M, m, '+∞'] }), o: D$(cd ? [M, m, a, c] : [m, M, a, c]), s: [`Hỏi **giá trị** cực ${cd ? 'đại' : 'tiểu'} nên đọc ở dòng $y$: $${cd ? M : m}$.`, `Còn $x=${cd ? a : c}$ là **điểm** cực ${cd ? 'đại' : 'tiểu'}.`] };
});
cau(2, 't2a', 'sa', 3, 'Tìm m để giá trị lớn nhất cho trước', r => {
  const c = r.i(2, 3), K = r.i(3, 30), M = c ** 3 - 3 * c;
  return { p: { c, K }, q: `Tìm $m$ để giá trị lớn nhất của hàm số $y=x^3-3x+m$ trên đoạn $[0;${c}]$ bằng $${K}$.`, a: K - M, s: [`Xét trên $[0;${c}]$: $y(0)=m$, $y(1)=m-2$, $y(${c})=m+${M}$.`, `Lớn nhất là $m+${M}=${K}\\Rightarrow m=${K - M}$.`] };
});
cau(2, 't2b', 'sa', 2, 'GTLN của hàm số chứa căn', r => {
  const a = r.i(1, 8), c = r.i(-4, 6);
  return { p: { a, c }, q: `Tìm giá trị lớn nhất của hàm số $y=\\sqrt{${2 * a}x-x^2}${c ? pm(c) : ''}$.`, a: a + c, s: [`Tập xác định $[0;${2 * a}]$.`, `$y'=\\frac{${a}-x}{\\sqrt{${2 * a}x-x^2}}=0\\Leftrightarrow x=${a}$.`, `$y(0)=y(${2 * a})=${c}$, $y(${a})=${a}${c ? pm(c) : ''}=${a + c}$. Lớn nhất là $${a + c}$.`] };
});
cau(2, 't2c', 'mc', 1, 'Đọc GTLN, GTNN từ đồ thị', r => {
  const y0 = r.i(-1, 1), P = [[-2, y0 + r.i(0, 1)], [-1, y0 + r.i(2, 3)], [1, y0 - r.i(1, 2)], [2, y0 + r.i(0, 1)]], L = b(r), Y = P.map(x => x[1]), v = (L ? Math.max : Math.min)(...Y);
  const f = x => { for (let i = 0; i < 3; i++) if (x >= P[i][0] && x <= P[i + 1][0]) { const t = (x - P[i][0]) / (P[i + 1][0] - P[i][0]), k = (1 - Math.cos(Math.PI * (i === 0 ? .5 + t / 2 : i === 2 ? t / 2 : t))) / (i === 1 ? 2 : 1) - (i === 0 ? 1 : 0); return P[i][1] + (P[i + 1][1] - P[i][1]) * k; } return NaN; };
  return { p: { Y, L }, q: `Hàm số $y=f(x)$ liên tục trên $[-2;2]$ và có đồ thị như hình. Giá trị ${L ? 'lớn' : 'nhỏ'} nhất của hàm số trên đoạn này bằng` + veDT({ x: [-3, 3], y: [-4, 5], f: [{ f }], pt: P.map(([x, y]) => [x, y, soV(y), x < 0 ? -18 : 8, y >= P[1][1] ? -8 : y === Math.min(...Y) ? 18 : -8, 1]), nhan: 'Đồ thị trên đoạn từ −2 đến 2' }), o: D$([v, L ? Math.min(...Y) : Math.max(...Y), L ? -1 : 1, L ? 2 : -2, v + 1, v - 1]), s: [`Tìm điểm ${L ? 'cao' : 'thấp'} nhất của đồ thị trên đoạn rồi đọc **tung độ**: $${v}$.`] };
});
cau(3, 't3a', 'mc', 2, 'Nhận dạng tiệm cận từ đồ thị', r => {
  const p = r.nz(-2, 2), a = r.nz(-2, 3), s = r.ch([1, -1]), o = (x, y) => `$x=${x}$ và $y=${y}$`; if (Math.abs(p) === Math.abs(a)) return null;
  return { p: { p, a }, q: 'Đồ thị trong hình có tiệm cận đứng và tiệm cận ngang lần lượt là' + veDT({ x: [-5, 5], y: [-4, 5], f: [{ f: x => a + s * 1.5 / (x - p) }], tc: [{ x: p }, { y: a }], pt: [[p, 0, String(p), 6, 16], [0, a, String(a), 6, -6]], nhan: 'Đồ thị hàm phân thức với hai tiệm cận' }), o: [o(p, a), o(a, p), o(-p, a), o(p, -a)], s: [`Đường nét đứt thẳng đứng cắt $Ox$ tại $${p}$, đường nét đứt nằm ngang cắt $Oy$ tại $${a}$.`] };
});
cau(3, 't3b', 'sa', 2, 'Tìm tham số từ tiệm cận', r => {
  const x = r.nz(-4, 4), y = r.nz(-5, 5), a = y, c = -x; if (a * c === 1) return null;
  return { p: { x, y }, q: `Đồ thị hàm số $y=\\frac{ax+1}{x+b}$ có tiệm cận đứng $x=${x}$ và tiệm cận ngang $y=${y}$. Tính $a+b$.`, a: a + c, s: [`Tiệm cận đứng $x=-b=${x}\\Rightarrow b=${c}$.`, `Tiệm cận ngang $y=a=${y}$.`, `$a+b=${a + c}$.`] };
});
cau(4, 't4a', 'mc', 2, 'Nhận dạng đồ thị hàm phân thức', r => {
  const c = r.nz(-2, 2), a = r.nz(-2, 2), k = r.nz(-3, 3), B = a * c + k, f = x => (a * x + B) / (x + c); if (a * c - B === 0 || !B) return null; const o = (a, B, c) => a * c === B ? null : `$y=${ptuc(a, B, c)}$`, y0 = B / c;
  const O_ = [o(a, B, c), o(a, 2 * a * c - B, c), o(a, -2 * a * c + B, -c), o(-a, B - 2 * a * c, c), o(a, B + (k > 0 ? 3 : -3), c)].filter(x => x);
  return { p: { a, B, c }, q: 'Đường cong trong hình là đồ thị của hàm số nào?' + veDT({ x: [-5, 5], y: [-5, 5], f: [{ f }], tc: [{ x: -c }, { y: a }], pt: Math.abs(y0) < 5 ? [[0, y0, soV(tron(y0, 1)), 7, y0 < 0 ? 16 : -7]] : [], nhan: 'Đồ thị hàm phân thức' }), o: O_, s: [`Tiệm cận đứng $x=${-c}$ nên mẫu là $${poly([1, c])}$. Tiệm cận ngang $y=${a}$ nên hệ số của $x$ trên tử là $${a}$.`, `Đồ thị ${k < 0 ? 'đi lên' : 'đi xuống'} trên từng khoảng và cắt $Oy$ tại $y=${fr(B, c)}$, khớp với ${O_[0]}.`] };
});
cau(4, 't4b', 'sa', 2, 'Số giao điểm với trục hoành', r => {
  const [a, c, d] = [r.i(-4, 4), r.i(-4, 4), r.i(-4, 4)], n = new Set([a, c, d]).size;
  return { p: { r: [a, c, d] }, q: `Đồ thị hàm số $y=${poly([1, -(a + c + d), a * c + c * d + a * d, -a * c * d])}$ cắt trục hoành tại bao nhiêu điểm phân biệt?`, a: n, s: [`Nhẩm nghiệm: đa thức bằng $${a === c && c === d ? `${ngoac('x', a)}^3` : [a, c, d].map(x => ngoac('x', x)).join('\\cdot ')}$.`, `Các nghiệm phân biệt: ${[...new Set([a, c, d])].map(x => `$${x}$`).join(', ')}. Vậy có ${n} giao điểm.`] };
});
cau(5, 't5a', 'sa', 3, 'Chọn giá để doanh thu lớn nhất', r => {
  const n = 10 * r.i(3, 8), st = r.ch([10, 20, 50]), k = r.i(2, 8) * 2, p = st * (n - k); if (n <= k) return null;
  return { p: { n, st, p }, q: `Một nhà trọ có $${n}$ phòng. Với giá $${p}$ nghìn đồng/đêm thì kín phòng. Mỗi lần tăng giá $${st}$ nghìn đồng thì có thêm một phòng trống. Doanh thu lớn nhất mỗi đêm là bao nhiêu nghìn đồng?`, a: (p + st * k / 2) * (n - k / 2), s: [`Tăng giá $x$ lần: $R(x)=(${p}+${st}x)(${n}-x)$.`, `$R'(x)=${st * n - p}-${2 * st}x=0\\Leftrightarrow x=${k / 2}$.`, `$R(${k / 2})=${p + st * k / 2}\\cdot${n - k / 2}=${(p + st * k / 2) * (n - k / 2)}$ (nghìn đồng).`] };
});
cau(5, 't5b', 'mc', 1, 'Gia tốc tức thời', r => {
  const a = r.i(1, 3), c = r.nz(-6, 9), t = r.i(1, 5), v = 6 * a * t + 2 * c, o = [v, 3 * a * t * t + 2 * c * t, 6 * a * t, 3 * a * t + 2 * c, v + 2];
  return { p: { a, c, t }, q: `Vật chuyển động theo quy luật $s(t)=${poly([a, c, 0, 0], 't')}$ (mét, $t$ tính bằng giây). Gia tốc của vật tại $t=${t}$ giây là`, o: o.map(x => `$${x}\\text{ m/s}^2$`), s: [`$v(t)=s'(t)=${poly([3 * a, 2 * c, 0], 't')}$, $a(t)=v'(t)=${poly([6 * a, 2 * c], 't')}$.`, `$a(${t})=${v}$.`] };
});
cau(6, 't6a', 'sa', 3, 'Độ dài tổng vectơ trong tứ diện đều', r => {
  const a = r.i(2, 9), k = b(r), v = tron(a * Math.sqrt(k ? 3 : 6), 1);
  return { p: { a, k }, q: `Cho tứ diện đều $ABCD$ cạnh $${a}$. Tính độ dài của vectơ $${V('AB')}+${V('AC')}${k ? '' : '+' + V('AD')}$ (làm tròn đến hàng phần mười).`, a: v, s: [`Bình phương lên: mỗi $${V('AB')}^2=${a * a}$, mỗi tích vô hướng của hai vectơ khác nhau bằng $${a}^2\\cos60^\\circ=${so(a * a / 2)}$.`, k ? `$|\\vec v|^2=2\\cdot${a * a}+2\\cdot${so(a * a / 2)}=${3 * a * a}$.` : `$|\\vec v|^2=3\\cdot${a * a}+2\\cdot3\\cdot${so(a * a / 2)}=${6 * a * a}$.`, `$|\\vec v|\\approx${so(v)}$.`] };
});
cau(6, 't6b', 'mc', 2, 'Góc giữa hai vectơ trong hình lập phương', r => {
  const D = { A: [0, 0], B: [1, 0], C: [1, 1], D: [0, 1] }, q = s => [...D[s[0]], s[1] ? 1 : 0], L = [['A', 'B', "A'", "C'"], ['A', 'C', "B'", "D'"], ['A', "B'", 'A', "D'"], ['A', 'B', "C'", "D'"], ['A', 'B', 'D', 'C'], ['A', "B'", 'D', 'C'], ['B', "C'", 'A', 'C'], ['B', 'A', "A'", "C'"], ['A', "B'", 'C', "D'"]], [m, n, u, v] = r.ch(L), x = tr(q(n), q(m)), y = tr(q(v), q(u)), g = Math.round(Math.acos(vh(x, y) / Math.sqrt(vh(x, x) * vh(y, y))) * 180 / Math.PI);
  return { p: { m, n, u, v }, q: `Cho hình lập phương $ABCD.A'B'C'D'$. Góc giữa hai vectơ $${V(m + n)}$ và $${V(u + v)}$ bằng`, o: [g, ...[45, 60, 90, 135, 120, 0, 180].filter(z => z !== g)].map(z => `$${z}^\\circ$`), s: [`Lấy cạnh bằng $1$, gắn trục vào $AB$, $AD$, $AA'$: $${V(m + n)}=${vt(x)}$, $${V(u + v)}=${vt(y)}$.`, `$\\cos=\\frac{${vh(x, y)}}{\\sqrt{${vh(x, x)}}\\cdot\\sqrt{${vh(y, y)}}}$ nên góc bằng $${g}^\\circ$.`] };
});
cau(7, 't7a', 'mc', 2, 'Điểm đối xứng', r => {
  const M = [r.nz(-6, 6), r.nz(-6, 6), r.nz(-6, 6)], [t, g] = r.ch([['mặt phẳng $(Oxy)$', [1, 1, -1]], ['mặt phẳng $(Oyz)$', [-1, 1, 1]], ['mặt phẳng $(Oxz)$', [1, -1, 1]], ['trục $Ox$', [1, -1, -1]], ['trục $Oy$', [-1, 1, -1]], ['trục $Oz$', [-1, -1, 1]], ['gốc tọa độ $O$', [-1, -1, -1]]]), f = g => `$${vt(M.map((x, i) => x * g[i]))}$`;
  return { p: { M, g }, q: O + `điểm đối xứng với $M${vt(M)}$ qua ${t} là`, o: [f(g), f(g.map(x => -x)), f([1, 1, 0]), f([-1, 1, 1]), f([1, -1, -1]), f([-1, -1, -1])], s: ['Tọa độ nào có tên trong trục hoặc mặt phẳng thì giữ nguyên, tọa độ còn lại đổi dấu. Qua gốc thì đổi dấu cả ba.', `Kết quả: ${f(g)}.`] };
});
cau(7, 't7b', 'sa', 2, 'Gắn tọa độ vào căn phòng', r => {
  const a = r.i(4, 9), c = r.i(3, 8), h = r.i(3, 5);
  return { p: { a, c, h }, q: `Một căn phòng hình hộp chữ nhật dài $${a}$ m, rộng $${c}$ m, cao $${h}$ m. Chọn gốc $O$ tại một góc sàn, $Ox$ theo chiều dài, $Oy$ theo chiều rộng, $Oz$ thẳng đứng. Bóng đèn treo sát chính giữa trần nhà có tọa độ $(x;y;z)$. Tính $x+y+z$.`, a: a / 2 + c / 2 + h, s: [`Chính giữa trần: $x=\\frac{${a}}{2}$, $y=\\frac{${c}}{2}$, $z=${h}$.`, `Tổng bằng $${so(a / 2 + c / 2 + h)}$.`] };
});
cau(8, 't8a', 'sa', 2, 'Góc giữa hai vectơ', r => {
  const u = D3(r, 3), v = D3(r, 3), m = Math.sqrt(vh(u, u) * vh(v, v)); if (!m) return null; const g = Math.acos(vh(u, v) / m) * 180 / Math.PI; if (!(g > 1 && g < 179) || Math.abs(g % 1 - .5) < .02) return null;
  return { p: { u, v }, q: O + `tính góc giữa hai vectơ $\\vec u=${vt(u)}$ và $\\vec v=${vt(v)}$ (đơn vị độ, làm tròn đến hàng đơn vị).`, a: Math.round(g), s: [`$\\cos(\\vec u,\\vec v)=\\frac{${vh(u, v)}}{\\sqrt{${vh(u, u)}}\\cdot\\sqrt{${vh(v, v)}}}$.`, `Bấm máy: khoảng $${Math.round(g)}^\\circ$. ${g > 90 ? 'Góc giữa hai vectơ có thể tù.' : ''}`] };
});
cau(8, 't8b', 'sa', 2, 'Tìm m, n để hai vectơ cùng phương', r => {
  const u = [r.nz(-3, 3), r.nz(-3, 3), r.nz(-3, 3)], k = r.ch([-3, -2, 2, 3]), v = nh(k, u);
  return { p: { u, k }, q: O + `cho $\\vec u=${vt(u)}$ và $\\vec v=(${v[0]};m;n)$ cùng phương. Tính $m+n$.`, a: v[1] + v[2], s: [`Từ tọa độ đầu: $\\vec v=${k}\\vec u$.`, `$m=${v[1]}$, $n=${v[2]}$, tổng $${v[1] + v[2]}$.`] };
});
cau(8, 't8c', 'sa', 3, 'Diện tích tam giác', r => {
  const A = D3(r, 3), u = D3(r, 4), v = D3(r, 4), n = ch(u, v), S = Math.sqrt(vh(n, n)) / 2; if (!S) return null;
  return { p: { A, B: cg(A, u), C: cg(A, v) }, q: O + `tính diện tích tam giác $ABC$ với $A${vt(A)}$, $B${vt(cg(A, u))}$, $C${vt(cg(A, v))}$ (làm tròn đến hàng phần mười).`, a: tron(S, 1), s: [`$${V('AB')}=${vt(u)}$, $${V('AC')}=${vt(v)}$.`, `$S=\\frac12\\sqrt{AB^2\\cdot AC^2-(${V('AB')}\\cdot${V('AC')})^2}=\\frac12\\sqrt{${vh(u, u)}\\cdot${vh(v, v)}-${am(vh(u, v))}^2}\\approx${so(tron(S, 1))}$.`] };
});
const mau = r => { const h = r.ch([2, 4, 5, 10]), a = r.i(0, 6) * h, n = r.ch([4, 5]), nhom = Array.from({ length: n }, (_, i) => [a + i * h, a + i * h + h]), t = nhom.map(() => r.i(2, 12)); return { h, nhom, t, N: t.reduce((x, y) => x + y) }; }, bg = m => bangGN('Giá trị', m.nhom, m.t, 'Tần số');
cau(9, 't9a', 'sa', 2, 'Tính trung vị của mẫu ghép nhóm', r => {
  const m = mau(r), k = m.N / 2; let c = 0, i = 0; while (c + m.t[i] < k) c += m.t[i++]; if (c + m.t[i] === k) return null; const v = tron(m.nhom[i][0] + (k - c) / m.t[i] * m.h, 1);
  return { p: { nhom: m.nhom, t: m.t }, q: 'Tính trung vị $Q_2$ của mẫu số liệu sau (làm tròn đến hàng phần mười).' + bg(m), a: v, s: [`$\\frac n2=${so(k)}$, thuộc nhóm $[${m.nhom[i][0]};${m.nhom[i][1]})$.`, `$Q_2=${m.nhom[i][0]}+\\frac{${so(k)}-${c}}{${m.t[i]}}\\cdot${m.h}\\approx${so(v)}$.`] };
});
cau(9, 't9b', 'mc', 2, 'Phát hiện giá trị bất thường', r => {
  const q1 = r.i(10, 30), d = 2 * r.i(2, 6), q3 = q1 + d, l = q1 - 1.5 * d, u = q3 + 1.5 * d, tren = b(r), v = tren ? u + r.i(1, 4) : l - r.i(1, 4), tr_ = r.tron([q1, q3, u - 1, l + 1, q1 + d / 2]);
  return { p: { q1, q3 }, q: `Một mẫu số liệu có $Q_1=${q1}$ và $Q_3=${q3}$. Giá trị nào sau đây được xem là bất thường?`, o: D$([v, ...tr_]), s: [`$\\Delta_Q=${d}$, $1{,}5\\Delta_Q=${1.5 * d}$.`, `Giá trị bất thường nằm ngoài đoạn $[${l};${u}]$. Chỉ có $${v}$ nằm ngoài.`] };
});
cau(10, 't10a', 'sa', 1, 'Tính số trung bình', r => {
  const m = mau(r), c = m.nhom.map(([a, d]) => (a + d) / 2), x = c.reduce((s, z, i) => s + z * m.t[i], 0) / m.N;
  return { p: { nhom: m.nhom, t: m.t }, q: 'Tính số trung bình của mẫu số liệu sau (làm tròn đến hàng phần mười).' + bg(m), a: tron(x, 1), s: [`Giá trị đại diện: ${c.map(z => `$${so(z)}$`).join('; ')}.`, `$\\overline x=\\frac{${c.map((z, i) => `${m.t[i]}\\cdot${so(z)}`).join('+')}}{${m.N}}\\approx${so(tron(x, 1))}$.`] };
});
cau(10, 't10b', 'mc', 2, 'Tính nhanh phương sai', r => {
  const x = r.i(4, 20), v = r.i(1, 25), t = x * x + v;
  return { p: { x, t }, q: `Một mẫu số liệu có số trung bình $\\overline x=${x}$ và trung bình của các bình phương bằng $${t}$. Phương sai của mẫu bằng`, o: D$([v, t - x, t, x * x, v + x, 2 * v + 1]), s: ['Phương sai = trung bình của bình phương − bình phương của trung bình.', `$s^2=${t}-${x}^2=${v}$.`] };
});
cau(11, 't11a', 'mc', 1, 'Nguyên hàm của hàm số mũ', r => {
  const a = r.i(2, 9), k = r.nz(-4, 4);
  return { p: { a, k }, q: `Họ tất cả các nguyên hàm của hàm số $f(x)=${a}^x${k > 0 ? '+' : '-'}${Math.abs(k)}$ là`, o: [`\\frac{${a}^x}{\\ln${a}}`, `${a}^x\\ln${a}`, `${a}^x`, `\\frac{${a}^{x+1}}{x+1}`].map(x => `$${x}${k > 0 ? '+' : '-'}${Math.abs(k) === 1 ? '' : Math.abs(k)}x+C$`), s: [`$\\int a^xdx=\\frac{a^x}{\\ln a}+C$ với $a=${a}$. Nhân $\\ln a$ là đạo hàm, chia $\\ln a$ mới là nguyên hàm.`] };
});
cau(11, 't11b', 'mc', 2, 'Nhân ra rồi mới lấy nguyên hàm', r => {
  const a = r.nz(-4, 4), c = r.nz(-4, 4), k = r.ch([1, 2]), f = [k, k * c + a, a * c], o = g => `$${poly(g)}+C$`; if (!f[1]) return null;
  return { p: { f }, q: `Họ tất cả các nguyên hàm của hàm số $f(x)=(${poly([k, a])})(${poly([1, c])})$ là`, o: [o([[k, 3], [f[1], 2], f[2], 0]), o([[k, 3], [-f[1], 2], f[2], 0]), o([k, f[1], f[2], 0]), o([2 * k, f[1], 0]), o([[k, 3], [f[1], 2], 0, 0])], s: [`Nhân ra: $f(x)=${poly(f)}$.`, `Lấy nguyên hàm từng số hạng: ${o([[k, 3], [f[1], 2], f[2], 0])}.`] };
});
cau(11, 't11c', 'sa', 2, 'Từ tốc độ tăng tìm số lượng', r => {
  const a = r.i(1, 6), c = r.i(5, 30), N = 100 * r.i(2, 9), t = r.i(3, 10);
  return { p: { a, c, N, t }, q: `Số lượng cá trong hồ tăng với tốc độ $N'(t)=${2 * a}t+${c}$ (con/tháng). Ban đầu có $${N}$ con. Sau $${t}$ tháng có bao nhiêu con?`, a: a * t * t + c * t + N, s: [`$N(t)=${poly([a, c, 0], 't')}+C$, $N(0)=${N}\\Rightarrow C=${N}$.`, `$N(${t})=${a * t * t + c * t + N}$.`] };
});
cau(12, 't12a', 'mc', 1, 'Tích phân của hàm số cơ bản', r => {
  const k = r.i(2, 6), L = [[`${I(0, 1)}${k}e^xdx`, `${k}e-${k}`, [`${k}e`, `${k}e+${k}`, `e-${k}`]], [`${I(0, '\\pi')}${k}\\sin x\\,dx`, `${2 * k}`, ['0', `-${2 * k}`, `${k}`]], [`${I(0, '\\frac{\\pi}{2}')}${k}\\cos x\\,dx`, `${k}`, ['0', `-${k}`, `${2 * k}`]], [`${I(1, k)}\\frac{1}{x}dx`, `\\ln{${k}}`, [`\\frac{1}{${k}}`, `-\\ln{${k}}`, `${k}-1`]], [`${I(0, '\\frac{\\pi}{4}')}\\frac{${k}}{\\cos^2x}dx`, `${k}`, ['0', `-${k}`, `\\frac{${k}}{2}`]]], i = r.i(0, 4), [q, d, w] = L[i];
  return { p: { i, k }, q: `Giá trị của $${q}$ bằng`, o: D$([d, ...w]), s: [['Nguyên hàm của $e^x$ là $e^x$; nhớ $e^0=1$.', 'Nguyên hàm của $\\sin x$ là $-\\cos x$; $-\\cos\\pi+\\cos0=2$.', 'Nguyên hàm của $\\cos x$ là $\\sin x$; $\\sin\\frac\\pi2-\\sin0=1$.', 'Nguyên hàm của $\\frac1x$ là $\\ln|x|$; $\\ln1=0$.', 'Nguyên hàm của $\\frac{1}{\\cos^2x}$ là $\\tan x$; $\\tan\\frac\\pi4=1$.'][i], `Kết quả: $${d}$.`] };
});
cau(12, 't12b', 'mc', 1, 'Nối các đoạn tích phân', r => {
  const a = r.i(-2, 1), m = a + r.i(1, 3), c = m + r.i(1, 4), u = r.nz(-5, 8), w = r.nz(-5, 12), d = w - u;
  return { p: { u, w }, q: `Cho $${I(a, m)}f(x)dx=${u}$ và $${I(a, c)}f(x)dx=${w}$. Khi đó $${I(m, c)}f(x)dx$ bằng`, o: D$([d, u + w, u - w, u * w, d + 1, d - 2]), s: [`$${I(m, c)}=${I(a, c)}-${I(a, m)}=${w}-${am(u)}=${d}$.`] };
});
cau(12, 't12c', 'sa', 3, 'Quãng đường phanh xe', r => {
  const a = 2 * r.i(1, 5), t = r.i(2, 5), v = a * t;
  return { p: { v, a }, q: `Ô tô đang chạy $${v}$ m/s thì phanh, từ đó vận tốc là $v(t)=${v}-${a}t$ (m/s). Từ lúc phanh đến khi dừng hẳn, xe đi thêm bao nhiêu mét?`, a: v * t / 2, s: [`Xe dừng khi $v(t)=0\\Leftrightarrow t=${t}$ giây.`, `$s=${I(0, t)}(${v}-${a}t)dt=${v * t}-${a * t * t / 2}=${v * t / 2}$ (m).`] };
});
cau(12, 't12d', 'sa', 2, 'Tìm cận của tích phân', r => {
  const c = r.i(0, 6), m = r.i(1, 7);
  return { p: { c, K: m * m + c * m }, q: `Tìm số dương $m$ biết $${I(0, 'm')}(2x${c ? pm(c) : ''})dx=${m * m + c * m}$.`, a: m, s: [`$m^2${c ? `+${c === 1 ? '' : c}m` : ''}=${m * m + c * m}$.`, `Giải phương trình, lấy nghiệm dương: $m=${m}$.`] };
});
cau(13, 't13a', 'mc', 1, 'Lập công thức diện tích từ hình vẽ', r => {
  const u = r.i(-2, 0), v = u + r.i(2, 3), tP = b(r), g = [1, r.i(-1, 1)], f = [tP ? -1 : 1, tP ? u + v + g[0] : -(u + v) + g[0], (tP ? -1 : 1) * u * v + g[1]], fx = x => F(f, x), gx = x => F(g, x), Ys = [u, v, (u + v) / 2].flatMap(x => [fx(x), gx(x)]), o = (A, B) => `$${I(u, v)}\\left[${A}-${B}\\right]dx$`;
  return { p: { f, g, u, v }, q: `Cho hai đồ thị $y=f(x)$ (parabol) và $y=g(x)$ (đường thẳng) cắt nhau tại $x=${u}$ và $x=${v}$. Diện tích phần tô màu bằng` + veDT({ x: [u - 1.5, v + 1.5], y: [Math.min(...Ys) - 1.5, Math.max(...Ys) + 1.5], f: [{ f: fx }, { f: gx }], to: [{ a: u, b: v, f: fx, g: gx }], nhan: 'Hình phẳng giữa parabol và đường thẳng' }), o: [tP ? o('f(x)', 'g(x)') : o('g(x)', 'f(x)'), tP ? o('g(x)', 'f(x)') : o('f(x)', 'g(x)'), `$${I(u, v)}\\left[f(x)+g(x)\\right]dx$`, `$\\pi${I(u, v)}\\left[f(x)-g(x)\\right]^2dx$`], s: [`Trên khoảng $(${u};${v})$, ${tP ? 'parabol nằm trên đường thẳng' : 'đường thẳng nằm trên parabol'}. Lấy đường trên trừ đường dưới.`] };
});
cau(13, 't13b', 'sa', 2, 'Thể tích theo diện tích thiết diện', r => {
  const a = r.i(1, 4), k = r.ch([1, 2, 3]), c = 3 * r.i(1, 2);
  return { p: { a, k, c }, q: `Một vật thể nằm giữa hai mặt phẳng $x=0$ và $x=${c}$. Cắt vật thể bởi mặt phẳng vuông góc với $Ox$ tại $x$ được hình vuông cạnh $${poly([k, a])}$. Tính thể tích vật thể.`, a: tron(k * k * c ** 3 / 3 + k * a * c * c + a * a * c, 4), s: [`$S(x)=(${poly([k, a])})^2=${poly([k * k, 2 * k * a, a * a])}$.`, `$V=${I(0, c)}S(x)dx=${so(k * k * c ** 3 / 3 + k * a * c * c + a * a * c)}$.`] };
});
cau(13, 't13c', 'sa', 3, 'Diện tích khi đồ thị cắt trục Ox', r => {
  const m = r.i(1, 3), c = m + r.i(1, 2), k = r.ch([3, 6]), F1 = x => k * x ** 3 / 3 - k * m * m * x, S = -F1(m) + (F1(c) - F1(m));
  return { p: { k, m, c }, q: `Tính diện tích hình phẳng giới hạn bởi $y=${poly([k, 0, -k * m * m])}$, trục $Ox$, $x=0$ và $x=${c}$.`, a: S, s: [`$y=0$ tại $x=${m}\\in(0;${c})$ nên phải tách.`, `Phần dưới trục (từ $0$ đến $${m}$): $${-F1(m)}$. Phần trên trục (từ $${m}$ đến $${c}$): $${F1(c) - F1(m)}$.`, `Tổng: $${S}$.`] };
});
cau(14, 't14a', 'mc', 1, 'Mặt phẳng song song với mặt phẳng cho trước', r => {
  const M = D3(r), n = N3(r), d = -vh(n, M), e = d + r.nz(-5, 5);
  return { p: { M, n }, q: O + `mặt phẳng đi qua $M${vt(M)}$ và song song với $(Q):${mpT(...n, e)}=0$ có phương trình là`, o: [mp(n, d), mp(n, -d), mp(n, d + 1), mp(n, d - 2), mp(n, d + 3)].filter((x, i, A) => !i || x !== A[0]), s: [`Song song nên dùng chung pháp tuyến $${vt(n)}$: phương trình có dạng $${mpT(...n, 0)}+D=0$.`, `Thay $M$: $D=${d}$.`] };
});
cau(14, 't14b', 'mc', 2, 'Mặt phẳng trung trực của đoạn thẳng', r => {
  const N = D3(r, 3), h = N3(r, 2), A = tr(N, h), B = cg(N, h), d = -vh(h, N), dA = -vh(h, A);
  return { p: { A, B }, q: O + `mặt phẳng trung trực của đoạn thẳng $AB$ với $A${vt(A)}$, $B${vt(B)}$ có phương trình là`, o: [mp(h, d), mp(h, dA), mp(h, -vh(h, B)), mp(h, d + 1), mp(h, d - 2)], s: [`Đi qua trung điểm $${vt(N)}$, pháp tuyến $${V('AB')}=${vt(nh(2, h))}$, rút gọn thành $${vt(h)}$.`, `Phương trình: ${mp(h, d)}.`] };
});
cau(14, 't14c', 'sa', 2, 'Tìm m để hai mặt phẳng vuông góc', r => {
  const n = [r.nz(-3, 3), r.nz(-3, 3), r.nz(-3, 3)], m = r.i(-6, 6), a = r.nz(-4, 4), c = r.nz(-4, 4), d = r.nz(-5, 5), e = r.nz(-5, 5); if (n[0] * a + n[1] * m + n[2] * c) return null;
  return { p: { n, a, c }, q: O + `tìm $m$ để $(P):${mpT(...n, d)}=0$ vuông góc với $(Q):${a === 1 ? '' : a === -1 ? '-' : a}x+my${pm(c).replace(/^([+-])1$/, '$1')}z${pm(e)}=0$.`, a: m, s: ['Hai mặt phẳng vuông góc khi tích vô hướng hai pháp tuyến bằng $0$.', `$${am(n[0])}\\cdot${am(a)}+${am(n[1])}m+${am(n[2])}\\cdot${am(c)}=0\\Leftrightarrow m=${m}$.`] };
});
cau(14, 't14d', 'mc', 1, 'Điểm thuộc mặt phẳng', r => {
  const n = N3(r), P = D3(r), d = -vh(n, P), S = [0, 1, 2, 3, 4].map(() => D3(r)).filter(Q => vh(n, Q) + d);
  return { p: { n, d }, q: O + `điểm nào dưới đây thuộc mặt phẳng ${mp(n, d)}?`, o: [P, ...S].map(x => `$${vt(x)}$`), s: [`Thay tọa độ vào vế trái, được $0$ thì điểm thuộc mặt phẳng.`, `Chỉ $${vt(P)}$ thỏa mãn.`] };
});
cau(15, 't15a', 'mc', 1, 'Đường thẳng vuông góc với mặt phẳng', r => {
  const M = D3(r), n = N3(r), d = r.nz(-6, 6); if (M.every(x => !x)) return null;
  return { p: { M, n }, q: O + `đường thẳng đi qua $M${vt(M)}$ và vuông góc với mặt phẳng ${mp(n, d)} có phương trình là`, o: [dt(M, n), dt(n, M), dt(nh(-1, M), n), dt(M, [n[0], n[1], n[2] + 1]), dt(M, [n[0], n[1] - 1, n[2]])], s: [`Vuông góc với mặt phẳng nên chỉ phương là pháp tuyến $${vt(n)}$.`, `Đi qua $M$: ${dt(M, n)}`] };
});
cau(15, 't15b', 'mc', 3, 'Vị trí tương đối của hai đường thẳng', r => {
  const k = r.i(0, 2), M = D3(r, 3), u = N3(r, 2), T_ = ['Song song', 'Cắt nhau', 'Chéo nhau', 'Trùng nhau']; let v, N;
  if (!k) { v = nh(r.ch([1, -1, 2]), u); N = cg(M, D3(r, 3)); if (ch(tr(N, M), u).every(x => !x)) return null; } else { v = N3(r, 2); if (ch(u, v).every(x => !x)) return null; N = cg(cg(M, nh(r.i(-2, 2), u)), nh(r.i(-2, 2), v)); if (k === 2) { N = cg(N, D3(r, 2)); if (!vh(ch(u, v), tr(N, M))) return null; } }
  return { p: { M, u, N, v }, q: O + `vị trí tương đối của hai đường thẳng $d_1:${ts(M, u)}$ và $d_2:${ts(N, v, 's')}$ là`, o: [T_[k], ...T_.filter((_, i) => i !== k)], s: [k ? `Hai chỉ phương $${vt(u)}$ và $${vt(v)}$ không cùng phương nên không song song, không trùng.` : `Hai chỉ phương $${vt(u)}$ và $${vt(v)}$ cùng phương nên song song hoặc trùng nhau.`, ['Lấy một điểm của $d_1$ thay vào $d_2$ thấy không thỏa mãn, nên hai đường song song.', 'Giải $t$, $s$ từ hai dòng rồi thử dòng còn lại: thỏa mãn, nên cắt nhau.', 'Giải $t$, $s$ từ hai dòng rồi thử dòng còn lại: không thỏa mãn, nên chéo nhau.'][k]] };
});
cau(15, 't15c', 'sa', 3, 'Hình chiếu của điểm lên mặt phẳng', r => {
  const H = D3(r, 3), n = N3(r, 2), t = r.nz(-2, 2), A = cg(H, nh(t, n)), d = -vh(n, H);
  return { p: { A, n, d }, q: O + `gọi $H(a;b;c)$ là hình chiếu vuông góc của $A${vt(A)}$ lên mặt phẳng ${mp(n, d)}. Tính $a+b+c$.`, a: H[0] + H[1] + H[2], s: [`Đường thẳng qua $A$ vuông góc mặt phẳng: ${dt(A, n)}`, `Thay vào mặt phẳng được $t=${-t}$, $H${vt(H)}$.`] };
});
cau(15, 't15d', 'sa', 2, 'Tìm m để điểm thuộc đường thẳng', r => {
  const M = D3(r), u = N3(r); if (!u[0]) return null; const t = r.nz(-3, 3), P = cg(M, nh(t, u));
  return { p: { M, u, P }, q: O + `cho $d:${ts(M, u)}$. Điểm $A(${P[0]};${P[1]};m)$ thuộc $d$. Tìm $m$.`, a: P[2], s: [`Từ dòng $x$: $t=${t}$ (dòng $y$ cũng thỏa mãn).`, `Dòng $z$: $m=${P[2]}$.`] };
});
cau(16, 't16a', 'sa', 2, 'Tính số đo góc giữa hai đường thẳng', r => {
  const u = N3(r), v = N3(r), c = Math.abs(vh(u, v)) / Math.sqrt(vh(u, u) * vh(v, v)), g = Math.acos(Math.min(1, c)) * 180 / Math.PI; if (g < 1 || Math.abs(g % 1 - .5) < .02) return null;
  return { p: { u, v }, q: O + `tính góc giữa hai đường thẳng có vectơ chỉ phương $\\vec u_1=${vt(u)}$ và $\\vec u_2=${vt(v)}$ (đơn vị độ, làm tròn đến hàng đơn vị).`, a: Math.round(g), s: [`$\\cos\\varphi=\\frac{|${vh(u, v)}|}{\\sqrt{${vh(u, u)}}\\cdot\\sqrt{${vh(v, v)}}}\\approx${so(tron(c, 4))}$.`, `$\\varphi\\approx${Math.round(g)}^\\circ$.`] };
});
cau(16, 't16b', 'mc', 1, 'Chọn đúng công thức góc', r => {
  const k = r.i(0, 2), C = (f, a, c) => `$${f}\\varphi=\\frac{|${a}\\cdot${c}|}{|${a}||${c}|}$`, [t, f, a, c] = [['hai đường thẳng có chỉ phương $\\vec u,\\vec v$', '\\cos', '\\vec u', '\\vec v'], ['đường thẳng có chỉ phương $\\vec u$ và mặt phẳng có pháp tuyến $\\vec n$', '\\sin', '\\vec u', '\\vec n'], ['hai mặt phẳng có pháp tuyến $\\vec n,\\vec m$', '\\cos', '\\vec n', '\\vec m']][k], g = f === '\\cos' ? '\\sin' : '\\cos';
  return { p: { k }, q: `Góc $\\varphi$ giữa ${t} được tính theo công thức nào?`, o: [C(f, a, c), C(g, a, c), C('\\tan', a, c), `$${f}\\varphi=\\frac{|${a}|\\cdot|${c}|}{|${a}\\cdot${c}|}$`], s: ['Cùng loại (đường – đường, mặt – mặt) dùng cos; khác loại (đường – mặt) dùng sin.'] };
});
cau(17, 't17a', 'mc', 2, 'Mặt cầu có đường kính AB', r => {
  const J = D3(r, 3), h = D3(r, 3), q = vh(h, h), A = tr(J, h), B = cg(J, h); if (q < 2 || J.every(x => !x)) return null;
  return { p: { A, B }, q: O + `mặt cầu đường kính $AB$ với $A${vt(A)}$, $B${vt(B)}$ có phương trình là`, o: [cauPT(J, q), cauPT(J, 4 * q), cauPT(nh(-1, J), q), cauPT(A, q), cauPT(J, 2 * q)].map(x => `$${x}$`), s: [`Tâm là trung điểm $${vt(J)}$, $R^2=IA^2=${q}$ (không phải $AB^2=${4 * q}$).`] };
});
cau(17, 't17b', 'sa', 2, 'Tìm điều kiện để là phương trình mặt cầu', r => {
  const J = D3(r, 3), q = vh(J, J); if (q < 3) return null; const t = 'xyz'.split('').map((x, i) => J[i] ? (J[i] > 0 ? '-' : '+') + Math.abs(2 * J[i]) + x : '').join('');
  return { p: { J }, q: O + `có bao nhiêu số nguyên dương $m$ để $x^2+y^2+z^2${t}+m=0$ là phương trình mặt cầu?`, a: q - 1, s: [`Cần $a^2+b^2+c^2-m>0\\Leftrightarrow m<${q}$.`, `$m$ nguyên dương: từ $1$ đến $${q - 1}$, có ${q - 1} giá trị.`] };
});
cau(17, 't17c', 'sa', 3, 'Khoảng cách ngắn nhất đến mặt cầu', r => {
  const J = D3(r, 3), [n, k] = dv(r), m = r.i(1, 2), R = r.i(1, k * m - 1), A = cg(J, nh(m, n));
  return { p: { J, R, A }, q: O + `một trạm phát sóng đặt tại $I${vt(J)}$ phủ sóng trong bán kính $${R}$ km (đơn vị trục là km). Người ở $A${vt(A)}$ phải đi ít nhất bao nhiêu km để vào vùng phủ sóng?`, a: k * m - R, s: [`$IA=${k * m}$ km $>${R}$ nên $A$ ở ngoài vùng phủ sóng.`, `Quãng đường ngắn nhất: $IA-R=${k * m}-${R}=${k * m - R}$ km.`] };
});
cau(17, 't17d', 'mc', 1, 'Vị trí của điểm đối với mặt cầu', r => {
  const J = D3(r, 3), R = r.i(3, 5), pts = Array.from({ length: 14 }, () => D3(r, 5)), trong = b(r), ok = P => { const d = vh(tr(P, J), tr(P, J)); return trong ? d < R * R : d > R * R; }, d = pts.find(ok), s = pts.filter(P => !ok(P)); if (!d || s.length < 3) return null;
  return { p: { J, R, trong }, q: O + `cho mặt cầu $(S):${cauPT(J, R * R)}$. Điểm nào nằm bên **${trong ? 'trong' : 'ngoài'}** mặt cầu?`, o: [d, ...s].map(x => `$${vt(x)}$`), s: [`Tính $IM^2$ rồi so với $R^2=${R * R}$. Nằm ${trong ? 'trong' : 'ngoài'} khi $IM^2${trong ? '<' : '>'}${R * R}$.`, `Với $${vt(d)}$: $IM^2=${vh(tr(d, J), tr(d, J))}$.`] };
});
cau(18, 't18a', 'mc', 1, 'Xác suất của biến cố đối có điều kiện', r => {
  const k = r.i(1, 9), c = r.i(1, 9); if (k === 5) return null;
  return { p: { k }, q: `Cho $P(A|B)=${pt(k / 10)}$ và $P(B)=${pt(c / 10)}$. Khi đó $P(\\overline A|B)$ bằng`, o: D$([1 - k / 10, k / 10, 1 - c / 10, k * c / 100, (10 - k) * c / 100, 1 - k * c / 100].map(pt)), s: [`$P(\\overline A|B)=1-P(A|B)=${pt(1 - k / 10)}$. Điều kiện $B$ giữ nguyên.`] };
});
cau(18, 't18b', 'sa', 2, 'Hai xạ thủ độc lập', r => {
  const x = r.i(4, 9), y = r.i(4, 9), k = r.i(0, 2), v = [x * y, 100 - (10 - x) * (10 - y), x * (10 - y) + y * (10 - x)][k] / 100;
  return { p: { x, y, k }, q: `Hai xạ thủ bắn độc lập, mỗi người một viên, xác suất trúng lần lượt là $${pt(x / 10)}$ và $${pt(y / 10)}$. Tính xác suất ${['cả hai cùng bắn trúng', 'có ít nhất một người bắn trúng', 'có đúng một người bắn trúng'][k]}.`, a: v, s: [['Độc lập nên nhân hai xác suất.', 'Dùng biến cố đối: $1-P(\\text{cả hai trượt})$.', 'Cộng hai trường hợp: người một trúng – người hai trượt và ngược lại.'][k], `Kết quả: $${pt(v)}$.`] };
});
cau(18, 't18c', 'sa', 3, 'Tìm xác suất qua công thức nhân', r => {
  const n = r.i(20, 40), a = r.i(8, n - 6), c = r.i(8, n - 4), ac = r.i(Math.max(2, a + c - n + 1), Math.min(a, c) - 2); if (ac < 2) return null;
  return { p: { n, a, c, ac }, q: `Lớp có $${n}$ học sinh: $${a}$ em thích Toán, $${c}$ em thích Văn, $${ac}$ em thích cả hai. Chọn ngẫu nhiên một em thì thấy em đó thích Văn. Xác suất em đó **không** thích Toán là bao nhiêu (làm tròn đến hàng phần trăm)?`, a: tron((c - ac) / c, 2), s: [`Chỉ xét $${c}$ em thích Văn. Trong đó $${c}-${ac}=${c - ac}$ em không thích Toán.`, `$\\frac{${c - ac}}{${c}}\\approx${pt(tron((c - ac) / c, 2))}$.`] };
});
cau(19, 't19a', 'sa', 2, 'Suy ngược sản phẩm lỗi của máy nào', r => {
  const m = 10 * r.i(3, 7), x = r.i(1, 6), y = r.i(1, 6), v = m * x / (m * x + (100 - m) * y); if (x === y) return null;
  return { p: { m, x, y }, q: `Máy I làm $${m}\\%$ sản phẩm của xưởng, tỉ lệ lỗi $${x}\\%$. Máy II làm phần còn lại, tỉ lệ lỗi $${y}\\%$. Lấy ngẫu nhiên một sản phẩm thì thấy bị lỗi. Xác suất sản phẩm đó do máy I làm là bao nhiêu (làm tròn đến hàng phần trăm)?`, a: tron(v, 2), s: [`Lỗi chung: $${pt(m / 100)}\\cdot${pt(x / 100)}+${pt(1 - m / 100)}\\cdot${pt(y / 100)}=${pt((m * x + (100 - m) * y) / 1e4)}$.`, `Bayes: $\\frac{${pt(m * x / 1e4)}}{${pt((m * x + (100 - m) * y) / 1e4)}}\\approx${pt(tron(v, 2))}$.`] };
});
cau(19, 't19b', 'sa', 2, 'Xác suất toàn phần: thời tiết và đi học muộn', r => {
  const m = r.i(1, 6), x = r.i(3, 8), y = r.i(1, 2), v = (m * x + (10 - m) * y) / 100;
  return { p: { m, x, y }, q: `Xác suất trời mưa là $${pt(m / 10)}$. Nếu mưa, Nam đi học muộn với xác suất $${pt(x / 10)}$; nếu không mưa, xác suất đó là $${pt(y / 10)}$. Tính xác suất Nam đi học muộn.`, a: v, s: [`$${pt(m / 10)}\\cdot${pt(x / 10)}+${pt(1 - m / 10)}\\cdot${pt(y / 10)}=${pt(v)}$.`] };
});
cau(19, 't19c', 'mc', 2, 'Tìm xác suất thành phần', r => {
  const B = r.i(2, 8), x = r.i(1, 9), y = r.i(1, 9), v = B * x + (10 - B) * y; if (x === y) return null;
  return { p: { B, x, v }, q: `Cho $P(B)=${pt(B / 10)}$, $P(A|B)=${pt(x / 10)}$ và $P(A)=${pt(v / 100)}$. Khi đó $P(A|\\overline B)$ bằng`, o: D$([y / 10, (10 - B) * y / 100, Math.abs(v / 100 - x / 10), 1 - y / 10, 1 - x / 10, B * x / 100].map(pt)), s: [`$P(\\overline B)P(A|\\overline B)=P(A)-P(B)P(A|B)=${pt(v / 100)}-${pt(B * x / 100)}=${pt((10 - B) * y / 100)}$.`, `Chia cho $P(\\overline B)=${pt(1 - B / 10)}$: được $${pt(y / 10)}$.`] };
});
}
