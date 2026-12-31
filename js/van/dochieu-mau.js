// Văn 9, bài đọc hiểu mẫu: văn bản, câu hỏi, câu trả lời mẫu. vb tự soạn hoặc trích tác phẩm cổ (ghi ở nguon).
// k: loại; tho: 1 là thơ; cau: [mức, câu hỏi, trả lời mẫu, mẹo]
const VAN_DHLOAI = [['truyen', 'Đọc truyện'], ['tho', 'Đọc thơ'], ['kich', 'Đọc kịch'], ['nl', 'Đọc nghị luận'], ['tt', 'Đọc văn bản thông tin']];
const NB = 'Nhận biết', TH = 'Thông hiểu', VD = 'Vận dụng';
const VAN_DH = [
{ k: 'truyen', t: 'Chiếc ghế xanh', nguon: 'Văn bản tự soạn cho web.',
  vb: `Ngày nào tan học, tôi cũng thấy bà Năm bán xôi ngồi dưới gốc bàng trước cổng trường. Cạnh gánh xôi lúc nào cũng có một chiếc ghế nhựa xanh bỏ trống. Có lần tôi định ngồi xuống đợi mẹ, bà xua tay:
– Ghế này bà để dành. Con ngồi tạm viên gạch kia nhé.
Tôi hơi giận. Ghế thì trống, vậy mà bà lại tiếc với một đứa học trò.
Mãi đến hôm trời trở gió, tôi mới hiểu. Một chú đi nạng từ đầu phố bước tới, vai áo ướt đẫm mồ hôi. Bà Năm không hỏi han gì, chỉ lấy vạt áo lau mặt ghế rồi đẩy nó ra chỗ có nắng. Chú ngồi xuống, thở ra một hơi thật dài. Bà gói cho chú gói xôi, miệng càm ràm:
– Hôm nay đến muộn thế, xôi nguội cả rồi.
Chú mở gói ra, khói vẫn còn bay.
Tôi đứng nép sau gốc bàng, tự dưng thấy mặt mình nóng ran. Hôm sau, tôi đem một chiếc ghế nhựa đỏ ở nhà đến, đặt cạnh chiếc ghế xanh. Bà Năm nhìn tôi, nhìn chiếc ghế, rồi cười:
– Thế này thì hàng xôi của bà sắp đông khách rồi.`,
  cau: [[NB, 'Xác định ngôi kể của văn bản và nêu dấu hiệu.', 'Văn bản kể theo ngôi thứ nhất. Dấu hiệu: người kể chuyện xưng "tôi" và trực tiếp tham gia vào câu chuyện.'],
    [TH, 'Vì sao lúc đầu nhân vật "tôi" giận bà Năm, về sau lại thấy "mặt mình nóng ran"?', 'Lúc đầu, "tôi" giận vì nghĩ bà Năm tiếc chiếc ghế trống với một đứa học trò. Về sau, khi thấy bà để dành ghế cho chú đi nạng, "tôi" hiểu mình đã trách nhầm. Cảm giác "mặt mình nóng ran" chính là sự xấu hổ của một người biết nhận ra lỗi.', 'Câu hỏi có hai vế, trả lời đủ cả hai.'],
    [TH, 'Chi tiết "Chú mở gói ra, khói vẫn còn bay" cho em hiểu gì về bà Năm?', 'Bà Năm nói xôi đã nguội, nhưng gói xôi vẫn bốc khói. Hóa ra bà đã giữ nóng phần xôi ấy để đợi chú. Lời càm ràm chỉ là cách bà giấu đi sự quan tâm để chú khỏi ngại. Chi tiết cho thấy bà là người nhân hậu, tinh tế, giúp người mà không muốn ai phải mang ơn.', 'Chỗ lời nói trái với việc làm thường là chỗ đáng phân tích nhất.'],
    [TH, 'Hình ảnh chiếc ghế đỏ đặt cạnh chiếc ghế xanh có ý nghĩa gì?', 'Chiếc ghế đỏ là lời xin lỗi không thành lời của "tôi" với bà Năm. Nó còn cho thấy lòng tốt có thể lan từ người này sang người khác: nhìn việc bà làm, "tôi" cũng muốn góp một chỗ ngồi cho người cần. Hai chiếc ghế đứng cạnh nhau làm kết truyện ấm áp, nhiều dư âm.'],
    [VD, 'Bài học có ý nghĩa nhất em rút ra từ văn bản là gì? Trả lời trong 5 đến 7 dòng.', 'Điều em nhớ nhất là đừng vội phán xét khi chưa hiểu chuyện. Nhân vật "tôi" từng cho rằng bà Năm keo kiệt chỉ vì một chiếc ghế trống, trong khi phía sau nó là cả một tấm lòng. Trong đời sống, ta cũng hay nhìn một việc rồi kết luận về cả một con người, và sự vội vàng ấy có thể làm người khác buồn. Em từng nghĩ một bạn cùng lớp lạnh lùng vì bạn ít chào hỏi, sau mới biết bạn nghe kém một bên tai. Lần tới, trước khi trách ai, em sẽ tập hỏi thêm một câu.']] },
{ k: 'truyen', t: 'Phong bì quỹ lớp', nguon: 'Văn bản tự soạn cho web, viết theo lối truyện trinh thám.',
  vb: `Phong bì tiền quỹ kẹp trong cuốn sổ trên bàn cô đã biến mất. Cả lớp quay sang nhìn Khải, vì Khải là người duy nhất ở lại lớp suốt giờ ra chơi.
– Tớ ngủ mà, có biết gì đâu – Khải lắp bắp.
– Ngủ mà mất tiền không hay à? – Lan nói lớn.
Vy, lớp phó, không nói gì. Bạn cúi xuống nhìn nền nhà. Trời mưa từ đầu giờ ra chơi. Từ cửa lớp đến bàn cô có một hàng dấu giày ướt, đi vào rồi lại đi ra. Đôi giày của Khải khô nguyên.
Vy mở cuốn sổ. Giữa hai trang giấy có một vệt phấn xanh. Sáng nay cả lớp chỉ dùng phấn trắng.
– Phấn xanh thì lớp 9B đang dùng để vẽ báo tường – Vy nói chậm rãi. – Mà 9B ở dãy nhà bên kia sân. Người đi từ đó sang đây dưới mưa, lại biết rõ tiền để ở đâu…
Đúng lúc ấy, cô chủ nhiệm bước vào, vai áo còn ướt, ngón tay dính bụi phấn xanh.
– Cô sang giúp 9B trang trí, sực nhớ tiền quỹ để trên bàn nên chạy về cất. Có chuyện gì mà cả lớp im thế?
Không ai trả lời. Một lát sau, Lan đứng dậy, đi xuống cuối lớp, nói khẽ với Khải:
– Tớ xin lỗi.`,
  cau: [[NB, 'Nêu hai dấu hiệu cho thấy văn bản viết theo lối truyện trinh thám.', 'Hai dấu hiệu: có một vụ việc bí ẩn cần tìm lời giải (phong bì tiền quỹ biến mất), và có một nhân vật quan sát manh mối, suy luận để tìm sự thật (Vy).'],
    [NB, 'Liệt kê những manh mối Vy đã tìm ra.', 'Các manh mối: hàng dấu giày ướt đi vào rồi đi ra; đôi giày của Khải khô nguyên; vệt phấn xanh trong cuốn sổ, trong khi sáng nay lớp chỉ dùng phấn trắng.'],
    [TH, 'Từ những manh mối ấy, vì sao có thể kết luận Khải không lấy tiền?', 'Người lấy phong bì đã đi dưới mưa vào lớp nên để lại dấu giày ướt, còn giày của Khải khô, chứng tỏ Khải không ra ngoài. Người đó lại vừa chạm vào phấn xanh, thứ chỉ lớp 9B đang dùng. Cả hai điều đều không khớp với Khải, nên bạn vô can.', 'Dạng câu suy luận: nối từng manh mối với kết luận, đừng chỉ chép lại manh mối.'],
    [TH, 'Dấu chấm lửng trong câu "lại biết rõ tiền để ở đâu…" có tác dụng gì?', 'Dấu chấm lửng cho thấy Vy đã đoán ra người ấy nhưng chưa nói hết câu. Nó tạo khoảng dừng hồi hộp, để người đọc tự nghĩ tiếp, và làm sự xuất hiện của cô chủ nhiệm ngay sau đó thêm bất ngờ.'],
    [TH, 'So sánh cách ứng xử của Vy và Lan khi biết tin mất tiền.', 'Lan vội vàng nghi ngờ và nói lớn trước cả lớp, làm Khải bị tổn thương. Vy bình tĩnh, không kết tội ai mà tìm chứng cứ trước. Tuy vậy, Lan cũng có điểm đáng quý: khi biết mình sai, bạn chủ động xin lỗi.'],
    [VD, 'Em có đồng tình rằng "một lời nghi ngờ vội vàng cũng có thể làm người khác tổn thương" không? Vì sao?', 'Em đồng tình. Khi bị nghi oan trước đám đông, người ta vừa buồn vừa xấu hổ, dù sau đó sự thật được làm rõ thì cảm giác ấy vẫn khó quên. Khải trong truyện chỉ biết lắp bắp vì không ai tin mình. Lời nghi ngờ còn làm bạn bè mất lòng tin vào nhau. Tất nhiên, khi mất đồ ta vẫn cần tìm hiểu, nhưng nên hỏi riêng, xem chứng cứ rồi mới kết luận.']] },
{ k: 'truyen', t: 'Cuộc gọi lúc sáu giờ', nguon: 'Văn bản tự soạn cho web.',
  vb: `Đúng sáu giờ chiều, ông Thuận bấm máy gọi cho con trai. Mắt ông kém, mấy con số trên tờ giấy dán tường đã nhòe.
– Minh à, ăn cơm chưa con?
Đầu dây bên kia im một lúc rồi có tiếng đáp:
– Dạ… con sắp ăn đây ạ. Bố ăn chưa?
Ông cười móm mém. Ông kể chuyện cây khế ra hoa, chuyện con mèo nhà bên đẻ bốn đứa. Bên kia chỉ dạ, thỉnh thoảng hỏi thêm một câu. Cứ thế, chiều nào cũng vậy, suốt hai tháng.
Cuối năm, anh Minh từ xa về thật. Ông Thuận khoe với hàng xóm:
– Thằng này được cái ngày nào cũng nói chuyện với bố.
Anh Minh sững người. Hai tháng nay anh đổi số, bận quá nên chưa kịp báo. Đêm ấy, anh lặng lẽ mở điện thoại của bố, gọi lại vào số vẫn hiện lên mỗi chiều. Một giọng con trai rất trẻ nhấc máy:
– Dạ, bố ạ? Hôm nay bố gọi muộn thế.
Anh Minh không nói được gì. Bên kia chợt hiểu, giọng nhỏ lại:
– Em xin lỗi anh. Em là sinh viên, ở trọ một mình. Bố em mất năm ngoái.`,
  cau: [[NB, 'Truyện được kể theo ngôi thứ mấy? Người kể có xuất hiện trong truyện không?', 'Truyện kể theo ngôi thứ ba. Người kể giấu mình, không xuất hiện như một nhân vật mà gọi tên các nhân vật: ông Thuận, anh Minh.'],
    [NB, 'Tìm các chi tiết cho thấy cậu sinh viên trò chuyện chân thành với ông Thuận.', 'Các chi tiết: "con sắp ăn đây ạ. Bố ăn chưa?", "chỉ dạ, thỉnh thoảng hỏi thêm một câu", "Hôm nay bố gọi muộn thế", và việc cậu nghe máy đều đặn suốt hai tháng.'],
    [TH, 'Tình huống bất ngờ của truyện là gì? Nó có tác dụng ra sao?', 'Bất ngờ ở chỗ người nói chuyện với ông Thuận mỗi chiều không phải con trai ông, mà là một cậu sinh viên xa lạ nhận nhầm cuộc gọi. Tình huống ấy khiến người đọc nhìn lại toàn bộ câu chuyện, làm nổi bật sự ấm áp của người dưng và sự vô tâm không cố ý của người con.'],
    [TH, 'Câu nói cuối "Bố em mất năm ngoái" giúp em hiểu gì về việc làm của cậu sinh viên?', 'Câu nói giải thích vì sao cậu không báo nhầm số. Cậu vừa thương một ông cụ mong con, vừa tìm lại được cảm giác có bố hỏi han. Hai con người cô đơn đã vô tình sưởi ấm cho nhau. Câu nói ngắn, dừng đột ngột, để lại nỗi xúc động lặng lẽ.', 'Câu cuối truyện gần như luôn được hỏi. Đọc kĩ nó hai lần.'],
    [TH, 'Vì sao "Anh Minh không nói được gì"?', 'Anh Minh vừa bất ngờ vừa ân hận. Anh nhận ra bố đã chờ mình mỗi chiều, còn mình thì quên báo số mới, để một người lạ làm thay phần việc của người con. Sự im lặng nói lên nỗi xấu hổ và xúc động lớn hơn lời nói.'],
    [VD, 'Thông điệp nào của truyện có ý nghĩa nhất với em?', 'Với em, thông điệp ý nghĩa nhất là hãy dành thời gian cho người thân khi còn có thể. Ông Thuận không cần quà, ông chỉ cần một người hỏi "bố ăn chưa". Cuộc sống bận rộn dễ làm ta nghĩ "để mai gọi cũng được", mà người già thì không có nhiều ngày mai. Bà ngoại em ở quê cũng hay hỏi bao giờ em về. Tối thứ Bảy này, em sẽ gọi cho bà trước, không đợi bà gọi.']] },
{ k: 'truyen', t: 'Con hạc đá', nguon: 'Văn bản tự soạn cho web, phỏng theo lối truyện truyền kì.',
  vb: `Ở một làng ven sông có người họ Đỗ giữ đền, nhà nghèo mà tính ngay thẳng. Trước đền có con hạc đá, không biết dựng từ bao giờ, ngày nào Đỗ cũng lau sạch bụi.
Năm ấy mất mùa, quan huyện bắt dân nộp gạo gấp đôi. Đỗ giữ sổ của làng. Quan gọi đến, bảo sửa sổ để che số gạo lấy riêng, hứa cho mười nén bạc. Đỗ lắc đầu thưa:
– Tôi ngày nào cũng quét lá trước cửa đền. Tay này mà viết điều dối thì còn quét sao cho sạch.
Quan giận, sai giam Đỗ vào nhà kho sát sông. Đêm ấy nước lên to, nhà kho chìm quá nửa. Bỗng có đôi cánh trắng đáp xuống mái, giọng trong như tiếng khánh:
– Người không để ta vấy bụi suốt hai mươi năm, ta nỡ nào để người chìm trong oan khuất.
Nói rồi cắp cổ áo Đỗ bay qua sông. Sáng ra, dân làng thấy Đỗ nằm ngủ dưới gốc đa. Con hạc đá trước đền vẫn đứng đó, chỉ khác là đôi chân còn ướt, dính bùn sông. Cuốn sổ thật không hiểu sao lại nằm trên bàn quan trên. Quan huyện bị cách chức. Đỗ trở về, sáng sáng vẫn cầm chổi quét lá như cũ.`,
  cau: [[NB, 'Chỉ ra các yếu tố kì ảo trong văn bản.', 'Các yếu tố kì ảo: hạc đá hóa thành chim, biết nói; hạc cắp Đỗ bay qua sông trong đêm lũ; chân hạc đá sáng hôm sau còn ướt và dính bùn; cuốn sổ thật tự nhiên nằm trên bàn quan trên.'],
    [TH, 'Em hiểu câu nói "Tay này mà viết điều dối thì còn quét sao cho sạch" như thế nào?', 'Nghĩa bề mặt: đôi tay đã làm điều gian dối thì không còn xứng đáng quét dọn nơi thờ tự. Nghĩa sâu hơn: người ta có thể giữ sạch một nơi chốn, nhưng trước hết phải giữ sạch lòng mình. Câu nói cho thấy họ Đỗ là người ngay thẳng, coi trọng danh dự hơn tiền bạc.'],
    [TH, 'Chi tiết con hạc đá "đôi chân còn ướt, dính bùn sông" có tác dụng gì?', 'Chi tiết ấy nối thế giới kì ảo với đời thực: không ai thấy hạc bay, nhưng dấu bùn làm người đọc tin rằng chuyện đã xảy ra. Nhờ vậy truyện vừa huyền bí vừa đáng tin, và gửi gắm niềm tin rằng người tốt sẽ được che chở.', 'Hỏi về yếu tố kì ảo thì luôn trả lời thêm: nó gửi gắm mong ước gì.'],
    [TH, 'Kết truyện, họ Đỗ "sáng sáng vẫn cầm chổi quét lá như cũ". Chi tiết này nói gì về nhân vật?', 'Được minh oan, Đỗ không đòi thưởng, không khoe công, cũng không đổi nếp sống. Điều đó cho thấy anh làm điều đúng vì thấy cần làm, không phải để được đền đáp. Sự bình thản ấy khiến nhân vật càng đáng trọng.'],
    [VD, 'Theo em, sống ngay thẳng trong đời sống hôm nay có dễ không? Vì sao?', 'Theo em, sống ngay thẳng không dễ, vì nhiều khi nó làm ta thiệt trước mắt. Họ Đỗ bị giam chỉ vì một lời từ chối. Trong lớp, bạn không cho chép bài cũng có thể bị giận. Nhưng người ngay thẳng được tin cậy lâu dài và ngủ ngon vì không phải che giấu gì. Sẽ không có hạc đá nào bay tới giúp ta, nên khi thấy người dám nói thật, chính ta hãy đứng về phía họ.']] },
{ k: 'truyen', t: 'Điểm mười', nguon: 'Văn bản tự soạn cho web.',
  vb: `Tôi được mười điểm Toán, lần đầu tiên trong đời. Cô đọc tên tôi trước lớp, cả lớp vỗ tay. Thằng Bách ngồi cạnh huých vai: "Ghê thế!". Tôi cười, cẩn thận gấp bài kiểm tra bỏ vào cặp như gấp một tấm giấy khen.
Tối, tôi đem ra xem lại. Câu cuối, dòng thứ ba, tôi viết hai nhân bốn bằng sáu. Tôi nhìn con số sáu ấy rất lâu. Cô chấm sót.
Bố đang treo bài lên tường bếp, vừa treo vừa huýt sáo. Đã lâu lắm rồi tôi mới nghe bố huýt sáo.
– Để mai bố khoe với các bác – bố nói.
Tôi há miệng, rồi lại thôi.
Đêm ấy, con số sáu nằm chình ình giữa trần nhà.
Sáng hôm sau, tôi gỡ bài kiểm tra xuống trước khi bố dậy. Tôi đến trường sớm nửa tiếng, đứng trước cửa phòng giáo viên, tay ướt mồ hôi. Cô đọc xong dòng thứ ba, gạch con số mười, viết lại số chín. Rồi cô ghi thêm mấy chữ bên cạnh.
Chiều về, bố đeo kính, đọc to: "Chín điểm Toán. Mười điểm cho người làm bài." Bố treo bài lên lại chỗ cũ, và huýt sáo to hơn hôm qua.`,
  cau: [[NB, 'Chỉ ra những chi tiết cho thấy sự giằng co trong lòng nhân vật "tôi".', 'Các chi tiết: "Tôi nhìn con số sáu ấy rất lâu"; "Tôi há miệng, rồi lại thôi"; "Đêm ấy, con số sáu nằm chình ình giữa trần nhà"; "tay ướt mồ hôi".'],
    [TH, 'Nêu tác dụng của biện pháp tu từ trong câu "Đêm ấy, con số sáu nằm chình ình giữa trần nhà".', 'Câu văn dùng biện pháp nhân hóa qua cụm từ "nằm chình ình". Con số vô tri như một vật nặng, một ánh nhìn không chịu buông tha, cho thấy "tôi" bị lỗi sai ám ảnh đến mất ngủ. Qua đó, nỗi day dứt của một người trung thực hiện lên cụ thể, thấm thía mà vẫn có chút hài hước.', 'Nêu đủ ba ý: tên và từ ngữ, gợi điều gì, làm câu văn thế nào.'],
    [TH, 'Vì sao "tôi" "há miệng, rồi lại thôi"?', 'Vì "tôi" muốn nói thật nhưng không nỡ làm tắt niềm vui của bố. Đã lâu bố mới huýt sáo, điều đó cho thấy trong nhà từng ít tiếng cười, và điểm mười kia có ý nghĩa với bố biết bao. Sự im lặng ấy là tình thương, đồng thời cũng là phút yếu lòng rất thật.'],
    [TH, 'Em hiểu lời phê "Chín điểm Toán. Mười điểm cho người làm bài" thế nào?', 'Chín điểm là điểm cho kiến thức, vì bài có một lỗi tính. Mười điểm là điểm cho lòng trung thực và sự can đảm nhận lỗi. Lời phê cho thấy cô giáo coi trọng nhân cách học trò, và cô vừa dạy một bài học còn lớn hơn bài toán.'],
    [TH, 'Tiếng huýt sáo của bố xuất hiện hai lần. Cách lặp lại ấy có ý nghĩa gì?', 'Lần đầu, bố huýt sáo vì con được điểm mười. Lần sau, điểm thấp hơn mà bố "huýt sáo to hơn hôm qua", vì bố tự hào về con người của con. Chi tiết lặp lại có thay đổi cho thấy điều làm cha mẹ vui nhất chưa hẳn là điểm số, và làm kết truyện thật ấm.'],
    [VD, 'Nếu là nhân vật "tôi", em sẽ làm gì? Viết 5 đến 7 dòng.', 'Nếu là "tôi", em nghĩ mình cũng sẽ mất ngủ như bạn ấy, và có thể sẽ cần thêm một ngày để đủ can đảm. Nhưng em tin mình sẽ nói với cô. Một điểm mười không thật sẽ làm em chột dạ mỗi lần nhìn lên tường bếp, còn điểm chín thì em được nhìn thẳng. Em cũng sẽ nói trước với bố, vì em mong bố vui vì điều có thật. Nói ra một lỗi nhỏ hôm nay dễ hơn nhiều so với việc giữ nó suốt nhiều năm.']] },
{ k: 'tho', tho: 1, t: 'Lối mòn cũ', nguon: 'Thơ tám chữ tự soạn cho web.',
  vb: `Con đường cũ vẫn nằm im dưới nắng,
Hàng bằng lăng thả tím xuống vai người.
Tôi trở lại, nghe lòng mình yên ắng,
Nghe sân trường còn giữ tiếng ai cười.

Chiếc trống cũ, lá bàng rơi lác đác,
Mỗi hồi vang là một tuổi qua đi.
Tóc thầy tôi theo bụi phấn thêm bạc,
Vẫn đứng đây tiễn từng lớp xuân thì.

Tôi đã đến bao con đường rực rỡ,
Phố thênh thang, đèn sáng suốt đêm dài.
Vẫn mang theo lối mòn xưa, một thuở
Dạy tôi đi những bước vững ngày mai.`,
  cau: [[NB, 'Xác định thể thơ và cách gieo vần ở khổ thứ nhất.', 'Bài thơ viết theo thể thơ tám chữ, vì dòng nào cũng có tám tiếng. Khổ thứ nhất gieo vần chân, vần cách: "nắng" với "ắng" ở dòng 1 và 3, "người" với "cười" ở dòng 2 và 4.'],
    [NB, 'Tìm những hình ảnh gợi ngôi trường cũ.', 'Các hình ảnh: "con đường cũ", "hàng bằng lăng", "sân trường", "chiếc trống cũ", "lá bàng", "tóc thầy", "bụi phấn".'],
    [TH, 'Phân tích tác dụng của biện pháp nhân hóa trong hai dòng thơ đầu.', 'Nhân hóa thể hiện ở "con đường… nằm im" và "hàng bằng lăng thả tím xuống vai người". Con đường, hàng cây hiện lên như những người bạn cũ, lặng lẽ đợi và âu yếm chạm vào vai người trở về. Qua đó, nhà thơ bộc lộ tình cảm gần gũi, thân thương với mái trường. Câu thơ vì thế vừa có màu sắc vừa có tình.'],
    [TH, 'Em hiểu dòng thơ "Mỗi hồi vang là một tuổi qua đi" như thế nào?', 'Nghĩa trực tiếp: mỗi hồi trống trường báo một buổi học, một năm học trôi qua. Nghĩa sâu hơn: tiếng trống như chiếc đồng hồ đếm tuổi trẻ, vang lên thì vui mà ngẫm lại thì tiếc, vì tuổi học trò đi qua rồi không quay lại. Dòng thơ nhắc ta quý những ngày đang có.', 'Đi đủ ba nấc: nghĩa đen, nghĩa sâu, tình cảm.'],
    [TH, 'Hình ảnh "lối mòn xưa" đối lập với hình ảnh nào ở khổ cuối? Sự đối lập ấy nói lên điều gì?', '"Lối mòn xưa" đối lập với "con đường rực rỡ", "phố thênh thang, đèn sáng". Một bên nhỏ bé, mộc mạc, một bên rộng lớn, hào nhoáng. Sự đối lập khẳng định: dù đi xa tới đâu, những bài học đầu đời ở mái trường vẫn là chỗ dựa vững nhất.'],
    [VD, 'Từ bài thơ, em có suy nghĩ gì về tình cảm của mỗi người với mái trường?', 'Bài thơ làm em nghĩ rằng ta thường chỉ thấy mái trường đẹp khi sắp phải xa. Ngày nào cũng đi qua cổng, em chưa từng để ý bác bảo vệ tưới cây từ mấy giờ. Yêu trường không cần điều lớn lao: giữ sạch lớp học, chào thầy cô thật rõ, nhớ một góc sân có kỉ niệm. Năm nay là năm cuối cấp, em muốn chụp lại hàng ghế đá cùng cả nhóm, để sau này có một "lối mòn" mà nhớ.']] },
{ k: 'tho', tho: 1, t: 'Áo mưa của mẹ', nguon: 'Thơ tám chữ tự soạn cho web.',
  vb: `Mẹ đưa con qua những mùa mưa cũ,
Áo ni lông che kín phía con ngồi.
Con ấm quá, tựa lưng và thiu ngủ,
Đâu biết rằng vai mẹ ướt lâu rồi.

Nay con lớn, tự mình đi qua phố,
Gặp cơn mưa chợt nhớ một dáng gầy.
Chiếc áo cũ mẹ gấp vuông còn đó,
Mùi mưa xưa thơm mãi giữa bàn tay.

Con muốn hóa mái hiên vừa đủ rộng,
Để một ngày mẹ ghé lại mà ngồi.
Mưa ngoài ấy cứ rơi đầy lồng lộng,
Bên trong này khô ráo, mẹ con thôi.`,
  cau: [[NB, 'Xác định phương thức biểu đạt chính và nhân vật trữ tình của bài thơ.', 'Phương thức biểu đạt chính là biểu cảm. Nhân vật trữ tình là người con, xưng "con", đang nhớ về mẹ.'],
    [NB, 'Khổ thơ đầu nhắc lại kỉ niệm nào?', 'Khổ đầu nhắc kỉ niệm những ngày mưa mẹ chở con đi, mẹ nhường phần áo mưa che kín cho con, còn vai mẹ bị ướt.'],
    [TH, 'Em cảm nhận gì về người mẹ qua hai dòng: "Con ấm quá, tựa lưng và thiu ngủ, / Đâu biết rằng vai mẹ ướt lâu rồi"?', 'Hai dòng thơ đặt cạnh nhau hai trạng thái trái ngược: con ấm áp, mẹ ướt lạnh. Con ấm chính vì mẹ đã chịu ướt. Người mẹ hi sinh mà không nói ra, để con vô tư ngủ. Hai chữ "đâu biết" còn chứa nỗi ân hận của người con khi hiểu ra muộn màng.', 'Gặp hai hình ảnh trái ngược, hãy gọi tên cả hai rồi nói chúng làm nổi bật điều gì.'],
    [TH, 'Nêu ý nghĩa hình ảnh "mái hiên" ở khổ cuối.', '"Mái hiên" là hình ảnh ẩn dụ cho người con đã trưởng thành, muốn trở thành nơi che chở cho mẹ. Ngày trước mẹ che mưa cho con, nay con mong che mưa cho mẹ. Hình ảnh giản dị, không phô trương, chỉ "vừa đủ rộng" cho hai mẹ con, thể hiện lòng hiếu thảo chân thành.'],
    [TH, 'Mạch cảm xúc của bài thơ thay đổi thế nào qua ba khổ?', 'Khổ một là kỉ niệm quá khứ, khi con còn nhỏ và chưa hiểu. Khổ hai là hiện tại, con lớn, gặp mưa thì nhớ và thương mẹ. Khổ ba là ước mong tương lai, con muốn che chở lại cho mẹ. Cảm xúc đi từ vô tư, tới thấu hiểu, rồi thành mong muốn đáp đền.'],
    [VD, 'Bài thơ gợi cho em suy nghĩ gì về cách thể hiện tình yêu thương với cha mẹ?', 'Bài thơ khiến em nghĩ rằng cha mẹ hay giấu phần vất vả của mình, nên con cái cần tập để ý. Thương cha mẹ không phải đợi tới khi thành đạt mới làm được. Có khi chỉ là hỏi "mẹ có ướt không" sau một chuyến xe, hay rửa bát mà không đợi nhắc. Tuần trước, em mới biết bố hay ăn phần cá có nhiều xương nhất. Từ hôm đó, em gắp cho bố miếng ngon trước.']] },
{ k: 'tho', tho: 1, t: 'Những ngọn đèn', nguon: 'Thơ tự do tự soạn cho web.',
  vb: `Có những ngọn đèn
thức thay cho thành phố
đèn chị quét đường đội trên đầu
đèn trạm xá hắt qua ô cửa
đèn cha tôi
treo đầu xe ba gác
lắc lư một vệt vàng

Tôi lớn lên từ vệt vàng ấy
học chữ từ vệt vàng ấy
và biết
có những mặt trời rất nhỏ
mọc lúc nửa đêm`,
  cau: [[NB, 'Xác định thể thơ và cho biết dấu hiệu.', 'Bài thơ viết theo thể thơ tự do. Dấu hiệu: số tiếng ở các dòng không đều, dòng ngắn dòng dài, không theo luật vần cố định.'],
    [NB, 'Những ngọn đèn nào được nhắc tới trong khổ một?', 'Đèn đội trên đầu của chị quét đường, đèn ở trạm xá, và đèn treo đầu xe ba gác của người cha.'],
    [TH, 'Nêu tác dụng của điệp ngữ trong bài thơ.', 'Từ "đèn" lặp lại ở nhiều dòng, cụm "từ vệt vàng ấy" lặp hai lần. Điệp ngữ làm ánh đèn như nối dài trong đêm, từ người này sang người khác, và nhấn mạnh công lao của người cha: cả tuổi thơ, cả con chữ của con đều được nuôi bằng ánh đèn mưu sinh ấy. Nhịp thơ nhờ đó chậm và tha thiết.'],
    [TH, 'Em hiểu hình ảnh "những mặt trời rất nhỏ / mọc lúc nửa đêm" như thế nào?', 'Đây là ẩn dụ chỉ những ngọn đèn, và rộng hơn là những người lao động âm thầm làm việc ban đêm. Họ nhỏ bé, ít ai để ý, nhưng đem lại hơi ấm và ánh sáng cho người khác như mặt trời. Hình ảnh trái lẽ thường, mặt trời lại mọc lúc nửa đêm, gây ấn tượng mạnh và thể hiện lòng biết ơn, tự hào của người con.', 'Hình ảnh nghe vô lí thường là chỗ hay nhất của bài thơ.'],
    [VD, 'Sau khi đọc bài thơ, em nhìn những người lao động quanh mình khác đi thế nào?', 'Trước đây, em ít để ý ai đã làm cho con đường sạch mỗi sáng. Bài thơ khiến em nhận ra trong lúc mình ngủ, nhiều người vẫn đang thức. Bác bảo vệ khu nhà em trực cả đêm giao thừa để mọi người yên tâm đi chơi. Trân trọng họ có thể bắt đầu bằng một lời chào, buộc túi rác cẩn thận, không để mảnh kính vỡ lẫn vào. Những việc ấy nhỏ, mà người nhận sẽ thấy mình được nhìn thấy.']] },
{ k: 'tho', tho: 1, t: 'Buồn trông cửa bể chiều hôm', nguon: 'Trích "Kiều ở lầu Ngưng Bích", Truyện Kiều, Nguyễn Du.',
  vb: `Buồn trông cửa bể chiều hôm,
Thuyền ai thấp thoáng cánh buồm xa xa?
Buồn trông ngọn nước mới sa,
Hoa trôi man mác biết là về đâu?
Buồn trông nội cỏ rầu rầu,
Chân mây mặt đất một màu xanh xanh.
Buồn trông gió cuốn mặt duềnh,
Ầm ầm tiếng sóng kêu quanh ghế ngồi.`,
  cau: [[NB, 'Xác định thể thơ và phương thức biểu đạt chính.', 'Đoạn thơ viết theo thể lục bát. Phương thức biểu đạt chính là biểu cảm, kết hợp với miêu tả.'],
    [NB, 'Tìm các từ láy trong đoạn thơ.', 'Các từ láy: "thấp thoáng", "xa xa", "man mác", "rầu rầu", "xanh xanh", "ầm ầm".'],
    [TH, 'Phân tích tác dụng của điệp ngữ "buồn trông".', 'Cụm từ "buồn trông" lặp lại bốn lần ở đầu bốn cặp lục bát. Mỗi lần lặp mở ra một cảnh, nhìn đâu Kiều cũng thấy buồn. Điệp ngữ làm nỗi buồn chồng lên nhau, kéo dài như từng lớp sóng, đồng thời tạo âm hưởng trầm buồn, như một điệp khúc cho cả đoạn.'],
    [TH, 'Hình ảnh "hoa trôi man mác" gợi điều gì về số phận nàng Kiều?', 'Cánh hoa mong manh bị dòng nước cuốn đi, không biết "về đâu". Đó là ẩn dụ cho thân phận Kiều: tài sắc mà nhỏ bé, bị cuộc đời đưa đẩy, không tự quyết được tương lai. Câu hỏi tu từ càng làm rõ nỗi lo sợ, hoang mang của nàng.'],
    [TH, 'Bốn cảnh trong đoạn thơ được sắp xếp thế nào? Cách sắp xếp ấy có ý nghĩa gì?', 'Cảnh đi từ xa đến gần (cửa bể, ngọn nước, nội cỏ, rồi sóng ngay quanh ghế ngồi), màu sắc từ nhạt đến đậm, âm thanh từ tĩnh đến động. Nỗi buồn của Kiều cũng tăng dần: từ nhớ quê nhà, lo cho thân phận, tới sợ hãi trước tai họa sắp ập xuống.', 'Đây là ví dụ tiêu biểu của bút pháp tả cảnh ngụ tình.'],
    [VD, 'Nỗi cô đơn của Kiều gợi cho em suy nghĩ gì về việc sẻ chia khi gặp khó khăn?', 'Đọc đoạn thơ, em thấy nỗi buồn đáng sợ nhất khi không có ai để nói. Kiều nhìn đâu cũng thấy buồn vì bên nàng chỉ có trời nước. Ngày nay, nhiều bạn trẻ cũng cô đơn giữa rất nhiều người, vì ngại kể hoặc sợ bị chê yếu đuối. Nói ra không làm vấn đề biến mất, nhưng giúp ta không phải gánh một mình. Vì vậy, em muốn học cả hai việc: dám mở lời khi buồn, và lắng nghe khi bạn mình im lặng khác thường.']] },
{ k: 'tho', tho: 1, t: 'Cảnh ngày xuân', nguon: 'Trích "Cảnh ngày xuân", Truyện Kiều, Nguyễn Du. Bốn dòng đầu và sáu dòng cuối của đoạn trích.',
  vb: `Ngày xuân con én đưa thoi,
Thiều quang chín chục đã ngoài sáu mươi.
Cỏ non xanh tận chân trời,
Cành lê trắng điểm một vài bông hoa.
[…]
Tà tà bóng ngả về tây,
Chị em thơ thẩn dan tay ra về.
Bước dần theo ngọn tiểu khê,
Lần xem phong cảnh có bề thanh thanh.
Nao nao dòng nước uốn quanh,
Dịp cầu nho nhỏ cuối ghềnh bắc ngang.`,
  cau: [[NB, 'Hai dòng thơ đầu cho biết thời điểm nào của mùa xuân?', 'Mùa xuân có chín mươi ngày ("chín chục"), nay "đã ngoài sáu mươi", tức là đã sang tháng thứ ba của mùa xuân, khoảng tiết Thanh minh.'],
    [TH, 'Hình ảnh "con én đưa thoi" gợi cho em điều gì?', 'Chim én bay liệng như chiếc thoi trên khung cửi. Hình ảnh vừa vẽ ra bầu trời xuân nhộn nhịp, vừa gợi thời gian trôi rất nhanh. Vì thế, câu thơ có cả niềm vui lẫn chút tiếc nuối mùa xuân đang qua.'],
    [TH, 'Phân tích vẻ đẹp của hai dòng "Cỏ non xanh tận chân trời, / Cành lê trắng điểm một vài bông hoa".', 'Hai dòng thơ như một bức tranh. Nền là thảm cỏ non xanh trải tới tận chân trời, rộng và đầy sức sống. Trên nền ấy điểm vài bông hoa lê trắng, nhẹ và tinh khôi. Chữ "điểm" làm bức tranh tĩnh như có bàn tay ai vừa chấm bút. Cảnh thoáng đãng, trong trẻo, cho thấy tâm hồn yêu thiên nhiên của Nguyễn Du.', 'Tả tranh trong thơ: nói đủ màu nền, điểm nhấn và từ ngữ đắt.'],
    [TH, 'Cảnh ở sáu dòng cuối khác cảnh ở bốn dòng đầu thế nào?', 'Bốn dòng đầu là buổi sáng mùa xuân tươi sáng, khoáng đạt. Sáu dòng cuối là lúc chiều tà, mọi vật nhỏ lại và lắng xuống: khe nước nhỏ, nhịp cầu "nho nhỏ", dòng nước "nao nao". Cảnh vẫn đẹp nhưng thoáng buồn.'],
    [TH, 'Các từ láy "tà tà", "thanh thanh", "nao nao" có tác dụng gì?', 'Các từ láy vừa tả cảnh chiều nhẹ, êm và chậm, vừa gợi tâm trạng bâng khuâng, lưu luyến của người vừa tan hội. "Nao nao" vốn chỉ lòng người lại dùng cho dòng nước, nên cảnh như mang tâm sự, báo trước điều gì sắp tới.'],
    [VD, 'Theo em, vì sao con người nên có những phút sống chậm giữa thiên nhiên?', 'Chị em Kiều "thơ thẩn", "bước dần", nhờ vậy mới thấy một nhịp cầu nhỏ cũng đẹp. Em nghĩ khi đi chậm, ta nhận ra nhiều điều mà lúc vội không thấy, đầu óc cũng nhẹ lại sau những giờ học căng thẳng. Yêu cảnh vật thì người ta cũng biết giữ gìn hơn. Không cần đi đâu xa, mười phút tắt điện thoại, đi bộ dưới hàng cây trước nhà với em đã là một phút sống chậm.']] },
{ k: 'tho', tho: 1, t: 'Vân Tiên đánh cướp', nguon: 'Trích Truyện Lục Vân Tiên, Nguyễn Đình Chiểu.',
  vb: `Vân Tiên ghé lại bên đàng,
Bẻ cây làm gậy, nhằm làng xông vô.
Kêu rằng: "Bớ đảng hung đồ,
Chớ quen làm thói hồ đồ hại dân."
Phong Lai mặt đỏ phừng phừng:
"Thằng nào dám tới lẫy lừng vào đây.
Trước gây việc dữ tại mầy,
Truyền quân bốn phía phủ vây bịt bùng."
Vân Tiên tả đột hữu xông,
Khác nào Triệu Tử phá vòng Đương Dang.`,
  cau: [[NB, 'Đoạn trích thuộc thể loại nào? Viết theo thể thơ gì?', 'Đoạn trích thuộc thể loại truyện thơ Nôm, viết theo thể lục bát.'],
    [NB, 'Tìm các từ ngữ mang màu sắc Nam Bộ.', 'Các từ ngữ: "bên đàng" (bên đường), "vô" (vào), "bớ" (tiếng gọi), "mầy" (mày).'],
    [TH, 'Các hành động "ghé lại", "bẻ cây làm gậy", "xông vô" cho thấy Vân Tiên là người thế nào?', 'Chuỗi động từ nối nhau nhanh, dứt khoát, cho thấy Vân Tiên thấy việc nghĩa là làm ngay, không tính toán. Chàng chỉ có cành cây trong tay mà dám đối đầu cả đảng cướp. Đó là người dũng cảm, nghĩa hiệp, thương dân.'],
    [TH, 'Giải thích điển tích trong dòng cuối và nêu tác dụng.', 'Triệu Tử là Triệu Vân, tướng thời Tam quốc, từng một mình phá vòng vây quân Tào ở trận Đương Dang (Đương Dương) để cứu con của Lưu Bị. Tác giả so sánh Vân Tiên với Triệu Tử để ca ngợi tài năng và lòng quả cảm của chàng. Điển tích giúp câu thơ ngắn mà gợi được cả một trận đánh, nâng nhân vật lên tầm anh hùng.', 'Trả lời hai phần: chuyện gốc là gì, dùng để nói về ai ở đây.'],
    [TH, 'So sánh lời nói của Vân Tiên và Phong Lai để thấy tính cách hai nhân vật.', 'Vân Tiên gọi đúng tên việc xấu và đứng về phía dân: "Chớ quen làm thói hồ đồ hại dân". Phong Lai thì hống hách, đe dọa, đổ lỗi cho người khác: "Thằng nào…", "Trước gây việc dữ tại mầy". Lời nói ngắn mà đủ phân rõ người chính nghĩa và kẻ hung bạo.'],
    [VD, 'Ngày nay, khi thấy người gặp nạn, học sinh nên làm theo tinh thần Vân Tiên như thế nào?', 'Tinh thần "thấy việc nghĩa thì làm" của Vân Tiên vẫn rất đáng quý, vì một xã hội ai cũng đứng nhìn thì không ai được an toàn. Nhưng học sinh cần giúp người một cách tỉnh táo. Thấy bạn bị bắt nạt, ta có thể lên tiếng, rủ thêm người, báo thầy cô. Gặp chuyện nguy hiểm, hãy gọi người lớn hoặc số khẩn cấp thay vì lao vào một mình. Dũng cảm ngày nay là không làm ngơ, và biết cách giúp cho đúng.']] },
{ k: 'tho', tho: 1, t: 'Nỗi nhớ của người chinh phụ', nguon: 'Trích Chinh phụ ngâm. Nguyên tác chữ Hán của Đặng Trần Côn, bản dịch Nôm hiện hành thường ghi là của Đoàn Thị Điểm.',
  vb: `Lòng này gửi gió đông có tiện?
Nghìn vàng xin gửi đến non Yên.
Non Yên dù chẳng tới miền,
Nhớ chàng thăm thẳm đường lên bằng trời.
Trời thăm thẳm xa vời khôn thấu,
Nỗi nhớ chàng đau đáu nào xong.
Cảnh buồn người thiết tha lòng,
Cành cây sương đượm, tiếng trùng mưa phun.`,
  cau: [[NB, 'Xác định thể thơ và nêu dấu hiệu nhận biết.', 'Đoạn thơ viết theo thể song thất lục bát. Dấu hiệu: cứ hai dòng bảy tiếng lại tới một dòng sáu tiếng và một dòng tám tiếng.'],
    [NB, 'Nhân vật trữ tình là ai? Đang bày tỏ tình cảm gì?', 'Nhân vật trữ tình là người chinh phụ, tức người vợ có chồng đi chiến trận. Nàng bày tỏ nỗi nhớ thương chồng da diết.'],
    [TH, '"Non Yên" gợi điều gì? Vì sao tác giả không nói thẳng nơi người chồng ở?', '"Non Yên" là núi Yên Nhiên, một địa danh xa xôi nơi biên ải trong sử sách Trung Quốc. Đây là cách nói ước lệ, chỉ chung nơi chiến trận rất xa. Không nói rõ địa điểm khiến khoảng cách càng mịt mờ: người vợ thậm chí không biết chồng đang ở đâu.'],
    [TH, 'Chỉ ra và phân tích nghệ thuật điệp trong đoạn thơ.', 'Các từ cuối dòng trước được nhắc lại ở đầu dòng sau: "non Yên… Non Yên", "bằng trời. Trời thăm thẳm"; từ "thăm thẳm", "nhớ chàng" cũng lặp lại. Cách điệp nối tiếp ấy làm câu thơ liền thành chuỗi, như nỗi nhớ dòng này chưa dứt dòng kia đã tới, triền miên không lối ra.', 'Kiểu lặp cuối dòng trước, đầu dòng sau thường gọi là điệp vòng, rất hay gặp trong song thất lục bát.'],
    [TH, 'Các từ láy "thăm thẳm", "đau đáu" diễn tả nỗi nhớ khác nhau thế nào?', '"Thăm thẳm" cho thấy nỗi nhớ có chiều dài, chiều sâu của không gian, xa như đường lên trời. "Đau đáu" cho thấy nỗi nhớ có sức nặng trong lòng, dai dẳng, không yên. Một từ nói độ xa, một từ nói độ đau, ghép lại thành nỗi nhớ vừa mênh mông vừa nhức nhối.'],
    [VD, 'Từ tâm trạng người chinh phụ, em có suy nghĩ gì về giá trị của hòa bình?', 'Đoạn thơ không tả một trận đánh nào, vậy mà em vẫn thấy chiến tranh đáng sợ, vì nó làm những người thương nhau phải xa nhau, sống trong chờ đợi. Phía sau mỗi người lính luôn có một gia đình. Được ăn cơm tối đủ mặt mọi người, với em, là món quà của hòa bình mà em hay quên. Giữ hòa bình bắt đầu từ việc nhỏ: biết ơn người đã hi sinh, và giải quyết mâu thuẫn bằng lời nói chứ không bằng nắm đấm.']] },
];
