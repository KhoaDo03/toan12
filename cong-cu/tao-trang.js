// Tạo trang riêng cho từng bài để Google đọc được. Nội dung lấy từ js/, công thức và hình vẽ sẵn, mở không cần JavaScript.
// Chạy lại mỗi khi sửa bài: node cong-cu/tao-trang.js     Chỉ xem có trang nào cũ không: node cong-cu/tao-trang.js kiem
const fs = require('fs'), path = require('path'), G = path.join(__dirname, '..'), J = path.join(G, 'js') + '/', doc = f => fs.readFileSync(J + f, 'utf8');
const GOC = 'https://hoctoanvan27.github.io/toan12/', PB = '1', KIEM = process.argv[2] === 'kiem';        // PB: đổi khi sửa css/trang.css hoặc js/dem.js
const katex = require('./katex.min.js'); console.warn = () => { };
// Dùng đúng cách hiển thị của web: cắt các hàm tinh, tx, dong, dongCT từ js/app.js
const app = doc('app.js'), { tx, dong, tinh, dongCT } = new Function('katex', app.slice(app.indexOf('const esc ='), app.indexOf('const mm =')) + app.slice(app.indexOf('const tinh ='), app.indexOf('// ---- Lưu trên máy')) + /const dongCT = .*/.exec(app)[0] + ';return{tx,dong,tinh,dongCT}')(katex);
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = s => s.toLowerCase().replace(/\(a ≠ 0\)/g, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/²/g, '2').replace(/≠/g, ' khac ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').split('-').reduce((a, x) => (a + '-' + x).length > 70 ? a : a ? a + '-' + x : x, '');
const chuSach = s => String(s).replace(/\$[^$]*\$/g, '').replace(/<[^>]*>/g, '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim(), gon = (s, n = 155) => { s = chuSach(s); if (s.length <= n) return s; s = s.slice(0, n); return s.slice(0, s.lastIndexOf(' ')).replace(/[,;:.]$/, '') + '…'; };
const SO_ZALO = /ZALO = '(\d+)'/.exec(doc('cau-hinh.js'))[1], TRANG = new Map(), LOPS = [9, 10, 11, 12], LOPV = [6, 7, 8, 9];

// ---- Khung chung. duong: địa chỉ tính từ gốc web, kết thúc bằng /; cap: đường dẫn phân cấp [[tên, địa chỉ]]
const them = ({ duong, ten, mota, cap, mon, k = 6, nho, h1, tranh = '', than, mo }) => {
  if (TRANG.has(duong)) throw new Error('Trùng địa chỉ ' + duong); const r = '../'.repeat(duong.split('/').length - 1), url = GOC + duong, tieu = `${ten} | toanvan27`;
  const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['toanvan27', ''], ...cap, [h1, duong]].map(([name, d], i) => ({ '@type': 'ListItem', position: i + 1, name, item: GOC + d })) };
  const noi = h => h.replace(/(href|src|poster)="~\//g, `$1="${r}`);    // ~/ là gốc web
  TRANG.set(duong, { ten: tieu, html: noi(`<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(tieu)}</title>
