// Nạp dữ liệu một lớp Toán để kiểm. Dùng: const m = require('./nap')(10)
const fs = require('fs'), J = require('path').join(__dirname, '../js') + '/', co = f => fs.existsSync(J + f), doc = f => fs.readFileSync(J + f, 'utf8');
module.exports = lop => { globalThis.LOPT_ = lop; const D = `toan${lop}/`, F = ['chung.js', 've.js', 'viet.js', D + 'khung.js', 'hinh-ct.js', D + 'hinh.js', ...fs.readdirSync(J + D).filter(f => /^(bai|cau)\d/.test(f)).sort().map(f => D + f), D + 'ct-giai.js', D + 'cong-thuc.js'].filter(co);
  return new Function('const TRANH=[];' + F.map(doc).join('\n') + ';return{BAI,CAU,sinh,HINHCT,hinhCT,CHUONG_LOP,KY_LOP,CAO_LOP,CTG:typeof CTG==="undefined"?null:CTG,CONGTHUC:typeof CONGTHUC==="undefined"?null:CONGTHUC}')(); };
