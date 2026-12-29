// Dạng thêm sau (cờ v2): vận dụng lớp 12. Đề có mã dưới 2000000 không dùng các dạng này để đề cũ, bài đã làm không đổi.
{
const V = x => T`\overrightarrow{${x}}`, D$ = a => a.map(x => `$${x}$`), O = 'Trong không gian $Oxyz$, ', tr = (a, c) => a.map((x, i) => x - c[i]), cg = (a, c) => a.map((x, i) => x + c[i]), D3 = (r, m = 4) => [r.i(-m, m), r.i(-m, m), r.i(-m, m)], mp = (n, d) => `$${mpT(...n, d)}=0$`;
cau2(1, 'n1a', 'sa', 3, 'Đếm số nguyên m để hàm bậc ba đồng biến', r => {
  const u = r.i(-4, 3), v = u + r.i(1, 5), a = u + v, c = -u * v; if (!a && !c) return null;
  return { p: { a, c }, q: `Có bao nhiêu số nguyên $m$ để hàm số $y=\\frac13x^3-mx^2+\\left(${poly([a, c], 'm')}\\right)x+1$ đồng biến trên $\\mathbb R$?`, a: v - u + 1, s: [`$y'=x^2-2mx+${poly([a, c], 'm').startsWith('-') ? `(${poly([a, c], 'm')})` : poly([a, c], 'm')}$, có hệ số $x^2$ dương.`, `Cần $\\Delta'=m^2-(${poly([a, c], 'm')})\\le0\\Leftrightarrow ${poly([1, -a, -c], 'm')}\\le0$.`, `Giải được $${u}\\le m\\le${v}$, có $${v - u + 1}$ số nguyên.`] };
});
cau2(1, 'n1b', 'sa', 3, 'Tìm m để hàm phân thức nghịch biến trên một khoảng', r => {
  const a = r.i(3, 30), k = r.i(-1, 3), L = []; for (let m = -6; m <= 6; m++) if (m * m < a && -m <= k) L.push(m); if (L.length < 2) return null;
  return { p: { a, k }, q: `Có bao nhiêu số nguyên $m$ để hàm số $y=\\frac{mx+${a}}{x+m}$ nghịch biến trên khoảng $(${k};+\\infty)$?`, a: L.length, s: [`$y'=\\frac{m^2-${a}}{(x+m)^2}$. Cần $m^2-${a}<0$.`, `Hàm số phải xác định trên cả khoảng nên $x=-m$ không được nằm trong $(${k};+\\infty)$: $-m\\le${k}\\Leftrightarrow m\\ge${-k}$.`, `Các số nguyên thỏa mãn chạy từ $${L[0]}$ đến $${L.at(-1)}$: có $${L.length}$ số.`] };
});
cau2(3, 'n3a', 'sa', 3, 'Đếm số đường tiệm cận khi tử và mẫu có nghiệm chung', r => {
  const p = r.i(-4, 4), k = r.i(0, 3); let u = r.i(-4, 4), v = r.i(-4, 4), b, c, n, g; if (k === 0) { u = p; if (v === p) return null; n = 2; } else if (k === 1) { if (u === v || u === p || v === p) return null; n = 3; } else if (k === 2) { v = u; n = 2; }
  if (k < 3) { b = -(u + v); c = u * v; g = k === 0 ? `Mẫu có nghiệm $x=${p}$ và $x=${v}$. Rút gọn được nhân tử $${tru('x', p)}$ nên chỉ $x=${v}$ là tiệm cận đứng.` : k === 1 ? `Mẫu có hai nghiệm $x=${u}$, $x=${v}$, tử khác $0$ tại đó: hai tiệm cận đứng.` : `Mẫu bằng $${u ? `(${tru('x', u)})` : 'x'}^2$, giới hạn tại $x=${u}$ là vô cực: một tiệm cận đứng.`; } else { b = r.i(-3, 3); c = b * b + r.i(1, 4); n = 1; g = `Mẫu có $\\Delta=${b * b - 4 * c}<0$ nên không có tiệm cận đứng.`; }
  return { p: { p, b, c }, q: `Đồ thị hàm số $y=\\frac{${tru('x', p)}}{${poly([1, b, c])}}$ có tất cả bao nhiêu đường tiệm cận đứng và ngang?`, a: n, s: ['Bậc tử nhỏ hơn bậc mẫu nên có một tiệm cận ngang $y=0$.', g, `Tổng cộng $${n}$ đường.`] };
});
cau2(3, 'n3b', 'sa', 3, 'Diện tích tam giác tạo bởi tiệm cận xiên và hai trục', r => {
  const c = r.nz(-4, 4), e = r.nz(-6, 6), a = e + c, d = r.nz(-5, 5), b = d + c * e;
  return { p: { a, b, c }, q: `Tiệm cận xiên của đồ thị hàm số $y=\\frac{${poly([1, a, b])}}{${poly([1, c])}}$ cùng hai trục tọa độ tạo thành một tam giác. Tính diện tích tam giác đó.`, a: e * e / 2, s: [`Chia tử cho mẫu: $y=${poly([1, e])}${d > 0 ? '+' : '-'}\\frac{${Math.abs(d)}}{${poly([1, c])}}$, tiệm cận xiên $y=${poly([1, e])}$.`, `Cắt $Ox$ tại $(${-e};0)$, cắt $Oy$ tại $(0;${e})$.`, `$S=\\frac12\\cdot${Math.abs(e)}\\cdot${Math.abs(e)}=${so(e * e / 2)}$.`] };
});
cau2(6, 'n6a', 'sa', 3, 'Lực căng dây của đèn treo bằng ba dây', r => {
  const [R, h, L] = r.ch([[3, 4, 5], [4, 3, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [8, 6, 10], [12, 5, 13]]), j = r.i(1, 6);
  return { p: { R, h, W: 3 * h * j }, q: `Một chiếc đèn nặng $${3 * h * j}$ N được treo bằng ba sợi dây dài bằng nhau và bằng $${L}$ dm. Ba đầu dây kia buộc vào ba điểm trên trần, cách đều nhau và cùng nằm trên một đường tròn bán kính $${R}$ dm có tâm ở ngay phía trên đèn. Tính lực căng của mỗi sợi dây (đơn vị: N).`, a: L * j, s: [`Đèn cách trần $h=\\sqrt{${L}^2-${R}^2}=${h}$ dm.`, `Tổng ba lực căng cân bằng với trọng lực. Phần nằm ngang triệt tiêu, mỗi dây góp phần thẳng đứng $T\\cdot\\frac{${h}}{${L}}$.`, `$3T\\cdot\\frac{${h}}{${L}}=${3 * h * j}\\Rightarrow T=${L * j}$ N.`] };
});
cau2(6, 'n6b', 'sa', 3, 'Tích vô hướng trong hình chóp có cạnh bên vuông góc đáy', r => {
  const a = r.i(2, 7), h = r.i(2, 8), [x, y, v, g] = r.ch([['SB', 'SC', a * a + h * h, 'SA^2+AB^2'], ['SC', 'AC', 2 * a * a, 'AC^2'], ['SB', 'CD', -a * a, '-AB^2'], ['SC', 'AB', a * a, 'AB^2'], ['SB', 'SD', h * h, 'SA^2'], ['SC', 'SA', h * h, 'SA^2'], ['SC', 'DA', -a * a, '-AD^2']]);
  return { p: { a, h, x, y }, q: `Cho hình chóp $S.ABCD$ có đáy là hình vuông cạnh $${a}$, $SA$ vuông góc với đáy và $SA=${h}$. Tính $${V(x)}\\cdot${V(y)}$.`, a: v, s: [`Tách theo ba vectơ đôi một vuông góc $${V('SA')}$, $${V('AB')}$, $${V('AD')}$: các tích của hai vectơ khác nhau đều bằng $0$.`, `Còn lại $${V(x)}\\cdot${V(y)}=${g}$.`, `Thay số: $${v}$.`] };
});
cau2(7, 'n7a', 'sa', 3, 'Tìm điểm trên trục cách đều hai điểm', r => {
  const A = D3(r, 6), B = D3(r, 6), k = r.i(0, 2), t = 'xyz'[k], T_ = ['Ox', 'Oy', 'Oz'][k], d = 2 * (B[k] - A[k]), n = vh(B, B) - vh(A, A); if (!d || n % d) return null; const v = n / d || 0; if (Math.abs(v) > 20) return null;
  return { p: { A, B, k }, q: O + `cho $A${vt(A)}$ và $B${vt(B)}$. Điểm $M$ thuộc trục $${T_}$ và cách đều $A$, $B$. Tìm ${['hoành độ', 'tung độ', 'cao độ'][k]} của $M$.`, a: v, s: [`Trên trục $${T_}$ chỉ có $${t}$ khác $0$, gọi giá trị đó là $${t}$.`, `$MA^2=MB^2\\Leftrightarrow ${t}^2${pm(-2 * A[k])}${t}+${vh(A, A)}=${t}^2${pm(-2 * B[k])}${t}+${vh(B, B)}$.`, `Rút gọn: $${so(d)}${t}=${so(n)}\\Rightarrow ${t}=${so(v)}$.`] };
});
cau2(7, 'n7b', 'sa', 3, 'Giá trị nhỏ nhất của MA² + MB²', r => {
  const A = D3(r, 5), B = D3(r, 5), k = r.i(0, 2), P_ = ['(Oyz)', '(Oxz)', '(Oxy)'][k], z = (A[k] + B[k]) / 2, u = tr(B, A), n = vh(u, u), v = 2 * z * z + n / 2; if (!n || !z) return null;
  return { p: { A, B, k }, q: O + `cho $A${vt(A)}$ và $B${vt(B)}$. Điểm $M$ di động trên mặt phẳng $${P_}$. Tính giá trị nhỏ nhất của $MA^2+MB^2$.`, a: v, s: [`Gọi $I$ là trung điểm $AB$: $I${vt(cg(A, B).map(x => x / 2))}$. Khi đó $MA^2+MB^2=2MI^2+\\frac{AB^2}{2}$.`, `$AB^2=${n}$ không đổi, nên cần $MI$ nhỏ nhất: $M$ là hình chiếu của $I$ lên $${P_}$, $MI=${so(Math.abs(z))}$.`, `Giá trị nhỏ nhất: $2\\cdot${so(z * z)}+${so(n / 2)}=${so(v)}$.`] };
});
cau2(7, 'n7c', 'mc', 3, 'Chân đường phân giác trong của tam giác', r => {
  const u1 = r.tron([1, 2, 2]).map(x => x * r.ch([1, -1])), v1 = r.tron([1, 2, 2]).map(x => x * r.ch([1, -1])), d = r.f() < .5, u = d ? u1 : u1.map(x => 2 * x), v = d ? v1.map(x => 2 * x) : v1, [m, n] = d ? [3, 6] : [6, 3], A = D3(r, 3), B = cg(A, u), C = cg(A, v), w = tr(C, B); if (Math.abs(vh(u, v)) === 18 || w.some(x => x % 3)) return null;
  const D = cg(B, w.map(x => x * m / 9)), E = cg(B, w.map(x => x * n / 9)), o = p => `D${vt(p)}`;
  return { p: { A, B, C }, q: O + `cho tam giác $ABC$ với $A${vt(A)}$, $B${vt(B)}$, $C${vt(C)}$. Gọi $D$ là chân đường phân giác trong kẻ từ $A$. Tọa độ của $D$ là`, o: D$([o(D), o(E), o(cg(B, C).map(x => x / 2)), o(tr(cg(B, C), D)), o(tr(cg(B, B), D)), o(cg(D, [1, 0, 0]))]), s: [`$AB=${m}$, $AC=${n}$.`, `Tính chất phân giác: $\\frac{DB}{DC}=\\frac{AB}{AC}=${fr(m, n)}$, nên $${V('BD')}=${fr(m, 9)}${V('BC')}$.`, `$${V('BC')}=${vt(w)}$, suy ra $D${vt(D)}$.`] };
});
cau2(9, 'n9a', 'sa', 3, 'Tìm tần số khi biết trung vị', r => {
  const w = r.ch([5, 10, 20]), g = r.i(1, 5) * 10, t = [r.i(3, 12), r.i(3, 14), r.i(6, 20), r.i(3, 12)], n = t.reduce((a, c) => a + c), k = n / 2 - t[0] - t[1]; if (k <= 0 || k >= t[2]) return null; const Me = g + 2 * w + k / t[2] * w; if (Math.abs(Me * 10 - Math.round(Me * 10)) > 1e-9) return null;
  const nh = [0, 1, 2, 3].map(i => [g + i * w, g + (i + 1) * w]);
  return { p: { nh, t, Me }, q: `Cho mẫu số liệu ghép nhóm, trong đó một tần số bị mờ và được ghi là $m$:${bangGN('Nhóm', nh, [t[0], '$m$', t[2], t[3]], 'Tần số')}Biết trung vị của mẫu số liệu bằng $${so(Me)}$. Tìm $m$.`, a: t[1], s: [`Trung vị $${so(Me)}$ thuộc nhóm $[${nh[2][0]};${nh[2][1]})$, có tần số $${t[2]}$. Cỡ mẫu là $m+${n - t[1]}$.`, `$${so(Me)}=${nh[2][0]}+\\frac{\\frac{m+${n - t[1]}}{2}-(${t[0]}+m)}{${t[2]}}\\cdot${w}$.`, `Suy ra $\\frac{m+${n - t[1]}}{2}-${t[0]}-m=${so(k)}\\Rightarrow m=${t[1]}$.`] };
});
const tk4 = (x, t) => { const n = t.reduce((a, c) => a + c), m = x.reduce((s, v, i) => s + v * t[i], 0) / n; return { n, m, v: x.reduce((s, v, i) => s + v * v * t[i], 0) / n - m * m }; };
cau2(10, 'n10a', 'sa', 3, 'Tìm tần số từ số trung bình rồi tính phương sai', r => {
  const w = r.ch([2, 4, 10]), g = r.i(0, 5) * w, t = [r.i(2, 9), r.i(2, 9), r.i(2, 9), r.i(2, 9)], nh = [0, 1, 2, 3].map(i => [g + i * w, g + (i + 1) * w]), x = nh.map(([a, c]) => (a + c) / 2), { n, m, v } = tk4(x, t); if (Math.abs(m * 10 - Math.round(m * 10)) > 1e-9 || Math.abs(m - x[2]) < 1e-9) return null;
  return { p: { x, t, m }, q: `Mẫu số liệu ghép nhóm sau có số trung bình bằng $${so(m)}$, tần số nhóm thứ ba chưa biết:${bangGN('Nhóm', nh, [t[0], t[1], '$m$', t[3]], 'Tần số')}Tính phương sai của mẫu số liệu (làm tròn đến hàng phần trăm).`, a: tron(v, 2), s: [`Giá trị đại diện: $${x.map(so).join(';\\ ')}$.`, `Từ số trung bình bằng $${so(m)}$ giải được $m=${t[2]}$, cỡ mẫu $n=${n}$.`, `$s^2=\\frac{1}{${n}}(${x.map((z, i) => `${t[i]}\\cdot${so(z)}^2`).join('+')})-${so(m)}^2\\approx${so(tron(v, 2))}$.`] };
});
cau2(10, 'n10b', 'sa', 3, 'Độ lệch chuẩn khi vừa tăng theo phần trăm vừa cộng thêm', r => {
  const s = r.i(10, 60) / 10, p = r.ch([5, 10, 15, 20, 25]), c = r.i(1, 8) / 2, g = r.f() < .5, v = tron(s * (1 + p / 100), 2);
  return { p: { s, p, c }, q: g ? `Lương tháng của nhân viên một công ty có độ lệch chuẩn $${so(s)}$ triệu đồng. Công ty tăng lương mỗi người $${p}\\%$, rồi cộng thêm cho mỗi người $${so(c)}$ triệu đồng. Độ lệch chuẩn mới là bao nhiêu triệu đồng (làm tròn đến hàng phần trăm)?` : `Giá các mặt hàng ở một cửa hàng có độ lệch chuẩn $${so(s)}$ chục nghìn đồng. Mọi mặt hàng cùng tăng giá $${p}\\%$ rồi cộng thêm $${so(c)}$ chục nghìn đồng phí. Tính độ lệch chuẩn mới theo chục nghìn đồng (làm tròn đến hàng phần trăm).`, a: v, s: [`Tăng $${p}\\%$ là nhân mọi giá trị với $${so(1 + p / 100)}$, độ lệch chuẩn cũng nhân với số đó.`, `Cộng thêm cùng một số chỉ dịch cả mẫu, độ lệch chuẩn không đổi.`, `$${so(s)}\\cdot${so(1 + p / 100)}\\approx${so(v)}$.`] };
});
cau2(10, 'n10c', 'tf', 3, 'So sánh hai lớp qua mẫu số liệu ghép nhóm', r => {
  const nh = [[5, 6], [6, 7], [7, 8], [8, 9]], x = nh.map(([a, c]) => (a + c) / 2), t = [0, 1, 2, 3].map(() => r.i(2, 14)), u = [0, 1, 2, 3].map(() => r.i(2, 14)), A = tk4(x, t), B = tk4(x, u), [c1, c2, c3, c4] = [0, 0, 0, 0].map(() => r.f() < .5); if (A.n !== 40 && A.n !== 30 && A.n !== 20 && A.n !== 25 || Math.abs(A.v - B.v) < .06) return null; const deu = A.v < B.v ? 'A' : 'B', kia = deu === 'A' ? 'B' : 'A', tb = tron(A.m, 2), ps = tron(B.v, 2);
  return { p: { x, t, u, tb: c2 ? tb : tron(tb + .3, 2), ps: c3 ? ps : tron(ps + .25, 2), R: c1 ? 4 : 3, noi: c4 ? deu : kia }, q: `Điểm trung bình môn Toán của học sinh hai lớp được cho trong bảng:${bangGN('Điểm', nh, t, 'Lớp A')}${bangGN('Điểm', nh, u, 'Lớp B')}`, y: [
    [`Khoảng biến thiên của mẫu số liệu lớp A bằng $${c1 ? 4 : 3}$.`, c1, 'Lấy đầu phải nhóm cuối trừ đầu trái nhóm đầu: $9-5=4$.'],
    [`Số trung bình của lớp A (làm tròn đến hàng phần trăm) bằng $${so(c2 ? tb : tron(tb + .3, 2))}$.`, c2, `$\\overline x_A\\approx${so(tb)}$.`],
    [`Phương sai của lớp B (làm tròn đến hàng phần trăm) bằng $${so(c3 ? ps : tron(ps + .25, 2))}$.`, c3, `$s_B^2\\approx${so(ps)}$.`],
    [`Xét theo độ lệch chuẩn, điểm của lớp ${c4 ? deu : kia} đồng đều hơn.`, c4, `$s_A\\approx${so(tron(Math.sqrt(A.v), 2))}$, $s_B\\approx${so(tron(Math.sqrt(B.v), 2))}$. Độ lệch chuẩn nhỏ hơn thì đồng đều hơn: lớp ${deu}.`]] };
});
cau2(11, 'n11a', 'sa', 3, 'Nguyên hàm của hàm số cho bởi hai công thức', r => {
  const a = r.nz(-4, 5), b = a - 1, c = r.i(-5, 5), k = r.i(2, 4), v = c + 1 + b + (k * k - 1) + a * (k - 1); if (!b) return null;
  return { p: { a, b, c, k }, q: `Cho hàm số $f(x)=\\begin{cases}${poly([2, a])}&\\text{khi }x\\ge1\\\\${poly([3, 0, b])}&\\text{khi }x<1\\end{cases}$ liên tục trên $\\mathbb R$. Gọi $F(x)$ là nguyên hàm của $f(x)$ thỏa mãn $F(0)=${c}$. Tính $F(${k})$.`, a: v, s: [`$F(${k})=F(0)+\\int_0^{${k}}f(x)dx$, tách tại $x=1$.`, `$\\int_0^1(${poly([3, 0, b])})dx=${1 + b}$ và $\\int_1^{${k}}(${poly([2, a])})dx=${k * k - 1 + a * (k - 1)}$.`, `$F(${k})=${c}${pm(1 + b)}${pm(k * k - 1 + a * (k - 1))}=${v}$.`] };
});
cau2(11, 'n11b', 'sa', 3, 'Tìm số lượng từ tốc độ tăng dạng k/(t+1)', r => {
  const k = r.i(2, 20) * 100, N0 = r.i(5, 30) * 100, h = r.i(3, 20), v = Math.round(N0 + k * Math.log(h + 1)); if (Math.abs((N0 + k * Math.log(h + 1)) % 1 - .5) < .02) return null;
  return { p: { k, N0, h }, q: `Một đàn vi khuẩn có số lượng $N(t)$ con sau $t$ giờ, với tốc độ tăng $N'(t)=\\frac{${k}}{t+1}$ (con/giờ). Lúc đầu có $${N0}$ con. Hỏi sau $${h}$ giờ có bao nhiêu con (làm tròn đến hàng đơn vị)?`, a: v, s: [`$N(t)=${k}\\ln(t+1)+C$, vì $t+1>0$.`, `$N(0)=${N0}\\Rightarrow C=${N0}$.`, `$N(${h})=${k}\\ln${h + 1}+${N0}\\approx${v}$.`] };
});
cau2(14, 'n14a', 'sa', 3, 'Mặt phẳng qua một điểm tạo tứ diện có thể tích nhỏ nhất', r => {
  const M = [r.i(1, 4), r.i(1, 4), r.i(1, 4)], v = 4.5 * M[0] * M[1] * M[2];
  return { p: { M }, q: O + `mặt phẳng $(P)$ đi qua $M${vt(M)}$ và cắt các tia $Ox$, $Oy$, $Oz$ lần lượt tại $A$, $B$, $C$ (khác $O$). Tính giá trị nhỏ nhất của thể tích khối tứ diện $OABC$.`, a: v, s: [`Gọi $A(a;0;0)$, $B(0;b;0)$, $C(0;0;c)$. Vì $M\\in(P)$: $\\frac{${M[0]}}{a}+\\frac{${M[1]}}{b}+\\frac{${M[2]}}{c}=1$.`, `Cô-si cho ba số: $1\\ge3\\sqrt[3]{\\frac{${M[0] * M[1] * M[2]}}{abc}}\\Rightarrow abc\\ge27\\cdot${M[0] * M[1] * M[2]}$.`, `$V=\\frac{abc}{6}\\ge\\frac{27\\cdot${M[0] * M[1] * M[2]}}{6}=${so(v)}$, xảy ra khi $a=${3 * M[0]}$, $b=${3 * M[1]}$, $c=${3 * M[2]}$.`] };
});
cau2(16, 'n16a', 'sa', 3, 'Góc giữa hai mặt bên của hình chóp', r => {
  const a = r.i(1, 6), h = r.i(1, 9), v = tron(a * a / (a * a + h * h), 2);
  return { p: { a, h }, q: `Cho hình chóp $S.ABCD$ có đáy là hình vuông cạnh $${a}$, $SA$ vuông góc với đáy và $SA=${h}$. Tính côsin của góc giữa hai mặt phẳng $(SBC)$ và $(SCD)$ (làm tròn đến hàng phần trăm).`, a: v, s: [`Gắn trục: $A(0;0;0)$, $B(${a};0;0)$, $D(0;${a};0)$, $S(0;0;${h})$, $C(${a};${a};0)$.`, `Pháp tuyến của $(SBC)$ là $(${h};0;${a})$, của $(SCD)$ là $(0;${h};${a})$.`, `$\\cos=\\frac{${a * a}}{${h * h}+${a * a}}\\approx${so(v)}$.`] };
});
cau2(18, 'n18a', 'sa', 3, 'Biết kết quả lần sau, tính xác suất lần trước', r => {
  const d = r.i(3, 9), x = r.i(2, 9), v = tron((d - 1) / (d + x - 1), 2);
  return { p: { d, x }, q: `Hộp có $${d}$ bi đỏ và $${x}$ bi xanh. Lấy lần lượt hai bi, không trả lại. Biết bi lấy lần thứ hai màu đỏ, tính xác suất để bi lấy lần thứ nhất cũng màu đỏ (làm tròn đến hàng phần trăm).`, a: v, s: [`$P(\\text{hai bi đỏ})=\\frac{${d}}{${d + x}}\\cdot\\frac{${d - 1}}{${d + x - 1}}$.`, `$P(\\text{lần hai đỏ})=\\frac{${d}}{${d + x}}\\cdot\\frac{${d - 1}}{${d + x - 1}}+\\frac{${x}}{${d + x}}\\cdot\\frac{${d}}{${d + x - 1}}=\\frac{${d}}{${d + x}}$.`, `Chia hai số: $\\frac{${d - 1}}{${d + x - 1}}\\approx${so(v)}$.`] };
});
cau2(18, 'n18b', 'sa', 3, 'Gieo hai xúc xắc, biết có ít nhất một mặt cho trước', r => {
  const m = r.i(1, 6), k = r.i(5, 10), A = [], B = []; for (let i = 1; i < 7; i++) for (let j = 1; j < 7; j++) if (i === m || j === m) { A.push([i, j]); if (i + j >= k) B.push([i, j]); } if (!B.length || B.length === A.length) return null; const v = tron(B.length / 11, 2);
  return { p: { m, k }, q: `Gieo đồng thời hai xúc xắc cân đối. Biết có ít nhất một xúc xắc ra mặt $${m}$ chấm, tính xác suất để tổng số chấm từ $${k}$ trở lên (làm tròn đến hàng phần trăm).`, a: v, s: [`Có $6+6-1=11$ kết quả có ít nhất một mặt $${m}$ chấm.`, `Trong đó tổng từ $${k}$ trở lên có $${B.length}$ kết quả: $${B.map(([i, j]) => `(${i};${j})`).join(',\\ ')}$.`, `Xác suất: $\\frac{${B.length}}{11}\\approx${so(v)}$.`] };
});
}
