// Mọi dạng câu hỏi phải có công thức ghi trước lời giải; công thức phải đúng cú pháp KaTeX. Chạy: node kiem-tra/ct-giai.js [đường dẫn katex]
const fs = require('fs'), J = require('path').join(__dirname, '../js'), doc = f => fs.readFileSync(J + '/' + f, 'utf8');
const { CAU, CTG } = new Function(['chung.js', 've.js', ...fs.readdirSync(J + '/cau').map(f => 'cau/' + f), 'ct-giai.js'].map(doc).join('\n') + '\n;return{CAU,CTG}')();
let loi = 0; const bao = (...a) => { loi++; console.log(...a); }, id = new Set(CAU.map(c => c.id));
id.forEach(x => CTG[x] || bao('thiếu công thức', x)); Object.keys(CTG).forEach(x => id.has(x) || bao('mã không có trong kho', x));
let K; try { K = require(process.argv[2] || 'katex'); } catch { console.log('(không có katex, bỏ qua kiểm cú pháp)'); }
for (const [x, L] of Object.entries(CTG)) for (const s of L) { if (/undefined/.test(s) || (s.match(/\$/g) || []).length % 2) bao(x, 'lệch dấu $', s); s.split('$').forEach((t, i) => { if (i % 2) { if (K) try { K.renderToString(t, { strict: 'ignore' }); } catch (e) { bao(x, e.message); } } else if (/\\/.test(t)) bao(x, 'TeX ngoài công thức', t); }); }
console.log(id.size, 'dạng,', loi ? 'CÓ LỖI ' + loi : 'ổn'); process.exit(loi ? 1 : 0);
