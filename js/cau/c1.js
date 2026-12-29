// Chương 1: Ứng dụng đạo hàm (bài 1–5)
{
const oo = T`+\infty`, _oo = T`-\infty`, k = (a, b) => `$(${a};${b})$`;
const b3 = (p, q, d) => [1, -3 * p, 3 * (p * p - q * q), d];            // có y' = 3(x-p-q)(x-p+q)
const F = (c, x) => c.reduce((s, h) => s * x + h, 0);
cau(1, 'b1a', 'mc', 1, 'Đọc khoảng đơn điệu từ bảng biến thiên', r => {
  const a = r.i(-4, 1), b = a + r.i(2, 4), y1 = r.i(1, 6), y2 = y1 - r.i(3, 8), len = r.f() < .5;
  return { p: { a, b, len }, q: `Cho hàm số $y=f(x)$ có bảng biến thiên như hình. Hàm số ${len ? 'đồng biến' : 'nghịch biến'} trên khoảng nào dưới đây?` + veBBT({ x: ['-∞', a, b, '+∞'], s: '+-+', y: ['-∞', y1, y2, '+∞'] }),
    o: len ? [k(b, oo), k(a, b), k(a, oo), k(_oo, b)] : [k(a, b), k(_oo, a), k(b, oo), k(y2, y1), k(a, oo)],
    s: [`Nhìn dòng $y'$: dấu $+$ trên $(-\\infty;${a})$ và $(${b};+\\infty)$, dấu $-$ trên $(${a};${b})$.`, `Dấu $+$ thì đồng biến, dấu $-$ thì nghịch biến. Các mốc phải lấy ở dòng $x$, không lấy ở dòng $y$.`] };
});
cau(1, 'b1b', 'mc', 2, 'Tìm điểm cực trị của hàm bậc ba', r => {
  const p = r.i(-2, 3), q = r.i(1, 3), d = r.i(-5, 5), c = b3(p, q, d), cd = r.f() < .5, x = cd ? p - q : p + q;
  return { p: { c, cd }, q: `Hàm số $y=${poly(c)}$ đạt cực ${cd ? 'đại' : 'tiểu'} tại điểm nào?`, o: [x, cd ? p + q : p - q, p + 2 * q + 1, p, F(c, x)].map(v => `$x=${v}$`),
    s: [`$y'=${poly([3, -6 * p, 3 * (p * p - q * q)])}$.`, `$y'=0\\Leftrightarrow x=${p - q}$ hoặc $x=${p + q}$.`, `Hệ số của $x^2$ trong $y'$ dương nên $y'$ đổi dấu $+,-,+$: cực đại tại $x=${p - q}$, cực tiểu tại $x=${p + q}$.`] };
});
cau(1, 'b1c', 'mc', 2, "Đếm số điểm cực trị khi biết f'(x)", r => {
  const [a, b, c] = r.tron([-3, -2, -1, 0, 1, 2, 3, 4]), m = [r.i(1, 3), r.i(1, 4), r.i(1, 3)], n = m.filter(x => x % 2).length;
  const t = [a, b, c].map((x, i) => ngoac('x', x) + (m[i] > 1 ? `^{${m[i]}}` : '')).join('');
  return { p: { r: [a, b, c], m }, q: `Hàm số $f(x)$ có đạo hàm $f'(x)=${t}$ với mọi $x\\in\\mathbb{R}$. Số điểm cực trị của hàm số là`, o: [n, ...[0, 1, 2, 3].filter(x => x !== n)].map(x => `$${x}$`),
    s: [`$f'(x)=0$ tại $x=${a}$, $x=${b}$, $x=${c}$.`, `$f'$ chỉ đổi dấu khi đi qua nghiệm có số mũ lẻ. Số mũ lần lượt là ${m.join(', ')}.`, `Có ${n} nghiệm bội lẻ nên hàm số có ${n} điểm cực trị.`] };
});
cau(1, 'b1d', 'tf', 2, 'Xét tổng hợp hàm bậc ba', r => {
  const q = r.i(1, 3), d = r.i(-4, 4), c = [1, 0, -3 * q * q, d], [A, B, C, D] = [1, 2, 3, 4].map(() => r.f() < .5), M = d + 2 * q ** 3, m = d - 2 * q ** 3, kk = D ? r.i(m + 1, M - 1) : M + r.i(1, 5);
  return { p: { c, q, kk, A, B, C }, q: `Cho hàm số $y=f(x)=${poly(c)}$.`, y: [
    [`$f'(x)=${poly(A ? [3, 0, -3 * q * q] : [3, -3 * q * q, 0])}$.`, A, `$f'(x)=${poly([3, 0, -3 * q * q])}$.`],
    [B ? `Hàm số nghịch biến trên $(${-q};${q})$.` : `Hàm số đồng biến trên $(${-q};${q})$.`, B, `$f'(x)<0$ khi $${-q}<x<${q}$, nên hàm số nghịch biến trên khoảng này.`],
    [`Giá trị cực đại của hàm số bằng $${C ? M : m}$.`, C, `Cực đại tại $x=${-q}$, $f(${-q})=${M}$. Còn $${m}$ là giá trị cực tiểu.`],
    [`Phương trình $f(x)=${kk}$ có ba nghiệm phân biệt.`, D, `Có ba nghiệm phân biệt khi giá trị nằm giữa cực tiểu $${m}$ và cực đại $${M}$.`]] };
});
cau(1, 'b1e', 'sa', 2, 'Tính giá trị cực trị', r => {
  const p = r.i(-1, 2), q = r.i(1, 3), d = r.i(-6, 9), c = b3(p, q, d), cd = r.f() < .5, x = cd ? p - q : p + q;
  return { p: { c, cd }, q: `Giá trị cực ${cd ? 'đại' : 'tiểu'} của hàm số $y=${poly(c)}$ bằng bao nhiêu?`, a: F(c, x),
    s: [`$y'=${poly([3, -6 * p, 3 * (p * p - q * q)])}=0\\Leftrightarrow x=${p - q}$ hoặc $x=${p + q}$.`, `Hàm số đạt cực ${cd ? 'đại' : 'tiểu'} tại $x=${x}$.`, `Thay vào $y$ (không thay vào $y'$): $y(${x})=${F(c, x)}$.`] };
});
cau(1, 'b1f', 'sa', 3, 'Tìm tham số để hàm số đồng biến trên ℝ', r => {
  const u = r.i(-4, 1), v = u + r.i(1, 6), a = u + v, b = -u * v;
  return { p: { a, b }, q: `Có bao nhiêu số nguyên $m$ để hàm số $y=\\frac{1}{3}x^3-mx^2+(${poly([a, b], 'm')})x+1$ đồng biến trên $\\mathbb{R}$?`, a: v - u + 1,
    s: [`$y'=x^2-2mx+${b || a < 0 ? `(${poly([a, b], 'm')})` : poly([a, b], 'm')}$.`, `Đồng biến trên $\\mathbb{R}$ khi $\\Delta'=${poly([1, -a, -b], 'm')}\\le0\\Leftrightarrow ${u}\\le m\\le ${v}$.`, `Số giá trị nguyên: $${v}-${am(u)}+1=${v - u + 1}$.`] };
});

cau(2, 'b2a', 'mc', 1, 'GTLN, GTNN của đa thức trên một đoạn', r => {
  const q = r.i(1, 2), d = r.i(-5, 5), c = [1, 0, -3 * q * q, d], a = r.i(-q - 1, 0), b = r.i(q, q + 2), xs = [-q, q].filter(x => x > a && x < b), P = [...new Set([a, ...xs, b])].map(x => [x, F(c, x)]), V = P.map(x => x[1]), lon = r.f() < .5, v = (lon ? Math.max : Math.min)(...V);
  return { p: { c, a, b, lon }, q: `Giá trị ${lon ? 'lớn' : 'nhỏ'} nhất của hàm số $y=${poly(c)}$ trên đoạn $[${a};${b}]$ bằng`, o: [...new Set([v, ...V, lon ? Math.min(...V) : Math.max(...V), v + 1, v - 2, b])].map(x => `$${x}$`),
    s: [`$y'=${poly([3, 0, -3 * q * q])}=0\\Leftrightarrow x=\\pm${q}$. ` + (xs.length ? `Nghiệm nằm trong khoảng $(${a};${b})$: ${xs.map(x => `$${x}$`).join(', ')}.` : 'Không có nghiệm nào nằm bên trong đoạn.'), P.map(([x, y]) => `$y(${x})=${y}$`).join(', ') + '.', `So sánh, chọn giá trị ${lon ? 'lớn' : 'nhỏ'} nhất: $${v}$.`] };
});
cau(2, 'b2b', 'mc', 2, 'GTNN trên khoảng', r => {
  const n = r.i(2, 6), c = r.i(-3, 5);
  return { p: { n, c }, q: `Giá trị nhỏ nhất của hàm số $y=x+\\frac{${n * n}}{x}${c ? pm(c) : ''}$ trên khoảng $(0;+\\infty)$ bằng`, o: [2 * n + c, n, n + c, n * n + c, -2 * n + c, 2 * n + c + 1].map(x => `$${x}$`),
    s: [`$y'=1-\\frac{${n * n}}{x^2}=0\\Leftrightarrow x=${n}$ (vì $x>0$).`, `$y'$ đổi dấu từ $-$ sang $+$ tại $x=${n}$ nên đây là điểm thấp nhất.`, `$y(${n})=${n}+${n}${c ? pm(c) : ''}=${2 * n + c}$.`] };
});
cau(2, 'b2c', 'mc', 2, 'GTLN, GTNN của hàm phân thức trên một đoạn', r => {
  const a = r.i(1, 4), b = r.nz(-5, 6), c = r.i(1, 3), u = r.i(0, 1), v = u + r.i(1, 3), D = a * c - b; if (!D) return null; const f = x => [a * x + b, x + c], lon = r.f() < .5, x = (D > 0) === lon ? v : u, z = x === v ? u : v;
  return { p: { a, b, c, u, v, lon }, q: `Giá trị ${lon ? 'lớn' : 'nhỏ'} nhất của hàm số $y=\\frac{${poly([a, b])}}{x+${c}}$ trên đoạn $[${u};${v}]$ bằng`, o: [fr(...f(x)), fr(...f(z)), String(a), fr(b, c), fr(a * x + b + 1, x + c), String(v)].map(x => `$${x}$`),
    s: [`$y'=\\frac{${a}\\cdot${c}-${am(b)}}{(x+${c})^2}=\\frac{${D}}{(x+${c})^2}$, luôn ${D > 0 ? 'dương' : 'âm'} nên hàm số ${D > 0 ? 'đồng biến' : 'nghịch biến'} trên đoạn.`, `Giá trị ${lon ? 'lớn' : 'nhỏ'} nhất đạt tại $x=${x}$: $y(${x})=${fr(...f(x))}$.`] };
});
cau(2, 'b2d', 'tf', 2, 'Xét GTLN, GTNN trên đoạn', r => {
  const q = r.i(1, 2), d = r.i(-3, 5), c = [1, 0, -3 * q * q, d], a = 0, b = q + r.i(1, 2), f0 = d, fq = d - 2 * q ** 3, fb = F(c, b), M = Math.max(f0, fb), [A, B, C, D] = [1, 2, 3, 4].map(() => r.f() < .5);
  return { p: { c, b, A, q, C: C ? M : M + 1, D: D ? M + fq : M + fq + 2, B: B ? fq : f0 }, q: `Cho hàm số $f(x)=${poly(c)}$ xét trên đoạn $[0;${b}]$.`, y: [
    [`Trên khoảng $(0;${b})$, phương trình $f'(x)=0$ có ${A ? 'đúng một' : 'hai'} nghiệm.`, A, `$f'(x)=0\\Leftrightarrow x=\\pm${q}$, chỉ $x=${q}$ thuộc $(0;${b})$.`],
    [`Giá trị nhỏ nhất của $f(x)$ trên đoạn bằng $${B ? fq : f0}$.`, B, `$f(0)=${f0}$, $f(${q})=${fq}$, $f(${b})=${fb}$; nhỏ nhất là $${fq}$.`],
    [`Giá trị lớn nhất của $f(x)$ trên đoạn bằng $${C ? M : M + 1}$.`, C, `Lớn nhất trong ba giá trị trên là $${M}$.`],
    [`Tổng giá trị lớn nhất và nhỏ nhất bằng $${D ? M + fq : M + fq + 2}$.`, D, `$${M}+${am(fq)}=${M + fq}$.`]] };
});
cau(2, 'b2e', 'sa', 2, 'Tổng, hiệu của GTLN và GTNN', r => {
  const p = r.i(0, 2), q = r.i(1, 2), d = r.i(-5, 5), c = b3(p, q, d), a = p - q - r.i(0, 1), b = p + q + r.i(0, 1), P = [...new Set([a, p - q, p + q, b])].map(x => [x, F(c, x)]), V = P.map(x => x[1]), M = Math.max(...V), m = Math.min(...V);
  return { p: { c, a, b }, q: `Gọi $M$, $m$ là giá trị lớn nhất và nhỏ nhất của hàm số $y=${poly(c)}$ trên đoạn $[${a};${b}]$. Tính $M-m$.`, a: M - m,
    s: [`$y'=0\\Leftrightarrow x=${p - q}$ hoặc $x=${p + q}$.`, P.map(([x, y]) => `$y(${x})=${y}$`).join(', ') + '.', `$M=${M}$, $m=${m}$, nên $M-m=${M - m}$.`] };
});
cau(2, 'b2f', 'sa', 3, 'GTNN của hàm trùng phương', r => {
  const q = r.i(1, 3), d = r.i(-5, 20), b = q + r.i(1, 2);
  return { p: { q, d, b }, q: `Tìm giá trị nhỏ nhất của hàm số $y=${poly([1, 0, -2 * q * q, 0, d])}$ trên đoạn $[0;${b}]$.`, a: d - q ** 4,
    s: [`$y'=${poly([4, 0, -4 * q * q, 0])}=4x(x^2-${q * q})$, nghiệm trong $(0;${b})$ là $x=${q}$.`, `$y(0)=${d}$, $y(${q})=${d - q ** 4}$, $y(${b})=${b ** 4 - 2 * q * q * b * b + d}$.`, `Giá trị nhỏ nhất là $${d - q ** 4}$.`] };
});

const pt2 = r => { const a = r.nz(-4, 5), c = r.nz(-4, 4), b = r.nz(-6, 6); return b === a * c || -b / a === -c ? null : { a, b, c }; }; // (ax+b)/(x+c)
cau(3, 'b3a', 'mc', 1, 'Tiệm cận ngang', r => {
  const c = r.i(1, 4), a = r.nz(-6, 6), b = r.nz(-5, 5), d = r.nz(-5, 5); if (a * d === b * c) return null;
  return { p: { a, b, c, d }, q: `Tiệm cận ngang của đồ thị hàm số $y=\\frac{${poly([a, b])}}{${poly([c, d])}}$ là đường thẳng`, o: [`$y=${fr(a, c)}$`, `$x=${fr(-d, c)}$`, `$y=${fr(b, d)}$`, `$y=${fr(-a, c)}$`, `$y=${fr(-d, c)}$`],
    s: [`Bậc tử bằng bậc mẫu nên lấy tỉ số hệ số của $x$: $\\lim\\limits_{x\\to\\pm\\infty}y=${fr(a, c)}$.`, `Tiệm cận ngang: $y=${fr(a, c)}$.`] };
});
cau(3, 'b3b', 'mc', 1, 'Tiệm cận đứng', r => {
  const x = pt2(r); if (!x) return null; const { a, b, c } = x;
  return { p: x, q: `Tiệm cận đứng của đồ thị hàm số $y=\\frac{${poly([a, b])}}{${poly([1, c])}}$ là đường thẳng`, o: [`$x=${-c}$`, `$x=${c}$`, `$y=${a}$`, `$x=${a}$`, `$y=${-c}$`],
    s: [`Mẫu bằng $0$ khi $x=${-c}$.`, `Tại đó tử bằng $${-a * c + b}\\neq0$, nên $x=${-c}$ là tiệm cận đứng.`] };
});
cau(3, 'b3c', 'mc', 2, 'Tiệm cận xiên', r => {
  const m = r.nz(-3, 3), n = r.i(-4, 4), p = r.nz(-3, 3), k = r.nz(-5, 5), t = [m, n - m * p, k - n * p], L = (a, b) => `$y=${poly([a, b])}$`;
  return { p: { t, p, m, n }, q: `Tiệm cận xiên của đồ thị hàm số $y=\\frac{${poly(t)}}{${poly([1, -p])}}$ là đường thẳng`, o: [L(m, n), L(m, t[1]), L(m, -n), L(-m, n), L(m, n + 1), L(m, n - 2)],
    s: [`Chia tử cho mẫu: $y=${poly([m, n])}${k < 0 ? '-' : '+'}\\frac{${Math.abs(k)}}{${poly([1, -p])}}$.`, `Khi $x\\to\\pm\\infty$, phần phân thức tiến về $0$, nên tiệm cận xiên là $y=${poly([m, n])}$.`] };
});
cau(3, 'b3d', 'tf', 2, 'Xét tiệm cận của hàm phân thức', r => {
  const x = pt2(r); if (!x) return null; const { a, b, c } = x, [A, B, C, D] = [1, 2, 3, 4].map(() => r.f() < .5), h = a * c - b;
  return { p: { ...x, A: A ? -c : c, B: B ? a : -a, C: C ? [-c, a] : [a, -c], D }, q: `Cho hàm số $y=\\frac{${poly([a, b])}}{${poly([1, c])}}$ có đồ thị $(C)$.`, y: [
    [`$(C)$ có tiệm cận đứng $x=${A ? -c : c}$.`, A, `Mẫu bằng $0$ tại $x=${-c}$.`],
    [`$(C)$ có tiệm cận ngang $y=${B ? a : -a}$.`, B, `Tỉ số hệ số của $x$ là $${a}$.`],
    [`Tâm đối xứng của $(C)$ là $I(${C ? `${-c};${a}` : `${a};${-c}`})$.`, C || a === -c, `Tâm đối xứng là giao hai tiệm cận: $I(${-c};${a})$.`],
    [`Hàm số ${D ? (h > 0 ? 'đồng biến' : 'nghịch biến') : (h > 0 ? 'nghịch biến' : 'đồng biến')} trên từng khoảng xác định.`, D, `$y'=\\frac{${h}}{(${poly([1, c])})^2}$, ${h > 0 ? 'dương nên hàm số đồng biến' : 'âm nên hàm số nghịch biến'} trên từng khoảng.`]] };
});
cau(3, 'b3e', 'sa', 2, 'Đếm số đường tiệm cận', r => {
  const [a, b, c] = r.tron([-4, -3, -2, -1, 1, 2, 3, 4]), rut = r.f() < .5, t = rut ? a : c, m = [1, -a - b, a * b];
  return { p: { t, m }, q: `Đồ thị hàm số $y=\\frac{${poly([1, -t])}}{${poly(m)}}$ có tất cả bao nhiêu đường tiệm cận đứng và ngang?`, a: rut ? 2 : 3,
    s: [`Bậc tử nhỏ hơn bậc mẫu nên có tiệm cận ngang $y=0$.`, `Mẫu bằng $0$ tại $x=${a}$ và $x=${b}$.`, rut ? `Tại $x=${a}$ tử cũng bằng $0$: rút gọn được $y=\\frac{1}{${poly([1, -b])}}$, nên chỉ $x=${b}$ là tiệm cận đứng. Tổng: 2.` : `Tử khác $0$ tại cả hai giá trị nên có hai tiệm cận đứng. Tổng: 3.`] };
});
cau(3, 'b3f', 'sa', 2, 'Ý nghĩa thực tế của tiệm cận', r => {
  const a = r.i(12, 45), b = r.i(5, 40) * 10;
  return { p: { a, b }, q: `Chi phí để làm $x$ sản phẩm là $C(x)=${a}x+${b}$ (nghìn đồng). Chi phí trung bình cho một sản phẩm là $\\overline{C}(x)=\\frac{C(x)}{x}$. Khi số sản phẩm rất lớn, chi phí trung bình tiến dần về bao nhiêu nghìn đồng?`, a,
    s: [`$\\overline{C}(x)=${a}+\\frac{${b}}{x}$.`, `Khi $x\\to+\\infty$, $\\frac{${b}}{x}\\to0$ nên $\\overline{C}(x)\\to${a}$. Đường $y=${a}$ là tiệm cận ngang.`] };
});

cau(4, 'b4a', 'mc', 1, 'Nhận dạng hàm số qua đồ thị', r => {
  const s = r.ch([1, -1]), d = r.i(-1, 2), f = x => s * (x ** 3 - 3 * x) + d, g = (s, d, e = -3) => `$y=${poly([s, 0, s * e, d])}$`;
  return { p: { s, d }, q: 'Đường cong trong hình là đồ thị của hàm số nào?' + veDT({ x: [-3, 3], y: [-4, 5], f: [{ f }], pt: [[-1, f(-1)], [1, f(1)], [0, d, String(d), 8, 14]], nhan: 'Đồ thị hàm bậc ba' }), o: [g(s, d), g(-s, d), g(s, d + 1), `$y=${poly([s, 0, -2 * s, 0, d])}$`, g(s, d, 3)],
    s: [`Nhánh phải đi ${s > 0 ? 'lên' : 'xuống'} nên hệ số của $x^3$ ${s > 0 ? 'dương' : 'âm'}.`, `Đồ thị cắt $Oy$ tại tung độ $${d}$ nên hệ số tự do là $${d}$.`, `Có hai điểm cực trị tại $x=\\pm1$, khớp với $${poly([s, 0, -3 * s, d])}$.`] };
});
cau(4, 'b4b', 'mc', 2, 'Tâm đối xứng của đồ thị', r => {
  const p = r.nz(-2, 2), q = r.i(1, 2), d = r.i(-4, 4), c = b3(p, q, d), y = F(c, p), P = (a, b) => `$I(${a};${b})$`;
  return { p: { c }, q: `Tâm đối xứng của đồ thị hàm số $y=${poly(c)}$ là điểm`, o: [P(p, y), P(-p, F(c, -p)), P(y, p), P(p, -y), P(p, y + 2), P(0, d)],
    s: [`$y''=${poly([6, -6 * p])}=0\\Leftrightarrow x=${p}$.`, `$y(${p})=${y}$ nên tâm đối xứng là $I(${p};${y})$.`] };
});
cau(4, 'b4c', 'mc', 2, 'Số nghiệm phương trình từ bảng biến thiên', r => {
  const a = r.i(-3, 0), b = a + r.i(2, 4), M = r.i(2, 6), m = M - r.i(3, 7), n = r.i(1, 3), v = n === 3 ? r.i(m + 1, M - 1) : n === 2 ? r.ch([m, M]) : r.ch([m - 2, M + 2]);
  return { p: { m, M, v }, q: `Cho hàm số $y=f(x)$ có bảng biến thiên như hình. Số nghiệm thực của phương trình $f(x)=${v}$ là` + veBBT({ x: ['-∞', a, b, '+∞'], s: '+-+', y: ['-∞', M, m, '+∞'] }), o: [n, ...[0, 1, 2, 3].filter(x => x !== n)].map(x => `$${x}$`),
    s: [`Kẻ đường ngang $y=${v}$ qua bảng biến thiên, đếm số lần cắt.`, n === 3 ? `$${m}<${v}<${M}$ nên cắt cả ba nhánh: 3 nghiệm.` : n === 2 ? `$${v}$ đúng bằng một giá trị cực trị nên vừa chạm vừa cắt: 2 nghiệm.` : `$${v}$ nằm ngoài đoạn $[${m};${M}]$ nên chỉ cắt một nhánh: 1 nghiệm.`] };
});
cau(4, 'b4d', 'tf', 2, 'Đọc đồ thị hàm bậc ba', r => {
  const s = r.ch([1, -1]), d = r.i(-1, 2), f = x => s * (x ** 3 - 3 * x) + d, [A, B, C, D] = [1, 2, 3, 4].map(() => r.f() < .5), xcd = -s, M = d + 2, kk = D ? d : d + 3;
  return { p: { s, d, A, B: B ? xcd : -xcd, C: C ? M : d - 2, kk }, q: 'Cho hàm số bậc ba $y=f(x)$ có đồ thị như hình.' + veDT({ x: [-3, 3], y: [-4, 5], f: [{ f }], pt: [[-1, f(-1), `(−1; ${soV(f(-1))})`, -30, s > 0 ? -10 : 18], [1, f(1), `(1; ${soV(f(1))})`, -12, s > 0 ? 18 : -10]], nhan: 'Đồ thị hàm bậc ba' }), y: [
    [`Hàm số ${(s > 0) === A ? 'nghịch biến' : 'đồng biến'} trên $(-1;1)$.`, A, `Trên $(-1;1)$ đồ thị đi ${s > 0 ? 'xuống' : 'lên'}.`],
    [`Hàm số đạt cực đại tại $x=${B ? xcd : -xcd}$.`, B, `Đỉnh phía trên có hoành độ $${xcd}$.`],
    [`Giá trị cực đại của hàm số bằng $${C ? M : d - 2}$.`, C, `Tung độ của điểm cực đại là $${M}$.`],
    [`Đường thẳng $y=${kk}$ cắt đồ thị tại ba điểm phân biệt.`, D, `Cắt ba điểm khi $${d - 2}<y<${M}$.`]] };
});
cau(4, 'b4e', 'sa', 3, 'Đếm tham số để phương trình có ba nghiệm', r => {
  const q = r.i(1, 3), d = r.i(-5, 5);
  return { p: { q, d }, q: `Có bao nhiêu số nguyên $m$ để phương trình $${poly([1, 0, -3 * q * q, d])}=m$ có ba nghiệm thực phân biệt?`, a: 4 * q ** 3 - 1,
    s: [`Xét $f(x)=${poly([1, 0, -3 * q * q, d])}$: cực đại $f(${-q})=${d + 2 * q ** 3}$, cực tiểu $f(${q})=${d - 2 * q ** 3}$.`, `Có ba nghiệm khi $${d - 2 * q ** 3}<m<${d + 2 * q ** 3}$.`, `Số số nguyên nằm giữa (không tính hai đầu): $${4 * q ** 3 - 1}$.`] };
});
cau(4, 'b4f', 'sa', 2, 'Tâm đối xứng của hàm bậc hai trên bậc nhất', r => {
  const m = r.nz(-3, 3), n = r.i(-4, 4), p = r.nz(-3, 3), k = r.nz(-5, 5), t = [m, n - m * p, k - n * p], b = m * p + n;
  return { p: { t, p }, q: `Đồ thị hàm số $y=\\frac{${poly(t)}}{${poly([1, -p])}}$ có tâm đối xứng $I(a;b)$. Tính $a+b$.`, a: p + b,
    s: [`Tiệm cận đứng $x=${p}$, tiệm cận xiên $y=${poly([m, n])}$.`, `Tâm đối xứng là giao của hai tiệm cận: $I(${p};${b})$.`, `$a+b=${p + b}$.`] };
});

cau(5, 'b5a', 'mc', 2, 'Vận tốc lớn nhất', r => {
  const k = r.i(2, 6), c = r.i(0, 5);
  return { p: { k, c }, q: `Một vật chuyển động theo quy luật $s(t)=-t^3+${3 * k}t^2${c ? pm(c) : ''}$ ($t$ tính bằng giây, $s$ tính bằng mét). Vận tốc của vật lớn nhất tại thời điểm nào?`, o: [k, 2 * k, 3 * k, k + 1, 3 * k * k].map(x => `$t=${x}$ giây`),
    s: [`$v(t)=s'(t)=-3t^2+${6 * k}t$.`, `$v'(t)=-6t+${6 * k}=0\\Leftrightarrow t=${k}$.`, `$v'$ đổi dấu từ $+$ sang $-$ nên $v$ lớn nhất tại $t=${k}$ giây.`] };
});
cau(5, 'b5b', 'mc', 2, 'Lợi nhuận lớn nhất', r => {
  const a = r.i(5, 20), c = r.i(1, 9) * 10;
  return { p: { a, c }, q: `Bán $x$ sản phẩm mỗi ngày thì lợi nhuận là $P(x)=-x^2+${2 * a}x-${c}$ (nghìn đồng). Để lợi nhuận lớn nhất, mỗi ngày cần bán bao nhiêu sản phẩm?`, o: [a, 2 * a, a + 5, a - 3, a * a].map(x => `$${x}$`),
    s: [`$P'(x)=-2x+${2 * a}=0\\Leftrightarrow x=${a}$.`, `$P$ là parabol quay xuống nên đạt lớn nhất tại $x=${a}$.`] };
});
cau(5, 'b5c', 'mc', 1, 'Tốc độ thay đổi', r => {
  const a = r.i(1, 4), b = r.i(5, 20), c = r.i(1, 9) * 100, t = r.i(2, 6);
  return { p: { a, b, t }, q: `Số vi khuẩn sau $t$ giờ là $N(t)=${poly([a, b, c], 't')}$ (nghìn con). Tốc độ tăng của số vi khuẩn tại $t=${t}$ giờ là`, o: [2 * a * t + b, a * t * t + b * t + c, a * t + b, 2 * a * t, a * t * t + b * t].map(x => `$${x}$ nghìn con/giờ`),
    s: [`Tốc độ thay đổi là đạo hàm: $N'(t)=${poly([2 * a, b], 't')}$.`, `$N'(${t})=${2 * a * t + b}$.`] };
});
cau(5, 'b5d', 'tf', 3, 'Bài toán gấp hộp', r => {
  const k = r.i(1, 5), a = 6 * k, [A, B, C, D] = [1, 2, 3, 4].map(() => r.f() < .5);
  return { p: { a, A, B, C: C ? k : 2 * k, D: D ? 16 * k ** 3 : 27 * k ** 3 }, q: `Từ tấm bìa vuông cạnh $${a}$ cm, người ta cắt ở bốn góc bốn hình vuông cạnh $x$ (cm) rồi gấp thành hộp không nắp.`, y: [
    [`Đáy hộp là hình vuông cạnh $${a}-${A ? '2' : ''}x$ (cm).`, A, `Mỗi cạnh bị cắt ở hai đầu, nên còn $${a}-2x$.`],
    [`Điều kiện của $x$ là $0<x<${B ? 3 * k : a}$.`, B, `Cần $${a}-2x>0$, tức $x<${3 * k}$.`],
    [`Thể tích hộp lớn nhất khi $x=${C ? k : 2 * k}$.`, C, `$V=x(${a}-2x)^2$, $V'=(${a}-2x)(${a}-6x)=0\\Rightarrow x=${k}$.`],
    [`Thể tích lớn nhất của hộp bằng $${D ? 16 * k ** 3 : 27 * k ** 3}\\text{ cm}^3$.`, D, `$V(${k})=${k}\\cdot${4 * k}^2=${16 * k ** 3}$.`]] };
});
cau(5, 'b5e', 'sa', 3, 'Rào vườn có diện tích lớn nhất', r => {
  const L = 4 * r.i(5, 25);
  return { p: { L }, q: `Bác An có $${L}$ m lưới để rào một mảnh vườn hình chữ nhật. Một cạnh vườn giáp bờ sông nên không cần rào. Diện tích lớn nhất của mảnh vườn là bao nhiêu mét vuông?`, a: L * L / 8,
    s: [`Gọi $x$ là cạnh vuông góc với bờ sông, cạnh còn lại là $${L}-2x$ ($0<x<${L / 2}$).`, `$S(x)=x(${L}-2x)$, $S'(x)=${L}-4x=0\\Leftrightarrow x=${L / 4}$.`, `$S(${L / 4})=${L / 4}\\cdot${L / 2}=${L * L / 8}$.`] };
});
cau(5, 'b5f', 'sa', 3, 'Chi phí nhỏ nhất', r => {
  const h = r.ch([2, 3, 4]), n = r.i(2, 5), c = r.i(1, 4) * 10, V = h * n * n, S = n * n + 4 * n * h;
  return { p: { V, h, c }, q: `Một bể nước không nắp, đáy hình chữ nhật, cao $${h}$ m, thể tích $${V}\\text{ m}^3$. Giá làm đáy và các mặt bên đều là $${c}$ nghìn đồng/m². Chi phí thấp nhất là bao nhiêu nghìn đồng?`, a: S * c,
    s: [`Diện tích đáy là $${V}:${h}=${n * n}$. Gọi một cạnh đáy là $x$, cạnh kia là $\\frac{${n * n}}{x}$.`, `Diện tích cần làm: $S(x)=${n * n}+${2 * h}\\left(x+\\frac{${n * n}}{x}\\right)$.`, `$x+\\frac{${n * n}}{x}$ nhỏ nhất khi $x=${n}$ và bằng $${2 * n}$, nên $S_{\\min}=${S}\\text{ m}^2$.`, `Chi phí: $${S}\\cdot${c}=${S * c}$ nghìn đồng.`] };
});
}
