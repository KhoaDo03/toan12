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
// Video ngắn 2-3 phút chữa một dạng hay gặp: video -> các dạng câu hỏi (mã dạng trong js/cau). Bài k có video 26 + k, xếp trước video dài.
const VIDEO_DANG = { 27: ['b1c'], 28: ['w2a'], 29: ['n3a'], 30: ['w4c'], 31: ['t5a'], 32: ['w6a'], 33: ['n7a'], 34: ['t8c'], 35: ['n9a'], 36: ['n10a'], 37: ['n11a'], 38: ['w12b'], 39: ['w13a'], 40: ['w14b'], 41: ['t15c'], 42: ['w16b'], 43: ['t17c'], 44: ['n18a'], 45: ['w19b', 'e19e'] };
Object.assign(VIDEO_TEN, { 27: 'Đếm điểm cực trị khi biết đạo hàm', 28: 'Giá trị lớn nhất trong bài thực tế', 29: 'Đếm tiệm cận: coi chừng bẫy', 30: 'Hàm bậc hai trên bậc nhất', 31: 'Bán giá nào thì thu nhiều tiền nhất?', 32: 'Ba lực cùng kéo một vật', 33: 'Điểm trên trục cách đều hai điểm', 34: 'Diện tích tam giác trong không gian', 35: 'Tìm số bị mờ trong bảng', 36: 'Tìm số thiếu rồi tính phương sai', 37: 'Hàm số có hai công thức', 38: 'Tàu chạy ba giai đoạn', 39: 'Cái ly này chứa bao nhiêu nước?', 40: 'Viết mặt phẳng qua hai điểm', 41: 'Tìm hình chiếu của một điểm', 42: 'Bay lên nghiêng bao nhiêu độ?', 43: 'Đứng đây có bắt được sóng không?', 44: 'Biết lần sau, đoán lần trước', 45: 'Con thỏ này ở chuồng nào ra?' });
for (const v in VIDEO_DANG) VIDEO_BAI[v - 26].unshift(+v);
// Video hiểu nhanh lý thuyết: bài k có video 51 + k, xếp đầu tiên
Object.assign(VIDEO_TEN, { 52: 'Hàm số lên dốc, xuống dốc', 53: 'Cao nhất và thấp nhất', 54: 'Đường mà đồ thị không bao giờ chạm', 55: 'Đọc và vẽ đồ thị', 56: 'Đưa chuyện đời thường về hàm số', 57: 'Mũi tên bay trong không gian', 58: 'Đặt địa chỉ cho mỗi điểm', 59: 'Tính toán bằng ba con số', 60: 'Số liệu trải rộng tới đâu?', 61: 'Đo xem các số cách xa nhau cỡ nào', 62: 'Đi ngược lại đạo hàm', 63: 'Tích phân là cộng dồn', 64: 'Tính diện tích hình cong', 65: 'Viết phương trình cho một mặt phẳng', 66: 'Đường thẳng là một chuyến đi', 67: 'Đo góc bằng hai mũi tên', 68: 'Quả bóng trong tọa độ', 69: 'Khi đã biết thêm một điều', 70: 'Vẽ cây rồi tính' });
for (let b = 1; b <= 19; b++) VIDEO_BAI[b].unshift(51 + b);
// Video chữa đề: mã đề -> các phần
const VIDEO_DE = { 'tt-1': [71, 72, 73] };
Object.assign(VIDEO_TEN, { 71: 'Phần I, câu 1 đến 12', 72: 'Phần II, câu 13 đến 16', 73: 'Phần III, câu 17 đến 22' });
const videoDe = (k, s, cu) => cu ? [] : (VIDEO_DE[`${k}-${s}`] || []).filter(v => MUCLUC[v]);
const videoCua = id => +Object.keys(VIDEO_DANG).find(v => MUCLUC[v] && VIDEO_DANG[v].includes(id)) || 0;
// ===== ZALO nhận tin mua VIP, học thêm: ghi số điện thoại vào đây, để trống thì trang VIP tự ẩn =====
const ZALO = '0968933815';
// ===== GÓI VIP: giá mỗi tháng (đồng), số đề thi thử miễn phí mỗi tuần (0 là không giới hạn ai), số bài Văn được chấm mỗi tháng. tu: từ lúc này mới bắt đầu đếm đề =====
const GOI = { toan: 100000, van: 100000, de: 2, baiVan: 4, tu: 1798891136905 };
// ===== TÀI KHOẢN: dán cấu hình Firebase vào đây (các giá trị này được phép công khai, quyền do luật Firestore giữ) =====
const FIREBASE = { apiKey: 'AIzaSyCqGTrlq7BE5bs4bWeu-4Dog_7srr9fMyE', authDomain: 'toan12-4b20e.firebaseapp.com', projectId: 'toan12-4b20e', appId: '1:317856439813:web:33f2afa3196a47bfb6866c' };

