// Chương 5: Tọa độ trong không gian (14–17) · Chương 6: Xác suất có điều kiện (18–19)
{
const V = x => T`\overrightarrow{${x}}`, b = r => r.f() < .5, D3 = (r, m = 4) => [r.i(-m, m), r.i(-m, m), r.i(-m, m)], N3 = (r, m = 3) => { let v; do v = D3(r, m); while (v.filter(x => x).length < 2 || ucln(ucln(v[0], v[1]), v[2]) !== 1); return v; };
const cg = (a, c) => a.map((x, i) => x + c[i]), tr = (a, c) => a.map((x, i) => x - c[i]), nh = (k, a) => a.map(x => k * x || 0), len = a => Math.sqrt(vh(a, a));
const DV = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11]], dv = r => { const [x, y, z, k] = r.ch(DV); return [r.tron([x, y, z]).map(t => t * r.ch([1, -1])), k]; };
const O = 'Trong không gian $Oxyz$, ', mp = (n, d) => `$${mpT(...n, d)}=0$`, mpP = (n, d) => `$(P):${mpT(...n, d)}=0$`, dt = (M, u) => `$d:${ts(M, u)}$`;
cau(14, 'd14a', 'mc', 1, 'Vectơ pháp tuyến', r => {
  const n = N3(r, 5), d = r.nz(-6, 6), k = r.ch([1, 1, 2, -1]);
  return { p: { n }, q: O + `mặt phẳng ${mpP(n, d)} có một vectơ pháp tuyến là`, o: [nh(k, n), [n[0], n[1], d], [n[1], n[0], n[2]], [n[0], -n[1], n[2]], [n[1], n[2], d], [n[0], n[1], n[2] + 1]].filter((x, i) => !i || ch(x, n).some(z => z)).map(x => `$\\vec n=${vt(x)}$`),
    s: [`Lấy các hệ số của $x,y,z$ (ẩn nào không có thì hệ số bằng $0$): $${vt(n)}$.`, 'Số hạng tự do không thuộc vectơ pháp tuyến. Mọi vectơ cùng phương với nó (khác vectơ không) cũng là pháp tuyến.'] };
});
cau(14, 'd14b', 'mc', 1, 'Viết phương trình khi biết điểm và pháp tuyến', r => {
  const M = D3(r), n = N3(r), d = -vh(n, M);
  return { p: { M, n }, q: O + `mặt phẳng đi qua $M${vt(M)}$ và có vectơ pháp tuyến $\\vec n=${vt(n)}$ có phương trình là`, o: [mp(n, d), mp(n, -d), mp(n, d + 1), mp(n, d - 2), mp(n, 0)],
    s: [`$${n.map((x, i) => `${am(x)}(${tru('xyz'[i], M[i])})`).join('+')}=0$.`, `Rút gọn: ${mp(n, d)}. Thử lại bằng cách thay tọa độ $M$ vào.`] };
});
cau(14, 'd14c', 'mc', 2, 'Khoảng cách từ điểm đến mặt phẳng', r => {
  const [n, k] = dv(r), M = D3(r), t = r.i(1, 12), d = t * r.ch([1, -1]) - vh(n, M), w = (a, c) => `$${fr(a, c)}$`;
  return { p: { M, n, d }, q: O + `khoảng cách từ $M${vt(M)}$ đến mặt phẳng ${mpP(n, d)} bằng`, o: [w(t, k), w(t, k * k), `$${t}$`, w(t + 1, k), w(t, 3 * k), w(Math.abs(d) || 5, k)],
    s: [`Tử: $|${n.map((x, i) => `${am(x)}\\cdot${am(M[i])}`).join('+')}${pm(d)}|=${t}$.`, `Mẫu: $\\sqrt{${n.map(x => x * x).join('+')}}=${k}$.`, `Khoảng cách: $${fr(t, k)}$.`] };
});
cau(14, 'd14d', 'tf', 2, 'Mặt phẳng qua ba điểm', r => {
  const A = D3(r, 3), u = D3(r, 3), v = D3(r, 3), B = cg(A, u), C = cg(A, v), n = ch(u, v), g = ucln(ucln(n[0], n[1]), n[2]), [a1, b1, c1, d1] = [b(r), b(r), b(r), b(r)]; if (!g || n.some(x => !x)) return null;
  const m = n.map(x => x / g), d = -vh(m, A), sai = [-m[0], m[1], m[2]];
  const oD = d1 ? d : d + 3;
  return { p: { A, B, C, a1: a1 ? v : nh(-1, v), b1: b1 ? m : sai, c1: c1 ? [m, d] : [m, -d], d1: oD }, q: O + `cho ba điểm $A${vt(A)}$, $B${vt(B)}$, $C${vt(C)}$.`, y: [
    [`$${V('AC')}=${vt(a1 ? v : nh(-1, v))}$.`, a1, `$${V('AC')}=C-A=${vt(v)}$.`],
    [`Mặt phẳng $(ABC)$ có một vectơ pháp tuyến là $${vt(b1 ? m : sai)}$.`, b1, `$[${V('AB')},${V('AC')}]=${vt(n)}$${g > 1 ? `, cùng phương với $${vt(m)}$` : ''}.`],
    [`Phương trình mặt phẳng $(ABC)$ là ${mp(m, c1 ? d : -d)}.`, c1 || d === 0, `Thay tọa độ $A$: phương trình đúng là ${mp(m, d)}.`],
    [`Mặt phẳng ${mp(m, oD === d ? d : oD)} đi qua điểm $B$.`, d1, `Thay $B$ vào vế trái được $${vh(m, B) + oD}$.`]] };
});
cau(14, 'd14e', 'sa', 2, 'Khoảng cách giữa hai mặt phẳng song song', r => {
  const [n, k] = dv(r), t = r.i(1, 5), d = r.i(-8, 8), e = d + k * t * r.ch([1, -1]);
  return { p: { n, d, e }, q: O + `tính khoảng cách giữa hai mặt phẳng song song $(P):${mpT(...n, d)}=0$ và $(Q):${mpT(...n, e)}=0$.`, a: t,
    s: ['Khoảng cách bằng khoảng cách từ một điểm bất kì của $(P)$ đến $(Q)$.', `$\\frac{|${d}-${am(e)}|}{\\sqrt{${n.map(x => x * x).join('+')}}}=\\frac{${k * t}}{${k}}=${t}$.`] };
});
cau(14, 'd14f', 'sa', 3, 'Mặt phẳng đi qua ba điểm trên trục', r => {
  const [x, y, z] = [r.nz(-4, 5), r.nz(-4, 5), r.nz(-4, 5)], M = r.ch([[1, 1], [1, 2], [2, 1], [2, -1]]), t = z * (1 - M[0] / x - M[1] / y); if (!Number.isInteger(t)) return null;
  return { p: { x, y, z, M }, q: O + `mặt phẳng $(P)$ cắt ba trục tại $A(${x};0;0)$, $B(0;${y};0)$, $C(0;0;${z})$. Điểm $M(${M[0]};${M[1]};c)$ thuộc $(P)$. Tìm $c$.`, a: t,
    s: [`Phương trình theo đoạn chắn: $\\frac{x}{${x}}+\\frac{y}{${y}}+\\frac{z}{${z}}=1$.`, `Thay $x=${M[0]}$, $y=${M[1]}$ được $z=${t}$.`] };
});

