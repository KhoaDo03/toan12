// Phòng thi đấu: các máy trao đổi qua trạm MQTT công cộng, nội dung mã hóa bằng khóa lấy từ mã phòng.
const PHONG = (() => {
  const TRAM = { A: 'wss://broker.emqx.io:8084/mqtt', B: 'wss://broker.hivemq.com:8884/mqtt' }, CHU = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', HAN = 3 * 3600;
  const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), H = () => TOAN12;
  const rnd = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => CHU[x % CHU.length]).join(''), mm = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const so = (x, a, b) => typeof x === 'number' && isFinite(x) ? Math.min(b, Math.max(a, x)) : 0, tenGon = s => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, 18);
  const KP = LOPT === 12 ? 'phong-' : `phong${LOPT}-`; let P = null, dongHo;                                             // phòng đang mở
  const kho = { doc: k => { try { return JSON.parse(sessionStorage.getItem(k)); } catch { return null; } }, ghi: (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch { } } };
  const tenCu = () => { try { return localStorage.getItem('toan12-ten') || ''; } catch { return ''; } }, nhoTen = t => { try { localStorage.setItem('toan12-ten', t); } catch { } };
  const taiMqtt = () => window.mqtt ? Promise.resolve() : new Promise((ok, loi) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js'; s.onload = ok; s.onerror = () => loi(new Error('mang')); document.head.append(s); });
  const noi = url => new Promise((ok, loi) => { const c = mqtt.connect(url, { protocolVersion: 5, clientId: 't12' + rnd(10), connectTimeout: 7000, reconnectPeriod: 2500, keepalive: 30, clean: true }); const t = setTimeout(() => { c.end(true); loi(new Error('mang')); }, 8000); c.once('connect', () => { clearTimeout(t); ok(c); }); c.on('error', () => { }); });
  const khoa = async ma => { const b = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('toan12-phong:' + ma))), a = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('toan12-kenh:' + ma))); return { key: await crypto.subtle.importKey('raw', b, 'AES-GCM', false, ['encrypt', 'decrypt']), kenh: 'toan12/' + [...a.slice(0, 12)].map(x => x.toString(16).padStart(2, '0')).join('') }; };
  const gui = async (duoi, o) => { const p = P; if (!p?.c) return; const iv = crypto.getRandomValues(new Uint8Array(12)), m = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, p.key, new TextEncoder().encode(JSON.stringify(o)))), g = new Uint8Array(12 + m.length); g.set(iv); g.set(m, 12); p.c.publish(`${p.kenh}/${duoi}`, g, { qos: 1, retain: true, properties: { messageExpiryInterval: HAN } }); };
  const nay = () => Date.now() + P.lech, guiPhong = () => P?.chu && P.ph && gui('phong', { ...P.ph, k: maK(P.ph.k), now: Date.now() }), guiToi = () => { if (P?.toi) { P.toi.t = Date.now(); gui('ng/' + P.pid, P.toi); luu(); } };
  const luu = () => kho.ghi(KP + P.ma, { pid: P.pid, ten: P.ten, chu: P.chu, ph: P.chu ? P.ph : null, toi: P.toi, tl: P.tl, cau: P.cau });
  const het = () => P.ph.tu + DE[P.ph.k][3] * 60000, tong = () => DE[P.ph.k][2].reduce((a, b) => a + b);
  const nguoi = () => [...P.ng.values()].filter(x => x.van === P.ph?.van || !P.ph?.tu).sort((a, b) => (b.nop - a.nop) || (a.nop ? b.d - a.d || a.tg - b.tg : b.n - a.n) || a.ten.localeCompare(b.ten, 'vi')).slice(0, 60);
  const mat = x => x.pid !== P.pid && Date.now() - x.den > 26000;
  const ketThuc = () => P.ph?.tu && (nay() >= het() + 3000 || nguoi().every(x => x.nop || mat(x)));

  const nhan = async (kenh, goi, giu) => {
    const p = P; if (!p) return; let o; try { const g = new Uint8Array(goi); o = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: g.slice(0, 12) }, p.key, g.slice(12)))); } catch { return; } if (P !== p) return;
    const d = kenh.slice(p.kenh.length + 1);
    if (d === 'phong') {
      const lk = lopK(o.k); if (!p.chu && lk !== LOPT && LOPS.includes(lk)) { if (p.dang !== 'khac') { p.dang = 'khac'; khung(`<h1>Phòng này thi Toán ${lk}</h1><p>Em đang ở phần Toán ${LOPT}. Bấm nút dưới để sang đúng phần rồi vào phòng.</p><a class="nut chinh" href="${urlLop(lk, '#/phong/' + p.ma)}">Sang Toán ${lk}</a>`); } return; } o.k = moK(o.k); if (p.chu || !DE[o.k] || !(o.s > 0) || !(o.van > 0)) return; if (!giu) p.lech = so(o.now, 0, 9e15) - Date.now();
      const cu = p.ph; p.ph = { van: o.van, k: o.k, s: Math.floor(o.s) % 1e7, tu: o.tu > 0 ? o.tu : 0, ten: tenGon(o.ten) }; p.gap = Date.now(); if (!cu || cu.van !== p.ph.van) vanMoi(); if (!cu || cu.van !== p.ph.van || cu.tu !== p.ph.tu || cu.k !== p.ph.k) ve(); return;
    }
    const m = /^ng\/([A-Z0-9]{8})$/.exec(d); if (!m || (m[1] === p.pid)) return;
    if (o.roi) p.ng.delete(m[1]); else if (p.ng.has(m[1]) || p.ng.size < 60) p.ng.set(m[1], { pid: m[1], ten: tenGon(o.ten) || 'Bạn ẩn danh', van: so(o.van, 0, 1e6), n: so(o.n, 0, 99), nop: !!o.nop, d: so(o.d, 0, 10), dg: so(o.dg, 0, 99), tg: so(o.tg, 0, 1e5), den: giu ? Math.min(Date.now(), so(o.t, 0, 9e15)) : Date.now() }); veDS();
  };
  const vanMoi = () => { if (!P.toi || P.toi.van !== P.ph.van) { P.toi = { ten: P.ten, van: P.ph.van, n: 0, nop: false, d: 0, dg: 0, tg: 0 }; P.tl = null; P.cau = null; P.bai = null; P.luc = 0; P.dang = ''; P.xem = false; } P.toi.ten = P.ten; P.ng.set(P.pid, { ...P.toi, pid: P.pid, den: Date.now() }); guiToi(); };
  const capToi = o => { Object.assign(P.toi, o); P.ng.set(P.pid, { ...P.toi, pid: P.pid, den: Date.now() }); };

  const vao = async (ma, ten, chu, ph) => {
    const cu = kho.doc(KP + ma); roi(); const p = P = { ma, ten, chu: chu || !!cu?.chu, pid: cu?.pid || rnd(8), ng: new Map(), lech: 0, ph: ph || cu?.ph || null, toi: cu?.toi || null, tl: cu?.tl || null, cau: cu?.cau || null, dang: '' };
    Object.assign(p, await khoa(ma)); await taiMqtt(); const c = await noi(TRAM[ma[0]]); if (P !== p) return c.end(true); p.c = c;
    c.on('message', (k, g, pk) => nhan(k, g, pk.retain)); c.on('connect', () => { c.subscribe(p.kenh + '/#', { qos: 1 }); if (P === p && p.ph) { guiPhong(); guiToi(); } }); await c.subscribeAsync(p.kenh + '/#', { qos: 1 });
    if (p.ph) { vanMoi(); guiPhong(); } dongHo = setInterval(nhip, 500); ve();
  };
  let dem5 = 0;
  const nhip = () => { if (!P?.ph) { if (P && !P.chu && Date.now() - (P.bd ??= Date.now()) > 9000 && P.dang !== 'khong' && P.dang !== 'khac') { P.dang = 'khong'; khung('<h1>Không thấy phòng này</h1><p>Mã sai, hoặc chủ phòng đã đóng trang. Hỏi lại mã rồi thử lần nữa nhé.</p><a class="nut chinh" href="#/phong">Nhập mã khác</a>'); } return; } dem5++; if (dem5 % 10 === 0) guiPhong(); if (dem5 % 20 === 0) guiToi(); if (P.dang === 'dem' || P.dang === 'ban') ve(); };
  const roi = () => { clearInterval(dongHo); if (P?.luc && P.gui !== P.luc) TK.dongBo(); if (P?.c) { if (P.toi && !P.toi.nop) gui('ng/' + P.pid, { roi: 1 }); const c = P.c; P = null; setTimeout(() => c.end(), 300); } P = null; };

  const khung = h => { $('#app').innerHTML = `<div class="khoi"><div class="hep">${h}</div></div>`; };
  const link = () => location.href.split('#')[0] + '#/phong/' + P.ma;
  const veDS = () => {
    if (!P?.ph) return; const L = nguoi(), n = tong();
    if ($('#dua')) $('#dua').innerHTML = L.map(x => `<span class="${x.pid === P.pid ? 'toi' : ''}">${esc(x.ten)} <b>${x.nop ? 'đã nộp' : `${x.n}/${n}`}</b><i style="--w:${x.nop ? 100 : x.n / n * 100}%"></i></span>`).join('');
    if ($('#ds-cho')) { $('#ds-cho').innerHTML = L.map(x => `<li class="${mat(x) ? 'mat' : ''}">${esc(x.ten)}${x.pid === P.pid ? ' (em)' : ''}${mat(x) ? ' · mất kết nối' : ''}</li>`).join(''); $('#so-ng').textContent = L.length; }
    if ($('#bang')) veBang();
  };
  const veBang = () => { const L = nguoi(), n = tong(), x = ketThuc(); $('#bang').innerHTML = L.map((q, i) => `<li class="${q.pid === P.pid ? 'toi' : ''} h${q.nop ? i + 1 : 0}"><span class="hang-so">${q.nop ? i + 1 : '…'}</span><span class="ten-ng">${esc(q.ten)}</span><span class="d-ng">${q.nop ? `<b>${String(Math.round(q.d * 100) / 100).replace('.', ',')}</b><small>${q.dg}/${n} câu · ${mm(q.tg)}</small>` : `<small>${mat(q) ? 'mất kết nối' : `đang làm ${q.n}/${n}`}</small>`}</span></li>`).join('');
    const d = L.filter(q => q.nop), v = d[0], t = $('#tin'); if (t) t.textContent = !x ? `Còn ${L.length - d.length} bạn đang làm. Bảng tự cập nhật.` : !v ? 'Hết giờ.' : d.length > 1 && d[1].d === v.d && d[1].tg === v.tg ? 'Hòa nhau rồi!' : d.length < 2 ? 'Phòng chỉ có một người nộp bài.' : v.pid === P.pid ? 'Em thắng rồi!' : `${v.ten} thắng ván này.`;
    if (x && P.luc) { H().ghiPhong(P.luc, { ma: P.ma, bang: d.slice(0, 30).map(q => [q.ten, q.d, q.tg, q.pid === P.pid ? 1 : 0]) }); if (P.gui !== P.luc) { P.gui = P.luc; setTimeout(() => TK.dongBo(), 1500); } } if ($('#loi-giai')) $('#loi-giai').hidden = !x || !P.bai; if ($('#van')) $('#van').hidden = !x; };
  // Bảng chọn đề: nút hiện đề đang chọn, bấm vào mở bảng chia theo mục (dùng cho phòng thi đấu và giao bài)
  const chuCua = b => CHUONG.findIndex(c => c[1].includes(b)) + 1, NHOM = [['q', 'Đấu nhanh', /^q/], ['m', 'Theo mức', /^m\d(?!b)/], ['k', 'Theo kỳ', /^(gk|ck|tn|tt)/], ['c', 'Theo chương', /^c\d/], ['b', 'Theo bài', /^b/]];
  const theDe = (k, i) => { const b = DE[k][1], n = +k.slice(1), x = /^m\d/.test(k) ? [PHAMVI.find(v => v[0] === k.slice(2))[1], H().moTa(k), +k[1] === 1 ? 5 : +k[1] === 2 ? 1 : +k[1] === 3 ? 4 : 6] : /^q/.test(k) ? [n ? `Chương ${n}` : `Cả lớp ${LOPT}`, n ? CHUONG[n - 1][0] : `Trộn cả ${CHUONG.length} chương`, n || 1] : /^c\d/.test(k) ? [`Chương ${n}`, CHUONG[n - 1][0], n] : /^b/.test(k) ? [`Bài ${n}`, BAI[n].t, chuCua(n)] : /^tt/.test(k) ? [LOPT === 12 ? 'Thi thử tốt nghiệp' : TEN_TT, LOPT === 12 ? 'Đủ lớp 10, 11, 12' : 'Đủ cả năm', 6] : /^tn/.test(k) ? ['Tốt nghiệp, phần lớp 12', 'Không có câu lớp 10, 11', 5] : [H().tenDe(k), `Bài ${b[0]} đến bài ${b[b.length - 1]}`, i % 6 + 1]; return { t: x[0], p: x[1], m: x[2] }; };
  const nutDe = k => { const x = /^x/.test(k) || k === 'tuy' ? { t: 'Tự chọn', p: 'Đặt bài, số câu, thời gian ở bên dưới', m: 4 } : theDe(k, Object.keys(DE).indexOf(k)), g = NHOM.find(n => n[2].test(k)); return `<span class="cd-chu"><b>${g && /^[qb]/.test(k) ? `${/^q/.test(k) ? 'Đấu nhanh: ' : ''}${esc(x.t)}` : /^m\d/.test(k) ? esc(`Mức ${k[1]}, ${MUCDIEM[k[1]].t.toLowerCase()}: ${x.t}`) : esc(x.t)}</b><small>${esc(x.p)}${g && g[0] !== 'm' ? ` · ${H().moTa(k)}` : ''}</small></span><i>Đổi đề</i>`; };
  const chonDe = k => `<button type="button" id="chon-de" class="cd-nut" aria-haspopup="dialog" data-k="${esc(k)}">${nutDe(k)}</button><div id="tuy"></div>`;
  let bang;
  const moBang = (k, xong) => {
    if (!bang) { bang = document.createElement('dialog'); bang.className = 'gy cd'; bang.setAttribute('aria-labelledby', 'cd-t'); document.body.append(bang); addEventListener('hashchange', () => bang.open && bang.close()); }
    let m = (NHOM.find(n => n[2].test(k)) || NHOM[0])[0]; const K = Object.keys(DE);
    bang.innerHTML = `<div class="gy-dau"><h2 id="cd-t">Chọn đề</h2><button type="button" class="gy-x" aria-label="Đóng">×</button></div><div class="cd-muc" role="group" aria-label="Loại đề">${NHOM.map(([a, t]) => `<button type="button" data-m="${a}">${t}</button>`).join('')}</div><div class="cd-ds"></div><button type="button" class="cd-tuy" data-k="tuy"${/^x/.test(k) || k === 'tuy' ? ' aria-current="true"' : ''}><b>Tự chọn</b><small>Tự đặt bài, số câu và thời gian</small></button>`;
    const ve = () => { const g = NHOM.find(n => n[0] === m), ks = K.filter(x => g[2].test(x)), chung = new Set(ks.map(x => H().moTa(x))).size === 1; let ch = 0; bang.querySelectorAll('[data-m]').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m));
      $('.cd-ds').innerHTML = `${chung ? `<p class="cd-ghi">Mỗi đề ${H().moTa(ks[0])}</p>` : ''}<div class="cd-luoi">${ks.map((x, i) => { const d = theDe(x, i); let dau = ''; if (m === 'm' && +x[1] !== ch) { ch = +x[1]; dau = `<h3 class="k${d.m}">Mức ${ch}. ${MUCDIEM[ch].t}, ${MUCDIEM[ch].nham.toLowerCase()}</h3>`; } if (m === 'b' && d.m !== ch) { ch = d.m; dau = `<h3 class="k${ch}">Chương ${ch}. ${esc(CHUONG[ch - 1][0])}</h3>`; } return `${dau}<button type="button" class="k${d.m}" data-k="${x}"${x === k ? ' aria-current="true"' : ''}><b>${esc(d.t)}</b><small>${esc(d.p)}</small></button>`; }).join('')}</div>`; $('.cd-ds').scrollTop = 0; bang.querySelector('.cd-ds [aria-current]')?.scrollIntoView({ block: 'nearest' }); };
    bang.onclick = e => { if (e.target === bang || e.target.closest('.gy-x')) return bang.close(); const a = e.target.closest('[data-m]'), b = e.target.closest('[data-k]'); if (a) { m = a.dataset.m; ve(); } else if (b) { bang.close(); xong(b.dataset.k); } };
    bang.showModal(); ve(); (bang.querySelector('[aria-current]') || bang.querySelector('[data-m]')).focus();
  };
  const ganChon = (k, bao) => { const n = $('#chon-de'), f = v => { n.dataset.k = v; n.innerHTML = nutDe(v); if (v === 'tuy') H().tuyChon($('#tuy'), bao, k); else { $('#tuy').innerHTML = ''; bao(v); } }; n.onclick = () => moBang(n.dataset.k, f); if (/^x/.test(k)) f('tuy'); };
  const ve = () => {
    if (!P) return; if (!P.ph) return khung('<h1>Đang vào phòng…</h1><p>Chờ một chút nhé.</p>'); if (P.xem) return; const t = nay();
    if (!P.ph.tu) {
      P.dang = 'cho'; khung(`<h1>Phòng ${P.ma}</h1><div class="ma-phong"><b>${P.ma}</b><button class="nut" id="chep">Chép link mời</button></div><p>Gửi mã hoặc link cho bạn bè. Vào bằng máy nào cũng được.</p><section class="phan hopt"><h2>Trong phòng: <span id="so-ng">1</span></h2><ul class="ds-cho" id="ds-cho"></ul></section>${P.chu ? `<div class="cd-o"><b>Chọn đề</b>${chonDe(P.ph.k)}</div><button class="nut chinh" id="bat-dau">Bắt đầu cho cả phòng</button><p style="margin-top:12px">Em là chủ phòng, giữ trang này mở đến khi mọi người vào đủ.</p>` : `<p><b>${esc(H().tenDe(P.ph.k))}</b>, ${H().moTa(P.ph.k)}. Chờ ${esc(P.ph.ten)} bấm bắt đầu.</p>`}`);
      $('#chep').onclick = async e => { try { await navigator.clipboard.writeText(link()); e.target.textContent = 'Đã chép'; } catch { prompt('Chép link này gửi cho bạn bè', link()); } };
      if (P.chu) { ganChon(P.ph.k, k => { $('#bat-dau').disabled = !k; if (k && k !== P.ph.k) { P.ph.k = k; guiPhong(); } }); $('#bat-dau').onclick = () => { P.ph.tu = Date.now() + 5000; luu(); guiPhong(); ve(); }; } return veDS();
    }
    if (t < P.ph.tu) { const c = Math.ceil((P.ph.tu - t) / 1000); if (P.dang !== 'dem') { P.dang = 'dem'; khung(`<div class="dem-nguoc"><p>${esc(H().tenDe(P.ph.k))}</p><b id="dn"></b><p>Chuẩn bị giấy nháp!</p></div>`); } $('#dn').textContent = Math.min(c, 5); return; }
    if (!P.toi.nop && t < het()) {
      if (P.dang === 'thi') return; P.dang = 'thi'; let hen = 0; const van = P.ph.van;
      H().lamThi(P.ph.k, P.ph.s, { het: het() - P.lech, tl: P.tl, cau: P.cau, doi: (tl, n, cau) => { if (!P || P.ph.van !== van) return; P.tl = tl; P.cau = cau; luu(); capToi({ n }); veDS(); clearTimeout(hen); hen = setTimeout(guiToi, 700); }, nop: (ds, r, dg, n, luc) => { if (!P || P.ph.van !== van) return; clearTimeout(hen); P.bai = [P.ph.k, P.ph.s, ds, r]; P.luc = luc; H().ghiPhong(luc, { ma: P.ma, bang: [] }); capToi({ nop: true, n, d: r.diem, dg, tg: Math.round(Math.max(0, Math.min(nay(), het()) - P.ph.tu) / 1000) }); guiToi(); ve(); } });
      $('.gio').insertAdjacentHTML('beforeend', '<div id="dua" class="dua" aria-label="Tiến độ cả phòng"></div>'); return veDS();
    }
    if (P.dang !== 'ban') {
      P.dang = 'ban'; khung(`<h1>Bảng xếp hạng</h1><p id="tin" class="tin" role="status"></p><ol class="bang-xh" id="bang"></ol><p>Bằng điểm thì ai nộp sớm hơn xếp trên.</p><div class="hang"><button class="nut chinh" id="van" hidden ${P.chu ? '' : 'style="display:none"'}>Đấu ván nữa</button><button class="nut" id="loi-giai" hidden>Xem câu sai của em</button><a class="nut" href="#/lich-su">Các trận đã chơi</a><a class="nut" href="#/phong">Rời phòng</a></div>${P.chu ? '' : '<p style="margin-top:12px">Chủ phòng bấm “Đấu ván nữa” thì trang này tự chuyển sang ván mới.</p>'}`); scrollTo(0, 0);
      $('#loi-giai').onclick = () => { P.xem = true; H().ketQua(...P.bai); $('#app .hep').insertAdjacentHTML('afterbegin', '<p class="khong-in"><button class="nut" id="ve-bang">Về bảng xếp hạng</button></p>'); $('#ve-bang').onclick = () => { P.xem = false; P.dang = ''; ve(); }; };
      $('#van').onclick = () => { if (!P.chu) return; P.ph = { ...P.ph, van: P.ph.van + 1, s: H().seedMoi(), tu: 0 }; vanMoi(); guiPhong(); ve(); };
    } veBang();
  };
  const loiMang = () => { roi(); khung('<h1>Chưa vào được phòng</h1><p>Không nối được tới trạm chuyển tin. Kiểm tra mạng, hoặc đổi từ wifi sang 4G rồi thử lại.</p><a class="nut chinh" href="#/phong">Thử lại</a>'); };
  const trang = async ma => {
    document.title = 'Thi đấu'; ma = String(ma || '').toUpperCase(); const hop = /^[AB][A-Z2-9]{5}$/.test(ma), cu = hop && kho.doc(KP + ma);
    if (P && P.ma === ma && P.c) { P.dang = ''; return ve(); } roi();
    if (cu?.ten) { khung('<h1>Đang vào lại phòng…</h1>'); return vao(ma, cu.ten).catch(loiMang); }
    khung(`<div class="dau-muc k3"><div><h1>${hop ? 'Vào phòng ' + ma : 'Phòng thi đấu'}</h1><p>Cả nhóm làm cùng một đề, thấy nhau làm đến câu mấy, nộp xong hiện bảng xếp hạng.</p></div>${DOI}</div><p><label for="ten-em">Tên hiển thị</label><br><input id="ten-em" maxlength="18" autocomplete="nickname" placeholder="biệt danh cũng được" value="${esc(tenCu())}"></p><div class="hai-cot">${hop ? '' : `<section class="phan hopt k4"><h2>Tạo phòng mới</h2><div class="cd-o"><b>Chọn đề</b>${chonDe('q0')}</div><button class="nut chinh" id="tao">Tạo phòng</button></section>`}<form class="phan hopt k5" id="f-vao"><h2>${hop ? 'Sẵn sàng chưa?' : 'Vào phòng có sẵn'}</h2>${hop ? '' : '<p><label for="ma-phong">Mã phòng</label><br><input id="ma-phong" maxlength="6" autocapitalize="characters" autocomplete="off" placeholder="6 ký tự"></p>'}<button class="nut chinh">Vào phòng</button></form></div><p id="bao" class="kq s" role="alert"></p><p style="font-size:15px">Tên, tiến độ và điểm được gửi qua trạm chuyển tin công cộng, đã mã hóa bằng mã phòng và tự xóa sau 3 giờ. Dùng biệt danh, đừng ghi thông tin riêng. Điểm do máy từng bạn tự chấm nên chỉ để thi vui.</p>`);
    const bao = t => { $('#bao').textContent = t; }, layTen = () => { const t = tenGon($('#ten-em').value); if (!t) { bao('Nhập tên hiển thị đã nhé.'); $('#ten-em').focus(); } else nhoTen(t); return t; };
    let kDe = 'q0'; if (!hop) ganChon(kDe, k => { kDe = k; $('#tao').disabled = !k; });
    if (!hop) $('#tao').onclick = async e => {
      const ten = layTen(); if (!ten) return; e.target.disabled = true; e.target.textContent = 'Đang tạo…'; const k = kDe, ph = { van: 1, k, s: H().seedMoi(), tu: 0, ten };
      for (const t of ['A', 'B']) { const m = t + rnd(5); try { await vao(m, ten, true, ph); history.replaceState(null, '', '#/phong/' + m); return; } catch { } } loiMang();
    };
    $('#f-vao').onsubmit = e => { e.preventDefault(); const ten = layTen(); if (!ten) return; const m = hop ? ma : $('#ma-phong').value.trim().toUpperCase(); if (!/^[AB][A-Z2-9]{5}$/.test(m)) return bao('Mã phòng gồm 6 ký tự, bắt đầu bằng A hoặc B.'); history.replaceState(null, '', '#/phong/' + m); khung('<h1>Đang vào phòng…</h1>'); vao(m, ten).catch(loiMang); };
  };
  return { trang, roi, chonDe, ganChon, get P() { return P; } };
})();