// chỉ giữ video đã có trong mục lục (js/phude/muc-luc.js)
for (const b in VIDEO_BAI) { VIDEO_BAI[b] = VIDEO_BAI[b].filter(v => MUCLUC[v]); if (!VIDEO_BAI[b].length) delete VIDEO_BAI[b]; }

const CHUONG = LOPT !== 12 ? CHUONG_LOP : [
  ['Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số', [1, 2, 3, 4, 5]],
  ['Vectơ và hệ trục tọa độ trong không gian', [6, 7, 8]],
  ['Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm', [9, 10]],
  ['Nguyên hàm và tích phân', [11, 12, 13]],
  ['Phương pháp tọa độ trong không gian', [14, 15, 16, 17]],
  ['Xác suất có điều kiện', [18, 19]],
];
const SB = Math.max(...CHUONG.flatMap(c => c[1]));     // số bài của lớp
// Đề thi: tên, phạm vi bài, số câu [trắc nghiệm, đúng/sai, trả lời ngắn], số phút
const day = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const KY = LOPT !== 12 ? KY_LOP : { gk1: [1, 5], ck1: [1, 10], gk2: [11, 14], ck2: [11, 19] };
const DE_CO_SAN = {
  gk1: ['Giữa học kỳ 1', day(...KY.gk1), [12, 4, 6], 90], ck1: ['Cuối học kỳ 1', day(...KY.ck1), [12, 4, 6], 90],
  gk2: ['Giữa học kỳ 2', day(...KY.gk2), [12, 4, 6], 90], ck2: ['Cuối học kỳ 2', day(...KY.ck2), [12, 4, 6], 90],
  ...(LOPT === 12 ? { tt: ['Thi thử tốt nghiệp (đủ lớp 10, 11, 12)', [...day(1, 19), ...day(20, 25)], [12, 4, 6], 90], tn: ['Tốt nghiệp, chỉ phần lớp 12', day(1, 19), [12, 4, 6], 90] } : { tt: [TEN_TT, day(1, SB), [12, 4, 6], 90] }),
};
CHUONG.forEach(([t, b], i) => DE_CO_SAN['c' + (i + 1)] = [`Chương ${i + 1}: ${t}`, b, [10, 2, 4], 45]);
day(1, SB).forEach(b => DE_CO_SAN['b' + b] = [null, [b], [6, 1, 3], 20]);
// Đề đấu nhanh cho phòng thi: 10 câu, 10 phút
DE_CO_SAN.q0 = [`Đấu nhanh: cả lớp ${LOPT}`, day(1, SB), [8, 0, 2], 10];
CHUONG.forEach(([, b], i) => DE_CO_SAN['q' + (i + 1)] = [`Đấu nhanh: chương ${i + 1}`, b, [8, 0, 2], 10]);

// ===== DẠNG BÀI =====
// BO: dạng thừa so với chương trình 2018, không hiện và không vào đề nữa (vẫn giữ trong kho để mở lại được bài làm cũ).
// CAO: dạng tầm 9 đến 10 điểm, mỗi đề chỉ cho rất ít.
const BO = new Set(LOPT !== 12 ? [] : ['b1f', 'w1b', 'n1a', 'n1b', 't2a', 't3b', 'b4e', 'n7c', 'n11b', 'w15b', 'd17d', 'd17e', 'd17f']);
const CAO = new Set(LOPT !== 12 ? CAO_LOP : ['w5a', 'w5b', 'n3b', 'n6a', 'n7b', 'n10b', 'w13b', 'n14a', 'n16a', 'w17b']);
// Đổi kho câu hoặc cách ra đề thì đề cùng mã sẽ khác đi. Bài làm trước mốc này mở lại bằng cách ra đề cũ.
const MOC_DE = 1798636063344;

// Đề theo mức điểm: m<mức><phạm vi>, ví dụ m1 (cả lớp 12), m2k1 (học kỳ 1), m4c3 (chương 3), m2b5 (bài 5).
// cau: mỗi loại câu gồm các cặp [mức độ 1 nhận biết, 2 thông hiểu, 3 vận dụng; số câu]; cu: cách chia trước MOC_DE; cao: số dạng 9-10 điểm được phép
const MUCDIEM = [null,
  { t: 'Lấy lại gốc', nham: 'Dưới 5 điểm', mota: 'Toàn trắc nghiệm, phần lớn là câu nhận biết. Làm chắc từng công thức.', cau: { mc: [[1, 15], [2, 5]] }, cao: 0, phut: 40 },
  { t: 'Trung bình', nham: 'Nhắm 5 đến 6,5', mota: 'Câu nhận biết và thông hiểu, bắt đầu có câu đúng/sai và trả lời ngắn.', cau: { mc: [[1, 7], [2, 5]], tf: [[2, 2]], sa: [[2, 4]] }, cao: 0, phut: 60 },
  { t: 'Khá', nham: 'Nhắm 6,5 đến 8', mota: 'Chủ yếu thông hiểu, thêm vài câu vận dụng quen thuộc.', cau: { mc: [[1, 2], [2, 8]], tf: [[2, 2]], sa: [[2, 3], [3, 2]] }, cu: { mc: [[2, 8]], tf: [[2, 2]], sa: [[2, 2], [3, 4]] }, cao: 0, phut: 70 },
  { t: 'Giữ chắc 8 đến 9', nham: 'Nhắm 8 đến 9', mota: 'Nhiều câu vận dụng hay ra. Câu tầm 9, 10 điểm chỉ thoáng qua.', cau: { mc: [[2, 6]], tf: [[2, 1], [3, 1]], sa: [[2, 2], [3, 5]] }, cu: { tf: [[3, 2]], sa: [[3, 10]] }, cao: 1, phut: 80 }];
