// Văn 9, nghị luận văn học: bài mẫu phân tích thơ. Dàn ý và bài viết tự soạn. vb là tác phẩm cổ hoặc thơ tự soạn cho web (ghi ở nguon).
// y: [phần, các ý]; bay: chỗ dễ sai; mau: [tên phần, đoạn văn]; k: vtho bài văn về thơ, vtruyen bài văn về truyện, vdoan đoạn văn
const VAN_VHLOAI = [['vtho', 'Phân tích thơ'], ['vtruyen', 'Phân tích truyện'], ['vdoan', 'Đoạn văn phân tích']];
const VAN_VH = [
{ k: 'vtho', t: 'Qua Đèo Ngang', tg: 'Bà Huyện Thanh Quan', tho: 1, nguon: 'Bà Huyện Thanh Quan, thơ trung đại Việt Nam.',
  vb: `Bước tới Đèo Ngang, bóng xế tà,
Cỏ cây chen đá, lá chen hoa.
Lom khom dưới núi, tiều vài chú,
Lác đác bên sông, chợ mấy nhà.
Nhớ nước đau lòng con quốc quốc,
Thương nhà mỏi miệng cái gia gia.
Dừng chân đứng lại trời, non, nước,
Một mảnh tình riêng ta với ta.`,
  d: 'Viết bài văn nghị luận phân tích bài thơ "Qua Đèo Ngang" của Bà Huyện Thanh Quan.',
  bay: 'Dễ tả lại cảnh đèo mà quên **nỗi lòng** người đứng trên đèo. Cảnh vắng đến đâu, người cô đơn đến đó.',
  y: [['Mở bài', ['Giới thiệu tác giả, bài thơ.', 'Nêu ý chung: cảnh đèo lúc chiều vắng lặng và nỗi buồn nhớ nước, thương nhà.']],
    ['Cảnh đèo lúc chiều tà (bốn câu đầu)', ['"Bóng xế tà": thời điểm gợi buồn, người đi xa dễ nhớ nhà.', 'Điệp từ "chen": cây cỏ um tùm, hoang sơ.', 'Đảo ngữ "lom khom", "lác đác" cùng "vài", "mấy": có người mà càng thêm vắng.']],
    ['Nỗi lòng của nhà thơ (bốn câu cuối)', ['Chơi chữ đồng âm "quốc quốc", "gia gia": nghe tiếng chim ra nỗi nhớ nước, thương nhà.', '"Trời, non, nước" rộng lớn đặt cạnh "một mảnh tình riêng" nhỏ bé.', '"Ta với ta": chỉ có mình đối diện với mình.']],
    ['Đánh giá nghệ thuật', ['Thể thất ngôn bát cú, đối chỉnh ở câu 3 và 4, câu 5 và 6.', 'Tả cảnh ngụ tình, lời thơ trang nhã.']],
    ['Kết bài', ['Khẳng định giá trị bài thơ.', 'Cảm nghĩ của em.']]],
  mau: [['Mở bài', 'Có những bài thơ tả cảnh mà đọc xong, ta nhớ người đứng trong cảnh nhiều hơn nhớ cảnh. "Qua Đèo Ngang" của Bà Huyện Thanh Quan là một bài như thế. Trên con đường xa nhà, dừng lại ở đỉnh đèo lúc chiều xuống, nữ sĩ đã ghi lại một bức tranh thiên nhiên hoang vắng, và qua đó gửi gắm nỗi nhớ nước, thương nhà lặng lẽ mà thấm thía.'],
    ['Cảnh đèo lúc chiều tà', 'Bốn câu thơ đầu mở ra khung cảnh Đèo Ngang. Thời gian là lúc "bóng xế tà", khi nắng sắp tắt, người đi đường dễ thấy lòng chùng xuống. Cảnh vật hiện ra thật rậm rạp: "Cỏ cây chen đá, lá chen hoa". Chữ "chen" lặp lại hai lần khiến ta hình dung cỏ cây, đá núi, hoa lá phải lấn nhau mà sống, không có bàn tay người chăm sóc. Giữa chốn hoang sơ ấy, nhà thơ đưa mắt tìm bóng người: "Lom khom dưới núi, tiều vài chú, / Lác đác bên sông, chợ mấy nhà". Hai từ láy "lom khom", "lác đác" được đảo lên đầu câu, làm hiện ngay trước mắt dáng người nhỏ bé và vẻ thưa thớt của mấy nếp nhà. Từ "vài", "mấy" lại càng làm con số ít đi. Thì ra có người đấy, mà người chỉ là vài chấm nhỏ, ở tận dưới núi, tận bên sông. Sự sống xa xôi ấy không làm cảnh bớt vắng, trái lại khiến người đứng trên đèo thấy mình trơ trọi hơn.'],
    ['Nỗi lòng của nhà thơ', 'Từ cảnh nhìn thấy, bài thơ chuyển sang âm thanh nghe thấy. Trong chiều vắng vọng lên tiếng chim: "Nhớ nước đau lòng con quốc quốc, / Thương nhà mỏi miệng cái gia gia". "Quốc" gợi nghĩa là nước, "gia" gợi nghĩa là nhà. Cách chơi chữ đồng âm khéo đến mức ta khó phân biệt đâu là tiếng chim, đâu là tiếng lòng. Chim kêu đến "mỏi miệng" hay chính nỗi nhớ trong người đã kéo dài không dứt? Hai câu kết đưa nỗi buồn lên cao nhất. "Dừng chân đứng lại trời, non, nước": ba sự vật lớn lao được ngắt rời ra, mở không gian về mọi phía. Giữa cái mênh mông ấy chỉ có "một mảnh tình riêng ta với ta". Đem "một mảnh" nhỏ nhoi đặt trước đất trời bao la, nhà thơ làm ta cảm thấy rõ sự cô đơn. "Ta với ta" tưởng là hai mà thật ra chỉ có một: người lữ khách không có ai để sẻ chia, đành tự nói với chính mình.'],
    ['Đánh giá nghệ thuật', 'Sức lay động của bài thơ đến từ cách nói rất kiệm lời. Bài viết theo thể thất ngôn bát cú, các cặp câu đối nhau chặt chẽ, giọng điệu trầm buồn mà vẫn trang nhã. Bà Huyện Thanh Quan không hề kể lể mình buồn ra sao. Bà chỉ đặt cảnh hoang vắng, tiếng chim, trời đất bao la cạnh nhau, rồi để nỗi buồn tự thấm ra.'],
    ['Kết bài', '"Qua Đèo Ngang" vì thế không chỉ là bức tranh về một ngọn đèo. Đó còn là tâm sự của một con người nặng lòng với quê nhà, đất nước. Đọc bài thơ, em hiểu rằng nỗi nhớ nhà đôi khi không cần nước mắt, chỉ cần một người đứng lặng giữa chiều, nghe chim kêu và nghĩ về nơi mình đã đi qua.']] },

{ k: 'vtho', t: 'Câu cá mùa thu (Thu điếu)', tg: 'Nguyễn Khuyến', tho: 1, nguon: 'Nguyễn Khuyến, thơ Nôm.',
  vb: `Ao thu lạnh lẽo nước trong veo,
Một chiếc thuyền câu bé tẻo teo.
Sóng biếc theo làn hơi gợn tí,
Lá vàng trước gió khẽ đưa vèo.
Tầng mây lơ lửng trời xanh ngắt,
Ngõ trúc quanh co khách vắng teo.
Tựa gối buông cần lâu chẳng được,
Cá đâu đớp động dưới chân bèo.`,
  d: 'Viết bài văn nghị luận phân tích bài thơ "Câu cá mùa thu" của Nguyễn Khuyến.',
  bay: 'Đừng chỉ khen "cảnh đẹp". Hãy chỉ ra cảnh **nhỏ, trong, tĩnh** qua từng từ, rồi hỏi: vì sao người câu cá không để ý đến cá?',
  y: [['Mở bài', ['Nguyễn Khuyến và chùm thơ thu.', 'Ý chung: mùa thu làng quê trong trẻo, tĩnh lặng; tâm trạng kín đáo của nhà thơ.']],
    ['Bức tranh mùa thu (sáu câu đầu)', ['Ao nhỏ, thuyền nhỏ: "trong veo", "bé tẻo teo".', 'Chuyển động rất khẽ: "hơi gợn tí", "khẽ đưa vèo".', 'Nhìn lên trời "xanh ngắt", nhìn ra ngõ "vắng teo".', 'Vần "eo": gợi sự thu nhỏ, khép lại.']],
    ['Người câu cá (hai câu cuối)', ['Tư thế "tựa gối buông cần": ngồi rất lâu.', 'Một tiếng cá đớp động càng làm rõ cái tĩnh.', 'Câu cá mà lòng để nơi khác: nỗi niềm trước thời cuộc.']],
    ['Đánh giá nghệ thuật', ['Ngôn ngữ thuần Việt, giản dị.', 'Lấy động tả tĩnh.']],
    ['Kết bài', ['Giá trị bài thơ và cảm nghĩ.']]],
  mau: [['Mở bài', 'Nhắc đến mùa thu trong thơ Việt Nam, khó ai quên được Nguyễn Khuyến với ba bài "Thu điếu", "Thu vịnh", "Thu ẩm". Trong đó, "Câu cá mùa thu" (Thu điếu) hiện lên như một bức tranh làng quê nhỏ nhắn, trong trẻo và vô cùng yên tĩnh. Ẩn sau mặt nước phẳng lặng của ao thu là tấm lòng của một nhà nho yêu quê hương và mang nhiều nỗi niềm khó nói.'],
    ['Bức tranh mùa thu', 'Bài thơ bắt đầu từ một chiếc ao: "Ao thu lạnh lẽo nước trong veo, / Một chiếc thuyền câu bé tẻo teo". Hai chữ "trong veo" vừa tả làn nước nhìn thấu đáy, vừa gợi cái mát lạnh sạch sẽ của tiết thu. Ao đã nhỏ, thuyền lại càng nhỏ, từ láy "tẻo teo" khiến con thuyền như một chiếc lá đậu trên mặt nước. Trong khung cảnh xinh xắn ấy, mọi chuyển động đều nhẹ hết mức: sóng chỉ "hơi gợn tí", lá chỉ "khẽ đưa vèo". Phải ngồi thật yên, nhìn thật lâu, người ta mới nhận ra một gợn sóng mỏng và một chiếc lá vừa rơi. Cái động ở đây không phá vỡ sự tĩnh lặng mà làm cho nó rõ hơn.'],
    ['Từ trời cao về ngõ nhỏ', 'Từ mặt ao, ánh mắt nhà thơ đưa lên cao rồi trở về mặt đất: "Tầng mây lơ lửng trời xanh ngắt, / Ngõ trúc quanh co khách vắng teo". "Xanh ngắt" là màu xanh thăm thẳm, không gợn chút gì khác. Mây không trôi mà "lơ lửng", như cũng đang dừng lại. Ngõ trúc quanh co là nét quen thuộc của làng quê Bắc Bộ, vậy mà "vắng teo", không một bóng khách. Cảnh đẹp nhưng lạnh và vắng. Vần "eo" đi suốt bài thơ, từ "veo", "teo", "vèo" đến "bèo", tạo cảm giác không gian mỗi lúc một thu nhỏ, khép lại quanh một con người đang ngồi một mình.'],
    ['Người câu cá', 'Đến hai câu cuối, con người ấy mới xuất hiện: "Tựa gối buông cần lâu chẳng được, / Cá đâu đớp động dưới chân bèo". Tư thế "tựa gối" cho thấy ông đã ngồi rất lâu, gần như bất động. Câu cá mà chẳng bận lòng được hay không, đến khi cá đớp mồi mới chợt nghe, lại nghe mơ hồ "cá đâu". Hình như ông đi câu chỉ để có một chỗ ngồi yên mà nghĩ. Nguyễn Khuyến từng đỗ đầu ba kì thi, rồi cáo quan về quê khi đất nước rơi vào tay thực dân Pháp. Đặt bài thơ vào hoàn cảnh ấy, ta hiểu vì sao cảnh thu lại lạnh và vắng đến thế. Cái tĩnh bên ngoài là nơi trú của một nỗi buồn không tĩnh chút nào bên trong.'],
    ['Đánh giá nghệ thuật', 'Bài thơ viết theo thể thất ngôn bát cú, vốn nhiều quy định chặt chẽ, mà lời lẽ vẫn tự nhiên như tiếng nói hằng ngày. Nhà thơ không mượn những hình ảnh sang trọng của thơ cổ. Ông chỉ dùng ao, thuyền, lá, ngõ trúc, chân bèo, những thứ ngày nào người làng cũng gặp. Nghệ thuật lấy động tả tĩnh được dùng rất khéo, nhất là tiếng cá đớp ở câu cuối: một tiếng động nhỏ vang lên khiến cả ao thu như im hơn.'],
    ['Kết bài', '"Câu cá mùa thu" giúp em nhận ra vẻ đẹp không nhất thiết phải rực rỡ. Một mặt ao, một chiếc lá cũng đủ thành thơ khi được nhìn bằng đôi mắt yêu quê. Và phía sau vẻ yên bình ấy, em còn gặp một con người đáng trọng, dù đã rời chốn quan trường vẫn không thôi nghĩ về đất nước.']] },

{ k: 'vtho', t: 'Bạn đến chơi nhà', tg: 'Nguyễn Khuyến', tho: 1, nguon: 'Nguyễn Khuyến, thơ Nôm.',
  vb: `Đã bấy lâu nay, bác tới nhà,
Trẻ thời đi vắng, chợ thời xa.
Ao sâu nước cả, khôn chài cá,
Vườn rộng rào thưa, khó đuổi gà.
Cải chửa ra cây, cà mới nụ,
Bầu vừa rụng rốn, mướp đương hoa.
Đầu trò tiếp khách, trầu không có,
Bác đến chơi đây, ta với ta!`,
  d: 'Viết bài văn nghị luận phân tích bài thơ "Bạn đến chơi nhà" của Nguyễn Khuyến để làm rõ tình bạn đẹp và giọng thơ hóm hỉnh của tác giả.',
  bay: 'Đề có **hai ý**: tình bạn và giọng hóm hỉnh. Nhiều bạn chỉ viết ý đầu.',
  y: [['Mở bài', ['Đề tài tình bạn, giới thiệu bài thơ.', 'Nêu hai ý của đề.']],
    ['Lời chào mừng (câu 1)', ['"Đã bấy lâu nay": lâu lắm mới gặp.', 'Xưng hô "bác": thân mà kính.']],
    ['Cái khó khi tiếp bạn (câu 2 đến câu 7)', ['Không có ai sai đi chợ.', 'Cá, gà có mà không bắt được.', 'Rau quả đều chưa tới lúc ăn.', 'Đến miếng trầu cũng không.', 'Nói quá theo bậc thang: thiếu dần cho tới hết.']],
    ['Tình bạn (câu 8)', ['"Ta với ta": hai người mà như một.', 'So với "ta với ta" trong "Qua Đèo Ngang".']],
    ['Đánh giá nghệ thuật, kết bài', ['Lời thơ như nói chuyện, phá cách ở bố cục.', 'Bài học về tình bạn.']]],
  mau: [['Mở bài', 'Khi có khách quý, người ta thường lo mâm cao cỗ đầy. Nguyễn Khuyến thì khác. Trong "Bạn đến chơi nhà", ông đón bạn bằng một danh sách dài những thứ không có, và chính từ danh sách ấy, tình bạn chân thành hiện ra, cùng một nụ cười thật hóm.'],
    ['Lời chào mừng', 'Câu thơ mở đầu tự nhiên như một lời reo ngoài ngõ: "Đã bấy lâu nay, bác tới nhà". "Bấy lâu nay" cho biết đôi bạn xa nhau đã lâu, nên cuộc gặp càng đáng quý. Cách gọi "bác" vừa thân mật vừa tôn trọng, đúng giọng của hai người bạn già. Nghe lời chào ấy, người đọc đoán sẽ có một bữa tiệc linh đình.'],
    ['Cái khó khi tiếp bạn', 'Thế nhưng, liền sau đó là sáu câu thơ toàn chuyện thiếu. Muốn đi chợ thì "trẻ thời đi vắng, chợ thời xa". Muốn có món ngon trong nhà cũng không xong: ao thì sâu, nước thì lớn, không chài được cá; vườn thì rộng, rào thì thưa, không đuổi được gà. Hạ xuống bữa cơm rau cũng chẳng được: "Cải chửa ra cây, cà mới nụ, / Bầu vừa rụng rốn, mướp đương hoa". Cái hài nằm ở chỗ thứ gì cũng có mà thứ gì cũng chưa dùng được. Nhà thơ cứ hạ dần, từ cá, gà xuống rau, rồi tới thứ nhỏ nhất: "Đầu trò tiếp khách, trầu không có". Ngày xưa, miếng trầu là lời chào tối thiểu. Một nhà có ao, có vườn mà không có nổi miếng trầu thì hẳn là nhà thơ đang nói quá lên cho vui.'],
    ['Nụ cười và cuộc sống làng quê', 'Nhưng đọc kĩ, ta thấy sau lời than nghèo là một khu vườn đầy sức sống: ao đầy nước, cải đang lớn, cà đang ra nụ, mướp đang trổ hoa. Người viết được những câu như vậy phải yêu mảnh vườn của mình lắm. Ông không xấu hổ vì sự thanh bần, cũng không giấu bạn. Chỉ với người thật thân, người ta mới có thể vừa cười vừa nói: nhà tôi chẳng có gì đâu bác ạ.'],
    ['Tình bạn', 'Mọi thứ đã thiếu đến tận cùng, câu thơ cuối bỗng làm đầy lại tất cả: "Bác đến chơi đây, ta với ta!". Hai chữ "ta" ở đây, một là chủ, một là khách, nhưng đã hòa làm một. Cũng cụm từ "ta với ta", trong "Qua Đèo Ngang" của Bà Huyện Thanh Quan, đó là một người lẻ loi đối diện chính mình. Còn ở đây, đó là hai người hiểu nhau đến mức không cần gì ở giữa nữa. Hóa ra sáu câu kể thiếu chỉ để chuẩn bị cho một điều có: có bạn, thế là đủ.'],
    ['Đánh giá, kết bài', 'Bài thơ dùng thể thất ngôn bát cú nhưng lời lẽ như đang trò chuyện. Phần kể thiếu kéo tới tận câu bảy, rồi chỉ một câu cuối lật lại tất cả, tạo nên sự bất ngờ rất duyên. Ngày nay, khi có bạn đo tình thân bằng món quà, bữa tiệc, bài thơ nhắc em một điều giản dị: người bạn thật sự là người mà mình có thể đón ở cửa với hai bàn tay không, mà cả hai vẫn thấy vui.']] },

{ k: 'vtho', t: 'Thương vợ', tg: 'Trần Tế Xương', tho: 1, nguon: 'Trần Tế Xương (Tú Xương), thơ Nôm.',
  vb: `Quanh năm buôn bán ở mom sông,
Nuôi đủ năm con với một chồng.
Lặn lội thân cò khi quãng vắng,
Eo sèo mặt nước buổi đò đông.
Một duyên hai nợ, âu đành phận,
Năm nắng mười mưa, dám quản công.
Cha mẹ thói đời ăn ở bạc,
Có chồng hờ hững cũng như không!`,
  d: 'Viết bài văn nghị luận phân tích bài thơ "Thương vợ" của Trần Tế Xương để thấy hình ảnh bà Tú và tấm lòng của nhà thơ.',
  bay: 'Bài có **hai nhân vật**: bà Tú vất vả và ông Tú biết ơn, tự trách. Viết thiếu ông Tú là mất nửa bài.',
  y: [['Mở bài', ['Tú Xương và đề tài viết về vợ.', 'Hai ý: bà Tú đảm đang, ông Tú thương và tự trách.']],
    ['Hình ảnh bà Tú', ['Công việc "quanh năm", chỗ làm "mom sông" chênh vênh.', '"Năm con với một chồng": đếm chồng ngang với con, gánh nặng.', '"Lặn lội thân cò", "eo sèo mặt nước": vất vả, một mình.', '"Một duyên hai nợ", "năm nắng mười mưa": nhẫn nại, không kể công.']],
    ['Tấm lòng ông Tú', ['Nhìn thấy từng nỗi khổ của vợ tức là đã thương.', 'Tự coi mình là món nợ, tự chửi "thói đời" và sự "hờ hững" của mình.']],
    ['Đánh giá nghệ thuật', ['Vận dụng hình ảnh con cò trong ca dao, thành ngữ.', 'Giọng vừa hóm hỉnh vừa xót xa.']],
    ['Kết bài', ['Giá trị bài thơ, liên hệ tới việc biết nhìn thấy sự vất vả của người thân.']]],
  mau: [['Mở bài', 'Trong thơ xưa, người vợ hiếm khi được chồng viết tặng lúc còn sống. Tú Xương là một ngoại lệ đáng quý. Bài thơ "Thương vợ" của ông vừa vẽ chân dung bà Tú tần tảo, chịu thương chịu khó, vừa để lộ tấm lòng của một người chồng biết ơn vợ và biết trách mình.'],
    ['Bà Tú với gánh nặng mưu sinh', 'Hai câu đầu giới thiệu công việc của bà Tú: "Quanh năm buôn bán ở mom sông, / Nuôi đủ năm con với một chồng". "Quanh năm" là không có ngày nghỉ. "Mom sông" là dải đất nhô ra phía nước, chênh vênh, gợi sự bấp bênh của việc kiếm sống. Câu thứ hai có cách đếm rất lạ: năm con rồi đến "một chồng". Ông Tú tự đặt mình xuống cuối hàng, ngang với lũ con, như thêm một miệng ăn. Chữ "đủ" nghe nhẹ mà chứa bao nhiêu cố gắng: không thừa, nhưng cũng không để ai phải thiếu.'],
    ['Thân cò nơi quãng vắng', 'Hai câu tiếp theo tả kĩ nỗi vất vả ấy. Tú Xương mượn con cò của ca dao, hình ảnh quen thuộc để nói về người phụ nữ lam lũ, rồi viết thành "thân cò", nghe như cả một phận người. Từ "lặn lội" đảo lên đầu câu làm hiện ra bước chân nhọc nhằn lúc đường vắng, còn "eo sèo" gợi tiếng mặc cả, chen lấn khi đò đông. Lúc vắng thì nguy hiểm, lúc đông thì xô bồ, chẳng lúc nào bà được nhẹ lòng. Vậy mà bà không than: "Một duyên hai nợ, âu đành phận, / Năm nắng mười mưa, dám quản công". Các con số một, hai, năm, mười tăng dần như nỗi khổ cứ chồng lên, còn "âu đành", "dám quản" cho thấy bà lặng lẽ nhận hết về mình.'],
    ['Tấm lòng ông Tú', 'Bà Tú không kể, vậy ai đã kể? Chính là ông Tú. Một người phải thương vợ lắm mới nhìn ra chỗ bà đứng chênh vênh thế nào, buổi đò nào đông, quãng đường nào vắng. Tình thương ấy đi cùng với nỗi ân hận. Hai câu cuối, ông thay vợ buông một tiếng chửi: "Cha mẹ thói đời ăn ở bạc, / Có chồng hờ hững cũng như không!". Ông trách đời bạc bẽo, rồi trách luôn mình là ông chồng hờ hững. Nhưng người thật sự hờ hững thì đâu biết tự trách. Lời tự mắng ấy hóa ra lại là lời thương sâu nhất trong bài.'],
    ['Đánh giá nghệ thuật', 'Thành công của bài thơ là đưa được lời ăn tiếng nói hằng ngày vào khuôn khổ chặt chẽ của thơ Đường luật. Những thành ngữ như "năm nắng mười mưa", hình ảnh con cò trong ca dao, cả tiếng chửi đời thường đều có mặt mà không hề gượng. Giọng thơ vừa có nét cười của một người hay tự giễu, vừa có vị đắng của người thấy mình bất lực trước nỗi khổ của vợ.'],
    ['Kết bài', '"Thương vợ" là bức chân dung đẹp về người phụ nữ Việt Nam và cũng là lời thú nhận chân thành của một người chồng. Đọc bài thơ, em nghĩ đến mẹ mình, người cũng đang "nuôi đủ" cả nhà mà ít khi nhắc tới. Có lẽ biết ơn bắt đầu từ một việc nhỏ như Tú Xương đã làm: chịu nhìn cho rõ sự vất vả của người thân.']] },

{ k: 'vtho', t: 'Cảnh khuya', tg: 'Hồ Chí Minh', tho: 1, nguon: 'Hồ Chí Minh, 1947.',
  vb: `Tiếng suối trong như tiếng hát xa,
Trăng lồng cổ thụ bóng lồng hoa.
Cảnh khuya như vẽ người chưa ngủ,
Chưa ngủ vì lo nỗi nước nhà.`,
  d: 'Viết bài văn nghị luận phân tích bài thơ "Cảnh khuya" của Hồ Chí Minh.',
  bay: 'Bài chỉ có bốn câu. Đừng viết hai dòng rồi hết ý: mỗi câu hãy dừng lại ở **một từ** đáng giá nhất.',
  y: [['Mở bài', ['Hoàn cảnh: năm 1947, chiến khu Việt Bắc.', 'Ý chung: tình yêu thiên nhiên hòa với lòng yêu nước.']],
    ['Cảnh đêm trăng (hai câu đầu)', ['So sánh tiếng suối với tiếng hát: thiên nhiên gần gũi, có hơi ấm con người.', 'Điệp từ "lồng": ánh trăng, cây, hoa đan vào nhau nhiều tầng.']],
    ['Người chưa ngủ (hai câu cuối)', ['"Như vẽ": lời trầm trồ trước cái đẹp.', 'Điệp ngữ "chưa ngủ" nối hai câu, bất ngờ mở ra lí do thật: lo việc nước.', 'Người nghệ sĩ và người chiến sĩ trong một con người.']],
    ['Đánh giá nghệ thuật', ['Thể thất ngôn tứ tuyệt, vừa cổ điển vừa hiện đại.']], ['Kết bài', ['Cảm nghĩ, bài học.']]],
  mau: [['Mở bài', 'Năm 1947, giữa núi rừng Việt Bắc, cuộc kháng chiến chống Pháp đang ở những ngày gian khó. Trong một đêm không ngủ ở chiến khu, Bác Hồ viết "Cảnh khuya". Bài thơ chỉ có bốn câu mà chứa được cả một đêm trăng đẹp lẫn nỗi lo lớn của người đứng đầu đất nước.'],
    ['Cảnh đêm trăng', 'Bài thơ bắt đầu bằng âm thanh: "Tiếng suối trong như tiếng hát xa". Đêm phải rất yên thì tiếng suối mới vọng tới rõ như thế. Thơ xưa hay ví tiếng người với âm thanh của thiên nhiên, còn ở đây Bác lại ví tiếng suối với tiếng hát của con người. Nhờ vậy, rừng khuya không hoang lạnh mà gần gũi, như có ai đang cất giọng ở phía xa. Câu thứ hai chuyển sang hình ảnh: "Trăng lồng cổ thụ bóng lồng hoa". Chữ "lồng" lặp lại hai lần, cho thấy ánh trăng xuyên qua vòm cây, bóng cây lại in lên những khóm hoa. Cảnh có tầng cao, tầng thấp, có chỗ sáng, chỗ tối, tất cả đan cài, quấn quýt. Chỉ với hai màu sáng tối mà bức tranh vẫn lung linh.'],
    ['Người chưa ngủ', 'Trước vẻ đẹp ấy, nhà thơ thốt lên: "Cảnh khuya như vẽ người chưa ngủ". Đọc đến đây, ta nghĩ người chưa ngủ vì mải ngắm trăng. Điều đó đúng, nhưng chưa đủ. Câu cuối mở ra một lí do sâu hơn: "Chưa ngủ vì lo nỗi nước nhà". Hai chữ "chưa ngủ" ở cuối câu ba được nhắc lại ngay đầu câu bốn, như một bản lề. Một bên cánh cửa là trăng, suối, hoa. Bên kia là vận nước. Ta chợt hiểu Người thức không phải để ngắm cảnh, mà vì thức lo việc nước nên mới gặp được cảnh đẹp của đêm khuya.'],
    ['Vẻ đẹp tâm hồn Bác', 'Điều làm em xúc động là hai tình cảm ấy không hề chống nhau. Nỗi lo không làm Bác khép lòng trước thiên nhiên, và cảnh đẹp cũng không khiến Bác quên việc nước. Chỉ một tâm hồn rất rộng và rất bình tĩnh mới có thể nghe ra tiếng hát trong tiếng suối giữa những ngày gian khổ. Trong con người ấy, nhà thơ và người chiến sĩ là một.'],
    ['Đánh giá nghệ thuật', 'Bài thơ viết theo thể thất ngôn tứ tuyệt, có trăng, có suối, có hoa như thơ cổ. Nhưng nhân vật trữ tình không tìm đến thiên nhiên để lánh đời, mà đang gánh vác việc đời. Cách so sánh mới mẻ, phép điệp khéo léo cùng lời thơ giản dị làm bốn câu thơ đọc một lần là nhớ.'],
    ['Kết bài', '"Cảnh khuya" cho em thấy yêu nước không phải điều gì khô khan. Người yêu nước cũng là người biết dừng lại trước một vầng trăng. Mỗi lần đọc bài thơ, em lại hình dung ra ngọn đèn nhỏ giữa rừng đêm, nơi có một người vẫn thức, vừa nghe suối chảy vừa nghĩ cho ngày mai của cả dân tộc.']] },

{ k: 'vtho', t: 'Tám câu cuối "Kiều ở lầu Ngưng Bích"', tg: 'Nguyễn Du', tho: 1, nguon: 'Trích Truyện Kiều, Nguyễn Du.',
  vb: `Buồn trông cửa bể chiều hôm,
Thuyền ai thấp thoáng cánh buồm xa xa?
Buồn trông ngọn nước mới sa,
Hoa trôi man mác biết là về đâu?
Buồn trông nội cỏ dàu dàu,
Chân mây mặt đất một màu xanh xanh.
Buồn trông gió cuốn mặt ghềnh,
Ầm ầm tiếng sóng kêu quanh ghế ngồi.`,
  d: 'Viết bài văn nghị luận phân tích tâm trạng của Thúy Kiều trong tám câu thơ cuối đoạn trích "Kiều ở lầu Ngưng Bích" (Truyện Kiều, Nguyễn Du).',
  bay: 'Bốn cảnh là **bốn nỗi lo khác nhau**, tăng dần. Đừng viết cảnh nào cũng "thể hiện nỗi buồn của Kiều".',
  y: [['Mở bài', ['Nguyễn Du, vị trí đoạn trích: Kiều bị giam lỏng ở lầu Ngưng Bích.', 'Tám câu cuối: tâm trạng buồn lo qua cảnh vật.']],
    ['Cánh buồm xa (câu 1, 2)', ['Nhớ nhà, mong ngày về mà mờ mịt.']],
    ['Hoa trôi (câu 3, 4)', ['Thân phận trôi nổi, không tự quyết.']],
    ['Nội cỏ (câu 5, 6)', ['Cuộc sống tẻ nhạt, héo úa, không lối ra.']],
    ['Gió và sóng (câu 7, 8)', ['Nỗi sợ trước tai họa sắp ập tới.']],
    ['Đánh giá nghệ thuật', ['Điệp ngữ "buồn trông" bốn lần.', 'Từ láy; cảnh từ xa đến gần, từ tĩnh đến động.', 'Tả cảnh ngụ tình.']], ['Kết bài', ['Tấm lòng thương người của Nguyễn Du.']]],
  mau: [['Mở bài', 'Nguyễn Du có một biệt tài là tả cảnh mà thành ra tả lòng người. Tám câu cuối đoạn trích "Kiều ở lầu Ngưng Bích" là minh chứng rõ nhất. Bị Tú Bà lừa và giam lỏng nơi lầu cao, Thúy Kiều nhìn ra bốn phía, và ở phía nào nàng cũng chỉ gặp lại nỗi buồn lo của chính mình.'],
    ['Cánh buồm nơi cửa bể', 'Cảnh đầu tiên là biển lúc chiều: "Buồn trông cửa bể chiều hôm, / Thuyền ai thấp thoáng cánh buồm xa xa?". Chiều hôm là lúc mọi người trở về nhà, còn Kiều thì không. Cánh buồm khi ẩn khi hiện phía chân trời giống như hi vọng đoàn tụ của nàng, có đấy mà không với tới. Hai chữ "thuyền ai" nghe thật tủi: trên biển rộng vẫn có người đi về, chỉ không có con thuyền nào dành cho mình.'],
    ['Cánh hoa giữa dòng', 'Ánh mắt nàng hạ xuống gần hơn: "Buồn trông ngọn nước mới sa, / Hoa trôi man mác biết là về đâu?". Dòng nước vừa đổ xuống còn đang mạnh, cánh hoa mỏng manh bị cuốn đi, không tự chọn được bến. Kiều nhìn hoa mà thấy phận mình: mới hôm nào còn sống êm đềm trong nhà, nay đã bị đẩy vào đời, không biết ngày mai ra sao. Câu hỏi "biết là về đâu" không có ai trả lời.'],
    ['Nội cỏ úa tàn', 'Nàng quay sang mặt đất mong tìm chút sức sống, nhưng chỉ thấy "nội cỏ dàu dàu". Cỏ trong "Cảnh ngày xuân" từng "xanh tận chân trời", tươi non và đầy hi vọng. Còn ở đây, màu "xanh xanh" nhợt nhạt kéo từ chân mây tới mặt đất, không có điểm dừng, không có gì thay đổi. Đó là màu của những ngày dài tẻ nhạt, khi người ta không thấy lối thoát nào.'],
    ['Gió cuốn, sóng kêu', 'Cảnh cuối cùng đột ngột dữ dội: "Buồn trông gió cuốn mặt ghềnh, / Ầm ầm tiếng sóng kêu quanh ghế ngồi". Ba cảnh trước còn lặng lẽ, đến đây âm thanh bùng lên. Sóng ở ngoài ghềnh mà Kiều nghe như kêu ngay "quanh ghế ngồi", nghĩa là nỗi sợ đã tới sát bên. Buồn đã hóa thành hãi hùng. Nàng như linh cảm được tai họa sắp đến, và quả thật, chỉ ít lâu sau, nàng mắc lừa Sở Khanh rồi bị đẩy vào chốn lầu xanh.'],
    ['Đánh giá nghệ thuật', 'Điệp ngữ "buồn trông" mở đầu cả bốn cặp câu, như những đợt sóng lòng dội đi dội lại. Mỗi lần "trông" là một lần hi vọng tìm được điều khác, và một lần thất vọng. Cảnh đi từ xa đến gần, từ tĩnh đến động, nỗi buồn cũng theo đó mà lớn dần. Các từ láy "thấp thoáng", "man mác", "dàu dàu", "ầm ầm" vừa tả cảnh vừa gọi đúng tên từng cung bậc tâm trạng. Nguyễn Du không cần viết một dòng nào để giải thích rằng Kiều cô đơn.'],
    ['Kết bài', 'Tám câu thơ khép lại đoạn trích nhưng mở ra trong lòng người đọc niềm thương rất lâu. Thương Kiều, ta cũng hiểu tấm lòng của Nguyễn Du, người đã ngồi bên cạnh nhân vật, nghe cùng nàng tiếng sóng ấy. Có lẽ vì thế mà sau hơn hai trăm năm, lời thơ vẫn còn làm người ta nao lòng.']] },

{ k: 'vtho', t: 'Nhân vật Lục Vân Tiên đánh cướp', tg: 'Nguyễn Đình Chiểu', tho: 1, nguon: 'Trích Truyện Lục Vân Tiên, Nguyễn Đình Chiểu.',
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
  d: 'Viết bài văn nghị luận phân tích nhân vật Lục Vân Tiên trong đoạn đánh cướp cứu Kiều Nguyệt Nga (Truyện Lục Vân Tiên, Nguyễn Đình Chiểu).',
  bay: 'Đừng kể lại trận đánh. Mỗi hành động, lời nói phải kèm câu trả lời: **điều đó cho thấy chàng là người thế nào?**',
  y: [['Mở bài', ['Nguyễn Đình Chiểu, vị trí đoạn trích.', 'Nhận xét chung: dũng cảm, trọng nghĩa.']],
    ['Gặp việc bất bình liền ra tay', ['"Ghé lại", "bẻ cây làm gậy", "xông vô": hành động liền mạch, không tính toán.', 'Lời quát: vì dân, không vì mình.']],
    ['Dũng cảm, tài giỏi trong trận đánh', ['Một mình trước "bốn phía phủ vây".', 'So sánh với Triệu Tử.']],
    ['Làm ơn không mong trả ơn', ['Cách cư xử với Kiều Nguyệt Nga: đàng hoàng, từ chối đền ơn.']],
    ['Đánh giá nghệ thuật', ['Nhân vật hiện qua hành động, lời nói; ngôn ngữ mộc mạc Nam Bộ.']], ['Kết bài', ['Ước mơ công bằng của nhân dân; bài học hôm nay.']]],
  mau: [['Mở bài', 'Mỗi dân tộc đều có những người anh hùng bước ra từ trang sách mà người dân thuộc như người quen. Với đồng bào Nam Bộ, Lục Vân Tiên là một người như thế. Trong đoạn đánh cướp cứu Kiều Nguyệt Nga, chàng trai trong truyện thơ của Nguyễn Đình Chiểu hiện lên dũng cảm, thẳng thắn và trọng nghĩa hơn cả tính mạng mình.'],
    ['Gặp việc bất bình liền ra tay', 'Vân Tiên đang trên đường đi thi thì gặp bọn cướp hại dân. Chàng có thể đi tiếp, vì chẳng ai biết, chẳng ai trách. Nhưng chàng "ghé lại bên đàng, / Bẻ cây làm gậy, nhằm làng xông vô". Các động từ nối nhau rất nhanh, không có lấy một chữ nào tả sự do dự. Vũ khí chỉ là cành cây bẻ vội, đủ thấy chàng không kịp chuẩn bị gì, ngoài lòng căm ghét cái ác. Câu đầu tiên chàng nói là lời quát: "Chớ quen làm thói hồ đồ hại dân". Lí do chàng ra tay nằm gọn trong hai chữ "hại dân". Không phải vì danh, cũng không phải vì quen biết người bị nạn.'],
    ['Dũng cảm trong trận đánh', 'Đối thủ của chàng là Phong Lai "mặt đỏ phừng phừng", hung hăng, đông người, lại cho quân "bốn phía phủ vây bịt bùng". Tình thế chênh lệch ấy làm nổi bật khí phách của Vân Tiên. Chàng "tả đột hữu xông", bên trái đánh, bên phải xông, chủ động phá vòng vây chứ không chịu bị ép vào giữa. Nguyễn Đình Chiểu so sánh chàng với Triệu Tử, tức Triệu Vân, viên tướng nổi tiếng một mình phá vòng vây trong truyện Tam quốc. Phép so sánh vừa ca ngợi tài năng, vừa cho thấy tác giả yêu quý nhân vật của mình đến thế nào.'],
    ['Làm ơn không mong trả ơn', 'Đánh tan bọn cướp rồi, Vân Tiên mới hỏi han người trong xe. Khi biết đó là Kiều Nguyệt Nga, chàng cư xử rất giữ lễ. Nàng ngỏ ý muốn đền ơn, chàng chỉ cười và từ chối. Với chàng, làm việc nghĩa là lẽ thường, còn tính đến chuyện trả ơn thì việc nghĩa không còn trọn vẹn. Nếu trận đánh cho ta thấy chàng có sức mạnh, thì lời từ chối cho ta thấy chàng có nhân cách.'],
    ['Đánh giá nghệ thuật', 'Nguyễn Đình Chiểu không tả kĩ dung mạo hay suy nghĩ bên trong. Nhân vật hiện ra qua việc làm và lời nói, giống cách người dân kể chuyện cho nhau nghe. Những từ ngữ đậm chất Nam Bộ như "xông vô", "bớ", "mầy" làm câu thơ mộc mạc, khỏe khoắn, dễ thuộc.'],
    ['Kết bài', 'Khi viết Lục Vân Tiên, nhà thơ đã mù lòa và sống giữa buổi loạn li. Có lẽ ông gửi vào chàng trai ấy ước mơ của bao người dân: khi gặp bất công, sẽ có người dám bước ra. Ngày nay, chúng em không cần bẻ cây làm gậy. Nhưng dám lên tiếng khi bạn bị bắt nạt, dám báo người lớn khi thấy việc sai, đó cũng là một cách để tinh thần Vân Tiên sống tiếp.']] },

{ k: 'vtho', t: 'Áo mưa của mẹ', tg: 'thơ tự soạn', tho: 1, nguon: 'Thơ tám chữ tự soạn cho web, dùng để tập phân tích bài thơ chưa học.',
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
  d: 'Viết bài văn nghị luận phân tích bài thơ "Áo mưa của mẹ".',
  bay: 'Với bài thơ **chưa học**, đừng hoảng và đừng bịa thông tin tác giả. Mọi ý đều lấy từ chính câu chữ trong bài.',
  y: [['Mở bài', ['Đề tài tình mẹ, giới thiệu bài thơ.', 'Ý chung: tình thương thầm lặng của mẹ và lòng biết ơn của con.']],
    ['Khổ 1: ngày con còn nhỏ', ['"Che kín phía con ngồi" và "vai mẹ ướt": hai phía của một chiếc áo mưa.', '"Đâu biết rằng": con vô tư, nay mới hiểu.']],
    ['Khổ 2: ngày con đã lớn', ['"Tự mình" gặp mưa mới nhớ mẹ.', 'Chiếc áo "gấp vuông", "mùi mưa xưa": kỉ niệm được giữ gìn.']],
    ['Khổ 3: ước mong của con', ['Hóa "mái hiên": đổi vai, con che cho mẹ.', '"Mẹ con thôi": hạnh phúc giản dị.']],
    ['Đánh giá nghệ thuật, kết bài', ['Hình ảnh gần gũi, ẩn dụ mái hiên, giọng thủ thỉ.', 'Liên hệ.']]],
  mau: [['Mở bài', 'Viết về mẹ, người ta hay chọn những hình ảnh lớn như biển cả, núi cao. Bài thơ "Áo mưa của mẹ" lại chọn một thứ nhỏ và quen: chiếc áo ni lông trên yên xe ngày mưa. Từ chiếc áo ấy, bài thơ kể câu chuyện về sự che chở thầm lặng của mẹ và lòng biết ơn đến muộn nhưng sâu nặng của người con.'],
    ['Ngày con còn nhỏ', 'Khổ thơ đầu đưa ta về "những mùa mưa cũ". Chiếc áo mưa chỉ có một mà hai người cùng dùng, và mẹ đã chọn: "Áo ni lông che kín phía con ngồi". Hai chữ "che kín" cho thấy mẹ cẩn thận đến mức không để một giọt nước nào lọt vào con. Người con ngồi sau "ấm quá", tựa lưng mẹ mà ngủ. Câu cuối khổ làm người đọc giật mình: "Đâu biết rằng vai mẹ ướt lâu rồi". Một phía khô ráo, một phía ướt đẫm, và khoảng cách giữa hai phía ấy chỉ là một tấm lưng. Mẹ không nói, nên con không biết. Từ "lâu rồi" như tiếng thở dài của người con khi đã hiểu ra.'],
    ['Ngày con đã lớn', 'Sang khổ hai, thời gian đã trôi. Con "tự mình đi qua phố", và phải tới khi tự mình gặp mưa, không còn ai che phía trước, con mới "chợt nhớ một dáng gầy". Ở đời, có những điều ta chỉ hiểu khi đứng vào đúng chỗ của người khác. Kỉ niệm được giữ lại trong chiếc áo cũ "gấp vuông", nét gấp gọn gàng cũng như tính nết của mẹ. Lạ nhất là câu "Mùi mưa xưa thơm mãi giữa bàn tay". Áo mưa ni lông vốn chẳng thơm, mưa cũng vậy. Thứ thơm ở đây là tình thương mà người con vừa nhận ra.'],
    ['Ước mong của con', 'Khổ cuối là một lời ước: "Con muốn hóa mái hiên vừa đủ rộng, / Để một ngày mẹ ghé lại mà ngồi". Ngày xưa mẹ là tấm áo che con, bây giờ con muốn là mái hiên che mẹ. Hai hình ảnh nối nhau, làm thành một vòng yêu thương trọn vẹn. Người con cũng không hứa điều to tát. Mái hiên chỉ cần "vừa đủ rộng", bởi bên trong cũng chỉ có "mẹ con thôi". Ngoài kia mưa vẫn "lồng lộng", cuộc đời vẫn còn vất vả, nhưng ở đây đã có một chỗ khô ráo dành cho mẹ.'],
    ['Đánh giá nghệ thuật', 'Bài thơ dùng thể tám chữ, nhịp chậm, giống lời thủ thỉ. Hình ảnh đối lập khô và ướt, trong và ngoài đi suốt ba khổ, tạo sợi dây liên kết kín đáo. Ẩn dụ mái hiên vừa gần gũi vừa bất ngờ. Nhờ thế, bài thơ nói về một đề tài quen mà không sáo.'],
    ['Kết bài', 'Gấp lại bài thơ, em nhớ những lần ngồi sau xe mẹ, hai chân thò ra ngoài áo mưa mà vẫn cười. Em chưa từng hỏi mẹ có lạnh không. "Áo mưa của mẹ" khiến em muốn hỏi câu ấy, ngay trong cơn mưa tới, trước khi chính mình lớn lên và chỉ còn nhớ lại.']] },

{ k: 'vtho', t: 'Đòn gánh của bố', tg: 'thơ tự soạn', tho: 1, nguon: 'Thơ bảy chữ tự soạn cho web, dùng để tập phân tích bài thơ chưa học.',
  vb: `Đêm ấy trăng rơi đầy mặt ruộng,
Bố gánh trăng về giữa lối mòn.
Đòn gánh cong cong vai áo bạc,
Một đầu thúng lúa, một đầu con.

Con ngủ trong thơm mùi rạ mới,
Bố bước êm êm, sợ thúng rung.
Bao năm con đã quen xe cộ,
Vẫn nhớ chòng chành một nhịp chung.

Nay bố chậm chân, con bước đợi,
Trăng xưa còn trải trắng con đường.
Cho con được gánh thay vai bố,
Một đầu năm tháng, một đầu thương.`,
  d: 'Viết bài văn nghị luận phân tích bài thơ "Đòn gánh của bố", trong đó làm rõ nét đặc sắc về hình ảnh thơ.',
  bay: 'Đề nhấn **hình ảnh thơ**. Hãy bám vào đòn gánh, ánh trăng và hai đầu thúng, xem chúng đổi nghĩa ra sao ở cuối bài.',
  y: [['Mở bài', ['Giới thiệu bài thơ, nêu hình ảnh trung tâm: chiếc đòn gánh.']],
    ['Đòn gánh trong đêm trăng (khổ 1)', ['"Gánh trăng": đẹp và lãng mạn từ một việc nặng nhọc.', '"Một đầu thúng lúa, một đầu con": hai điều quý nhất của bố.']],
    ['Nhịp bước của bố (khổ 2)', ['"Êm êm, sợ thúng rung": sự dịu dàng của người đàn ông ít nói.', '"Nhịp chung" theo con tới lúc trưởng thành.']],
    ['Khi con gánh thay (khổ 3)', ['"Bố chậm chân, con bước đợi": đổi vai.', '"Một đầu năm tháng, một đầu thương": đòn gánh thành biểu tượng.']],
    ['Đánh giá, kết bài', ['Kết cấu đầu cuối tương ứng, hình ảnh vừa thực vừa tượng trưng.', 'Cảm nghĩ.']]],
  mau: [['Mở bài', 'Có những vật dụng đơn sơ mà chở được cả một đời người. Trong bài thơ "Đòn gánh của bố", đó là chiếc đòn gánh. Nó xuất hiện ở khổ đầu như một vật có thật trên vai người cha, rồi trở lại ở khổ cuối với một ý nghĩa khác hẳn. Chính hình ảnh ấy làm nên vẻ đẹp và sức ám ảnh của bài thơ.'],
    ['Đòn gánh trong đêm trăng', 'Mở đầu bài thơ là một đêm sáng: "Đêm ấy trăng rơi đầy mặt ruộng, / Bố gánh trăng về giữa lối mòn". Người cha đi làm về khuya, công việc hẳn rất mệt. Vậy mà qua đôi mắt con, ông không gánh lúa mà "gánh trăng". Cách nói ấy làm nỗi nhọc nhằn trở nên lấp lánh. Nhưng nhà thơ không quên sự thật: đòn gánh "cong cong", vai áo đã "bạc". Câu thơ thứ tư cân đối như chính chiếc đòn gánh: "Một đầu thúng lúa, một đầu con". Một bên là miếng cơm, một bên là đứa trẻ. Cả gia tài của bố nằm gọn ở hai đầu, và bố đứng giữa, giữ cho tất cả được thăng bằng.'],
    ['Nhịp bước của bố', 'Khổ thơ thứ hai đi gần hơn vào tình thương. Con ngủ say trong mùi rạ, còn bố "bước êm êm, sợ thúng rung". Bố không nói một lời nào, tình cảm nằm cả ở bước chân. Người quen gánh nặng thường đi nhanh cho đỡ mỏi, bố lại đi khẽ để con khỏi thức. Lớn lên, con đi xe cộ êm hơn nhiều, vậy mà "vẫn nhớ chòng chành một nhịp chung". "Nhịp chung" là nhịp đòn gánh, nhịp chân bố, và cũng là nhịp của hai cha con từng đi cùng nhau.'],
    ['Khi con gánh thay', 'Đến khổ cuối, thời gian đã đổi chỗ hai người: "Nay bố chậm chân, con bước đợi". Chỉ bảy chữ mà thấy cả tuổi già của bố lẫn sự tinh tế của con. Con không giục, cũng không đi trước, con đợi. Trăng xưa vẫn đó, nhưng người gánh đã khác: "Cho con được gánh thay vai bố, / Một đầu năm tháng, một đầu thương". Câu kết lặp lại đúng nhịp của câu cuối khổ một, song hai đầu gánh giờ không còn là lúa và con. Đó là "năm tháng", tức là tuổi già của bố, và "thương", tức là tình cảm con muốn đáp lại. Từ một vật có thật, đòn gánh đã hóa thành hình ảnh của trách nhiệm được trao tay giữa hai thế hệ.'],
    ['Đánh giá nghệ thuật', 'Bài thơ có kết cấu đầu cuối soi vào nhau: cùng trăng, cùng đường, cùng đòn gánh, chỉ khác người đang gánh. Thể thơ bảy chữ nhịp đều như bước chân. Hình ảnh vừa rất thực vừa giàu sức gợi, lời thơ kiệm, không có chữ nào nói thẳng rằng bố thương con hay con biết ơn bố.'],
    ['Kết bài', 'Đọc xong, em hiểu rằng lòng biết ơn không phải lúc nào cũng cần lời nói. Nó có thể là một bước chân biết đợi. Bố em không gánh lúa, nhưng vai áo bố cũng bạc. Và em mong mình sớm nhận lấy một đầu của chiếc đòn gánh vô hình ấy.']] },
];