<meta name="description" content="${esc(gon(mota))}">
<link rel="canonical" href="${url}">
<link rel="icon" href="~/logo.svg" type="image/svg+xml">
<meta property="og:type" content="article"><meta property="og:title" content="${esc(ten)}"><meta property="og:description" content="${esc(gon(mota))}"><meta property="og:url" content="${url}"><meta property="og:image" content="${GOC}gioi-thieu.jpg?v=2"><meta property="og:locale" content="vi_VN"><meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600&family=Lexend:wght@600;700;800&display=swap">
${mon === 'toan' ? '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">\n' : ''}<link rel="stylesheet" href="~/css/style.css?v=8">
<link rel="stylesheet" href="~/css/dep.css?v=44">
<link rel="stylesheet" href="~/css/trang.css?v=${PB}">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>
<body class="trang" data-mon="${mon}">
<header class="tr-dau"><a class="ten" href="~/" aria-label="toanvan27, trang đầu"><img src="~/logo.svg" alt="" width="34" height="34"><span>toan<em>van</em>27</span></a><nav aria-label="Chính">${mon === 'toan' ? LOPS.map(n => `<a href="~/toan-${n}/"${duong.startsWith(`toan-${n}/`) ? ' aria-current="true"' : ''}>Toán ${n}</a>`).join('') + '<a href="~/van-9/">Văn</a>' : LOPV.map(n => `<a href="~/van-${n}/"${duong.startsWith(`van-${n}/`) ? ' aria-current="true"' : ''}>Văn ${n}</a>`).join('') + '<a href="~/toan-9/">Toán</a>'}</nav></header>
<main><div class="bia k${k}"><p class="duong-dan">${cap.map(([t, d]) => `<a href="~/${d}">${esc(t)}</a>`).join(' / ')}</p><h1>${nho ? `<span>${esc(nho)}</span>` : ''}${esc(h1)}</h1>${tranh}</div>
<div class="khoi k${k}"><div class="hep">${than}${mo ? `<p class="hang tr-mo"><a class="nut chinh" href="~/${mo[1]}">${mo[0]}</a>${mo[2] ? `<a class="nut" href="~/${mo[3]}">${mo[2]}</a>` : ''}</p>` : ''}<p class="tr-zalo"><b>Muốn học kĩ hơn?</b> <a href="https://zalo.me/${SO_ZALO}" rel="noopener">Nhắn Zalo</a> để hỏi lịch học online hoặc offline.</p></div></div></main>
<footer class="chan"><p>${LOPS.map(n => `<a href="~/toan-${n}/">Toán ${n}</a>`).join(' · ')} · ${LOPV.map(n => `<a href="~/van-${n}/">Văn ${n}</a>`).join(' · ')}</p><p>toanvan27: học Toán và Văn theo chương trình 2018, đọc và làm bài không cần đăng nhập.</p></footer>
<script src="~/js/dem.js?v=${PB}" defer></script>
</body>
</html>
`) });
};
const the = (t, n, h = 'h2', lop = '') => `<section class="phan hopt ${lop}"><${h}>${t}</${h}>${n}</section>`, ds = L => `<ul class="ds">${L.map(([h, t, s, n]) => `<li><a href="~/${h}">${n ? `<span class="n">${n}</span>` : ''}<span>${esc(t)}</span>${s ? `<small>${esc(s)}</small>` : ''}</a></li>`).join('')}</ul>`;
const truocSau = (a, b) => `<p class="hang truoc-sau">${a ? `<a class="nut" href="~/${a[0]}">${esc(a[1])}</a>` : ''}${b ? `<a class="nut" href="~/${b[0]}">${esc(b[1])}</a>` : ''}</p>`, mucTieu = mt => `<div class="phan hopt muctieu"><h2>Học xong bài này em sẽ</h2><ul>${mt.map(t => `<li>${dong(t)}</li>`).join('')}</ul></div>`;

// ---- Toán
const napToan = lop => {
  const D = `toan${lop}/`, co = f => fs.existsSync(J + f), F = lop === 12 ? ['hinh.js', 'chung.js', 've.js', 'phude/muc-luc.js', 'cau-hinh.js', 'bai/c1.js', 'bai/c23.js', 'bai/c4.js', 'bai/c56.js', 'hinh-ct.js', 'cong-thuc.js'] : ['hinh.js', 'chung.js', 've.js', 'viet.js', D + 'khung.js', 'cau-hinh.js', 'hinh-ct.js', D + 'hinh.js', ...[1, 2, 3].map(i => `${D}bai${i}.js`), D + 'cong-thuc.js'].filter(co);
  globalThis.LOPT_ = lop; return new Function('document', F.map(doc).join('\n') + ';return{BAI,CHUONG,CONGTHUC,hinhCT,TRANH,MUCLUC,VIDEO_TEN}')({ querySelectorAll: () => [] });
};
const ct = v => dong(v.replace(/\$([^$]+)\$([,.:;])/g, (_, x, d) => `$${x}\\text{${d}}$`));
const viDu = (v, ten) => `<div class="vd"><h3>${ten}</h3><div>${tx(v.d)}</div><details class="tr-giai"><summary>Xem lời giải</summary>${v.g.map((g, i) => `<div class="buoc"><b>Bước ${i + 1}.</b> ${tx(g)}</div>`).join('')}<div class="dapso"><b>Đáp số.</b> ${tx(v.k)}</div></details></div>`;
for (const lop of LOPS) {
  const { BAI, CHUONG, CONGTHUC, hinhCT, TRANH, MUCLUC, VIDEO_TEN } = napToan(lop), T = `toan-${lop}/`, U = lop === 12 ? '' : `?lop=${lop}`, sach = lop === 12 ? '' : ', sách Kết nối tri thức', so = CHUONG.flatMap(c => c[1]), dBai = b => `${T}bai-${b}-${slug(BAI[b].t)}/`, dCT = i => `${T}cong-thuc-chuong-${i}-${slug(CHUONG[i - 1][0])}/`;
  so.forEach((b, vt) => {
    const x = BAI[b], c = CHUONG.findIndex(c => c[1].includes(b)) + 1, v = MUCLUC[51 + b] && 51 + b, tr = so[vt - 1], sa = so[vt + 1];
    them({ duong: dBai(b), mon: 'toan', k: c, ten: `${x.t}: lý thuyết, bài tập có lời giải, Toán ${lop}`, mota: `Toán ${lop} bài ${b}${sach}. ${x.mt.map(chuSach).join('. ')}. Có ví dụ giải từng bước, các dạng bài và lỗi hay gặp.`, cap: [[`Toán ${lop}`, T]], nho: `Bài ${b}`, h1: x.t, tranh: TRANH[c - 1],
      than: `<p class="tr-chuong">Chương ${c}. ${esc(CHUONG[c - 1][0])}</p>${mucTieu(x.mt)}${v ? the(esc(VIDEO_TEN[v]), `<video class="tr-phim" controls playsinline preload="none" src="~/video/v${v}.mp4"></video><p>Video ngắn giúp em hiểu nhanh trước khi đọc.</p>`) : ''}${x.lt.map(([t, n]) => the(t, tx(n))).join('')}<section class="loi phan"><h2>Lỗi hay gặp</h2><ul>${x.loi.map(t => `<li>${dong(t)}</li>`).join('')}</ul></section>${the('Công thức cần nhớ', `<div class="ct">${x.ct.map(([t, f]) => `<div><small>${t}</small>${tinh(f, false)}</div>`).join('')}</div>`, 'h2', 'm-ct')}