const PHAMVI = [['', `Cả lớp ${LOPT}`, day(1, SB)], ['k1', 'Học kỳ 1', day(...KY.ck1)], ['k2', 'Học kỳ 2', day(...KY.ck2)], ...CHUONG.map(([, b], i) => ['c' + (i + 1), `Chương ${i + 1}`, b]), ...day(1, SB).map(b => ['b' + b, `Bài ${b}`, [b]])];
[1, 2, 3, 4].forEach(m => PHAMVI.forEach(([v, t, b]) => { const M = MUCDIEM[m], n = l => (M.cau[l] || []).reduce((s, x) => s + x[1], 0); DE_CO_SAN[`m${m}${v}`] = [`Mức ${m}, ${M.t.toLowerCase()}: ${t.toLowerCase()}`, b, [n('mc'), n('tf'), n('sa')], M.phut]; }));

// Đề từ các dạng tự chọn: d<số câu>x<các mã dạng viết liền>, ví dụ d10xb1bw2a, nhiều nhất 8 dạng
const maDang = (n, ids) => `d${n}x${ids.join('')}`;
const docDang = k => { const m = /^d(\d{1,2})x((?:[a-z]\d{1,2}[a-z]){1,8})$/.exec(k); if (!m) return null; const ids = m[2].match(/[a-z]\d{1,2}[a-z]/g), n = +m[1]; return n < 1 || n > 30 || new Set(ids).size !== ids.length || ids.some(i => !timCau(i) || BO.has(i)) ? null : { n, ids }; };
const deDang = ({ n, ids }) => { const c = Array.from({ length: n }, (_, i) => timCau(ids[i % ids.length])), d = l => c.filter(x => x.loai === l).length; return [ids.length === 1 ? `Luyện dạng: ${timCau(ids[0]).d}` : `Luyện ${ids.length} dạng tự chọn`, [...new Set(ids.map(i => timCau(i).b))].sort((a, b) => a - b), [d('mc'), d('tf'), d('sa')], Math.max(5, Math.ceil(c.reduce((s, x) => s + [0, 1.5, 3, 5][x.muc], 0) / 5) * 5)]; };

// Đề tự chọn: mọi lựa chọn nằm trong mã, ví dụ x10b31t15c0h = 10 câu, các bài theo mặt nạ bit 31, 15 phút, không giới hạn từng câu, h hỗn hợp (m: chỉ trắc nghiệm)
const maTuy = o => `x${o.n}b${o.bai.reduce((s, b) => s + 2 ** (b - 1), 0)}t${o.t}c${o.c}${o.loai}`;
const docTuy = k => {
  const m = /^x(\d{1,2})b(\d{1,11})t(\d{1,3})c(\d{1,3})([hm])$/.exec(k); if (!m) return null; const [n, mask, t, c] = m.slice(1, 5).map(Number), bai = day(1, SB).filter(b => Math.floor(mask / 2 ** (b - 1)) % 2);
  return n < 1 || n > 50 || !bai.length || t > 180 || c > 600 || (c && c < 5) || (!t && !c) ? null : { n, bai, t, c, loai: m[5] };
};
const tenPhamVi = bai => { const L = []; let le = [...bai]; if (bai.length === SB) return `cả lớp ${LOPT}`; CHUONG.forEach(([, b], i) => { if (b.every(x => bai.includes(x))) { L.push(`chương ${i + 1}`); le = le.filter(x => !b.includes(x)); } }); if (le.length) L.push('bài ' + le.join(', ')); return L.join('; '); };
// Mỗi đề: [tên, các bài, [trắc nghiệm, đúng/sai, trả lời ngắn], số phút, số giây mỗi câu]
const DE = new Proxy(DE_CO_SAN, { get(g, k) {
  if (typeof k !== 'string' || k in g) return g[k]; const dg = docDang(k); if (dg) return deDang(dg); const o = docTuy(k); if (!o) return undefined; const tf = o.loai === 'h' ? Math.round(o.n * .15) : 0, mc = o.loai === 'h' ? Math.ceil(o.n * .6) : o.n, sa = Math.max(0, o.n - tf - mc);
  return [`Đề tự chọn: ${tenPhamVi(o.bai)}`, o.bai, [o.n - tf - sa, tf, sa], o.c ? Math.min(o.t || 1e9, o.n * o.c / 60) : o.t, o.c];
} });
