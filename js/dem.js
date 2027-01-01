// Đếm lượt xem bằng GoatCounter (goatcounter.com): không dùng cookie, không lưu tên hay thông tin riêng của người xem.
// Dán mã của tài khoản vào đây, ví dụ 'toanvan27' nếu trang thống kê là toanvan27.goatcounter.com. Để trống thì không đếm gì.
const MA_DEM = '';
{
  const goc = location.pathname, web = !!document.getElementById('app');
  // Chỉ gửi tên trang chung: bỏ mã phòng, mã lớp, mã đề, mã học sinh, chữ tìm kiếm
  const GIU = { bai: 3, luyen: 2, van: 3 }, tuHash = () => { const lop = /[?&]lop=(9|10|11)\b/.exec(location.search)?.[1] || 12, d = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean), a = d[0]; if (!a) return goc; if (!/^[a-z-]{2,12}$/.test(a)) return goc + 'khac'; return `${goc}${a === 'van' ? '' : `toan${lop}/`}${d.slice(0, GIU[a] || 1).filter(x => /^[a-z0-9-]{1,12}$/.test(x)).join('/')}`; };
  const duong = () => web ? tuHash() : goc.replace(/index\.html$/, ''), gui = () => window.goatcounter?.count?.({ path: duong(), title: web ? '' : document.title, referrer: dau ? document.referrer : '' }); let dau = true, truoc = '';
  const dem = () => { const d = duong(); if (d === truoc || !window.goatcounter?.count) return; gui(); truoc = d; dau = false; };
  if (MA_DEM) {
    window.goatcounter = { no_onload: true }; const s = document.createElement('script'); s.async = true; s.src = 'https://gc.zgo.at/count.js'; s.dataset.goatcounter = `https://${MA_DEM}.goatcounter.com/count`; s.onload = dem; document.head.append(s);
    if (web) addEventListener('hashchange', () => setTimeout(dem, 300));
    // Biết bao nhiêu lượt bấm nhắn Zalo
    addEventListener('click', e => { if (e.target.closest?.('a[href^="https://zalo.me/"]')) window.goatcounter?.count?.({ path: 'bam-zalo', title: 'Bấm nhắn Zalo', event: true }); });
    document.querySelector('.chan')?.insertAdjacentHTML('beforeend', '<p>Web đếm số lượt xem từng trang, không dùng cookie và không lưu tên người xem.</p>');
  }
}