<h2>Ví dụ có lời giải</h2><p>Thử tự làm ra giấy trước, rồi mở lời giải để so lại.</p>${x.vd.map((v, i) => viDu(v, `Ví dụ${x.vd.length > 1 ? ` ${i + 1}` : ''}`)).join('')}
<h2>Các dạng bài</h2>${x.dang.map((d, i) => `<section class="phan hopt dangbai"><h3 class="tr-dang">Dạng ${i + 1}. ${d.t}</h3><div class="trongdang"><div class="hop nb"><b>Nhận biết:</b> ${dong(d.nb)}</div><div class="hop cl"><b>Cách làm</b><ol>${d.c.map(t => `<li>${dong(t)}</li>`).join('')}</ol></div>${viDu(d, 'Bài mẫu')}<a class="nut" href="~/${U}#/luyen/${d.id}">Luyện dạng này</a></div></section>`).join('')}
${the(`Các bài trong chương ${c}`, ds([...CHUONG[c - 1][1].filter(y => y !== b).map(y => [dBai(y), BAI[y].t, '', y]), [dCT(c), `Công thức chương ${c}`, 'có ví dụ']]))}${truocSau(tr && [dBai(tr), `Bài ${tr}`], sa && [dBai(sa), `Bài ${sa}`])}`, mo: ['Làm bài tập của bài này', `${U}#/bai/${b}/bai-tap`, 'Thi thử bài này', `${U}#/thi/b${b}`] });
  });
  CHUONG.forEach(([t, bs], i) => {
    const C = CONGTHUC[i + 1], n = C[1].flatMap(g => g[2]).length; them({ duong: dCT(i + 1), mon: 'toan', k: i + 1, ten: `Công thức Toán ${lop} chương ${i + 1}: ${t}`, mota: `${n} công thức Toán ${lop} chương ${i + 1}, ${t.toLowerCase()}. Mỗi công thức có một ví dụ thay số: ${C[1].flatMap(g => g[2]).slice(0, 5).map(d => d[0].toLowerCase()).join(', ')}.`, cap: [[`Toán ${lop}`, T]], nho: `Công thức chương ${i + 1}`, h1: t, tranh: TRANH[i],
      than: `<p>${n} công thức, mỗi công thức có một ví dụ giải từng bước.</p>${C[1].map(([g, b, D]) => `<div class="ct-nhom"><h2>${esc(g)}${BAI[b] && so.includes(b) ? ` <a href="~/${dBai(b)}">Bài ${b}</a>` : ''}</h2><div class="ct-luoi">${D.map(([a, f, de, bc, kq]) => `<article class="ct-the"><h3>${esc(a)}</h3><div class="ct-f">${dongCT(f)}</div>${hinhCT(a) || ''}<div class="ct-v"><p class="ct-de"><b>Ví dụ</b>${ct(de)}</p><ol>${bc.map(x => `<li>${ct(x)}</li>`).join('')}</ol><p class="ct-kq"><b>Đáp số</b><span>${ct(kq)}</span></p></div></article>`).join('')}</div></div>`).join('')}${the('Bài học của chương', ds(bs.map(b => [dBai(b), BAI[b].t, '', b])))}${truocSau(i && [dCT(i), `Công thức chương ${i}`], CHUONG[i + 1] && [dCT(i + 2), `Công thức chương ${i + 2}`])}`, mo: [`Tra cả bảng công thức Toán ${lop}`, `${U}#/cong-thuc`] });
  });
  them({ duong: T, mon: 'toan', k: 1, ten: `Toán ${lop}: lý thuyết, công thức, bài tập có lời giải`, mota: `Học Toán ${lop} miễn phí${sach}: ${so.length} bài có lý thuyết, ví dụ giải từng bước, các dạng bài, công thức từng chương. Có đề thi thử tự chấm.`, cap: [], nho: `${so.length} bài, ${CHUONG.length} chương`, h1: `Toán ${lop}`, tranh: TRANH[0],
    than: `<p>Chọn một bài để đọc lý thuyết và xem ví dụ. Muốn làm bài tập và đề thi tự chấm thì bấm nút cuối trang.</p>${CHUONG.map(([t, bs], i) => the(`Chương ${i + 1}. ${esc(t)}`, ds([...bs.map(b => [dBai(b), BAI[b].t, '', b]), [dCT(i + 1), `Công thức chương ${i + 1}`, 'có ví dụ']]))).join('')}`, mo: [`Làm bài tập Toán ${lop}`, `${U}#/toan`, 'Đề thi thử', `${U}#/thi`] });
}

