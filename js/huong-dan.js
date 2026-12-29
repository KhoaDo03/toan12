// Hướng dẫn nhanh: nút dấu hỏi ở đầu trang, làm sáng từng chỗ và giải thích ngắn.
// Mỗi mục: [điều kiện nhận ra trang, [[chỗ cần chỉ, tiêu đề, lời giải thích], ...]]. Chỗ nào không có trên trang thì tự bỏ qua.
{
  const co = s => () => [...document.querySelectorAll(s)].some(e => e.offsetParent), o = r => () => r.test(location.hash.replace(/^#\/?/, ''));
  const TAB = ['.tab', 'Năm phần của bài', 'Nên đi từ trái sang: đọc lý thuyết, xem ví dụ, học cách làm từng dạng, xem video, rồi làm bài tập.'], BEN = ['.ben', 'Đi nhanh', 'Mở video của bài, chuyển sang bài khác trong chương, hoặc thi thử riêng bài này.'];
  const MENU = ['.dau nav', 'Các trang chính', 'Bài học để học, Thi thử để làm đề, Thi đấu để so điểm với bạn, Của em để xem kết quả, Công thức để tra nhanh.'], TK = ['#tk', 'Đăng nhập', 'Đăng nhập thì đổi máy vẫn còn kết quả. Không đăng nhập vẫn học và thi bình thường.'];
  const CAU = ['.cau.hien, .cau', 'Đọc màu của câu hỏi', 'Dải màu trên cùng là mức độ: xanh lá là nhận biết, vàng là thông hiểu, đỏ là vận dụng.'];
  const HD = [
    // Thi và phòng thi: nhận theo thứ đang hiện trên trang
    [co('.gio'), [['#dh', 'Đồng hồ', 'Thời gian còn lại, hết giờ thì bài tự nộp. Đồng hồ vẫn chạy trong lúc em đọc hướng dẫn này.'], ['#o', 'Các câu', 'Ô tô màu là câu đã trả lời. Bấm số để nhảy tới câu đó; riêng đề tính giờ từng câu thì không nhảy được.'], ['#dua', 'Cả phòng đang tới đâu', 'Mỗi người đã làm được bao nhiêu câu.'], ['.cau.hien, .cau', 'Trả lời', 'Bấm vào đáp án để chọn, bấm ô khác để đổi. Câu điền số thì viết như 2,5 hoặc −3.'], ['#tiep', 'Câu tiếp', 'Đề này hiện từng câu. Đã sang câu sau thì không quay lại được.'], ['#nop', 'Nộp bài', 'Xong thì nộp để xem điểm và lời giải. Còn câu trống thì web sẽ hỏi lại trước khi nộp.']]],
    [co('.diem'), [['.diem', 'Điểm của em', 'Điểm trên thang 10 và số câu đúng trọn vẹn. Mã đề để gửi cho bạn làm cùng đề.'], ['#thach', 'Thách bạn bè', 'Chép một link gửi bạn. Bạn mở ra sẽ làm đúng đề này và thấy điểm cần vượt.'], ['ul.ds', 'Nên luyện lại', 'Các dạng em vừa làm sai. Bấm vào để luyện riêng dạng đó.'], ['[aria-label="Lọc câu"]', 'Xem lại câu sai', 'Chọn chỉ xem câu sai hoặc xem tất cả. Dưới mỗi câu có đáp án và lời giải.']]],
    [co('#bang'), [['#bang', 'Bảng xếp hạng', 'Điểm cao xếp trên, bằng điểm thì ai nộp sớm hơn xếp trên.'], ['#van', 'Đấu ván nữa', 'Chủ phòng bấm để cả phòng sang đề mới.'], ['#loi-giai', 'Xem câu sai', 'Mở lại bài của em với đáp án và lời giải từng câu.'], ['a[href="#/lich-su"]', 'Các trận đã chơi', 'Tìm lại mọi trận theo ngày để xem lại câu sai.']]],
    [co('#ds-cho'), [['.ma-phong', 'Mời bạn', 'Đọc mã này cho bạn, hoặc chép link mời rồi gửi.'], ['#ds-cho', 'Ai đã vào', 'Tên hiện ở đây khi có người vào phòng.'], ['#chon-de', 'Chọn đề', 'Chủ phòng chọn đề có sẵn, hoặc “Tự chọn” để đặt bài, số câu và thời gian.'], ['#bat-dau', 'Bắt đầu', 'Đủ người thì bấm. Cả phòng đếm ngược rồi vào làm cùng lúc.']]],
    [co('#f-vao'), [['#ten-em', 'Đặt tên', 'Tên này hiện cho cả phòng. Nên dùng biệt danh.'], ['.phan.k4', 'Tạo phòng mới', 'Chọn đề rồi tạo phòng. Em sẽ có mã 6 ký tự để gửi cho bạn bè.'], ['#f-vao', 'Vào phòng của bạn', 'Nhập mã bạn gửi rồi bấm vào phòng. Mở bằng link mời thì không cần nhập mã.']]],
    [co('#bat'), [['.hep h1 ~ p', 'Đề này có gì', 'Số câu, thời gian và các loại câu trong đề.'], ['#bat', 'Bắt đầu', 'Đồng hồ chạy ngay khi bấm. Lỡ đóng trang thì mở lại vẫn làm tiếp được.']]],
    [o(/^bai\/\d+\/bai-tap/), [['.muc-chon', 'Chọn mức độ', 'Muốn dễ thì bấm Nhận biết, muốn khó thì bấm Vận dụng. Đổi mức là đổi sang bộ câu mới.'], ['.bang-cau', 'Bảng số câu', 'Bấm số để nhảy tới câu đó. Làm đúng ô chuyển xanh, sai chuyển đỏ. “Hiện tất cả” để xem mọi câu cùng lúc.'], ['.cau.hien, .cau', 'Làm bài', 'Bấm một đáp án là chấm ngay, kèm lời giải. Câu điền số hoặc đúng/sai thì trả lời xong bấm Kiểm tra.'], ['.bc-duoi', 'Sang câu khác', 'Hết câu cuối, bấm Thêm câu mới để có thêm bài với số khác.'], TAB, BEN]],
    [o(/^luyen\//), [['.bang-cau', 'Luyện một dạng', 'Tất cả câu ở đây cùng một dạng, chỉ đổi số. Bấm số để nhảy tới câu đó.'], CAU, ['.bc-duoi', 'Sang câu khác', 'Hết câu cuối, bấm Thêm câu mới để luyện tiếp.'], ['.duong-dan a', 'Quay lại bài', 'Về phần cách làm các dạng của bài này.']]],
    [o(/^bai\/\d+\/vi-du/), [['.vd', 'Tự làm trước', 'Đọc đề và thử làm ra giấy.'], ['.vd [data-buoc]', 'Mở từng bước', 'Bí ở đâu thì mở bước đó, không cần xem hết lời giải ngay.'], ['#them-vd', 'Thêm ví dụ', 'Có thêm ví dụ giải mẫu, mỗi lần một bộ số khác.'], TAB, BEN]],
    [o(/^bai\/\d+\/dang/), [['.dangbai .nb', 'Nhận biết', 'Dấu hiệu để biết một câu hỏi thuộc dạng này.'], ['.dangbai .cl', 'Cách làm', 'Các bước giải, làm theo thứ tự.'], ['.dangbai .vd', 'Bài mẫu', 'Tự làm trước, rồi mở từng bước để so lại.'], ['a.nut[href^="#/luyen/"]', 'Luyện dạng này', 'Làm nhiều câu cùng dạng cho quen tay.'], TAB]],
    [o(/^bai\/\d+\/video/), [['.phim video, .phim iframe', 'Xem video', 'Bấm để phát. Có thể dừng, tua và phóng to toàn màn hình.'], ['.muc', 'Mục lục', 'Bấm một dòng để tua thẳng tới đoạn đó.'], TAB]],
    [o(/^bai\//), [TAB, ['.muctieu', 'Mục tiêu', 'Học xong thì tự kiểm lại xem đã làm được các việc này chưa.'], ['.loi', 'Lỗi hay gặp', 'Những chỗ dễ mất điểm. Nên đọc trước khi làm bài tập.'], ['.phan.m-ct', 'Công thức cần nhớ', 'Tóm tắt công thức của bài để ôn nhanh.'], BEN]],
    [o(/^thi\/[a-z]/), [['.the.de', 'Đề đánh số', 'Ai mở cùng số cũng gặp cùng một đề, tiện so điểm. Đề đã làm thì hiện điểm cao nhất.'], ['.khoi > .nut.chinh', 'Đề ngẫu nhiên', 'Mỗi lần bấm là một đề mới.']]],
    [o(/^thi\/?$/), [['.lam-do', 'Đề đang làm dở', 'Bấm để làm tiếp từ chỗ đã dừng.'], ['.nhanh a[href="#/tu-tao"]', 'Tự tạo đề', 'Tự chọn bài, số câu và thời gian.'], ['.nhanh a[href="#/phong"]', 'Phòng thi đấu', 'Cả nhóm làm chung một đề rồi so điểm.'], ['.the', 'Chọn đề', 'Có đề theo kỳ, theo chương và theo bài. Bấm vào để chọn một trong 10 đề, hoặc đề ngẫu nhiên.'], ['#ma', 'Vào bằng mã đề', 'Bạn gửi mã đề thì nhập ở đây để làm đúng đề đó.']]],
    [o(/^tu-tao/), [['.hang-tuy', 'Số câu và loại câu', 'Từ 1 đến 50 câu. Có thể chọn chỉ trắc nghiệm.'], ['fieldset', 'Chọn chương, bài', 'Đánh dấu cả chương, hoặc bấm mũi tên để chọn từng bài.'], ['fieldset + fieldset', 'Thời gian', 'Đặt giờ cho cả đề, cho từng câu, hoặc cả hai.'], ['#lam', 'Làm đề', 'Dòng tóm tắt phía trên cho biết đề gồm những gì. Đúng ý thì bấm để làm.']]],
    [o(/^cua-em/), [['.hep > .trong', 'Chưa có kết quả', 'Làm vài bài tập, trang này sẽ chỉ ra dạng em hay sai và giữ lại câu sai.'], ['.thanh', 'Dạng hay sai', 'Số câu đúng của từng dạng. Bấm tên dạng để luyện lại.'], ['.tran', 'Trận gần đây', 'Bấm một trận để xem lại từng câu sai.'], ['#bt .cau', 'Sổ câu sai', 'Các câu em từng làm sai. Làm đúng lại thì câu tự rời khỏi sổ.'], TK]],
    [o(/^lich-su/), [['.loc-qt', 'Tìm trận', 'Lọc theo ngày, theo kiểu chơi, hoặc chỉ xem trận có câu sai.'], ['.tran', 'Mở lại một trận', 'Bấm vào để xem điểm và từng câu sai kèm lời giải.'], ['.hep > .trong', 'Chưa có trận nào', 'Thi xong một đề thì trận đó hiện ở đây.']]],
    [o(/^cong-thuc/), [['.nhomct', 'Công thức theo chương', 'Mỗi chương một màu. Cuộn xuống để xem các chương sau.'], ['.khoi .nut', 'In ra giấy', 'In hoặc lưu thành file PDF để ôn khi không có mạng.']]],
    [o(/^quan-tri\/./), [['.so-lieu', 'Tổng quan', 'Số đề đã làm, điểm trung bình và điểm cao nhất của tài khoản này.'], ['.tran', 'Các bài đã làm', 'Bấm một bài để xem từng câu làm sai.'], ['#qt-q', 'Quyền quản trị', 'Người có quyền này xem và xóa được dữ liệu của mọi tài khoản, chỉ cấp cho người bạn tin.'], ['#qt-x', 'Xóa dữ liệu', 'Xóa hồ sơ và bài làm của tài khoản này, không lấy lại được.']]],
    [co('#qt-ds'), [['.so-lieu', 'Tổng quan', 'Số tài khoản, số đề đã làm, điểm trung bình và số người vừa hoạt động.'], ['.loc-qt', 'Lọc và sắp xếp', 'Tìm theo tên, lọc theo lớp, xếp theo điểm hoặc số đề. Tải bảng về mở bằng Excel.'], ['#qt-ds', 'Từng tài khoản', 'Bấm vào tên để xem điểm, dạng hay sai và các bài đã làm.'], ['#qt-yeu', 'Dạng hay sai', 'Các dạng nhiều người sai nhất, để biết nên dạy lại phần nào.']]],
    [co('#f-hs'), [['#f-hs', 'Tên và lớp', 'Điền đúng lớp để thầy cô tìm thấy em.'], ['#gop', 'Bài làm lúc chưa đăng nhập', 'Đưa các bài đó vào tài khoản của em.'], ['a[href="#/quan-tri"]', 'Trang quản trị', 'Xem kết quả của mọi tài khoản.'], ['a[href="#/lich-su"]', 'Lịch sử làm bài', 'Xem lại các trận và câu sai.'], ['#ra', 'Đăng xuất', 'Dùng máy chung thì nhớ đăng xuất khi xong.']]],
    [co('#f-tk'), [['#gg', 'Đăng nhập bằng Google', 'Cách nhanh nhất, không cần nhớ thêm mật khẩu.'], ['#f-tk', 'Dùng tên đăng nhập', 'Lần đầu thì điền tên, mật khẩu rồi bấm Tạo tài khoản mới. Nhớ ghi lại mật khẩu vì quên là không lấy lại được.']]],
    [co('#ds'), [['.mo .nut', 'Học tiếp', 'Mở đúng bài em học gần nhất.'], ['.nhanh', 'Lối tắt', 'Vào thẳng thi thử, thi đấu, tự tạo đề hoặc xem kết quả.'], ['.o-tim', 'Tìm bài', 'Gõ tên bài hoặc dạng bài, không cần gõ dấu.'], ['.the-bai', 'Mở một bài', 'Bấm để học. Thanh màu cho biết em đã làm được bao nhiêu dạng.'], MENU, TK]],
    [() => true, [MENU, TK]],
  ];
  const nut = document.createElement('button'); nut.id = 'hd'; nut.type = 'button'; nut.className = 'nut-hd'; nut.setAttribute('aria-label', 'Hướng dẫn trang này'); nut.innerHTML = '<b aria-hidden="true">?</b><span aria-hidden="true">Hướng dẫn</span>';
  document.querySelector('.dau').insertBefore(nut, document.querySelector('#tk'));
  try { if (!localStorage.getItem('toan12-hd')) nut.classList.add('moi'); } catch { }
  const thay = s => [...document.querySelectorAll(s)].find(e => { const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && getComputedStyle(e).visibility !== 'hidden'; });
  let dong = null;
  const mo = () => {
    dong?.(); nut.classList.remove('moi'); try { localStorage.setItem('toan12-hd', '1'); } catch { }
    const B = HD.find(([t]) => t())[1].filter(b => thay(b[0])); if (!B.length) return; let i = 0;
    const lop = document.createElement('div'); lop.className = 'hd-lop';
    lop.innerHTML = '<div class="hd-sang"></div><div class="hd-the" role="dialog" aria-modal="true" aria-labelledby="hd-t" aria-describedby="hd-n"><div class="hd-dau"><span class="hd-so"></span><button type="button" class="hd-x" aria-label="Đóng hướng dẫn">×</button></div><div aria-live="polite"><h2 id="hd-t"></h2><p id="hd-n"></p></div><div class="hang"><button type="button" class="nut" data-lui>Quay lại</button><button type="button" class="nut chinh" data-toi></button></div></div>';
    document.body.append(lop); const q = s => lop.querySelector(s), sang = q('.hd-sang'), the = q('.hd-the');
    const dat = () => {
      const e = thay(B[i][0]); if (!e) return; const r = e.getBoundingClientRect(), W = document.documentElement.clientWidth, Hh = innerHeight, d = 7, a = Math.max(4, r.top - d), b = Math.min(Hh - 4, r.bottom + d), l = Math.max(4, r.left - d), p = Math.min(W - 4, r.right + d);
      sang.style.cssText = `top:${a}px;left:${l}px;width:${p - l}px;height:${Math.max(0, b - a)}px`;
      const h = the.offsetHeight, w = the.offsetWidth, y = b + 14 + h <= Hh - 8 ? b + 14 : a - 14 - h >= 8 ? a - 14 - h : Hh - h - 12;
      the.style.top = y + 'px'; the.style.left = Math.min(Math.max(12, (l + p) / 2 - w / 2), W - w - 12) + 'px';
    };
    const den = () => {
      const [s, t, n] = B[i], e = thay(s); if (!e) return dong();
      q('.hd-so').textContent = `${i + 1}/${B.length}`; q('#hd-t').textContent = t; q('#hd-n').textContent = n; q('[data-lui]').hidden = !i; q('[data-toi]').textContent = i === B.length - 1 ? 'Xong' : 'Tiếp';
      if (!e.closest('.dau, .gio')) { const r = e.getBoundingClientRect(), c = innerHeight, tren = document.querySelector('.gio') ? 170 : 84; scrollBy({ top: r.top - Math.max(tren, Math.min(c * .42 - r.height / 2, c * .3)), behavior: 'instant' }); }
      dat(); q('[data-toi]').focus({ preventScroll: true });
    };
    const phim = e => { if (e.key === 'Escape') { e.preventDefault(); dong(); } else if (e.key === 'ArrowRight' && i < B.length - 1) { i++; den(); } else if (e.key === 'ArrowLeft' && i) { i--; den(); } else if (e.key === 'Tab') { const n = [...the.querySelectorAll('button:not([hidden])')], k = n.indexOf(document.activeElement); e.preventDefault(); n[(k + (e.shiftKey ? -1 : 1) + n.length) % n.length].focus(); } };
    const nhip = setInterval(() => thay(B[i][0]) ? dat() : dong(), 400);
    dong = () => { clearInterval(nhip); removeEventListener('scroll', dat, true); removeEventListener('resize', dat); removeEventListener('keydown', phim, true); lop.remove(); dong = null; nut.focus({ preventScroll: true }); };
    addEventListener('scroll', dat, true); addEventListener('resize', dat); addEventListener('keydown', phim, true);
    lop.onclick = e => { if (e.target.closest('[data-toi]')) { if (++i >= B.length) return dong(); den(); } else if (e.target.closest('[data-lui]')) { i--; den(); } else if (e.target.closest('.hd-x') || e.target === lop) dong(); };
    den();
  };
  nut.onclick = mo; addEventListener('hashchange', () => dong?.());
}
