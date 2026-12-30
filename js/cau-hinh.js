// ===== CHỖ DUY NHẤT CẦN SỬA KHI THÊM VIDEO =====
const VIDEO_GOC = 'video/v';        // file video/v<số>.mp4 (bản nén nhẹ)
const YOUTUBE = {                   // dán mã YouTube vào đây, ví dụ 8: 'dQw4w9WgXcQ'. Có mã thì web phát YouTube thay cho file.
  // 1: '', 2: '',
};
const VIDEO_BAI = {                 // bài học -> các video
  1: [14], 2: [15], 3: [16], 4: [17], 5: [18], 6: [19], 7: [20], 8: [21], 9: [22], 10: [23],
  11: [8, 1, 0], 12: [9, 2, 3], 13: [10, 4], 14: [11, 5], 15: [12, 6], 16: [24], 17: [13, 7], 18: [25], 19: [26],
};
const VIDEO_TEN = { 0: 'Tổng hợp Nguyên hàm – Tích phân', 1: 'Nguyên hàm', 2: 'Tích phân: bài tập cơ bản', 3: 'Tích phân: bài tập thực tế', 4: 'Diện tích và thể tích', 5: 'Phương trình mặt phẳng', 6: 'Phương trình đường thẳng', 7: 'Phương trình mặt cầu', 8: 'Giảng kỹ: Nguyên hàm hàm lũy thừa', 9: 'Giảng kỹ: Cách tính tích phân', 10: 'Giảng kỹ: Diện tích hình phẳng', 11: 'Giảng kỹ: Viết phương trình mặt phẳng', 12: 'Giảng kỹ: Viết phương trình đường thẳng', 13: 'Giảng kỹ: Phương trình mặt cầu',
  14: 'Giảng kỹ: Đơn điệu và cực trị', 15: 'Giảng kỹ: Giá trị lớn nhất, nhỏ nhất', 16: 'Giảng kỹ: Đường tiệm cận', 17: 'Giảng kỹ: Khảo sát và vẽ đồ thị', 18: 'Giảng kỹ: Đạo hàm trong thực tế', 19: 'Giảng kỹ: Vectơ trong không gian', 20: 'Giảng kỹ: Hệ trục tọa độ Oxyz', 21: 'Giảng kỹ: Tính toán với tọa độ', 22: 'Giảng kỹ: Khoảng biến thiên, tứ phân vị', 23: 'Giảng kỹ: Phương sai, độ lệch chuẩn', 24: 'Giảng kỹ: Góc trong không gian', 25: 'Giảng kỹ: Xác suất có điều kiện', 26: 'Giảng kỹ: Xác suất toàn phần và Bayes' };
