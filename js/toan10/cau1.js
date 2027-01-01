// Toán 10, bài 1 đến 6: mệnh đề, tập hợp, bất phương trình hai ẩn, hệ thức lượng
{
const S = (...a) => a, half = r => r.f() < .5, B4 = r => [0, 0, 0, 0].map(() => half(r)), do_ = d => `${so(d)}^\\circ`, rad = d => d * Math.PI / 180;
const NN = '\\mathbb N', ZZ = '\\mathbb Z', RR = '\\mathbb R', tap = a => a.length ? `\\{${a.map(so).join(';')}\\}` : '\\varnothing';
// ---- Bài 1. Mệnh đề
cau(1, 'k1a', 'mc', 1, 'Nhận ra mệnh đề', r => {
  const a = r.i(2, 30), b = r.i(2, 9), c = r.i(3, 20), k = r.i(1, 3);
  const D = [`Số $${a}$ là số nguyên tố.`, `$${a}+${b}=${a + b + r.i(0, 2)}$.`, `Số $${a}$ chia hết cho $${b}$.`, `$${a}^2<${c * 10}$.`, 'Hà Nội là thủ đô của Việt Nam.', `Hình vuông cạnh $${b}$ có diện tích bằng $${b * b}$.`], N = [`Số $${a}$ có phải là số nguyên tố không?`, `Hãy tính $${a}+${b}$.`, 'Hôm nay trời đẹp quá!', `$x+${b}=${a}$.`, `$n$ chia hết cho $${b}$.`, 'Bạn đã làm bài tập chưa?', 'Các em hãy giữ trật tự!', `$2x-${b}>${c}$.`, 'Mấy giờ rồi?'];
  const L = r.tron([...r.tron(D).slice(0, k).map(x => [x, 1]), ...r.tron(N).slice(0, 4 - k).map(x => [x, 0])]), dg = L.map((x, i) => x[1] ? i + 1 : 0).filter(Boolean);
  return { p: { L: L.map(x => x[0]) }, q: `Cho bốn câu: (1) ${L[0][0]} (2) ${L[1][0]} (3) ${L[2][0]} (4) ${L[3][0]} Có bao nhiêu câu là mệnh đề?`, o: [k, ...[1, 2, 3, 4].filter(x => x !== k)].map(x => `$${x}$`), s: S('Câu hỏi, câu cảm thán, câu yêu cầu không phải là mệnh đề.', 'Câu còn chứa biến chưa biết giá trị thì chưa xác định được đúng hay sai nên cũng chưa phải mệnh đề.', `Là mệnh đề: câu ${dg.map(x => `(${x})`).join(', ')}. Có $${k}$ câu.`) };
});
cau(1, 'k1b', 'mc', 1, 'Phủ định mệnh đề chứa với mọi, tồn tại', r => {
  const t = r.i(0, 1), d = r.i(0, 5), b = r.nz(-5, 5), c = r.nz(-9, 9), D = ['>', '\\le', '<', '\\ge', '=', '\\ne'], ng = [1, 0, 3, 2, 5, 4][d], f = poly([1, b, c]), Q = ['\\forall', '\\exists'], V = (q, k) => `$${Q[q]} x\\in${RR},\\ ${f}${D[k]}${/^[<>=]/.test(D[k]) ? '' : ' '}0$`;
  return { p: { t, d, b, c }, q: `Mệnh đề phủ định của mệnh đề “${V(t, d)}” là`, o: [V(1 - t, ng), V(t, ng), V(1 - t, d), V(1 - t, [3, 2, 1, 0, 0, 0][d]), V(t, [3, 2, 1, 0, 2, 2][d])], s: S(`Phủ định của $${Q[t]}$ là $${Q[1 - t]}$.`, `Phủ định của dấu $${D[d]}$ là dấu $${D[ng]}$.`) };
});
cau(1, 'k1c', 'mc', 2, 'Điều kiện cần, điều kiện đủ', r => {
  const a = r.i(2, 9), b = r.i(2, 6), m = r.i(-5, 9), h = r.i(1, 6), L = [[`$n$ chia hết cho $${a * b}$`, `$n$ chia hết cho $${a}$`], [`$x>${m + h}$`, `$x>${m}$`], [`$x<${m}$`, `$x<${m + h}$`], [`$x=${a}$`, `$x^2=${a * a}$`], ['$ABCD$ là hình vuông', '$ABCD$ là hình chữ nhật'], ['tam giác $ABC$ đều', 'tam giác $ABC$ cân'], ['$ABCD$ là hình thoi', '$ABCD$ là hình bình hành']], k = r.i(0, 6), [P, Q] = L[k], A = `Cho $P$: “${P}” và $Q$: “${Q}”.`;
  return { p: { k, a, b, m, h }, q: `${A} Khẳng định nào đúng?`, o: ['$P$ là điều kiện đủ để có $Q$', '$P$ là điều kiện cần để có $Q$', '$Q$ là điều kiện đủ để có $P$', '$P$ là điều kiện cần và đủ để có $Q$'], s: S('Có $P$ thì chắc chắn có $Q$ nên $P\\Rightarrow Q$ đúng.', 'Có $Q$ chưa chắc có $P$ nên mệnh đề đảo sai.', '$P\\Rightarrow Q$ đúng thì $P$ là điều kiện đủ để có $Q$, $Q$ là điều kiện cần để có $P$.') };
});
cau(1, 'k1d', 'tf', 2, 'Xét tính đúng sai của mệnh đề', r => {
  const [A, B, C, D] = B4(r), a = r.i(1, 9), m = r.i(2, 9), k = r.ch([2, 3, 5, 6, 7, 8, 10, 11]), u = r.i(2, 7), v = r.i(2, 5), t = r.i(0, 3), dx = half(r), dg = t % 2 === 0;
  const P = [[`\\forall x\\in${RR},\\ x^2+${a}>0`, `\\exists x\\in${RR},\\ x^2+${a}\\le0`, `\\forall x\\in${RR},\\ x^2+${a}\\le0`, `$x^2\\ge0$ nên $x^2+${a}\\ge${a}>0$ với mọi $x$.`], [`\\forall x\\in${RR},\\ x^2-${a}>0`, `\\exists x\\in${RR},\\ x^2-${a}\\le0`, `\\exists x\\in${RR},\\ x^2-${a}>0`, `Lấy $x=0$ thì $0-${a}<0$ nên $P$ sai.`], [`\\exists n\\in${NN},\\ n^2=${m * m}`, `\\forall n\\in${NN},\\ n^2\\ne${m * m}`, `\\exists n\\in${NN},\\ n^2\\ne${m * m}`, `Lấy $n=${m}$ thì $n^2=${m * m}$ nên $P$ đúng.`], [`\\exists n\\in${NN},\\ n^2=${k}`, `\\forall n\\in${NN},\\ n^2\\ne${k}`, `\\exists n\\in${NN},\\ n^2\\ne${k}`, `$${k}$ không phải là bình phương của số tự nhiên nào nên $P$ sai.`]][t], [X, Y] = dx ? [u * v, u] : [u, u * v];
  return { p: { a, m, k, u, v, t, dx, A, B, C, D }, q: `Cho hai mệnh đề $P$: “$${P[0]}$” và $Q$: “Nếu $n$ chia hết cho $${X}$ thì $n$ chia hết cho $${Y}$”, $n$ là số tự nhiên.`, y: [
    yDS(A, `$P$ là mệnh đề ${dg ? 'đúng' : 'sai'}.`, `$P$ là mệnh đề ${dg ? 'sai' : 'đúng'}.`, P[3]),
    yDS(B, `Phủ định của $P$ là “$${P[1]}$”.`, `Phủ định của $P$ là “$${P[2]}$”.`, `Phải đổi cả kí hiệu $\\forall$, $\\exists$ lẫn dấu so sánh: “$${P[1]}$”.`),
    yDS(C, `$Q$ là mệnh đề ${dx ? 'đúng' : 'sai'}.`, `$Q$ là mệnh đề ${dx ? 'sai' : 'đúng'}.`, dx ? `$${X}=${u}\\cdot${v}$ nên bội của $${X}$ cũng là bội của $${Y}$.` : `Lấy $n=${u}$: chia hết cho $${u}$ nhưng không chia hết cho $${u * v}$.`),
    yDS(D, `Mệnh đề đảo của $Q$ là mệnh đề ${dx ? 'sai' : 'đúng'}.`, `Mệnh đề đảo của $Q$ là mệnh đề ${dx ? 'đúng' : 'sai'}.`, `Mệnh đề đảo: “Nếu $n$ chia hết cho $${Y}$ thì $n$ chia hết cho $${X}$”. ${dx ? `Lấy $n=${u}$ thì thấy sai.` : `$${Y}$ là bội của $${X}$ nên mệnh đề này đúng.`}`)] };
});
cau(1, 'k1e', 'sa', 2, 'Đếm giá trị làm mệnh đề chứa biến đúng', r => {
  const t = r.i(0, 2), N = t === 0 ? r.ch([12, 16, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 50, 60]) : t === 1 ? r.i(5, 90) : r.i(20, 95), k = r.i(3, 9), L = []; if (t === 0) for (let i = 1; i <= N; i++) if (N % i === 0) L.push(i); const g = Math.floor(Math.sqrt(N)), q = Math.floor(N / k);
  return { p: { t, N, k }, q: [`Cho mệnh đề chứa biến $P(n)$: “$n$ là ước của $${N}$”, $n$ là số nguyên dương.`, `Cho mệnh đề chứa biến $P(x)$: “$x^2\\le${N}$”, $x$ là số nguyên.`, `Cho mệnh đề chứa biến $P(n)$: “$n$ chia hết cho $${k}$”, $n$ là số nguyên dương không vượt quá $${N}$.`][t] + ` Có bao nhiêu giá trị của $${t === 1 ? 'x' : 'n'}$ để mệnh đề đúng?`, a: t === 0 ? L.length : t === 1 ? 2 * g + 1 : q, s: [S(`Các ước nguyên dương của $${N}$: $${L.join(';')}$.`, `Có $${L.length}$ giá trị.`), S(`$${g}^2=${g * g}\\le${N}$ còn $${g + 1}^2=${(g + 1) ** 2}>${N}$.`, `$x$ nguyên từ $-${g}$ đến $${g}$: $2\\cdot${g}+1=${2 * g + 1}$ giá trị.`), S(`Các giá trị là $${k}$, $${2 * k}$, …, $${q * k}$.`, `Số giá trị: $${q * k}:${k}=${q}$.`)][t] };
});
// ---- Bài 2. Tập hợp
const nhoT = (r, n, M = 9) => r.tron(Array.from({ length: M + 1 }, (_, i) => i)).slice(0, n).sort((a, b) => a - b), dc = (a, b, x, y) => `${x ? '[' : '('}${a === -Infinity ? '-\\infty' : so(a)};${b === Infinity ? '+\\infty' : so(b)}${y ? ']' : ')'}`;
cau(2, 'k2a', 'mc', 1, 'Viết tập hợp bằng cách liệt kê phần tử', r => {
  const a = r.i(-5, 4), n = r.i(3, 5), b = a + n, x = half(r), y = half(r), D = (u, v) => Array.from({ length: v - u + 1 }, (_, i) => u + i), V = [D(a + !x, b - !y), D(a, b), D(a + 1, b - 1), D(a, b - 1), D(a + 1, b), D(a, b + 1)];
  return { p: { a, b, x, y }, q: `Liệt kê các phần tử của tập hợp $A=\\{x\\in${ZZ}\\mid${a}${x ? '\\le ' : '<'}x${y ? '\\le ' : '<'}${b}\\}$.`, o: V.map(t => `$${tap(t)}$`), s: S(`$x$ nguyên, ${x ? 'lấy' : 'không lấy'} $${a}$, ${y ? 'lấy' : 'không lấy'} $${b}$.`, `$A=${tap(V[0])}$.`) };
});
cau(2, 'k2b', 'mc', 1, 'Giao, hợp, hiệu của hai tập hợp', r => {
  const A = nhoT(r, r.i(4, 5)), B = nhoT(r, r.i(3, 5)), t = r.i(0, 3), gi = A.filter(x => B.includes(x)), ho = [...new Set([...A, ...B])].sort((a, b) => a - b), ab = A.filter(x => !B.includes(x)), ba = B.filter(x => !A.includes(x)), V = [gi, ho, ab, ba]; if (!gi.length || !ab.length || !ba.length) return;
  const K = ['A\\cap B', 'A\\cup B', 'A\\setminus B', 'B\\setminus A'], sym = [...ab, ...ba].sort((a, b) => a - b);
  return { p: { A, B, t }, q: `Cho $A=${tap(A)}$ và $B=${tap(B)}$. Tập hợp $${K[t]}$ bằng`, o: [V[t], ...V.filter((_, i) => i !== t), sym].map(x => `$${tap(x)}$`), s: S(['Giao gồm các phần tử thuộc cả $A$ và $B$.', 'Hợp gồm các phần tử thuộc $A$ hoặc thuộc $B$.', '$A\\setminus B$ gồm các phần tử thuộc $A$ nhưng không thuộc $B$.', '$B\\setminus A$ gồm các phần tử thuộc $B$ nhưng không thuộc $A$.'][t], `$${K[t]}=${tap(V[t])}$.`) };
});
cau(2, 'k2c', 'mc', 2, 'Phép toán trên khoảng, đoạn, nửa khoảng', r => {
  const a = r.i(-6, 0), c = a + r.i(1, 4), b = c + r.i(1, 4), d = b + r.i(1, 4), [x, y, z, w] = B4(r), t = r.i(0, 3), A = dc(a, b, x, y), B = dc(c, d, z, w), V = [dc(c, b, z, y), dc(a, d, x, w), dc(a, c, x, !z), dc(b, d, !y, w)], F = [dc(c, b, !z, y), dc(a, d, !x, w), dc(a, c, x, z), dc(b, d, y, w)];
  return { p: { a, b, c, d, x, y, z, w, t }, q: `Cho $A=${A}$ và $B=${B}$. Tập hợp $${['A\\cap B', 'A\\cup B', 'A\\setminus B', 'B\\setminus A'][t]}$ bằng`, o: [V[t], F[t], ...r.tron(V.filter((_, i) => i !== t))].map(s => `$${s}$`), s: S('Biểu diễn hai tập hợp trên cùng một trục số.', ['Lấy phần chung.', 'Lấy tất cả các phần thuộc ít nhất một tập hợp.', `Lấy $A$ rồi bỏ phần thuộc $B$. Đầu mút $${c}$ ${z ? 'thuộc $B$ nên bị bỏ' : 'không thuộc $B$ nên được giữ'}.`, `Lấy $B$ rồi bỏ phần thuộc $A$. Đầu mút $${b}$ ${y ? 'thuộc $A$ nên bị bỏ' : 'không thuộc $A$ nên được giữ'}.`][t], `Kết quả: $${V[t]}$.`) };
});
cau(2, 'k2d', 'tf', 2, 'Xét hai tập hợp hữu hạn', r => {
  const A = nhoT(r, r.i(3, 4)), B = nhoT(r, r.i(4, 5)), g = A.filter(x => B.includes(x)), h = new Set([...A, ...B]).size, [X, Y, Z, W] = B4(r), v = A[0]; if (!g.length || g.length === A.length) return;
  return { p: { A, B, X, Y, Z, W }, q: `Cho $A=${tap(A)}$ và $B=${tap(B)}$.`, y: [yDS(X, `$A\\cap B$ có $${g.length}$ phần tử.`, `$A\\cap B$ có $${g.length + 1}$ phần tử.`, `$A\\cap B=${tap(g)}$.`), yDS(Y, `$A\\cup B$ có $${h}$ phần tử.`, `$A\\cup B$ có $${A.length + B.length}$ phần tử.`, `$${A.length}+${B.length}-${g.length}=${h}$, phần tử chung chỉ đếm một lần.`), yDS(Z, `$${v}\\in A$.`, `$${v}\\subset A$.`, `$${v}$ là phần tử nên viết $${v}\\in A$. Dấu $\\subset$ dùng giữa hai tập hợp.`), yDS(W, `$A$ có $${2 ** A.length}$ tập con.`, `$A$ có $${2 * A.length}$ tập con.`, `Tập hợp $n$ phần tử có $2^n$ tập con: $2^${A.length}=${2 ** A.length}$.`)] };
});
cau(2, 'k2e', 'sa', 2, 'Bài toán đếm bằng biểu đồ Ven', r => {
  const c = r.i(4, 12), a = c + r.i(4, 14), b = c + r.i(4, 14), k = r.i(0, 6), N = a + b - c + k, t = r.i(0, 2), [m, n] = r.ch([['bóng đá', 'cầu lông'], ['Toán', 'Ngữ văn'], ['đọc sách', 'nghe nhạc'], ['bơi', 'chạy bộ']]);
  return { p: { a, b, c, N, t, k }, q: t === 0 ? `Lớp có $${N}$ học sinh, trong đó $${a}$ em thích ${m}, $${b}$ em thích ${n}, $${c}$ em thích cả hai. Có bao nhiêu em không thích cả ${m} lẫn ${n}?` : t === 1 ? `Lớp có $${N}$ học sinh, trong đó $${a}$ em thích ${m}, $${b}$ em thích ${n} và $${k}$ em không thích cả hai. Có bao nhiêu em thích cả ${m} và ${n}?` : `Trong lớp có $${a}$ em thích ${m}, $${b}$ em thích ${n}, $${c}$ em thích cả hai. Có bao nhiêu em thích đúng một trong hai?`, a: [k, c, a + b - 2 * c][t], s: [S(`Số em thích ít nhất một môn: $${a}+${b}-${c}=${a + b - c}$.`, `$${N}-${a + b - c}=${k}$.`), S(`Số em thích ít nhất một trong hai: $${N}-${k}=${N - k}$.`, `Số em thích cả hai: $${a}+${b}-${N - k}=${c}$.`), S(`Chỉ thích ${m}: $${a}-${c}=${a - c}$. Chỉ thích ${n}: $${b}-${c}=${b - c}$.`, `$${a - c}+${b - c}=${a + b - 2 * c}$.`)][t] };
});
cau(2, 'k2f', 'sa', 3, 'Tìm m để hai tập hợp giao nhau', r => {
  const a = r.i(-8, 6), d = r.i(2, 7), b = a + d, e = r.i(1, 4), t = half(r); // A=[m; m+e], B=[a; b]
  return { p: { a, b, e, t }, q: `Cho $A=[m;m+${e}]$ và $B=[${a};${b}]$. Có bao nhiêu số nguyên $m$ để ${t ? '$A\\cap B\\ne\\varnothing$' : '$A\\subset B$'}?`, a: t ? d + e + 1 : Math.max(0, d - e + 1), s: t ? S(`$A\\cap B=\\varnothing$ khi $m+${e}<${a}$ hoặc $m>${b}$.`, `Vậy $A\\cap B\\ne\\varnothing$ khi $${a - e}\\le m\\le${b}$.`, `Số giá trị nguyên: $${b}-${am(a - e)}+1=${d + e + 1}$.`) : d >= e ? S(`$A\\subset B$ khi $m\\ge${a}$ và $m+${e}\\le${b}$.`, `Tức là $${a}\\le m\\le${b - e}$.`, `Số giá trị nguyên: $${b - e}-${am(a)}+1=${d - e + 1}$.`) : S(`$A\\subset B$ khi $m\\ge${a}$ và $m\\le${b - e}$.`, `$${b - e}<${a}$ nên không có giá trị nào.`) };
});
// ---- Bài 3. Bất phương trình bậc nhất hai ẩn
const DAU = ['<', '>', '\\le ', '\\ge '], ss = (u, v, d) => [u < v, u > v, u <= v, u >= v][d], vtr = (a, b) => pt2(a, b, 0).replace('=0', '');
cau(3, 'k3a', 'mc', 1, 'Nhận ra nghiệm của bất phương trình', r => {
  const a = r.nz(-5, 5), b = r.nz(-5, 5), c = r.i(-9, 9), d = r.i(0, 3), P = Array.from({ length: 14 }, () => [r.i(-4, 5), r.i(-4, 5)]), dg = P.find(([x, y]) => ss(a * x + b * y, c, d)), sai = P.filter(([x, y]) => !ss(a * x + b * y, c, d)); if (!dg || sai.length < 3) return; const [x, y] = dg;
  return { p: { a, b, c, d }, q: `Cặp số nào là nghiệm của bất phương trình $${vtr(a, b)}${DAU[d]}${c}$?`, o: [dg, ...sai].map(v => `$(${v.join(';')})$`), s: S('Thay từng cặp số vào vế trái rồi so với vế phải.', `Với $(${x};${y})$: $${a}\\cdot${am(x)}${b < 0 ? '-' : '+'}${Math.abs(b)}\\cdot${am(y)}=${a * x + b * y}$, thỏa mãn $${a * x + b * y}${DAU[d]}${c}$.`) };
});
cau(3, 'k3b', 'mc', 1, 'Đưa về dạng bất phương trình bậc nhất hai ẩn', r => {
  const a = r.nz(-5, 5), b = r.nz(-5, 5), u = r.nz(-4, 4), v = r.nz(-4, 4), e = r.nz(-9, 9), d = r.i(0, 3), A = a - u, B = b - v; if (!A || !B || !(a + u) || !(b + v)) return; const V = (x, y, z) => `$${vtr(x, y)}${DAU[d]}${z}$`;
  return { p: { a, b, u, v, e, d }, q: `Bất phương trình $${vtr(a, b)}${DAU[d]}${vtr(u, v)}${pm(e)}$ viết gọn thành`, o: [V(A, B, e), V(a + u, b + v, e), V(A, B, -e), V(a + u, B, e), V(A, b + v, e)], s: S(`Chuyển $${vtr(u, v)}$ sang vế trái và đổi dấu: $${vtr(a, b)}${vtr(-u, -v)[0] === '-' ? '' : '+'}${vtr(-u, -v)}${DAU[d]}${e}$.`, `Kết quả: ${V(A, B, e)}.`) };
});
cau(3, 'k3c', 'mc', 2, 'Xác định miền nghiệm', r => {
  const a = r.nz(-5, 5), b = r.nz(-5, 5), c = r.nz(-9, 9), d = r.i(0, 3), O = ss(0, c, d), e = d > 1, V = (o, k) => `Nửa mặt phẳng ${o ? 'chứa' : 'không chứa'} gốc $O$, ${k ? 'kể cả' : 'không kể'} đường thẳng $d$`;
  return { p: { a, b, c, d }, q: `Gọi $d$ là đường thẳng $${vtr(a, b)}=${c}$. Miền nghiệm của bất phương trình $${vtr(a, b)}${DAU[d]}${c}$ là`, o: [V(O, e), V(!O, e), V(O, !e), V(!O, !e)], s: S(`Thử gốc $O(0;0)$: $0${DAU[d]}${c}$ ${O ? 'đúng nên miền nghiệm chứa $O$' : 'sai nên miền nghiệm không chứa $O$'}.`, e ? 'Dấu có dấu bằng nên lấy cả đường thẳng.' : 'Dấu không có dấu bằng nên không lấy đường thẳng.') };
});
cau(3, 'k3d', 'tf', 2, 'Xét một bất phương trình hai ẩn', r => {
  const a = r.nz(-4, 4), b = r.nz(-4, 4), c = r.nz(-8, 8), d = r.i(0, 1), [A, B, C, D] = B4(r), P = () => [r.i(-3, 4), r.i(-3, 4)], ok = v => ss(a * v[0] + b * v[1], c, d); let u, v, w = 0; do u = P(); while (!ok(u) && w++ < 60); do v = P(); while (ok(v) && w++ < 120); if (w >= 60) return; const O = ss(0, c, d), x = A ? u : v, val = a * x[0] + b * x[1];
  return { p: { a, b, c, d, A, B, C, D }, q: `Cho bất phương trình $${vtr(a, b)}${DAU[d]}${c}$.`, y: [yDS(A, `$(${u.join(';')})$ là một nghiệm.`, `$(${v.join(';')})$ là một nghiệm.`, `Vế trái bằng $${val}$, ${A ? 'thỏa mãn' : 'không thỏa mãn'} $${val}${DAU[d]}${c}$.`), yDS(B, `Miền nghiệm ${O ? 'chứa' : 'không chứa'} gốc tọa độ.`, `Miền nghiệm ${O ? 'không chứa' : 'chứa'} gốc tọa độ.`, `Thay $x=y=0$: $0${DAU[d]}${c}$ là ${O ? 'đúng' : 'sai'}.`), yDS(C, 'Bất phương trình có vô số nghiệm.', 'Bất phương trình chỉ có một nghiệm.', 'Miền nghiệm là cả một nửa mặt phẳng nên có vô số nghiệm.'), yDS(D, `Miền nghiệm không chứa các điểm của đường thẳng $${vtr(a, b)}=${c}$.`, `Miền nghiệm chứa các điểm của đường thẳng $${vtr(a, b)}=${c}$.`, 'Dấu bất đẳng thức không có dấu bằng nên bỏ bờ.')] };
});
cau(3, 'k3e', 'sa', 2, 'Bài toán mua hàng với số tiền có hạn', r => {
  const a = r.i(6, 15), b = r.i(3, 9), x = r.i(3, 9), y = r.i(4, 15), T_ = a * x + b * y + r.i(0, b - 1), [m, n] = r.ch([['quyển vở', 'cây bút'], ['cái bánh', 'hộp sữa'], ['vé lớn', 'vé nhỏ'], ['ly trà', 'gói kẹo']]);
  return { p: { a, b, x, T_ }, q: `Mỗi ${m} giá $${a}$ nghìn đồng, mỗi ${n} giá $${b}$ nghìn đồng. Bạn An có $${T_}$ nghìn đồng và đã chọn mua $${x}$ ${m}. An mua thêm được nhiều nhất bao nhiêu ${n}?`, a: Math.floor((T_ - a * x) / b), s: S(`Gọi $y$ là số ${n}: $${a}\\cdot${x}+${b}y\\le${T_}$.`, `$${b}y\\le${T_ - a * x}$, tức $y\\le${so(tron((T_ - a * x) / b, 2))}$.`, `$y$ là số tự nhiên nên lớn nhất là $${y}$.`) };
});
// ---- Bài 4. Hệ bất phương trình bậc nhất hai ẩn
const heN = L => `\\begin{cases}${L.join('\\\\')}\\end{cases}`, FF = (p, q) => vtr(p, q);
cau(4, 'k4a', 'mc', 1, 'Nhận ra nghiệm của hệ bất phương trình', r => {
  const a = r.i(1, 4), b = r.nz(-4, 4), c = r.i(1, 9), e = r.nz(-3, 3), f = r.i(1, 4), g = r.i(-6, 4), P = Array.from({ length: 18 }, () => [r.i(-3, 6), r.i(-3, 6)]), ok = ([x, y]) => a * x + b * y <= c && e * x + f * y > g, dg = P.find(ok), s1 = P.filter(v => !ok(v)); if (!dg || s1.length < 3) return; const [x, y] = dg;
  return { p: { a, b, c, e, f, g }, q: `Điểm nào thuộc miền nghiệm của hệ $${heN([`${vtr(a, b)}\\le${c}`, `${vtr(e, f)}>${g}`])}$?`, o: [dg, ...s1].map(v => `$(${v.join(';')})$`), s: S('Điểm thuộc miền nghiệm phải thỏa mãn cả hai bất phương trình.', `Với $(${x};${y})$: $${a * x + b * y}\\le${c}$ và $${e * x + f * y}>${g}$, đều đúng.`) };
});
// Miền tứ giác: x>=0, y>=0, 2x+y<=A, x+2y<=B, giao tại (m; n)
const mien4 = r => { const m = 2 * r.i(1, 5), n = 2 * r.i(1, 5), A = 2 * m + n, B = m + 2 * n; return { m, n, A, B, D: [[0, 0], [Math.min(A / 2, B), 0], [m, n], [0, Math.min(A, B / 2)]] }; };
cau(4, 'k4b', 'mc', 2, 'Tìm đỉnh của miền nghiệm', r => {
  const { m, n, A, B, D } = mien4(r), t = r.i(1, 3), X = D[t]; if (A / 2 === B || A === B / 2) return;
  return { p: { A, B }, q: `Miền nghiệm của hệ $${heN(['x\\ge0', 'y\\ge0', `2x+y\\le${A}`, `x+2y\\le${B}`])}$ là một tứ giác. Điểm nào là một đỉnh của tứ giác đó?`, o: [X, [A / 2 > B ? A / 2 : B, 0], [0, A > B / 2 ? A : B / 2], [n + 1, m + 1], [m + 1, n + 1]].map(v => `$(${v.map(so).join(';')})$`), s: S(`Giao của $2x+y=${A}$ và $x+2y=${B}$ là $(${m};${n})$.`, `Các đỉnh: $(0;0)$, $(${so(D[1][0])};0)$, $(${m};${n})$, $(0;${so(D[3][1])})$.`, 'Giao của một đường thẳng với trục mà nằm ngoài miền nghiệm thì không phải đỉnh.') };
});
cau(4, 'k4c', 'sa', 2, 'Giá trị lớn nhất, nhỏ nhất trên miền đa giác', r => {
  const m = r.i(2, 7), s = m + r.i(2, 7), p = r.nz(-5, 6), q = r.nz(-5, 6), t = half(r), D = [[0, 0], [m, 0], [m, s - m], [0, s]], V = D.map(([x, y]) => p * x + q * y), v = (t ? Math.max : Math.min)(...V);
  return { p: { m, s, pp: p, q, t }, q: `Tìm giá trị ${t ? 'lớn' : 'nhỏ'} nhất của $F=${FF(p, q)}$ trên miền nghiệm của hệ $${heN(['x\\ge0', 'y\\ge0', `x\\le${m}`, `x+y\\le${s}`])}$.`, a: v, s: S(`Miền nghiệm là tứ giác có các đỉnh $(0;0)$, $(${m};0)$, $(${m};${s - m})$, $(0;${s})$.`, `Giá trị của $F$ tại các đỉnh lần lượt là $${V.join(';\\ ')}$.`, `Giá trị ${t ? 'lớn' : 'nhỏ'} nhất là $${v}$.`) };
});
cau(4, 'k4d', 'tf', 2, 'Xét miền nghiệm của một hệ', r => {
  const { m, n, A, B, D } = mien4(r), [X, Y, Z, W] = B4(r), p = r.i(1, 5), q = r.i(1, 5), V = D.map(([x, y]) => p * x + q * y), M = Math.max(...V);
  return { p: { A, B, pp: p, q, X, Y, Z, W }, q: `Cho hệ $${heN(['x\\ge0', 'y\\ge0', `2x+y\\le${A}`, `x+2y\\le${B}`])}$ và $F=${FF(p, q)}$.`, y: [yDS(X, `$(${m};${n})$ thuộc miền nghiệm.`, `$(${m + 1};${n})$ thuộc miền nghiệm.`, X ? `$2\\cdot${m}+${n}=${A}$ và $${m}+2\\cdot${n}=${B}$, đều thỏa mãn.` : `$2\\cdot${m + 1}+${n}=${A + 2}>${A}$.`), yDS(Y, 'Gốc tọa độ thuộc miền nghiệm.', 'Gốc tọa độ không thuộc miền nghiệm.', `Thay $x=y=0$: $0\\le${A}$ và $0\\le${B}$ đều đúng.`), yDS(Z, `Giá trị lớn nhất của $F$ trên miền nghiệm là $${so(M)}$.`, `Giá trị lớn nhất của $F$ trên miền nghiệm là $${so(M + p)}$.`, `Tính $F$ tại bốn đỉnh được $${V.map(so).join(';\\ ')}$.`), yDS(W, 'Giá trị nhỏ nhất của $F$ trên miền nghiệm là $0$.', `Giá trị nhỏ nhất của $F$ trên miền nghiệm là $${so(Math.min(...V.slice(1)))}$.`, '$x\\ge0$, $y\\ge0$ và các hệ số dương nên $F\\ge0$, bằng $0$ tại $(0;0)$.')] };
});
cau(4, 'k4e', 'sa', 3, 'Bài toán tìm lợi nhuận lớn nhất', r => {
  const { m, n, A, B, D } = mien4(r), p = r.i(2, 9), q = r.i(2, 9), V = D.map(([x, y]) => p * x + q * y), M = Math.max(...V), [u, v] = r.ch([['bánh loại I', 'bánh loại II'], ['túi vải', 'ví vải'], ['bàn nhỏ', 'ghế gỗ'], ['áo in hình', 'mũ in hình']]), i = V.indexOf(M);
  return { p: { A, B, pp: p, q }, q: `Một xưởng làm hai loại sản phẩm. Mỗi ${u} cần $2$ giờ cắt và $1$ giờ hoàn thiện, lãi $${p}$ chục nghìn đồng. Mỗi ${v} cần $1$ giờ cắt và $2$ giờ hoàn thiện, lãi $${q}$ chục nghìn đồng. Xưởng có nhiều nhất $${A}$ giờ cắt và $${B}$ giờ hoàn thiện. Tiền lãi lớn nhất là bao nhiêu chục nghìn đồng?`, a: M, s: S(`Gọi $x$, $y$ là số ${u} và ${v}: $x,y\\ge0$, $2x+y\\le${A}$, $x+2y\\le${B}$.`, `Tiền lãi $F=${FF(p, q)}$ (chục nghìn đồng).`, `Các đỉnh của miền nghiệm: $${D.map(([x, y]) => `(${so(x)};${so(y)})`).join(',\\ ')}$.`, `$F$ tại các đỉnh: $${V.map(so).join(';\\ ')}$. Lớn nhất là $${so(M)}$ khi làm $${so(D[i][0])}$ ${u} và $${so(D[i][1])}$ ${v}.`) };
});
// ---- Bài 5. Giá trị lượng giác của góc từ 0 đến 180 độ
const LG = ['\\sin', '\\cos', '\\tan', '\\cot'], DB = { 30: ['\\frac12', '\\frac{\\sqrt3}2', '\\frac{\\sqrt3}3', '\\sqrt3'], 45: ['\\frac{\\sqrt2}2', '\\frac{\\sqrt2}2', '1', '1'], 60: ['\\frac{\\sqrt3}2', '\\frac12', '\\sqrt3', '\\frac{\\sqrt3}3'] };
cau(5, 'k5a', 'mc', 1, 'Giá trị lượng giác của góc đặc biệt', r => {
  const g = r.ch([120, 135, 150]), t = r.i(0, 3), b = 180 - g, v = (t ? '-' : '') + DB[b][t], doi = v[0] === '-' ? v.slice(1) : '-' + v, k = (t < 2 ? 1 - t : 5 - t), w = DB[b][k];
  return { p: { g, t }, q: `${r.ch(['Giá trị của', 'Không dùng máy tính, tính', 'Tìm giá trị đúng của'])} $${LG[t]}${do_(g)}$${r.ch([' bằng', ' là'])}`.replace(/(tính|đúng của) (\$.*\$) (bằng|là)/, '$1 $2. Kết quả là'), o: [v, doi, '-' + w, w, t < 2 ? '-\\frac{1}{3}' : '-\\frac12', '0'].map(x => `$${x}$`), s: S(`$${do_(g)}$ và $${do_(b)}$ là hai góc bù nhau.`, `$${LG[t]}${do_(g)}=${t ? '-' : ''}${LG[t]}${do_(b)}=${v}$.`) };
});
cau(5, 'k5b', 'mc', 1, 'Hai góc bù nhau', r => {
  const b = r.i(11, 79), g = 180 - b, t = r.i(0, 3), V = (x, d, y) => `$${LG[x]}${do_(g)}=${d ? '-' : ''}${LG[y]}${do_(b)}$`; if (b === 45) return;
  return { p: { b }, q: `Khẳng định nào đúng về góc $${do_(g)}$?`, o: [V(t, t > 0, t), V(t, t === 0, t), V((t + 1) % 4, (t + 1) % 4 === 0, (t + 1) % 4), V((t + 2) % 4, (t + 2) % 4 === 0, (t + 2) % 4)], s: S(`$${do_(g)}+${do_(b)}=180^\\circ$ nên hai góc bù nhau.`, 'Hai góc bù nhau có sin bằng nhau, còn côsin, tang, côtang đối nhau.') };
});
cau(5, 'k5c', 'sa', 2, 'Tính giá trị lượng giác còn lại', r => {
  const [x, y, z] = r.ch([[3, 4, 5], [4, 3, 5], [7, 24, 25], [24, 7, 25], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]), tu = half(r), k = r.ch([1, 2, 3]), n = r.i(-5, 5), c = tu ? -y : y, v = z * k * c / z + n;
  return { p: { x, z, tu, k, n }, q: `Cho góc $\\alpha$ ${tu ? 'tù' : 'nhọn'} có $\\sin\\alpha=${fr(x, z)}$. Tính giá trị của $P=${z * k}\\cos\\alpha${n ? pm(n) : ''}$.`, a: v, s: S(`$\\cos^2\\alpha=1-\\sin^2\\alpha=1-${fr(x * x, z * z)}=${fr(y * y, z * z)}$.`, `$\\alpha$ ${tu ? 'tù nên $\\cos\\alpha<0$' : 'nhọn nên $\\cos\\alpha>0$'}: $\\cos\\alpha=${fr(c, z)}$.`, `$P=${z * k}\\cdot${tu ? `\\left(${fr(c, z)}\\right)` : fr(c, z)}${n ? pm(n) : ''}=${v}$.`) };
});
cau(5, 'k5d', 'tf', 2, 'Xét giá trị lượng giác của một góc', r => {
  const [x, y, z] = r.ch([[3, 4, 5], [4, 3, 5], [7, 24, 25], [24, 7, 25], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]), [A, B, C, D] = B4(r), kieu = r.ch(['với $0^\\circ<\\alpha<180^\\circ$', 'là góc $A$ của tam giác $ABC$', 'nằm giữa $0^\\circ$ và $180^\\circ$']);
  return { p: { x, y, z, A, B, C, D }, q: `Cho góc $\\alpha$ ${kieu}, $\\cos\\alpha=${fr(-y, z)}$.`, y: [yDS(A, '$\\alpha$ là góc tù.', '$\\alpha$ là góc nhọn.', '$\\cos\\alpha<0$ nên $90^\\circ<\\alpha<180^\\circ$.'), yDS(B, `$\\sin\\alpha=${fr(x, z)}$.`, `$\\sin\\alpha=${fr(-x, z)}$.`, `$\\sin^2\\alpha=1-\\cos^2\\alpha=${fr(x * x, z * z)}$ và $\\sin\\alpha>0$ nên $\\sin\\alpha=${fr(x, z)}$.`), yDS(C, `$\\tan\\alpha=${fr(-x, y)}$.`, `$\\tan\\alpha=${fr(x, y)}$.`, `$\\tan\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}=${fr(-x, y)}$.`), yDS(D, `$\\cos(180^\\circ-\\alpha)=${fr(y, z)}$.`, `$\\cos(180^\\circ-\\alpha)=${fr(-y, z)}$.`, `$\\cos(180^\\circ-\\alpha)=-\\cos\\alpha=${fr(y, z)}$.`)] };
});
cau(5, 'k5e', 'mc', 2, 'Tính biểu thức khi biết tang', r => {
  const t = r.nz(-4, 5), a = r.nz(-4, 4), b = r.nz(-4, 4), c = r.nz(-3, 3), d = r.nz(-4, 4), M = c * t + d, N = a * t + b, sc = (u, v) => `${hs(u)}\\sin\\alpha${v < 0 ? '-' : '+'}${hs(Math.abs(v))}\\cos\\alpha`; if (!M || !N || a * d === b * c || Math.abs(t) === 1) return;
  return { p: { t, a, b, c, d }, q: `Cho $\\tan\\alpha=${t}$. Giá trị của $P=\\frac{${sc(a, b)}}{${sc(c, d)}}$ bằng`, o: [fr(N, M), fr(-N, M), fr(M, N), fr(a + b * t, c + d * t || 1), fr(N + 1, M), fr(N, M + 1 || 3)].map(x => `$${x}$`), s: S('Chia cả tử và mẫu cho $\\cos\\alpha\\ne0$.', `$P=\\frac{${hs(a)}\\tan\\alpha${pm(b)}}{${hs(c)}\\tan\\alpha${pm(d)}}=\\frac{${N}}{${M}}${fr(N, M) === `\\frac{${N}}{${M}}` ? '' : `=${fr(N, M)}`}$.`) };
});
// ---- Bài 6. Hệ thức lượng trong tam giác
const HR = [[13, 14, 15], [7, 15, 20], [9, 10, 17], [10, 17, 21], [11, 13, 20], [12, 17, 25], [13, 20, 21], [17, 25, 28], [8, 29, 35], [15, 13, 4], [20, 37, 51], [13, 37, 40]], dtH = (a, b, c) => { const s = (a + b + c) / 2; return Math.sqrt(s * (s - a) * (s - b) * (s - c)); };
cau(6, 'k6a', 'mc', 1, 'Chọn hệ thức đúng trong tam giác', r => {
  const [X, Y, Z] = r.ch([['A', 'B', 'C'], ['M', 'N', 'P'], ['D', 'E', 'F'], ['I', 'H', 'K'], ['S', 'T', 'U']]), L = [[X, Y, Z], [Y, Z, X], [Z, X, Y]], i = r.i(0, 2), t = r.i(0, 1), [A, B, C] = L[i], a = B + C, b = A + C, c = A + B, k = v => v.split('').sort().join('');
  const cs = (d, f, g) => `$${k(a)}^2=${k(b)}^2+${k(c)}^2${d}${g || 2}\\cdot ${k(b)}\\cdot ${k(c)}\\cdot\\${f} ${A}$`, sn = (u, v, w) => `$\\frac{${k(u)}}{\\sin ${v}}=\\frac{${k(w[0])}}{\\sin ${w[1]}}$`;
  return { p: { X, Y, Z, t }, q: `Tam giác $${X}${Y}${Z}$ tùy ý. Theo định lí ${t ? 'côsin' : 'sin'}, hệ thức nào đúng với cạnh $${k(a)}$?`, o: t ? [cs('-', 'cos'), cs('+', 'cos'), cs('-', 'sin'), `$${k(a)}^2=${k(b)}^2+${k(c)}^2$`] : [sn(a, A, [b, B]), sn(a, B, [b, A]), sn(a, A, [b, C]), sn(a, C, [c, A])], s: t ? S(`Định lí côsin: bình phương một cạnh bằng tổng bình phương hai cạnh kia trừ hai lần tích của chúng với côsin góc xen giữa.`, `Cạnh $${k(a)}$ đối diện góc $${A}$.`) : S('Định lí sin: mỗi cạnh chia cho sin của góc đối diện được cùng một số $2R$.', `Cạnh $${k(a)}$ đối góc $${A}$, cạnh $${k(b)}$ đối góc $${B}$.`) };
});
cau(6, 'k6b', 'sa', 2, 'Tính cạnh bằng định lí côsin', r => {
  const b = r.i(3, 15), c = r.i(3, 15), A = r.ch([60, 120, 45, 50, 75, 100, 110, 130]), v = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(rad(A)));
  return { p: { b, c, A }, q: `Tam giác $ABC$ có $AC=${b}$, $AB=${c}$, $\\widehat A=${do_(A)}$. Tính $BC$ (làm tròn đến hàng phần mười).`, a: tron(v, 1), s: S(`$BC^2=AC^2+AB^2-2\\cdot AC\\cdot AB\\cdot\\cos A=${b}^2+${c}^2-2\\cdot${b}\\cdot${c}\\cdot\\cos${do_(A)}\\approx${so(tron(v * v, 2))}$.`, `$BC\\approx${so(tron(v, 1))}$.`) };
});
cau(6, 'k6c', 'sa', 2, 'Tính góc bằng định lí côsin', r => {
  const a = r.i(4, 16), b = r.i(4, 16), c = r.i(4, 16); if (a >= b + c || b >= a + c || c >= a + b) return; const k = (b * b + c * c - a * a) / (2 * b * c), g = Math.acos(k) * 180 / Math.PI; if (Math.abs(g % 1 - .5) < .02) return;
  return { p: { a, b, c }, q: `Tam giác $ABC$ có $BC=${a}$, $AC=${b}$, $AB=${c}$. Góc $A$ bằng bao nhiêu độ (làm tròn đến hàng đơn vị)?`, a: Math.round(g), s: S(`$\\cos A=\\frac{AC^2+AB^2-BC^2}{2\\cdot AC\\cdot AB}=\\frac{${b}^2+${c}^2-${a}^2}{2\\cdot${b}\\cdot${c}}=${fr(b * b + c * c - a * a, 2 * b * c)}$.`, `$\\widehat A\\approx${so(tron(g, 1))}^\\circ$, làm tròn được $${Math.round(g)}^\\circ$.`) };
});
cau(6, 'k6d', 'tf', 2, 'Xét một tam giác biết ba cạnh', r => {
  const [a, b, c] = r.tron(r.ch(HR)).map(x => x * 1), s = (a + b + c) / 2, Sd = Math.round(dtH(a, b, c)), [A, B, C, D] = B4(r), n = b * b + c * c - a * a, lon = Math.max(a, b, c), tu = lon ** 2 * 2 > a * a + b * b + c * c; if (!n) return;
  return { p: { a, b, c, A, B, C, D }, q: `Tam giác $ABC$ có $BC=${a}$, $CA=${b}$, $AB=${c}$.`, y: [yDS(A, `$\\cos A=${fr(n, 2 * b * c)}$.`, `$\\cos A=${fr(-n, 2 * b * c)}$.`, `$\\cos A=\\frac{${b}^2+${c}^2-${a}^2}{2\\cdot${b}\\cdot${c}}=${fr(n, 2 * b * c)}$.`), yDS(B, `Diện tích tam giác bằng $${Sd}$.`, `Diện tích tam giác bằng $${2 * Sd}$.`, `$p=${so(s)}$, $S=\\sqrt{${so(s)}\\cdot${so(s - a)}\\cdot${so(s - b)}\\cdot${so(s - c)}}=${Sd}$.`), yDS(C, `Bán kính đường tròn nội tiếp bằng $${fr(2 * Sd, 2 * s)}$.`, `Bán kính đường tròn nội tiếp bằng $${fr(4 * Sd, 2 * s)}$.`, `$r=\\frac Sp=${fr(2 * Sd, 2 * s)}$.`), yDS(D, `Tam giác có ${tu ? 'một góc tù' : 'ba góc nhọn'}.`, `Tam giác có ${tu ? 'ba góc nhọn' : 'một góc tù'}.`, `Góc lớn nhất đối diện cạnh $${lon}$: $${lon}^2=${lon * lon}$ ${tu ? 'lớn' : 'nhỏ'} hơn tổng bình phương hai cạnh kia là $${a * a + b * b + c * c - lon * lon}$ nên góc đó ${tu ? 'tù' : 'nhọn'}.`)] };
});
cau(6, 'k6e', 'sa', 2, 'Diện tích và bán kính', r => {
  const [a, b, c] = r.tron(r.ch(HR)), k = r.i(1, 2), [x, y, z] = [a * k, b * k, c * k], s = (x + y + z) / 2, D = Math.round(dtH(x, y, z)), t = r.i(0, 2), v = [D, D / s, 2 * D / x][t]; if (!Number.isInteger(v * 2) && t) return;
  return { p: { x, y, z, t }, q: `Tam giác $ABC$ có $BC=${x}$, $CA=${y}$, $AB=${z}$. Tính ${['diện tích tam giác', 'bán kính đường tròn nội tiếp tam giác', 'độ dài đường cao kẻ từ $A$'][t]}.`, a: v, s: S(`$p=\\frac{${x}+${y}+${z}}2=${so(s)}$.`, `$S=\\sqrt{p(p-a)(p-b)(p-c)}=\\sqrt{${so(s)}\\cdot${so(s - x)}\\cdot${so(s - y)}\\cdot${so(s - z)}}=${D}$.`, ...(t === 1 ? [`$r=\\frac Sp=\\frac{${D}}{${so(s)}}=${so(v)}$.`] : t === 2 ? [`$h_a=\\frac{2S}a=\\frac{2\\cdot${D}}{${x}}=${so(v)}$.`] : [])) };
});
cau(6, 'k6f', 'sa', 3, 'Đo khoảng cách không tới được', r => {
  const c = r.i(4, 20) * 10, A = r.i(8, 15) * 5, B = r.i(8, 15) * 5, C = 180 - A - B; if (C < 20) return; const v = c * Math.sin(rad(B)) / Math.sin(rad(C)), t = r.ch(['gốc cây $C$ ở bờ bên kia sông', 'chiếc thuyền $C$ ngoài hồ', 'chân tháp $C$ ở bên kia hồ']);
  return { p: { c, A, B }, q: `Muốn đo khoảng cách từ $A$ đến ${t}, người ta lấy điểm $B$ cùng bờ với $A$, $AB=${c}$ m, đo được $\\widehat{CAB}=${do_(A)}$, $\\widehat{CBA}=${do_(B)}$. Tính $AC$ theo mét (làm tròn đến hàng đơn vị).`, a: Math.round(v), s: S(`$\\widehat C=180^\\circ-${do_(A)}-${do_(B)}=${do_(C)}$.`, `$\\frac{AC}{\\sin B}=\\frac{AB}{\\sin C}$ nên $AC=\\frac{${c}\\cdot\\sin${do_(B)}}{\\sin${do_(C)}}\\approx${so(tron(v, 1))}$ (m).`) };
});
cau(6, 'k6g', 'mc', 1, 'Tính bán kính đường tròn ngoại tiếp', r => {
  const a = r.i(2, 15), A = r.ch([30, 45, 60, 120, 135, 150]), c = (k, m) => a % m ? `\\frac{${a === 1 ? '' : a}\\sqrt${k}}{${m}}` : `${a / m === 1 ? '' : a / m}\\sqrt${k}`, K = { 30: String(a), 45: c(2, 2), 60: c(3, 3) }, g = A > 90 ? 180 - A : A, [T1, T2, T3] = r.ch([['A', 'B', 'C'], ['M', 'N', 'P'], ['D', 'E', 'F']]);
  return { p: { a, A }, q: `Tam giác $${T1}${T2}${T3}$ có $${T2}${T3}=${a}$, $\\widehat ${T1}=${do_(A)}$. Bán kính đường tròn ngoại tiếp tam giác bằng`, o: [K[g], ...Object.keys(K).filter(x => +x !== g).map(x => K[x]), c(3, 2), String(2 * a), fr(a, 2)].map(x => `$${x}$`), s: S(`Định lí sin: $\\frac{${T2}${T3}}{\\sin ${T1}}=2R$.`, `$R=\\frac{${a}}{2\\sin${do_(A)}}=${K[g]}$.`) };
});
}
