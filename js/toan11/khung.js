// Toán 11 theo sách Kết nối tri thức: danh mục chương, bài, kỳ thi
const MUCLUC = {};                                    // chưa có video lớp 11
const TEN_TT = 'Ôn cả năm lớp 11';
const GOI_Y = ['cấp số nhân, lôgarit, thể tích', 'công thức cộng, đạo hàm, khoảng cách']; // chữ gợi ý trong ô tìm bài, ô tìm công thức
const CHUONG_LOP = [
  ['Hàm số lượng giác và phương trình lượng giác', [1, 2, 3, 4]],
  ['Dãy số. Cấp số cộng và cấp số nhân', [5, 6, 7]],
  ['Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm', [8, 9]],
  ['Quan hệ song song trong không gian', [10, 11, 12, 13, 14]],
  ['Giới hạn. Hàm số liên tục', [15, 16, 17]],
  ['Hàm số mũ và hàm số lôgarit', [18, 19, 20, 21]],
  ['Quan hệ vuông góc trong không gian', [22, 23, 24, 25, 26, 27]],
  ['Các quy tắc tính xác suất', [28, 29, 30]],
  ['Đạo hàm', [31, 32, 33]],
];
const KY_LOP = { gk1: [1, 9], ck1: [1, 17], gk2: [18, 25], ck2: [18, 33] };
const CAO_LOP = ['m2e', 'm7e', 'm15e', 'm21e', 'm26e', 'm27e'];
// Tranh chín chương
TRANH.splice(0, TRANH.length, ...[
  '<path d="M20 92H220" stroke="#fff" stroke-width="3" opacity=".6"/><path d="M20 92C45 20 70 20 95 92S145 164 170 92S205 40 220 60" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="57" cy="38" r="10" fill="#ffd23f"/>',
  '<g fill="#fff"><rect x="34" y="130" width="26" height="24" rx="4" opacity=".5"/><rect x="70" y="112" width="26" height="42" rx="4" opacity=".6"/><rect x="106" y="90" width="26" height="64" rx="4" opacity=".7"/><rect x="142" y="62" width="26" height="92" rx="4" opacity=".85"/></g><rect x="178" y="28" width="26" height="126" rx="4" fill="#ffd23f"/>',
  '<g fill="#fff"><rect x="36" y="104" width="34" height="50" opacity=".55"/><rect x="70" y="68" width="34" height="86" opacity=".75"/><rect x="138" y="82" width="34" height="72" opacity=".75"/><rect x="172" y="118" width="34" height="36" opacity=".55"/></g><rect x="104" y="34" width="34" height="120" fill="#ffd23f"/>',
  '<path d="M30 74L90 34H214L154 74Z" fill="#fff" opacity=".7"/><path d="M30 146L90 106H214L154 146Z" fill="#fff" opacity=".4"/><path d="M84 54V126M166 54V126" stroke="#ffd23f" stroke-width="6" stroke-linecap="round" stroke-dasharray="10 9"/>',
  '<path d="M24 52H216" stroke="#ffd23f" stroke-width="5" stroke-dasharray="12 9"/><path d="M34 156C60 76 120 60 212 57" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>',
  '<path d="M24 140H216M70 166V16" stroke="#fff" stroke-width="3" opacity=".6"/><path d="M28 134C90 130 130 104 156 24" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M78 164C88 110 130 84 212 74" fill="none" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/>',
  '<path d="M70 132L30 156H160L206 120H96Z" fill="#fff" opacity=".35"/><path d="M96 24L30 156H160L206 120L96 24L160 156" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><path d="M96 24V120" stroke="#ffd23f" stroke-width="6" stroke-dasharray="9 8"/>',
  '<circle cx="92" cy="92" r="56" fill="#fff" opacity=".4"/><circle cx="148" cy="92" r="56" fill="#fff" opacity=".4"/><path d="M120 43.500a56 56 0 0 1 0 97a56 56 0 0 1 0 -97" fill="#ffd23f"/>',
  '<path d="M26 150C90 146 120 110 150 30" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M56 166L196 34" stroke="#ffd23f" stroke-width="6" stroke-linecap="round"/><circle cx="118" cy="107" r="10" fill="#fff"/>',
].map(x => `<svg class="tranh" viewBox="0 0 240 180" aria-hidden="true">${x}</svg>`));