// ---- Văn
const V = new Function(['bai9', 'de9', 'mau9', 'de9b', 'kho9', 'dochieu-bai', 'dochieu-bai2', 'dochieu-mau', 'dochieu-mau2', 'vanhoc-bai', 'vanhoc-tho', 'vanhoc-truyen', 'video'].map(f => doc(`van/${f}.js`)).join('\n') + ';return{VAN_BAI,VAN_DHBAI,VAN_VHBAI,VAN_DE,VAN_DH,VAN_VH,VAN_MK,VAN_DC,VAN_TN,VAN_DHLOAI,VAN_VHLOAI,VAN_VIDEO,VAN_CHUDE}')(); for (const n of [6, 7, 8]) new Function(doc(`van/lop${n}.js`))();
const NHAN = { 'Nêu': 'Mở bài', 'Nhìn': 'Biểu hiện', 'Tìm': 'Nguyên nhân, hậu quả', 'Gỡ': 'Giải pháp', 'Cãi': 'Phản biện', 'Chốt': 'Kết bài, liên hệ' }, nhan = t => NHAN[t] || t, doanV = p => esc(p).split('\n').map(d => `<p>${d}</p>`).join('');
const vanBan = x => x.tho ? `<div class="dh-tho">${x.vb.split(/\n\n/).map(k => `<p>${esc(k).replace(/\n/g, '<br>')}</p>`).join('')}</div>` : x.vb.split('\n').map(d => `<p>${(x.k === 'kich' ? esc(d).replace(/\([^)]*\)/g, '<i>$&</i>') : esc(d)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</p>`).join('');
const khungVB = x => the(/^\*\*(Tóm|Nhắc)/.test(x.vb) ? 'Nhớ lại tác phẩm' : 'Văn bản', `${vanBan(x)}<p class="ghi">${esc(x.nguon)}</p>`, 'h2', 'dh-vb'), danY = x => the('Dàn ý', x.y.map(([t, d]) => `<h3>${esc(nhan(t))}</h3><ul>${d.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`).join('')), deBai = x => the('Đề bài', `<p class="van-debai">${esc(x.d)}</p><p><b>Dễ sai:</b> ${dong(x.bay)}</p>`);
const thanBai = x => `${mucTieu(x.mt)}${x.lt.map(([t, n]) => the(t, tx(n))).join('')}${the('Xem câu được sửa', x.vd.map(([a, s, vi]) => `<div class="van-sua"><div class="truoc"><b>Chưa ổn</b><p>${esc(a)}</p></div><div class="sau"><b>Đã sửa</b><p>${esc(s)}</p></div><p class="vi"><b>Vì sao?</b> ${dong(vi)}</p></div>`).join(''))}`;
const thanDH = x => `${khungVB(x)}<h2>Câu hỏi và câu trả lời mẫu</h2><p>Thử tự nghĩ câu trả lời trước, rồi đọc phần bên dưới.</p>${x.cau.map(([m, q, a, me], j) => `<section class="phan hopt dh-cau"><p class="dh-hoi"><span class="nhan ${m === 'Nhận biết' ? 'k5' : m === 'Thông hiểu' ? 'k1' : 'k6'}">${m}</span><b>Câu ${j + 1}.</b> ${esc(q)}</p><div class="dh-dap"><b>Trả lời</b><p>${esc(a)}</p></div>${me ? `<p class="dh-meo"><b>Mẹo:</b> ${dong(me)}</p>` : ''}</section>`).join('')}`;
const thanMau = x => `${x.vb ? khungVB(x) : ''}${deBai(x)}${danY(x)}${the('Bài mẫu', `${x.mau.map(([t, p]) => `<div class="van-mau">${x.mau.length > 1 ? `<b>${esc(nhan(t))}</b>` : ''}${doanV(p)}</div>`).join('')}<p class="ghi">Đọc để học cách viết, rồi gấp lại và viết bằng lời của mình.${x.nguon && !x.vb ? ` ${esc(x.nguon)}` : ''}</p>`, 'h2', 'van-doc')}`;
// Một nhóm bài: L là [[dữ liệu, tên loại, địa chỉ trong web]]; kieu: b bài giảng, m bài mẫu, d đọc hiểu
const nhomVan = (lop, kieu, L, thuMuc) => {
  const T = `van-${lop}/`, D = L.map(([x]) => `${T}${thuMuc}${slug(x.t)}/`); L.forEach(([x, loai, mo], i) => {
    const cung = L.map((y, j) => [D[j], y[0].t, '', 0, y[1], j]).filter(y => y[4] === loai && y[5] !== i), gan = [...cung.filter(y => y[5] > i), ...cung.filter(y => y[5] < i)].slice(0, 6), cau1 = x.mau ? x.mau[0][1] : x.vb || '';
    const ten = kieu === 'b' ? `${x.t}, Văn ${lop}` : kieu === 'd' ? `Đọc hiểu: ${x.t}, có câu hỏi và trả lời, Văn ${lop}` : `${x.t}: dàn ý và bài mẫu, Văn ${lop}`;
    them({ duong: D[i], mon: 'van', ten, mota: kieu === 'b' ? `Văn ${lop}, ${loai.toLowerCase()}. ${x.mt.join(' ')} Có ví dụ sửa câu từng chỗ.` : kieu === 'd' ? `${loai}, Văn ${lop}. Văn bản, ${x.cau.length} câu hỏi và câu trả lời mẫu: ${x.cau[0][1]}` : `${loai}, Văn ${lop}. ${x.d} ${cau1}`, cap: [[`Văn ${lop}`, T]], nho: loai, h1: x.t, than: `${kieu === 'b' ? thanBai(x) : kieu === 'd' ? thanDH(x) : thanMau(x)}${gan.length ? the('Đọc tiếp', ds(gan)) : ''}`, mo: [kieu === 'b' && lop === 9 ? 'Mở trong web, có video đi kèm' : 'Mở trong web', mo, `Các bài Văn ${lop}`, T] });
  }); return L.map(([x, loai], i) => [D[i], x.t, loai]);
};
const mucVan = (lop, gt, nhom, mo) => them({ duong: `van-${lop}/`, mon: 'van', ten: `Văn ${lop}: bài giảng, dàn ý, bài văn mẫu, đọc hiểu`, mota: `Học Văn ${lop} miễn phí. ${gt}`, cap: [], nho: `${nhom.flatMap(x => x[1]).length} bài đọc`, h1: `Văn ${lop}`, than: `<p>${esc(gt)}</p>${nhom.map(([t, L]) => { const M = [...new Set(L.map(x => x[2]))]; return `<h2>${t}</h2>${M.map(m => the(esc(m), ds(L.filter(x => x[2] === m).map(x => [x[0], x[1]])), 'h3')).join('')}`; }).join('')}`, mo });
for (const n of [6, 7, 8]) { const D = globalThis.VAN_LOP[n], L = `#/van/lop${n}/`, lo = (A, k) => A.find(y => y[0] === k)[1]; mucVan(n, `${D.gt} Bài mẫu nào cũng có dàn ý, bài đọc hiểu có câu trả lời.`, [['Bài giảng', nhomVan(n, 'b', D.bai.map((x, i) => [x, x.n === 'Đọc' ? 'Đọc hiểu' : x.n === 'Viết' ? 'Cách viết' : x.n, `${L}b${i + 1}`]), 'bai-')], ['Bài mẫu kèm dàn ý', nhomVan(n, 'm', D.mau.map((x, i) => [x, lo(D.loai, x.k), `${L}m${i + 1}`]), 'mau-')], ['Đọc hiểu', nhomVan(n, 'd', D.dh.map((x, i) => [x, lo(V.VAN_DHLOAI, x.k), `${L}d${i + 1}`]), 'doc-hieu-')]], [`Mở Văn ${n} trong web`, `#/van/lop${n}`]); }
{
  const B = '#/van/bai/', E = '#/van/de/', lo = (A, k) => A.find(y => y[0] === k)[1];
  const bai = nhomVan(9, 'b', [...V.VAN_DHBAI.map((x, i) => [x, 'Đọc hiểu', `${B}dh${i + 1}`]), ...V.VAN_BAI.map((x, i) => [x, 'Nghị luận xã hội', `${B}${i + 1}`]), ...V.VAN_VHBAI.map((x, i) => [x, 'Nghị luận văn học', `${B}vh${i + 1}`])], 'bai-');
  const mau = nhomVan(9, 'm', [...V.VAN_VH.map((x, i) => [x, lo(V.VAN_VHLOAI, x.k), `${E}vh${i + 1}`]), ...V.VAN_DE.map((x, i) => [x, x.k === 'bai' ? 'Bài văn nghị luận xã hội' : 'Đoạn văn nghị luận xã hội', `${E}${i + 1}`]).filter(x => x[0].mau)], 'mau-'), dh = nhomVan(9, 'd', V.VAN_DH.map((x, i) => [x, lo(V.VAN_DHLOAI, x.k), `${E}dh${i + 1}`]), 'doc-hieu-');
  const kho = [['van-9/kho-mo-bai-ket-bai/', 'Kho mở bài, kết bài', 'Kho tra nhanh'], ['van-9/kho-dan-chung-tuc-ngu/', 'Kho dẫn chứng, tục ngữ', 'Kho tra nhanh']], chung = { mon: 'van', cap: [['Văn 9', 'van-9/']], nho: 'Kho tra nhanh' };
  them({ ...chung, duong: kho[0][0], h1: kho[0][1], ten: `Mở bài, kết bài nghị luận xã hội: ${V.VAN_MK.length} chủ đề, Văn 9`, mota: `Mở bài và kết bài mẫu cho ${V.VAN_MK.length} chủ đề nghị luận xã hội ôn thi vào 10: ${V.VAN_MK.slice(0, 6).map(x => x[0].toLowerCase()).join(', ')}.`, than: `<p>Mỗi chủ đề có một cách mở và một cách kết. Xem cách dẫn vào, rồi tự viết câu của mình.</p>${V.VAN_MK.map(([t, m, e, n]) => the(esc(t), `<div class="van-mau"><b>Mở bài</b><p>${esc(m)}</p></div><div class="van-mau"><b>Kết bài</b><p>${esc(e)}</p></div>${V.VAN_DE[n - 1]?.mau ? `<p><a href="~/van-9/mau-${slug(V.VAN_DE[n - 1].t)}/">Đọc dàn ý và bài mẫu đầy đủ</a></p>` : ''}`)).join('')}`, mo: ['Tìm trong kho', '#/van/kho/mk'] });
  them({ ...chung, duong: kho[1][0], h1: kho[1][1], ten: `Dẫn chứng nghị luận xã hội, tục ngữ theo chủ đề, Văn 9`, mota: `${V.VAN_DC.length} dẫn chứng nghị luận xã hội kèm câu đưa vào bài, tục ngữ và ca dao theo chủ đề: ${[...new Set(V.VAN_DC.flatMap(x => x[2]))].slice(0, 7).join(', ')}.`, than: `<p>Chọn một, hai dẫn chứng em nhớ chắc. Nói ai, làm gì, rồi nói điều đó cho thấy điều gì.</p>${V.VAN_DC.map(([t, v, h, c]) => the(esc(t), `<p>${esc(v)}</p><div class="van-mau"><b>Câu đưa vào bài</b><p>${esc(c)}</p></div><p class="ghi">Hợp với: ${esc(h.join(', '))}.</p>`)).join('')}${V.VAN_TN.map(([t, c]) => the(`Tục ngữ, ca dao: ${esc(t.toLowerCase())}`, `<ul>${c.map(y => `<li>${esc(y)}</li>`).join('')}</ul>`)).join('')}`, mo: ['Tìm trong kho', '#/van/kho/dc'] });
  mucVan(9, `Ôn thi vào 10: đọc hiểu, nghị luận xã hội, nghị luận văn học, kèm ${V.VAN_VIDEO.length} video ngắn.`, [['Kiến thức cần nhớ', bai], ['Bài mẫu kèm dàn ý', mau], ['Đọc hiểu', dh], ['Kho tra nhanh', kho]], ['Mở Văn 9 trong web', '#/van', `Xem ${V.VAN_VIDEO.length} video`, '#/van/video']);
}

