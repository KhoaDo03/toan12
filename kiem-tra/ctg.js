// Mọi dạng của một lớp phải có công thức trước lời giải, đúng cú pháp. Chạy: node kiem-tra/ctg.js <lớp> [katex]
console.warn = () => { }; const { CAU, CTG } = require('./nap')(+process.argv[2] || 9);
let loi = 0; const bao = (...a) => { loi++; console.log(...a); }, id = new Set(CAU.map(c => c.id)); id.forEach(x => CTG[x] || bao('thiếu', x)); Object.keys(CTG).forEach(x => id.has(x) || bao('thừa', x));
let K; try { K = require(process.argv[3] || 'katex'); } catch { } for (const [x, L] of Object.entries(CTG)) for (const s of L) { if (/undefined/.test(s) || (s.match(/\$/g) || []).length % 2) bao(x, 'lệch $', s); s.split('$').forEach((t, i) => { if (i % 2) { if (K) try { K.renderToString(t, { strict: 'ignore' }); } catch (e) { bao(x, e.message); } } else if (/\\/.test(t)) bao(x, 'TeX ngoài', t); }); }
console.log(id.size, 'dạng,', loi ? loi + ' lỗi' : 'ổn'); process.exit(loi ? 1 : 0);