cau(15, 'd15a', 'mc', 1, 'Vectơ chỉ phương', r => {
  const M = D3(r), u = N3(r, 5), k = b(r); if (!k && u.some(x => !x)) return null; const ct = ['x', 'y', 'z'].map((x, i) => `\\frac{${tru(x, M[i])}}{${u[i]}}`).join('=');
  return { p: { u }, q: O + `đường thẳng ${k ? dt(M, u) : `$d:${ct}$`} có một vectơ chỉ phương là`, o: [u, M, [u[0], u[1], -u[2]], cg(u, M), nh(-1, M), [u[1], u[0], u[2]]].filter((x, i) => !i || ch(x, u).some(z => z)).map(x => `$\\vec u=${vt(x)}$`),
    s: [k ? `Lấy hệ số của $t$ ở từng dòng (dòng không có $t$ thì là $0$): $${vt(u)}$.` : `Lấy ba số ở mẫu: $${vt(u)}$.`, `Còn $${vt(M)}$ là tọa độ một điểm thuộc đường thẳng.`] };
});
cau(15, 'd15b', 'mc', 1, 'Viết phương trình đường thẳng qua hai điểm', r => {
  const A = D3(r), u = N3(r), B = cg(A, u), w = cg(A, B), o = (M, v) => `$${ts(M, v)}$`; if (w.every(x => !x)) return null;
  return { p: { A, B }, q: O + `phương trình tham số của đường thẳng đi qua $A${vt(A)}$ và $B${vt(B)}$ là`, o: [o(A, u), ...(A.some(x => x) ? [o(u, A)] : []), o(nh(-1, A), u), o(A, [u[0], u[1], -u[2]]), o(A, [-u[0], u[1], u[2]]), o([A[0], A[1], A[2] + 1], u), o(A, [u[0], u[1], u[2] + 1])],
    s: [`Vectơ chỉ phương $${V('AB')}=${vt(u)}$.`, `Đi qua $A${vt(A)}$: $${ts(A, u)}$`] };
});
cau(15, 'd15c', 'mc', 1, 'Điểm thuộc đường thẳng', r => {
  const M = D3(r), u = N3(r), t = r.nz(-2, 3), P = cg(M, nh(t, u));
  const sai = [[P[0] + 1, P[1], P[2]], [P[0], P[1] - 1, P[2]], [P[0], P[1], P[2] + 2], [P[0] - 1, P[1] + 1, P[2] - 1]].filter(Q => ch(tr(Q, M), u).some(x => x));
  return { p: { M, u }, q: O + `đường thẳng ${dt(M, u)} đi qua điểm nào dưới đây?`, o: [P, ...sai].map(x => `$${vt(x)}$`),
    s: ['Thay tọa độ từng điểm vào ba dòng, cả ba dòng phải cho cùng một giá trị $t$.', `Với $t=${t}$ ta được $${vt(P)}$.`] };
});
cau(15, 'd15d', 'tf', 2, 'Xét đường thẳng và mặt phẳng', r => {
  const M = D3(r, 3), u = N3(r), n = N3(r), k = vh(n, u), d = -vh(n, M) - r.i(-6, 6), [A, B, C] = [b(r), b(r), b(r)], t = r.nz(-2, 2), c0 = vh(n, M) + d; if (!k || c0 % k || !c0) return null; const t0 = -c0 / k, H = cg(M, nh(t0, u)), vg = ch(u, n).every(x => !x), Q = cg(M, nh(t, u));
  const Qb = B ? Q : [Q[0], Q[1], Q[2] + 1]; if (!B && !u[0] && !u[1]) return null;
  return { p: { M, u, n, d, A: A ? u : cg(u, [1, 0, 0]), B: Qb, C: C ? H : cg(H, [0, 1, 0]) }, q: O + `cho đường thẳng ${dt(M, u)} và mặt phẳng ${mpP(n, d)}.`, y: [
    [`$d$ có một vectơ chỉ phương là $${vt(A ? u : cg(u, [1, 0, 0]))}$.`, A, `Hệ số của $t$: $${vt(u)}$.`],
    [`Điểm $${vt(Qb)}$ thuộc $d$.`, B, B ? `Ứng với $t=${t}$.` : `Ba dòng không cho cùng một giá trị $t$.`],
    [`$d$ cắt $(P)$ tại $${vt(C ? H : cg(H, [0, 1, 0]))}$.`, C, `Thay $d$ vào $(P)$: $t=${t0}$, giao điểm $${vt(H)}$.`],
    ['$d$ vuông góc với $(P)$.', vg, vg ? `$\\vec u$ cùng phương với $\\vec n=${vt(n)}$.` : `$\\vec u=${vt(u)}$ không cùng phương với $\\vec n=${vt(n)}$.`]] };
});
cau(15, 'd15e', 'sa', 2, 'Giao điểm của đường thẳng và mặt phẳng', r => {
  const M = D3(r), u = N3(r), n = N3(r), k = vh(n, u), t = r.nz(-3, 3), H = cg(M, nh(t, u)), d = -vh(n, H); if (!k) return null;
  return { p: { M, u, n, d }, q: O + `đường thẳng ${dt(M, u)} cắt mặt phẳng ${mpP(n, d)} tại $H(a;b;c)$. Tính $a+b+c$.`, a: H[0] + H[1] + H[2],
    s: [`Thay $x,y,z$ theo $t$ vào $(P)$, giải được $t=${t}$.`, `$H${vt(H)}$ nên $a+b+c=${H[0] + H[1] + H[2]}$.`] };
});
cau(15, 'd15f', 'sa', 3, 'Vật chuyển động theo đường thẳng', r => {
  const [n, k] = dv(r), u = n.map(Math.abs), A = [r.i(0, 5), r.i(0, 5), r.i(0, 3)], t = r.i(3, 9), h = A[2] + u[2] * t, hoi = b(r);
  return { p: { A, u, h, hoi }, q: O + `một drone xuất phát từ $A${vt(A)}$, mỗi giây di chuyển theo vectơ $\\vec u=${vt(u)}$ (đơn vị mét). Khi drone đạt độ cao $z=${h}$ m thì ${hoi ? 'nó đã bay được bao nhiêu giây' : 'quãng đường nó đã bay là bao nhiêu mét'}?`, a: hoi ? t : t * k,
    s: [`Sau $t$ giây: $z=${A[2] ? A[2] + '+' : ''}${u[2] === 1 ? '' : u[2]}t=${h}\\Rightarrow t=${t}$.`, hoi ? `Drone đã bay $${t}$ giây.` : `Mỗi giây bay $|\\vec u|=${k}$ m nên quãng đường là $${t}\\cdot${k}=${t * k}$ m.`] };
});

