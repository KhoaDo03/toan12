// Chương 2: Vectơ, tọa độ trong không gian (6–8) · Chương 3: Mẫu số liệu ghép nhóm (9–10)
{
const V = x => T`\overrightarrow{${x}}`, bo = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [4, 4, 7, 9], [6, 6, 7, 11], [2, 4, 4, 6]], b = r => r.f() < .5;
const D3 = (r, m = 5) => [r.i(-m, m), r.i(-m, m), r.i(-m, m)], cg = (a, b) => a.map((x, i) => x + b[i]), tr = (a, b) => a.map((x, i) => x - b[i]), nh = (k, a) => a.map(x => k * x);
const hop = "Cho hình hộp $ABCD.A'B'C'D'$. ";
cau(6, 'b6a', 'mc', 1, 'Quy tắc hình hộp', r => {
  const L = [['AB', 'AD', "AA'", "AC'"], ['BA', 'BC', "BB'", "BD'"], ['CB', 'CD', "CC'", "CA'"], ['DA', 'DC', "DD'", "DB'"]], [a, c, d, k] = r.ch(L), [m, n] = [k[0], k[1]];
  return { p: { a, c, d }, q: hop + `Tổng $${V(a)}+${V(c)}+${V(d)}$ bằng`, o: [k, m + n, n + m + "'", m + { A: 'D', B: 'A', C: 'B', D: 'C' }[m] + "'", m + { A: 'B', B: 'C', C: 'D', D: 'A' }[m] + "'"].map(x => `$${V(x)}$`),
    s: [`Ba vectơ đều có gốc $${m}$ và nằm trên ba cạnh của hình hộp.`, `Quy tắc hình hộp: tổng bằng vectơ đường chéo xuất phát từ $${m}$, tức $${V(k)}$.`] };
});
cau(6, 'b6b', 'mc', 2, 'Tích vô hướng trong hình lập phương', r => {
  const a = r.i(2, 7), D = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], "A'": [0, 0, 1], "B'": [1, 0, 1], "C'": [1, 1, 1], "D'": [0, 1, 1] }, L = [['A', 'B', 'A', "C'"], ['A', 'B', 'A', 'C'], ['A', 'B', "A'", "D'"], ['A', 'C', 'A', "C'"], ['A', 'B', 'C', 'D'], ['A', "B'", 'A', "D'"], ['A', 'C', "B'", "D'"]], [m, n, u, v] = r.ch(L), t = vh(tr(D[n], D[m]), tr(D[v], D[u])) * a * a;
  return { p: { m, n, u, v, a }, q: `Cho hình lập phương $ABCD.A'B'C'D'$ cạnh $${a}$. Tích vô hướng $${V(m + n)}\\cdot${V(u + v)}$ bằng`, o: [t, 0, a * a, 2 * a * a, -a * a, 3 * a * a].map(x => `$${x}$`),
    s: [`Gắn trục với gốc $A$, ba tia $AB$, $AD$, $AA'$: $${V(m + n)}=${vt(nh(a, tr(D[n], D[m])))}$, $${V(u + v)}=${vt(nh(a, tr(D[v], D[u])))}$.`, `Nhân từng cặp tọa độ rồi cộng: kết quả là $${t}$.`] };
});
cau(6, 'b6c', 'mc', 1, 'Độ dài vectơ tổng', r => {
  const [a, c, d, k] = r.ch(bo), [x, y, z] = r.tron([a, c, d]);
  return { p: { x, y, z }, q: `Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB=${x}$, $AD=${y}$, $AA'=${z}$. Độ dài của vectơ $${V('AB')}+${V('AD')}+${V("AA'")}$ bằng`, o: [k, a + c + d, k * k, k + 1, k - 1].map(x => `$${x}$`),
    s: [`Tổng đó bằng $${V("AC'")}$.`, `$AC'=\\sqrt{${x}^2+${y}^2+${z}^2}=\\sqrt{${k * k}}=${k}$.`] };
});
cau(6, 'b6d', 'tf', 2, 'Vectơ trong hình lập phương', r => {
  const a = r.i(2, 6), [A, B, C, D] = [b(r), b(r), b(r), b(r)];
  return { p: { a, A, B, C, D }, q: `Cho hình lập phương $ABCD.A'B'C'D'$ cạnh $${a}$.`, y: [
    [`$${V('AB')}=${V(A ? "D'C'" : "C'D'")}$.`, A, `$${V('AB')}$ cùng hướng, cùng độ dài với $${V("D'C'")}$, ngược hướng với $${V("C'D'")}$.`],
    [`$${V('AB')}+${V('AD')}=${V(B ? 'AC' : 'BD')}$.`, B, `Quy tắc hình bình hành: $${V('AB')}+${V('AD')}=${V('AC')}$.`],
    [`Góc giữa $${V('AB')}$ và $${V("A'C'")}$ bằng $${C ? 45 : 90}^\\circ$.`, C, `$${V("A'C'")}=${V('AC')}$, mà $\\widehat{BAC}=45^\\circ$.`],
    [`$${V('AB')}\\cdot${V("AC'")}=${D ? a * a : 3 * a * a}$.`, D, `$${V('AB')}\\cdot(${V('AB')}+${V('AD')}+${V("AA'")})=AB^2=${a * a}$.`]] };
});
cau(6, 'b6e', 'sa', 2, 'Tích vô hướng trong tứ diện đều', r => {
  const a = 2 * r.i(1, 6), s = r.ch([['AB', 'AC', 1], ['AB', 'AD', 1], ['AB', 'CA', -1], ['AB', 'BC', -1]]);
  return { p: { a, s }, q: `Cho tứ diện đều $ABCD$ cạnh $${a}$. Tính $${V(s[0])}\\cdot${V(s[1])}$.`, a: s[2] * a * a / 2,
    s: [`Đưa về chung gốc thì góc giữa hai vectơ là $${s[2] > 0 ? 60 : 120}^\\circ$.`, `$${a}\\cdot${a}\\cdot\\cos${s[2] > 0 ? 60 : 120}^\\circ=${s[2] * a * a / 2}$.`] };
});
cau(6, 'b6f', 'sa', 2, 'Hợp lực của ba lực vuông góc', r => {
  const [a, c, d, k] = r.ch(bo), m = r.ch([1, 2, 5, 10]), F = r.tron([a, c, d]).map(x => x * m);
  return { p: { F }, q: `Ba lực cùng đặt tại một điểm, đôi một vuông góc, có độ lớn $${F[0]}$ N, $${F[1]}$ N và $${F[2]}$ N. Hợp lực có độ lớn bao nhiêu niutơn?`, a: k * m,
    s: [`Ba lực vuông góc nên hợp lực là đường chéo của hình hộp chữ nhật.`, `$F=\\sqrt{${F[0]}^2+${F[1]}^2+${F[2]}^2}=${k * m}$ (N).`] };
});

