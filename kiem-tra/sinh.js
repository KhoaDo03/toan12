// Sinh thử mọi dạng của một lớp: không lỗi, không chữ hỏng, đủ câu khác nhau, mỗi bài đủ ba loại câu. Chạy: node kiem-tra/sinh.js <lớp> [katex]
console.warn = () => { }; const LOP = +process.argv[2] || 9, m = require('./nap')(LOP);
let loi = 0; const bao = (...a) => { loi++; console.log('LỖI', ...a); }, K = (() => { try { return require(process.argv[3] || 'katex'); } catch { return null; } })(), id = new Set();
for (const c of m.CAU) {
  if (id.has(c.id)) bao('trùng mã', c.id); id.add(c.id); const Q = new Set(); let n = 0;
  for (let s = 1; s <= 200; s++) { let x; try { x = m.sinh(c.id, s); } catch (e) { bao(c.id, e.message); break; } Q.add(x.q); const t = JSON.stringify({ q: x.q, o: x.pa, y: x.y, s: x.s }); const h = /undefined|NaN|Infinity|null|\[object|[+-][+-]\d|[+-]-|--|\+0[a-z]|(?<![\d,}_]|frac|_\{)1[xy](?!\d)/.exec(t.replace(/<svg.*?<\/svg>/g, '')); if (h && !/class=|\.\.\./.test(h[0])) { bao(c.id, s, t.slice(Math.max(0, h.index - 40), h.index + 40)); break; } if (c.loai === 'sa' && !Number.isFinite(x.a)) { bao(c.id, 'đáp số'); break; } if ((t.match(/\$/g) || []).length % 2) { bao(c.id, 'lệch dấu $'); break; }
    if (s < 25 && K) for (const z of [x.q, ...(x.pa || []), ...(x.y || []).flatMap(y => [y[0], y[2]]), ...(x.s || [])]) z.split('$').forEach((v, i) => { if (i % 2) try { K.renderToString(v, { strict: 'ignore' }); } catch (e) { if (n++ < 1) bao(c.id, e.message.slice(0, 120)); } else if (/\\[a-z]/i.test(v.replace(/<svg.*?<\/svg>/gs, ''))) { if (n++ < 1) bao(c.id, 'TeX ngoài công thức', v.slice(0, 80)); } }); }
  if (Q.size < 10) console.log('  ít biến thể', c.id, Q.size);
}
for (let b = 1; b <= Math.max(...m.CHUONG_LOP.flatMap(c => c[1])); b++) { const L = m.CAU.filter(c => c.b === b), d = l => L.filter(c => c.loai === l).length; if (d('mc') < 2 || !d('tf') || !d('sa')) bao('bài', b, 'thiếu loại câu', d('mc'), d('tf'), d('sa')); }
console.log(m.CAU.length, 'dạng,', loi ? loi + ' lỗi' : 'ổn', K ? '' : '(chưa kiểm cú pháp KaTeX)'); process.exit(loi ? 1 : 0);
