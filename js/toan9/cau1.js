// Toán 9, bài 1 đến 10. Cùng khuôn với js/cau: cau(bài, mã, loại, mức, tên dạng, hàm sinh)
{
const c2 = (x, y) => `$(${so(x)};${so(y)})$`, S = (...a) => a, half = r => r.f() < .5;
// ---- Bài 1. Khái niệm phương trình và hệ hai phương trình bậc nhất hai ẩn
cau(1, 'h1a', 'mc', 1, 'Kiểm tra nghiệm của phương trình hai ẩn', r => {
  const a = r.nz(-4, 4), b = r.nz(-4, 4), x = r.i(-4, 4), y = r.i(-4, 4), c = a * x + b * y, sai = [[y, x], [x + 1, y], [x, y + 1], [x - 1, y], [x, y - 1], [x + 2, y + 1]].filter(([u, v]) => a * u + b * v !== c);
  return { p: { a, b, c }, q: `Cặp số nào dưới đây là nghiệm của phương trình $${pt2(a, b, c)}$?`, o: [c2(x, y), ...sai.map(v => c2(...v))], s: S(`Thay $x=${x}$, $y=${y}$ vào vế trái: $${so(a)}\\cdot${am(x)}${pm(b)}\\cdot${am(y)}=${c}$, bằng vế phải.`, 'Các cặp số còn lại cho kết quả khác vế phải.') };
});
cau(1, 'h1b', 'mc', 1, 'Kiểm tra nghiệm của hệ phương trình', r => {
  const a = r.nz(-3, 3), b = r.nz(-3, 3), d = r.nz(-3, 3), e = r.nz(-3, 3), x = r.i(-3, 4), y = r.i(-3, 4); if (a * e === b * d) return;
  const c = a * x + b * y, f = d * x + e * y, la = ([u, v]) => a * u + b * v === c && d * u + e * v === f, sai = [[x + b, y - a], [x + e, y - d], [y, x], [x + 1, y], [x, y - 1]].filter(v => !la(v));
  return { p: { a, b, c, d, e, f }, q: `Cặp số nào là nghiệm của hệ phương trình $${heT(pt2(a, b, c), pt2(d, e, f))}$?`, o: [c2(x, y), ...sai.map(v => c2(...v))], s: S(`Thay $x=${x}$, $y=${y}$: phương trình thứ nhất cho $${c}$, phương trình thứ hai cho $${f}$, cả hai đều đúng.`, 'Cặp số chỉ đúng với một phương trình thì chưa phải nghiệm của hệ.') };
});
cau(1, 'h1c', 'sa', 2, 'Tìm hệ số khi biết một nghiệm', r => {
  const x = r.nz(-4, 4), y = r.nz(-4, 4), b = r.nz(-5, 5), m = r.nz(-6, 6), c = m * x + b * y;
  return { p: { x, y, b, c }, q: `Biết cặp số ${c2(x, y)} là nghiệm của phương trình $mx${pm(b).replace(/^([+-])1$/, '$1')}y=${c}$. Tìm $m$.`, a: m, s: S(`Thay $x=${x}$, $y=${y}$: $m\\cdot${am(x)}${pm(b)}\\cdot${am(y)}=${c}$.`, `$${hs(x)}m=${c}-${am(b * y)}=${c - b * y}$, suy ra $m=${m}$.`) };
});
cau(1, 'h1d', 'tf', 2, 'Xét phương trình bậc nhất hai ẩn', r => {
  const a = r.i(2, 5), b = r.nz(-1, 1), x = r.nz(-3, 3), y = r.i(-4, 4), c = a * x + b * y, k = x + r.i(1, 3), yk = b * (c - a * k), [A, B, C, D] = [0, 0, 0, 0].map(() => half(r));
  return { p: { a, b, c, k, x, y, A, D }, q: `Cho phương trình $${pt2(a, b, c)}$.`, y: [
    yDS(A, `Cặp số ${c2(x, y)} là một nghiệm của phương trình.`, `Cặp số ${c2(x + 1, y)} là một nghiệm của phương trình.`, `Thay vào vế trái: cặp ${c2(x, y)} cho $${c}$, cặp ${c2(x + 1, y)} cho $${c + a}$.`),
    yDS(B, 'Phương trình có vô số nghiệm.', 'Phương trình chỉ có đúng một nghiệm.', 'Chọn $x$ tùy ý thì luôn tính được $y$, nên phương trình có vô số nghiệm.'),
    yDS(C, `Khi $x=${k}$ thì $y=${yk}$.`, `Khi $x=${k}$ thì $y=${yk + 1}$.`, `Thay $x=${k}$: $${b < 0 ? '-' : ''}y=${c}-${am(a * k)}=${c - a * k}$, nên $y=${yk}$.`),
    yDS(D, `Các nghiệm được biểu diễn bởi đường thẳng $y=${poly([-a * b, c * b])}$.`, `Các nghiệm được biểu diễn bởi đường thẳng $y=${poly([a * b, c * b])}$.`, `Chuyển vế: $y=${poly([-a * b, c * b])}$.`)] };
});
cau(1, 'h1e', 'mc', 2, 'Đường thẳng biểu diễn tập nghiệm', r => {
  const m = r.nz(-4, 4), n = r.nz(-6, 6), k = r.i(1, 3), L = [poly([m, n]), poly([-m, n]), poly([m, -n]), poly([-m, -n]), poly([n, m])];
  return { p: { m, n, k }, q: `Tập nghiệm của phương trình $${pt2(-m * k, k, n * k)}$ được biểu diễn bởi đường thẳng nào?`, o: L.map(x => `$y=${x}$`), s: S(`Giữ $${k === 1 ? '' : k}y$ ở vế trái, chuyển hạng tử chứa $x$ sang vế phải và đổi dấu.`, `${k === 1 ? 'Được' : `Chia hai vế cho $${k}$ được`} $y=${L[0]}$.`) };
});
// ---- Bài 2. Giải hệ
const he = (r, k = 4) => { for (; ;) { const a = r.nz(-k, k), b = r.nz(-k, k), d = r.nz(-k, k), e = r.nz(-k, k), x = r.i(-5, 5), y = r.i(-5, 5); if (a * e !== b * d && Math.abs(a * d) < 13) return { a, b, c: a * x + b * y, d, e, f: d * x + e * y, x, y, D: a * e - b * d }; } };
const giaiHe = h => { const u = h.d, v = h.a; return S(`Khử $x$: nhân phương trình đầu với $${u}$, phương trình sau với $${v}$ được $${heT(pt2(h.a * u, h.b * u, h.c * u), pt2(h.d * v, h.e * v, h.f * v))}$.`, `Trừ từng vế: $${hs(h.b * u - h.e * v)}y=${h.c * u - h.f * v}$, suy ra $y=${h.y}$.`, `Thay $y=${h.y}$ vào phương trình đầu: $${hs(h.a)}x=${h.c}-${am(h.b * h.y)}=${h.c - h.b * h.y}$, suy ra $x=${h.x}$.`); };
cau(2, 'h2a', 'mc', 1, 'Giải hệ phương trình', r => { const h = he(r, 3); return { p: h, q: `Nghiệm của hệ phương trình $${heT(pt2(h.a, h.b, h.c), pt2(h.d, h.e, h.f))}$ là`, o: [[h.x, h.y], [h.y, h.x], [-h.x, h.y], [h.x, -h.y], [h.x + 1, h.y - 1], [h.x - 1, h.y + 2]].map(v => c2(...v)), s: giaiHe(h) }; });
cau(2, 'h2b', 'sa', 2, 'Giải hệ rồi tính giá trị biểu thức', r => { const h = he(r), k = r.i(0, 2), T = ['x+y', 'x-y', '2x+y'][k]; return { p: { ...h, k }, q: `Gọi $(x;y)$ là nghiệm của hệ phương trình $${heT(pt2(h.a, h.b, h.c), pt2(h.d, h.e, h.f))}$. Tính $${T}$.`, a: [h.x + h.y, h.x - h.y, 2 * h.x + h.y][k], s: [...giaiHe(h), `Vậy $${T}=${[h.x + h.y, h.x - h.y, 2 * h.x + h.y][k]}$.`] }; });
cau(2, 'h2c', 'mc', 2, 'Số nghiệm của hệ phương trình', r => {
  const a = r.nz(-4, 4), b = r.nz(-4, 4), c = r.nz(-6, 6), k = r.ch([-3, -2, 2, 3]), t = r.i(0, 2), d = a * k, e = t === 2 ? -b * k : b * k, f = t === 0 ? c * k : c * k + r.nz(-4, 4), L = ['Hệ có vô số nghiệm', 'Hệ vô nghiệm', 'Hệ có một nghiệm duy nhất', 'Hệ có đúng hai nghiệm'];
  return { p: { a, b, c, d, e, f }, q: `Khẳng định nào đúng về hệ phương trình $${heT(pt2(a, b, c), pt2(d, e, f))}$?`, o: [L[t], ...L.filter((_, i) => i !== t)], s: S(`So sánh hệ số: $\\frac{${d}}{${a}}=${k}$, $\\frac{${e}}{${b}}=${fr(e, b)}$, $\\frac{${f}}{${c}}=${fr(f, c)}$.`, ['Ba tỉ số bằng nhau: hai phương trình là một, hệ có vô số nghiệm.', 'Hai tỉ số đầu bằng nhau nhưng khác tỉ số thứ ba: hai đường thẳng song song, hệ vô nghiệm.', 'Hai tỉ số đầu khác nhau: hai đường thẳng cắt nhau, hệ có một nghiệm duy nhất.'][t]) };
});
cau(2, 'h2d', 'tf', 2, 'Xét các bước giải hệ', r => {
  const b = r.i(1, 4), a = r.i(1, 3), d = r.i(1, 4), x = r.nz(-4, 5), y = r.nz(-4, 5), c = a * x + b * y, f = d * x - b * y, [A, B, C, D] = [0, 0, 0, 0].map(() => half(r)); if (!f) return;
  return { p: { a, b, c, d, f, A, B, C, D }, q: `Cho hệ phương trình $${heT(pt2(a, b, c), pt2(d, -b, f))}$.`, y: [
    yDS(A, `Cộng từng vế hai phương trình được $${a + d}x=${c + f}$.`, `Cộng từng vế hai phương trình được $${a + d}x=${c - f}$.`, `Hệ số của $y$ đối nhau nên cộng lại thì mất $y$: $${a + d}x=${c + f}$.`),
    yDS(B, `Hệ có nghiệm $x=${x}$.`, `Hệ có nghiệm $x=${-x}$.`, `$x=${c + f}:${a + d}=${x}$.`),
    yDS(C, `Tổng $x+y=${x + y}$.`, `Tổng $x+y=${x + y + 1}$.`, `Thay $x=${x}$ vào phương trình đầu được $y=${y}$, nên $x+y=${x + y}$.`),
    yDS(D, 'Hệ có một nghiệm duy nhất.', 'Hệ có vô số nghiệm.', `Vì $${a}\\cdot(${-b})\\ne${b}\\cdot${d}$ nên hai đường thẳng cắt nhau.`)] };
});
cau(2, 'h2e', 'sa', 3, 'Tìm đường thẳng đi qua hai điểm', r => {
  const a = r.nz(-4, 4), b = r.i(-6, 6), x1 = r.i(-3, 0), x2 = x1 + r.i(1, 4), k = half(r);
  return { p: { x1, y1: a * x1 + b, x2, y2: a * x2 + b, k }, q: `Đồ thị hàm số $y=ax+b$ đi qua hai điểm $A${c2(x1, a * x1 + b).slice(1)} và $B${c2(x2, a * x2 + b).slice(1)}. Tính $${k ? 'a+b' : 'a-b'}$.`, a: k ? a + b : a - b, s: S(`Thay tọa độ $A$, $B$ vào $y=ax+b$: $${heT(`${x1 ? hs(x1) + 'a+' : ''}b=${a * x1 + b}`, `${x2 ? hs(x2) + 'a+' : ''}b=${a * x2 + b}`)}$.`, `Trừ hai phương trình: $${hs(x2 - x1)}a=${a * (x2 - x1)}$, được $a=${a}$, từ đó $b=${b}$.`, `$${k ? 'a+b' : 'a-b'}=${k ? a + b : a - b}$.`) };
});
// ---- Bài 3. Giải bài toán bằng cách lập hệ
cau(3, 'h3a', 'mc', 1, 'Lập hệ phương trình từ đề bài', r => {
  const x = r.i(4, 9), y = r.i(10, 18), m = r.i(2, 5), n = r.i(2, 5), A = x + y, B = m * x + n * y; if (m === n) return;
  const H = (a, b) => `$${heT(a, b)}$`;
  return { p: { x, y, m, n, A, B }, q: `Một cây bút giá $x$ nghìn đồng, một quyển vở giá $y$ nghìn đồng. Mua 1 cây bút và 1 quyển vở hết ${A} nghìn đồng; mua ${m} cây bút và ${n} quyển vở hết ${B} nghìn đồng. Hệ phương trình nào đúng?`, o: [H(`x+y=${A}`, `${m}x+${n}y=${B}`), H(`x+y=${A}`, `${n}x+${m}y=${B}`), H(`x+y=${B}`, `${m}x+${n}y=${A}`), H(`x-y=${A}`, `${m}x+${n}y=${B}`), H(`x+y=${A}`, `${m}x-${n}y=${B}`)], s: S(`Lần mua thứ nhất: $x+y=${A}$.`, `Lần mua thứ hai: ${m} cây bút là $${m}x$, ${n} quyển vở là $${n}y$, tổng $${m}x+${n}y=${B}$.`) };
});
cau(3, 'h3b', 'sa', 2, 'Bài toán mua hàng', r => {
  const x = r.i(5, 15) * 5, y = r.i(3, 12) * 5, a = r.i(2, 4), b = r.i(1, 4), c = r.i(1, 4), d = r.i(2, 5); if (a * d === b * c || x === y) return; const A = a * x + b * y, B = c * x + d * y;
  return { p: { a, b, A, c, d, B }, q: `Mua ${a} vé người lớn và ${b} vé trẻ em hết ${A} nghìn đồng. Mua ${c} vé người lớn và ${d} vé trẻ em hết ${B} nghìn đồng. Một vé người lớn giá bao nhiêu nghìn đồng?`, a: x, s: S(`Gọi giá vé người lớn là $x$, vé trẻ em là $y$ (nghìn đồng). Ta có $${heT(pt2(a, b, A), pt2(c, d, B))}$.`, `Giải hệ được $x=${x}$, $y=${y}$.`, `Vé người lớn giá ${x} nghìn đồng.`) };
});
cau(3, 'h3c', 'sa', 3, 'Bài toán chuyển động', r => {
  const t = r.i(2, 4), v = r.i(7, 11) * 5, d = r.i(1, 3) * 5, s = t * (2 * v + d);
  return { p: { s, t, d }, q: `Hai xe khởi hành cùng lúc từ hai tỉnh cách nhau ${s} km, đi ngược chiều và gặp nhau sau ${t} giờ. Xe thứ nhất mỗi giờ đi nhanh hơn xe thứ hai ${d} km. Tính tốc độ của xe thứ nhất (km/h).`, a: v + d, s: S(`Gọi tốc độ xe thứ nhất là $x$, xe thứ hai là $y$ (km/h). Ta có $x-y=${d}$.`, `Sau ${t} giờ hai xe đi hết ${s} km: $${t}x+${t}y=${s}$, tức $x+y=${s / t}$.`, `Cộng hai phương trình: $2x=${s / t + d}$, nên $x=${v + d}$.`) };
});
cau(3, 'h3d', 'tf', 2, 'Bài toán tìm số có hai chữ số', r => {
  const a = r.i(1, 7), b = a + r.i(1, 9 - a), t = a + b, k = 9 * (b - a), [A, B, C, D] = [0, 0, 0, 0].map(() => half(r));
  return { p: { a, b, A, B, C, D }, q: `Một số có hai chữ số, tổng hai chữ số bằng ${t}. Đổi chỗ hai chữ số thì được số mới lớn hơn số cũ ${k}. Gọi $x$ là chữ số hàng chục, $y$ là chữ số hàng đơn vị.`, y: [
    yDS(A, `$x+y=${t}$.`, `$x-y=${t}$.`, `Tổng hai chữ số bằng ${t} nên $x+y=${t}$.`),
    yDS(B, 'Số ban đầu là $10x+y$.', 'Số ban đầu là $x+y$.', '$x$ chục và $y$ đơn vị là $10x+y$.'),
    yDS(C, `$y-x=${b - a}$.`, `$y-x=${k}$.`, `$(10y+x)-(10x+y)=${k}$, tức $9(y-x)=${k}$, nên $y-x=${b - a}$.`),
    yDS(D, `Số ban đầu là ${10 * a + b}.`, `Số ban đầu là ${10 * b + a}.`, `Giải hệ được $x=${a}$, $y=${b}$, số cần tìm là ${10 * a + b}.`)] };
});
cau(3, 'h3e', 'sa', 3, 'Bài toán phần trăm, năng suất', r => {
  const x = r.i(4, 9) * 100, y = r.i(3, 8) * 100, p = r.ch([10, 15, 20]), q = r.ch([5, 10, 15, 25]), N = x + y, M = x * (1 + p / 100) + y * (1 + q / 100); if (p === q || !Number.isInteger(M)) return;
  return { p: { N, M, pp: p, qq: q }, q: `Tháng đầu hai tổ làm được ${N} sản phẩm. Tháng sau tổ I vượt mức ${p}%, tổ II vượt mức ${q}% so với tháng đầu nên cả hai tổ làm được ${M} sản phẩm. Tháng đầu tổ I làm được bao nhiêu sản phẩm?`, a: x, s: S(`Gọi số sản phẩm tháng đầu của hai tổ là $x$, $y$: $x+y=${N}$.`, `Phần vượt mức: $${so(p / 100)}x+${so(q / 100)}y=${M}-${N}=${M - N}$.`, `Giải hệ được $x=${x}$, $y=${y}$.`) };
});
cau(3, 'h3f', 'mc', 2, 'Tìm hai số biết tổng và hiệu', r => {
  const x = r.i(20, 60), y = r.i(5, 19), t = x + y, h = x - y;
  return { p: { t, h }, q: `Lớp 9A có ${t} học sinh, số học sinh nam nhiều hơn số học sinh nữ ${h} bạn. Số học sinh nam và số học sinh nữ lần lượt là`, o: [[x, y], [y, x], [x + 1, y - 1], [x - 2, y + 2], [h, t - h]].map(v => `${v[0]} và ${v[1]}`), s: S(`Gọi số nam là $x$, số nữ là $y$: $${heT(`x+y=${t}`, `x-y=${h}`)}$.`, `Cộng hai phương trình: $2x=${t + h}$, $x=${x}$; từ đó $y=${y}$.`) };
});
// ---- Bài 4. Phương trình quy về bậc nhất
const nt = (a, b) => `(${poly([a, b])})`;
cau(4, 'h4a', 'mc', 1, 'Giải phương trình tích', r => {
  const a = r.i(1, 3), b = r.nz(-6, 6), c = r.nz(-5, 5), A = fr(-b, a), B = String(-c); if (b / a === c || b / a === -c) return;
  return { p: { a, b, c }, q: `Phương trình $${nt(a, b)}${nt(1, c)}=0$ có các nghiệm là`, o: [[A, B], [fr(b, a), B], [A, String(c)], [fr(b, a), String(c)], [String(-b), String(-c - 1)]].map(v => `$x=${v[0]}$ và $x=${v[1]}$`), s: S(`Tích bằng $0$ khi $${poly([a, b])}=0$ hoặc $${poly([1, c])}=0$.`, `Giải ra $x=${A}$ hoặc $x=${B}$.`) };
});
cau(4, 'h4b', 'mc', 1, 'Điều kiện xác định của phương trình chứa ẩn ở mẫu', r => {
  const a = r.nz(-6, 6), b = r.nz(-6, 6), c = r.i(2, 9); if (a === b || a === -b) return; const K = (u, v) => `$x\\ne${u}$ và $x\\ne${v}$`;
  return { p: { a, b }, q: `Điều kiện xác định của phương trình $\\frac{${c}}{${tru('x', a)}}+\\frac{x}{${tru('x', b)}}=1$ là`, o: [K(a, b), K(-a, -b), K(a, -b), K(-a, b), `$x\\ne${a}$`], s: S('Các mẫu phải khác $0$.', `$${tru('x', a)}\\ne0$ nên $x\\ne${a}$; $${tru('x', b)}\\ne0$ nên $x\\ne${b}$.`) };
});
cau(4, 'h4c', 'sa', 2, 'Giải phương trình chứa ẩn ở mẫu', r => {
  const a = r.i(2, 9), b = r.i(1, 8), u = r.nz(-5, 5), x = r.i(-9, 12); if (a === b || (a * (x - u)) % b || x === u) return; const v = x - b * (x - u) / a; if (!Number.isInteger(v) || v === x || v === u) return;
  return { p: { a, b, u, v }, q: `Giải phương trình $\\frac{${a}}{${tru('x', u)}}=\\frac{${b}}{${tru('x', v)}}$.`, a: x, s: S(`Điều kiện: $x\\ne${u}$, $x\\ne${v}$.`, `Nhân chéo: $${a}${ngoac('x', v).startsWith('(') ? ngoac('x', v) : 'x'}=${hs(b)}${ngoac('x', u).startsWith('(') ? ngoac('x', u) : 'x'}$.`, `$${hs(a - b)}x=${a * v - b * u}$, suy ra $x=${x}$ (thỏa mãn điều kiện).`) };
});
cau(4, 'h4d', 'tf', 2, 'Xét phương trình chứa ẩn ở mẫu', r => {
  const a = r.nz(-4, 4), n = r.nz(-5, 5); if (n === a || n === -a) return; const [A, B, C, D] = [0, 0, 0, 0].map(() => half(r)); // (x-a)(x-n)/(x-a) = 0
  return { p: { a, n, A, B, C, D }, q: `Cho phương trình $\\frac{${ngoac('x', a)}${ngoac('x', n)}}{${tru('x', a)}}=0$.`, y: [
    yDS(A, `Điều kiện xác định là $x\\ne${a}$.`, `Điều kiện xác định là $x\\ne${n}$.`, `Mẫu $${tru('x', a)}\\ne0$ nên $x\\ne${a}$.`),
    yDS(B, `$x=${n}$ là nghiệm của phương trình.`, `$x=${a}$ là nghiệm của phương trình.`, `Tử bằng $0$ tại $x=${a}$ và $x=${n}$, nhưng $x=${a}$ bị loại vì làm mẫu bằng $0$.`),
    yDS(C, 'Phương trình có đúng một nghiệm.', 'Phương trình có hai nghiệm.', `Chỉ còn $x=${n}$ thỏa mãn điều kiện.`),
    yDS(D, 'Giải xong phải đối chiếu với điều kiện xác định.', 'Giải xong không cần đối chiếu với điều kiện xác định.', 'Giá trị làm mẫu bằng $0$ phải loại đi.')] };
});
cau(4, 'h4e', 'sa', 2, 'Đưa về phương trình tích', r => {
  const a = r.nz(-5, 5), b = r.nz(-7, 7); if (a === b) return; // x(x-a) = b(x-a)
  return { p: { a, b }, q: `Tính tổng các nghiệm của phương trình $x${ngoac('x', a)}=${so(b)}${ngoac('x', a)}$.`, a: a + b, s: S(`Chuyển vế và đặt nhân tử chung: $${ngoac('x', a)}${ngoac('x', b)}=0$.`, `Nghiệm là $x=${a}$ và $x=${b}$. Nếu chia hai vế cho $${tru('x', a)}$ thì sẽ mất nghiệm $x=${a}$.`, `Tổng bằng $${a + b}$.`) };
});
// ---- Bài 5. Bất đẳng thức
cau(5, 'h5a', 'mc', 1, 'Tính chất của bất đẳng thức', r => {
  const k = r.i(2, 9), m = r.i(2, 9), n = r.i(2, 7);
  return { p: { k, m, n }, q: `Cho $a<b$. Trong các phép biến đổi với các số $${k}$, $${m}$, $${n}$ dưới đây, khẳng định nào đúng?`, o: r.tron([`$a+${k}<b+${k}$`, `$a-${k}<b-${k}$`, `$${m}a<${m}b$`, `$-${n}a>-${n}b$`]).slice(0, 1).concat([`$-${m}a<-${m}b$`, `$a-${k + 1}>b-${k + 1}$`, `$${n}a>${n}b$`, `$a+${m}>b+${m}$`]), s: S('Cộng hoặc trừ cùng một số: bất đẳng thức giữ chiều.', 'Nhân với số dương: giữ chiều. Nhân với số âm: đổi chiều.') };
});
cau(5, 'h5b', 'mc', 1, 'Viết bất đẳng thức từ lời nói', r => {
  const a = r.i(5, 90), [t, d, ten] = r.ch([['không nhỏ hơn', '\\ge', 'x'], ['không lớn hơn', '\\le', 'x'], ['ít nhất là', '\\ge', 'x'], ['nhiều nhất là', '\\le', 'x'], ['lớn hơn', '>', 'x'], ['nhỏ hơn', '<', 'x']]);
  return { p: { a, d, t }, q: `"Số $x$ ${t} ${a}" được viết là`, o: [d, ...['\\ge', '\\le', '>', '<'].filter(z => z !== d)].map(z => `$x${z} ${a}$`), s: S(`"${t[0].toUpperCase() + t.slice(1)}" ứng với dấu $${d}$.`, '"Không nhỏ hơn" và "ít nhất" là lớn hơn hoặc bằng; "không lớn hơn" và "nhiều nhất" là nhỏ hơn hoặc bằng.') };
});
cau(5, 'h5c', 'tf', 2, 'Xét các bất đẳng thức', r => {
  const k = r.i(2, 8), m = r.i(2, 6), n = r.i(2, 6), c = r.i(1, 9), [A, B, C, D] = [0, 0, 0, 0].map(() => half(r));
  return { p: { k, m, n, c, A, B, C, D }, q: `Cho hai số $a$, $b$ thỏa mãn $a>b$. Xét các phép biến đổi với $${k}$, $-${m}$, $${n}$ và $${c}$.`, y: [
    yDS(A, `$a+${k}>b+${k}$.`, `$a-${k}<b-${k}$.`, 'Cộng, trừ cùng một số thì giữ chiều.'), yDS(B, `$-${m}a<-${m}b$.`, `$-${m}a>-${m}b$.`, 'Nhân với số âm thì đổi chiều.'),
    yDS(C, `$${n}a+${c}>${n}b+${c}$.`, `$${n}a+${c}<${n}b+${c}$.`, `Nhân với $${n}>0$ giữ chiều, cộng $${c}$ cũng giữ chiều.`), yDS(D, `$${c}-a<${c}-b$.`, `$${c}-a>${c}-b$.`, `$-a<-b$ nên $${c}-a<${c}-b$.`)] };
});
cau(5, 'h5d', 'mc', 2, 'Suy ra quan hệ giữa hai số', r => {
  const m = r.nz(-7, 7), c = r.i(1, 9), lon = half(r); if (Math.abs(m) < 2) return; const d = lon ? '>' : '<', kq = (m > 0) === lon ? '>' : '<';
  return { p: { m, lon }, q: `Biết $${m}a+${c}${d}${m}b+${c}$. So sánh $a$ và $b$.`, o: [kq, kq === '>' ? '<' : '>', '=', '\\ge'].map(z => `$a${z} b$`).slice(0, 3).concat('Không so sánh được'), s: S(`Trừ hai vế cho $${c}$: $${m}a${d}${m}b$.`, `Chia hai vế cho $${m}$ là số ${m > 0 ? 'dương nên giữ' : 'âm nên đổi'} chiều: $a${kq}b$.`) };
});
cau(5, 'h5e', 'sa', 2, 'Tìm giá trị lớn nhất, nhỏ nhất bằng bất đẳng thức', r => {
  const k = r.i(-4, 8), m = r.nz(-5, 5), c = r.i(-9, 9); if (Math.abs(m) < 2) return; const nho = m > 0;
  return { p: { k, m, c, nho }, q: `Cho $a\\ge${k}$. Giá trị ${nho ? 'nhỏ nhất' : 'lớn nhất'} của biểu thức $${poly([m, c], 'a')}$ bằng bao nhiêu?`, a: m * k + c, s: S(`Từ $a\\ge${k}$, nhân hai vế với $${m}$ ${nho ? 'giữ chiều' : 'đổi chiều'}: $${m}a${nho ? '\\ge' : '\\le'}${m * k}$.`, `Cộng $${am(c)}$: $${poly([m, c], 'a')}${nho ? '\\ge' : '\\le'}${m * k + c}$. Dấu bằng khi $a=${k}$.`) };
});
// ---- Bài 6. Bất phương trình bậc nhất một ẩn
const DAO = { '<': '>', '>': '<', '\\le': '\\ge', '\\ge': '\\le' };
cau(6, 'h6a', 'mc', 1, 'Giải bất phương trình bậc nhất', r => {
  const a = r.nz(-5, 5), x = r.nz(-6, 6), d = r.ch(['<', '>', '\\le', '\\ge']); if (Math.abs(a) < 2) return; const k = a > 0 ? d : DAO[d], L = [`$x${k} ${x}$`, `$x${DAO[k]} ${x}$`, `$x${k} ${-x}$`, `$x${DAO[k]} ${-x}$`];
  return { p: { a, x, d }, q: `Nghiệm của bất phương trình $${poly([a, -a * x])}${d} 0$ là`, o: L, s: S(`Chuyển vế: $${a}x${d} ${a * x}$.`, `Chia hai vế cho $${a}$ ${a > 0 ? '(số dương, giữ chiều)' : '(số âm, đổi chiều)'}: $x${k} ${x}$.`) };
});
cau(6, 'h6b', 'mc', 1, 'Kiểm tra nghiệm của bất phương trình', r => {
  const a = r.i(2, 5), x = r.i(-4, 5), b = r.i(-9, 9), c = a * x + b + r.i(0, a - 1); // ax + b > c, nghiệm nguyên từ x+1
  return { p: { a, b, c }, q: `Số nào là nghiệm của bất phương trình $${poly([a, b])}>${c}$?`, o: [x + 1 + r.i(0, 2), x, x - 1, x - 2, x - 3].map(v => `$x=${v}$`), s: S(`$${a}x>${c - b}$, tức $x>${fr(c - b, a)}$.`, 'Chọn số lớn hơn giá trị này.') };
});
cau(6, 'h6c', 'sa', 2, 'Tìm nghiệm nguyên lớn nhất, nhỏ nhất', r => {
  const a = r.i(3, 7), c = r.i(1, 2), b = r.i(-9, 9), d = r.i(-5, 20), k = a - c, v = (d - b) / k, lon = half(r); if (Number.isInteger(v)) return; const kq = lon ? Math.floor(v) : Math.ceil(v);
  return { p: { a, b, c, d, lon }, q: `Tìm số nguyên $x$ ${lon ? 'lớn nhất' : 'nhỏ nhất'} thỏa mãn $${poly([a, b])}${lon ? '<' : '>'}${poly([c, d])}$.`, a: kq, s: S(`Chuyển vế: $${a}x-${c === 1 ? '' : c}x${lon ? '<' : '>'}${d}-${am(b)}$, tức $${hs(k)}x${lon ? '<' : '>'}${d - b}$.`, `$x${lon ? '<' : '>'}${fr(d - b, k)}\\approx${so(tron(v, 2))}$.`, `Số nguyên ${lon ? 'lớn nhất' : 'nhỏ nhất'} là $${kq}$.`) };
});
cau(6, 'h6d', 'tf', 2, 'Xét một bất phương trình', r => {
  const a = r.i(2, 5), x = r.nz(-5, 5), b = a * x, [A, B, C, D] = [0, 0, 0, 0].map(() => half(r)); // b - ax >= 0 -> x <= b/a
  return { p: { a, x, b, A, B, C, D }, q: `Cho bất phương trình $${so(b)}-${a}x\\ge0$.`, y: [
    yDS(A, 'Đây là bất phương trình bậc nhất một ẩn.', 'Đây không phải bất phương trình bậc nhất một ẩn.', `Có dạng $ax+b\\ge0$ với $a=-${a}\\ne0$.`), yDS(B, `Chuyển vế được $-${a}x\\ge${-b}$.`, `Chuyển vế được $-${a}x\\ge${b}$.`, `Chuyển $${so(b)}$ sang vế phải phải đổi dấu: $-${a}x\\ge${-b}$.`),
    yDS(C, `Nghiệm là $x\\le${x}$.`, `Nghiệm là $x\\ge${x}$.`, `Chia hai vế cho $-${a}$ phải đổi chiều: $x\\le${x}$.`), yDS(D, `$x=${x - 2}$ là một nghiệm.`, `$x=${x + 2}$ là một nghiệm.`, `Nghiệm gồm các số không lớn hơn $${x}$.`)] };
});
cau(6, 'h6e', 'sa', 3, 'Bài toán thực tế dẫn đến bất phương trình', r => {
  const k = r.i(0, 1); if (k) { const mo = r.i(10, 15), km = r.i(11, 16), T = r.i(120, 300), n = Math.floor((T - mo) / km); return { p: { mo, km, T }, q: `Một hãng taxi tính ${mo} nghìn đồng phí mở cửa và ${km} nghìn đồng cho mỗi ki lô mét. Với ${T} nghìn đồng, khách đi được nhiều nhất bao nhiêu ki lô mét (số nguyên)?`, a: n, s: S(`Gọi quãng đường là $x$ (km). Số tiền là $${mo}+${km}x$.`, `$${mo}+${km}x\\le${T}$, tức $x\\le${fr(T - mo, km)}\\approx${so(tron((T - mo) / km, 2))}$.`, `Nhiều nhất ${n} km.`) }; }
  const co = r.i(100, 400), th = r.i(20, 60), T = co + r.i(5, 14) * 100, n = Math.ceil((T - co) / th); return { p: { mo: -co, km: th, T: -T, it: 1, co, th, M: T }, q: `Bạn An đã có ${co} nghìn đồng và mỗi tuần để dành thêm ${th} nghìn đồng để mua một chiếc xe đạp giá ${T} nghìn đồng. Cần ít nhất bao nhiêu tuần để đủ tiền?`, a: n, s: S(`Gọi số tuần là $x$. Cần $${co}+${th}x\\ge${T}$.`, `$x\\ge${fr(T - co, th)}\\approx${so(tron((T - co) / th, 2))}$.`, `Cần ít nhất ${n} tuần.`) };
});
// ---- Bài 7. Căn bậc hai, căn thức bậc hai
cau(7, 'h7a', 'mc', 1, 'Tìm các căn bậc hai của một số', r => { const a = r.i(3, 15), d = r.f() < .4, n = d ? a * a / 100 : a * a, k = d ? a / 10 : a; return { p: { n }, q: `Các căn bậc hai của $${so(n)}$ là`, o: [`$${so(k)}$ và $-${so(k)}$`, `chỉ $${so(k)}$`, `chỉ $-${so(k)}$`, `$${so(n / 2)}$ và $-${so(n / 2)}$`, `$${so(n * n)}$`], s: S(`$${so(k)}^2=${so(n)}$ và $(-${so(k)})^2=${so(n)}$.`, `Số dương có hai căn bậc hai đối nhau. Kí hiệu $\\sqrt{${so(n)}}$ chỉ căn bậc hai không âm là $${so(k)}$.`) }; });
cau(7, 'h7b', 'mc', 1, 'Điều kiện xác định của căn thức', r => { const a = r.nz(-5, 5), x = r.nz(-6, 6); if (Math.abs(a) < 2) return; const k = a > 0 ? '\\ge' : '\\le', n = a > 0 ? '\\le' : '\\ge'; return { p: { a, x }, q: `Điều kiện xác định của $\\sqrt{${poly([a, -a * x])}}$ là`, o: [`$x${k} ${x}$`, `$x${n} ${x}$`, `$x${k} ${-x}$`, `$x${n} ${-x}$`, `$x\\ne${x}$`], s: S(`Biểu thức dưới căn phải không âm: $${poly([a, -a * x])}\\ge0$.`, `$${a}x\\ge${a * x}$, ${a > 0 ? 'chia cho số dương giữ chiều' : 'chia cho số âm đổi chiều'}: $x${k} ${x}$.`) }; });
cau(7, 'h7c', 'mc', 2, 'Rút gọn căn của một bình phương', r => { const b = r.ch([2, 3, 5, 6, 7, 10, 11]), a = r.i(1, 5), am_ = a < Math.sqrt(b); return { p: { a, b }, q: `Giá trị của $\\sqrt{(${a}-\\sqrt{${b}})^2}$ bằng`, o: am_ ? [`$\\sqrt{${b}}-${a}$`, `$${a}-\\sqrt{${b}}$`, `$${a}+\\sqrt{${b}}$`, `$-${a}-\\sqrt{${b}}$`] : [`$${a}-\\sqrt{${b}}$`, `$\\sqrt{${b}}-${a}$`, `$${a}+\\sqrt{${b}}$`, `$-${a}-\\sqrt{${b}}$`], s: S(`$\\sqrt{A^2}=|A|$ nên biểu thức bằng $|${a}-\\sqrt{${b}}|$.`, `$${a}=\\sqrt{${a * a}}${am_ ? '<' : '>'}\\sqrt{${b}}$, nên $|${a}-\\sqrt{${b}}|=${am_ ? `\\sqrt{${b}}-${a}` : `${a}-\\sqrt{${b}}`}$.`) }; });
cau(7, 'h7d', 'sa', 1, 'Tính giá trị biểu thức có căn bậc hai', r => { const a = r.i(2, 13), b = r.i(2, 13), k = r.i(2, 4), t = half(r); return { p: { a, b, k, t }, q: `Tính $${k}\\sqrt{${a * a}}${t ? '+' : '-'}\\sqrt{${b * b}}$.`, a: k * a + (t ? b : -b), s: S(`$\\sqrt{${a * a}}=${a}$, $\\sqrt{${b * b}}=${b}$.`, `Kết quả: $${k}\\cdot${a}${t ? '+' : '-'}${b}=${k * a + (t ? b : -b)}$.`) }; });
cau(7, 'h7e', 'tf', 2, 'Xét các khẳng định về căn bậc hai', r => { const a = r.i(2, 12), b = r.i(2, 9), c = r.i(2, 9), d = r.i(2, 9), [A, B, C, D] = [0, 0, 0, 0].map(() => half(r)); return { p: { a, b, c, d, A, B, C, D }, q: `Xét các khẳng định về $\\sqrt{${a * a}}$, $\\sqrt{(-${b})^2}$, số $-${c * c}$ và $\\sqrt{x-${d}}$.`, y: [
  yDS(A, `$\\sqrt{${a * a}}=${a}$.`, `$\\sqrt{${a * a}}=\\pm${a}$.`, 'Kí hiệu $\\sqrt{\\ \\ }$ chỉ lấy giá trị không âm.'), yDS(B, `$\\sqrt{(-${b})^2}=${b}$.`, `$\\sqrt{(-${b})^2}=-${b}$.`, `$\\sqrt{A^2}=|A|$, ở đây $|-${b}|=${b}$.`),
  yDS(C, `Số $-${c * c}$ không có căn bậc hai.`, `Số $-${c * c}$ có căn bậc hai là $-${c}$.`, 'Bình phương của mọi số đều không âm nên số âm không có căn bậc hai.'), yDS(D, `$\\sqrt{x-${d}}$ xác định khi $x\\ge${d}$.`, `$\\sqrt{x-${d}}$ xác định khi $x\\ge-${d}$.`, `Cần $x-${d}\\ge0$.`)] }; });
cau(7, 'h7f', 'sa', 2, 'Tính giá trị căn thức tại một giá trị của biến', r => { const a = r.nz(-6, 6), x = r.nz(-9, 9); if (!(x + a)) return; return { p: { a, x }, q: `Tính giá trị của $\\sqrt{${poly([1, 2 * a, a * a])}}$ tại $x=${x}$.`, a: Math.abs(x + a), s: S(`$${poly([1, 2 * a, a * a])}=(${poly([1, a])})^2$ nên căn thức bằng $|${poly([1, a])}|$.`, `Tại $x=${x}$: $|${x + a}|=${Math.abs(x + a)}$.`) }; });
// ---- Bài 8. Khai căn với phép nhân, chia
cau(8, 'h8a', 'mc', 1, 'Nhân hai căn bậc hai', r => { const k = r.ch([2, 3, 5, 6, 7]), m = r.i(1, 4), n = r.i(1, 4), a = k * m * m, b = k * n * n; if (a === b || cp(a)) return; const v = k * m * n; return { p: { a, b }, q: `Giá trị của $\\sqrt{${a}}\\cdot\\sqrt{${b}}$ bằng`, o: [v, a + b, a * b, v + k, 2 * v].map(x => `$${x}$`), s: S(`$\\sqrt{${a}}\\cdot\\sqrt{${b}}=\\sqrt{${a}\\cdot${b}}=\\sqrt{${a * b}}$.`, `$\\sqrt{${a * b}}=${v}$ vì $${v}^2=${a * b}$.`) }; });
cau(8, 'h8b', 'mc', 1, 'Chia hai căn bậc hai', r => { const k = r.ch([2, 3, 5, 6, 7]), v = r.i(2, 7), a = k * v * v; return { p: { a, k }, q: `Giá trị của $\\frac{\\sqrt{${a}}}{\\sqrt{${k}}}$ bằng`, o: [v, v * v, a - k, v + 1, k * v].map(x => `$${x}$`), s: S(`$\\frac{\\sqrt{${a}}}{\\sqrt{${k}}}=\\sqrt{\\frac{${a}}{${k}}}=\\sqrt{${v * v}}=${v}$.`) }; });
cau(8, 'h8c', 'sa', 2, 'Khai căn hiệu hai bình phương', r => { const [x, y, z] = r.ch([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]), k = r.i(1, 4), c = z * k, b = (half(r) ? x : y) * k, kq = Math.sqrt(c * c - b * b); return { p: { c, b }, q: `Tính $\\sqrt{${c}^2-${b}^2}$.`, a: kq, s: S(`$${c}^2-${b}^2=(${c}-${b})(${c}+${b})=${c - b}\\cdot${c + b}=${c * c - b * b}$.`, `$\\sqrt{${c * c - b * b}}=${kq}$. Không được tính $${c}-${b}$.`) }; });
cau(8, 'h8d', 'tf', 2, 'Xét các phép tính với căn', r => { const a = r.ch([2, 3, 5, 7]), m = r.i(2, 5), b = r.i(2, 9), c = r.i(2, 9), d = r.ch([3, 4, 6, 8]), [A, B, C, D] = [0, 0, 0, 0].map(() => half(r)); return { p: { a, m, b, c, d, A, B, C, D }, q: `Xét các phép tính với $\\sqrt{${a}}$, $\\sqrt{${b * b}}$, $\\sqrt{${c * c}}$ và $\\sqrt{${d * d}x^2}$.`, y: [
  yDS(A, `$\\sqrt{${a}}\\cdot\\sqrt{${a * m * m}}=${a * m}$.`, `$\\sqrt{${a}}\\cdot\\sqrt{${a * m * m}}=${a * m * m}$.`, `$\\sqrt{${a * a * m * m}}=${a * m}$.`), yDS(B, `$\\sqrt{\\frac{${b * b}}{${(b + 1) ** 2}}}=\\frac{${b}}{${b + 1}}$.`, `$\\sqrt{\\frac{${b * b}}{${(b + 1) ** 2}}}=\\frac{${b * b}}{${b + 1}}$.`, 'Khai căn tử và mẫu riêng.'),
  yDS(C, `$\\sqrt{${c * c}}+\\sqrt{${(c + 1) ** 2}}=${2 * c + 1}$.`, `$\\sqrt{${c * c}}+\\sqrt{${(c + 1) ** 2}}=\\sqrt{${c * c + (c + 1) ** 2}}$.`, `Không có quy tắc $\\sqrt A+\\sqrt B=\\sqrt{A+B}$. Kết quả là $${c}+${c + 1}=${2 * c + 1}$.`), yDS(D, `$\\sqrt{${d * d}x^2}=${d}x$ với $x\\ge0$.`, `$\\sqrt{${d * d}x^2}=${d * d}x$ với $x\\ge0$.`, `$\\sqrt{${d * d}}\\cdot\\sqrt{x^2}=${d}|x|=${d}x$.`)] }; });
cau(8, 'h8e', 'mc', 2, 'Dùng hằng đẳng thức với căn', r => { const a = r.ch([5, 6, 7, 10, 11, 13]), b = r.ch([2, 3]), k = r.i(0, 1), [u, v] = rutCan(a * b); return k ? { p: { a, b, k }, q: `Giá trị của $(\\sqrt{${a}}-\\sqrt{${b}})(\\sqrt{${a}}+\\sqrt{${b}})$ bằng`, o: [a - b, a + b, a * a - b * b, a * b, a - b + 1].map(x => `$${x}$`), s: S(`Hằng đẳng thức $(A-B)(A+B)=A^2-B^2$.`, `$(\\sqrt{${a}})^2-(\\sqrt{${b}})^2=${a}-${b}=${a - b}$.`) } : { p: { a, b, k }, q: `Khai triển $(\\sqrt{${a}}+\\sqrt{${b}})^2$ được`, o: [`$${a + b}+${cT(2 * u, v)}$`, `$${a + b}$`, `$${a + b}+${cT(u, v)}$`, `$${a * b}+${cT(2 * u, v)}$`, `$${a - b}$`], s: S('Hằng đẳng thức $(A+B)^2=A^2+2AB+B^2$.', `$${a}+2\\sqrt{${a * b}}+${b}=${a + b}+${cT(2 * u, v)}$.`) }; });
// ---- Bài 9. Biến đổi và rút gọn
cau(9, 'h9a', 'mc', 1, 'Đưa thừa số ra ngoài dấu căn', r => { const b = r.ch([2, 3, 5, 6, 7]), a = r.i(2, 7); return { p: { n: a * a * b }, q: `Rút gọn $\\sqrt{${a * a * b}}$ được`, o: [cT(a, b), cT(b, a === 4 ? 1 : a), cT(a * a, b), cT(a + 1, b), cT(a - 1 || 9, b)].map(x => `$${x}$`), s: S(`$${a * a * b}=${a * a}\\cdot${b}$.`, `$\\sqrt{${a * a}\\cdot${b}}=\\sqrt{${a * a}}\\cdot\\sqrt{${b}}=${cT(a, b)}$.`) }; });
cau(9, 'h9b', 'mc', 2, 'Cộng, trừ các căn đồng dạng', r => { const b = r.ch([2, 3, 5]), [x, y, z] = [r.i(2, 5), r.i(2, 5), r.i(1, 4)], m = r.i(1, 3), v = m * x + y - z; if (x === y || v === 0) return; return { p: { b, x, y, z, m }, q: `Rút gọn $${m === 1 ? '' : m}\\sqrt{${x * x * b}}+\\sqrt{${y * y * b}}-${cT(z, b)}$ được`, o: [cT(v, b), cT(v + 1, b), cT(m * x + y + z, b), cT(v - 1 || 8, b), cT(v, 2 * b + 1)].map(t => `$${t}$`), s: S(`$\\sqrt{${x * x * b}}=${cT(x, b)}$, $\\sqrt{${y * y * b}}=${cT(y, b)}$.`, `$${cT(m * x, b)}+${cT(y, b)}-${cT(z, b)}=(${m * x}+${y}-${z})\\sqrt{${b}}=${cT(v, b)}$.`) }; });
cau(9, 'h9c', 'mc', 2, 'Trục căn thức ở mẫu', r => { const k = r.i(1, 3), b = r.ch([2, 3, 5, 6, 7]), a = b + k, c = k * r.i(1, 4), t = c / k; const B = (d, u) => `$${u === 1 ? '' : u}${u === 1 ? '' : '('}${canT(a).includes('sqrt') ? canT(a) : canT(a)}${d}\\sqrt{${b}}${u === 1 ? '' : ')'}$`; return { p: { a, b, c }, q: `Trục căn thức ở mẫu của $\\frac{${c}}{\\sqrt{${a}}-\\sqrt{${b}}}$ được`, o: [B('+', t), B('-', t), B('+', t + 1), B('-', t + 1), B('+', c * (a + b))], s: S(`Nhân cả tử và mẫu với biểu thức liên hợp $\\sqrt{${a}}+\\sqrt{${b}}$.`, `Mẫu thành $${a}-${b}=${k}$, nên kết quả là $\\frac{${c}(\\sqrt{${a}}+\\sqrt{${b}})}{${k}}=${B('+', t).slice(1, -1)}$.`) }; });
cau(9, 'h9d', 'sa', 2, 'Rút gọn biểu thức ra số nguyên', r => { const a = r.ch([2, 3, 5, 6, 7]), m = r.i(2, 6), n = r.i(1, 9); return { p: { a, m, n }, q: `Tính $(\\sqrt{${a * m * m}}-\\sqrt{${a}})\\cdot\\sqrt{${a}}+${n}$.`, a: a * (m - 1) + n, s: S(`$\\sqrt{${a * m * m}}=${cT(m, a)}$ nên trong ngoặc còn $${cT(m - 1, a)}$.`, `$${cT(m - 1, a)}\\cdot\\sqrt{${a}}=${m - 1}\\cdot${a}=${a * (m - 1)}$.`, `Kết quả: $${a * (m - 1)}+${n}=${a * (m - 1) + n}$.`) }; });
cau(9, 'h9e', 'tf', 3, 'Xét biểu thức chứa căn theo x', r => { const a = r.i(1, 4), k = a + r.i(1, 4), x = k * k, [A, B, C, D] = [0, 0, 0, 0].map(() => half(r)); // P = 1/(√x-a) + 1/(√x+a) = 2√x/(x-a²)
  return { p: { a, k, A, B, C, D }, q: `Cho biểu thức $P=\\frac{1}{\\sqrt x-${a}}+\\frac{1}{\\sqrt x+${a}}$ với $x\\ge0$, $x\\ne${a * a}$ và xét thêm tại $x=${x}$.`, y: [
    yDS(A, `Mẫu thức chung là $x-${a * a}$.`, `Mẫu thức chung là $x-${a === 1 ? 2 : a}$.`, `$(\\sqrt x-${a})(\\sqrt x+${a})=x-${a * a}$.`), yDS(B, `$P=\\frac{2\\sqrt x}{x-${a * a}}$.`, `$P=\\frac{2}{x-${a * a}}$.`, `Tử là $(\\sqrt x+${a})+(\\sqrt x-${a})=2\\sqrt x$.`),
    yDS(C, `Khi $x=${x}$ thì $P=${fr(2 * k, x - a * a)}$.`, `Khi $x=${x}$ thì $P=${fr(2, x - a * a)}$.`, `$\\sqrt{${x}}=${k}$, $P=\\frac{2\\cdot${k}}{${x}-${a * a}}=${fr(2 * k, x - a * a)}$.`), yDS(D, 'Khi $x=0$ thì $P=0$.', `Khi $x=0$ thì $P=${fr(2, a)}$.`, 'Thay $x=0$ thì tử $2\\sqrt x=0$.')] }; });
cau(9, 'h9f', 'sa', 3, 'Tìm x khi biết giá trị biểu thức', r => { const t = r.i(2, 9), a = r.i(1, 9), b = r.i(1, 6), k = (t + a) / (t - b); if (t <= b || !Number.isInteger(k) || k < 2) return; return { p: { a, b, k }, q: `Tìm $x$ để $\\frac{\\sqrt x+${a}}{\\sqrt x-${b}}=${k}$ (với $x\\ge0$, $x\\ne${b * b}$).`, a: t * t, s: S(`Nhân chéo: $\\sqrt x+${a}=${k}(\\sqrt x-${b})=${k}\\sqrt x-${k * b}$.`, `$${k - 1 === 1 ? '' : k - 1}\\sqrt x=${a + k * b}$, nên $\\sqrt x=${t}$.`, `$x=${t * t}$ (thỏa mãn điều kiện).`) }; });
// ---- Bài 10. Căn bậc ba
cau(10, 'h10a', 'mc', 1, 'Tính căn bậc ba', r => { const a = r.nz(-10, 10), n = a ** 3; if (Math.abs(a) < 2) return; return { p: { n }, q: `Giá trị của $\\sqrt[3]{${n}}$ bằng`, o: [a, -a, n / 3 | 0, a + 1, a * a].map(x => `$${x}$`), s: S(`$${am(a)}^3=${n}$ nên $\\sqrt[3]{${n}}=${a}$.`, 'Khác với căn bậc hai, mọi số đều có đúng một căn bậc ba, số âm cũng có.') }; });
cau(10, 'h10b', 'sa', 1, 'Tính biểu thức có căn bậc ba', r => { const a = r.i(2, 9), b = r.i(2, 9), k = r.i(2, 4), t = half(r); return { p: { a, b, k, t }, q: `Tính $${k}\\sqrt[3]{${a ** 3}}${t ? '+' : '-'}\\sqrt[3]{${b ** 3}}$.`, a: k * a + (t ? b : -b), s: S(`$\\sqrt[3]{${a ** 3}}=${a}$, $\\sqrt[3]{${b ** 3}}=${b}$.`, `$${k}\\cdot${a}${t ? '+' : '-'}${b}=${k * a + (t ? b : -b)}$.`) }; });
cau(10, 'h10c', 'mc', 1, 'Rút gọn căn thức bậc ba', r => { const a = r.i(2, 9), k = r.i(0, 1); return k ? { p: { a, k }, q: `Rút gọn $\\sqrt[3]{${a ** 3}x^3}$ được`, o: [`$${a}x$`, `$${a}|x|$`, `$${a ** 3}x$`, `$${a * 3}x$`, `$-${a}x$`], s: S(`$${a ** 3}x^3=(${a}x)^3$ nên kết quả là $${a}x$.`, 'Với căn bậc ba không cần dấu giá trị tuyệt đối.') } : { p: { a, k }, q: `Rút gọn $\\sqrt[3]{(x-${a})^3}$ được`, o: [`$x-${a}$`, `$|x-${a}|$`, `$${a}-x$`, `$x+${a}$`, `$3x-${3 * a}$`], s: S('$\\sqrt[3]{A^3}=A$ với mọi $A$, không cần dấu giá trị tuyệt đối.') }; });
cau(10, 'h10d', 'tf', 1, 'Phân biệt căn bậc hai và căn bậc ba', r => { const a = r.i(2, 6), b = r.i(2, 6), c = r.i(2, 9), [A, B, C, D] = [0, 0, 0, 0].map(() => half(r)); return { p: { a, b, c, A, B, C, D }, q: `Xét các khẳng định về $\\sqrt[3]{-${a ** 3}}$, $\\sqrt[3]{${b}}$ và $\\sqrt[3]{x-${c}}$.`, y: [
  yDS(A, `$\\sqrt[3]{-${a ** 3}}=-${a}$.`, `$\\sqrt[3]{-${a ** 3}}$ không tồn tại.`, `$(-${a})^3=-${a ** 3}$.`), yDS(B, 'Mỗi số thực có đúng một căn bậc ba.', 'Mỗi số dương có hai căn bậc ba đối nhau.', 'Căn bậc ba của một số luôn tồn tại và duy nhất.'),
  yDS(C, `$\\sqrt[3]{x-${c}}$ xác định với mọi $x$.`, `$\\sqrt[3]{x-${c}}$ chỉ xác định khi $x\\ge${c}$.`, 'Căn bậc ba không đòi hỏi biểu thức dưới căn không âm.'), yDS(D, `$(\\sqrt[3]{${b}})^3=${b}$.`, `$(\\sqrt[3]{${b}})^3=${b ** 3}$.`, 'Theo định nghĩa, $(\\sqrt[3]{a})^3=a$.')] }; });
cau(10, 'h10e', 'sa', 2, 'Tính cạnh hình lập phương', r => { const a = r.i(3, 12), k = half(r); return { p: { V: a ** 3, k }, q: `Một bể nước hình lập phương có thể tích ${a ** 3} ${k ? 'dm³' : 'm³'}. Tính ${k ? 'độ dài cạnh (dm)' : 'tổng diện tích sáu mặt (m²)'} của bể.`, a: k ? a : 6 * a * a, s: S(`Cạnh $a$ thỏa $a^3=${a ** 3}$ nên $a=\\sqrt[3]{${a ** 3}}=${a}$.`, k ? `Cạnh bể dài ${a} dm.` : `Tổng diện tích sáu mặt: $6\\cdot${a}^2=${6 * a * a}$ (m²).`) }; });
}
