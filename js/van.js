// Môn Văn 9: nghị luận xã hội ôn thi vào 10. Dữ liệu ở js/van/. Kết quả bài tập và bài viết nháp lưu trong L.van (trên máy).
const VAN = (() => {
  const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), H = () => TOAN12, tx = s => H().tx(s), dong = s => tx(s).replace(/^<div class="d">([\s\S]*)<\/div>$/, '$1');
  const kho = () => { const l = H().L; l.van ||= {}; l.van.bt ||= {}; l.van.viet ||= {}; l.van.soat ||= {}; return l.van; }, luu = () => H().luu(), KIEU = { bai: 'Bài văn', doan: 'Đoạn văn' }, NAM = x => KIEU[x.k];
  const demChu = s => (String(s).trim().match(/\S+/g) || []).filter(x => /[\p{L}\d]/u.test(x)).length, MUC = { bai: 500, doan: 200 };
  const mon = m => `<nav class="mon" aria-label="Chọn môn"><a href="#/"${m === 'toan' ? ' aria-current="page"' : ''}>Toán 12</a><a href="#/van"${m === 'van' ? ' aria-current="page"' : ''}>Văn 9</a></nav>`;
  const bia = (nho, to, tren) => `<div class="bia k6"><p class="duong-dan">${tren || ''}</p><h1><span>${nho}</span>${to}</h1></div>`;
  // Xáo đáp án theo câu, mở lại vẫn cùng thứ tự
  const xao = q => { const r = RNG([...q.q].reduce((s, c) => (s * 31 + c.charCodeAt(0)) >>> 0, 7)); return r.tron([0, 1, 2, 3]); };
  const hoc = (vip = 'Muốn học kĩ hơn hoặc cần người chỉ bài viết?') => VIP.co ? `<a class="vip-the" href="#/vip"><b>${vip}</b><span>Nhắn Zalo để hỏi, học online hay offline đều được</span></a>` : '';

  const trangDau = () => {
    document.title = 'Văn 9: nghị luận xã hội'; const v = kho();
    const the = (x, i) => { const n = x.bt.filter((_, j) => v.bt[`${i + 1}-${j}`] === 1).length; return `<a class="the-bai" href="#/van/bai/${i + 1}"><span class="so-bai">${i + 1}</span><b>${x.t}</b><span class="tt"><i style="--w:${n / x.bt.length * 100}%"></i><small>đúng ${n}/${x.bt.length} câu</small></span></a>`; };
    const de = k => VAN_DE.map((x, i) => [x, i + 1]).filter(([x]) => x.k === k).map(([x, i]) => `<li><a href="#/van/de/${i}"><span class="n">${i}</span><span>${x.t}</span><small>${v.viet[i]?.trim() ? `<span class="nhan k4">đang viết</span> ` : ''}${x.mau ? '<span class="nhan k5">có bài mẫu</span>' : 'dàn ý'}</small></a></li>`).join('');
    $('#app').innerHTML = `<div class="khoi">${mon('van')}<div class="dau-muc k6"><div><h1>Nghị luận xã hội, ôn thi vào 10</h1><p>${VAN_BAI.length} bài học ngắn về cách làm, ${VAN_DE.length} đề có dàn ý. Viết thử ngay trên web, có đếm chữ và bảng tự soát.</p></div></div>
    <section class="k6"><h2>Học cách làm</h2><p>Mỗi bài đọc khoảng 5 phút, rồi làm 3 câu để nhớ.</p><div class="ch-bai van-bai">${VAN_BAI.map(the).join('')}</div></section>
    <section class="phan hopt van-de"><h2>Đề viết bài văn</h2><ul class="ds">${de('bai')}</ul></section><section class="phan hopt van-de"><h2>Đề viết đoạn văn 200 chữ</h2><ul class="ds">${de('doan')}</ul></section>${hoc()}</div>`;
  };

  const trangBai = b => {
    const x = VAN_BAI[b - 1]; if (!x) return trangDau(); document.title = `Văn 9, bài ${b}. ${x.t}`; const v = kho();
    const cau = (q, j) => { const xong = v.bt[`${b}-${j}`], T = xao(q), chon = v.bt[`${b}-${j}c`]; return `<article class="cau" id="vc-${j}"><div class="dd"><b>Câu ${j + 1}</b></div><div>${tx(q.q)}</div><div class="pa">${T.map((o, k) => `<button data-c="${j}" data-o="${o}"${xong != null ? ' disabled' : ''} class="${xong != null ? o === 0 ? 'dung' : o === chon ? 'sai' : '' : ''}"><b>${'ABCD'[k]}</b><span>${dong(q.o[o])}</span></button>`).join('')}</div>${xong != null ? `<div class="giai" role="status"><p class="kq ${xong ? 'd' : 's'}">${xong ? 'Đúng rồi.' : `Chưa đúng. Đáp án ${'ABCD'[T.indexOf(0)]}.`}</p><div>${dong(q.s)}</div></div><p style="margin:12px 0 0"><button class="nut" data-lai="${j}">Làm lại câu này</button></p>` : ''}</article>`; };
    $('#app').innerHTML = `${bia(`Bài ${b}`, x.t, '<a href="#/van">Văn 9. Nghị luận xã hội</a>')}<div class="khoi"><div class="hep"><div class="phan hopt muctieu"><h2>Học xong bài này em sẽ</h2><ul>${x.mt.map(t => `<li>${dong(t)}</li>`).join('')}</ul></div>${x.lt.map(([t, n]) => `<section class="phan hopt"><h2>${t}</h2>${tx(n)}</section>`).join('')}
    <section class="phan hopt"><h2>Xem câu được sửa</h2>${x.vd.map(([a, s, vi]) => `<div class="van-sua"><div class="truoc"><b>Chưa ổn</b><p>${esc(a)}</p></div><div class="sau"><b>Đã sửa</b><p>${esc(s)}</p></div><p class="vi"><b>Vì sao?</b> ${dong(vi)}</p></div>`).join('')}</section><h2>Làm thử 3 câu</h2><div id="van-bt">${x.bt.map(cau).join('')}</div>
    <p class="hang truoc-sau">${b > 1 ? `<a class="nut" href="#/van/bai/${b - 1}">Bài ${b - 1}</a>` : '<a class="nut" href="#/van">Về mục Văn</a>'}${b < VAN_BAI.length ? `<a class="nut chinh" href="#/van/bai/${b + 1}">Sang bài ${b + 1}</a>` : '<a class="nut chinh" href="#/van/de/1">Viết thử đề 1</a>'}</p>${hoc()}</div></div>`;
    $('#van-bt').onclick = e => { const n = e.target.closest('button'); if (!n) return; const v = kho(), j = n.dataset.c ?? n.dataset.lai; if ('lai' in n.dataset) { delete v.bt[`${b}-${j}`]; delete v.bt[`${b}-${j}c`]; } else { v.bt[`${b}-${j}`] = +(n.dataset.o === '0'); v.bt[`${b}-${j}c`] = +n.dataset.o; } luu(); $(`#vc-${j}`).outerHTML = cau(x.bt[j], +j); };
  };

  const trangDe = i => {
    const x = VAN_DE[i - 1]; if (!x) return trangDau(); document.title = `Văn 9, đề ${i}. ${x.t}`; const v = kho(), S = VAN_SOAT[x.k], so = v.soat[i] || [];
    $('#app').innerHTML = `${bia(`Đề ${i}. ${NAM(x)}`, x.t, '<a href="#/van">Văn 9. Nghị luận xã hội</a>')}<div class="khoi"><div class="hep"><section class="phan hopt"><h2>Đề bài</h2><p class="van-debai">${esc(x.d)}</p><p><b>Dễ sai:</b> ${dong(x.bay)}</p></section>
    <section class="phan hopt"><h2>Viết thử</h2><p>Bài tự lưu trên máy này, không gửi cho ai. Nên tự viết trước rồi mới mở dàn ý.</p><label class="van-nhan" for="van-o">${x.k === 'doan' ? 'Đoạn văn của em' : 'Bài văn của em'}</label><textarea id="van-o" rows="${x.k === 'doan' ? 10 : 16}" placeholder="Bắt đầu từ câu dễ nhất cũng được."></textarea><p class="hang"><b id="van-dem" role="status"></b><button class="nut" id="van-chep">Chép bài</button><span id="van-bao" role="status"></span></p>
    <h3>Tự soát trước khi so dàn ý</h3><div class="van-soat">${S.map((t, j) => `<label><input type="checkbox" data-s="${j}"${so[j] ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div></section>
    <details class="phan hopt van-mo"><summary>Xem dàn ý</summary>${x.y.map(([t, ds]) => `<h3>${t}</h3><ul>${ds.map(d => `<li>${esc(d)}</li>`).join('')}</ul>`).join('')}</details>
    ${x.mau ? `<details class="phan hopt van-mo"><summary>Xem bài mẫu</summary><p>Đọc để học cách triển khai. Chuyện của "em" trong bài là ví dụ, khi viết hãy thay bằng chuyện thật của mình.</p>${x.mau.map(([t, p]) => `<div class="van-mau">${x.k === 'bai' ? `<b>${t}</b>` : ''}<p>${esc(p)}</p></div>`).join('')}</details>` : ''}
    <p class="hang truoc-sau">${i > 1 ? `<a class="nut" href="#/van/de/${i - 1}">Đề ${i - 1}</a>` : '<a class="nut" href="#/van">Về mục Văn</a>'}${i < VAN_DE.length ? `<a class="nut" href="#/van/de/${i + 1}">Đề ${i + 1}</a>` : '<a class="nut" href="#/van">Về mục Văn</a>'}</p>${hoc()}</div></div>`;
    const o = $('#van-o'); o.value = v.viet[i] || ''; const dem = () => { const n = demChu(o.value); $('#van-dem').textContent = `${n} chữ, đề yêu cầu khoảng ${MUC[x.k]}`; }; dem(); let hen;
    o.oninput = () => { dem(); const v = kho(); if (o.value.trim()) v.viet[i] = o.value.slice(0, 20000); else delete v.viet[i]; clearTimeout(hen); hen = setTimeout(luu, 400); }; o.onblur = () => { clearTimeout(hen); luu(); };
    $('.van-soat').onchange = e => { const v = kho(); (v.soat[i] ||= [])[e.target.dataset.s] = +e.target.checked; luu(); };
    $('#van-chep').onclick = async () => { if (!o.value.trim()) return $('#van-bao').textContent = 'Chưa có gì để chép.'; try { await navigator.clipboard.writeText(o.value); $('#van-bao').textContent = 'Đã chép.'; } catch { o.select(); $('#van-bao').textContent = 'Đã chọn cả bài, em bấm chép nhé.'; } };
  };
  return { trang: (a, b) => a === 'bai' ? trangBai(+b) : a === 'de' ? trangDe(+b) : trangDau(), mon, demChu };
})();
