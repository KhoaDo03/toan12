// Văn 9, nghị luận xã hội ôn thi vào 10: bài học cách làm. Nội dung tự soạn, không lấy từ tài liệu của người khác.
// vd: [câu chưa ổn, câu đã sửa, vì sao]; bt: q câu hỏi, o đáp án (đáp án đúng đứng đầu, web tự xáo), s giải thích
const VAN_BAI = [
{ t: 'Đọc đề và nhận dạng trong 3 phút', mt: ['Phân biệt đề viết **đoạn văn** với đề viết **bài văn**.', 'Tìm đúng vấn đề đề hỏi, không lạc sang chuyện khác.', 'Ghi được khung ý ra nháp trước khi viết.'],
  lt: [['Hai kiểu đề hay gặp', `**Kiểu 1. Viết đoạn văn khoảng 200 chữ.** Thường hỏi ý nghĩa, vai trò, sự cần thiết của một điều tốt đẹp. Ví dụ: ý nghĩa của việc biết lắng nghe.

**Kiểu 2. Viết bài văn khoảng 400 đến 600 chữ.** Thường hỏi về một vấn đề cần giải quyết. Ví dụ: làm thế nào để học sinh bớt thức khuya vì điện thoại.

Mỗi tỉnh ra đề một khác, cả độ dài lẫn thang điểm. Em xem đề minh họa của tỉnh mình để biết chắc.`],
  ['Ba câu hỏi khi đọc đề', `Cầm bút gạch chân, rồi tự trả lời ba câu:

1. **Viết cái gì?** Đoạn văn hay bài văn, bao nhiêu chữ.
2. **Về chuyện gì?** Gạch đúng cụm từ nêu vấn đề.
3. **Đứng ở vai nào?** Nhiều đề ghi "từ góc nhìn của học sinh", vậy giải pháp phải là việc học sinh làm được.`],
  ['Khung sáu bước cho bài văn', `Nhớ sáu chữ: **Nêu, Nhìn, Tìm, Gỡ, Cãi, Chốt.**

1. **Nêu** vấn đề ở mở bài.
2. **Nhìn** cho rõ: vấn đề là gì, nó hiện ra thế nào ngoài đời.
3. **Tìm** nguyên nhân và hậu quả.
4. **Gỡ** bằng giải pháp cụ thể. Đây là phần dài nhất.
5. **Cãi** lại một ý kiến trái chiều.
6. **Chốt** ở kết bài, nói luôn việc của bản thân.`]],
  vd: [['Đề hỏi: làm thế nào để học sinh bớt thức khuya vì điện thoại. Bạn A viết cả trang về lợi ích của điện thoại.', 'Bạn B viết: điện thoại kéo giờ ngủ lùi lại ra sao, vì sao khó dừng, và ba cách để tắt máy đúng giờ.', 'Vấn đề là **thức khuya vì điện thoại**, không phải điện thoại nói chung. Bạn A lạc đề dù viết rất dài.']],
  bt: [{ q: 'Đề: "Viết đoạn văn khoảng 200 chữ trình bày suy nghĩ về ý nghĩa của lòng biết ơn." Việc nào **không** nên làm?', o: ['Chia thành mở bài, thân bài, kết bài xuống dòng nhiều lần', 'Nêu vấn đề ngay câu đầu', 'Đưa một dẫn chứng ngắn', 'Kết bằng một câu liên hệ bản thân'], s: 'Đoạn văn thì viết liền một mạch, không xuống dòng giữa chừng. Xuống dòng là thành bài văn thu nhỏ, sai yêu cầu.' },
    { q: 'Đề: "Từ góc nhìn của người trẻ, em hãy đề xuất giải pháp để giữ gìn không gian chung ở trường học." Phần nào phải viết kĩ nhất?', o: ['Giải pháp cụ thể mà học sinh làm được', 'Định nghĩa trường học là gì', 'Lịch sử của ngôi trường', 'Các quy định xử phạt của nhà nước'], s: 'Đề yêu cầu "đề xuất giải pháp", lại nói rõ "từ góc nhìn của người trẻ".' },
    { q: 'Trong khung sáu bước, bước **Cãi** nghĩa là gì?', o: ['Nêu một ý kiến trái chiều rồi trả lời lại', 'Chê bai người khác quan điểm', 'Lặp lại giải pháp cho dài', 'Phê phán người ra đề'], s: 'Biết nghĩ tới ý kiến ngược lại cho thấy em nhìn vấn đề nhiều chiều. Trả lời bằng lí lẽ, giọng bình tĩnh.' }] },

{ t: 'Viết mở bài gọn và trúng', mt: ['Viết mở bài 3 đến 4 câu trong khoảng 5 phút.', 'Có ba cách vào bài để chọn.', 'Tránh mở bài chung chung, đề nào dán vào cũng được.'],
  lt: [['Mở bài chỉ cần ba việc', `1. **Dẫn vào** bằng một hình ảnh, một câu hỏi hoặc một thực tế.
2. **Gọi tên vấn đề** đúng như đề bài.
3. **Nói rõ thái độ** của em: vấn đề này đáng lo, đáng làm, cần thay đổi.`],
  ['Ba cách dẫn dễ dùng', `**Cách 1. Một cảnh quen thuộc.** Tả nhanh một cảnh ai cũng từng thấy.

**Cách 2. Một câu hỏi.** Hỏi điều người đọc phải dừng lại nghĩ.

**Cách 3. Hai vế đối lập.** Một bên là điều ta có, một bên là điều ta đang mất.`],
  ['Mẹo khi bí', `Viết luôn câu gọi tên vấn đề trước, rồi mới quay lại thêm câu dẫn. Mở bài không hay vẫn có điểm, còn ngồi 20 phút với mở bài thì mất cả phần giải pháp.`]],
  vd: [['Từ xưa đến nay, trong cuộc sống có rất nhiều vấn đề đáng quan tâm và một trong số đó là thức khuya.', 'Mười hai giờ đêm, đèn phòng đã tắt mà màn hình điện thoại vẫn sáng. Với nhiều bạn học sinh, đó là cảnh của gần như mọi tối. Thức khuya vì điện thoại đang trở thành thói quen đáng lo, và chính chúng ta phải là người thay đổi nó.', 'Câu cũ dán vào đề nào cũng được. Câu mới có **hình ảnh**, gọi đúng **tên vấn đề** và có **thái độ**.'],
    ['Em rất đồng ý với ý kiến của đề bài đưa ra vì nó rất đúng.', 'Giữ lời hứa là việc nhỏ, nhưng lòng tin giữa người với người lại được xây từ chính những việc nhỏ ấy.', 'Đừng nhắc tới "đề bài". Nói thẳng vào vấn đề và lí do em tin như vậy.']],
  bt: [{ q: 'Câu mở nào phù hợp nhất với đề về **rác nhựa trong trường học**?', o: ['Sau giờ ra chơi, sân trường em luôn có thêm vài chiếc cốc nhựa nằm lại dưới gốc cây.', 'Con người sinh ra ai cũng có một trái tim biết yêu thương.', 'Từ khi loài người xuất hiện, trái đất đã trải qua nhiều biến động.', 'Học tập là con đường ngắn nhất dẫn tới thành công.'], s: 'Câu đầu có hình ảnh cụ thể và nằm đúng trong phạm vi đề. Ba câu còn lại quá rộng hoặc sai vấn đề.' },
    { q: 'Mở bài dưới đây thiếu điều gì? "Em có bao giờ hứa rồi quên không? Có lẽ ai cũng từng như vậy."', o: ['Chưa gọi tên vấn đề và chưa có thái độ', 'Thiếu số liệu', 'Thiếu giải pháp chi tiết', 'Thiếu câu thơ'], s: 'Câu hỏi dẫn rất ổn, nhưng cần thêm một câu gọi tên vấn đề: ý nghĩa của việc giữ lời hứa.' },
    { q: 'Mở bài nên dài khoảng bao nhiêu?', o: ['3 đến 4 câu', 'Một câu duy nhất', 'Nửa bài viết', 'Đúng 10 câu'], s: 'Đủ dẫn vào, gọi tên vấn đề và bày tỏ thái độ. Dành sức cho thân bài.' }] },

{ t: 'Giải thích và nêu biểu hiện', mt: ['Giải thích vấn đề bằng lời của mình.', 'Nêu biểu hiện cụ thể, nhìn thấy được.', 'Không bịa số liệu.'],
  lt: [['Giải thích: một câu là đủ', `Dùng mẫu: **"… là khi …"**. Ví dụ: "Lắng nghe là khi ta dành trọn sự chú ý cho người đang nói, để hiểu chứ không phải để chờ đến lượt mình."

Từ nào ai cũng hiểu rồi thì khỏi giải thích dài.`],
  ['Biểu hiện: phải nhìn thấy được', `Tự hỏi: nếu quay phim vấn đề này thì máy quay sẽ thấy gì? Thấy ở **lớp học**, ở **nhà**, ở **trên mạng**.

Nêu hai đến ba biểu hiện là vừa.`],
  ['Về số liệu', `Không nhớ chắc thì **đừng ghi con số**. Bịa số liệu dễ bị phát hiện và làm cả bài mất tin cậy.

Thay bằng quan sát thật: "ở lớp em", "nhiều bạn em quen", "không khó để bắt gặp".`]],
  vd: [['Hiện nay tình trạng này diễn ra rất phổ biến và ngày càng nghiêm trọng.', 'Không khó để bắt gặp những bữa cơm mà bốn người ngồi cạnh nhau nhưng nhìn vào bốn chiếc điện thoại.', 'Câu cũ chỉ nói "nghiêm trọng" mà không cho thấy gì. Câu mới để người đọc **tự nhìn thấy**.'],
    ['Theo thống kê, 98,7% học sinh thức khuya.', 'Hỏi quanh lớp em, gần như bạn nào cũng từng thức quá nửa đêm chỉ để lướt thêm vài video.', 'Con số không có nguồn thì đừng dùng. Quan sát thật vừa an toàn vừa gần gũi.']],
  bt: [{ q: 'Đâu là biểu hiện cụ thể của việc **ngại nói trước đám đông**?', o: ['Biết câu trả lời nhưng cúi mặt khi cô hỏi cả lớp', 'Đó là một vấn đề nan giải', 'Ai cũng cần tự tin', 'Xã hội ngày càng phát triển'], s: 'Chỉ câu đầu là một hành động nhìn thấy được.' },
    { q: 'Em nhớ mang máng một con số trên báo nhưng không chắc. Nên làm gì?', o: ['Bỏ con số, viết bằng quan sát của mình', 'Ghi đại vì giám khảo không kiểm tra', 'Làm tròn thành 100%', 'Ghi con số rồi thêm chữ "chính xác"'], s: 'Lí lẽ rõ và quan sát thật luôn tốt hơn một con số không chắc.' },
    { q: 'Câu giải thích nào tốt nhất cho **lối sống phô trương trên mạng**?', o: ['Là khi ta khoe ra một cuộc sống khác xa sự thật để được chú ý', 'Là một lối sống rất phô trương', 'Là một hiện tượng ai cũng biết', 'Là lối sống có từ lâu đời trong nhân loại'], s: 'Câu đầu nói rõ hành động và mục đích. Câu thứ hai chỉ lặp lại chính từ cần giải thích.' }] },

{ t: 'Nguyên nhân và hậu quả', mt: ['Tìm nguyên nhân bằng cách hỏi "vì sao" nhiều lần.', 'Chia nguyên nhân từ phía mình và từ bên ngoài.', 'Nối hậu quả thành chuỗi, có lí.'],
  lt: [['Hỏi "vì sao" ba lần', `Vấn đề: thức khuya lướt điện thoại.

1. Vì sao? Vì cầm máy lên là khó dừng.
2. Vì sao khó dừng? Vì video cứ tự chạy tiếp, không có điểm kết.
3. Vì sao vẫn cầm máy lên? Vì ban ngày học kín, buổi tối là lúc duy nhất thấy thoải mái.

Lần hỏi thứ ba thường cho ý **sâu và riêng** nhất.`],
  ['Hai phía của nguyên nhân', `- **Từ chính mình:** thói quen, thiếu kế hoạch, sợ bị bỏ lại.
- **Từ bên ngoài:** gia đình bận rộn, bạn bè lôi kéo, cách ứng dụng được thiết kế.

Mỗi phía một ý là đủ. Nguyên nhân nào nêu ra thì phần giải pháp nên có cách gỡ đúng nguyên nhân đó.`],
  ['Hậu quả: gần trước, xa sau', `Đi từ **bản thân**, tới **người xung quanh**, rồi tới **tập thể**. Đừng nhảy thẳng tới "đất nước tụt hậu" khi mới nói về một thói quen nhỏ.`]],
  vd: [['Thức khuya gây ra nhiều hậu quả nghiêm trọng, làm đất nước không phát triển.', 'Thức khuya khiến sáng hôm sau ta ngồi trong lớp mà đầu óc còn ngủ. Bài không hiểu thì tối lại phải học bù, và vòng luẩn quẩn cứ thế lặp lại.', 'Câu mới nối hậu quả thành **chuỗi có lí**, gần với đời học sinh.']],
  bt: [{ q: 'Với vấn đề **học sinh ít trò chuyện với cha mẹ**, đâu là nguyên nhân từ phía chính học sinh?', o: ['Nghĩ rằng cha mẹ sẽ không hiểu nên im lặng', 'Cha mẹ đi làm về muộn', 'Lịch học thêm dày đặc do nhà trường xếp', 'Mạng xã hội có quá nhiều nội dung'], s: 'Suy nghĩ rồi chọn im lặng là điều xuất phát từ chính học sinh. Ba ý kia đến từ bên ngoài.' },
    { q: 'Sắp hậu quả thế nào thì hợp lí?', o: ['Bản thân, người xung quanh, tập thể', 'Đất nước, thế giới, bản thân', 'Tập thể, vũ trụ, gia đình', 'Thứ tự nào cũng như nhau'], s: 'Đi từ gần tới xa giúp người đọc theo được và không bị nói quá.' },
    { q: 'Nêu nguyên nhân là "lớp không có thùng phân loại rác" thì giải pháp nào khớp nhất?', o: ['Đề nghị đặt hai thùng có nhãn và phân công người theo dõi', 'Kêu gọi mọi người yêu thiên nhiên', 'Đọc thêm sách về đại dương', 'Phạt thật nặng người xả rác'], s: 'Giải pháp tốt gỡ đúng vào nguyên nhân đã nêu.' }] },

{ t: 'Giải pháp cụ thể, làm được ngay', mt: ['Viết giải pháp đủ: ai làm, làm gì, làm thế nào.', 'Bỏ kiểu hô khẩu hiệu.', 'Chọn hai đến ba giải pháp rồi viết kĩ.'],
  lt: [['Công thức bốn ý cho một giải pháp', `**Ai** làm + **làm gì** + **cách làm từng bước** + **vì sao có tác dụng.**

Ví dụ: "Mỗi bạn (ai) có thể để điện thoại sạc ngoài phòng ngủ (làm gì). Đặt một chiếc đồng hồ báo thức riêng để khỏi viện cớ, bắt đầu từ hai tối mỗi tuần rồi tăng dần (cách làm). Khi máy không ở trong tầm tay, ta khỏi phải dùng ý chí để chống lại nó (vì sao)."`],
  ['Chọn ít mà kĩ', `Ba giải pháp viết kĩ hơn mười giải pháp mỗi cái một dòng. Thường chọn:

- Một việc **bản thân** làm được ngay hôm nay.
- Một việc **gia đình hoặc bạn bè** cùng làm.
- Một việc **lớp, trường** hỗ trợ.`],
  ['Thử giải pháp trước khi viết', `Tự hỏi: mai mình có làm được không? Nếu câu trả lời là "chắc không", hãy thu nhỏ lại cho tới khi làm được.`]],
  vd: [['Mỗi người cần nâng cao ý thức và chung tay bảo vệ môi trường.', 'Mỗi bạn mang theo một bình nước riêng. Lớp đặt một bình lớn để ai cũng rót thêm được, vậy là bớt hẳn những chai nhựa mua ở căng tin mỗi ngày.', 'Câu cũ là **khẩu hiệu**, không biết ai làm gì. Câu mới đọc xong là làm được.'],
    ['Nhà trường cần tổ chức nhiều hoạt động tuyên truyền.', 'Mỗi tháng, lớp dành một tiết sinh hoạt để từng nhóm kể một chuyện khó nói với bạn bè, viết giấu tên bỏ vào hộp. Cô và cả lớp cùng góp cách gỡ.', 'Nói rõ hoạt động gì, bao lâu một lần, làm thế nào.']],
  bt: [{ q: 'Giải pháp nào **cụ thể** nhất để bớt lệ thuộc AI khi làm bài?', o: ['Tự viết nháp 15 phút trước, sau đó mới hỏi AI để tìm chỗ sai', 'Hãy sử dụng công nghệ một cách thông minh', 'Cần nâng cao nhận thức của học sinh', 'Toàn xã hội phải vào cuộc'], s: 'Có hành động, có thời lượng, có thứ tự. Ba câu kia đúng nhưng không ai biết phải làm gì.' },
    { q: 'Câu này thiếu ý nào trong công thức? "Bạn hãy tập nói trước gương mỗi tối 5 phút, rồi nói trước một người bạn, sau đó trước cả nhóm."', o: ['Vì sao có tác dụng', 'Ai làm', 'Làm gì', 'Cách làm'], s: 'Thêm một câu như: "Đi từng nấc nhỏ như vậy, nỗi sợ có thời gian vơi dần."' },
    { q: 'Nên viết mấy giải pháp trong bài khoảng 500 chữ?', o: ['Hai đến ba, viết kĩ từng cái', 'Mười, mỗi cái một dòng', 'Một, viết thật ngắn', 'Không cần giải pháp'], s: 'Đủ để thấy nhiều phía, mà vẫn còn chỗ nói rõ cách làm.' }] },

{ t: 'Phản biện, liên hệ và kết bài', mt: ['Viết được một ý phản biện 2 đến 3 câu.', 'Liên hệ bản thân thật, không sáo.', 'Kết bài gọn, để lại dư âm.'],
  lt: [['Phản biện: nêu, nhận, đáp', `1. **Nêu** ý kiến khác: "Có bạn cho rằng …"
2. **Nhận** phần hợp lí của họ: "Điều đó không sai khi …"
3. **Đáp** lại: "Nhưng …"

Nhận phần đúng của người khác không làm bài yếu đi. Nó cho thấy em công bằng.`],
  ['Liên hệ bản thân', `Kể một việc **nhỏ và thật**: em đã từng thế nào, đang thay đổi ra sao. Thừa nhận mình chưa tốt cũng được, miễn là thật.`],
  ['Kết bài trong ba câu', `- Nhắc lại vấn đề bằng cách nói khác.
- Nhấn điều quan trọng nhất.
- Quay về hình ảnh ở mở bài, hoặc một lời mời hành động.`]],
  vd: [['Là học sinh, em hứa sẽ cố gắng học tập tốt để mai sau xây dựng đất nước giàu đẹp.', 'Em cũng từng là người đặt điện thoại dưới gối. Hai tuần nay em sạc máy ở phòng khách. Có hôm vẫn thèm lấy vào, nhưng sáng dậy em không còn phải chạy ra khỏi nhà với bánh mì trên tay nữa.', 'Câu cũ bài nào cũng chép được. Câu mới là **chuyện riêng**, có chi tiết, có cả chỗ chưa hoàn hảo.'],
    ['Tóm lại, qua đây ta thấy vấn đề này rất quan trọng.', 'Đêm nay, thử để màn hình tắt trước mình một lần. Có thể sáng mai ta sẽ gặp lại một phiên bản tỉnh táo hơn của chính mình.', 'Kết bằng một lời mời cụ thể, nối lại với hình ảnh màn hình ở mở bài.']],
  bt: [{ q: 'Câu phản biện nào hay hơn cả?', o: ['Có bạn cho rằng thức khuya mới yên tĩnh để học. Điều đó đúng với vài buổi gấp gáp, nhưng kéo dài thì cái đầu mệt mỏi sẽ lấy lại hết phần đã học.', 'Những ai nghĩ khác đều sai.', 'Cũng có nhiều ý kiến khác nhau về vấn đề này.', 'Em không quan tâm người khác nghĩ gì.'], s: 'Câu đầu đủ ba bước: nêu, nhận phần đúng, rồi đáp lại bằng lí lẽ.' },
    { q: 'Điều gì khiến phần liên hệ bản thân đáng tin?', o: ['Một chi tiết nhỏ và thật', 'Nhiều lời hứa lớn', 'Dùng nhiều từ Hán Việt', 'Kể thành tích của mình'], s: 'Chi tiết thật là thứ người khác không chép được của em.' },
    { q: 'Kết bài **không** nên làm gì?', o: ['Đưa thêm một giải pháp mới hoàn toàn', 'Nhắc lại vấn đề bằng cách nói khác', 'Quay về hình ảnh ở mở bài', 'Gửi một lời mời hành động'], s: 'Ý mới thì để trong thân bài. Kết bài là lúc khép lại.' }] },

{ t: 'Đoạn văn 200 chữ', mt: ['Viết đoạn khoảng 200 chữ trong 15 đến 20 phút.', 'Đủ ý mà không xuống dòng.', 'Biết chia số câu cho từng phần.'],
  lt: [['Chia câu cho dễ', `Một đoạn khoảng 200 chữ thường có **9 đến 11 câu**:

- 1 câu nêu vấn đề.
- 1 câu giải thích.
- 3 đến 4 câu nói ý nghĩa, vì sao cần.
- 2 câu dẫn chứng.
- 1 câu phản đề (trường hợp ngược lại).
- 1 đến 2 câu bài học và liên hệ.`],
  ['Về hình thức', `Lùi đầu dòng, viết hoa chữ đầu, **viết liền tới hết**. Viết hơn hoặc kém khoảng hai, ba dòng vẫn ổn.`],
  ['Từ nối giúp đoạn liền mạch', `- Thêm ý: hơn thế, không chỉ vậy, cũng nhờ đó.
- Ngược lại: tuy nhiên, trái lại, thế nhưng.
- Kết quả: vì thế, nhờ vậy, bởi vậy.

Mỗi chỗ nối một từ là đủ, đừng câu nào cũng "bên cạnh đó".`]],
  vd: [['Lắng nghe rất quan trọng. Nó giúp ta hiểu nhau. Nó giúp ta học hỏi. Nó giúp ta có nhiều bạn.', 'Lắng nghe giúp ta hiểu điều người khác thật sự muốn nói, nhờ vậy những hiểu lầm nhỏ không kịp lớn thành giận dỗi.', 'Bốn câu cụt, lặp "nó giúp ta". Câu mới gộp lại và nói rõ **giúp như thế nào**.']],
  bt: [{ q: 'Đoạn văn 200 chữ nên dành nhiều câu nhất cho phần nào?', o: ['Ý nghĩa, lí do', 'Giải thích từ ngữ', 'Giới thiệu bản thân', 'Lời hứa cuối đoạn'], s: 'Đề hỏi ý nghĩa thì lí lẽ là phần ăn điểm chính.' },
    { q: '"Phản đề" trong đoạn văn là gì?', o: ['Một câu về trường hợp ngược lại, để ý chính rõ hơn', 'Câu phản đối đề thi', 'Câu lặp lại chủ đề', 'Câu đố dành cho người đọc'], s: 'Ví dụ: "Trái lại, người chỉ quen nói sẽ bỏ lỡ lời khuyên mình cần nhất."' },
    { q: 'Điền từ nối: "Bạn ấy nói rất ít. ___, câu nào bạn nói ra cả lớp cũng chăm chú nghe."', o: ['Thế nhưng', 'Vì thế', 'Hơn nữa', 'Chẳng hạn'], s: 'Hai vế trái ngược nhau nên dùng từ chỉ sự đối lập.' }] },

{ t: 'Dẫn chứng: tìm ở đâu, dùng thế nào', mt: ['Có sẵn vài dẫn chứng chắc chắn đúng.', 'Đưa dẫn chứng vào bài bằng hai câu.', 'Luôn nối dẫn chứng về lại ý chính.'],
  lt: [['Ba nguồn dẫn chứng', `- **Đời sống quanh em:** bạn cùng lớp, gia đình, khu phố. Dễ nhớ và riêng.
- **Người thật được nhiều người biết.**
- **Sách đã học:** nhân vật, câu tục ngữ.`],
  ['Vài dẫn chứng dùng được cho nhiều đề', `- **Thầy Nguyễn Ngọc Ký:** liệt hai tay từ nhỏ, tập viết bằng chân và trở thành nhà giáo. Hợp với: nghị lực, vượt khó, học tập.
- **Malala Yousafzai:** lên tiếng cho quyền đi học của các bạn gái, nhận giải Nobel Hòa bình năm 2014 khi mới 17 tuổi. Hợp với: lòng dũng cảm, giá trị việc học, tiếng nói người trẻ.
- **Boyan Slat:** người Hà Lan, lập tổ chức The Ocean Cleanup để dọn rác nhựa trên biển khi mới 18 tuổi. Hợp với: môi trường, sáng tạo, dám làm.`],
  ['Hai câu là đủ', `Câu 1: **ai, làm gì.** Câu 2: **điều đó cho thấy gì** về vấn đề đang bàn. Bỏ câu 2 thì dẫn chứng chỉ là kể chuyện.`]],
  vd: [['Ví dụ như thầy Nguyễn Ngọc Ký. Thầy sinh ra ở một vùng quê, từ nhỏ thầy đã bị bệnh, sau đó thầy đi học, rồi thầy lớn lên và thầy đi dạy.', 'Liệt cả hai tay từ nhỏ, thầy Nguyễn Ngọc Ký đã tập viết bằng chân và trở thành nhà giáo. Hành trình ấy cho thấy hoàn cảnh có thể làm ta chậm lại, nhưng không thể quyết định thay ta nơi mình sẽ đến.', 'Câu cũ kể lể mà không rút ra gì. Câu mới gọn và **nối về ý chính**.']],
  bt: [{ q: 'Đề về **lòng dũng cảm lên tiếng**. Dẫn chứng nào hợp nhất?', o: ['Malala Yousafzai lên tiếng cho quyền đi học', 'Một bạn trúng thưởng xổ số', 'Một ca sĩ có nhiều người theo dõi', 'Một ngọn núi rất cao'], s: 'Dẫn chứng phải khớp đúng vấn đề đang bàn, không chỉ là chuyện nổi tiếng.' },
    { q: 'Sau khi nêu dẫn chứng, câu tiếp theo nên làm gì?', o: ['Nói rõ dẫn chứng ấy cho thấy điều gì', 'Kể thêm tiểu sử', 'Chuyển ngay sang kết bài', 'Nêu thêm năm dẫn chứng nữa'], s: 'Câu nối về ý chính biến câu chuyện thành lí lẽ.' },
    { q: 'Vào phòng thi mà quên tên nhân vật, em nên làm gì?', o: ['Dùng chuyện thật em từng thấy quanh mình', 'Đặt đại một cái tên', 'Bỏ hẳn phần dẫn chứng', 'Ghi "một người nào đó rất nổi tiếng"'], s: 'Chuyện gần gũi, có chi tiết thật, vẫn là dẫn chứng tốt.' }] },
];
