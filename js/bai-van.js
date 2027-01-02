// Bài viết nhờ chấm: học sinh có VIP Văn viết trên web rồi gửi, thầy cô của lớp hoặc quản trị chấm từng đoạn rồi trả bài.
// Firestore: baivan/{uid}_{n}, n từ 1 đến số bài đã mua (vip/{uid}.sl). Gửi rồi thì học sinh không sửa, không xóa được. Quyền do firestore.rules giữ.
const BAIVAN = (() => {
  const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), co = () => VIP.co && TK.co, so = x => typeof x === 'number' && isFinite(x) ? x : 0;
  const KIEU = { doan: 'Đoạn văn', bai: 'Bài văn', khac: 'Đọc hiểu, dạng khác' }, DAI = 12000, DAIDE = 600, DAINX = 3000, DAIGC = 12000, vn = x => String(x).replace('.', ','), dem = s => VAN.demChu(s);
  const khung = (h, rong) => { $('#app').innerHTML = `<div class="khoi"><div class="${rong ? '' : 'hep'}">${h}</div></div>`; }, luc = t => t ? new Date(t).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }) : 'vừa xong';
  const doan = s => String(s).split(/\n+/).map(x => x.trim()).filter(Boolean), docGc = b => { try { const x = JSON.parse(b.gc || '{}'); return x && typeof x === 'object' ? x : {}; } catch { return {}; } };
  const xong = b => b.tt === 'xong', hang = b => `<li><a href="#/bai-viet/${encodeURIComponent(b.id)}"><span class="bv-d ${xong(b) ? '' : 'cho'}">${xong(b) ? (b.diem >= 0 ? vn(b.diem) : '✓') : '…'}</span><span><b>${esc(b.de.length > 110 ? b.de.slice(0, 110) + '…' : b.de)}</b><small>${TK.quyen ? `${esc(b.ten)}${b.lop ? `, lớp ${esc(b.lop)}` : ''} · ` : ''}${KIEU[b.kieu] || KIEU.khac} · ${dem(b.nd)} chữ · gửi ${luc(b.luc)}</small></span><span class="nhan ${xong(b) ? 'k5' : 'k4'}">${xong(b) ? 'Đã chấm' : 'Chờ chấm'}</span></a></li>`;
  // ---- Nháp giữ trên máy, mỗi tài khoản một nháp
  const KN = () => 'toan12-baivan:' + (TK.U?.uid || ''), docN = () => { try { return { de: '', kieu: 'bai', nd: '', ...JSON.parse(localStorage.getItem(KN()) || '{}') }; } catch { return { de: '', kieu: 'bai', nd: '' }; } }, luuN = o => { try { o ? localStorage.setItem(KN(), JSON.stringify(o)) : localStorage.removeItem(KN()); } catch { return false; } return true; };
  // Chép đề và bài đang viết thử từ trang bài mẫu sang nháp. Trả về false nếu nháp đang có bài khác
  const nhan = (de, kieu, nd, ep) => { const cu = docN(); if (!ep && cu.nd.trim() && cu.de.trim() !== de.trim()) return false; luuN({ de: de.slice(0, DAIDE), kieu, nd: nd || (cu.de.trim() === de.trim() ? cu.nd : '') }); return true; };
  let DS = null, chu = null;
  const tai = async () => { const u = TK.U.uid; const d = await (TK.admin ? TK.may.bvTat() : TK.quyen ? TK.may.bvLop(u) : TK.may.bvMinh(u)); d.sort((a, b) => so(b.luc) - so(a.luc)); chu = u; return DS = d; };
  const soCon = () => { const v = TK.vip, d = DS || []; return VIP.conVan(v) ? Math.max(0, so(v.sl) - d.length) : 0; };
  const CHO = '<h1>Bài viết nhờ chấm</h1><p>Đang kết nối…</p>';
  const mua = `<a class="nut chinh" href="#/vip">Xem gói VIP Văn</a>`;
  const gioi = nut => khung(`<h1>Viết bài, có người chấm</h1><p>Em viết bài ngay trên web rồi bấm gửi. Thầy cô đọc, cho điểm và sửa từng đoạn, em mở web ra là thấy.</p><section class="phan hopt"><h2>Cách làm</h2><ol><li>Chọn một đề trong phần Bài mẫu, hoặc chép đề ở trường vào.</li><li>Viết bài. Web tự lưu nháp nên viết dở rồi quay lại vẫn còn.</li><li>Bấm gửi, rồi chờ thầy cô trả bài.</li></ol><p>Phần này nằm trong <b>gói VIP Văn</b>, mỗi tháng ${GOI.baiVan} bài.</p><p class="hang">${nut}</p></section>`);
  const loi = (e, lai) => { console.warn(e); khung('<h1>Bài viết nhờ chấm</h1><p class="kq s">Chưa tải được bài. Kiểm tra mạng rồi thử lại nhé.</p><button class="nut chinh" id="bv-lai">Thử lại</button>'); $('#bv-lai').onclick = lai; };

  const trang = async id => {
    document.title = 'Bài viết nhờ chấm'; if (!co()) return khung('<h1>Bài viết nhờ chấm</h1><p class="trong">Phần này đang được chuẩn bị.</p>'); if (!TK.xong) return khung(CHO);
    if (!TK.U) return gioi('<a class="nut chinh" href="#/tai-khoan">Đăng nhập</a><a class="nut" href="#/dang-ky">Đăng ký</a>');
    const h0 = location.hash, day = () => location.hash === h0; if (!DS || chu !== TK.U.uid || !id) { if (chu !== TK.U.uid) DS = null; khung('<h1>Bài viết nhờ chấm</h1><p>Đang tải bài…</p>'); try { await tai(); } catch (e) { return day() && loi(e, () => trang(id)); } if (!day()) return; }
    if (id === 'moi' && !TK.quyen) return vietMoi(); if (id && id !== 'moi') { const b = DS.find(x => x.id === decodeURIComponent(id)); if (!b) return khung('<h1>Không thấy bài này</h1><a class="nut" href="#/bai-viet">Về danh sách</a>'); return TK.quyen && b.uid !== TK.U.uid ? cham(b) : xem(b); }
    TK.quyen ? dsCham() : dsEm();
  };
  // ---- Học sinh
  const dsEm = () => {
    const n = soCon(), v = TK.vip, N = docN(), do_ = N.nd.trim(); if (!DS.length && !VIP.conVan(v)) return gioi(mua);
    khung(`<h1>Bài viết của em</h1>${VIP.conVan(v) ? `<div class="vip-dong"><span>Em còn gửi được <b>${n} bài</b>. VIP Văn ${VIP.hanVan(v)}.</span>${n ? '' : mua}</div>` : `<div class="vip-dong"><span>VIP Văn của em đã hết hạn. Bài đã chấm vẫn xem lại được.</span>${mua}</div>`}
    ${n || do_ ? `<p><a class="nut chinh" href="#/bai-viet/moi">${do_ ? 'Viết tiếp bài đang dở' : 'Viết bài mới'}</a></p>` : ''}${DS.length ? `<ul class="bv-ds">${DS.map(hang).join('')}</ul>` : '<p class="trong">Em chưa gửi bài nào. Bấm Viết bài mới để bắt đầu.</p>'}`);
  };
  const vietMoi = () => {
    const N = docN(), n = soCon(); if (!VIP.conVan(TK.vip) && !N.nd.trim()) return gioi(mua); document.title = 'Viết bài văn';
    khung(`<p class="duong-dan"><a href="#/bai-viet">Bài viết của em</a></p><h1>Viết bài mới</h1><form id="bv-f" class="phan hopt"><p><label for="bv-de"><b>Đề bài</b></label><textarea id="bv-de" rows="3" maxlength="${DAIDE}" placeholder="Chép đề vào đây">${esc(N.de)}</textarea><small>Chưa có đề? <a href="#/van/de">Chọn trong Bài mẫu lớp 9</a> hoặc <a href="#/van">trang Văn của lớp em</a>.</small></p>
    <p><label for="bv-k"><b>Dạng bài</b></label><br><select id="bv-k">${Object.entries(KIEU).map(([k, t]) => `<option value="${k}"${k === N.kieu ? ' selected' : ''}>${t}</option>`).join('')}</select></p>
    <p><label for="bv-nd"><b>Bài làm</b></label><textarea id="bv-nd" rows="18" maxlength="${DAI}" placeholder="Hết một đoạn thì xuống dòng, thầy cô sẽ sửa theo từng đoạn.">${esc(N.nd)}</textarea></p><p class="hang"><b id="bv-dem" role="status"></b><span id="bv-luu" class="ghi"></span></p>
    <p class="ghi">Gửi rồi thì không sửa được nữa. Người đọc được bài là quản trị và thầy cô của lớp em.</p><p id="bv-bao" class="kq s" role="alert"></p><div class="hang"><button class="nut chinh" id="bv-gui"${n ? '' : ' disabled'}>Gửi cho thầy cô</button><span>${n ? `Em còn gửi được ${n} bài.` : 'Em đã hết bài được gửi. Nháp vẫn giữ trên máy này.'}</span>${n ? '' : mua}</div></form>`);
    const f = $('#bv-f'), g = $('#bv-gui'), doc = () => ({ de: $('#bv-de').value, kieu: $('#bv-k').value, nd: $('#bv-nd').value }); let hen, ban = false; const demO = () => $('#bv-dem').textContent = `${dem($('#bv-nd').value)} chữ`, luuO = () => { clearTimeout(hen); if (!ban && f.isConnected) $('#bv-luu').textContent = luuN(doc()) ? 'Đã lưu nháp trên máy này.' : 'Máy này không lưu được nháp, em chép bài ra chỗ khác nhé.'; }; demO();
    f.oninput = () => { demO(); delete g.dataset.ok; g.textContent = 'Gửi cho thầy cô'; clearTimeout(hen); hen = setTimeout(luuO, 500); }; f.addEventListener('focusout', luuO);
    f.onsubmit = async e => {
      e.preventDefault(); if (ban) return; const o = doc(), de = o.de.trim(), nd = o.nd.trim(), bao = (t, x) => { $('#bv-bao').textContent = t; if (x) $(x).focus(); }; luuO();
      if (!de) return bao('Em chép đề bài vào đã nhé.', '#bv-de'); if (dem(nd) < 30) return bao('Bài còn ngắn quá, em viết ít nhất 30 chữ.', '#bv-nd'); bao('');
      if (!g.dataset.ok) { g.dataset.ok = 1; return g.textContent = 'Bấm lần nữa để gửi'; }
      ban = true; g.disabled = true; g.textContent = 'Đang gửi…';
      try {
        await tai(); const co = new Set(DS.map(b => b.n)); let n = 1; while (co.has(n)) n++; if (n > so(TK.vip?.sl)) throw Error('het');
        const b = { uid: TK.U.uid, n, ten: String(TK.ho?.ten || 'Học sinh').slice(0, 40), lop: String(TK.ho?.lop || '').slice(0, 20), gv: TK.ho?.gv || '', de: de.slice(0, DAIDE), kieu: o.kieu, nd: nd.slice(0, DAI), tt: 'cho' };
        await TK.may.bvGui(b); luuN(null); DS.unshift({ ...b, id: `${b.uid}_${n}`, luc: Date.now() }); location.hash = `#/bai-viet/${b.uid}_${n}`;
      } catch (x) { console.warn(x); ban = false; g.disabled = false; g.textContent = 'Gửi cho thầy cô'; delete g.dataset.ok; bao(x.message === 'het' ? 'Em đã gửi hết số bài của gói.' : 'Chưa gửi được, bài vẫn còn trong nháp. Kiểm tra mạng rồi bấm lại.'); }
    };
  };
  const xem = b => {
    const G = docGc(b), x = xong(b); document.title = 'Bài viết của em';
    khung(`<p class="duong-dan"><a href="#/bai-viet">Bài viết của em</a></p><h1>${x ? 'Bài đã chấm' : 'Bài đang chờ chấm'}</h1>${x ? `<section class="phan hopt bv-kq">${b.diem >= 0 ? `<div class="bv-diem"><b>${vn(b.diem)}</b><small>điểm</small></div>` : ''}<div><h2>Nhận xét</h2><p class="bv-chu">${esc(b.nx)}</p><p class="ghi">${esc(b.nguoi || 'Thầy cô')} chấm lúc ${luc(b.cham)}</p></div></section>` : `<p class="trong">Em đã gửi lúc ${luc(b.luc)}. Thầy cô chấm xong thì điểm và chỗ sửa hiện ngay ở đây.</p>`}
    <section class="phan hopt"><h2>Đề bài</h2><p class="van-debai bv-chu">${esc(b.de)}</p></section><section class="phan hopt van-doc"><h2>Bài của em</h2>${doan(b.nd).map((t, i) => `<div class="bv-doan"><p>${esc(t)}</p>${x && G[i] ? `<div class="bv-sua"><b>Thầy cô sửa</b><p class="bv-chu">${esc(G[i])}</p></div>` : ''}</div>`).join('')}</section>${x && soCon() ? '<a class="nut chinh" href="#/bai-viet/moi">Viết bài mới</a>' : ''}`);
  };
  // ---- Thầy cô, quản trị
  let loc = 'cho';
  const dsCham = () => {
    khung(`${LOP.thanh('bai-viet')}<h1>Chấm bài văn</h1><div class="muc-chon" role="group" aria-label="Lọc bài">${[['cho', 'Chờ chấm'], ['xong', 'Đã chấm']].map(([k, t]) => `<button type="button" data-l="${k}">${t} (${DS.filter(b => xong(b) === (k === 'xong')).length})</button>`).join('')}</div><div id="bv-l"></div>`, true); LOP.demCho();
    const ve = () => { document.querySelectorAll('.muc-chon [data-l]').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === loc)); const l = DS.filter(b => xong(b) === (loc === 'xong')); if (loc === 'cho') l.reverse(); $('#bv-l').innerHTML = l.length ? `<ul class="bv-ds">${l.map(hang).join('')}</ul>` : `<p class="trong">${loc === 'cho' ? 'Không có bài nào đang chờ. Học sinh có VIP Văn gửi bài thì hiện ở đây.' : 'Chưa chấm bài nào.'}</p>`; };
    $('.muc-chon').onclick = e => { const b = e.target.closest('[data-l]'); if (b) { loc = b.dataset.l; ve(); } }; ve();
  };
  const cham = b => {
    const K = `toan12-cham:${b.id}`, D = doan(b.nd); let N = null; try { N = JSON.parse(localStorage.getItem(K)); } catch { } N ||= { diem: b.diem >= 0 ? vn(b.diem) : '', nx: b.nx || '', gc: docGc(b) }; document.title = `Chấm bài: ${b.ten}`;
    khung(`${LOP.thanh('bai-viet')}<p class="duong-dan"><a href="#/bai-viet">Chấm bài văn</a></p><h1>Bài của ${esc(b.ten)}</h1><p>${b.lop ? `Lớp ${esc(b.lop)}. ` : ''}${KIEU[b.kieu] || KIEU.khac}, ${dem(b.nd)} chữ, gửi lúc ${luc(b.luc)}.${xong(b) ? ` <b>Đã trả bài lúc ${luc(b.cham)}.</b>` : ''}</p><section class="phan hopt"><h2>Đề bài</h2><p class="van-debai bv-chu">${esc(b.de)}</p></section>
    <form id="bv-c"><section class="phan hopt"><h2>Bài làm</h2><p>Gõ lời sửa dưới đoạn nào cần sửa. Đoạn nào ổn thì để trống.</p>${D.map((t, i) => `<div class="bv-doan"><p>${esc(t)}</p><textarea rows="2" data-i="${i}" maxlength="2000" aria-label="Sửa đoạn ${i + 1}" placeholder="Sửa đoạn ${i + 1}">${esc(N.gc[i] || '')}</textarea></div>`).join('')}</section>
    <section class="phan hopt"><h2>Nhận xét chung</h2><textarea id="bv-nx" rows="5" maxlength="${DAINX}" aria-label="Nhận xét chung" placeholder="Em làm tốt chỗ nào, lần sau cần sửa gì trước">${esc(N.nx)}</textarea><p><label for="bv-di"><b>Điểm</b> (0 đến 10, để trống nếu không cho điểm)</label><br><input id="bv-di" inputmode="decimal" maxlength="5" size="6" value="${esc(N.diem)}"></p><p id="bv-bao" class="kq s" role="alert"></p><div class="hang"><button class="nut chinh" id="bv-tra">${xong(b) ? 'Lưu bản sửa' : 'Trả bài cho học sinh'}</button><span id="bv-luu" class="ghi" role="status"></span></div></section></form>`);
    const f = $('#bv-c'), doc = () => ({ diem: $('#bv-di').value.trim(), nx: $('#bv-nx').value, gc: Object.fromEntries([...f.querySelectorAll('[data-i]')].map(x => [x.dataset.i, x.value.trim()]).filter(x => x[1])) }); let hen;
    f.oninput = () => { clearTimeout(hen); hen = setTimeout(() => { try { localStorage.setItem(K, JSON.stringify(doc())); if (f.isConnected) $('#bv-luu').textContent = 'Đã lưu nháp trên máy này, học sinh chưa thấy.'; } catch { } }, 400); };
    f.onsubmit = async e => {
      e.preventDefault(); clearTimeout(hen); const o = doc(), n = $('#bv-tra'), chuN = n.textContent, d = o.diem === '' ? -1 : /^\d{1,2}([.,]\d{1,2})?$/.test(o.diem) ? +o.diem.replace(',', '.') : NaN, gc = JSON.stringify(o.gc), bao = t => { $('#bv-bao').textContent = t; };
      if (!(d >= -1 && d <= 10)) { bao('Điểm là số từ 0 đến 10, ví dụ 7,5.'); return $('#bv-di').focus(); } if (!o.nx.trim()) { bao('Viết vài câu nhận xét chung đã nhé.'); return $('#bv-nx').focus(); } if (gc.length > DAIGC) return bao('Phần sửa dài quá, rút bớt một chút nhé.'); bao('');
      n.disabled = true; n.textContent = 'Đang lưu…'; const m = { tt: 'xong', diem: d, nx: o.nx.trim(), gc, cham: Date.now(), nguoi: String(TK.ho?.ten || 'Thầy cô').slice(0, 40) };
      try { await TK.may.bvCham(b.id, m); Object.assign(b, m); try { localStorage.removeItem(K); } catch { } loc = 'cho'; location.hash = '#/bai-viet'; } catch (x) { console.warn(x); n.disabled = false; n.textContent = chuN; bao('Chưa lưu được, phần đang viết vẫn còn. Kiểm tra mạng rồi bấm lại.'); }
    };
  };
  // Thẻ dẫn vào ở các trang Văn
  const the = () => co() ? TK.quyen ? '<a class="vip-the" href="#/bai-viet"><b>Chấm bài văn</b><span>Xem bài học sinh gửi, sửa từng đoạn rồi trả bài.</span></a>' : `<a class="vip-the" href="#/bai-viet"><b>${VIP.conVan(TK.vip) ? 'Viết bài nhờ thầy cô chấm' : 'Muốn có người chấm bài viết?'}</b><span>${VIP.conVan(TK.vip) ? 'Viết ngay trên web, gửi đi rồi xem điểm và chỗ sửa từng đoạn.' : `Gói VIP Văn: viết trên web, thầy cô chấm và sửa ${GOI.baiVan} bài mỗi tháng.`}</span></a>` : '';
  return { trang, the, nhan, co, quen: () => { DS = null; } };
})();
