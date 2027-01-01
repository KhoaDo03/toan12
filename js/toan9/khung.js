// Toán 9 theo sách Kết nối tri thức: danh mục chương, bài, kỳ thi và các hàm viết căn dùng chung
const MUCLUC = {};                                    // chưa có video lớp 9
const TEN_TT = 'Thi thử vào lớp 10';
const CHUONG_LOP = [
  ['Phương trình và hệ hai phương trình bậc nhất hai ẩn', [1, 2, 3]],
  ['Phương trình và bất phương trình bậc nhất một ẩn', [4, 5, 6]],
  ['Căn bậc hai và căn bậc ba', [7, 8, 9, 10]],
  ['Hệ thức lượng trong tam giác vuông', [11, 12]],
  ['Đường tròn', [13, 14, 15, 16, 17]],
  ['Hàm số y = ax² (a ≠ 0). Phương trình bậc hai một ẩn', [18, 19, 20, 21]],
  ['Tần số và tần số tương đối', [22, 23, 24]],
  ['Xác suất của biến cố trong một số mô hình đơn giản', [25, 26]],
  ['Đường tròn ngoại tiếp và đường tròn nội tiếp', [27, 28, 29, 30]],
  ['Một số hình khối trong thực tiễn', [31, 32]],
];
const KY_LOP = { gk1: [1, 10], ck1: [1, 17], gk2: [18, 26], ck2: [18, 32] };
const CAO_LOP = ['h3e', 'h9f', 'h17e', 'h20e', 'h21e', 'h32e'];
// Tranh mười chương
TRANH.splice(0, TRANH.length, ...[
  '<path d="M30 150L200 30M30 46L206 140" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="117" cy="91" r="12" fill="#ffd23f"/><path d="M20 92h200M120 170V14" stroke="#fff" stroke-width="3" opacity=".5"/>',
  '<path d="M120 40v112M70 152h100" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M44 66L196 46" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M18 112a28 18 0 0 0 54 0zM170 92a28 18 0 0 0 54 0z" fill="#ffd23f"/><path d="M45 66L18 112h54zM196 46l-26 46h54z" fill="none" stroke="#fff" stroke-width="3"/>',
  '<path d="M26 100l22-10 26 62 34-124h106" fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/><rect x="128" y="62" width="66" height="66" rx="8" fill="#ffd23f"/>',
  '<path d="M36 150h168L204 34z" fill="#fff" opacity=".22"/><path d="M36 150h168V34z" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><path d="M184 150v-20h20" fill="none" stroke="#fff" stroke-width="4"/><path d="M84 150a50 50 0 0 0-8-27" fill="none" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/>',
  '<circle cx="120" cy="92" r="66" fill="#fff" opacity=".2"/><circle cx="120" cy="92" r="66" fill="none" stroke="#fff" stroke-width="7"/><path d="M120 92L66 54M120 92l60-27" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><circle cx="120" cy="92" r="8" fill="#ffd23f"/>',
  '<path d="M46 20C70 190 170 190 194 20" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M20 148h200M120 170V16" stroke="#fff" stroke-width="3" opacity=".6"/><circle cx="120" cy="148" r="10" fill="#ffd23f"/><circle cx="62" cy="86" r="8" fill="#ffd23f"/><circle cx="178" cy="86" r="8" fill="#ffd23f"/>',
  '<path d="M26 156h190" stroke="#fff" stroke-width="6" stroke-linecap="round"/><rect x="42" y="100" width="28" height="56" rx="5" fill="#fff"/><rect x="84" y="60" width="28" height="96" rx="5" fill="#ffd23f"/><rect x="126" y="30" width="28" height="126" rx="5" fill="#fff"/><rect x="168" y="84" width="28" height="72" rx="5" fill="#fff" opacity=".7"/>',
  '<g transform="rotate(-10 84 92)"><rect x="42" y="50" width="84" height="84" rx="18" fill="#fff"/><g fill="#3a6b1f"><circle cx="64" cy="72" r="8"/><circle cx="104" cy="72" r="8"/><circle cx="84" cy="92" r="8"/><circle cx="64" cy="112" r="8"/><circle cx="104" cy="112" r="8"/></g></g><circle cx="178" cy="108" r="36" fill="#ffd23f"/>',
  '<circle cx="120" cy="92" r="70" fill="none" stroke="#fff" stroke-width="6"/><path d="M120 22L181 127H59z" fill="#fff" opacity=".25"/><path d="M120 22L181 127H59z" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><circle cx="120" cy="92" r="34" fill="none" stroke="#ffd23f" stroke-width="6"/>',
  '<path d="M30 52v86a34 12 0 0 0 68 0V52" fill="#fff" opacity=".25"/><ellipse cx="64" cy="52" rx="34" ry="12" fill="#ffd23f"/><path d="M30 52v86a34 12 0 0 0 68 0V52" fill="none" stroke="#fff" stroke-width="5"/><circle cx="168" cy="98" r="48" fill="#fff" opacity=".25"/><circle cx="168" cy="98" r="48" fill="none" stroke="#fff" stroke-width="5"/><path d="M120 98a48 15 0 0 0 96 0" fill="none" stroke="#ffd23f" stroke-width="5"/>',
].map(x => `<svg class="tranh" viewBox="0 0 240 180" aria-hidden="true">${x}</svg>`));
// √n = a√b với b không còn chia hết cho số chính phương
const rutCan = n => { for (let i = Math.floor(Math.sqrt(n)); i > 1; i--) if (n % (i * i) === 0) return [i, n / (i * i)]; return [1, n]; };
const cT = (a, b) => !a || !b ? '0' : b === 1 ? String(a) : `${a === 1 ? '' : a === -1 ? '-' : a}\\sqrt{${b}}`;
const canT = n => cT(...rutCan(n));
// Hệ số đứng trước chữ: 1 thì bỏ, -1 chỉ ghi dấu trừ
const hs = a => a === 1 ? '' : a === -1 ? '-' : so(a);
const cp = n => Number.isInteger(Math.sqrt(n));
// Một ý đúng/sai: d là đúng hay sai, sau đó là câu đúng, câu sai, lời giải
const yDS = (d, dung, sai, giai) => [d ? dung : sai, d, giai];
const heT = (a, b) => `\\begin{cases}${a}\\\\${b}\\end{cases}`;
// ax + by = c, viết gọn hệ số
const pt2 = (a, b, c) => { let s = ''; [[a, 'x'], [b, 'y']].forEach(([h, x]) => { if (h) s += (h < 0 ? '-' : s ? '+' : '') + (Math.abs(h) === 1 ? '' : so(Math.abs(h))) + x; }); return `${s || 0}=${so(c)}`; };
