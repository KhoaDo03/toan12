// Bản mở rộng của vài dạng ít biến thể. Chỉ dùng khi seed >= 1000000 để đề cũ, bài đã làm và mã cũ không đổi.
{
const moi = (id, g) => { timCau(id).moi = g; }, V = x => T`\overrightarrow{${x}}`, b = r => r.f() < .5, D$ = a => a.map(x => `$${x}$`), tr = (a, c) => a.map((x, i) => x - c[i]), I = (a, c) => `\\int_{${a}}^{${c}}`;
moi('t16b', r => {
  const k = r.i(0, 2), v3 = () => [r.i(-3, 3), r.i(-3, 3), r.i(-3, 3)], u = v3(), v = v3(), A = vh(u, u), B = vh(v, v), d = Math.abs(vh(u, v)), s = u.reduce((t, x, i) => t + Math.abs(x * v[i]), 0); if (A < 2 || B < 2 || !d || d * d >= A * B) return null;
  const C = (f, t, x, y) => `$${f}\\varphi=\\frac{${t}}{\\sqrt{${x}}\\cdot\\sqrt{${y}}}$`, f = k === 1 ? '\\sin' : '\\cos', g = k === 1 ? '\\cos' : '\\sin', t = [`hai đường thẳng có vectơ chỉ phương $\\vec u=${vt(u)}$ và $\\vec v=${vt(v)}$`, `đường thẳng có vectơ chỉ phương $\\vec u=${vt(u)}$ và mặt phẳng có vectơ pháp tuyến $\\vec n=${vt(v)}$`, `hai mặt phẳng có vectơ pháp tuyến $\\vec n=${vt(u)}$ và $\\vec m=${vt(v)}$`][k];
  return { p: { k, u, v }, q: `Gọi $\\varphi$ là góc giữa ${t}. Khẳng định nào đúng?`, o: [C(f, d, A, B), C(g, d, A, B), C(f, s === d ? d + 1 : s, A, B), C(f, d, A + 1, B + 1)], s: [`Tích vô hướng bằng $${vh(u, v)}$, bình phương độ dài hai vectơ là $${A}$ và $${B}$.`, 'Cùng loại (đường – đường, mặt – mặt) dùng cos; khác loại (đường – mặt) dùng sin.'] };
});
moi('w6b', r => {
  const [P, Q, R, S] = r.ch([['A', 'B', 'C', 'D'], ['M', 'N', 'P', 'Q'], ['D', 'E', 'F', 'K'], ['B', 'C', 'D', 'A'], ['S', 'A', 'B', 'C']]), X = r.ch(['O', 'H', 'T', 'L']), k = r.i(0, 2), n = k + 2, D = [P, Q, R, S].slice(0, n), G = k ? 'G' : 'I', goc = b(r), tong = (x, ds) => ds.map(d => V(x + d)).join('+');
  const dung = goc ? `${tong(G, D)}=\\vec0` : `${tong(X, D)}=${n}${V(X + G)}`, sai = [`${tong(X, D)}=${V(X + G)}`, `${tong(X, D)}=${n + 1}${V(X + G)}`, `${tong(G, D.slice(0, -1))}=${V(G + D.at(-1))}`, `${tong(X, D)}=\\vec0`, `${V(G + P)}=${V(G + Q)}`];
  return { p: { D, G, X }, q: `Cho $${G}$ là ${['trung điểm của đoạn thẳng', 'trọng tâm tam giác', 'trọng tâm tứ diện'][k]} $${D.join('')}$ và điểm $${X}$ bất kì, không trùng $${G}$. Khẳng định nào đúng?`, o: D$([dung, ...sai]), s: [`Vì $${G}$ là ${['trung điểm', 'trọng tâm', 'trọng tâm'][k]} nên $${tong(G, D)}=\\vec0$.`, `Tách qua $${G}$: $${tong(X, D)}=${n}${V(X + G)}$.`] };
});
moi('w13c', r => {
  const k = r.i(1, 3), l = b(r);
  if (l) { const a = r.i(1, 3), n = 16 * a ** 5 * k * k, h = poly([-k, 0, k * a * a]); return { p: { k, a: -a, c: a, l }, q: `Quay hình phẳng giới hạn bởi $y=${h}$ và trục $Ox$ quanh trục $Ox$. Thể tích khối tròn xoay bằng`, o: D$([`${fr(n, 15)}\\pi`, fr(n, 15), `${fr(4 * k * a ** 3, 3)}\\pi`, `${fr(2 * n, 15)}\\pi`, `${fr(n, 5)}\\pi`]), s: [`$${h}=0\\Leftrightarrow x=\\pm${a}$.`, `$V=\\pi${I(-a, a)}(${h})^2dx=${fr(n, 15)}\\pi$.`] }; }
  const c = r.i(1, 6), n = k * k * c ** 5, h = poly([-k, k * c, 0]); return { p: { k, a: 0, c, l }, q: `Quay hình phẳng giới hạn bởi $y=${h}$ và trục $Ox$ quanh trục $Ox$. Thể tích khối tròn xoay bằng`, o: D$([`${fr(n, 30)}\\pi`, fr(n, 30), `${fr(k * c ** 3, 6)}\\pi`, `${fr(n, 15)}\\pi`, `${fr(n, 10)}\\pi`]), s: [`$${h}=0\\Leftrightarrow x=0$ hoặc $x=${c}$.`, `$V=\\pi${I(0, c)}(${h})^2dx=${fr(n, 30)}\\pi$.`] };
});
moi('b6a', r => {
  const ke = { A: 'BD', B: 'AC', C: 'BD', D: 'AC' }, doi = { A: 'C', B: 'D', C: 'A', D: 'B' }, m = r.ch('ABCD'.split('')), p = b(r), g = p ? "'" : '', h = p ? '' : "'", M = m + g, [a, c, d] = r.tron([M + ke[m][0] + g, M + ke[m][1] + g, M + m + h]), k = M + doi[m] + h;
  return { p: { a, c, d }, q: `Cho hình hộp $ABCD.A'B'C'D'$. Tổng $${V(a)}+${V(c)}+${V(d)}$ bằng`, o: [k, M + doi[m] + g, doi[m] + h + M, M + ke[m][0] + h, M + ke[m][1] + h].map(x => `$${V(x)}$`), s: [`Ba vectơ đều có gốc $${M}$ và nằm trên ba cạnh của hình hộp.`, `Quy tắc hình hộp: tổng bằng vectơ đường chéo xuất phát từ $${M}$, tức $${V(k)}$.`] };
});
moi('b4a', r => {
  const s = r.ch([1, -1]), p = r.i(-1, 1), d = r.i(-1, 2), c0 = [1, -3 * p, 3 * p * p - 3, 3 * p - p ** 3], c = c0.map((x, i) => s * x + (i === 3 ? d : 0) || 0), F = (c, x) => c.reduce((t, h) => t * x + h, 0), f = x => F(c, x), g = c => `$y=${poly(c)}$`;
  return { p: { c }, q: 'Đường cong trong hình là đồ thị của hàm số nào?' + veDT({ x: [p - 3, p + 3], y: [-4, 5], f: [{ f }], pt: [[p - 1, f(p - 1), `(${so(p - 1)}; ${so(f(p - 1))})`, 8, -8], [p + 1, f(p + 1), `(${so(p + 1)}; ${so(f(p + 1))})`, 8, 16]], nhan: 'Đồ thị hàm bậc ba' }), o: [g(c), ...r.tron([g([-c[0], -c[1] || 0, -c[2] || 0, c[3]]), g([c[0], c[1], c[2], c[3] + 1]), g([c[0], c[1], c[2], c[3] - 1]), g([c[0], c[1], -c[2] || 3, c[3]]), g([s, 0, -2 * s, 0, d])])],
    s: [`Nhánh phải đi ${s > 0 ? 'lên' : 'xuống'} nên hệ số của $x^3$ ${s > 0 ? 'dương' : 'âm'}.`, `Hai điểm cực trị có hoành độ $${p - 1}$ và $${p + 1}$, tung độ $${f(p - 1)}$ và $${f(p + 1)}$.`, `Chỉ $y=${poly(c)}$ thỏa mãn tất cả.`] };
});
moi('w4b', r => {
  const [u, v] = r.ch([[-2, 1], [-1, 2], [.5, 2.5], [-2.5, -.5], [-1.5, .5], [-.5, 1.5], [1, 3], [-3, -1]]), a = r.ch([1, -1]) * 8 / (v - u) ** 3, d = r.ch([-1.5, 1.5]), c = [a, -1.5 * a * (u + v), 3 * a * u * v, d], f = x => c.reduce((t, h) => t * x + h, 0), S = c.map(Math.sign); if (Math.abs(f(u)) > 5.5 || Math.abs(f(v)) > 5.5) return null;
  const D = v => `$${'abcd'.split('').map((n, i) => `${n}${v[i] > 0 ? '>' : '<'}0`).join(',\\ ')}$`, lat = j => D(S.map((x, i) => i === j ? -x : x)), cung = u * v > 0;
  return { p: { c }, q: 'Đồ thị hàm số $y=ax^3+bx^2+cx+d$ như hình. Khẳng định nào đúng?' + veDT({ x: [-4, 4], y: [-6, 6], f: [{ f }], nhan: 'Đồ thị hàm bậc ba có hai cực trị' }), o: [D(S), lat(0), lat(1), lat(2), lat(3)], s: [`Nhánh phải đi ${a > 0 ? 'lên' : 'xuống'}: $a${a > 0 ? '>' : '<'}0$. Cắt $Oy$ ${d > 0 ? 'phía trên' : 'phía dưới'} $O$: $d${d > 0 ? '>' : '<'}0$.`, `Hai cực trị nằm ${cung ? 'cùng một phía' : 'về hai phía'} của $Oy$ nên $a$ và $c$ ${cung ? 'cùng' : 'trái'} dấu.`, `Trung điểm hoành độ hai cực trị là $-\\frac{b}{3a}$, nằm bên ${u + v > 0 ? 'phải' : 'trái'} $Oy$ nên $a$, $b$ ${u + v > 0 ? 'trái' : 'cùng'} dấu.`] };
});
moi('t6b', r => {
  const D = { A: [0, 0], B: [1, 0], C: [1, 1], D: [0, 1] }, q = s => [...D[s[0]], s[1] ? 1 : 0], E = Object.keys(D).flatMap(x => [x, x + "'"]), [m, n] = r.tron(E), [u, v] = r.tron(E), x = tr(q(n), q(m)), y = tr(q(v), q(u)), t = vh(x, y) / Math.sqrt(vh(x, x) * vh(y, y)), g = Math.round(Math.acos(Math.max(-1, Math.min(1, t))) * 180 / Math.PI); if (![0, 45, 60, 90, 120, 135, 180].includes(g) || Math.abs(Math.cos(g * Math.PI / 180) - t) > 1e-6 || m + n === u + v || (g % 180 === 0 && !b(r))) return null;
  return { p: { m, n, u, v }, q: `Cho hình lập phương $ABCD.A'B'C'D'$. Góc giữa hai vectơ $${V(m + n)}$ và $${V(u + v)}$ bằng`, o: [g, ...[45, 60, 90, 135, 120, 0, 180].filter(z => z !== g)].map(z => `$${z}^\\circ$`), s: [`Lấy cạnh bằng $1$, gắn trục vào $AB$, $AD$, $AA'$: $${V(m + n)}=${vt(x)}$, $${V(u + v)}=${vt(y)}$.`, `$\\cos=\\frac{${vh(x, y)}}{\\sqrt{${vh(x, x)}}\\cdot\\sqrt{${vh(y, y)}}}$ nên góc bằng $${g}^\\circ$.`] };
});
moi('t13c', r => {
  const m = r.i(1, 3), c = m + r.i(1, 3), k = r.ch([3, 6, 9, 12]), F1 = x => k * x ** 3 / 3 - k * m * m * x, S = -F1(m) + (F1(c) - F1(m));
  return { p: { k, m, c }, q: `Tính diện tích hình phẳng giới hạn bởi $y=${poly([k, 0, -k * m * m])}$, trục $Ox$, $x=0$ và $x=${c}$.`, a: S, s: [`$y=0$ tại $x=${m}\\in(0;${c})$ nên phải tách.`, `Phần dưới trục (từ $0$ đến $${m}$): $${-F1(m)}$. Phần trên trục (từ $${m}$ đến $${c}$): $${F1(c) - F1(m)}$.`, `Tổng: $${S}$.`] };
});
moi('t6a', r => {
  const a = r.i(2, 20), k = b(r), v = tron(a * Math.sqrt(k ? 3 : 6), 1), h = so(a * a / 2);
  return { p: { a, k }, q: `Cho tứ diện đều $ABCD$ cạnh $${a}$. Tính độ dài của vectơ $${V('AB')}+${V('AC')}${k ? '' : '+' + V('AD')}$ (làm tròn đến hàng phần mười).`, a: v, s: [`Bình phương lên: mỗi $${V('AB')}^2=${a * a}$, mỗi tích vô hướng của hai vectơ khác nhau bằng $${a}^2\\cos60^\\circ=${h}$.`, k ? `$|\\vec v|^2=2\\cdot${a * a}+2\\cdot${h}=${3 * a * a}$.` : `$|\\vec v|^2=3\\cdot${a * a}+2\\cdot3\\cdot${h}=${6 * a * a}$.`, `$|\\vec v|\\approx${so(v)}$.`] };
});
}
