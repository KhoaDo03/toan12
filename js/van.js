// Môn Văn 9: nghị luận xã hội ôn thi vào 10. Dữ liệu ở js/van/. Kết quả bài tập và bài viết nháp lưu trong L.van (trên máy).
const VAN = (() => {
  const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), H = () => TOAN12, tx = s => H().tx(s), dong = s => tx(s).replace(/^<div class="d">([\s\S]*)<\/div>$/, '$1');
  const kho = () => { const l = H().L; l.van ||= {}; l.van.bt ||= {}; l.van.viet ||= {}; l.van.soat ||= {}; return l.van; }, luu = () => H().luu(), KIEU = { bai: 'Bài văn', doan: 'Đoạn văn' }, NAM = x => KIEU[x.k];
  const demChu = s => (String(s).trim().match(/\S+/g) || []).filter(x => /[\p{L}\d]/u.test(x)).length, MUC = { bai: 500, doan: 200 };
  const bia = (nho, to, tren) => `<div class="bia k6"><p class="duong-dan">${tren || ''}</p><h1><span>${nho}</span>${to}</h1></div>`;
  // Xáo đáp án theo câu, mở lại vẫn cùng thứ tự
  const xao = q => { const r = RNG([...q.q].reduce((s, c) => (s * 31 + c.charCodeAt(0)) >>> 0, 7)); return r.tron([0, 1, 2, 3]); };
  const hoc = (vip = 'Muốn học kĩ hơn hoặc cần người chỉ bài viết?') => VIP.co ? `<a class="vip-the" href="#/vip"><b>${vip}</b><span>Nhắn Zalo để hỏi, học online hay offline đều được</span></a>` : '';

  const mmss = t => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`, TIM = new Map(VAN_VIDEO.map(x => [x[0], x])), chuDe = k => VAN_CHUDE.find(x => x[0] === k)[1];
  const khong = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const theV = ([k, t, d, , ngang], hang = 'h3') => `<a class="vv-the${ngang ? ' ngang' : ''}" href="#/van/video/${k}"><span><img src="video/van/${k}.jpg" alt="" loading="lazy" decoding="async"><i>${mmss(d)}</i></span><b>${esc(t)}</b></a>`;
  // Video hợp với từng bài và từng đề: tìm theo tên
  const VBAI = [/phân tích đề|nhận diện dạng|cấu trúc bài văn|tổng quan thân bài/i, /công thức mở bài|sửa mở bài|5 cách mở bài|viết mở bài$/i, /thực trạng chung|giải thích và biểu hiện, ví dụ nghiện|máy ảnh|bệnh nói chung/i, /nguyên nhân và hậu quả, ví dụ nghiện|bốn lần vì sao: đi học|domino|cái cây/i, /burger|sửa giải pháp|đúng hay sai: đoạn giải pháp|câu giải pháp$/i, /cán cân|sửa phản biện|công thức kết bài|robot liên hệ/i, /xây đoạn văn|xếp lại đoạn văn: lòng|dạng 2|câu chốt đoạn/i, /dẫn chứng ở đâu ra|bắn trúng|không nhớ dẫn chứng|nguồn dẫn chứng/i];
  const VDE = [/nghiện điện thoại/i, /bạo lực học đường|bắt nạt|vô cảm|ghế trống/i, /bữa cơm gia đình|tâm sự với cha mẹ/i, /\bAI\b/, /rác|cốc nhựa|boyan/i, /ngại nói trước|ngại hỏi/i, /hàng hiệu|tiêu tiền|phông bạt|tiết kiệm/i, /tin giả|trào lưu lệch/i, /khoan dung|đồng cảm/i, /tự trọng|tự tin/i, /tự trọng/i, /văn hóa đọc|cuốn sách/i, /kỳ vọng|đồng trang lứa|điểm số/i, /lười vận động/i, /an toàn giao thông/i, /trì hoãn/i, /biết ơn/i, /nguyễn ngọc ký|có công mài/i, /viên sỏi|nghị lực|ngọn nến/i, /giờ trái đất|sài gòn xanh/i, /lòng tốt|tình nguyện|đồng cảm/i, /đồng hồ chạy nhanh|trì hoãn/i];
  const goiY = (rx, n = 4) => { const L = VAN_VIDEO.filter(x => rx?.test(x[1])).slice(0, n); return L.length ? `<section class="vv-goi"><h2>Video liên quan</h2><div class="vv-luoi nho">${L.map(x => theV(x)).join('')}</div></section>` : ''; };

  const trangDau = () => {
    document.title = 'Văn 9: nghị luận xã hội'; const v = kho();
    const the = (x, i) => { const n = x.bt.filter((_, j) => v.bt[`${i + 1}-${j}`] === 1).length; return `<a class="the-bai" href="#/van/bai/${i + 1}"><span class="so-bai">${i + 1}</span><b>${x.t}</b><span class="tt"><i style="--w:${n / x.bt.length * 100}%"></i><small>đúng ${n}/${x.bt.length} câu</small></span></a>`; };
    const moi = ['mb01', 'tb01', 'kb01', 'd106', 'la01', 'b301'].map(k => TIM.get(k)).filter(Boolean);
    $('#app').innerHTML = `<div class="khoi"><div class="dau-muc k6"><div><h1>Nghị luận xã hội, ôn thi vào 10</h1><p>Học cách làm, xem bài mẫu, rồi tự viết ngay trên web, có đếm chữ và bảng tự soát.</p></div></div>
    <div class="nhanh hai van-nhanh"><a class="k6" href="#/van/de">${IC('but')}<b>${VAN_DE.length} đề có bài mẫu</b><span>Bài văn, đoạn văn 200 chữ</span></a><a class="k4" href="#/van/video">${IC('phat')}<b>${VAN_VIDEO.length} video ngắn</b><span>Mỗi video chừng một phút</span></a></div>
    <section class="k6"><h2>Học cách làm</h2><p>Mỗi bài đọc khoảng 5 phút, rồi làm 3 câu để nhớ.</p><div class="ch-bai van-bai">${VAN_BAI.map(the).join('')}</div></section>
    <section><h2>Xem thử vài video</h2><div class="vv-luoi">${moi.map(x => theV(x)).join('')}</div><p style="margin-top:18px"><a class="nut" href="#/van/video">Xem tất cả video</a></p></section>${hoc()}</div>`;
  };

  const trangDsDe = () => {
    document.title = 'Văn 9: đề và bài mẫu'; const v = kho();
    const de = k => VAN_DE.map((x, i) => [x, i + 1]).filter(([x]) => x.k === k).map(([x, i], j) => `<li><a href="#/van/de/${i}"><span class="n">${j + 1}</span><span>${x.t}</span><small>${v.viet[i]?.trim() ? '<span class="nhan k4">đang viết</span>' : ''}</small></a></li>`).join('');
    $('#app').innerHTML = `<div class="khoi"><div class="dau-muc k6"><div><h1>Đề và bài mẫu</h1><p>Đề nào cũng có dàn ý, chỗ dễ sai và một bài mẫu viết trọn vẹn. Tự viết trước rồi mới mở bài mẫu thì nhớ lâu hơn.</p></div></div><section class="phan hopt van-de"><h2>Bài văn khoảng 500 chữ</h2><ul class="ds">${de('bai')}</ul></section><section class="phan hopt van-de"><h2>Đoạn văn khoảng 200 chữ</h2><ul class="ds">${de('doan')}</ul></section>${hoc()}</div>`;
  };

  // ---- Video
  let locV = '', timV = '', slV = 24;
  const trangDsV = () => {
    document.title = 'Văn 9: video ngắn'; $('#app').innerHTML = `<div class="khoi"><h1>Video ngắn môn Văn</h1><p>Video chia thân bài thành nhiều đoạn hơn khung sáu bước ở phần Cách làm, nhưng ý vẫn là một. Em quen cách nào thì dùng cách đó.</p><div class="o-tim">${IC('tim')}<input id="vv-tim" type="search" aria-label="Tìm video" placeholder="Tìm video: điện thoại, dẫn chứng, kết bài" value="${esc(timV)}"></div><div class="vv-loc" role="group" aria-label="Chủ đề">${[['', 'Tất cả'], ...VAN_CHUDE].map(([k, t]) => `<button type="button" data-k="${k}" aria-pressed="${k === locV}">${t}</button>`).join('')}</div><p id="vv-dem" role="status"></p><div class="vv-luoi" id="vv-ds"></div><p id="vv-them" hidden><button class="nut chinh">Xem thêm video</button></p>${hoc()}</div>`;
    const ve = () => { const q = khong(timV.trim()), L = VAN_VIDEO.filter(x => (!locV || x[3] === locV) && (!q || khong(x[1]).includes(q))); $('#vv-dem').textContent = L.length ? `${L.length} video` : 'Không thấy video nào. Thử gõ từ ngắn hơn.'; $('#vv-ds').innerHTML = L.slice(0, slV).map(x => theV(x)).join(''); $('#vv-them').hidden = L.length <= slV; };
    $('#vv-tim').oninput = e => { timV = e.target.value; slV = 24; ve(); }; $('.vv-loc').onclick = e => { const n = e.target.closest('button'); if (!n) return; locV = n.dataset.k; slV = 24; document.querySelectorAll('.vv-loc button').forEach(x => x.setAttribute('aria-pressed', x === n)); ve(); }; $('#vv-them').onclick = () => { slV += 24; ve(); }; ve();
  };
  const trangV = k => {
    const x = TIM.get(k); if (!x) return trangDsV(); document.title = x[1]; const L = VAN_VIDEO.filter(y => y[3] === x[3]), i = L.indexOf(x), sau = L[i + 1], truoc = L[i - 1];
    $('#app').innerHTML = `<div class="khoi"><p class="duong-dan"><a href="#/van/video">Video môn Văn</a> / ${chuDe(x[3])}</p><div class="vv-xem${x[4] ? ' ngang' : ''}"><div class="vv-khung"><video controls playsinline preload="metadata" poster="video/van/${k}.jpg" src="video/van/${k}.mp4"></video></div><div><h1>${esc(x[1])}</h1><p>${mmss(x[2])}, video ${i + 1}/${L.length} của chủ đề ${chuDe(x[3])}.</p><p class="hang vv-nut">${truoc ? `<a class="nut" href="#/van/video/${truoc[0]}">Video trước</a>` : ''}${sau ? `<a class="nut chinh" href="#/van/video/${sau[0]}">Video tiếp</a>` : '<a class="nut chinh" href="#/van/video">Chọn chủ đề khác</a>'}</p><p id="vv-loi" class="kq s" role="alert"></p><h2>Cùng chủ đề</h2><div class="vv-luoi nho">${[...L.slice(i + 1), ...L.slice(0, i)].slice(0, 6).map(y => theV(y)).join('')}</div></div></div>${hoc()}</div>`;
    $('.vv-khung video').onerror = () => { $('#vv-loi').textContent = 'Video chưa tải được. Kiểm tra mạng rồi tải lại trang nhé.'; };
  };

  const trangEm = () => {
    document.title = 'Văn 9: kết quả của em'; const v = kho(), d = VAN_BAI.flatMap((x, i) => x.bt.map((_, j) => v.bt[`${i + 1}-${j}`])), lam = d.filter(x => x != null).length, dung = d.filter(x => x === 1).length, viet = Object.keys(v.viet).filter(i => v.viet[i]?.trim() && VAN_DE[i - 1]);
    const lai = VAN_BAI.map((x, i) => [x.t, i + 1, x.bt.filter((_, j) => v.bt[`${i + 1}-${j}`] === 0).length]).filter(x => x[2]);
    $('#app').innerHTML = `<div class="khoi"><div class="hep"><h1>Môn Văn của em</h1><div class="so-lieu"><div class="k6"><b>${dung}/${d.length}</b>câu đúng</div><div class="k4"><b>${viet.length}</b>bài đang viết</div></div>${lai.length ? `<section class="phan hopt"><h2>Nên xem lại</h2><ul class="ds">${lai.map(([t, b, n]) => `<li><a href="#/van/bai/${b}"><span class="n">${b}</span><span>${t}</span><small>sai ${n} câu</small></a></li>`).join('')}</ul></section>` : ''}${viet.length ? `<section class="phan hopt"><h2>Bài đang viết</h2><ul class="ds">${viet.map(i => `<li><a href="#/van/de/${i}"><span class="n">${IC('but')}</span><span>${VAN_DE[i - 1].t}</span><small>${demChu(v.viet[i])} chữ</small></a></li>`).join('')}</ul></section>` : ''}${!lam && !viet.length ? '<p class="trong">Chưa có gì ở đây. Học một bài hoặc viết thử một đề, kết quả sẽ hiện ra.</p><a class="nut chinh" href="#/van/bai/1">Học bài 1</a>' : ''}<p class="ghi">Phần này chỉ lưu trên máy đang dùng, chưa theo sang máy khác.</p></div></div>`;
  };

  const trangBai = b => {
    const x = VAN_BAI[b - 1]; if (!x) return trangDau(); document.title = `Văn 9, bài ${b}. ${x.t}`; const v = kho();
    const cau = (q, j) => { const xong = v.bt[`${b}-${j}`], T = xao(q), chon = v.bt[`${b}-${j}c`]; return `<article class="cau" id="vc-${j}"><div class="dd"><b>Câu ${j + 1}</b></div><div>${tx(q.q)}</div><div class="pa">${T.map((o, k) => `<button data-c="${j}" data-o="${o}"${xong != null ? ' disabled' : ''} class="${xong != null ? o === 0 ? 'dung' : o === chon ? 'sai' : '' : ''}"><b>${'ABCD'[k]}</b><span>${dong(q.o[o])}</span></button>`).join('')}</div>${xong != null ? `<div class="giai" role="status"><p class="kq ${xong ? 'd' : 's'}">${xong ? 'Đúng rồi.' : `Chưa đúng. Đáp án ${'ABCD'[T.indexOf(0)]}.`}</p><div>${dong(q.s)}</div></div><p style="margin:12px 0 0"><button class="nut" data-lai="${j}">Làm lại câu này</button></p>` : ''}</article>`; };
    $('#app').innerHTML = `${bia(`Bài ${b}`, x.t, '<a href="#/van">Văn 9. Nghị luận xã hội</a>')}<div class="khoi"><div class="hep"><div class="phan hopt muctieu"><h2>Học xong bài này em sẽ</h2><ul>${x.mt.map(t => `<li>${dong(t)}</li>`).join('')}</ul></div>${x.lt.map(([t, n]) => `<section class="phan hopt"><h2>${t}</h2>${tx(n)}</section>`).join('')}
    <section class="phan hopt"><h2>Xem câu được sửa</h2>${x.vd.map(([a, s, vi]) => `<div class="van-sua"><div class="truoc"><b>Chưa ổn</b><p>${esc(a)}</p></div><div class="sau"><b>Đã sửa</b><p>${esc(s)}</p></div><p class="vi"><b>Vì sao?</b> ${dong(vi)}</p></div>`).join('')}</section><h2>Làm thử 3 câu</h2><div id="van-bt">${x.bt.map(cau).join('')}</div>
    <p class="hang truoc-sau">${b > 1 ? `<a class="nut" href="#/van/bai/${b - 1}">Bài ${b - 1}</a>` : '<a class="nut" href="#/van">Về mục Văn</a>'}${b < VAN_BAI.length ? `<a class="nut chinh" href="#/van/bai/${b + 1}">Sang bài ${b + 1}</a>` : '<a class="nut chinh" href="#/van/de">Sang phần đề và bài mẫu</a>'}</p>${goiY(VBAI[b - 1])}${hoc()}</div></div>`;
    $('#van-bt').onclick = e => { const n = e.target.closest('button'); if (!n) return; const v = kho(), j = n.dataset.c ?? n.dataset.lai; if ('lai' in n.dataset) { delete v.bt[`${b}-${j}`]; delete v.bt[`${b}-${j}c`]; } else { v.bt[`${b}-${j}`] = +(n.dataset.o === '0'); v.bt[`${b}-${j}c`] = +n.dataset.o; } luu(); $(`#vc-${j}`).outerHTML = cau(x.bt[j], +j); };
  };

  const trangDe = i => {
    const x = VAN_DE[i - 1]; if (!x) return trangDau(); document.title = `Văn 9, đề ${i}. ${x.t}`; const v = kho(), S = VAN_SOAT[x.k], so = v.soat[i] || [], cung = VAN_DE.map((y, j) => y.k === x.k ? j + 1 : 0).filter(Boolean), vt = cung.indexOf(i), tr = cung[vt - 1], sa = cung[vt + 1];
    $('#app').innerHTML = `${bia(`${NAM(x)} số ${cung.indexOf(i) + 1}`, x.t, '<a href="#/van/de">Đề và bài mẫu</a>')}<div class="khoi"><div class="hep"><section class="phan hopt"><h2>Đề bài</h2><p class="van-debai">${esc(x.d)}</p><p><b>Dễ sai:</b> ${dong(x.bay)}</p></section>
    <section class="phan hopt"><h2>Viết thử</h2><p>Bài tự lưu trên máy này, không gửi cho ai. Nên tự viết trước rồi mới mở dàn ý.</p><label class="van-nhan" for="van-o">${x.k === 'doan' ? 'Đoạn văn của em' : 'Bài văn của em'}</label><textarea id="van-o" rows="${x.k === 'doan' ? 10 : 16}" placeholder="Bắt đầu từ câu dễ nhất cũng được."></textarea><p class="hang"><b id="van-dem" role="status"></b><button class="nut" id="van-chep">Chép bài</button><span id="van-bao" role="status"></span></p>
    <h3>Tự soát trước khi so dàn ý</h3><div class="van-soat">${S.map((t, j) => `<label><input type="checkbox" data-s="${j}"${so[j] ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div></section>
    <details class="phan hopt van-mo"><summary>Xem dàn ý</summary>${x.y.map(([t, ds]) => `<h3>${t}</h3><ul>${ds.map(d => `<li>${esc(d)}</li>`).join('')}</ul>`).join('')}</details>
    ${x.mau ? `<details class="phan hopt van-mo"><summary>Xem bài mẫu</summary><p>Đọc để học cách triển khai. Chuyện của "em" trong bài là ví dụ, khi viết hãy thay bằng chuyện thật của mình.</p>${x.mau.map(([t, p]) => `<div class="van-mau">${x.k === 'bai' ? `<b>${t}</b>` : ''}<p>${esc(p)}</p></div>`).join('')}</details>` : ''}
    <p class="hang truoc-sau"><a class="nut" href="${tr ? `#/van/de/${tr}` : '#/van/de'}">${tr ? 'Đề trước' : 'Về kho đề'}</a><a class="nut" href="${sa ? `#/van/de/${sa}` : '#/van/de'}">${sa ? 'Đề tiếp' : 'Về kho đề'}</a></p>${goiY(VDE[i - 1])}${hoc()}</div></div>`;
    const o = $('#van-o'); o.value = v.viet[i] || ''; const dem = () => { const n = demChu(o.value); $('#van-dem').textContent = `${n} chữ, đề yêu cầu khoảng ${MUC[x.k]}`; }; dem(); let hen;
    o.oninput = () => { dem(); const v = kho(); if (o.value.trim()) v.viet[i] = o.value.slice(0, 20000); else delete v.viet[i]; clearTimeout(hen); hen = setTimeout(luu, 400); }; o.onblur = () => { clearTimeout(hen); luu(); };
    $('.van-soat').onchange = e => { const v = kho(); (v.soat[i] ||= [])[e.target.dataset.s] = +e.target.checked; luu(); };
    $('#van-chep').onclick = async () => { if (!o.value.trim()) return $('#van-bao').textContent = 'Chưa có gì để chép.'; try { await navigator.clipboard.writeText(o.value); $('#van-bao').textContent = 'Đã chép.'; } catch { o.select(); $('#van-bao').textContent = 'Đã chọn cả bài, em bấm chép nhé.'; } };
  };
  return { trang: (a, b) => a === 'bai' ? trangBai(+b) : a === 'de' ? b ? trangDe(+b) : trangDsDe() : a === 'video' ? b ? trangV(b) : trangDsV() : a === 'em' ? trangEm() : trangDau(), demChu };
})();
