// Hàm viết căn, hệ số, hệ phương trình dùng chung cho Toán 9, 10, 11
const rutCan = n => { for (let i = Math.floor(Math.sqrt(n)); i > 1; i--) if (n % (i * i) === 0) return [i, n / (i * i)]; return [1, n]; };
const cT = (a, b) => !a || !b ? '0' : b === 1 ? String(a) : `${a === 1 ? '' : a === -1 ? '-' : a}\\sqrt{${b}}`;
const canT = n => cT(...rutCan(n));
// Hệ số đứng trước chữ: 1 thì bỏ, -1 chỉ ghi dấu trừ
const hs = a => a === 1 ? '' : a === -1 ? '-' : so(a);
const cp = n => Number.isInteger(Math.sqrt(n));
// Một ý đúng/sai: d là đúng hay sai, sau đó là câu đúng, câu sai, lời giải
const yDS = (d, dung, sai, giai) => [d ? dung : sai, d, giai];
const heT = (a, b) => `\\begin{cases}${a}\\\\${b}\\end{cases}`;
// ax + by = c, viết gọn hệ số
const pt2 = (a, b, c) => { let s = ''; [[a, 'x'], [b, 'y']].forEach(([h, x]) => { if (h) s += (h < 0 ? '-' : s ? '+' : '') + (Math.abs(h) === 1 ? '' : so(Math.abs(h))) + x; }); return `${s || 0}=${so(c)}`; };
