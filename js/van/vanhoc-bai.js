// Văn 9, nghị luận văn học: bài giảng cách làm. Tự soạn. Cùng khuôn với bai9.js: vd là [câu chưa ổn, câu đã sửa, vì sao]; mx: số bài mẫu nên đọc kèm (VAN_VH)
const VAN_VHBAI = [
{ t: 'Nghị luận văn học hỏi gì, chấm gì', mx: [1, 16], mt: ['Nhận ra ba kiểu đề hay gặp.', 'Biết người chấm tìm gì trong bài.', 'Chia thời gian hợp lí.'],
  lt: [['Ba kiểu đề hay gặp', `**Kiểu 1. Phân tích cả tác phẩm.** Đề cho một bài thơ hoặc một truyện ngắn, bảo em phân tích. Viết bài văn khoảng 400 đến 600 chữ.

**Kiểu 2. Phân tích một mặt.** Ví dụ: phân tích nhân vật, phân tích hình ảnh thơ, phân tích tình người trong truyện.

**Kiểu 3. Viết đoạn văn khoảng 200 chữ** về một khổ thơ, một chi tiết, một hình ảnh.

Nhiều đề chọn văn bản **không có trong sách giáo khoa**. Vì vậy học cách làm quan trọng hơn học thuộc bài. Em xem đề minh họa của tỉnh mình để biết chắc kiểu đề và độ dài.`],
  ['Người chấm tìm bốn điều', `1. **Hiểu đúng:** nói trúng nội dung chính, không suy diễn lung tung.
2. **Có bằng chứng:** trích từ ngữ, chi tiết ngay trong văn bản.
3. **Chỉ ra nghệ thuật:** tác giả dùng cách nào, cách ấy có tác dụng gì.
4. **Viết rõ ràng:** có bố cục, câu đúng, ít lỗi chính tả.`],
  ['Chia thời gian cho bài 60 phút', `- **5 đến 7 phút:** đọc, gạch chân, ghi dàn ý ra nháp.
- **5 phút:** mở bài.
- **40 phút:** thân bài, chia đều cho các ý.
- **5 phút:** kết bài.
- **3 phút:** đọc lại.

Hết giờ mà chưa có kết bài thì viết ngay hai câu kết. Bài đủ ba phần luôn có lợi hơn bài dở dang.`]],
  vd: [['Bài thơ rất hay và ý nghĩa, để lại trong em nhiều cảm xúc khó tả.', 'Bài thơ kể về một chiếc áo mưa, nhưng đọc đến câu "Đâu biết rằng vai mẹ ướt lâu rồi", em hiểu tác giả đang nói về sự che chở mà người con đã không nhận ra.', 'Câu cũ dán vào bài nào cũng được. Câu mới có **bằng chứng** và cho thấy em đã **hiểu** bài thơ.']] },

{ t: 'Đọc một bài thơ lạ trong 7 phút', mx: [8, 9], mt: ['Biết đọc ba lượt để tìm ra ý.', 'Không hoảng khi gặp bài thơ chưa học.', 'Ghi được dàn ý từ chính câu chữ.'],
  lt: [['Lượt 1: bài thơ nói chuyện gì?', `Đọc một mạch, rồi trả lời ba câu:

- **Ai đang nói?** Người con, người lính, người đi xa.
- **Nói về ai, về điều gì?**
- **Cảm xúc chính là gì?** Nhớ, thương, tự hào, tiếc nuối, biết ơn.

Viết gọn thành một câu. Đó chính là câu chủ đề của cả bài văn.`],
  ['Lượt 2: gạch chân chỗ đáng nói', `Tìm những chỗ **khác thường**:

- Từ được **lặp lại**.
- Từ bị **đảo** lên đầu câu.
- Hình ảnh **so sánh, nhân hóa, ẩn dụ**.
- Hai điều **trái ngược** đặt cạnh nhau: khô và ướt, xưa và nay.
- Một từ mà nếu thay bằng từ khác thì câu thơ nhạt hẳn.

Mỗi khổ chỉ cần chọn hai, ba chỗ.`],
  ['Lượt 3: bài thơ chuyển động ra sao?', `So khổ đầu với khổ cuối. Có gì thay đổi: thời gian, người, cảm xúc? Chỗ thay đổi thường là nơi chứa điều tác giả muốn nói nhất.

Ví dụ với bài "Đòn gánh của bố": khổ đầu là **bố gánh con**, khổ cuối là **con xin gánh thay bố**. Nhìn ra điều này là em đã nắm được cả bài.`],
  ['Chia ý cho thân bài', `Hai cách chia, chọn một:

1. **Theo khổ thơ** từ trên xuống. Dễ làm, ít sót ý.
2. **Theo ý lớn**, ví dụ hình ảnh người bố rồi tới tình cảm của con. Hợp với đề hỏi một mặt nào đó.`]],
  vd: [['Bài này em chưa được học nên em không biết tác giả muốn nói gì, chắc là nói về tình cảm gia đình.', 'Bài thơ là lời của một người con đã lớn, nhớ về những ngày ngồi sau xe mẹ dưới mưa và nhận ra mẹ từng chịu ướt vì mình.', 'Không cần biết tác giả là ai. Chỉ cần trả lời đúng ba câu hỏi ở lượt đọc đầu tiên.']] },

{ t: 'Dàn ý bài văn phân tích thơ', mx: [1, 5], mt: ['Nhớ khung dàn ý dùng được cho mọi bài thơ.', 'Biết mỗi phần viết bao nhiêu.', 'Không bỏ sót phần nghệ thuật.'],
  lt: [['Khung dàn ý', `**Mở bài**
- Giới thiệu tác giả, bài thơ. Không biết tác giả thì chỉ giới thiệu bài thơ.
- Nêu cảm nhận chung: bài viết về điều gì, cảm xúc nào.

**Thân bài**
- **Ý 1, ý 2, ý 3:** phân tích từng khổ hoặc từng ý lớn. Mỗi ý một đoạn.
- **Đánh giá nghệ thuật:** thể thơ, hình ảnh, biện pháp tu từ, giọng điệu.
- **Mở rộng:** liên hệ với một câu thơ, một bài khác nếu nhớ chắc.

**Kết bài**
- Khẳng định lại giá trị bài thơ.
- Điều bài thơ để lại trong em.`],
  ['Mỗi đoạn phân tích gồm bốn bước', `1. **Nêu ý** của đoạn bằng một câu.
2. **Trích** câu thơ, từ ngữ.
3. **Phân tích:** từ nào đáng chú ý, gợi ra điều gì.
4. **Chốt:** câu thơ ấy cho thấy tình cảm gì.

Nhớ gọn: **Nêu, Trích, Mổ, Chốt.**`],
  ['Dài bao nhiêu là vừa?', `Với bài 500 chữ: mở bài khoảng 60 chữ, mỗi ý lớn khoảng 110 đến 130 chữ, phần nghệ thuật khoảng 70 chữ, kết bài khoảng 60 chữ.

Nếu một khổ thơ viết mãi chưa được 60 chữ, thường là vì em mới trích mà chưa **mổ**.`]],
  vd: [['"Lom khom dưới núi, tiều vài chú". Câu thơ cho thấy có mấy chú tiều phu đang đốn củi ở dưới núi.', 'Từ láy "lom khom" được đưa lên đầu câu làm hiện ngay dáng người nhỏ bé, cúi thấp. Thêm chữ "vài", con người như tan vào núi rừng, khiến cảnh đèo càng vắng.', 'Câu cũ chỉ nói lại câu thơ bằng lời khác. Câu mới trả lời được **từ nào** và **gợi ra điều gì**.']] },

{ t: 'Phân tích từ ngữ: từ chữ ra ý', mx: [2, 6], mt: ['Viết được câu phân tích có chiều sâu.', 'Biết hỏi một từ bằng ba câu hỏi.', 'Tránh câu khen chung chung.'],
  lt: [['Ba câu hỏi cho một từ', `Khi gặp một từ hay, hãy hỏi:

1. Từ ấy làm em **nhìn thấy, nghe thấy** điều gì?
2. Nếu **thay** bằng từ khác thì mất điều gì?
3. Nó cho biết **người viết** đang cảm thấy thế nào?

Ví dụ với "Trăng lồng cổ thụ bóng lồng hoa". Thay "lồng" bằng "chiếu" thì chỉ còn ánh sáng. Giữ "lồng" thì trăng, cây, hoa quấn quýt vào nhau. Vậy chữ "lồng" gợi sự **hòa hợp**.`],
  ['Công thức bốn mảnh', `**Từ ngữ** + **cách dùng** + **gợi ra gì** + **nói lên điều gì**

> Điệp từ "chen" (từ ngữ, cách dùng) làm hiện ra cảnh cỏ cây, đá, hoa phải lấn nhau mà mọc (gợi ra gì), cho thấy nơi đây hoang sơ, hiếm dấu chân người (nói lên điều gì).`],
  ['Các động từ nên dùng khi phân tích', `Thay cho "cho thấy" lặp đi lặp lại, em có thể dùng:

- **gợi, gợi lên, gợi ra:** khi nói về hình ảnh, âm thanh
- **khắc họa, làm hiện lên:** khi nói về nhân vật, cảnh vật
- **nhấn mạnh, tô đậm:** khi nói về phép điệp, đối lập
- **bộc lộ, gửi gắm:** khi nói về tình cảm
- **hé mở, báo trước:** khi nói về chi tiết trong truyện`]],
  vd: [['Tác giả sử dụng từ láy "tẻo teo" rất hay, làm cho câu thơ thêm sinh động, hấp dẫn.', 'Từ láy "tẻo teo" khiến con thuyền nhỏ như một chiếc lá đậu trên mặt ao, nhờ đó không gian mùa thu hiện ra xinh xắn và tĩnh lặng.', '"Hay", "sinh động", "hấp dẫn" là lời khen, chưa phải phân tích. Hãy nói **nhỏ như cái gì** và **làm không gian ra sao**.']] },

{ t: 'Dàn ý bài văn phân tích truyện', mx: [12, 13], mt: ['Có khung dàn ý cho mọi truyện ngắn.', 'Biết chọn chi tiết, không kể lại truyện.', 'Viết được đoạn về nghệ thuật kể chuyện.'],
  lt: [['Khung dàn ý', `**Mở bài:** giới thiệu tác giả, tên truyện, nhận xét chung về chủ đề.

**Thân bài**
- **Tóm tắt** thật ngắn, hai đến ba câu.
- **Ý 1:** chủ đề hoặc tình huống của truyện.
- **Ý 2, ý 3:** nhân vật, chi tiết làm rõ chủ đề.
- **Nghệ thuật:** ngôi kể, tình huống, chi tiết, cách kết truyện, lời văn.

**Kết bài:** giá trị của truyện, điều em nghĩ hoặc sẽ làm khác đi.`],
  ['Kể lại và phân tích khác nhau thế nào?', `- **Kể lại:** nói nhân vật **làm gì**.
- **Phân tích:** nói việc ấy **cho biết điều gì**.

Mẹo: sau mỗi chi tiết, tự thêm chữ "**điều đó cho thấy**" rồi viết tiếp. Nếu không viết tiếp được thì chi tiết ấy chưa cần đưa vào.`],
  ['Nói về nghệ thuật truyện', `Chọn hai trong số này, mỗi thứ viết một, hai câu:

- **Ngôi kể:** người kể xưng "tôi" làm chuyện chân thật, gần gũi.
- **Tình huống:** sự hiểu lầm, sự trùng hợp, một lựa chọn khó.
- **Chi tiết:** một đồ vật, một cử chỉ lặp lại có ý nghĩa.
- **Kết truyện:** kết mở, kết bất ngờ, kết quay về đầu truyện.
- **Lời văn:** giản dị, hóm hỉnh, giàu cảm giác.`]],
  vd: [['Hôm sau, nhân vật "tôi" mang một chiếc ghế đỏ đến đặt cạnh ghế xanh. Bà Năm cười và nói hàng xôi sắp đông khách.', 'Chiếc ghế đỏ "tôi" mang đến hôm sau là một lời xin lỗi không thành tiếng. Cậu không chỉ biết mình sai mà còn muốn làm một việc tốt giống bà.', 'Câu cũ là kể. Câu mới gọi tên **ý nghĩa** của chi tiết và cho thấy **sự thay đổi** của nhân vật.']] },

{ t: 'Phân tích nhân vật', mx: [10, 11], mt: ['Tìm được nét tính cách từ chi tiết.', 'Sắp xếp các nét theo thứ tự hợp lí.', 'Viết được một đoạn cho mỗi nét.'],
  lt: [['Năm chỗ để hiểu một nhân vật', `1. **Hoàn cảnh:** giàu nghèo, gia đình, thời đại.
2. **Ngoại hình:** chỉ nói khi truyện có tả.
3. **Hành động:** đây là nơi lộ tính cách rõ nhất.
4. **Lời nói, suy nghĩ.**
5. **Cách người khác nhìn nhân vật** và cách nhân vật đối xử với người khác.

Ghi nháp thành hai cột: bên trái là chi tiết, bên phải là tính cách.`],
  ['Viết mỗi nét thành một đoạn', `Câu đầu đoạn là **nhận xét**, ví dụ: "Lão Hạc còn là người rất tự trọng." Sau đó đưa hai chi tiết chứng minh, rồi nói điều chi tiết ấy khiến em nghĩ.

Xếp các nét từ dễ thấy đến khó thấy, từ bên ngoài vào bên trong. Nét sâu nhất để cuối.`],
  ['Nhân vật có thay đổi không?', `Nhiều truyện hay vì nhân vật **đổi khác** từ đầu đến cuối: giận rồi hiểu, sợ rồi dám, ích kỉ rồi biết chia sẻ. Nếu có, hãy dành một đoạn để nói:

- Lúc đầu nhân vật thế nào?
- **Điều gì** làm nhân vật thay đổi?
- Sự thay đổi ấy nói lên điều gì?`],
  ['Đừng quên chỗ chưa hoàn hảo', `Nhân vật thật thì có cả điểm yếu. Sơn trong "Gió lạnh đầu mùa" có lúc khoe áo, có lúc sợ mẹ mắng nên đi đòi áo. Nói được những điều ấy, bài viết của em sẽ có chiều sâu hơn là chỉ khen.`]],
  vd: [['Vũ Nương là người vợ rất tốt, rất đáng thương và cũng là người con dâu rất hiếu thảo.', 'Ngày tiễn chồng, Vũ Nương không mong chàng lập công lớn, chỉ xin ngày về mang theo hai chữ bình yên. Với nàng, người thân quý hơn danh vọng.', 'Câu cũ gom ba nét vào một câu, không có bằng chứng. Hãy viết **mỗi nét một đoạn**, có chi tiết đi kèm.']] },

{ t: 'Chi tiết, tình huống và kết truyện', mx: [17, 25], mt: ['Nhận ra chi tiết đáng phân tích.', 'Nói được vai trò của chi tiết.', 'Phân tích được cái hay của đoạn kết.'],
  lt: [['Thế nào là chi tiết đắt?', `Đó là một chi tiết nhỏ mà bỏ đi thì truyện hụt hẳn. Dấu hiệu:

- **Lặp lại** ở đầu và cuối truyện, như cái bóng trên vách.
- **Trái với lời nói**, như gói xôi còn bốc khói khi bà bảo xôi đã nguội.
- **Đồ vật** gắn với tình cảm, như chiếc áo bông cũ.`],
  ['Ba tầng ý nghĩa của chi tiết', `1. **Với câu chuyện:** nó làm truyện rẽ hướng, tạo bất ngờ hay gỡ nút?
2. **Với nhân vật:** nó hé lộ tính cách, tâm trạng nào?
3. **Với chủ đề:** nó gợi suy nghĩ gì về cuộc đời?

Đoạn văn 200 chữ về một chi tiết chỉ cần đi đủ ba tầng này.`],
  ['Tình huống truyện', `Tình huống là hoàn cảnh đặc biệt buộc nhân vật bộc lộ mình. Trả lời hai câu: **tình huống đó là gì** và **nhờ nó ta thấy được điều gì** ở nhân vật. Ví dụ: việc mất phong bì khiến người vội vàng và người bình tĩnh lộ ra rất khác nhau.`],
  ['Kết truyện', `Hỏi: truyện **khép lại** điều gì và **để ngỏ** điều gì? Kết mở thường mời người đọc nghĩ tiếp. Kết quay về hình ảnh ban đầu thì làm nổi bật điều đã thay đổi, hoặc điều không hề thay đổi.`]],
  vd: [['Chi tiết cái bóng rất đặc sắc, thể hiện tài năng của tác giả.', 'Cái bóng xuất hiện hai lần: lần đầu gây ra nỗi oan, lần sau giải oan. Cùng một cái bóng vừa buộc nút vừa gỡ nút cho câu chuyện.', 'Muốn khen tài năng thì phải chỉ ra tài ở **chỗ nào**.']] },

{ t: 'Mở bài và kết bài nghị luận văn học', mx: [2, 11], mt: ['Viết mở bài trong 5 phút.', 'Có bốn cách vào bài để chọn.', 'Viết kết bài không lặp lại mở bài.'],
  lt: [['Mở bài cần đủ ba thứ', `1. **Tên tác phẩm** và tác giả nếu biết.
2. **Vấn đề** đề bài yêu cầu.
3. **Nhận xét chung** của em.

Nếu bí, viết luôn một câu có đủ ba thứ: "Bài thơ 'Thương vợ' của Tú Xương vừa vẽ chân dung bà Tú tần tảo, vừa để lộ tấm lòng của một người chồng biết ơn vợ."`],
  ['Bốn cách dẫn vào', `**Từ đề tài.** "Viết về mẹ, người ta hay chọn những hình ảnh lớn như biển cả, núi cao. Bài thơ này lại chọn một chiếc áo mưa."

**Từ tác giả.** "Nguyễn Du có một biệt tài là tả cảnh mà thành ra tả lòng người."

**Từ một câu hỏi.** "Khi đói đến cùng, con người còn giữ được gì?"

**Từ một sự đối lập.** "Có khách quý, người ta lo mâm cao cỗ đầy. Nguyễn Khuyến thì đón bạn bằng một danh sách những thứ không có."`],
  ['Kết bài: nhìn lại và nhìn ra', `- **Nhìn lại:** một câu khẳng định điều tác phẩm làm được, dùng lời khác với mở bài.
- **Nhìn ra:** điều tác phẩm khiến em nghĩ, nhớ hoặc muốn làm.

Kết bài đẹp thường nhắc lại **một hình ảnh** của tác phẩm, như chiếc ghế, ngọn đèn, mái hiên.`],
  ['Những câu nên bỏ', `- "Văn học là nhân học", "văn học là tấm gương phản chiếu đời sống" mà không liên quan tới bài.
- "Tác phẩm sẽ sống mãi với thời gian."
- "Em rất thích tác phẩm này", rồi hết.`]],
  vd: [['Qua bài thơ, em thấy bài thơ rất hay, tác phẩm sẽ sống mãi trong lòng bạn đọc.', 'Mỗi lần đọc "Cảnh khuya", em lại hình dung ra một người vẫn thức giữa rừng đêm, vừa nghe suối chảy vừa nghĩ cho ngày mai của cả dân tộc.', 'Câu mới giữ lại **một hình ảnh** của bài thơ, nên chỉ hợp với bài này và để lại dư âm.']] },

{ t: 'Đoạn văn 200 chữ về thơ, truyện', mx: [20, 22], mt: ['Viết liền một đoạn, đủ ý trong 20 phút.', 'Chia được số câu cho từng phần.', 'Biết chọn ý khi chữ có hạn.'],
  lt: [['Khung 10 câu', `- **Câu 1:** nêu tên đoạn thơ hoặc chi tiết, kèm nhận xét chung.
- **Câu 2, 3, 4:** phân tích điểm thứ nhất.
- **Câu 5, 6, 7:** phân tích điểm thứ hai.
- **Câu 8:** nói về nghệ thuật, hoặc điều tác giả gửi gắm.
- **Câu 9, 10:** cảm nghĩ, mở rộng rồi kết.

Viết **liền một mạch, không xuống dòng**.`],
  ['Ít chữ thì phải chọn', `Một khổ thơ có thể có năm điều hay, nhưng 200 chữ chỉ đủ cho **hai đến ba điều**. Chọn điều làm rõ nhất yêu cầu của đề, nói cho kĩ. Kể đủ năm điều mà điều nào cũng lướt thì đoạn văn sẽ nhạt.`],
  ['Trích thơ trong đoạn văn', `- Trích **từ, cụm từ** đặt trong ngoặc kép, hòa vào câu của mình.
- Trích hai câu liền thì ngăn bằng dấu gạch chéo: "Cỏ non xanh tận chân trời, / Cành lê trắng điểm một vài bông hoa".
- Không chép lại cả khổ thơ cho đủ chữ.`]],
  vd: [['Khổ thơ sử dụng biện pháp nhân hóa, điệp từ, nói giảm và hình ảnh giản dị để nói lên tình cảm của cháu đối với bà.', 'Lời gọi "Khói ơi" biến làn khói mỏng thành người đưa tin, vì chỉ có khói mới biết đường về căn bếp của bà.', 'Liệt kê bốn biện pháp không bằng phân tích kĩ **một** biện pháp.']] },

{ t: 'Nối ý, liên hệ và so sánh', mx: [3, 19], mt: ['Chuyển từ ý này sang ý khác cho mượt.', 'Liên hệ tác phẩm khác mà không lạc đề.', 'Làm được đề so sánh ngắn.'],
  lt: [['Câu chuyển ý', `Một câu chuyển tốt **nhắc ý cũ** rồi **mở ý mới**:

- "Từ cảnh nhìn thấy, bài thơ chuyển sang âm thanh nghe thấy."
- "Nếu trận đánh cho ta thấy chàng có sức mạnh, thì lời từ chối cho ta thấy chàng có nhân cách."
- "Bà Tú không kể, vậy ai đã kể?"

Hạn chế "Tiếp theo", "Ngoài ra", "Bên cạnh đó" ở đầu mọi đoạn.`],
  ['Liên hệ tác phẩm khác', `Chỉ một, hai câu, và phải **quay về** bài đang viết.

> Cũng là "ta với ta", trong "Qua Đèo Ngang" đó là một người lẻ loi, còn ở đây là hai người bạn hiểu nhau. Nhờ vậy ta thấy rõ niềm vui trong câu thơ của Nguyễn Khuyến.

Chỉ trích những câu em nhớ **chắc chắn**. Trích sai còn mất điểm hơn không trích.`],
  ['Đề yêu cầu so sánh', `1. Nêu **điểm giống** trước, ngắn thôi.
2. Nêu **điểm khác** theo từng mặt: hình ảnh, từ ngữ, tình cảm. Mỗi mặt nói cả hai bên.
3. Giải thích **vì sao** khác và sự khác ấy hay ở đâu.

Dùng các từ nối: "nếu… thì", "trong khi", "còn", "ngược lại", "cả hai đều".`]],
  vd: [['Ngoài ra, khổ hai nói về lúc con đã lớn. Ngoài ra, khổ ba nói về ước mong của con.', 'Nhớ mẹ rồi, người con muốn làm một điều gì đó cho mẹ. Ước mong ấy nằm trọn trong khổ thơ cuối.', 'Câu chuyển ý dựa vào **mạch cảm xúc** của bài thơ sẽ tự nhiên hơn từ nối đặt sẵn.']] },

{ t: 'Truyện thơ Nôm, truyện truyền kì: cần lưu ý gì', mx: [7, 14], mt: ['Hiểu các bút pháp hay gặp ở văn học trung đại.', 'Phân tích được yếu tố kì ảo.', 'Tránh dùng cách nghĩ hôm nay để chê người xưa.'],
  lt: [['Bút pháp hay gặp', `- **Ước lệ:** dùng hình ảnh quen thuộc của văn chương xưa, lấy thiên nhiên để tả người. Ví dụ "làn thu thủy, nét xuân sơn".
- **Tả cảnh ngụ tình:** mượn cảnh nói lòng người. Ví dụ tám câu "buồn trông".
- **Điển tích:** nhắc một câu chuyện cũ để nói gọn mà nhiều nghĩa. Ví dụ Triệu Tử phá vòng vây.

Gọi tên bút pháp xong, nhớ nói **tác dụng** trong câu thơ cụ thể.`],
  ['Đọc truyện thơ Nôm', `Xác định ba điều: đoạn trích nằm ở **đâu trong truyện**, **ai** đang nói hoặc đang nghĩ, tác giả dùng lời kể, lời thoại hay lời **nửa trực tiếp**. Nhân vật trong truyện thơ Nôm thường thể hiện rõ cái tốt, cái xấu, thể hiện ước mơ công bằng của người dân.`],
  ['Yếu tố kì ảo', `Trả lời ba câu:

1. Chi tiết kì ảo **nào** xuất hiện và vào **lúc nào**?
2. Nó giúp nhân vật hay câu chuyện **điều gì**?
3. Nó gửi gắm **ước mơ** nào mà đời thực không có?

Tốt hơn nữa, chỉ ra chỗ kì ảo **chạm vào đời thực**, như vết bùn dưới chân hạc đá.`],
  ['Đặt nhân vật vào thời của họ', `Hỏi "sao Vũ Nương không bỏ đi?" là nghĩ theo ngày nay. Thời ấy, người phụ nữ gần như không có chỗ nào khác để sống với danh dự của mình. Hiểu điều đó, em sẽ thấy tác giả đang lên án **xã hội**, không phải trách nhân vật yếu đuối.`]],
  vd: [['Yếu tố kì ảo làm cho câu chuyện thêm li kì, hấp dẫn người đọc.', 'Con hạc đá bay đến đúng lúc con người không còn cách nào cứu Đỗ. Yếu tố kì ảo nói hộ niềm tin của dân: người ngay thẳng cuối cùng sẽ được che chở.', 'Câu cũ đúng với mọi truyện có yếu tố kì ảo. Câu mới nói rõ chi tiết, thời điểm và **ước mơ** gửi trong đó.']] },

{ t: 'Mười lỗi hay gặp và bảng tự soát', mx: [13, 18], mt: ['Nhận ra lỗi của mình.', 'Sửa nhanh trong 3 phút cuối.'],
  lt: [['Mười lỗi hay gặp', `1. **Diễn xuôi** thơ hoặc **kể lại** truyện.
2. Khen "hay", "sinh động", "hấp dẫn" mà không nói vì sao.
3. Kể tên biện pháp tu từ rồi bỏ đó.
4. Trích sai câu, sai tên nhân vật, sai tên tác giả.
5. Bịa thông tin về tác giả, hoàn cảnh sáng tác.
6. Viết một đoạn dài cả trang, không chia ý.
7. Chỉ nói nội dung, quên nghệ thuật.
8. Lạc sang bàn chuyện xã hội, bỏ quên tác phẩm.
9. Lẫn lộn **tác giả** với **nhân vật "tôi"**. Với thơ, nên viết "nhân vật trữ tình" hoặc "người con trong bài thơ".
10. Chép bài mẫu cho đề khác, nên câu chữ không khớp văn bản.`],
  ['Bảng tự soát trước khi nộp', `- Mở bài có tên tác phẩm và đúng vấn đề của đề bài.
- Mỗi đoạn thân bài mở đầu bằng một **nhận xét**.
- Mỗi nhận xét có ít nhất **một lời trích hoặc chi tiết**.
- Sau lời trích có câu nói nó **gợi ra điều gì**.
- Có đoạn hoặc câu nói về **nghệ thuật**.
- Kết bài không chép lại mở bài.
- Tên riêng, dấu ngoặc kép, chính tả đã được kiểm tra.`],
  ['Dùng bài mẫu sao cho đúng', `Đọc bài mẫu để học **cách làm**: người viết mở đoạn thế nào, trích ra sao, từ một chữ nghĩ ra điều gì. Sau đó gấp lại và tự viết bằng lời của mình.

Học thuộc nguyên văn vừa dễ bị nhận ra, vừa không dùng được khi đề cho bài thơ lạ.`]],
  vd: [['Tác giả đi học xa nên rất nhớ bà và nhớ nồi khoai của bà.', 'Người cháu trong bài thơ đi học xa, nỗi nhớ bà được gửi vào một hình ảnh thật cụ thể: "nồi khoai ủ trong tro".', 'Người nói trong bài thơ chưa chắc là tác giả. Viết "người cháu trong bài thơ" là an toàn và chính xác.']] },
];
