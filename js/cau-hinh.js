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
const DE = {
  gk1: ['Giữa học kỳ 1', day(1, 5), [12, 4, 6], 90], ck1: ['Cuối học kỳ 1', day(1, 10), [12, 4, 6], 90],
  gk2: ['Giữa học kỳ 2', day(11, 14), [12, 4, 6], 90], ck2: ['Cuối học kỳ 2', day(11, 19), [12, 4, 6], 90],
  tn: ['Thi thử tốt nghiệp (phần lớp 12)', day(1, 19), [12, 4, 6], 90],
};
CHUONG.forEach(([t, b], i) => DE['c' + (i + 1)] = [`Chương ${i + 1}: ${t}`, b, [10, 2, 4], 45]);
day(1, 19).forEach(b => DE['b' + b] = [null, [b], [6, 1, 3], 20]);
// Đề đấu nhanh cho phòng thi: 10 câu, 10 phút
DE.q0 = ['Đấu nhanh: cả lớp 12', day(1, 19), [8, 0, 2], 10];
CHUONG.forEach(([, b], i) => DE['q' + (i + 1)] = [`Đấu nhanh: chương ${i + 1}`, b, [8, 0, 2], 10]);