cau(7, 'b7a', 'mc', 1, 'Tọa độ vectơ khi biết hai điểm', r => {
  const A = D3(r), B = D3(r), u = tr(B, A);
  return { p: { A, B }, q: `Trong không gian $Oxyz$, cho $A${vt(A)}$ và $B${vt(B)}$. Tọa độ của $${V('AB')}$ là`, o: [u, tr(A, B), cg(A, B), [u[0], u[1], -u[2]], [u[0] + 1, u[1], u[2]]].map(x => `$${vt(x)}$`),
    s: ['Lấy điểm cuối trừ điểm đầu.', `$${V('AB')}=(${B.map((x, i) => `${x}-${am(A[i])}`).join(';\\ ')})=${vt(u)}$.`] };
});
cau(7, 'b7b', 'mc', 1, 'Hình chiếu lên trục, lên mặt phẳng tọa độ', r => {
  const M = [r.nz(-6, 6), r.nz(-6, 6), r.nz(-6, 6)], [t, g] = r.ch([['mặt phẳng $(Oxy)$', [1, 1, 0]], ['mặt phẳng $(Oyz)$', [0, 1, 1]], ['mặt phẳng $(Oxz)$', [1, 0, 1]], ['trục $Ox$', [1, 0, 0]], ['trục $Oy$', [0, 1, 0]], ['trục $Oz$', [0, 0, 1]]]), h = M.map((x, i) => x * g[i]);
  return { p: { M, g }, q: `Trong không gian $Oxyz$, hình chiếu vuông góc của $M${vt(M)}$ lên ${t} là điểm`, o: [h, M.map((x, i) => x * (1 - g[i])), h.map(x => -x || 0), [M[0], 0, 0], [0, M[1], M[2]], [M[0], M[1], 0]].map(x => `$${vt(x)}$`),
    s: [`Chiếu lên ${t}: giữ lại tọa độ có tên trong đó, các tọa độ còn lại bằng $0$.`, `Kết quả: $${vt(h)}$.`] };
});
cau(7, 'b7c', 'mc', 1, 'Tọa độ vectơ theo i, j, k', r => {
  const u = [r.nz(-5, 5), r.nz(-5, 5), r.nz(-5, 5)], z = r.i(0, 3); if (z < 3) u[z] = 0; let s = ''; ['i', 'j', 'k'].forEach((c, i) => { if (u[i]) s += (u[i] < 0 ? '-' : s ? '+' : '') + (Math.abs(u[i]) > 1 ? Math.abs(u[i]) : '') + `\\vec{${c}}`; });
  return { p: { u }, q: `Trong không gian $Oxyz$, cho $\\vec{u}=${s}$. Tọa độ của $\\vec{u}$ là`, o: [u, u.map(x => -x || 0), [u[1], u[0], u[2]], [u[0], u[2], u[1]], [u[2], u[1], u[0]], u.map(Math.abs)].map(x => `$${vt(x)}$`),
    s: [`Hệ số của $\\vec i,\\vec j,\\vec k$ lần lượt là ba tọa độ. Vectơ nào không xuất hiện thì hệ số bằng $0$.`, `$\\vec u=${vt(u)}$.`] };
});
cau(7, 'b7d', 'tf', 2, 'Đọc tọa độ trong hình hộp chữ nhật', r => {
  const [a, c, d] = [r.i(2, 7), r.i(2, 7), r.i(2, 7)], [A, B, C, D] = [b(r), b(r), b(r), b(r)]; if (new Set([a, c, d]).size < 3) return null;
  return { p: { a, c, d, A: A ? [a, 0, 0] : [0, a, 0], B: B ? [a, c, d] : [a, d, c], C: C ? [-a, c, 0] : [a, -c, 0], D: D ? [0, c, 0] : [0, c, d] }, q: `Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ có $A$ trùng gốc $O$, các tia $AB$, $AD$, $AA'$ trùng các tia $Ox$, $Oy$, $Oz$ và $AB=${a}$, $AD=${c}$, $AA'=${d}$.`, y: [
    [`$B${vt(A ? [a, 0, 0] : [0, a, 0])}$.`, A, `$B$ nằm trên $Ox$, cách gốc $${a}$ nên $B${vt([a, 0, 0])}$.`],
    [`$C'${vt(B ? [a, c, d] : [a, d, c])}$.`, B, `$C'$ có đủ ba tọa độ: $${vt([a, c, d])}$.`],
    [`$${V('BD')}=${vt(C ? [-a, c, 0] : [a, -c, 0])}$.`, C, `$${V('BD')}=D-B=${vt([-a, c, 0])}$.`],
    [`Hình chiếu của $C'$ lên trục $Oy$ là $${vt(D ? [0, c, 0] : [0, c, d])}$.`, D, `Lên $Oy$ chỉ giữ tung độ: $${vt([0, c, 0])}$.`]] };
});
cau(7, 'b7e', 'sa', 2, 'Tìm đỉnh thứ tư của hình bình hành', r => {
  const A = D3(r), B = D3(r), C = D3(r), D = cg(tr(A, B), C); if (ch(tr(B, A), tr(C, A)).every(x => !x)) return null;
  return { p: { A, B, C }, q: `Trong không gian $Oxyz$, cho $A${vt(A)}$, $B${vt(B)}$, $C${vt(C)}$. Biết $ABCD$ là hình bình hành và $D(a;b;c)$. Tính $a+b+c$.`, a: D[0] + D[1] + D[2],
    s: [`$ABCD$ là hình bình hành khi $${V('AB')}=${V('DC')}$, tức $D=A+C-B$.`, `$D${vt(D)}$.`, `Tổng bằng $${D[0] + D[1] + D[2]}$.`] };
});
cau(7, 'b7f', 'sa', 1, 'Tìm điểm khi biết vectơ', r => {
  const A = D3(r), u = D3(r), B = cg(A, u), k = r.i(0, 2);
  return { p: { A, u, k }, q: `Trong không gian $Oxyz$, cho $A${vt(A)}$ và $${V('AB')}=${vt(u)}$. ${['Hoành độ', 'Tung độ', 'Cao độ'][k]} của điểm $B$ bằng bao nhiêu?`, a: B[k],
    s: [`Lấy tọa độ $A$ cộng tọa độ $${V('AB')}$: $B${vt(B)}$.`, `Đáp số: $${B[k]}$.`] };
});

