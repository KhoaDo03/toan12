// Báo lỗi từng câu và góp ý chung. Lưu ở Firestore: gopy/{id}; ai cũng gửi được, chỉ quản trị đọc hết, người gửi đọc lại góp ý của mình.
const GOPY = (() => {
  const $ = (s, g = document) => g.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), H = () => TOAN12, khung = h => { $('#app').innerHTML = `<div class="khoi"><div class="${h.includes('class="ql"') ? '' : 'hep'}">${h}</div></div>`; };
  const LY = { cau: ['Đáp án sai', 'Đề thiếu hoặc khó hiểu', 'Lời giải khó hiểu', 'Hình, công thức bị lỗi', 'Khác'], chung: ['Web khó dùng', 'Nội dung bài học', 'Video', 'Đề thi, bài tập', 'Muốn thêm chức năng', 'Khác'] }, VAI = ['Học sinh', 'Giáo viên', 'Phụ huynh', 'Khác'];
  const nho = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } }, ngay = t => new Date(t).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
  const hop = document.createElement('dialog'); hop.className = 'gy'; hop.setAttribute('aria-labelledby', 'gy-t'); document.body.append(hop);
  const mo = (cau, loai = '') => {
    const L = cau ? LY.cau : LY.chung, vai = nho('toan12-vai') || VAI[0], c = cau && timCau(cau.split(':')[0]), noi = c ? `Dạng: ${c.d}` : `Trang đang xem: ${document.title}`;
    hop.innerHTML = `<form><div class="gy-dau"><h2 id="gy-t">${cau ? 'Báo lỗi câu này' : 'Góp ý cho web'}</h2><button type="button" class="gy-x" aria-label="Đóng">×</button></div><p class="gy-noi">${esc(noi)}</p>
      <fieldset><legend>${cau ? 'Câu này bị sao?' : 'Góp ý về việc gì?'}</legend><div class="gy-ly">${L.map(x => `<label><input type="radio" name="ly" value="${x}"${x === loai ? ' checked' : ''}><span>${x}</span></label>`).join('')}</div></fieldset>
      <label class="gy-nd">Nói rõ hơn<textarea name="nd" maxlength="1000" rows="4" placeholder="${cau ? 'ví dụ: em tính ra 5 nhưng đáp án là 3' : 'ví dụ: em không tìm thấy chỗ xem lại bài cũ'}"></textarea></label>
      ${cau ? '' : `<label class="gy-vai">Bạn là <select name="vai">${VAI.map(x => `<option${x === vai ? ' selected' : ''}>${x}</option>`).join('')}</select></label>`}
      <p class="ghi">Gửi kèm: ${cau ? 'mã câu hỏi' : 'trang đang xem'}, cỡ màn hình${TK.U ? ', tên và lớp của bạn' : ''}.${TK.U ? '' : ' Muốn nhận trả lời thì <a href="#/tai-khoan">đăng nhập</a> trước khi gửi.'}</p><p class="kq s" role="alert" id="gy-bao"></p><div class="hang"><button class="nut chinh">Gửi</button><button type="button" class="nut gy-x">Thôi</button></div></form>`;
    hop.showModal(); const f = $('form', hop), bao = t => { $('#gy-bao', hop).textContent = t; };
    f.oninput = () => bao('');
    f.onsubmit = async e => {
      e.preventDefault(); const ly = f.ly.value, nd = f.nd.value.trim(), n = $('.nut.chinh', f); if (!ly) return bao('Chọn một mục ở trên đã nhé.'); if (!nd && (!cau || ly === 'Khác')) { f.nd.focus(); return bao('Viết vài chữ để mình hiểu rõ hơn nhé.'); }
      const h = new Date().toDateString(), [d, k] = (nho('toan12-gy') || '|0').split('|'), so = d === h ? +k : 0; if (so >= 30) return bao('Hôm nay bạn gửi nhiều rồi, mai gửi tiếp nhé.');
      if (!TK.may) return bao('Chưa kết nối được. Kiểm tra mạng rồi bấm gửi lại.'); n.disabled = true; n.textContent = 'Đang gửi…'; bao(''); if (f.vai) nho('toan12-vai', f.vai.value);
      try {
        await TK.may.gyGui({ loai: cau ? 'cau' : 'chung', ly, nd: nd.slice(0, 1000), trang: (LOPT === 12 ? '' : '?lop=' + LOPT) + location.hash.slice(0, 110), tieu: document.title.slice(0, 120), cau: (cau || '').slice(0, 40), vai: f.vai ? f.vai.value : '', ten: TK.U ? String(TK.ho?.ten || '').slice(0, 40) : '', lop: TK.U ? String(TK.ho?.lop || '').slice(0, 20) : '', uid: TK.U?.uid || '', may: `${innerWidth}x${innerHeight}`, xong: false });
        nho('toan12-gy', `${h}|${so + 1}`); hop.innerHTML = `<div class="gy-dau"><h2 id="gy-t">Đã gửi, cảm ơn bạn</h2><button type="button" class="gy-x" aria-label="Đóng">×</button></div><p>${TK.U ? 'Khi có trả lời, bạn xem ở mục <a href="#/gop-y">Góp ý của tôi</a>.' : 'Góp ý đã tới người quản lý web.'}</p><button type="button" class="nut chinh gy-x">Đóng</button>`; $('.nut', hop).focus();
        document.querySelectorAll('[data-bl]').forEach(b => { if (cau && b.dataset.bl === cau) { b.textContent = 'Đã báo lỗi'; b.disabled = true; } });
      } catch (x) { console.warn(x); n.disabled = false; n.textContent = 'Gửi'; bao('Chưa gửi được, chữ bạn viết vẫn còn. Kiểm tra mạng rồi thử lại.'); }
    };
  };
  hop.addEventListener('click', e => { if (e.target === hop || e.target.closest('.gy-x, a')) hop.close(); }); addEventListener('hashchange', () => hop.open && hop.close());
  // Bắt trước mọi trình xử lý khác để nút báo lỗi không bị hiểu nhầm là chọn đáp án
  document.addEventListener('click', e => { const b = e.target.closest?.('[data-bl], [data-gy]'); if (!b) return; e.preventDefault(); e.stopPropagation(); b.dataset.bl ? mo(b.dataset.bl) : mo('', b.dataset.gy); }, true);
  const chan = $('.chan'); if (chan) chan.insertAdjacentHTML('afterbegin', '<button type="button" class="nut gy-chan" data-gy="">Góp ý cho web</button>');
  const nut = q => `<button type="button" class="bl" data-bl="${q.id}:${q.seed}">Báo lỗi</button>`;
  const cuoiBai = tab => `<p class="gy-bai">Phần này có chỗ sai hoặc khó hiểu? <button type="button" data-gy="${tab === 'video' ? 'Video' : tab === 'bai-tap' ? 'Đề thi, bài tập' : 'Nội dung bài học'}">Góp ý</button></p>`;
  // ---- Trang góp ý
  let loc = 'moi';
  const veCau = c => { const [id, s] = String(c).split(':'); if (!timCau(id)) return '<p>Câu này thuộc lớp khác. Bấm vào tên trang ở trên để mở.</p>'; const q = sinh(id, +s); return H().cauHTML(q, 0, null, true, false).replace(/<button type="button" class="bl".*?<\/button>/, '').replace(/Chưa trả lời\./, ''); };
  const the = (g, gv) => `<article class="gy-the ${g.xong ? 'xong' : ''}" data-g="${esc(g.id)}"><p class="gy-tren"><span class="nhan ${g.loai === 'cau' ? 'k6' : 'k1'}">${esc(g.ly)}</span>${gv ? `<b>${esc(g.ten || 'Khách chưa đăng nhập')}</b>${g.lop ? ` · ${esc(g.lop)}` : ''}${g.vai ? ` · ${esc(g.vai)}` : ''}` : ''}<small>${ngay(g.luc)}</small></p>${g.nd ? `<p class="gy-chu">${esc(g.nd)}</p>` : ''}
    <p class="gy-noi">${g.loai === 'cau' ? `Dạng: ${esc(timCau(String(g.cau).split(':')[0])?.d || g.cau)}` : `Trang: ${/^(\?lop=\d+)?#\/[\w\-\/~%.]*$/.test(g.trang) ? `<a href="${esc(g.trang)}">${esc(g.tieu)}</a>` : esc(g.tieu)}`}${gv ? ` · màn hình ${esc(g.may)}` : ''}</p>${g.loai === 'cau' ? '<details><summary>Xem câu này và lời giải</summary><div class="gy-cau"></div></details>' : ''}
    ${g.tl ? `<p class="gy-tl"><b>Trả lời:</b> ${esc(g.tl)}</p>` : gv ? '' : '<p class="ghi">Chưa có trả lời.</p>'}${gv ? `${g.uid ? `<label class="gy-nd">${g.tl ? 'Sửa trả lời' : 'Trả lời'}<textarea maxlength="500" rows="2">${esc(g.tl || '')}</textarea></label>` : ''}<div class="hang">${g.uid ? '<button class="nut" data-viec="tl">Gửi trả lời</button>' : ''}<button class="nut" data-viec="xong">${g.xong ? 'Mở lại' : 'Đánh dấu đã xử lý'}</button><button class="nut" data-viec="xoa">Xóa</button></div>` : ''}</article>`;
  const ganXem = (ds) => { $('#gy-ds').querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => { const o = $('.gy-cau', d); if (d.open && !o.innerHTML) o.innerHTML = veCau(ds.find(g => g.id === d.closest('[data-g]').dataset.g).cau); })); };
  const trang = async () => {
    document.title = 'Góp ý'; if (!TK.xong) return khung('<h1>Góp ý</h1><p>Đang kết nối…</p>'); const dau = `<h1>${TK.admin ? 'Góp ý, báo lỗi' : 'Góp ý của tôi'}</h1>`, moi = '<p><button type="button" class="nut chinh" data-gy="">Viết góp ý mới</button></p>', h0 = location.hash;
    if (!TK.U) return khung(`${dau}<p>Chỗ nào khó dùng, bài nào khó hiểu, cứ viết ra để web tốt hơn.</p>${moi}<p class="trong"><a href="#/tai-khoan">Đăng nhập</a> để xem lại góp ý đã gửi và nhận trả lời.</p>`);
    khung(`${dau}<p>Đang tải…</p>`); let ds; try { ds = await (TK.admin ? TK.may.gyDs() : TK.may.gyMinh(TK.U.uid)); } catch { return khung(`${dau}<p class="kq s">Không tải được. Kiểm tra mạng rồi mở lại.</p>${moi}`); } if (location.hash !== h0) return; ds.sort((a, b) => b.luc - a.luc);
    if (!TK.admin) { khung(`${dau}${moi}<div id="gy-ds">${ds.map(g => the(g)).join('') || '<p>Bạn chưa gửi góp ý nào.</p>'}</div>`); return ganXem(ds); }
    khung(`${LOP.thanh('gop-y')}${dau}<div class="muc-chon" role="group" aria-label="Lọc góp ý">${[['moi', 'Chưa xử lý'], ['cau', 'Lỗi câu hỏi'], ['chung', 'Góp ý chung'], ['xong', 'Đã xử lý']].map(([k, t]) => `<button type="button" data-l="${k}">${t} <span></span></button>`).join('')}</div><div id="gy-nhom"></div><div id="gy-ds"></div>`);
    const khop = (g, l) => l === 'xong' ? g.xong : !g.xong && (l === 'moi' || g.loai === l);
    const ve = () => { document.querySelectorAll('[data-l]').forEach(b => { b.setAttribute('aria-pressed', b.dataset.l === loc); $('span', b).textContent = `(${ds.filter(g => khop(g, b.dataset.l)).length})`; }); const l = ds.filter(g => khop(g, loc)), n = {}; l.forEach(g => { if (g.loai === 'cau') { const k = String(g.cau).split(':')[0]; if (timCau(k)) n[k] = (n[k] || 0) + 1; } }); const nh = Object.entries(n).filter(x => x[1] > 1).sort((a, b) => b[1] - a[1]); $('#gy-nhom').innerHTML = nh.length ? `<p class="trong"><b>Dạng bị báo nhiều lần:</b> ${nh.map(([k, c]) => `${esc(timCau(k).d)} (${c})`).join(', ')}</p>` : ''; $('#gy-ds').innerHTML = l.map(g => the(g, true)).join('') || '<p>Không có góp ý nào ở mục này.</p>'; ganXem(ds); };
    document.querySelector('.muc-chon').onclick = e => { const b = e.target.closest('[data-l]'); if (b) { loc = b.dataset.l; ve(); } };
    $('#gy-ds').onclick = async e => {
      const b = e.target.closest('[data-viec]'); if (!b) return; const o = b.closest('[data-g]'), g = ds.find(x => x.id === o.dataset.g), v = b.dataset.viec, chu = b.textContent; if (v === 'xoa' && !b.dataset.ok) { b.dataset.ok = 1; b.textContent = 'Bấm lần nữa để xóa'; return; }
      b.disabled = true; try { if (v === 'xoa') { await TK.may.gyXoa(g.id); ds = ds.filter(x => x !== g); } else if (v === 'xong') { await TK.may.gySua(g.id, { xong: !g.xong }); g.xong = !g.xong; } else { const t = $('textarea', o).value.trim().slice(0, 500); if (!t) { b.disabled = false; return $('textarea', o).focus(); } await TK.may.gySua(g.id, { tl: t, xong: true }); g.tl = t; g.xong = true; } ve(); } catch { b.disabled = false; b.textContent = v === 'xoa' ? 'Chưa xóa được' : `${chu} (chưa được, thử lại)`; }
    }; ve();
  };
  return { mo, nut, cuoiBai, trang };
})();