const goc = c => Math.acos(Math.min(1, Math.max(0, c))) * 180 / Math.PI;
const CAP = [[[1, 0, 1], [0, 1, 1], 60], [[1, 1, 0], [1, 0, 1], 60], [[1, 0, 0], [1, 1, 0], 45], [[0, 1, 0], [0, 1, 1], 45], [[1, 2, 2], [2, 1, -2], 90], [[1, -1, 0], [0, 1, -1], 60], [[2, 1, 1], [1, 2, -1], 60], [[2, 2, 0], [0, 0, 3], 90], [[2, 1, 1], [1, -1, 2], 60], [[0, 0, 1], [1, 0, 1], 45]];
cau(16, 'd16a', 'mc', 2, 'Côsin góc giữa hai đường thẳng', r => {
  const [u, a] = dv(r), [v, c] = dv(r), t = vh(u, v); if (!t || Math.abs(t) === a * c) return null; const x = Math.abs(t);
  return { p: { u, v }, q: O + `cho hai đường thẳng $d_1,d_2$ có vectơ chỉ phương lần lượt là $\\vec u_1=${vt(u)}$ và $\\vec u_2=${vt(v)}$. Côsin của góc giữa $d_1$ và $d_2$ bằng`, o: [fr(x, a * c), fr(-x, a * c), fr(x + 1, a * c), fr(x, a + c), fr(x, a * c * 2)].map(z => `$${z}$`),
    s: [`$|\\vec u_1\\cdot\\vec u_2|=${x}$, $|\\vec u_1|=${a}$, $|\\vec u_2|=${c}$.`, `$\\cos(d_1,d_2)=\\frac{${x}}{${a}\\cdot${c}}=${fr(x, a * c)}$. Góc giữa hai đường thẳng không tù nên côsin không âm.`] };
});
cau(16, 'd16b', 'mc', 2, 'Góc giữa hai mặt phẳng', r => {
  const [u, v, g] = r.ch(CAP), i = b(r), n = nh(r.ch([1, -1]), u), m = nh(r.ch([1, -1]), v), d = r.i(-5, 5), e = r.i(-5, 5);
  return { p: { n, m }, q: O + `góc giữa hai mặt phẳng $(P):${mpT(...n, d)}=0$ và $(Q):${mpT(...m, e)}=0$ bằng`, o: [g, ...[30, 45, 60, 90].filter(x => x !== g)].map(x => `$${x}^\\circ$`),
    s: [`Hai pháp tuyến: $${vt(n)}$ và $${vt(m)}$.`, `$\\cos\\varphi=\\frac{|${vh(n, m)}|}{\\sqrt{${vh(n, n)}}\\cdot\\sqrt{${vh(m, m)}}}$, suy ra $\\varphi=${g}^\\circ$.`] };
});
cau(16, 'd16c', 'mc', 2, 'Góc giữa đường thẳng và mặt phẳng', r => {
  const [u, v, g] = r.ch(CAP), n = nh(r.ch([1, -1]), v), k = 90 - g;
  return { p: { u, n }, q: O + `đường thẳng $d$ có vectơ chỉ phương $\\vec u=${vt(u)}$, mặt phẳng $(P)$ có vectơ pháp tuyến $\\vec n=${vt(n)}$. Góc giữa $d$ và $(P)$ bằng`, o: [k, ...[0, 30, 45, 60, 90].filter(x => x !== k)].map(x => `$${x}^\\circ$`),
    s: [`Với đường thẳng và mặt phẳng, công thức cho **sin**: $\\sin\\varphi=\\frac{|\\vec u\\cdot\\vec n|}{|\\vec u||\\vec n|}=\\frac{${Math.abs(vh(u, n))}}{\\sqrt{${vh(u, u)}}\\cdot\\sqrt{${vh(n, n)}}}$.`, `Suy ra $\\varphi=${k}^\\circ$.`] };
});
cau(16, 'd16d', 'tf', 2, 'Xét góc trong không gian', r => {
  const [u, a] = dv(r), [n, c] = dv(r), t = Math.abs(vh(u, n)), [A, B, C] = [b(r), b(r), b(r)]; if (!t || t === a * c) return null;
  return { p: { u, n, A: A ? a : a * a, B: B ? t : t + 1, C }, q: O + `cho đường thẳng $d$ có vectơ chỉ phương $\\vec u=${vt(u)}$ và mặt phẳng $(P)$ có vectơ pháp tuyến $\\vec n=${vt(n)}$.`, y: [
    [`$|\\vec u|=${A ? a : a * a}$.`, A, `$\\sqrt{${u.map(x => x * x).join('+')}}=${a}$.`],
    [`$|\\vec u\\cdot\\vec n|=${B ? t : t + 1}$.`, B, `$\\vec u\\cdot\\vec n=${vh(u, n)}$.`],
    [`Gọi $\\varphi$ là góc giữa $d$ và $(P)$ thì $${C ? '\\sin' : '\\cos'}\\varphi=${fr(t, a * c)}$.`, C, `Góc giữa đường và mặt dùng sin: $\\sin\\varphi=${fr(t, a * c)}$.`],
    ['$d$ song song hoặc nằm trong $(P)$.', false, `$\\vec u\\cdot\\vec n=${vh(u, n)}\\neq0$ nên $d$ cắt $(P)$.`]] };
});
const gocS = (id, d, t1, t2, sin) => cau(16, id, 'sa', 2, d, r => {
  const u = N3(r), n = N3(r), t = Math.abs(vh(u, n)), c = t / len(u) / len(n), g = sin ? 90 - goc(c) : goc(c); if (c > .9999 || Math.abs(g % 1 - .5) < .02) return null;
  return { p: { u, n, sin }, q: O + t1(u, r) + t2(n, r) + ' Tính số đo góc giữa chúng (đơn vị độ, làm tròn đến hàng đơn vị).', a: Math.round(g),
    s: [`$${sin ? '\\sin' : '\\cos'}\\varphi=\\frac{|${vh(u, n)}|}{\\sqrt{${vh(u, u)}}\\cdot\\sqrt{${vh(n, n)}}}\\approx${so(tron(c, 4))}$.`, `Bấm máy: $\\varphi\\approx${Math.round(g)}^\\circ$.`] };
});
gocS('d16e', 'Tính số đo góc giữa đường thẳng và mặt phẳng', (u, r) => `cho đường thẳng ${dt(D3(r), u)} `, (n, r) => `và mặt phẳng ${mpP(n, r.i(-5, 5))}.`, true);
gocS('d16f', 'Tính số đo góc giữa hai mặt phẳng', (u, r) => `cho hai mặt phẳng $(P):${mpT(...u, r.i(-5, 5))}=0$ `, (n, r) => `và $(Q):${mpT(...n, r.i(-5, 5))}=0$.`, false);

