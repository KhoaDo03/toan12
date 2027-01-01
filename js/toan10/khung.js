// Toán 10 theo sách Kết nối tri thức: danh mục chương, bài, kỳ thi
const MUCLUC = {};                                    // chưa có video lớp 10
const TEN_TT = 'Ôn cả năm lớp 10';
const GOI_Y = ['vectơ, parabol, tổ hợp', 'định lí sin, trọng tâm, elip']; // chữ gợi ý trong ô tìm bài, ô tìm công thức
const CHUONG_LOP = [
  ['Mệnh đề và tập hợp', [1, 2]],
  ['Bất phương trình và hệ bất phương trình bậc nhất hai ẩn', [3, 4]],
  ['Hệ thức lượng trong tam giác', [5, 6]],
  ['Vectơ', [7, 8, 9, 10, 11]],
  ['Các số đặc trưng của mẫu số liệu không ghép nhóm', [12, 13, 14]],
  ['Hàm số, đồ thị và ứng dụng', [15, 16, 17, 18]],
  ['Phương pháp tọa độ trong mặt phẳng', [19, 20, 21, 22]],
  ['Đại số tổ hợp', [23, 24, 25]],
  ['Tính xác suất theo định nghĩa cổ điển', [26, 27]],
];
const KY_LOP = { gk1: [1, 6], ck1: [1, 14], gk2: [15, 20], ck2: [15, 27] };
const CAO_LOP = ['k2f', 'k4e', 'k17e', 'k22f', 'k23e', 'k24e'];
// Tranh chín chương
TRANH.splice(0, TRANH.length, ...[
  '<circle cx="95" cy="92" r="58" fill="#fff" opacity=".35"/><circle cx="145" cy="92" r="58" fill="#ffd23f" opacity=".55"/><path d="M120 40a58 58 0 0 1 0 104a58 58 0 0 1 0 -104" fill="#fff" opacity=".8"/>',
  '<path d="M40 150L40 50L110 30L190 90L150 150Z" fill="#fff" opacity=".4"/><path d="M20 24L214 102M130 170L204 58M30 150H214M40 166V16" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="190" cy="92" r="10" fill="#ffd23f"/>',
  '<path d="M34 150L96 34L208 150Z" fill="#fff" opacity=".3"/><path d="M34 150L96 34L208 150Z" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><path d="M66 150A34 34 0 0 0 50 120" fill="none" stroke="#ffd23f" stroke-width="7"/>',
  '<path d="M36 146L120 104M36 146L96 44M36 146L190 38" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M176 30L204 28L190 54Z" fill="#ffd23f"/><path d="M120 104L190 38L96 44" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="7 8" opacity=".7"/>',
  '<path d="M30 92H210" stroke="#fff" stroke-width="5"/><rect x="82" y="62" width="76" height="60" rx="6" fill="#fff" opacity=".55"/><path d="M112 62V122" stroke="#ffd23f" stroke-width="8"/><path d="M30 74V110M210 74V110" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
  '<path d="M24 140H216M120 166V16" stroke="#fff" stroke-width="3" opacity=".6"/><path d="M50 30Q120 240 190 30" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="120" cy="135" r="10" fill="#ffd23f"/>',
  '<path d="M24 130H216M60 166V16" stroke="#fff" stroke-width="3" opacity=".6"/><ellipse cx="130" cy="86" rx="72" ry="44" fill="none" stroke="#fff" stroke-width="7"/><circle cx="82" cy="86" r="7" fill="#ffd23f"/><circle cx="178" cy="86" r="7" fill="#ffd23f"/>',
  '<g fill="none" stroke="#fff" stroke-width="5"><path d="M40 92L110 48M40 92L110 136M110 48L190 26M110 48L190 70M110 136L190 114M110 136L190 158"/></g><g fill="#ffd23f"><circle cx="40" cy="92" r="11"/><circle cx="110" cy="48" r="9"/><circle cx="110" cy="136" r="9"/></g>',
  '<rect x="48" y="46" width="84" height="84" rx="16" fill="#fff" opacity=".85"/><g fill="#ff7a59"><circle cx="70" cy="68" r="8"/><circle cx="110" cy="108" r="8"/><circle cx="90" cy="88" r="8"/></g><circle cx="172" cy="96" r="34" fill="#ffd23f"/><circle cx="172" cy="96" r="22" fill="none" stroke="#fff" stroke-width="5"/>',
].map(x => `<svg class="tranh" viewBox="0 0 240 180" aria-hidden="true">${x}</svg>`));