cau(8, 'b8a', 'mc', 1, 'Tích vô hướng theo tọa độ', r => {
  const u = D3(r, 4), v = D3(r, 4), t = vh(u, v);
  return { p: { u, v }, q: `Trong không gian $Oxyz$, cho $\\vec u=${vt(u)}$, $\\vec v=${vt(v)}$. Tích $\\vec u\\cdot\\vec v$ bằng`, o: [t, -t, t + 2, t - 3, u[0] * v[0] + u[1] * v[1] - u[2] * v[2], t + 5].map(x => `$${x}$`),
    s: [`$\\vec u\\cdot\\vec v=${u.map((x, i) => `${am(x)}\\cdot${am(v[i])}`).join('+')}=${t}$.`] };
});
cau(8, 'b8b', 'mc', 1, 'Cộng, trừ, nhân vectơ với một số', r => {
  const u = D3(r, 4), v = D3(r, 4), m = r.i(2, 3), n = r.ch([-3, -2, -1, 2]), w = cg(nh(m, u), nh(n, v));
  return { p: { u, v, m, n }, q: `Trong không gian $Oxyz$, cho $\\vec u=${vt(u)}$, $\\vec v=${vt(v)}$. Tọa độ của $${m}\\vec u${n < 0 ? '-' : '+'}${Math.abs(n) > 1 ? Math.abs(n) : ''}\\vec v$ là`, o: [w, cg(nh(m, u), nh(-n, v)), cg(u, nh(n, v)), cg(nh(m, u), v), [w[0], w[1], w[2] + 1]].map(x => `$${vt(x)}$`),
    s: [`$${m}\\vec u=${vt(nh(m, u))}$ và $${Math.abs(n) > 1 ? Math.abs(n) : ''}\\vec v=${vt(nh(Math.abs(n), v))}$.`, `${n < 0 ? 'Trừ' : 'Cộng'} từng tọa độ: $${vt(w)}$.`] };
});
cau(8, 'b8c', 'mc', 1, 'Trung điểm, trọng tâm', r => {
  const G = D3(r, 3), A = D3(r, 4), B = D3(r, 4), C = tr(nh(3, G), cg(A, B)), M = cg(A, B).map(x => x / 2), g = b(r);
  if (g && ch(tr(B, A), tr(C, A)).every(x => !x)) return null;
  return g ? { p: { P: [A, B, C] }, q: `Trong không gian $Oxyz$, cho tam giác $ABC$ với $A${vt(A)}$, $B${vt(B)}$, $C${vt(C)}$. Trọng tâm $G$ của tam giác là`, o: [G, nh(3, G), [G[0], G[1], G[2] + 1], nh(-1, G).map(x => x || 0), [G[0] - 1, G[1], G[2]]].map(x => `$${vt(x)}$`), s: ['Cộng ba tọa độ cùng loại rồi chia $3$.', `$G=\\left(\\frac{${3 * G[0]}}{3};\\frac{${3 * G[1]}}{3};\\frac{${3 * G[2]}}{3}\\right)=${vt(G)}$.`] }
    : { p: { P: [A, B] }, q: `Trong không gian $Oxyz$, cho $A${vt(A)}$, $B${vt(B)}$. Trung điểm $M$ của đoạn $AB$ là`, o: [M, cg(A, B), tr(B, A).map(x => x / 2), tr(B, A), [M[0], M[1], M[2] + 1]].map(x => `$${vt(x)}$`), s: ['Cộng hai tọa độ cùng loại rồi chia $2$.', `$M${vt(M)}$.`] };
});
cau(8, 'b8d', 'tf', 2, 'Xét tam giác theo tọa độ', r => {
  const A = D3(r, 3), [x, y, z, k] = r.ch(bo.slice(0, 5)), u = r.tron([x, y, z]).map(t => t * r.ch([1, -1])), v = D3(r, 4), t = vh(u, v), B = cg(A, u), C = cg(A, v), vu = b(r), [a1, b1, c1] = [b(r), b(r), b(r)]; if (ch(u, v).every(x => !x)) return null; if (r.f() < .5 && t) return null;
  return { p: { A, B, C, a1: a1 ? u : nh(-1, u), b1: b1 ? k : k + 1, c1: c1 ? t : t + 1 }, q: `Trong không gian $Oxyz$, cho tam giác $ABC$ với $A${vt(A)}$, $B${vt(B)}$, $C${vt(C)}$.`, y: [
    [`$${V('AB')}=${vt(a1 ? u : nh(-1, u))}$.`, a1, `$${V('AB')}=B-A=${vt(u)}$.`],
    [`$AB=${b1 ? k : k + 1}$.`, b1, `$AB=\\sqrt{${u.map(x => x * x).join('+')}}=${k}$.`],
    [`$${V('AB')}\\cdot${V('AC')}=${c1 ? t : t + 1}$.`, c1, `$${V('AC')}=${vt(v)}$, tích vô hướng bằng $${t}$.`],
    ['Tam giác $ABC$ vuông tại $A$.', t === 0, t ? `Tích vô hướng bằng $${t}\\neq0$ nên góc $A$ không vuông.` : 'Tích vô hướng bằng $0$ nên góc $A$ vuông.']] };
});
cau(8, 'b8e', 'sa', 1, 'Khoảng cách giữa hai điểm', r => {
  const A = D3(r, 4), [x, y, z, k] = r.ch(bo), u = r.tron([x, y, z]).map(t => t * r.ch([1, -1])), B = cg(A, u);
  return { p: { A, B }, q: `Một drone bay thẳng từ $A${vt(A)}$ đến $B${vt(B)}$ (đơn vị trên mỗi trục là mét). Quãng đường bay dài bao nhiêu mét?`, a: k,
    s: [`$${V('AB')}=${vt(u)}$.`, `$AB=\\sqrt{${u.map(x => x * x).join('+')}}=\\sqrt{${k * k}}=${k}$.`] };
});
cau(8, 'b8f', 'sa', 2, 'Tìm m để hai vectơ vuông góc', r => {
  const v = [r.nz(-4, 4), r.nz(-4, 4), r.nz(-3, 3)], m = r.i(-6, 6), a = r.i(-4, 4), c = r.i(-5, 5); if ((v[0] * a + v[1] * c) + v[2] * m) return null;
  return { p: { v, a, c }, q: `Trong không gian $Oxyz$, cho $\\vec u=(${a};${c};m)$ và $\\vec v=${vt(v)}$. Tìm $m$ để $\\vec u\\perp\\vec v$.`, a: m,
    s: [`Vuông góc khi $\\vec u\\cdot\\vec v=0$.`, `$${am(a)}\\cdot${am(v[0])}+${am(c)}\\cdot${am(v[1])}+${am(v[2])}m=0\\Leftrightarrow m=${m}$.`] };
});