const kt = (I, R2) => { const e = vh(I, I) - R2; let s = 'x^2+y^2+z^2'; I.forEach((x, i) => { if (x) s += (x > 0 ? '-' : '+') + Math.abs(2 * x) + 'xyz'[i]; }); return s + (e ? pm(e) : '') + '=0'; };
cau(17, 'd17a', 'mc', 1, 'Đọc tâm và bán kính', r => {
  const I = D3(r, 5), R = r.i(2, 7), o = (J, q) => `$I${vt(J)},\\ R=${q}$`; if (I.every(x => !x)) return null;
  return { p: { I, R }, q: O + `mặt cầu $(S):${cauPT(I, R * R)}$ có tâm và bán kính là`, o: [o(I, R), o(nh(-1, I), R), o(I, R * R), o(nh(-1, I), R * R)],
    s: [`Số trong ngoặc đổi dấu: tâm $I${vt(I)}$.`, `Vế phải là $R^2=${R * R}$ nên $R=${R}$.`] };
});
cau(17, 'd17b', 'mc', 1, 'Viết phương trình khi biết tâm và một điểm', r => {
  const I = D3(r), u = D3(r, 3), A = cg(I, u), q = vh(u, u); if (q < 2 || I.every(x => !x)) return null; const R = Math.sqrt(q);
  return { p: { I, A }, q: O + `mặt cầu tâm $I${vt(I)}$ và đi qua $A${vt(A)}$ có phương trình là`, o: [cauPT(I, q), cauPT(nh(-1, I), q), cauPT(I, Number.isInteger(R) ? R : q + 1), cauPT(I, 2 * q), cauPT(A, q)].map(x => `$${x}$`),
    s: [`$R^2=IA^2=${u.map(x => `${am(x)}^2`).join('+')}=${q}$.`, `Phương trình: $${cauPT(I, q)}$.`] };
});
cau(17, 'd17c', 'mc', 2, 'Tâm và bán kính từ dạng khai triển', r => {
  const I = D3(r), R = r.i(1, 6), o = (J, q) => `$I${vt(J)},\\ R=${q}$`; if (I.every(x => !x)) return null;
  return { p: { I, R, d: vh(I, I) - R * R }, q: O + `mặt cầu $(S):${kt(I, R * R)}$ có tâm và bán kính là`, o: [o(I, R), o(nh(-1, I), R), o(nh(2, I), R), o(I, R * R), o(I, R + 1)],
    s: [`Lấy hệ số của $x,y,z$ chia đôi rồi đổi dấu: $I${vt(I)}$.`, `$R=\\sqrt{${I.map(x => `${am(x)}^2`).join('+')}-${am(vh(I, I) - R * R)}}=${R}$.`] };
});
cau(17, 'd17d', 'tf', 2, 'Vị trí tương đối của mặt phẳng và mặt cầu', r => {
  const I = D3(r, 3), R = r.i(2, 6), [n, k] = dv(r), h = r.i(0, R + 2), d = h * k * r.ch([1, -1]) - vh(n, I), [A, B, C] = [b(r), b(r), b(r)], w = r.i(0, 2); if (I.every(x => !x)) return null;
  return { p: { I, R, n, d, A: A ? I : nh(-1, I), B: B ? R : R * R, C: C ? h : h + 1, w }, q: O + `cho mặt cầu $(S):${cauPT(I, R * R)}$ và mặt phẳng ${mpP(n, d)}.`, y: [
    [`Tâm của $(S)$ là $${vt(A ? I : nh(-1, I))}$.`, A, `Đổi dấu số trong ngoặc: $${vt(I)}$.`],
    [`Bán kính của $(S)$ bằng $${B ? R : R * R}$.`, B, `$R=\\sqrt{${R * R}}=${R}$.`],
    [`Khoảng cách từ tâm của $(S)$ đến $(P)$ bằng $${C ? h : h + 1}$.`, C, `$d=\\frac{${h * k}}{${k}}=${h}$.`],
    [['$(P)$ không cắt $(S)$ (không có điểm chung).', '$(P)$ tiếp xúc với $(S)$.', '$(P)$ cắt $(S)$ theo một đường tròn.'][w], w === (h > R ? 0 : h === R ? 1 : 2), `So sánh $d=${h}$ với $R=${R}$: ${h > R ? 'lớn hơn nên không có điểm chung' : h === R ? 'bằng nhau nên tiếp xúc' : 'nhỏ hơn nên cắt theo đường tròn'}.`]] };
});
cau(17, 'd17e', 'sa', 2, 'Mặt cầu tiếp xúc với mặt phẳng', r => {
  const I = D3(r), [n, k] = dv(r), R = r.i(1, 7), d = R * k * r.ch([1, -1]) - vh(n, I);
  return { p: { I, n, d }, q: O + `mặt cầu tâm $I${vt(I)}$ tiếp xúc với mặt phẳng ${mpP(n, d)}. Tính bán kính của mặt cầu.`, a: R,
    s: ['Tiếp xúc nghĩa là $R=d(I,(P))$.', `$R=\\frac{${R * k}}{${k}}=${R}$.`] };
});
cau(17, 'd17f', 'sa', 3, 'Bán kính đường tròn giao tuyến', r => {
  const I = D3(r, 3), [n, k] = dv(r), [h, c, R] = r.ch([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]), d = h * k * r.ch([1, -1]) - vh(n, I);
  return { p: { I, R, n, d }, q: O + `mặt phẳng ${mpP(n, d)} cắt mặt cầu $(S):${cauPT(I, R * R)}$ theo một đường tròn. Tính bán kính đường tròn đó.`, a: c,
    s: [`Tâm $I${vt(I)}$, $R=${R}$, $d(I,(P))=\\frac{${h * k}}{${k}}=${h}$.`, `$r=\\sqrt{R^2-d^2}=\\sqrt{${R * R}-${h * h}}=${c}$.`] };
});

