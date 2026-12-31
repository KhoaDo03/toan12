// Văn 9, kiến thức đọc hiểu. Tự soạn. Cùng khuôn với bai9.js: vd là [câu trả lời chưa ổn, câu đã sửa, vì sao]
const VAN_DHBAI = [
{ t: 'Cách làm phần đọc hiểu', mt: ['Biết ba mức câu hỏi và cách trả lời từng mức.', 'Chia thời gian để không mất điểm dễ.', 'Trả lời gọn, đúng câu hỏi.'],
  lt: [['Ba mức câu hỏi', `**Nhận biết.** Hỏi thứ có sẵn trong văn bản: thể thơ, ngôi kể, tìm từ ngữ, tìm chi tiết. Trả lời một, hai dòng.

**Thông hiểu.** Hỏi "có tác dụng gì", "em hiểu thế nào", "vì sao". Trả lời ba đến năm dòng, phải có lí do lấy từ văn bản.

**Vận dụng.** Hỏi "em có đồng tình không", "bài học", "thông điệp". Trả lời năm đến bảy dòng, phải có suy nghĩ của mình.`],
  ['Làm theo thứ tự này', `1. **Đọc câu hỏi trước** để biết cần tìm gì.
2. **Đọc văn bản lần một** cho hiểu chuyện, lần hai thì gạch chân chỗ liên quan từng câu hỏi.
3. **Trả lời lần lượt**, câu dễ làm ngay, câu khó ghi vài ý rồi quay lại.
4. Dành khoảng **25 đến 30 phút** cho cả phần này nếu đề thi 120 phút.`],
  ['Trình bày để dễ được điểm', `- Ghi rõ "Câu 1", "Câu 2", đừng viết liền một khối.
- Mở đầu bằng cách nhắc lại câu hỏi: "Đoạn thơ được viết theo thể…".
- Câu hỏi có **hai ý** thì trả lời đủ hai ý. Nhiều bạn mất điểm vì chỉ làm vế đầu.
- Trích từ ngữ trong văn bản thì để trong dấu ngoặc kép.`]],
  vd: [['Biện pháp nhân hóa, giúp câu văn hay hơn, sinh động hơn.', 'Câu thơ dùng biện pháp nhân hóa qua từ "đứng chờ". Nhờ đó cây cầu như một người thân kiên nhẫn đợi con trở về, làm nổi bật tình cảm gắn bó của quê hương với người đi xa.', 'Câu cũ dán vào bài nào cũng được. Câu mới chỉ rõ **từ nào**, gợi ra **điều gì**, thể hiện **tình cảm gì**.']] },

{ t: 'Nhận diện nhanh: thể loại, phương thức, ngôi kể', mt: ['Nhận ra thể thơ và phương thức biểu đạt trong một phút.', 'Phân biệt ngôi kể và điểm nhìn.', 'Trả lời kèm dấu hiệu.'],
  lt: [['Phương thức biểu đạt', `- **Tự sự:** có nhân vật, có việc xảy ra nối nhau.
- **Miêu tả:** cho thấy hình dáng, màu sắc, âm thanh.
- **Biểu cảm:** bộc lộ cảm xúc. Thơ trữ tình thường lấy biểu cảm làm chính.
- **Nghị luận:** đưa ý kiến, lí lẽ, bằng chứng để thuyết phục.
- **Thuyết minh:** cung cấp hiểu biết khách quan về một đối tượng.
- **Hành chính, công vụ:** đơn từ, thông báo.

Đề hỏi phương thức **chính** thì chỉ ghi một. Đề hỏi "các phương thức" thì ghi từ hai trở lên.`],
  ['Thể thơ', `Đếm số tiếng ở mỗi dòng:

- **Lục bát:** một dòng sáu, một dòng tám.
- **Song thất lục bát:** hai dòng bảy, rồi một dòng sáu, một dòng tám.
- **Thơ tám chữ:** dòng nào cũng tám tiếng.
- **Thơ tự do:** các dòng dài ngắn khác nhau.
- **Thất ngôn bát cú, tứ tuyệt Đường luật:** bảy tiếng mỗi dòng, có tám hoặc bốn dòng, theo luật chặt chẽ.`],
  ['Ngôi kể và điểm nhìn', `**Ngôi thứ nhất:** người kể xưng "tôi", là nhân vật trong truyện. Gần gũi, thật, nhưng chỉ biết điều "tôi" biết.

**Ngôi thứ ba:** người kể giấu mình, gọi tên nhân vật. Kể được nhiều nơi, nhiều người.

**Điểm nhìn** là chỗ đứng để nhìn câu chuyện. Truyện ngôi thứ ba vẫn có lúc nhìn mọi việc qua mắt một nhân vật.`]],
  vd: [['Thể thơ: lục bát vì đọc thấy vần.', 'Đoạn trích viết theo thể lục bát. Dấu hiệu: các cặp câu gồm một dòng sáu tiếng và một dòng tám tiếng, tiếng thứ sáu của dòng sáu hiệp vần với tiếng thứ sáu của dòng tám.', 'Gần như thể thơ nào cũng có vần. Phải nêu **số tiếng** mới chắc.'],
    ['Truyện kể theo ngôi thứ nhất vì có chữ "tôi".', 'Truyện kể theo ngôi thứ nhất, người kể chuyện xưng "tôi" và trực tiếp tham gia vào sự việc.', 'Coi chừng chữ "tôi" nằm trong **lời thoại** của nhân vật. Phải là người kể xưng "tôi" mới tính.']] },

{ t: 'Biện pháp tu từ và công thức trả lời', mt: ['Nhận ra các biện pháp tu từ hay gặp.', 'Nêu tác dụng đủ ba ý.', 'Không nhầm ẩn dụ với hoán dụ.'],
  lt: [['Dấu hiệu nhận ra', `- **So sánh:** có "như", "là", "tựa", "bằng".
- **Nhân hóa:** cho vật có hành động, tình cảm của người.
- **Ẩn dụ:** gọi tên vật này bằng vật khác **giống** nó.
- **Hoán dụ:** gọi tên vật này bằng vật khác **đi liền** với nó, như "áo chàm" chỉ người mặc áo chàm.
- **Điệp ngữ:** lặp lại từ, cụm từ có chủ ý.
- **Liệt kê:** kể ra nhiều thứ cùng loại.
- **Nói quá, nói giảm:** phóng to lên, hoặc nói nhẹ đi.
- **Đối, đảo ngữ:** hai vế cân nhau; đưa từ cần nhấn lên trước.`],
  ['Ba biện pháp học ở lớp 9', `- **Chơi chữ:** dùng từ đồng âm, gần âm, nói lái để tạo cách hiểu bất ngờ.
- **Điệp thanh:** lặp nhiều tiếng cùng thanh bằng hoặc cùng thanh trắc để tạo nhạc điệu.
- **Điệp vần:** lặp nhiều tiếng cùng vần để câu thơ ngân dài hoặc dồn dập.`],
  ['Công thức trả lời ba ý', `1. **Gọi tên và chỉ ra:** biện pháp gì, ở từ ngữ nào.
2. **Tác dụng về nội dung:** gợi ra hình ảnh, ý nghĩa gì; thể hiện tình cảm, thái độ gì của tác giả.
3. **Tác dụng về hình thức:** làm câu thơ gợi hình, có nhịp, nhấn mạnh.

Ý thứ hai là ý ăn điểm nhiều nhất, hãy viết kĩ nhất.`]],
  vd: [['Tác giả dùng phép so sánh "tiếng mưa như tiếng mẹ ru". Tác dụng: làm câu thơ hay và hấp dẫn.', 'Phép so sánh "tiếng mưa" với "tiếng mẹ ru" khiến cơn mưa trở nên êm dịu, gần gũi, gợi lại cảm giác được chở che lúc nhỏ. Qua đó, nhà thơ bộc lộ nỗi nhớ mẹ khi sống xa nhà. Câu thơ nhờ thế cũng giàu hình ảnh và nhạc điệu hơn.', 'Câu cũ đúng tên biện pháp nhưng không nói được nó **gợi điều gì**.'],
    ['"Bàn tay ta làm nên tất cả" là ẩn dụ.', '"Bàn tay" là hoán dụ: lấy một bộ phận gắn liền với con người để chỉ người lao động và sức lao động.', 'Hỏi mình: hai thứ này **giống nhau** hay **đi liền nhau**? Đi liền nhau là hoán dụ.']] },

{ t: 'Đọc truyện', mt: ['Tóm được cốt truyện trong ba câu.', 'Phân tích nhân vật bằng chi tiết.', 'Biết nét riêng của truyện truyền kì, truyện trinh thám.'],
  lt: [['Năm thứ cần nhìn', `1. **Cốt truyện:** chuyện gì xảy ra, chỗ nào bất ngờ hoặc căng nhất.
2. **Nhân vật:** nhìn qua ngoại hình, lời nói, việc làm, suy nghĩ, và cách người khác nói về họ.
3. **Chi tiết đắt:** một đồ vật, một cử chỉ được nhắc lại hoặc đặt ở cuối truyện.
4. **Người kể:** ngôi thứ mấy, thái độ ra sao.
5. **Chủ đề, tư tưởng:** truyện nói về vấn đề gì, muốn ta nghĩ gì về nó.`],
  ['Truyện truyền kì', `Truyện thời trung đại viết bằng chữ Hán, có **yếu tố kì ảo** như ma quỷ, thần tiên, cõi âm, xen với chuyện đời thực. Yếu tố kì ảo làm truyện hấp dẫn, đồng thời gửi gắm ước mơ công bằng hoặc lời phê phán xã hội.

Khi đề hỏi yếu tố kì ảo, nêu đủ: **chi tiết nào**, và **nó nói thay tác giả điều gì**.`],
  ['Truyện trinh thám', `Có một **vụ việc bí ẩn**, có **người điều tra**, có **manh mối** rải rác và lời giải ở cuối. Đọc loại truyện này nên gạch chân mọi chi tiết "thừa", vì đó thường là manh mối.`],
  ['Câu hỏi về nhân vật', `Dùng mẫu: **đặc điểm + chi tiết chứng minh + cảm nhận.**

"Bà là người (đặc điểm)… Điều đó thể hiện qua (chi tiết)… Từ nhân vật này, em thấy (cảm nhận)…"`]],
  vd: [['Nhân vật người cha rất tốt bụng và đáng quý.', 'Người cha là người thương con một cách lặng lẽ. Ông không nói lời yêu thương nào, chỉ dậy từ bốn giờ sáng vá lại quai cặp cho con, rồi bảo "cũ thế này vẫn dùng được". Tình thương ấy nằm trong việc làm hơn là lời nói.', 'Câu cũ là một lời khen chung. Câu mới có **chi tiết** nên người chấm tin.']] },

{ t: 'Đọc thơ', mt: ['Hiểu bài thơ qua bốn bước.', 'Nắm nét riêng của thơ tám chữ, song thất lục bát, truyện thơ Nôm.', 'Trả lời được câu "em hiểu hai dòng thơ thế nào".'],
  lt: [['Bốn bước đọc một đoạn thơ', `1. **Ai đang nói, nói với ai, trong hoàn cảnh nào?**
2. **Hình ảnh nào** hiện ra? Gạch chân các danh từ, động từ, từ láy.
3. **Cảm xúc** đi từ đâu tới đâu? Có đổi ở khổ nào không?
4. **Cách viết** có gì đặc biệt: từ lặp lại, câu hỏi, so sánh, nhịp nhanh hay chậm?`],
  ['Ba thể thơ hay gặp ở lớp 9', `**Thơ tám chữ:** nhịp linh hoạt, hợp để kể lể và bộc lộ cảm xúc. Vần thường ở cuối dòng, có thể gieo liền hoặc cách.

**Song thất lục bát:** hai dòng bảy đi với một cặp lục bát, nhạc điệu ngân nga, day dứt, hay dùng cho nỗi buồn kéo dài.

**Truyện thơ Nôm:** kể chuyện bằng thơ, chủ yếu là lục bát. Vừa có nhân vật, sự việc của truyện, vừa có cảm xúc, hình ảnh của thơ.`],
  ['Tả cảnh ngụ tình', `Tả cảnh để nói lòng người. Khi gặp đoạn thơ tả cảnh, luôn hỏi thêm: **cảnh này buồn hay vui, và vì sao người nhìn thấy nó như thế?**`],
  ['Câu hỏi "em hiểu hai dòng thơ thế nào"', `Trả lời theo ba nấc: **nghĩa đen** (cảnh, việc được nói tới), **nghĩa sâu** (điều tác giả gửi gắm), **tình cảm** của người viết.`]],
  vd: [['Hai câu thơ nói về dòng sông quê hương.', 'Hai câu thơ tả dòng sông vẫn chảy qua làng như ngày cũ. Dòng sông ấy còn là hình ảnh của kí ức tuổi thơ, âm thầm đi theo con người dù họ sống ở đâu. Qua đó, tác giả bộc lộ tình yêu bền bỉ với quê nhà.', 'Câu cũ mới dừng ở nghĩa đen. Câu mới đi đủ ba nấc.']] },

{ t: 'Đọc văn bản nghị luận', mt: ['Tìm được luận đề, luận điểm, lí lẽ, bằng chứng.', 'Phân biệt cách trình bày khách quan và chủ quan.', 'Trả lời câu "em có đồng tình không".'],
  lt: [['Bốn thứ trong bài nghị luận', `- **Luận đề:** vấn đề chính của cả bài. Thường thấy ở nhan đề hoặc đoạn đầu.
- **Luận điểm:** từng ý lớn làm rõ luận đề. Thường là câu đầu hoặc câu cuối mỗi đoạn.
- **Lí lẽ:** lời giải thích vì sao luận điểm đúng.
- **Bằng chứng:** số liệu, sự việc, câu chuyện, câu nói cụ thể.`],
  ['Khách quan và chủ quan', `**Khách quan:** nêu thông tin, số liệu, sự việc kiểm chứng được.

**Chủ quan:** thể hiện tình cảm, đánh giá của người viết, có những từ như "tôi tin", "đáng buồn là", "thật tuyệt".

Bài nghị luận hay thường kết hợp cả hai: khách quan để đáng tin, chủ quan để lay động.`],
  ['Câu hỏi "bằng chứng có tác dụng gì"', `Nêu đủ: **bằng chứng đó là gì, làm sáng tỏ luận điểm nào, khiến người đọc thấy sao** (đáng tin, gần gũi, dễ hình dung).`],
  ['Câu hỏi "em có đồng tình không"', `1. Nói thẳng: đồng tình, không đồng tình, hoặc đồng tình một phần.
2. Đưa **hai lí do**.
3. Thêm **một ví dụ** hoặc một điều cần lưu ý.

Đứng về phía nào cũng có điểm, miễn là lí do hợp lí và không trái đạo đức.`]],
  vd: [['Em đồng tình vì ý kiến đó rất đúng và rất hay.', 'Em đồng tình với ý kiến "im lặng đúng lúc cũng là một cách yêu thương". Khi người khác đang quá buồn, một lời khuyên vội có thể làm họ thấy mình không được hiểu. Ngồi yên bên cạnh lại cho họ cảm giác không cô đơn. Tuy vậy, khi bạn mình bị bắt nạt thì im lặng lại là bỏ mặc.', 'Câu cũ chỉ khen. Câu mới có **lí do** và biết đặt **giới hạn** cho ý kiến.']] },

{ t: 'Đọc văn bản thông tin', mt: ['Tìm được thông tin chính và cách sắp xếp.', 'Hiểu vai trò của hình ảnh, sơ đồ, nhan đề phụ.', 'Biết đặc điểm của bài phỏng vấn.'],
  lt: [['Thông tin được sắp theo cách nào?', `- **Theo thời gian:** có mốc năm, "đầu tiên", "sau đó".
- **Theo không gian:** từ ngoài vào trong, từ trên xuống dưới. Hay gặp ở bài giới thiệu danh lam, di tích.
- **Theo quan hệ nguyên nhân, kết quả.**
- **Theo mức độ quan trọng.**

Đề thường hỏi: "Thông tin được triển khai theo cách nào? Tác dụng?". Trả lời: gọi tên cách sắp xếp, dẫn vài từ ngữ làm dấu hiệu, rồi nói nó giúp người đọc dễ theo dõi ra sao.`],
  ['Phương tiện phi ngôn ngữ', `Hình ảnh, bản đồ, bảng biểu, sơ đồ giúp người đọc **hình dung nhanh**, **so sánh dễ** và **nhớ lâu**. Khi trả lời, nói rõ hình đó bổ sung cho phần chữ nào.`],
  ['Bài phỏng vấn', `Gồm phần giới thiệu, phần hỏi đáp và phần kết. Câu hỏi hay thường **ngắn, rõ, mở**, tức là không trả lời được chỉ bằng "có" hoặc "không". Người trả lời dùng lời nói tự nhiên, có trải nghiệm riêng.`]],
  vd: [['Văn bản trình bày theo thời gian, giúp văn bản rõ ràng.', 'Phần đầu văn bản triển khai theo trình tự thời gian, thể hiện qua các mốc "năm 1070", "năm 1076". Cách sắp xếp này giúp người đọc thấy rõ di tích hình thành và lớn dần qua các đời vua.', 'Câu mới có **dấu hiệu** lấy từ văn bản và nói rõ người đọc **thấy được gì**.']] },

{ t: 'Tiếng Việt hay hỏi trong đề', mt: ['Phân biệt câu đơn, câu ghép, câu rút gọn, câu đặc biệt.', 'Đổi lời dẫn trực tiếp thành gián tiếp.', 'Gọi tên phép liên kết, giải thích điển tích.'],
  lt: [['Các kiểu câu', `- **Câu đơn:** một cụm chủ ngữ, vị ngữ. "Trời mưa."
- **Câu ghép:** từ hai cụm chủ ngữ, vị ngữ trở lên, không cụm nào nằm trong cụm nào. "Trời mưa nên chúng tôi ở nhà."
- **Câu rút gọn:** lược bớt chủ ngữ hoặc vị ngữ, **khôi phục lại được**. "Đi đâu đấy?" "Đi học."
- **Câu đặc biệt:** không có cấu tạo chủ ngữ, vị ngữ, **không khôi phục được**. "Một đêm mùa xuân."`],
  ['Dẫn trực tiếp và gián tiếp', `**Trực tiếp:** nhắc nguyên văn, để trong ngoặc kép. Mẹ bảo: "Mai con dậy sớm nhé."

**Gián tiếp:** thuật lại, bỏ ngoặc kép, đổi từ xưng hô và thời gian cho hợp. Mẹ bảo tôi hôm sau dậy sớm.`],
  ['Phép liên kết câu', `- **Lặp:** dùng lại từ ngữ ở câu trước.
- **Thế:** thay bằng từ khác, như "bà", "người phụ nữ ấy".
- **Nối:** dùng "tuy nhiên", "vì vậy", "hơn nữa".
- **Liên tưởng:** dùng từ cùng một trường, như "trường", "lớp", "thầy cô".

Trả lời phải chỉ ra **từ nào** ở câu nào liên kết với từ nào.`],
  ['Điển tích, điển cố', `Là chuyện xưa, chữ xưa được nhắc lại bằng vài từ. Tác dụng: lời ít ý nhiều, câu văn trang trọng, gợi liên tưởng. Gặp điển tích, hãy kể gọn **chuyện gốc** rồi nói nó **so với điều gì** trong đoạn trích.`]],
  vd: [['Hai câu liên kết bằng phép thế.', 'Hai câu liên kết bằng phép thế: "ông lão" ở câu trước được thay bằng "người đàn ông ấy" ở câu sau.', 'Chỉ gọi tên mà không **chỉ ra từ ngữ** thì thường chỉ được một nửa số điểm.'],
    ['Chuyển gián tiếp: Lan nói rằng: "Ngày mai tớ sẽ đến."', 'Chuyển gián tiếp: Lan nói rằng hôm sau bạn ấy sẽ đến.', 'Phải bỏ dấu hai chấm, ngoặc kép và đổi "tớ", "ngày mai".']] },

{ t: 'Trả lời câu hỏi bài học, thông điệp', mt: ['Rút ra thông điệp bám vào văn bản.', 'Viết gọn 5 đến 7 dòng.', 'Tránh lời hứa sáo.'],
  lt: [['Thông điệp lấy ở đâu?', `Nhìn vào **kết thúc** văn bản, **chi tiết lặp lại** và **sự thay đổi của nhân vật**. Viết thông điệp thành một câu trọn vẹn: "Hãy…", "Đừng…", "Mỗi người cần…".

"Tình yêu thương" mới là chủ đề. "Yêu thương cần được thể hiện khi còn kịp" mới là thông điệp.`],
  ['Khung 5 đến 7 dòng', `1. **Nêu** thông điệp hoặc bài học.
2. **Vì sao** văn bản cho em nghĩ như vậy, nhắc một chi tiết.
3. **Ý nghĩa** của điều đó trong đời sống.
4. **Việc em sẽ làm**, nhỏ và cụ thể.`],
  ['Khi đề hỏi "thông điệp có ý nghĩa nhất với em"', `Chọn **một** thông điệp thôi, rồi dành phần lớn số dòng để nói vì sao. Chọn hai, ba cái thì cái nào cũng nông.`]],
  vd: [['Qua văn bản em thấy cần phải yêu thương mọi người và cố gắng học tập thật tốt.', 'Điều em nhớ nhất là đừng vội phán xét khi chưa hiểu chuyện. Nhân vật "tôi" từng giận bà cụ chỉ vì một chiếc ghế, đến lúc biết chiếc ghế dành cho ai thì thấy xấu hổ. Trong lớp, em cũng từng cho rằng một bạn lười vì hay ngủ gật. Lần tới, em sẽ hỏi han trước khi nghĩ xấu về ai.', 'Câu cũ đúng nhưng không dính gì tới văn bản. Câu mới có **chi tiết**, có **chuyện của mình**, có **việc sẽ làm**.']] },
];