// Video ngắn chữa một dạng khó: video -> các dạng câu hỏi (mã dạng trong js/cau). Bài k có video 26 + k.
const VIDEO_DANG = { 27: ['n1a', 'b1f'], 28: ['t2a'], 29: ['n3a'], 30: ['b4e'], 31: ['w5b'], 32: ['w6a'], 33: ['n7b'], 34: ['t8c'], 35: ['n9a'], 36: ['n10a'], 37: ['n11a'], 38: ['w12b'], 39: ['w13a'], 40: ['n14a'], 41: ['t15c'], 42: ['n16a'], 43: ['d17f'], 44: ['n18a'], 45: ['w19b', 'e19e'] };
Object.assign(VIDEO_TEN, { 27: 'Chữa dạng khó: Tìm m để hàm bậc ba đồng biến', 28: 'Chữa dạng khó: Tìm m khi biết giá trị lớn nhất', 29: 'Chữa dạng khó: Đếm tiệm cận khi tử và mẫu có nghiệm chung', 30: 'Chữa dạng khó: Tìm m để phương trình có ba nghiệm', 31: 'Chữa dạng khó: Đường gấp khúc ngắn nhất qua bờ sông', 32: 'Chữa dạng khó: Hợp lực của ba lực trong không gian', 33: 'Chữa dạng khó: Giá trị nhỏ nhất của MA² + MB²', 34: 'Chữa dạng khó: Diện tích tam giác trong không gian', 35: 'Chữa dạng khó: Tìm tần số khi biết trung vị', 36: 'Chữa dạng khó: Tìm tần số từ số trung bình, rồi tính phương sai', 37: 'Chữa dạng khó: Nguyên hàm của hàm cho bởi hai công thức', 38: 'Chữa dạng khó: Quãng đường khi vận tốc đổi nhiều giai đoạn', 39: 'Chữa dạng khó: Thể tích ly có lòng hình parabol', 40: 'Chữa dạng khó: Mặt phẳng tạo tứ diện có thể tích nhỏ nhất', 41: 'Chữa dạng khó: Hình chiếu của điểm lên mặt phẳng', 42: 'Chữa dạng khó: Góc giữa hai mặt bên của hình chóp', 43: 'Chữa dạng khó: Mặt phẳng cắt mặt cầu theo đường tròn', 44: 'Chữa dạng khó: Biết lần sau, tính xác suất lần trước', 45: 'Chữa dạng khó: Công thức Bayes: con thỏ từ chuồng nào?' });
for (const v in VIDEO_DANG) VIDEO_BAI[v - 26].push(+v);
const videoCua = id => +Object.keys(VIDEO_DANG).find(v => MUCLUC[v] && VIDEO_DANG[v].includes(id)) || 0;
// ===== TÀI KHOẢN: dán cấu hình Firebase vào đây (các giá trị này được phép công khai, quyền do luật Firestore giữ) =====
const FIREBASE = { apiKey: 'AIzaSyCqGTrlq7BE5bs4bWeu-4Dog_7srr9fMyE', authDomain: 'toan12-4b20e.firebaseapp.com', projectId: 'toan12-4b20e', appId: '1:317856439813:web:33f2afa3196a47bfb6866c' };

// chỉ giữ video đã có trong mục lục (js/phude/muc-luc.js)
for (const b in VIDEO_BAI) { VIDEO_BAI[b] = VIDEO_BAI[b].filter(v => MUCLUC[v]); if (!VIDEO_BAI[b].length) delete VIDEO_BAI[b]; }

const CHUONG = [
  ['Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số', [1, 2, 3, 4, 5]],
  ['Vectơ và hệ trục tọa độ trong không gian', [6, 7, 8]],
  ['Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm', [9, 10]],
  ['Nguyên hàm và tích phân', [11, 12, 13]],
  ['Phương pháp tọa độ trong không gian', [14, 15, 16, 17]],
  ['Xác suất có điều kiện', [18, 19]],
];
// Đề thi: tên, phạm vi bài, số câu [trắc nghiệm, đúng/sai, trả lời ngắn], số phút
const day = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const DE_CO_SAN = {
  gk1: ['Giữa học kỳ 1', day(1, 5), [12, 4, 6], 90], ck1: ['Cuối học kỳ 1', day(1, 10), [12, 4, 6], 90],
  gk2: ['Giữa học kỳ 2', day(11, 14), [12, 4, 6], 90], ck2: ['Cuối học kỳ 2', day(11, 19), [12, 4, 6], 90],
  tt: ['Thi thử tốt nghiệp (đủ lớp 10, 11, 12)', [...day(1, 19), ...day(20, 25)], [12, 4, 6], 90], tn: ['Tốt nghiệp, chỉ phần lớp 12', day(1, 19), [12, 4, 6], 90],
};
CHUONG.forEach(([t, b], i) => DE_CO_SAN['c' + (i + 1)] = [`Chương ${i + 1}: ${t}`, b, [10, 2, 4], 45]);
day(1, 19).forEach(b => DE_CO_SAN['b' + b] = [null, [b], [6, 1, 3], 20]);
// Đề đấu nhanh cho phòng thi: 10 câu, 10 phút
DE_CO_SAN.q0 = ['Đấu nhanh: cả lớp 12', day(1, 19), [8, 0, 2], 10];
CHUONG.forEach(([, b], i) => DE_CO_SAN['q' + (i + 1)] = [`Đấu nhanh: chương ${i + 1}`, b, [8, 0, 2], 10]);