// ---- Xác suất: giữ số nguyên theo phần trăm để không sai số
const pt = x => so(tron(x, 6)), ps = (a, c) => `$${fr(a, c)}$`;
cau(18, 'e18a', 'mc', 1, 'Công thức xác suất có điều kiện', r => {
  const B = 5 * r.i(4, 16), k = 10 * r.i(1, 9), AB = B * k / 100; if (AB % 1) return null;
  return { p: { B, AB }, q: `Cho hai biến cố $A$, $B$ có $P(B)=${pt(B / 100)}$ và $P(A\\cap B)=${pt(AB / 100)}$. Khi đó $P(A|B)$ bằng`, o: [k / 100, tron(AB * B / 1e4, 4), (B - AB) / 100, 1 - k / 100, (B + AB) / 100].map(x => `$${pt(x)}$`),
    s: ['$P(A|B)=\\frac{P(A\\cap B)}{P(B)}$.', `$=\\frac{${pt(AB / 100)}}{${pt(B / 100)}}=${pt(k / 100)}$.`] };
});
cau(18, 'e18b', 'mc', 1, 'Công thức nhân xác suất', r => {
  const B = r.i(2, 8), k = r.i(1, 9);
  return { p: { B, k }, q: `Cho $P(B)=${pt(B / 10)}$ và $P(A|B)=${pt(k / 10)}$. Khi đó $P(A\\cap B)$ bằng`, o: [B * k / 100, (B + k) / 10, Math.abs(B - k) / 10, (10 - k) * B / 100, tron(k / B, 2)].map(x => `$${pt(x)}$`),
    s: ['$P(A\\cap B)=P(B)\\cdot P(A|B)$.', `$=${pt(B / 10)}\\cdot${pt(k / 10)}=${pt(B * k / 100)}$.`] };
});
cau(18, 'e18c', 'mc', 2, 'Xác suất có điều kiện từ bảng số liệu', r => {
  const [a, c, d, e] = [r.i(5, 20), r.i(5, 20), r.i(5, 20), r.i(5, 20)], n = a + c + d + e;
  return { p: { a, c, d, e }, q: `Khảo sát học sinh về việc tham gia câu lạc bộ:<div class="cuon"><table class="gn"><tr><th></th><td>Có tham gia</td><td>Không tham gia</td></tr><tr><th>Nam</th><td>${a}</td><td>${c}</td></tr><tr><th>Nữ</th><td>${d}</td><td>${e}</td></tr></table></div>Chọn ngẫu nhiên một học sinh. Biết em đó là nam, xác suất em có tham gia câu lạc bộ là`, o: [ps(a, a + c), ps(a, a + d), ps(a, n), ps(a + c, n), ps(c, a + c)],
    s: [`Đã biết là nam nên chỉ xét dòng "Nam": có $${a}+${c}=${a + c}$ em.`, `Trong đó $${a}$ em tham gia, xác suất ${ps(a, a + c)}.`] };
});
cau(18, 'e18d', 'tf', 2, 'Xét xác suất có điều kiện và tính độc lập', r => {
  const a = r.i(2, 8), B = r.i(2, 8), dl = b(r), AB = dl ? a * B : 5 * r.i(1, 12), [x, y, z] = [b(r), b(r), b(r)]; if (AB > 10 * Math.min(a, B) - 5 || AB < 10 * (a + B) - 100 + 1 || (!dl && AB === a * B)) return null; if (AB % B || AB % a) return null; const kB = AB / B * 1, kA = AB / a, hop = 10 * a + 10 * B - AB;
  const sx = kB === 5 ? .4 : 1 - kB / 10, sy = tron(kA / 10 + .1, 2), sz = hop + 5 > 100 ? hop - 5 : hop + 5;
  return { p: { a, B, AB, x: x ? kB / 10 : sx, y: y ? kA / 10 : sy, z: z ? hop : sz }, q: `Cho hai biến cố $A$, $B$ có $P(A)=${pt(a / 10)}$, $P(B)=${pt(B / 10)}$ và $P(A\\cap B)=${pt(AB / 100)}$.`, y: [
    [`$P(A|B)=${pt(x ? kB / 10 : sx)}$.`, x, `$\\frac{${pt(AB / 100)}}{${pt(B / 10)}}=${pt(kB / 10)}$.`],
    [`$P(B|A)=${pt(y ? kA / 10 : sy)}$.`, y, `$\\frac{${pt(AB / 100)}}{${pt(a / 10)}}=${pt(kA / 10)}$.`],
    [`$P(A\\cup B)=${pt((z ? hop : sz) / 100)}$.`, z, `$P(A)+P(B)-P(A\\cap B)=${pt(hop / 100)}$.`],
    ['$A$ và $B$ là hai biến cố độc lập.', dl, `$P(A)\\cdot P(B)=${pt(a * B / 100)}$ ${dl ? 'bằng' : 'khác'} $P(A\\cap B)$.`]] };
});
cau(18, 'e18e', 'sa', 2, 'Rút hai lần không hoàn lại', r => {
  const d = r.i(3, 7), x = r.i(2, 6), n = d + x, k = b(r), v = k ? (d - 1) / (n - 1) : d / n * (d - 1) / (n - 1);
  return { p: { d, x, k }, q: `Hộp có $${d}$ viên bi đỏ và $${x}$ viên bi xanh. Lấy lần lượt hai viên, không trả lại. ${k ? 'Biết viên thứ nhất màu đỏ, xác suất viên thứ hai cũng màu đỏ' : 'Xác suất cả hai viên đều màu đỏ'} là bao nhiêu (làm tròn đến hàng phần trăm)?`, a: tron(v, 2),
    s: [`Sau khi lấy một viên đỏ, hộp còn $${n - 1}$ viên, trong đó $${d - 1}$ viên đỏ: xác suất $\\frac{${d - 1}}{${n - 1}}$.`, k ? `Kết quả: $${pt(tron(v, 2))}$.` : `Nhân với xác suất viên đầu đỏ $\\frac{${d}}{${n}}$: được $${pt(tron(v, 2))}$.`] };
});
cau(18, 'e18f', 'sa', 2, 'Gieo xúc xắc có điều kiện', r => {
  const s = r.i(4, 9), k = r.i(1, 6), L = []; for (let i = 1; i < 7; i++) for (let j = 1; j < 7; j++) if (i + j === s) L.push([i, j]); const t = L.filter(([i, j]) => i === k || j === k).length; if (!t || t === L.length) return null;
  return { p: { s, k }, q: `Gieo hai con xúc xắc cân đối. Biết tổng số chấm bằng $${s}$, tính xác suất có ít nhất một con xuất hiện mặt $${k}$ chấm (làm tròn đến hàng phần trăm).`, a: tron(t / L.length, 2),
    s: [`Tổng bằng $${s}$ có ${L.length} kết quả: ${L.map(([i, j]) => `$(${i};${j})$`).join(', ')}.`, `Có ${t} kết quả chứa mặt $${k}$: $\\frac{${t}}{${L.length}}\\approx${pt(tron(t / L.length, 2))}$.`] };
});