// ---- Ghi tệp. Ngày sửa trong sitemap chỉ đổi khi nội dung trang đổi
const SM = path.join(G, 'sitemap.xml'), cu = new Map(); if (fs.existsSync(SM)) for (const [, u, d] of fs.readFileSync(SM, 'utf8').matchAll(/<loc>([^<]*)<\/loc><lastmod>([^<]*)/g)) cu.set(u, d);
const nay = new Date().toLocaleDateString('sv-SE'), dongL = s => s.replace(/\r\n/g, '\n'); let doi = 0, tong = 0; const lich = [[GOC, nay]];
for (const [d, { html }] of TRANG) { const f = path.join(G, d, 'index.html'), giu = fs.existsSync(f) && dongL(fs.readFileSync(f, 'utf8')) === html; tong += html.length; if (!giu) { doi++; if (!KIEM) { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); } } lich.push([GOC + d, giu && cu.get(GOC + d) || nay]); }
if (!doi && cu.has(GOC)) lich[0][1] = cu.get(GOC);
const thua = []; for (const n of [...LOPS.map(n => 'toan-' + n), ...LOPV.map(n => 'van-' + n)]) if (fs.existsSync(path.join(G, n))) for (const x of fs.readdirSync(path.join(G, n), { withFileTypes: true })) if (x.isDirectory() && !TRANG.has(`${n}/${x.name}/`)) thua.push(`${n}/${x.name}/`);
if (!KIEM) fs.writeFileSync(SM, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${lich.map(([u, d]) => `<url><loc>${u}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`);
console.log(`${TRANG.size} trang, ${(tong / 1048576).toFixed(1)} MB, ${doi} trang ${KIEM ? 'cũ, cần chạy lại' : 'vừa ghi'}${thua.length ? `. Trang không còn dùng, xem rồi xóa tay: ${thua.join(' ')}` : ''}`); if (KIEM && (doi || thua.length)) process.exit(1);
