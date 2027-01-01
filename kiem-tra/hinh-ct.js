// Kiểm hình minh họa: tên trùng công thức, vẽ được, không có số hỏng, không có chữ hay nét ra ngoài khung. Chạy: node kiem-tra/hinh-ct.js
const fs = require('fs'), path = require('path'), D = f => fs.readFileSync(path.join(__dirname, '../js', f), 'utf8');
const LOP = +process.argv[2] || 12, { CONGTHUC, HINHCT, hinhCT, R9 } = new Function(LOP !== 12 ? 'const T=String.raw;' + D('ve.js') + D('hinh-ct.js') + 'const C12=new Set(Object.keys(HINHCT));' + D(`toan${LOP}/hinh.js`) + D(`toan${LOP}/cong-thuc.js`) + ';return{CONGTHUC,HINHCT,hinhCT,R9:C12}' : D('ve.js') + D('cong-thuc.js') + D('hinh-ct.js') + ';return{CONGTHUC,HINHCT,hinhCT,R9:new Set()}')();   // lớp khác: node kiem-tra/hinh-ct.js 9
for (const t of R9) if (!CONGTHUC.some(c => c[1].some(g => g[2].some(d => d[0] === t)))) delete HINHCT[t]; // hình lớp 12 không dùng ở lớp đang kiểm
const T = [], thieu = []; let loi = 0; for (const k in CONGTHUC) CONGTHUC[k][1].forEach(([n, , ds]) => ds.forEach(d => { T.push(d[0]); if (!HINHCT[d[0]]) thieu.push(`${k}. ${d[0]}`); }));
for (const t in HINHCT) {
  if (T.filter(x => x === t).length !== 1) { loi++; console.log('LỖI tên', t); } const s = hinhCT(t); if (/NaN|undefined|Infinity/.test(s)) { loi++; console.log('LỖI số', t, s.match(/.{40}(NaN|undefined|Infinity)/)[0]); }
  if (s.includes('class="hct"')) { for (const [, x, y, neo, c] of s.matchAll(/<text[^>]* x="([-\d.]+)" y="([-\d.]+)" text-anchor="(\w+)">([^<]*)/g)) { const w = [...c].length * 8, l = neo === 'end' ? x - w : x - w / 2, r = neo === 'end' ? +x : +x + w / 2; if (l < -2 || r > 322 || y < 11 || y > 188) { loi++; console.log('LỖI chữ ra ngoài', t, c, x, y); } } for (const [, x, y] of s.matchAll(/[ML]([-\d.]+) ([-\d.]+)/g)) if (x < 0 || x > 320 || y < 0 || y > 190) { loi++; console.log('LỖI nét ra ngoài', t, x, y); } }
}
console.log(`${Object.keys(HINHCT).length} hình, ${loi} lỗi. Công thức hình học chưa có hình:`, thieu.filter(x => ({ 9: /^([459]|10)\./, 10: /^[347]\./ }[LOP] || /^[25]\./).test(x)));