cau(19, 'e19a', 'mc', 1, 'Công thức xác suất toàn phần', r => {
  const B = r.i(2, 8), x = r.i(1, 9), y = r.i(1, 9); if (x === y) return null; const v = B * x + (10 - B) * y;
  return { p: { B, x, y }, q: `Cho $P(B)=${pt(B / 10)}$, $P(A|B)=${pt(x / 10)}$ và $P(A|\\overline{B})=${pt(y / 10)}$. Khi đó $P(A)$ bằng`, o: [v / 100, B * x / 100, (B * y + (10 - B) * x) / 100, (x + y) / 20, (v + 5) / 100].map(z => `$${pt(z)}$`),
    s: ['$P(A)=P(B)P(A|B)+P(\\overline B)P(A|\\overline B)$.', `$=${pt(B / 10)}\\cdot${pt(x / 10)}+${pt(1 - B / 10)}\\cdot${pt(y / 10)}=${pt(v / 100)}$.`] };
});
cau(19, 'e19b', 'mc', 2, 'Công thức Bayes', r => {
  const B = r.i(2, 8), x = r.i(1, 9), y = r.i(1, 9); if (x === y) return null; const v = B * x + (10 - B) * y;
  return { p: { B, x, y }, q: `Cho $P(B)=${pt(B / 10)}$, $P(A|B)=${pt(x / 10)}$ và $P(A|\\overline{B})=${pt(y / 10)}$. Khi đó $P(B|A)$ bằng`, o: [ps(B * x, v), ps((10 - B) * y, v), ps(B * x, 100), ps(v, 100), ps(x, x + y)],
    s: [`$P(A)=${pt(v / 100)}$ (xác suất toàn phần).`, `$P(B|A)=\\frac{P(B)P(A|B)}{P(A)}=\\frac{${pt(B * x / 100)}}{${pt(v / 100)}}=${fr(B * x, v)}$.`] };
});
cau(19, 'e19c', 'mc', 2, 'Xác suất toàn phần trong bài toán thực tế', r => {
  const m = 10 * r.i(3, 7), x = r.i(1, 5), y = r.i(1, 6); if (x === y || m === 50) return null; const v = m * x + (100 - m) * y;
  return { p: { m, x, y }, q: `Một nhà máy có hai dây chuyền. Dây chuyền I làm $${m}\\%$ sản phẩm với tỉ lệ lỗi $${x}\\%$; dây chuyền II làm phần còn lại với tỉ lệ lỗi $${y}\\%$. Lấy ngẫu nhiên một sản phẩm, xác suất nó bị lỗi là`, o: [v, (100 - m) * x + m * y, (x + y) * 50, (x + y) * 100, m * x].map(z => `$${so(tron(z / 100, 3))}\\%$`),
    s: [`$${pt(m / 100)}\\cdot${x}\\%+${pt(1 - m / 100)}\\cdot${y}\\%=${so(tron(v / 100, 3))}\\%$.`, 'Mỗi dây chuyền đóng góp theo đúng tỉ trọng sản phẩm của nó.'] };
});
cau(19, 'e19d', 'tf', 3, 'Hộp thư rác', r => {
  const B = r.i(2, 6), x = r.i(6, 9), y = r.i(1, 3), v = B * x + (10 - B) * y, [A, C, D, E] = [b(r), b(r), b(r), b(r)], by = tron(B * x / v, 2); if (Math.abs(by - x / 10) < .02) return null;
  return { p: { B, x, y, A: A ? 10 - B : B, C: C ? x : y, D: D ? v : v + 6, E: E ? by : x / 10 }, q: `Trong hộp thư, $${10 * B}\\%$ là thư rác. Từ "miễn phí" xuất hiện trong $${10 * x}\\%$ thư rác và trong $${10 * y}\\%$ thư thường. Chọn ngẫu nhiên một thư.`, y: [
    [`Xác suất chọn được thư thường là $${pt((A ? 10 - B : B) / 10)}$.`, A || B === 5, `$1-${pt(B / 10)}=${pt(1 - B / 10)}$.`],
    [`Biết thư đó là thư rác, xác suất có từ "miễn phí" là $${pt((C ? x : y) / 10)}$.`, C, `Đề cho: $${10 * x}\\%$ thư rác có từ này.`],
    [`Xác suất thư có từ "miễn phí" là $${pt((D ? v : v + 6) / 100)}$.`, D, `$${pt(B / 10)}\\cdot${pt(x / 10)}+${pt(1 - B / 10)}\\cdot${pt(y / 10)}=${pt(v / 100)}$.`],
    [`Biết thư có từ "miễn phí", xác suất nó là thư rác (làm tròn đến hàng phần trăm) là $${pt(E ? by : x / 10)}$.`, E, `Bayes: $\\frac{${pt(B * x / 100)}}{${pt(v / 100)}}\\approx${pt(by)}$.`]] };
});
cau(19, 'e19e', 'sa', 3, 'Xét nghiệm bệnh', r => {
  const m = r.i(1, 10), x = r.i(90, 99), y = r.i(1, 8), v = m * x / (m * x + (100 - m) * y);
  return { p: { m, x, y }, q: `Một bệnh có tỉ lệ mắc $${m}\\%$. Xét nghiệm cho kết quả dương tính với $${x}\\%$ người mắc bệnh và với $${y}\\%$ người không mắc bệnh. Một người có kết quả dương tính. Xác suất người đó thực sự mắc bệnh là bao nhiêu (làm tròn đến hàng phần trăm)?`, a: tron(v, 2),
    s: [`$P(\\text{dương tính})=${pt(m / 100)}\\cdot${pt(x / 100)}+${pt(1 - m / 100)}\\cdot${pt(y / 100)}=${pt((m * x + (100 - m) * y) / 1e4)}$.`, `Bayes: $\\frac{${pt(m * x / 1e4)}}{${pt((m * x + (100 - m) * y) / 1e4)}}\\approx${pt(tron(v, 2))}$.`] };
});
cau(19, 'e19f', 'sa', 2, 'Chuyển bi giữa hai hộp', r => {
  const [a, c, d, e] = [r.i(2, 6), r.i(2, 6), r.i(2, 6), r.i(2, 6)], n = a + c, m = d + e + 1, v = (a * (d + 1) + c * d) / n / m;
  return { p: { a, c, d, e }, q: `Hộp I có $${a}$ bi đỏ, $${c}$ bi xanh. Hộp II có $${d}$ bi đỏ, $${e}$ bi xanh. Lấy ngẫu nhiên một bi từ hộp I bỏ sang hộp II, rồi lấy một bi từ hộp II. Xác suất lấy được bi đỏ ở lần sau là bao nhiêu (làm tròn đến hàng phần trăm)?`, a: tron(v, 2),
    s: [`Bi chuyển sang là đỏ (xác suất $\\frac{${a}}{${n}}$): hộp II có $${d + 1}$ đỏ trong $${m}$ bi. Là xanh (xác suất $\\frac{${c}}{${n}}$): có $${d}$ đỏ trong $${m}$ bi.`, `$P=\\frac{${a}}{${n}}\\cdot\\frac{${d + 1}}{${m}}+\\frac{${c}}{${n}}\\cdot\\frac{${d}}{${m}}\\approx${pt(tron(v, 2))}$.`] };
});
}
