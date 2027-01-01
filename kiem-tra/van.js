// Kiểm dữ liệu môn Văn: đủ phần, số chữ, và mọi lời trích trong bài mẫu có thật trong văn bản. Chạy: node kiem-tra/van.js [thư mục nguyên văn tác phẩm]
const fs = require('fs'), vm = require('vm'), path = require('path'), G = path.join(__dirname, '..'), c = vm.createContext({});
const T = [...fs.readFileSync(path.join(G, 'index.html'), 'utf8').matchAll(/js\/van\/[\w-]+\.js/g)].map(m => m[0]);
vm.runInContext(T.map(f => fs.readFileSync(path.join(G, f), 'utf8')).join('\n') + ';globalThis.K={VAN_BAI,VAN_DHBAI,VAN_VHBAI,VAN_DE,VAN_DH,VAN_VH,VAN_VHLOAI,VAN_VIDEO,VAN_MK,VAN_DC,VAN_TN}', c);
const { VAN_VHBAI, VAN_DE, VAN_DH, VAN_VH, VAN_VHLOAI, VAN_VIDEO, VAN_MK } = c.K; let loi = 0; const L = (...a) => { loi++; console.log('LỖI', ...a); };
const chu = s => (s.match(/\S+/g) || []).filter(x => /[\p{L}\d]/u.test(x)).length, chuan = s => s.toLowerCase().normalize('NFC').replace(/&[^;]+;/g, ' ').replace(/[^\p{L}\d]+/gu, ' ').trim();
// Chính tả khác nhau giữa các bản in
const doi = s => chuan(s).replace(/thùy mỵ/g, 'thùy mị').replace(/\bnầy\b/g, 'này').replace(/ lý /g, ' lí ').replace(/hoả/g, 'hỏa');
const goc = process.argv[2] ? fs.readdirSync(process.argv[2]).map(f => doi(fs.readFileSync(path.join(process.argv[2], f), 'utf8').replace(/^\d+[\t-]\d*\s*/gm, ''))).join(' ') : '';
const moi = doi([...VAN_VH.map(x => x.vb + ' ' + x.t), ...VAN_DH.map(x => x.vb + ' ' + x.t)].join(' ')) + ' ' + goc;
VAN_VH.forEach((x, i) => {
  const ten = `vh${i + 1} ${x.t}`, bai = x.mau.map(p => p[1]).join(' '), n = chu(bai); if (!VAN_VHLOAI.some(y => y[0] === x.k)) L(ten, 'loại'); for (const k of ['t', 'tg', 'nguon', 'vb', 'd', 'bay']) if (!x[k]) L(ten, 'thiếu', k);
  if (x.k === 'vdoan' ? n < 170 || n > 260 : n < 420 || n > 780) L(ten, n, 'chữ'); if (x.k === 'vdoan' && x.mau.length !== 1) L(ten, 'đoạn văn phải một khối'); if (x.lien && !VAN_DH[x.lien - 1]) L(ten, 'lien');
  for (const d of [...x.mau.map(p => p[1]), ...x.y.flatMap(p => p[1]), x.bay]) d.split('"').forEach((q, j) => { if (j % 2 && doi(q) && !moi.includes(doi(q))) console.log('  xem lời trích', ten, '|', q); });
  console.log(ten, n);
});
VAN_VHBAI.forEach((x, i) => { if (!x.t || !x.mt.length || x.lt.length < 2 || !x.vd.length) L('bài vh', i + 1); x.mx.forEach(m => VAN_VH[m - 1] || L('mx', i + 1, m)); });
VAN_DE.forEach((x, i) => { const n = x.mau ? chu(x.mau.map(p => p[1]).join(' ')) : 0; if (!x.mau) L('đề', i + 1, 'không có bài mẫu'); if (x.k === 'bai' ? n < 440 || n > 680 : n < 180 || n > 270) L('đề', i + 1, x.t, n, 'chữ'); if (i > 21) console.log('đề', i + 1, x.t, n, 'video', VAN_VIDEO.filter(v => x.v.test(v[1])).length); });
VAN_MK.forEach(x => { const d = VAN_DE[x[3] - 1]; console.log('mk', x[0], '->', d ? d.t : L('mk', x[0])); });
// Lớp 6, 7, 8
for (const n of [6, 7, 8]) {
  const D = vm.runInContext(fs.readFileSync(path.join(G, `js/van/lop${n}.js`), 'utf8') + `;VAN_LOP[${n}]`, c), rieng = moi + ' ' + doi([...D.mau, ...D.dh].map(x => (x.vb || '') + ' ' + x.t).join(' ')); console.log(`Lớp ${n}: ${D.bai.length} bài giảng, ${D.mau.length} bài mẫu, ${D.dh.length} đọc hiểu`);
  D.bai.forEach((x, i) => { if (!['Đọc', 'Tiếng Việt', 'Viết'].includes(x.n) || !x.mt.length || x.lt.length < 2 || !x.vd.length || x.vd[0].length !== 3) L(`lop${n} b${i + 1}`, x.t); });
  D.mau.forEach((x, i) => {
    const ten = `lop${n} m${i + 1} ${x.t}`, so = chu(x.mau.map(p => p[1]).join(' ')), min = x.mau.length === 1 ? 140 : x.k === 'khac' ? 150 : n === 6 ? 260 : 330; if (!D.loai.some(y => y[0] === x.k) || !x.d || !x.bay || !x.y.length) L(ten, 'thiếu phần'); if (so < min || so > 800) L(ten, so, 'chữ'); console.log(' ', ten, so); if (/Đóng vai/.test(x.t)) return;
    if (['cx', 'pt', 'nv'].includes(x.k)) for (const p of x.mau) p[1].split('"').forEach((q, j) => { if (j % 2 && doi(q) && !rieng.includes(doi(q))) console.log('  xem lời trích', ten, '|', q); });
  });
  D.dh.forEach((x, i) => { const v = doi(x.vb); if (x.cau.length !== 5) L(`lop${n} d${i + 1}`, 'số câu'); x.cau.forEach(k => { if (!['Nhận biết', 'Thông hiểu', 'Vận dụng'].includes(k[0])) L('mức', k[0]); `${k[1]} ${k[2]}`.split('"').forEach((q, j) => { if (j % 2 && !v.includes(doi(q))) console.log('  xem lời trích', `lop${n} d${i + 1}`, x.t, '|', q); }); }); });
}
console.log(loi ? `${loi} lỗi` : 'Môn Văn ổn');