// ---- Số liệu ghép nhóm
const ND = [['Thời gian (phút)', 'Số học sinh'], ['Chiều cao (cm)', 'Số cây'], ['Cân nặng (kg)', 'Số bao'], ['Điểm thưởng', 'Số khách']];
const mau = r => { const h = r.ch([2, 4, 5, 10]), a = r.i(0, 6) * h, n = r.ch([4, 5]), nhom = Array.from({ length: n }, (_, i) => [a + i * h, a + i * h + h]), t = nhom.map(() => r.i(2, 12)); return { h, nhom, t, N: t.reduce((x, y) => x + y), nd: r.ch(ND) }; };
const tuPV = (m, p) => { const k = m.N * p / 4; let c = 0, i = 0; while (c + m.t[i] < k) c += m.t[i++]; return { v: m.nhom[i][0] + (k - c) / m.t[i] * m.h, i, c, k, mep: c + m.t[i] === k }; };
const bang = m => bangGN(m.nd[0], m.nhom, m.t, m.nd[1]);
const gt = (m, q, ten) => `${ten}: $\\frac{${m.N}\\cdot${ten[3]}}{4}=${so(q.k)}$, thuộc nhóm $[${m.nhom[q.i][0]};${m.nhom[q.i][1]})$. $${ten.slice(1, -1)}=${m.nhom[q.i][0]}+\\frac{${so(q.k)}-${q.c}}{${m.t[q.i]}}\\cdot${m.h}=${so(tron(q.v, 3))}$.`;
const P = m => ({ nhom: m.nhom, t: m.t });
cau(9, 'b9a', 'mc', 1, 'Khoảng biến thiên', r => {
  const m = mau(r), R = m.nhom.at(-1)[1] - m.nhom[0][0];
  return { p: P(m), q: 'Khoảng biến thiên của mẫu số liệu ghép nhóm sau bằng' + bang(m), o: [R, R - m.h, m.h, Math.max(...m.t) - Math.min(...m.t), m.nhom.at(-1)[1], R + m.h].map(x => `$${x}$`), s: ['Lấy đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu (hai nhóm này đều có số liệu).', `$R=${m.nhom.at(-1)[1]}-${m.nhom[0][0]}=${R}$.`] };
});
cau(9, 'b9b', 'mc', 1, 'Xác định nhóm chứa tứ phân vị', r => {
  const m = mau(r), p = r.ch([1, 3]), q = tuPV(m, p); if (q.mep) return null; const g = m.nhom.map(([a, c]) => `$[${a};${c})$`);
  return { p: { ...P(m), k: p }, q: `Nhóm chứa tứ phân vị thứ ${p === 1 ? 'nhất' : 'ba'} của mẫu số liệu sau là` + bang(m), o: [g[q.i], ...g.filter((_, i) => i !== q.i)], s: [`Cỡ mẫu $n=${m.N}$, cần tìm vị trí $${p === 1 ? '\\frac{n}{4}' : '\\frac{3n}{4}'}=${so(q.k)}$.`, `Cộng dồn tần số: ${m.t.map((_, i) => m.t.slice(0, i + 1).reduce((a, b) => a + b)).join('; ')}. Nhóm đầu tiên có tần số tích lũy đạt $${so(q.k)}$ là ${g[q.i]}.`] };
});
cau(9, 'b9c', 'mc', 2, 'Tính tứ phân vị thứ nhất', r => {
  const m = mau(r), q = tuPV(m, 1); if (q.mep || Math.abs(q.v * 10 - Math.round(q.v * 10)) > 1e-9) return null; const v = tron(q.v, 2);
  return { p: { ...P(m) }, q: 'Tứ phân vị thứ nhất $Q_1$ của mẫu số liệu sau bằng' + bang(m), o: [v, m.nhom[q.i][0], m.nhom[q.i][1], tron(v + m.h / 2, 2), so(q.k) === so(v) ? v + 1 : tron(q.k, 2)].map(x => `$${so(x)}$`), s: [gt(m, q, '$Q_1$').replace('$Q_1$:', 'Vị trí của $Q_1$:')] };
});
cau(9, 'b9d', 'tf', 2, 'Xét các số đặc trưng của mẫu ghép nhóm', r => {
  const m = mau(r), q1 = tuPV(m, 1), q3 = tuPV(m, 3), R = m.nhom.at(-1)[1] - m.nhom[0][0], [A, B, C] = [b(r), b(r), b(r)]; if ([q1, q3].some(q => q.mep || Math.abs(q.v * 100 - Math.round(q.v * 100)) > 1e-9)) return null;
  const n0 = m.N - Math.max(...m.t), D = b(r), dq = tron(q3.v - q1.v), saiC = tron(q1.v + 1), saiD = tron(dq + .5);
  return { p: { ...P(m), A: A ? m.N : n0, B: B ? R : R - m.h, C: C ? tron(q1.v) : saiC, D: D ? dq : saiD }, q: 'Cho mẫu số liệu ghép nhóm:' + bang(m), y: [
    [`Cỡ mẫu bằng $${A ? m.N : n0}$.`, A, `Cộng tất cả tần số: $${m.t.join('+')}=${m.N}$.`],
    [`Khoảng biến thiên bằng $${B ? R : R - m.h}$.`, B, `$${m.nhom.at(-1)[1]}-${m.nhom[0][0]}=${R}$.`],
    [`$Q_1=${so(C ? tron(q1.v) : saiC)}$.`, C, gt(m, q1, '$Q_1$')],
    [`Khoảng tứ phân vị bằng $${so(D ? dq : saiD)}$.`, D, gt(m, q3, '$Q_3$') + ` Vậy $\\Delta_Q=${so(tron(q3.v))}-${so(tron(q1.v))}=${so(dq)}$.`]] };
});
cau(9, 'b9e', 'sa', 2, 'Tính tứ phân vị thứ ba', r => {
  const m = mau(r), q = tuPV(m, 3); if (q.mep) return null;
  return { p: { ...P(m), k: 3 }, q: 'Tính tứ phân vị thứ ba $Q_3$ của mẫu số liệu sau (làm tròn đến hàng phần mười).' + bang(m), a: tron(q.v, 1), s: [gt(m, q, '$Q_3$'), `Làm tròn: $${so(tron(q.v, 1))}$.`] };
});
cau(9, 'b9f', 'sa', 3, 'Tính khoảng tứ phân vị', r => {
  const m = mau(r), q = tuPV(m, 1), z = tuPV(m, 3); if (q.mep || z.mep) return null;
  return { p: P(m), q: 'Tính khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu sau (làm tròn đến hàng phần mười).' + bang(m), a: tron(z.v - q.v, 1), s: [gt(m, q, '$Q_1$'), gt(m, z, '$Q_3$'), `$\\Delta_Q=Q_3-Q_1\\approx${so(tron(z.v - q.v, 1))}$.`] };
});

