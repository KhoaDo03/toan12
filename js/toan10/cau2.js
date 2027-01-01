// Toán 10, bài 7 đến 14: vectơ, số gần đúng, các số đặc trưng
{
const S = (...a) => a, half = r => r.f() < .5, B4 = r => [0, 0, 0, 0].map(() => half(r)), do_ = d => `${so(d)}^\\circ`, rad = d => d * Math.PI / 180;
const V = (a, b) => `\\overrightarrow{${a}${b ?? ''}}`, v1 = a => `\\vec ${a}`, TEN4 = [['A', 'B', 'C', 'D'], ['M', 'N', 'P', 'Q'], ['E', 'F', 'G', 'H'], ['I', 'J', 'K', 'L'], ['R', 'S', 'T', 'U']], TEN3 = [['A', 'B', 'C'], ['M', 'N', 'P'], ['D', 'E', 'F'], ['H', 'I', 'K'], ['S', 'T', 'U']];
const td = a => `(${a.map(so).join(';')})`, BA = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [6, 8, 10], [9, 12, 15], [12, 16, 20]];
// ---- Bài 7. Các khái niệm mở đầu
cau(7, 'k7a', 'mc', 1, 'Đếm vectơ', r => {
  const n = r.i(3, 12), t = r.i(0, 1), A = r.ch(['A', 'M', 'O']);
  return { p: { n, t }, q: t ? `Cho $${n}$ điểm phân biệt, trong đó có điểm $${A}$. Có bao nhiêu vectơ khác $\\vec0$ có điểm đầu là $${A}$ và điểm cuối là một trong các điểm đã cho?` : `Cho $${n}$ điểm phân biệt. Có bao nhiêu vectơ khác $\\vec0$ có điểm đầu và điểm cuối thuộc các điểm đó?`, o: (t ? [n - 1, n, n + 1, 2 * (n - 1), n * (n - 1)] : [n * (n - 1), n * (n - 1) / 2, n * n, 2 * n, n * (n + 1), n * n - 2]).map(x => `$${x}$`), s: t ? S(`Điểm cuối phải khác $${A}$ nên còn $${n}-1=${n - 1}$ cách chọn.`) : S(`Điểm đầu có $${n}$ cách chọn, điểm cuối khác điểm đầu nên có $${n - 1}$ cách chọn.`, `Số vectơ: $${n}\\cdot${n - 1}=${n * (n - 1)}$.`) };
});
cau(7, 'k7b', 'mc', 1, 'Hai vectơ bằng nhau trong hình bình hành', r => {
  const [A, B, C, D] = r.ch(TEN4), [h, k] = r.ch([['hình bình hành', 0], ['hình chữ nhật', 0], ['hình vuông', 0], ['hình thoi', 0]]), C4 = [[[A, B], [D, C]], [[B, C], [A, D]], [[C, D], [B, A]], [[D, A], [C, B]], [[B, A], [C, D]], [[A, D], [B, C]]], i = r.i(0, 5), [u, v] = C4[i], f = [[v[1], v[0]], [u[1], u[0]], u[0] === A || u[1] === A ? [A, C] : [B, D], [B, D], [A, C]];
  return { p: { A, B, C, D, u }, q: `Cho ${h} $${A}${B}${C}${D}$. Vectơ nào bằng vectơ $${V(...u)}$?`, o: [v, ...f].map(x => `$${V(...x)}$`), s: S('Hai vectơ bằng nhau khi cùng hướng và cùng độ dài.', `$${u.join('')}$ và $${v.join('')}$ là hai cạnh đối, song song, bằng nhau và vẽ theo cùng một hướng nên $${V(...u)}=${V(...v)}$.`) };
});
const LD = { A: [1, 0], B: [.5, Math.sqrt(3) / 2], C: [-.5, Math.sqrt(3) / 2], D: [-1, 0], E: [-.5, -Math.sqrt(3) / 2], F: [.5, -Math.sqrt(3) / 2], O: [0, 0] }, hv = (a, b) => [LD[b][0] - LD[a][0], LD[b][1] - LD[a][1]], g0 = (u, v) => Math.hypot(u[0] - v[0], u[1] - v[1]) < 1e-9;
cau(7, 'k7c', 'mc', 2, 'Vectơ trong lục giác đều', r => {
  const K = Object.keys(LD), P = K.flatMap(a => K.filter(b => b !== a).map(b => [a, b])), u = r.ch(P), cung = half(r), W = hv(...u), dai = Math.hypot(...W), D = P.filter(x => x.join('') !== u.join('') && (cung ? g0(hv(...x), W) : g0(hv(...x), W.map(t => -t)) && x.join('') !== u[1] + u[0])), N = r.tron(P.filter(x => !g0(hv(...x), W) && !g0(hv(...x), W.map(t => -t)) && Math.abs(Math.hypot(...hv(...x)) - dai) < 1e-9)).slice(0, 2), DN = r.tron(P.filter(x => x.join('') !== u[1] + u[0] && g0(hv(...x), W.map(t => cung ? -t : t)) && x.join('') !== u.join(''))); if (!D.length || N.length < 2 || !DN.length) return; const d = r.ch(D);
  return { p: { u, cung }, q: `Cho lục giác đều $ABCDEF$ tâm $O$. Vectơ nào ${cung ? 'bằng' : 'đối của'} $${V(...u)}$?`, o: [d, DN[0], ...N].map(x => `$${V(...x)}$`), s: S(`Trong lục giác đều, các cạnh đối song song và tâm $O$ chia hình thành sáu tam giác đều bằng nhau.`, `$${V(...d)}$ cùng độ dài và ${cung ? 'cùng hướng' : 'ngược hướng'} với $${V(...u)}$.`) };
});
cau(7, 'k7d', 'tf', 2, 'Xét các vectơ trong hình chữ nhật', r => {
  const [x, y, z] = r.ch(BA), [a, b] = half(r) ? [x, y] : [y, x], [A, B, C, D] = r.ch(TEN4), [X, Y, Z, W] = B4(r);
  return { p: { a, b, X, Y, Z, W }, q: `Cho hình chữ nhật $${A}${B}${C}${D}$ tâm $O$ có $${A}${B}=${a}$, $${B}${C}=${b}$.`, y: [yDS(X, `$${V(A, B)}=${V(D, C)}$.`, `$${V(A, B)}=${V(C, D)}$.`, `$${V(A, B)}$ cùng hướng với $${V(D, C)}$ và ngược hướng với $${V(C, D)}$.`), yDS(Y, `$|${V(A, C)}|=${z}$.`, `$|${V(A, C)}|=${a + b}$.`, `$${A}${C}=\\sqrt{${a}^2+${b}^2}=${z}$.`), yDS(Z, `$|${V(A, C)}|=|${V(B, D)}|$.`, `$${V(A, C)}=${V(B, D)}$.`, 'Hai đường chéo dài bằng nhau nhưng không song song nên hai vectơ không bằng nhau, chỉ có độ dài bằng nhau.'), yDS(W, `$${V(O_(), C)}=${V(A, O_())}$.`, `$${V(O_(), C)}=${V(O_(), A)}$.`, `$O$ là trung điểm của $${A}${C}$ nên $${V(O_(), C)}=${V(A, O_())}$, còn $${V(O_(), A)}$ ngược hướng.`)] };
});
function O_() { return 'O'; }
cau(7, 'k7e', 'sa', 2, 'Tính độ dài vectơ', r => {
  const [x, y, z] = r.ch(BA), k = r.i(1, 3), t = r.i(0, 2), [A, B, C, D] = r.ch(TEN4), a = x * k, b = y * k, c = z * k;
  return { p: { a, b, t }, q: [`Cho hình chữ nhật $${A}${B}${C}${D}$ có $${A}${B}=${a}$, $${A}${D}=${b}$. Tính $|${V(A, C)}|$.`, `Cho hình thoi $${A}${B}${C}${D}$ có hai đường chéo $${A}${C}=${2 * a}$, $${B}${D}=${2 * b}$. Tính $|${V(A, B)}|$.`, `Cho tam giác $${A}${B}${C}$ cân tại $${A}$ có $${B}${C}=${2 * a}$, đường cao $${A}H=${b}$. Tính $|${V(A, B)}|$.`][t], a: c, s: S('Độ dài vectơ bằng độ dài đoạn thẳng nối điểm đầu và điểm cuối.', [`Tam giác $${A}${B}${C}$ vuông tại $${B}$: $${A}${C}=\\sqrt{${a}^2+${b}^2}=${c}$.`, `Hai đường chéo vuông góc tại trung điểm mỗi đường: $${A}${B}=\\sqrt{${a}^2+${b}^2}=${c}$.`, `$H$ là trung điểm của $${B}${C}$: $${A}${B}=\\sqrt{${b}^2+${a}^2}=${c}$.`][t]) };
});
// ---- Bài 8. Tổng và hiệu của hai vectơ
cau(8, 'k8a', 'mc', 1, 'Quy tắc ba điểm, quy tắc hiệu', r => {
  const [A, B, C] = r.tron(r.ch(TEN3)), t = r.i(0, 3), E = [[[A, B], '+', [B, C], [A, C]], [[A, B], '-', [A, C], [C, B]], [[A, B], '+', [C, A], [C, B]], [[A, C], '-', [B, C], [A, B]]][t], [u, d, v, k] = E, doi = [k[1], k[0]];
  return { p: { u, d, v }, q: `Với ba điểm $${[A, B, C].sort().join('$, $')}$ bất kì, $${V(...u)}${d}${V(...v)}$ bằng`, o: [k, doi, ...[[A, B], [B, A], [A, C], [C, A], [B, C], [C, B]].filter(x => x.join('') !== k.join('') && x.join('') !== doi.join(''))].map(x => `$${V(...x)}$`), s: [S('Quy tắc ba điểm: điểm cuối của vectơ trước trùng điểm đầu của vectơ sau.', `$${V(A, B)}+${V(B, C)}=${V(A, C)}$.`), S('Quy tắc hiệu: hai vectơ chung điểm đầu, kết quả đi từ điểm cuối của vectơ trừ đến điểm cuối của vectơ bị trừ.', `$${V(A, B)}-${V(A, C)}=${V(C, B)}$.`), S('Đổi thứ tự để dùng quy tắc ba điểm.', `$${V(C, A)}+${V(A, B)}=${V(C, B)}$.`), S(`$-${V(B, C)}=${V(C, B)}$.`, `$${V(A, C)}+${V(C, B)}=${V(A, B)}$.`)][t] };
});
cau(8, 'k8b', 'mc', 1, 'Quy tắc hình bình hành', r => {
  const L = r.ch(TEN4), i = r.i(0, 3), A = L[i], B = L[(i + 1) % 4], C = L[(i + 2) % 4], D = L[(i + 3) % 4];
  return { p: { L, i }, q: `Cho hình bình hành $${L.join('')}$. Khi đó $${V(A, B)}+${V(A, D)}$ bằng`, o: [[A, C], [B, D], [C, A], [D, B], [B, C]].map(x => `$${V(...x)}$`), s: S('Quy tắc hình bình hành: tổng hai vectơ cạnh chung gốc bằng vectơ đường chéo xuất phát từ gốc đó.', `$${V(A, B)}+${V(A, D)}=${V(A, C)}$.`) };
});
cau(8, 'k8c', 'sa', 2, 'Độ dài của vectơ tổng, vectơ hiệu', r => {
  const [x, y, z] = r.ch(BA), k = r.i(1, 2), [a, b] = half(r) ? [x * k, y * k] : [y * k, x * k], c = z * k, t = r.i(0, 3), [A, B, C, D] = r.ch(TEN4);
  return { p: { a, b, t }, q: [`Cho tam giác $${A}${B}${C}$ vuông tại $${A}$ có $${A}${B}=${a}$, $${A}${C}=${b}$. Tính $|${V(A, B)}+${V(A, C)}|$.`, `Cho tam giác $${A}${B}${C}$ vuông tại $${A}$ có $${A}${B}=${a}$, $${A}${C}=${b}$. Tính $|${V(A, B)}-${V(A, C)}|$.`, `Cho hình chữ nhật $${A}${B}${C}${D}$ có $${A}${B}=${a}$, $${B}${C}=${b}$. Tính $|${V(A, B)}+${V(A, D)}|$.`, `Cho tam giác $${A}${B}${C}$ vuông tại $${B}$ có $${A}${B}=${a}$, $${B}${C}=${b}$. Tính $|${V(A, B)}+${V(B, C)}|$.`][t], a: c, s: [S(`Dựng hình chữ nhật $${A}${B}D${C}$`.replace('D', D) + `: $${V(A, B)}+${V(A, C)}=${V(A, D)}$.`, `$${A}${D}=${B}${C}=\\sqrt{${a}^2+${b}^2}=${c}$.`), S(`$${V(A, B)}-${V(A, C)}=${V(C, B)}$.`, `$${C}${B}=\\sqrt{${a}^2+${b}^2}=${c}$.`), S(`$${V(A, B)}+${V(A, D)}=${V(A, C)}$.`, `$${A}${C}=\\sqrt{${a}^2+${b}^2}=${c}$.`), S(`$${V(A, B)}+${V(B, C)}=${V(A, C)}$.`, `$${A}${C}=\\sqrt{${a}^2+${b}^2}=${c}$.`)][t] };
});
cau(8, 'k8d', 'tf', 2, 'Xét các phép cộng, trừ vectơ', r => {
  const [A, B, C, D] = r.ch(TEN4), a = r.i(2, 15), [X, Y, Z, W] = B4(r);
  return { p: { a, X, Y, Z, W }, q: `Cho hình vuông $${A}${B}${C}${D}$ tâm $O$, cạnh bằng $${a}$.`, y: [yDS(X, `$${V(A, B)}+${V(A, D)}=${V(A, C)}$.`, `$${V(A, B)}+${V(A, D)}=${V(B, D)}$.`, `Theo quy tắc hình bình hành, tổng là vectơ đường chéo đi từ $${A}$: $${V(A, C)}$.`), yDS(Y, `$${V('O', A)}+${V('O', C)}=\\vec0$.`, `$${V('O', A)}+${V('O', B)}=\\vec0$.`, `$O$ là trung điểm của $${A}${C}$ nên $${V('O', A)}+${V('O', C)}=\\vec0$. Còn $${V('O', A)}$ và $${V('O', B)}$ không cùng phương.`), yDS(Z, `$|${V(A, B)}+${V(A, D)}|=${cT(a, 2)}$.`, `$|${V(A, B)}+${V(A, D)}|=${2 * a}$.`, `Tổng là $${V(A, C)}$, đường chéo hình vuông dài $${cT(a, 2)}$.`), yDS(W, `$${V(A, B)}-${V(A, D)}=${V(D, B)}$.`, `$${V(A, B)}-${V(A, D)}=${V(B, D)}$.`, `Quy tắc hiệu: $${V(A, B)}-${V(A, D)}=${V(D, B)}$.`)] };
});
cau(8, 'k8e', 'sa', 3, 'Hợp của hai lực', r => {
  const a = r.i(2, 20) * 5, b = r.i(2, 20) * 5, g = r.ch([60, 90, 120, 45]), v = Math.sqrt(a * a + b * b + 2 * a * b * Math.cos(rad(g)));
  return { p: { a, b, g }, q: `Hai lực $\\vec{F_1}$, $\\vec{F_2}$ cùng đặt tại một vật, độ lớn $${a}$ N và $${b}$ N, tạo với nhau góc $${do_(g)}$. Tính độ lớn hợp lực (làm tròn đến hàng đơn vị, đơn vị N).`, a: Math.round(v), s: S('Dựng hình bình hành, hợp lực là đường chéo. Góc của tam giác đối diện đường chéo đó bù với góc giữa hai lực.', `$F^2=F_1^2+F_2^2+2F_1F_2\\cos\\alpha=${a}^2+${b}^2+2\\cdot${a}\\cdot${b}\\cdot\\cos${do_(g)}\\approx${so(tron(v * v, 1))}$.`, `$F\\approx${so(tron(v, 1))}$, làm tròn được $${Math.round(v)}$ N.`) };
});
// ---- Bài 9. Tích của một vectơ với một số
const hv9 = (f, s) => f === '1' ? s : f === '-1' ? '-' + s : f + s;
cau(9, 'k9a', 'mc', 1, 'Điểm chia đoạn thẳng', r => {
  const n = r.i(3, 9), m = r.i(1, n - 1), t = r.i(0, 2), [A, B, M] = r.ch([['A', 'B', 'M'], ['C', 'D', 'N'], ['P', 'Q', 'I']]); if (ucln(m, n) > 1) return;
  const K = [[V(A, M), V(A, B), [m, n]], [V(M, A), V(M, B), [-m, n - m]], [V(B, M), V(A, B), [-(n - m), n]]][t], [p, q] = K[2];
  return { p: { m, n, t }, q: `Điểm $${M}$ nằm trên đoạn $${A}${B}$ sao cho $${A}${M}=\\frac{${m}}{${n}}${A}${B}$. Khẳng định nào đúng?`, o: [[p, q], [-p, q], [q, p], [-q, p], [q - Math.abs(p) || 1, q]].map(([u, v]) => `$${K[0]}=${hv9(fr(u, v), K[1])}$`), s: S(`Lấy $${A}${B}=${n}$ phần thì $${A}${M}=${m}$ phần, $${M}${B}=${n - m}$ phần.`, [`$${V(A, M)}$ cùng hướng với $${V(A, B)}$ nên hệ số dương.`, `$${M}$ nằm giữa nên $${V(M, A)}$ ngược hướng với $${V(M, B)}$, hệ số âm.`, `$${V(B, M)}$ ngược hướng với $${V(A, B)}$ nên hệ số âm.`][t], `$${K[0]}=${hv9(fr(p, q), K[1])}$.`) };
});
cau(9, 'k9b', 'mc', 2, 'Biểu diễn một vectơ theo hai vectơ', r => {
  const n = r.i(2, 6), m = r.i(1, n - 1), [A, B, C] = r.ch(TEN3), M = A === 'M' ? 'K' : 'M'; if (ucln(m, n) > 1) return; const K = (u, v) => `$${V(A, M)}=${hv9(fr(...u), V(A, B))}${v[0] < 0 ? '-' : '+'}${hv9(fr(Math.abs(v[0]), v[1]), V(A, C))}$`;
  return { p: { m, n }, q: `Cho tam giác $${A}${B}${C}$, điểm $${M}$ trên cạnh $${B}${C}$ sao cho $${B}${M}=\\frac{${m}}{${n}}${B}${C}$. Khẳng định nào đúng?`, o: [K([n - m, n], [m, n]), K([m, n], [n - m, n]), K([n - m, n], [-m, n]), K([1, 1], [m, n]), K([n + m, n], [-m, n])], s: S(`$${V(A, M)}=${V(A, B)}+${V(B, M)}=${V(A, B)}+${fr(m, n)}${V(B, C)}$.`, `$${V(B, C)}=${V(A, C)}-${V(A, B)}$.`, `Thu gọn: ${K([n - m, n], [m, n])}.`) };
});
cau(9, 'k9c', 'mc', 1, 'Hệ thức trung điểm, trọng tâm', r => {
  const [A, B, C] = r.ch(TEN3), t = r.i(0, 3), O = r.ch(['O', 'X', 'Z']), L = r.tron([A, B, C]), [P, Q, R] = L;
  const o = [[`${V(O, A)}+${V(O, B)}+${V(O, C)}=3${V(O, 'G')}`, `${V(O, A)}+${V(O, B)}+${V(O, C)}=2${V(O, 'G')}`, `${V(O, A)}+${V(O, B)}+${V(O, C)}=${V(O, 'G')}`, `${V(O, A)}+${V(O, B)}+${V(O, C)}=\\vec0`], [`${V('G', A)}+${V('G', B)}+${V('G', C)}=\\vec0`, `${V('G', A)}+${V('G', B)}=${V('G', C)}`, `${V('G', A)}+${V('G', B)}+${V('G', C)}=3${V('G', A)}`, `${V(A, 'G')}+${V(B, 'G')}=${V(C, 'G')}`], [`${V(O, P)}+${V(O, Q)}=2${V(O, 'J')}`, `${V(O, P)}+${V(O, Q)}=${V(O, 'J')}`, `${V(O, P)}-${V(O, Q)}=2${V(O, 'J')}`, `${V(O, P)}+${V(O, Q)}=\\vec0`], [`${V(R, 'G')}=\\frac23${V(R, 'J')}`, `${V(R, 'G')}=\\frac13${V(R, 'J')}`, `${V(R, 'G')}=\\frac32${V(R, 'J')}`, `${V(R, 'G')}=2${V(R, 'J')}`]][t];
  return { p: { t, P, Q, R, O, T: [A, B, C] }, q: `Cho tam giác $${A}${B}${C}$ có trọng tâm $G$${t > 1 ? `, $J$ là trung điểm của $${P}${Q}$` : ''}${t === 0 || t === 2 ? `, $${O}$ là điểm bất kì` : ''}. Khẳng định nào đúng?`, o: o.map(x => `$${x}$`), s: [S(`$${V('G', A)}+${V('G', B)}+${V('G', C)}=\\vec0$.`, `Chen điểm $${O}$ vào: $${V(O, A)}+${V(O, B)}+${V(O, C)}=3${V(O, 'G')}$.`), S('Trọng tâm tam giác có tổng ba vectơ nối tới ba đỉnh bằng $\\vec0$.'), S(`$J$ là trung điểm của $${P}${Q}$ nên $${V('J', P)}+${V('J', Q)}=\\vec0$.`, `Chen điểm $${O}$ vào được hệ số $2$.`), S('Trọng tâm cách đỉnh một khoảng bằng hai phần ba đường trung tuyến.', `$${V(R, 'G')}$ cùng hướng $${V(R, 'J')}$ nên hệ số là $\\frac23$.`)][t] };
});
cau(9, 'k9d', 'tf', 2, 'Xét trung điểm và trọng tâm của tam giác', r => {
  const [A, B, C] = r.ch(TEN3), [X, Y, Z, W] = B4(r), k = r.i(2, 9), K = A === 'M' ? 'J' : 'M';
  return { p: { k, X, Y, Z, W }, q: `Cho tam giác $${A}${B}${C}$ có $${K}$ là trung điểm của $${B}${C}$, $G$ là trọng tâm, $${B}${C}=${2 * k}$.`, y: [yDS(X, `$${V(A, B)}+${V(A, C)}=2${V(A, K)}$.`, `$${V(A, B)}+${V(A, C)}=${V(A, K)}$.`, `$${K}$ là trung điểm của $${B}${C}$ nên tổng bằng $2${V(A, K)}$.`), yDS(Y, `$${V('G', A)}=-2${V('G', K)}$.`, `$${V('G', A)}=2${V('G', K)}$.`, `$G$ nằm giữa $${A}$ và $${K}$, $G${A}=2G${K}$ nên hai vectơ ngược hướng, hệ số $-2$.`), yDS(Z, `$|${V(K, B)}+${V(K, C)}|=0$.`, `$|${V(K, B)}+${V(K, C)}|=${2 * k}$.`, `Hai vectơ $${V(K, B)}$, $${V(K, C)}$ đối nhau nên tổng là $\\vec0$.`), yDS(W, `$|${V(K, B)}-${V(K, C)}|=${2 * k}$.`, `$|${V(K, B)}-${V(K, C)}|=0$.`, `$${V(K, B)}-${V(K, C)}=${V(C, B)}$ có độ dài $${2 * k}$.`)] };
});
cau(9, 'k9e', 'sa', 2, 'Tính độ dài khi biết hệ thức vectơ', r => {
  const k = r.nz(-5, 5), L = r.i(2, 30); if (k === 1 || k === -1 || L * k % (1 - k)) return; const d = Math.abs(k * L / (1 - k)); // CA = k CB
  return { p: { k, L }, q: `Cho đoạn thẳng $AB=${L}$ và điểm $C$ thỏa mãn $${V('C', 'A')}=${k}${V('C', 'B')}$. Tính độ dài $AC$.`, a: d, s: S(k < 0 ? `Hệ số âm nên $C$ nằm giữa $A$ và $B$, $CA=${-k}CB$.` : `Hệ số dương nên $C$ nằm ngoài đoạn $AB$, $CA=${k}CB$.`, k < 0 ? `$CA+CB=${L}$, tức $${1 - k}CB=${L}$, $CB=${so(L / (1 - k))}$.` : `$CA-CB=${L}$, tức ${k === 2 ? `$CB=${L}$` : `$${k - 1}CB=${L}$, $CB=${so(L / (k - 1))}$`}.`, `$AC=${Math.abs(k)}\\cdot${so(L / Math.abs(1 - k))}=${d}$.`) };
});
// ---- Bài 10. Vectơ trong mặt phẳng tọa độ
const P2 = (r, k = 6) => [r.i(-k, k), r.i(-k, k)], tru2 = (a, b) => [a[0] - b[0], a[1] - b[1]];
cau(10, 'k10a', 'mc', 1, 'Tọa độ của vectơ qua hai điểm', r => {
  const A = P2(r), B = P2(r), [X, Y] = r.ch([['A', 'B'], ['M', 'N'], ['C', 'D']]), u = tru2(B, A);
  return { p: { A, B }, q: `Trong mặt phẳng $Oxy$, cho $${X}${td(A)}$ và $${Y}${td(B)}$. Tọa độ của $${V(X, Y)}$ là`, o: [u, tru2(A, B), [A[0] + B[0], A[1] + B[1]], [u[0], A[1] + B[1]], [u[1], u[0]]].map(x => `$${td(x)}$`), s: S('Lấy tọa độ điểm cuối trừ tọa độ điểm đầu.', `$${V(X, Y)}=(${B[0]}-${am(A[0])};${B[1]}-${am(A[1])})=${td(u)}$.`) };
});
cau(10, 'k10b', 'mc', 1, 'Cộng, trừ, nhân vectơ theo tọa độ', r => {
  const a = P2(r, 5), b = P2(r, 5), m = r.nz(-3, 4), n = r.nz(-3, 4), f = (p, q) => [p * a[0] + q * b[0], p * a[1] + q * b[1]], u = f(m, n);
  return { p: { a, b, m, n }, q: `Cho $\\vec a=${td(a)}$ và $\\vec b=${td(b)}$. Tọa độ của $${hs(m)}\\vec a${n < 0 ? '-' : '+'}${hs(Math.abs(n))}\\vec b$ là`, o: [u, f(m, -n), f(n, m), [u[0], -u[1]], [u[1], u[0]], f(-m, n)].map(x => `$${td(x)}$`), s: S(`Hoành độ: $${m}\\cdot${am(a[0])}${n < 0 ? '-' : '+'}${Math.abs(n)}\\cdot${am(b[0])}=${u[0]}$.`, `Tung độ: $${m}\\cdot${am(a[1])}${n < 0 ? '-' : '+'}${Math.abs(n)}\\cdot${am(b[1])}=${u[1]}$.`) };
});
cau(10, 'k10c', 'sa', 2, 'Tính khoảng cách giữa hai điểm', r => {
  const [x, y, z] = r.ch(BA), A = P2(r, 7), h = half(r) ? [x, y] : [y, x], B = [A[0] + h[0] * (half(r) ? 1 : -1), A[1] + h[1] * (half(r) ? 1 : -1)], u = tru2(B, A);
  return { p: { A, B }, q: `Trong mặt phẳng $Oxy$, cho $A${td(A)}$ và $B${td(B)}$. Tính độ dài đoạn thẳng $AB$.`, a: z, s: S(`$${V('A', 'B')}=${td(u)}$.`, `$AB=\\sqrt{${am(u[0])}^2+${am(u[1])}^2}=\\sqrt{${z * z}}=${z}$.`) };
});
cau(10, 'k10d', 'tf', 2, 'Xét ba điểm trong mặt phẳng tọa độ', r => {
  const A = P2(r, 5), B = P2(r, 5), [X, Y, Z, W] = B4(r), G = P2(r, 3), C = [3 * G[0] - A[0] - B[0], 3 * G[1] - A[1] - B[1]], u = tru2(B, A), v = tru2(C, A), d = u[0] * v[1] - u[1] * v[0]; if (!d || Math.max(...C.map(Math.abs)) > 12 || (A[0] + B[0]) % 2 || (A[1] + B[1]) % 2 || !(G[0] || G[1])) return; const I = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], n = u[0] ** 2 + u[1] ** 2;
  return { p: { A, B, C, X, Y, Z, W }, q: `Trong mặt phẳng $Oxy$, cho $A${td(A)}$, $B${td(B)}$, $C${td(C)}$.`, y: [yDS(X, `Trung điểm của $AB$ là $I${td(I)}$.`, `Trung điểm của $AB$ là $I${td([I[0] + 1, I[1]])}$.`, `$\\left(\\frac{${A[0]}${pm(B[0])}}2;\\frac{${A[1]}${pm(B[1])}}2\\right)=${td(I)}$.`), yDS(Y, `Trọng tâm tam giác $ABC$ là $G${td(G)}$.`, `Trọng tâm tam giác $ABC$ là $G${td([G[0], G[1] + 1])}$.`, `Cộng tọa độ ba đỉnh rồi chia $3$: $G${td(G)}$.`), yDS(Z, `$AB=${canT(n)}$.`, `$AB=${canT(n + (Number.isInteger(Math.sqrt(n + 1)) ? 2 : 1))}$.`, `$AB=\\sqrt{${am(u[0])}^2+${am(u[1])}^2}=${canT(n)}$.`), yDS(W, 'Ba điểm $A$, $B$, $C$ không thẳng hàng.', 'Ba điểm $A$, $B$, $C$ thẳng hàng.', `$${V('A', 'B')}=${td(u)}$, $${V('A', 'C')}=${td(v)}$: $${am(u[0])}\\cdot${am(v[1])}\\ne${am(u[1])}\\cdot${am(v[0])}$ nên hai vectơ không cùng phương.`)] };
});
cau(10, 'k10e', 'sa', 2, 'Tìm tọa độ theo điều kiện', r => {
  const t = half(r), A = P2(r, 5), B = P2(r, 5), C = P2(r, 5), u = tru2(B, A), v = tru2(C, A); if (u[0] * v[1] === u[1] * v[0]) return;
  if (t) { const D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]]; return { p: { t, A, B, C }, q: `Cho $A${td(A)}$, $B${td(B)}$, $C${td(C)}$. Điểm $D(x;y)$ sao cho $ABCD$ là hình bình hành. Tính $x+y$.`, a: D[0] + D[1], s: S(`$ABCD$ là hình bình hành khi $${V('A', 'D')}=${V('B', 'C')}=${td(tru2(C, B))}$.`, `$D(${A[0]}${pm(C[0] - B[0])};${A[1]}${pm(C[1] - B[1])})=${td(D)}$.`, `$x+y=${D[0] + D[1]}$.`) }; }
  const k = r.nz(-3, 3), M = [A[0] + k * u[0], A[1] + k * u[1]]; if (!u[0] || !u[1] || k === 1) return;
  return { p: { t, A, B, x: M[0] }, q: `Cho $A${td(A)}$, $B${td(B)}$. Tìm $m$ để ba điểm $A$, $B$, $C(${M[0]};m)$ thẳng hàng.`, a: M[1], s: S(`$${V('A', 'B')}=${td(u)}$, $${V('A', 'C')}=(${M[0] - A[0]};m${A[1] ? pm(-A[1]) : ''})$.`, `Cùng phương: $\\frac{${M[0] - A[0]}}{${u[0]}}=\\frac{m${A[1] ? pm(-A[1]) : ''}}{${u[1]}}$.`, `$m=${A[1]}${pm(k * u[1])}=${M[1]}$.`) };
});
cau(10, 'k10f', 'mc', 1, 'Trung điểm, trọng tâm theo tọa độ', r => {
  const t = half(r), A = P2(r), B = P2(r), C = P2(r), c = [0, 1].map(i => t ? [A[i] + B[i], 2] : [A[i] + B[i] + C[i], 3]), F = x => `$\\left(${x.map(v => fr(...v)).join(';')}\\right)$`, sw = [0, 1].map(i => [A[i] - B[i], 2]), tg = [0, 1].map(i => t ? [A[i] + B[i], 1] : [A[i] + B[i] + C[i], 2]);
  return { p: { t, A, B, C }, q: t ? `Cho $A${td(A)}$ và $B${td(B)}$. Tọa độ trung điểm của đoạn thẳng $AB$ là` : `Cho tam giác $ABC$ có $A${td(A)}$, $B${td(B)}$, $C${td(C)}$. Tọa độ trọng tâm của tam giác là`, o: [F(c), F(tg), F([c[1], c[0]]), F(sw), F([c[0], [-c[1][0], c[1][1]]])], s: S(t ? 'Trung điểm: trung bình cộng tọa độ hai đầu mút.' : 'Trọng tâm: trung bình cộng tọa độ ba đỉnh.', `Kết quả: ${F(c)}.`) };
});
// ---- Bài 11. Tích vô hướng
const COS = { 0: ['1', 1], 30: ['\\frac{\\sqrt3}2', 0], 45: ['\\frac{\\sqrt2}2', 0], 60: ['\\frac12', .5], 90: ['0', 0], 120: ['-\\frac12', -.5], 180: ['-1', -1] };
cau(11, 'k11a', 'mc', 1, 'Tính tích vô hướng theo định nghĩa', r => {
  const g = r.ch([30, 45, 60, 90, 120, 180, 60, 120]), a = r.i(2, 9), b = r.i(2, 9), n = a * b, K = { 30: cS(n, 3), 45: cS(n, 2), 60: fr(n, 2), 90: '0', 120: fr(-n, 2), 180: String(-n) };
  return { p: { a, b, g }, q: `Cho $|\\vec a|=${a}$, $|\\vec b|=${b}$ và góc giữa $\\vec a$, $\\vec b$ bằng $${do_(g)}$. Tích vô hướng $\\vec a\\cdot\\vec b$ bằng`, o: [K[g], String(n), K[g === 30 ? 60 : g === 60 ? 30 : 60], K[120], K[30], String(-n)].map(x => `$${x}$`), s: S(`$\\vec a\\cdot\\vec b=|\\vec a|\\cdot|\\vec b|\\cdot\\cos(\\vec a,\\vec b)=${a}\\cdot${b}\\cdot\\cos${do_(g)}=${K[g]}$.`) };
});
function cS(n, k) { return n % 2 ? `\\frac{${n}\\sqrt${k}}2` : `${n / 2 === 1 ? '' : n / 2}\\sqrt${k}`; }
cau(11, 'k11b', 'mc', 1, 'Tính tích vô hướng theo tọa độ', r => {
  const a = P2(r, 7), b = P2(r, 7), v = vh(a, b); return { p: { a, b }, q: `Cho $\\vec a=${td(a)}$ và $\\vec b=${td(b)}$. Tích vô hướng $\\vec a\\cdot\\vec b$ bằng`, o: [v, a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0], a[0] * b[1] - a[1] * b[0], -v, v + 1, v - 2].map(x => `$${x}$`), s: S(`$\\vec a\\cdot\\vec b=${a[0]}\\cdot${am(b[0])}${a[1] < 0 ? '-' : '+'}${Math.abs(a[1])}\\cdot${am(b[1])}=${v}$.`) };
});
cau(11, 'k11c', 'sa', 2, 'Góc giữa hai vectơ, điều kiện vuông góc', r => {
  const a = P2(r, 6), b = P2(r, 6), t = half(r); if (!(a[0] || a[1]) || !(b[0] || b[1])) return;
  if (t) { const c = vh(a, b) / Math.hypot(...a) / Math.hypot(...b), g = Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI; if (Math.abs(g % 1 - .5) < .02) return; return { p: { t, a, b }, q: `Góc giữa hai vectơ $\\vec a=${td(a)}$ và $\\vec b=${td(b)}$ bằng bao nhiêu độ (làm tròn đến hàng đơn vị)?`, a: Math.round(g), s: S(`$\\vec a\\cdot\\vec b=${vh(a, b)}$, $|\\vec a|=${canT(vh(a, a))}$, $|\\vec b|=${canT(vh(b, b))}$.`, `$\\cos(\\vec a,\\vec b)=\\frac{\\vec a\\cdot\\vec b}{|\\vec a||\\vec b|}\\approx${so(tron(c, 3))}$.`, `Góc xấp xỉ $${so(tron(g, 1))}^\\circ$, làm tròn được $${Math.round(g)}^\\circ$.`) }; }
  const m = r.i(-9, 9), x = a[0], y = a[1]; if (!x || !y || y * m % x) return; const k = -y * m / x; if (!k && !m) return; // a·(k; m)=0, tìm k
  return { p: { t, a, m }, q: `Tìm $k$ để hai vectơ $\\vec a=${td(a)}$ và $\\vec b=(k;${m})$ vuông góc với nhau.`, a: k, s: S('$\\vec a\\perp\\vec b$ khi $\\vec a\\cdot\\vec b=0$.', `$${hs(x)}k${pm(y * m)}=0$, suy ra $k=${k}$.`) };
});
cau(11, 'k11d', 'tf', 2, 'Xét hai vectơ cho bằng tọa độ', r => {
  const a = P2(r, 5), b = P2(r, 5), v = vh(a, b), [X, Y, Z, W] = B4(r), n = vh(a, a), d = a[0] * b[1] - a[1] * b[0]; if (!v || !n || !vh(b, b) || !d) return; const s = [a[0] + b[0], a[1] + b[1]], g = v > 0 ? 'nhọn' : 'tù';
  return { p: { a, b, X, Y, Z, W }, q: `Cho $\\vec a=${td(a)}$ và $\\vec b=${td(b)}$.`, y: [yDS(X, `$\\vec a\\cdot\\vec b=${v}$.`, `$\\vec a\\cdot\\vec b=${-v}$.`, `$${a[0]}\\cdot${am(b[0])}${a[1] < 0 ? '-' : '+'}${Math.abs(a[1])}\\cdot${am(b[1])}=${v}$.`), yDS(Y, `$|\\vec a|=${canT(n)}$.`, `$|\\vec a|=${n === 1 ? 2 : n}$.`, `$|\\vec a|=\\sqrt{${am(a[0])}^2+${am(a[1])}^2}=${canT(n)}$.`), yDS(Z, `Góc giữa $\\vec a$ và $\\vec b$ là góc ${g}.`, `Góc giữa $\\vec a$ và $\\vec b$ là góc ${v > 0 ? 'tù' : 'nhọn'}.`, `$\\vec a\\cdot\\vec b=${v}${v > 0 ? '>' : '<'}0$ nên côsin của góc ${v > 0 ? 'dương' : 'âm'}.`), yDS(W, 'Hai vectơ không cùng phương.', 'Hai vectơ cùng phương.', `$${am(a[0])}\\cdot${am(b[1])}-${am(a[1])}\\cdot${am(b[0])}=${d}\\ne0$.`)] };
});
cau(11, 'k11e', 'sa', 3, 'Tích vô hướng khi biết ba cạnh tam giác', r => {
  const a = r.i(3, 14), b = r.i(3, 14), c = r.i(3, 14), v = (b * b + c * c - a * a) / 2; if (a >= b + c || b >= a + c || c >= a + b) return;
  return { p: { a, b, c }, q: `Tam giác $ABC$ có $AB=${c}$, $AC=${b}$, $BC=${a}$. Tính $${V('A', 'B')}\\cdot${V('A', 'C')}$.`, a: v, s: S(`$${V('B', 'C')}=${V('A', 'C')}-${V('A', 'B')}$ nên $BC^2=AC^2+AB^2-2${V('A', 'B')}\\cdot${V('A', 'C')}$.`, `$${V('A', 'B')}\\cdot${V('A', 'C')}=\\frac{${c}^2+${b}^2-${a}^2}2=${so(v)}$.`) };
});
cau(11, 'k11f', 'sa', 2, 'Tính công của một lực', r => {
  const F = r.i(4, 40) * 5, s = r.i(3, 30), g = r.ch([30, 45, 60, 20, 35, 40, 50]), v = F * s * Math.cos(rad(g)), [x, y] = r.ch([['kéo một chiếc vali', 'theo mặt sàn nằm ngang'], ['kéo một thùng hàng', 'trên sàn nằm ngang'], ['kéo xe trượt', 'trên mặt tuyết phẳng']]);
  return { p: { F, s, g }, q: `Một người ${x} bằng lực có độ lớn $${F}$ N, hợp với phương ngang góc $${do_(g)}$, làm vật đi được $${s}$ m ${y}. Tính công của lực theo đơn vị jun (làm tròn đến hàng đơn vị).`, a: Math.round(v), s: S('Công là tích vô hướng của lực và độ dịch chuyển.', `$A=F\\cdot s\\cdot\\cos\\alpha=${F}\\cdot${s}\\cdot\\cos${do_(g)}\\approx${so(tron(v, 1))}$ (J).`) };
});
// ---- Bài 12. Số gần đúng và sai số
const HANG = { 1e-3: 'hàng phần nghìn', 1e-2: 'hàng phần trăm', .1: 'hàng phần mười', 1: 'hàng đơn vị', 10: 'hàng chục', 100: 'hàng trăm', 1000: 'hàng nghìn', 1e4: 'hàng chục nghìn' }, lam = (x, h) => tron(Math.round(x / h + 1e-9) * h, 6), vs = (x, n) => x.toFixed(n).replace('.', '{,}'), viet = (x, h) => h < 1 ? vs(x, Math.round(-Math.log10(h))) : String(x);
cau(12, 'k12a', 'mc', 1, 'Làm tròn số', r => {
  const h = r.ch([.01, .1, 1, 100, 1000]), x = h < 1 || h === 1 ? tron(r.i(1000, 99999) * (h === .01 ? 1e-4 : h === .1 ? 1e-3 : 1e-2), 5) : r.i(12345, 987654), v = lam(x, h), cut = tron(Math.floor(x / h) * h, 6), up = tron(Math.ceil(x / h) * h, 6); if (Math.abs(x / h - v / h) < 1e-9 || Math.abs(Math.abs(x / h - v / h) - .5) < 1e-6) return;
  return { p: { x, h }, q: `Làm tròn số $${so(x)}$ đến ${HANG[h]} được`, o: [v, v === cut ? up : cut, tron(v + h * 2, 6), lam(x, h * 10), tron(v - 2 * h, 6)].map(t => `$${viet(t, h)}$`), s: S('Xét chữ số ngay sau hàng cần làm tròn: nhỏ hơn $5$ thì giữ nguyên, từ $5$ trở lên thì cộng thêm $1$.', `Kết quả: $${viet(v, h)}$.`) };
});
cau(12, 'k12b', 'mc', 2, 'Quy tròn theo độ chính xác', r => {
  const e = r.i(0, 3), d = r.i(1, 9) * 10 ** e, h = 10 ** (e + 1), a = r.i(12000, 990000), v = lam(a, h); if (Math.abs(Math.abs(a / h - v / h) - .5) < 1e-6 || a === v) return;
  return { p: { a, d }, q: `Cho số gần đúng $a=${a}$ với độ chính xác $d=${d}$. Số quy tròn của $a$ là`, o: [v, lam(a, h / 10) === v ? v + h / 10 : lam(a, h / 10), lam(a, h * 10), v + h, v - h].map(t => `$${t}$`), s: S(`Độ chính xác $d=${d}$ nhỏ hơn $${h}$ và không nhỏ hơn $${h / 10}$ nên làm tròn đến ${HANG[h]}.`, `$a\\approx${v}$.`) };
});
cau(12, 'k12c', 'sa', 1, 'Tính sai số tuyệt đối', r => {
  const A = r.i(1001, 99999) / 1000, n = r.i(0, 2), a = lam(A, 10 ** -n), v = tron(Math.abs(A - a), 6); if (!v) return;
  return { p: { A, a }, q: `Số đúng là $${so(A)}$, số gần đúng là $${so(a)}$. Tính sai số tuyệt đối.`, a: v, s: S('Sai số tuyệt đối: $\\Delta_a=|\\overline a-a|$.', `$|${so(A)}-${so(a)}|=${so(v)}$.`) };
});
cau(12, 'k12d', 'tf', 2, 'Xét một phép đo', r => {
  const a = r.i(20, 900), d = r.ch([.1, .2, .3, .5, 1, 2]), [X, Y, Z, W] = B4(r), c = tron(d / a * 100, 3), [v, dv] = r.ch([['chiều dài một cái bàn', 'cm'], ['cân nặng một bao hàng', 'kg'], ['chiều cao một cái cây', 'cm'], ['quãng đường chạy', 'm']]);
  return { p: { a, d, X, Y, Z, W }, q: `Đo ${v} được kết quả $${a}\\pm${so(d)}$ (${dv}).`, y: [yDS(X, `Số đúng nằm trong đoạn $[${so(a - d)};${so(a + d)}]$.`, `Số đúng chắc chắn bằng $${a}$.`, `$${a}\\pm${so(d)}$ nghĩa là số đúng từ $${so(a - d)}$ đến $${so(a + d)}$.`), yDS(Y, `Sai số tuyệt đối không vượt quá $${so(d)}$.`, `Sai số tuyệt đối bằng đúng $${so(d)}$.`, `Độ chính xác $d=${so(d)}$ chỉ là mức sai số tối đa.`), yDS(Z, `Sai số tương đối không vượt quá $\\frac{${so(d)}}{${a}}$.`, `Sai số tương đối không vượt quá $\\frac{${so(d)}}{${10 * a}}$.`, `$\\delta_a=\\frac{\\Delta_a}{|a|}\\le\\frac{d}{|a|}=\\frac{${so(d)}}{${a}}$.`), yDS(W, `Phép đo $${10 * a}\\pm${so(d)}$ có sai số tương đối nhỏ hơn.`, `Phép đo $${10 * a}\\pm${so(d)}$ có sai số tương đối lớn hơn.`, 'Cùng độ chính xác mà số đo lớn hơn thì tỉ số $\\frac d{|a|}$ nhỏ hơn, phép đo chính xác hơn.')] };
});
cau(12, 'k12e', 'sa', 2, 'Ước lượng sai số tương đối', r => {
  const a = r.i(15, 400), d = r.ch([.1, .2, .3, .5, 1, 2, 3]), v = d / a * 100; return { p: { a, d }, q: `Một phép đo cho kết quả $${a}\\pm${so(d)}$. Sai số tương đối không vượt quá bao nhiêu phần trăm (làm tròn đến hàng phần trăm)?`, a: tron(v, 2), s: S('$\\delta_a\\le\\frac d{|a|}$.', `$\\frac{${so(d)}}{${a}}\\cdot100\\%\\approx${so(tron(v, 2))}\\%$.`) };
});
// ---- Bài 13. Các số đặc trưng đo xu thế trung tâm
const mau = (r, n, a, b) => Array.from({ length: n }, () => r.i(a, b)), xep = L => [...L].sort((a, b) => a - b), tg = L => L.reduce((a, b) => a + b, 0), tv = L => { const n = L.length; return n % 2 ? L[(n - 1) / 2] : (L[n / 2 - 1] + L[n / 2]) / 2; }, tp = L => { const s = xep(L), n = s.length, h = Math.floor(n / 2); return [tv(s.slice(0, h)), tv(s), tv(s.slice(n - h))]; }, ds = L => L.map(so).join(';\\ ');
const BC = [['Điểm kiểm tra của một nhóm học sinh', 4, 10], ['Số trang sách đọc mỗi ngày của Minh', 5, 30], ['Số khách đến quán mỗi giờ', 8, 40], ['Số bàn thắng của các đội', 1, 15], ['Nhiệt độ các ngày trong đợt đo (độ C)', 18, 36]];
cau(13, 'k13a', 'mc', 1, 'Tìm trung vị', r => {
  const [t, a, b] = r.ch(BC), n = r.i(5, 9), L = mau(r, n, a, b), s = xep(L), v = tv(s), g = tv(L); return { p: { L }, q: `${t}: $${ds(L)}$. Trung vị của mẫu số liệu là`, o: [v, g, tron(tg(L) / n, 1), s[Math.floor(n / 2)] + 1, s[Math.floor(n / 2) - 1] - 1, v + 1.5].map(x => `$${so(x)}$`), s: S(`Xếp tăng dần: $${ds(s)}$.`, n % 2 ? `$n=${n}$ lẻ nên trung vị là số đứng giữa: $${so(v)}$.` : `$n=${n}$ chẵn nên trung vị là trung bình cộng hai số đứng giữa: $\\frac{${s[n / 2 - 1]}+${s[n / 2]}}2=${so(v)}$.`) };
});
cau(13, 'k13b', 'sa', 1, 'Tính số trung bình', r => {
  const [t, a, b] = r.ch(BC), n = r.ch([4, 5, 5, 8, 10]), L = mau(r, n, a, b), T_ = tg(L); return { p: { L }, q: `${t}: $${ds(L)}$. Tính số trung bình.`, a: T_ / n, s: S(`Tổng các số liệu: $${L.join('+')}=${T_}$.`, `$\\overline x=\\frac{${T_}}{${n}}=${so(T_ / n)}$.`) };
});
cau(13, 'k13c', 'sa', 2, 'Tìm tứ phân vị', r => {
  const [t, a, b] = r.ch(BC), n = r.i(7, 12), L = mau(r, n, a, b), s = xep(L), h = Math.floor(n / 2), k = half(r), Q = tp(L); return { p: { L, k }, q: `${t}: $${ds(L)}$. Tìm tứ phân vị thứ ${k ? 'nhất $Q_1$' : 'ba $Q_3$'}.`, a: Q[k ? 0 : 2], s: S(`Xếp tăng dần: $${ds(s)}$.`, `Trung vị $Q_2=${so(Q[1])}$.${n % 2 ? ' $n$ lẻ nên bỏ số đứng giữa ra khi chia hai nửa.' : ''}`, `Nửa ${k ? 'bên trái' : 'bên phải'}: $${ds(k ? s.slice(0, h) : s.slice(n - h))}$, trung vị của nửa này là $${so(Q[k ? 0 : 2])}$.`) };
});
cau(13, 'k13d', 'tf', 2, 'Xét trung bình, trung vị, mốt', r => {
  const [t, a, b] = r.ch(BC), n = r.ch([8, 10]), L = mau(r, n, a, b), s = xep(L), dem = {}; L.forEach(x => dem[x] = (dem[x] || 0) + 1); const M = Math.max(...Object.values(dem)), mo = Object.keys(dem).filter(x => dem[x] === M); if (mo.length > 1 || M < 2) return; const [X, Y, Z, W] = B4(r), v = tv(s), tb = tg(L) / n, khac = s.find(x => x !== +mo[0]);
  return { p: { L, X, Y, Z, W }, q: `${t}: $${ds(L)}$.`, y: [yDS(X, `Số trung bình bằng $${so(tb)}$.`, `Số trung bình bằng $${so(tb + 1)}$.`, `$\\frac{${tg(L)}}{${n}}=${so(tb)}$.`), yDS(Y, `Trung vị bằng $${so(v)}$.`, `Trung vị bằng $${so(v + .5)}$.`, `Xếp tăng dần: $${ds(s)}$, hai số giữa là $${s[n / 2 - 1]}$ và $${s[n / 2]}$.`), yDS(Z, `Mốt của mẫu số liệu là $${mo[0]}$.`, `Mốt của mẫu số liệu là $${khac}$.`, `$${mo[0]}$ xuất hiện nhiều nhất, $${M}$ lần.`), yDS(W, `Nếu mỗi số liệu tăng thêm $2$ thì số trung bình tăng thêm $2$.`, `Nếu mỗi số liệu tăng thêm $2$ thì số trung bình tăng thêm $${2 * n}$.`, `Tổng tăng $${2 * n}$, chia cho $${n}$ được $2$.`)] };
});
cau(13, 'k13e', 'mc', 2, 'Tìm số liệu chưa biết khi biết số trung bình', r => {
  const [t, a, b] = r.ch(BC), n = r.i(5, 8), L = mau(r, n, a, b), x = L[n - 1], T_ = tg(L); if (T_ % n) return; const m = T_ / n; return { p: { L: L.slice(0, -1), m, n }, q: `${t} gồm $${n}$ số: $${ds(L.slice(0, -1))};\\ x$. Biết số trung bình là $${m}$, tìm $x$.`, o: [x, x + 1, x - 1, m, x + 2, x - 2].map(v => `$${v}$`), s: S(`Tổng $${n}$ số: $${n}\\cdot${m}=${T_}$.`, `$x=${T_}-${T_ - x}=${x}$.`) };
});
// ---- Bài 14. Các số đặc trưng đo độ phân tán
const ps = L => { const m = tg(L) / L.length; return tg(L.map(x => (x - m) ** 2)) / L.length; };
cau(14, 'k14a', 'mc', 1, 'Tính khoảng biến thiên', r => {
  const [t, a, b] = r.ch(BC), n = r.i(6, 10), L = mau(r, n, a, b), s = xep(L), R = s[n - 1] - s[0]; if (!R) return; return { p: { L }, q: `${t}: $${ds(L)}$. Khoảng biến thiên của mẫu số liệu là`, o: [R, s[n - 1], s[n - 1] + s[0], Math.abs(L[n - 1] - L[0]), R + 1, R - 1, n].map(x => `$${x}$`), s: S(`Số lớn nhất là $${s[n - 1]}$, số nhỏ nhất là $${s[0]}$.`, `$R=${s[n - 1]}-${s[0]}=${R}$.`) };
});
cau(14, 'k14b', 'sa', 2, 'Tính khoảng tứ phân vị', r => {
  const [t, a, b] = r.ch(BC), n = r.i(7, 12), L = mau(r, n, a, b), s = xep(L), h = Math.floor(n / 2), Q = tp(L); return { p: { L }, q: `${t}: $${ds(L)}$. Tính khoảng tứ phân vị.`, a: Q[2] - Q[0], s: S(`Xếp tăng dần: $${ds(s)}$.`, `Nửa trái $${ds(s.slice(0, h))}$ cho $Q_1=${so(Q[0])}$. Nửa phải $${ds(s.slice(n - h))}$ cho $Q_3=${so(Q[2])}$.`, `$\\Delta_Q=Q_3-Q_1=${so(Q[2])}-${so(Q[0])}=${so(Q[2] - Q[0])}$.`) };
});
cau(14, 'k14c', 'sa', 2, 'Tính phương sai, độ lệch chuẩn', r => {
  const [t, a, b] = r.ch(BC), n = r.ch([4, 5, 6]), L = mau(r, n, a, Math.min(b, a + 9)), T_ = tg(L); if (T_ % n) return; const m = T_ / n, v = ps(L), k = half(r); if (!v) return;
  return { p: { L, k }, q: `${t}: $${ds(L)}$. Tính ${k ? 'phương sai' : 'độ lệch chuẩn'} (làm tròn đến hàng phần trăm).`, a: tron(k ? v : Math.sqrt(v), 2), s: S(`$\\overline x=\\frac{${T_}}{${n}}=${m}$.`, `$s^2=\\frac{${L.map(x => `${am(x - m)}^2`).join('+')}}{${n}}${Math.abs(v - tron(v, 2)) < 1e-9 ? '=' : '\\approx '}${so(tron(v, 2))}$.`, ...(k ? [] : [`$s=\\sqrt{s^2}\\approx ${so(tron(Math.sqrt(v), 2))}$.`])) };
});
cau(14, 'k14d', 'tf', 2, 'Xét các số đo độ phân tán', r => {
  const [t, a, b] = r.ch(BC), n = r.ch([8, 10]), L = mau(r, n, a, b), s = xep(L), Q = tp(L), [X, Y, Z, W] = B4(r), R = s[n - 1] - s[0], d = Q[2] - Q[0], c = r.i(2, 5); if (!d || R === d) return;
  return { p: { L, c, X, Y, Z, W }, q: `${t}: $${ds(L)}$.`, y: [yDS(X, `Khoảng biến thiên bằng $${R}$.`, `Khoảng biến thiên bằng $${R + 2}$.`, `$${s[n - 1]}-${s[0]}=${R}$.`), yDS(Y, `$Q_1=${so(Q[0])}$.`, `$Q_1=${so(Q[0] + 1)}$.`, `Nửa trái sau khi xếp: $${ds(s.slice(0, n / 2))}$, trung vị là $${so(Q[0])}$.`), yDS(Z, `Khoảng tứ phân vị bằng $${so(d)}$.`, `Khoảng tứ phân vị bằng $${so(d + 1)}$.`, `$Q_3-Q_1=${so(Q[2])}-${so(Q[0])}=${so(d)}$.`), yDS(W, `Cộng thêm $${c}$ vào mỗi số liệu thì phương sai không đổi.`, `Cộng thêm $${c}$ vào mỗi số liệu thì phương sai tăng thêm $${c}$.`, 'Mọi số và số trung bình cùng tăng như nhau nên độ lệch so với trung bình giữ nguyên.')] };
});
cau(14, 'k14e', 'mc', 2, 'Tìm giá trị ngoại lệ', r => {
  const q1 = r.i(10, 30), d = 2 * r.i(2, 6), q3 = q1 + d, lo = q1 - 1.5 * d, hi = q3 + 1.5 * d, t = half(r), dg = t ? hi + r.i(1, 5) : lo - r.i(1, 5), N = [hi, lo, q1 - 1, q3 + 1, q1 + d / 2, hi - 1, lo + 1].filter(x => x !== dg); return { p: { q1, q3 }, q: `Mẫu số liệu có $Q_1=${q1}$, $Q_3=${q3}$. Số nào sau đây là giá trị ngoại lệ (giá trị bất thường) nếu nó thuộc mẫu?`, o: [dg, ...N].map(x => `$${x}$`), s: S(`$\\Delta_Q=${q3}-${q1}=${d}$, $1{,}5\\Delta_Q=${so(1.5 * d)}$.`, `Ngoại lệ khi nhỏ hơn $${q1}-${so(1.5 * d)}=${so(lo)}$ hoặc lớn hơn $${q3}+${so(1.5 * d)}=${so(hi)}$.`, `$${dg}${t ? '>' : '<'}${t ? hi : lo}$ nên là giá trị ngoại lệ.`) };
});
}
