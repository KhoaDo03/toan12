// VIP: học sinh nhắn Zalo hỏi mua, quản trị mở VIP bằng tay ở trang của từng tài khoản. ZALO (cau-hinh.js) để trống thì phần này tự ẩn.
const VIP = (() => {
  const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const so = String(ZALO).replace(/\D/g, ''), co = so.length >= 9, link = 'https://zalo.me/' + so, ma = u => String(u).slice(0, 6).toUpperCase();
  const con = v => !!v && (v.den === 0 || v.den > Date.now()), ngay = t => new Date(t).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }), han = v => v.den === 0 ? 'không giới hạn' : (con(v) ? 'đến hết ngày ' : 'đã hết hạn ngày ') + ngay(v.den);
  const HAN = [['1', '1 tháng'], ['3', '3 tháng'], ['6', '6 tháng'], ['12', '1 năm'], ['0', 'Không giới hạn']];
  // Còn hạn thì cộng tiếp vào hạn cũ, hết hạn hoặc chưa có thì tính từ hôm nay
  const tinhHan = (cu, thang, nay = Date.now()) => { if (!+thang) return 0; const d = new Date(cu?.den > nay ? cu.den : nay), n = d.getDate(); d.setMonth(d.getMonth() + +thang); if (d.getDate() !== n) d.setDate(0); d.setHours(23, 59, 59, 0); return d.getTime(); };
  const trang = () => {
    document.title = 'VIP và học thêm'; const U = TK.U, v = TK.vip, ten = TK.ho?.ten || U?.ten || '', khung = h => { $('#app').innerHTML = `<div class="khoi"><div class="hep">${h}</div></div>`; };
    if (!co) return khung('<h1>VIP và học thêm</h1><p class="trong">Phần này đang được chuẩn bị.</p>');
    const tin = U ? `Chào thầy cô, em muốn mua VIP trên web toanvan27.\nTên: ${ten}\nMã tài khoản: ${ma(U.uid)}` : '';
    khung(`<h1>VIP và học thêm</h1>${con(v) ? `<p class="trong"><b>Tài khoản của em đang là VIP</b>, ${han(v)}.</p>` : v ? `<p class="trong">VIP của em ${han(v)}. Nhắn Zalo để gia hạn.</p>` : ''}<p>Muốn mua VIP, hoặc học thêm online hay offline, em nhắn Zalo. Giá và cách chuyển khoản sẽ được trả lời ở đó.</p><a class="nut chinh vip-zl" href="${link}" target="_blank" rel="noopener">Nhắn Zalo ${so.replace(/(\d{4})(\d{3})(\d+)/, '$1 $2 $3')}</a>
    <section class="phan hopt"><h2>Mua VIP thế nào?</h2>${U ? `<ol><li>Chép tin nhắn mẫu dưới đây, để thầy cô biết mở cho tài khoản nào.</li><li>Gửi qua Zalo rồi làm theo hướng dẫn.</li><li>Khi được báo đã mở, tải lại trang này là thấy.</li></ol><pre class="vip-tin" id="vip-tin">${esc(tin)}</pre><button class="nut" id="vip-chep">Chép tin nhắn</button> <span id="vip-bao" role="status"></span>` : TK.xong || !FIREBASE.apiKey ? '<p>VIP gắn với tài khoản, nên em đăng nhập trước đã. Chỉ hỏi về học thêm thì nhắn Zalo luôn được.</p><a class="nut" href="#/tai-khoan">Đăng nhập</a> <a class="nut" href="#/dang-ky">Đăng ký</a>' : '<p>Đang xem tài khoản…</p>'}</section>`);
    if ($('#vip-chep')) $('#vip-chep').onclick = async () => { try { await navigator.clipboard.writeText(tin); $('#vip-bao').textContent = 'Đã chép. Mở Zalo rồi dán vào.'; } catch { getSelection().selectAllChildren($('#vip-tin')); $('#vip-bao').textContent = 'Chưa chép được, em giữ vào ô tin nhắn để chép.'; } };
  };
  const the = () => co ? `<a class="vip-the" href="#/vip"><b>Muốn học thêm hoặc mua VIP?</b><span>Nhắn Zalo để hỏi, học online hay offline đều được</span></a>` : '';
  // Khung mở VIP trong trang một tài khoản (chỉ quản trị thấy)
  const oQT = x => `<section class="phan hopt"><h2>VIP</h2><p>${x.vip ? (con(x.vip) ? 'Đang là VIP, ' : 'VIP ') + han(x.vip) + '.' : 'Chưa có VIP.'} Mã tài khoản: <b>${ma(x.uid)}</b></p><div class="hang"><select id="qt-vh" aria-label="Thời hạn VIP">${HAN.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select><button class="nut chinh" id="qt-vm">${con(x.vip) ? 'Gia hạn' : 'Mở VIP'}</button>${x.vip ? '<button class="nut" id="qt-vb">Bỏ VIP</button>' : ''}</div><p class="ghi" id="qt-vbao" role="status">${con(x.vip) && x.vip.den ? 'Gia hạn thì cộng tiếp vào hạn đang có.' : ''}</p></section>`;
  const ganQT = (x, ve) => {
    const lam = (n, f) => async () => { n.disabled = true; try { await f(); await ve(); $('#qt-vbao').textContent = 'Đã lưu.'; } catch (e) { console.warn(e); n.disabled = false; $('#qt-vbao').textContent = 'Chưa lưu được, thử lại nhé.'; } }, m = $('#qt-vm'), b = $('#qt-vb');
    if (m) m.onclick = lam(m, async () => { const o = { ten: String(x.ten || '').slice(0, 40), den: tinhHan(x.vip, $('#qt-vh').value), t: Date.now() }; await TK.may.datVip(x.uid, o); x.vip = o; });
    if (b) b.onclick = () => { if (!b.dataset.ok) { b.dataset.ok = 1; return b.textContent = 'Bỏ VIP: bấm lần nữa'; } lam(b, async () => { await TK.may.datVip(x.uid, null); x.vip = null; })(); };
  };
  if (co) $('.chan')?.insertAdjacentHTML('afterbegin', '<a class="nut gy-chan vip-chan" href="#/vip">VIP và học thêm</a> ');
  return { trang, the, link, oQT, ganQT, con, han, ma, co, tinhHan };
})();