const tb = m => { const c = m.nhom.map(([a, b]) => (a + b) / 2), x = c.reduce((s, v, i) => s + v * m.t[i], 0) / m.N, v = c.reduce((s, z, i) => s + (z - x) ** 2 * m.t[i], 0) / m.N; return { c, x, v, s: Math.sqrt(v) }; };
const dep = r => { for (let i = 0; i < 300; i++) { const m = mau(r), k = tb(m); if (Number.isInteger(k.x * 10)) return { m, ...k }; } return null; };
const gx = d => `Giá trị đại diện: ${d.c.map(x => `$${so(x)}$`).join('; ')}. $\\overline{x}=\\frac{1}{${d.m.N}}(${d.c.map((x, i) => `${d.m.t[i]}\\cdot${so(x)}`).join('+')})=${so(d.x)}$.`;
cau(10, 'b10a', 'mc', 1, 'Số trung bình của mẫu ghép nhóm', r => {
  const d = dep(r); if (!d) return null;
  return { p: P(d.m), q: 'Số trung bình của mẫu số liệu ghép nhóm sau bằng' + bang(d.m), o: [d.x, d.x - d.m.h / 2, d.x + d.m.h / 2, tron(d.c.reduce((a, b) => a + b) / d.c.length, 2), d.x + d.m.h].map(x => `$${so(x)}$`), s: [gx(d)] };
});
cau(10, 'b10b', 'mc', 1, 'Liên hệ phương sai và độ lệch chuẩn', r => {
  const s = r.i(11, 60) / 10, v = tron(s * s, 2), n = b(r);
  return { p: { s, n }, q: n ? `Một mẫu số liệu có phương sai $s^2=${so(v)}$. Độ lệch chuẩn của mẫu bằng` : `Một mẫu số liệu có độ lệch chuẩn $s=${so(s)}$. Phương sai của mẫu bằng`, o: (n ? [s, tron(v / 2, 3), tron(v * v, 2), tron(2 * s, 2)] : [v, tron(2 * s, 2), tron(Math.sqrt(s), 2), tron(s / 2, 2)]).map(x => `$${so(x)}$`), s: [`Độ lệch chuẩn là căn bậc hai của phương sai.`, n ? `$s=\\sqrt{${so(v)}}=${so(s)}$.` : `$s^2=${so(s)}^2=${so(v)}$.`] };
});
cau(10, 'b10c', 'mc', 2, 'So sánh độ phân tán', r => {
  const L = r.tron(['A', 'B', 'C', 'D']), x = r.i(60, 80) / 10, S = r.tron([5, 8, 11, 14, 17, 20, 23]).slice(0, 4).map(v => v / 10), it = b(r), v = (it ? Math.min : Math.max)(...S), o = L.map((_, i) => `Lớp ${'ABCD'[i]}`), i = S.indexOf(v);
  return { p: { S, it }, q: `Bốn lớp có cùng điểm trung bình $${so(x)}$. Độ lệch chuẩn của điểm ở các lớp A, B, C, D lần lượt là ${S.map(v => `$${so(v)}$`).join('; ')}. Lớp nào có điểm ${it ? 'đồng đều' : 'phân tán'} nhất?`, o: [o[i], ...o.filter((_, j) => j !== i)], s: [`Trung bình bằng nhau thì so sánh độ lệch chuẩn: càng nhỏ càng đồng đều, càng lớn càng phân tán.`, `Độ lệch chuẩn ${it ? 'nhỏ' : 'lớn'} nhất là $${so(v)}$, thuộc ${o[i].toLowerCase().replace(/ (.)$/, (_, c) => ' ' + c.toUpperCase())}.`] };
});
cau(10, 'b10d', 'tf', 2, 'Xét trung bình, phương sai, độ lệch chuẩn', r => {
  const d = dep(r); if (!d) return null; const v = tron(d.v, 2), s = tron(d.s, 2), [A, B, C, D] = [b(r), b(r), b(r), b(r)];
  return { p: { ...P(d.m), A: A ? d.c[1] : d.m.nhom[1][0], B: B ? d.x : d.x + 1, C: C ? v : tron(v + 1.5, 2), D: D ? s : tron(s + .7, 2) }, q: 'Cho mẫu số liệu ghép nhóm:' + bang(d.m), y: [
    [`Giá trị đại diện của nhóm $[${d.m.nhom[1][0]};${d.m.nhom[1][1]})$ là $${so(A ? d.c[1] : d.m.nhom[1][0])}$.`, A, `Lấy trung bình hai đầu mút: $${so(d.c[1])}$.`],
    [`Số trung bình bằng $${so(B ? d.x : d.x + 1)}$.`, B, gx(d)],
    [`Phương sai (làm tròn đến hàng phần trăm) bằng $${so(C ? v : tron(v + 1.5, 2))}$.`, C, `Trung bình của bình phương độ lệch: $s^2\\approx${so(v)}$.`],
    [`Độ lệch chuẩn (làm tròn đến hàng phần trăm) bằng $${so(D ? s : tron(s + .7, 2))}$.`, D, `$s=\\sqrt{s^2}\\approx${so(s)}$.`]] };
});
const gv = d => `$s^2=\\frac{1}{${d.m.N}}\\left[${d.c.map((x, i) => `${d.m.t[i]}(${so(x)}-${so(d.x)})^2`).join('+')}\\right]\\approx${so(tron(d.v, 3))}$.`;
cau(10, 'b10e', 'sa', 2, 'Tính phương sai', r => { const d = dep(r); return d && { p: P(d.m), q: 'Tính phương sai của mẫu số liệu sau (làm tròn đến hàng phần mười).' + bang(d.m), a: tron(d.v, 1), s: [gx(d), gv(d), `Làm tròn: $${so(tron(d.v, 1))}$.`] }; });
cau(10, 'b10f', 'sa', 2, 'Tính độ lệch chuẩn', r => { const d = dep(r); return d && { p: P(d.m), q: 'Tính độ lệch chuẩn của mẫu số liệu sau (làm tròn đến hàng phần mười).' + bang(d.m), a: tron(d.s, 1), s: [gx(d), gv(d), `$s=\\sqrt{s^2}\\approx${so(tron(d.s, 1))}$.`] }; });
}