// Đề theo mức điểm: m<mức><phạm vi>, ví dụ m1 (cả lớp 12), m2k1 (học kỳ 1), m4c3 (chương 3).
// cau: mỗi loại câu gồm các cặp [mức độ 1 nhận biết, 2 thông hiểu, 3 vận dụng; số câu]
const MUCDIEM = [null,
  { t: 'Lấy lại gốc', nham: 'Dưới 5 điểm', mota: 'Toàn trắc nghiệm, phần lớn là câu nhận biết. Làm chắc từng công thức.', cau: { mc: [[1, 15], [2, 5]] }, phut: 40 },
  { t: 'Trung bình', nham: 'Nhắm 5 đến 6,5', mota: 'Câu nhận biết và thông hiểu, bắt đầu có câu đúng/sai và trả lời ngắn.', cau: { mc: [[1, 7], [2, 5]], tf: [[2, 2]], sa: [[2, 4]] }, phut: 60 },
  { t: 'Khá', nham: 'Nhắm 7 đến 8', mota: 'Không còn câu nhận biết, thêm câu vận dụng quen thuộc.', cau: { mc: [[2, 8]], tf: [[2, 2]], sa: [[2, 2], [3, 4]] }, phut: 75 },
  { t: 'Luyện dạng khó', nham: 'Nhắm từ 8,5', mota: 'Chủ yếu là câu vận dụng trả lời ngắn, không đoán được đáp án.', cau: { tf: [[3, 2]], sa: [[3, 10]] }, phut: 90 }];
const PHAMVI = [['', 'Cả lớp 12', day(1, 19)], ['k1', 'Học kỳ 1', day(1, 10)], ['k2', 'Học kỳ 2', day(11, 19)], ...CHUONG.map(([, b], i) => ['c' + (i + 1), `Chương ${i + 1}`, b])];
[1, 2, 3, 4].forEach(m => PHAMVI.forEach(([v, t, b]) => { const M = MUCDIEM[m], n = l => (M.cau[l] || []).reduce((s, x) => s + x[1], 0); DE_CO_SAN[`m${m}${v}`] = [`Mức ${m}, ${M.t.toLowerCase()}: ${t.toLowerCase()}`, b, [n('mc'), n('tf'), n('sa')], M.phut]; }));

// Đề tự chọn: mọi lựa chọn nằm trong mã, ví dụ x10b31t15c0h = 10 câu, các bài theo mặt nạ bit 31, 15 phút, không giới hạn từng câu, h hỗn hợp (m: chỉ trắc nghiệm)
const maTuy = o => `x${o.n}b${o.bai.reduce((s, b) => s + 2 ** (b - 1), 0)}t${o.t}c${o.c}${o.loai}`;
const docTuy = k => {
  const m = /^x(\d{1,2})b(\d{1,6})t(\d{1,3})c(\d{1,3})([hm])$/.exec(k); if (!m) return null; const [n, mask, t, c] = m.slice(1, 5).map(Number), bai = day(1, 19).filter(b => mask >> (b - 1) & 1);
  return n < 1 || n > 50 || !bai.length || t > 180 || c > 600 || (c && c < 5) || (!t && !c) ? null : { n, bai, t, c, loai: m[5] };
};
const tenPhamVi = bai => { const L = []; let le = [...bai]; if (bai.length === 19) return 'cả lớp 12'; CHUONG.forEach(([, b], i) => { if (b.every(x => bai.includes(x))) { L.push(`chương ${i + 1}`); le = le.filter(x => !b.includes(x)); } }); if (le.length) L.push('bài ' + le.join(', ')); return L.join('; '); };
// Mỗi đề: [tên, các bài, [trắc nghiệm, đúng/sai, trả lời ngắn], số phút, số giây mỗi câu]
const DE = new Proxy(DE_CO_SAN, { get(g, k) {
  if (typeof k !== 'string' || k in g) return g[k]; const o = docTuy(k); if (!o) return undefined; const tf = o.loai === 'h' ? Math.round(o.n * .15) : 0, mc = o.loai === 'h' ? Math.ceil(o.n * .6) : o.n, sa = Math.max(0, o.n - tf - mc);
  return [`Đề tự chọn: ${tenPhamVi(o.bai)}`, o.bai, [o.n - tf - sa, tf, sa], o.c ? Math.min(o.t || 1e9, o.n * o.c / 60) : o.t, o.c];
} });
