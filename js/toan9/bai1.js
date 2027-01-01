// Toán 9, bài 1 đến 10: bài giảng. Cùng khuôn với js/bai: t tên, mt mục tiêu, lt lý thuyết, vd ví dụ, dang dạng bài, loi lỗi hay gặp, ct công thức
BAI[1] = { t: 'Khái niệm phương trình và hệ hai phương trình bậc nhất hai ẩn', mt: ['Nhận ra phương trình bậc nhất hai ẩn và hiểu nghiệm của nó là gì', 'Kiểm tra một cặp số có phải nghiệm của phương trình, của hệ không', 'Biểu diễn tập nghiệm bằng một đường thẳng'],
lt: [
['Phương trình bậc nhất hai ẩn', T`Là phương trình dạng $ax+by=c$, trong đó $a$, $b$, $c$ là các số đã biết, $a$ và $b$ không cùng bằng $0$.

Ví dụ: mua $x$ cây bút giá $3$ nghìn và $y$ quyển vở giá $5$ nghìn hết $30$ nghìn thì $3x+5y=30$.`],
['Nghiệm là một cặp số', T`Cặp số $(x_0;y_0)$ là nghiệm nếu thay $x=x_0$, $y=y_0$ vào thì hai vế bằng nhau. Viết đúng thứ tự: số đứng trước là $x$, số đứng sau là $y$.

Cho $x$ một giá trị bất kì, ta tính được $y$ tương ứng. Vì vậy phương trình bậc nhất hai ẩn **luôn có vô số nghiệm**. Các nghiệm xếp thành một đường thẳng.` + HV('Phương trình bậc nhất hai ẩn')],
['Hệ hai phương trình', T`Hệ gồm hai phương trình bậc nhất hai ẩn viết trong một dấu ngoặc nhọn. Nghiệm của hệ là cặp số thỏa mãn **cả hai** phương trình, tức là điểm chung của hai đường thẳng.` + HV('Hệ có một nghiệm')]],
vd: [{ d: T`Cho phương trình $2x+y=5$. a) Cặp số $(1;3)$ và $(3;1)$, cặp nào là nghiệm? b) Viết nghiệm tổng quát.`, g: [T`Thay $(1;3)$: $2\cdot1+3=5$, đúng.`, T`Thay $(3;1)$: $2\cdot3+1=7$, khác $5$ nên không phải nghiệm.`, T`Chuyển vế: $y=-2x+5$.`], k: T`$(1;3)$ là nghiệm. Nghiệm tổng quát $(x;-2x+5)$ với $x$ tùy ý.` }],
dang: [
{ t: 'Kiểm tra nghiệm của hệ', id: 'h1b', nb: 'Đề cho hệ và vài cặp số.', c: ['Thay cặp số vào phương trình thứ nhất.', 'Đúng thì thay tiếp vào phương trình thứ hai.', 'Đúng cả hai mới là nghiệm của hệ.'], d: T`$(2;-1)$ có là nghiệm của hệ $\begin{cases}x+y=1\\3x-y=7\end{cases}$ không?`, g: [T`$2+(-1)=1$, đúng.`, T`$3\cdot2-(-1)=7$, đúng.`], k: 'Có' },
{ t: 'Tìm hệ số khi biết một nghiệm', id: 'h1c', nb: 'Phương trình còn một chữ chưa biết, cho sẵn một nghiệm.', c: [T`Thay $x$, $y$ bằng nghiệm đã cho.`, 'Giải phương trình một ẩn còn lại.'], d: T`Tìm $m$ để $(2;3)$ là nghiệm của $mx+y=11$.`, g: [T`$2m+3=11$.`, T`$2m=8$.`], k: T`$m=4$` }],
loi: [T`Đổi chỗ hai số: $(1;3)$ khác $(3;1)$.`, 'Thấy cặp số đúng với một phương trình đã vội kết luận là nghiệm của hệ.'],
ct: [['Dạng chung', T`ax+by=c`], ['Nghiệm tổng quát', T`y=-\frac abx+\frac cb`]] };

BAI[2] = { t: 'Giải hệ hai phương trình bậc nhất hai ẩn', mt: ['Giải hệ bằng phương pháp thế', 'Giải hệ bằng phương pháp cộng đại số', 'Biết khi nào hệ vô nghiệm, vô số nghiệm'],
lt: [
['Phương pháp thế', T`1. Từ một phương trình, biểu diễn ẩn này theo ẩn kia (chọn ẩn có hệ số $1$ hoặc $-1$ cho dễ).
2. Thế vào phương trình còn lại, được phương trình một ẩn.
3. Giải ra rồi tìm ẩn kia.`],
['Phương pháp cộng đại số', T`1. Nhân hai vế mỗi phương trình với số thích hợp để hệ số của một ẩn **bằng nhau** hoặc **đối nhau**.
2. Hệ số đối nhau thì cộng, bằng nhau thì trừ từng vế để mất một ẩn.
3. Giải ẩn còn lại rồi thay ngược vào một phương trình ban đầu.`],
['Hệ không phải lúc nào cũng có một nghiệm', T`Nếu cộng, trừ mà mất cả hai ẩn:

- còn lại $0=5$ (vô lí): hệ **vô nghiệm**;
- còn lại $0=0$ (luôn đúng): hệ **có vô số nghiệm**.` + HV('Hệ vô nghiệm')]],
vd: [{ d: T`Giải hệ $\begin{cases}2x+3y=7\\x-y=1\end{cases}$ bằng hai cách.`, g: [T`**Thế:** từ phương trình sau $x=y+1$. Thay vào phương trình đầu: $2(y+1)+3y=7$, tức $5y=5$, $y=1$, $x=2$.`, T`**Cộng:** nhân phương trình sau với $3$: $3x-3y=3$. Cộng với phương trình đầu: $5x=10$, $x=2$, $y=1$.`], k: T`$(2;1)$` }],
dang: [
{ t: 'Giải hệ phương trình', id: 'h2a', nb: 'Đề cho hệ với hệ số là số.', c: ['Có ẩn hệ số 1 thì dùng phép thế.', 'Không có thì dùng phép cộng đại số.', 'Thay nghiệm vào cả hai phương trình để kiểm tra.'], d: T`Giải hệ $\begin{cases}3x+2y=8\\3x-y=5\end{cases}$.`, g: [T`Trừ từng vế: $3y=3$, $y=1$.`, T`$3x=5+1=6$.`], k: T`$(2;1)$` },
{ t: 'Xét số nghiệm của hệ', id: 'h2c', nb: 'Hỏi hệ có một, vô số hay không có nghiệm.', c: ['Lập ba tỉ số các hệ số tương ứng.', 'Hai tỉ số đầu khác nhau: một nghiệm.', 'Hai tỉ số đầu bằng nhau, khác tỉ số thứ ba: vô nghiệm. Cả ba bằng nhau: vô số nghiệm.'], d: T`Hệ $\begin{cases}x-2y=3\\2x-4y=7\end{cases}$ có mấy nghiệm?`, g: [T`$\frac21=\frac{-4}{-2}=2$ nhưng $\frac73\ne2$.`], k: 'Vô nghiệm' },
{ t: 'Đường thẳng qua hai điểm', id: 'h2e', nb: T`Tìm $a$, $b$ để đồ thị $y=ax+b$ đi qua hai điểm cho trước.`, c: ['Thay tọa độ từng điểm vào hàm số.', T`Giải hệ hai ẩn $a$, $b$.`], d: T`Đồ thị $y=ax+b$ đi qua $A(1;5)$, $B(3;9)$. Tìm $a$, $b$.`, g: [T`$a+b=5$ và $3a+b=9$.`, T`Trừ: $2a=4$, $a=2$, $b=3$.`], k: T`$a=2$, $b=3$` }],
loi: ['Nhân một phương trình với một số mà quên nhân vế phải.', T`Trừ từng vế với số âm: $2y-(-3y)=5y$, không phải $-y$.`],
ct: [['Một nghiệm', T`\frac{a'}a\ne\frac{b'}b`], ['Vô nghiệm', T`\frac{a'}a=\frac{b'}b\ne\frac{c'}c`]] };

BAI[3] = { t: 'Giải bài toán bằng cách lập hệ phương trình', mt: ['Chuyển lời văn thành hai phương trình', 'Giải các bài mua bán, chuyển động, số có hai chữ số, phần trăm'],
lt: [
['Ba bước làm', T`**Bước 1. Lập hệ.** Chọn hai ẩn, ghi đơn vị và điều kiện. Tìm **hai dữ kiện** trong đề, mỗi dữ kiện viết thành một phương trình.

**Bước 2. Giải hệ.**

**Bước 3. Trả lời.** Xem nghiệm có hợp điều kiện không rồi viết câu trả lời đúng điều đề hỏi.`],
['Các quan hệ hay dùng', T`- Tiền $=$ số lượng $\cdot$ đơn giá.
- Quãng đường $s=v\cdot t$. Đi ngược chiều gặp nhau thì cộng hai quãng đường.
- Số có hai chữ số $\overline{xy}=10x+y$.
- Vượt mức $p\%$: làm thêm $\frac{p}{100}x$.`]],
vd: [{ d: 'Mua 3 kg táo và 2 kg cam hết 190 nghìn đồng. Mua 1 kg táo và 4 kg cam hết 180 nghìn đồng. Tính giá mỗi loại.', g: [T`Gọi giá 1 kg táo là $x$, 1 kg cam là $y$ (nghìn đồng), $x,y>0$.`, T`$\begin{cases}3x+2y=190\\x+4y=180\end{cases}$`, T`Nhân phương trình đầu với $2$: $6x+4y=380$. Trừ phương trình sau: $5x=200$, $x=40$, $y=35$.`], k: 'Táo 40 nghìn đồng, cam 35 nghìn đồng một ki lô gam.' }],
dang: [
{ t: 'Bài toán mua bán', id: 'h3b', nb: 'Hai lần mua với số lượng khác nhau.', c: ['Ẩn là giá mỗi loại.', 'Mỗi lần mua cho một phương trình.'], d: '2 vé người lớn và 1 vé trẻ em hết 110 nghìn; 1 vé người lớn và 1 vé trẻ em hết 70 nghìn. Tính giá vé người lớn.', g: [T`$2x+y=110$, $x+y=70$.`, T`Trừ từng vế: $x=40$.`], k: '40 nghìn đồng' },
{ t: 'Bài toán chuyển động', id: 'h3c', nb: 'Hai xe đi ngược chiều hoặc cùng chiều.', c: ['Ẩn là tốc độ hai xe.', 'Một phương trình từ hiệu tốc độ, một phương trình từ tổng quãng đường.'], d: 'Hai xe cách nhau 200 km đi ngược chiều, gặp nhau sau 2 giờ. Xe thứ nhất nhanh hơn 10 km/h. Tính tốc độ mỗi xe.', g: [T`$x-y=10$.`, T`$2x+2y=200$, tức $x+y=100$.`, T`$x=55$, $y=45$.`], k: '55 km/h và 45 km/h' },
{ t: 'Bài toán phần trăm', id: 'h3e', nb: 'Hai tháng, hai tổ, vượt mức.', c: ['Ẩn là số sản phẩm tháng đầu.', 'Phương trình thứ hai chỉ viết phần làm thêm cho gọn.'], d: 'Tháng đầu hai tổ làm 800 sản phẩm. Tháng sau tổ I vượt 15%, tổ II vượt 20% nên cả hai làm 945 sản phẩm. Tìm số sản phẩm tháng đầu của mỗi tổ.', g: [T`$x+y=800$.`, T`$0{,}15x+0{,}2y=145$.`, T`Nhân phương trình đầu với $0{,}2$: $0{,}2x+0{,}2y=160$. Trừ: $0{,}05x=15$, $x=300$.`], k: 'Tổ I 300, tổ II 500 sản phẩm' }],
loi: ['Quên đặt điều kiện và đơn vị cho ẩn.', T`Viết số có hai chữ số là $xy$ (thành tích). Phải viết $10x+y$.`],
ct: [['Số có hai chữ số', T`\overline{xy}=10x+y`], ['Quãng đường', T`s=vt`]] };

BAI[4] = { t: 'Phương trình quy về phương trình bậc nhất một ẩn', mt: ['Giải phương trình tích', 'Giải phương trình chứa ẩn ở mẫu, biết loại nghiệm không thỏa mãn'],
lt: [
['Phương trình tích', T`Một tích bằng $0$ khi có ít nhất một thừa số bằng $0$:

$(ax+b)(cx+d)=0$ khi $ax+b=0$ hoặc $cx+d=0$.

Nhiều phương trình chưa có dạng này. Hãy **chuyển hết sang một vế** rồi đặt nhân tử chung.`],
['Phương trình chứa ẩn ở mẫu', T`1. Tìm **điều kiện xác định**: mọi mẫu khác $0$.
2. Quy đồng rồi khử mẫu.
3. Giải phương trình vừa nhận được.
4. **Đối chiếu điều kiện**, loại giá trị làm mẫu bằng $0$.`]],
vd: [{ d: T`Giải phương trình $\frac{x}{x-2}+\frac{1}{x}=\frac{4}{x(x-2)}$.`, g: [T`Điều kiện: $x\ne2$ và $x\ne0$.`, T`Quy đồng, khử mẫu: $x^2+(x-2)=4$.`, T`$x^2+x-6=0$, tức $(x-2)(x+3)=0$.`, T`$x=2$ (loại vì làm mẫu bằng $0$) hoặc $x=-3$ (nhận).`], k: T`$x=-3$` }],
dang: [
{ t: 'Giải phương trình tích', id: 'h4a', nb: 'Vế trái là tích, vế phải bằng 0.', c: ['Cho từng thừa số bằng 0.', 'Giải từng phương trình bậc nhất.'], d: T`Giải $(3x-6)(x+4)=0$.`, g: [T`$3x-6=0$ khi $x=2$.`, T`$x+4=0$ khi $x=-4$.`], k: T`$x=2$, $x=-4$` },
{ t: 'Đưa về phương trình tích', id: 'h4e', nb: 'Hai vế có nhân tử giống nhau.', c: ['Chuyển sang một vế.', 'Đặt nhân tử chung. Không chia hai vế cho biểu thức chứa ẩn.'], d: T`Giải $x(x-3)=5(x-3)$.`, g: [T`$x(x-3)-5(x-3)=0$.`, T`$(x-3)(x-5)=0$.`], k: T`$x=3$, $x=5$` },
{ t: 'Giải phương trình chứa ẩn ở mẫu', id: 'h4c', nb: 'Ẩn nằm dưới mẫu.', c: ['Viết điều kiện trước.', 'Nhân chéo hoặc quy đồng.', 'Đối chiếu điều kiện.'], d: T`Giải $\frac{3}{x-1}=\frac{2}{x+1}$.`, g: [T`Điều kiện $x\ne1$, $x\ne-1$.`, T`$3(x+1)=2(x-1)$, tức $x=-5$.`], k: T`$x=-5$` }],
loi: [T`Chia hai vế cho $x-3$ làm mất nghiệm $x=3$.`, 'Quên điều kiện xác định nên nhận cả nghiệm làm mẫu bằng 0.'],
ct: [['Phương trình tích', T`A\cdot B=0\iff A=0\text{ hoặc }B=0`]] };

BAI[5] = { t: 'Bất đẳng thức và tính chất', mt: ['Viết và đọc đúng các dấu bất đẳng thức', 'Dùng tính chất cộng, nhân để so sánh, chứng minh'],
lt: [
['Bất đẳng thức là gì?', T`Là hệ thức dạng $a>b$, $a<b$, $a\ge b$ hoặc $a\le b$.

- "$x$ không nhỏ hơn $5$", "ít nhất là $5$": $x\ge5$.
- "$x$ không lớn hơn $5$", "nhiều nhất là $5$": $x\le5$.` + HV('Thứ tự trên trục số')],
['Cộng hai vế với cùng một số', T`Bất đẳng thức **giữ nguyên chiều**: $a<b$ thì $a+c<b+c$, với $c$ dương, âm hay bằng $0$ đều đúng.`],
['Nhân hai vế với cùng một số', T`- Nhân với số **dương**: giữ chiều.
- Nhân với số **âm**: **đổi chiều**.` + HV('Nhân với số âm thì đổi chiều')]],
vd: [{ d: T`Cho $a>b$. Chứng minh $5-2a<7-2b$.`, g: [T`Nhân hai vế $a>b$ với $-2$: $-2a<-2b$.`, T`Cộng $5$: $5-2a<5-2b$.`, T`Mà $5-2b<7-2b$ nên theo tính chất bắc cầu $5-2a<7-2b$.`], k: 'Điều phải chứng minh.' }],
dang: [
{ t: 'So sánh hai số từ một bất đẳng thức', id: 'h5d', nb: T`Cho $ma+c<mb+c$, hỏi quan hệ của $a$ và $b$.`, c: ['Bỏ số hạng giống nhau.', 'Chia cho hệ số, nhớ đổi chiều nếu hệ số âm.'], d: T`Biết $-3a+1>-3b+1$. So sánh $a$ và $b$.`, g: [T`$-3a>-3b$.`, T`Chia cho $-3$, đổi chiều.`], k: T`$a<b$` },
{ t: 'Giá trị lớn nhất, nhỏ nhất đơn giản', id: 'h5e', nb: T`Biết $a\ge k$, hỏi giá trị nhỏ nhất hoặc lớn nhất của $ma+n$.`, c: [T`Nhân hai vế với $m$.`, T`Cộng $n$ vào hai vế.`, 'Nói rõ dấu bằng xảy ra khi nào.'], d: T`Cho $a\ge2$. Tìm giá trị lớn nhất của $9-4a$.`, g: [T`$-4a\le-8$.`, T`$9-4a\le1$, dấu bằng khi $a=2$.`], k: T`$1$` }],
loi: ['Nhân hai vế với số âm mà quên đổi chiều.', T`Đọc "không nhỏ hơn" thành $<$.`],
ct: [['Cộng', T`a<b\Rightarrow a+c<b+c`], ['Nhân số âm', T`a<b,c<0\Rightarrow ac>bc`]] };

BAI[6] = { t: 'Bất phương trình bậc nhất một ẩn', mt: ['Giải bất phương trình bậc nhất một ẩn', 'Tìm nghiệm nguyên và giải bài toán thực tế'],
lt: [
['Dạng và nghiệm', T`Là bất phương trình dạng $ax+b>0$ (hoặc $<$, $\ge$, $\le$) với $a\ne0$. Nghiệm là các giá trị của $x$ làm bất phương trình đúng. Thường có **vô số nghiệm** nên viết dạng $x>2$, $x\le-1$…` + HV('Nghiệm của bất phương trình')],
['Cách giải', T`1. Chuyển hạng tử chứa $x$ sang một vế, số sang vế kia (**đổi dấu** khi chuyển vế).
2. Chia hai vế cho hệ số của $x$: số dương giữ chiều, số âm **đổi chiều**.`]],
vd: [{ d: T`Giải bất phương trình $3-2x\ge x-9$.`, g: [T`Chuyển vế: $-2x-x\ge-9-3$.`, T`$-3x\ge-12$.`, T`Chia cho $-3$, đổi chiều: $x\le4$.`], k: T`$x\le4$` }],
dang: [
{ t: 'Giải bất phương trình', id: 'h6a', nb: 'Hỏi nghiệm của bất phương trình.', c: ['Chuyển vế, thu gọn.', 'Chia cho hệ số, xem dấu của hệ số.'], d: T`Giải $-4x+8<0$.`, g: [T`$-4x<-8$.`, T`Chia cho $-4$: $x>2$.`], k: T`$x>2$` },
{ t: 'Nghiệm nguyên lớn nhất, nhỏ nhất', id: 'h6c', nb: 'Hỏi số nguyên lớn nhất hoặc nhỏ nhất thỏa mãn.', c: ['Giải bất phương trình.', 'Viết dạng số thập phân rồi chọn số nguyên.'], d: T`Tìm số nguyên $x$ lớn nhất thỏa $3x-1<10$.`, g: [T`$3x<11$, $x<\frac{11}3\approx3{,}67$.`], k: T`$3$` },
{ t: 'Bài toán thực tế', id: 'h6e', nb: 'Có từ "không quá", "ít nhất", "đủ tiền".', c: ['Đặt ẩn là số lượng cần tìm.', 'Viết bất phương trình.', 'Làm tròn hợp lí theo tình huống.'], d: 'Có 100 nghìn đồng, mỗi quyển vở 12 nghìn đồng. Mua được nhiều nhất mấy quyển?', g: [T`$12x\le100$.`, T`$x\le8{,}33$ nên lấy $8$.`], k: '8 quyển' }],
loi: ['Chia cho số âm mà không đổi chiều.', 'Bài thực tế làm tròn lên khi phải làm tròn xuống: còn thiếu tiền thì không mua thêm được.'],
ct: [['a > 0', T`ax>b\iff x>\frac ba`], ['a < 0', T`ax>b\iff x<\frac ba`]] };

BAI[7] = { t: 'Căn bậc hai và căn thức bậc hai', mt: ['Phân biệt căn bậc hai với căn bậc hai số học', 'Tìm điều kiện xác định của căn thức', T`Dùng đúng công thức $\sqrt{A^2}=|A|$`],
lt: [
['Căn bậc hai của một số', T`$x$ là căn bậc hai của $a$ nếu $x^2=a$.

- Số dương $a$ có **hai** căn bậc hai: $\sqrt a$ và $-\sqrt a$.
- Số $0$ có một căn bậc hai là $0$.
- Số âm **không có** căn bậc hai.

Kí hiệu $\sqrt a$ luôn chỉ số **không âm**: $\sqrt{9}=3$, không viết $\sqrt9=\pm3$.` + HV('Căn bậc hai')],
['Căn thức bậc hai và điều kiện', T`$\sqrt A$ xác định khi $A\ge0$. Ví dụ $\sqrt{3-x}$ xác định khi $3-x\ge0$, tức $x\le3$.`],
['Căn của một bình phương', T`$\sqrt{A^2}=|A|$: bằng $A$ nếu $A\ge0$, bằng $-A$ nếu $A<0$. Kết quả của căn không bao giờ âm.`]],
vd: [{ d: T`Rút gọn: a) $\sqrt{(\sqrt3-2)^2}$; b) $\sqrt{x^2-4x+4}$ với $x<2$.`, g: [T`a) $|\sqrt3-2|$. Vì $\sqrt3<2$ nên bằng $2-\sqrt3$.`, T`b) $\sqrt{(x-2)^2}=|x-2|$.`, T`Với $x<2$ thì $x-2<0$ nên bằng $2-x$.`], k: T`a) $2-\sqrt3$; b) $2-x$` }],
dang: [
{ t: 'Tìm điều kiện xác định', id: 'h7b', nb: 'Hỏi căn thức có nghĩa khi nào.', c: [T`Cho biểu thức dưới căn $\ge0$.`, 'Giải bất phương trình, nhớ đổi chiều khi chia số âm.'], d: T`Tìm điều kiện của $\sqrt{10-5x}$.`, g: [T`$10-5x\ge0$.`, T`$-5x\ge-10$, chia cho $-5$.`], k: T`$x\le2$` },
{ t: 'Rút gọn căn của bình phương', id: 'h7c', nb: T`Dưới căn là một bình phương.`, c: [T`Viết thành $|A|$.`, T`Xét dấu của $A$ để bỏ dấu giá trị tuyệt đối.`], d: T`Rút gọn $\sqrt{(3-\sqrt{10})^2}$.`, g: [T`$|3-\sqrt{10}|$.`, T`$3=\sqrt9<\sqrt{10}$.`], k: T`$\sqrt{10}-3$` }],
loi: [T`Viết $\sqrt{(-5)^2}=-5$. Đúng phải là $5$.`, T`Lẫn "các căn bậc hai của $16$" (là $4$ và $-4$) với "$\sqrt{16}$" (là $4$).`],
ct: [['Điều kiện', T`\sqrt A:\ A\ge0`], ['Bình phương', T`\sqrt{A^2}=|A|`]] };

BAI[8] = { t: 'Khai căn bậc hai với phép nhân và phép chia', mt: ['Nhân, chia các căn bậc hai', 'Khai căn một tích, một thương'],
lt: [
['Căn và phép nhân', T`Với $A\ge0$, $B\ge0$: $\sqrt A\cdot\sqrt B=\sqrt{A\cdot B}$.

Dùng được cả hai chiều: gộp vào để tính $\sqrt2\cdot\sqrt8=\sqrt{16}=4$, tách ra để khai $\sqrt{49\cdot100}=7\cdot10=70$.` + HV('Căn của tích hai số')],
['Căn và phép chia', T`Với $A\ge0$, $B>0$: $\frac{\sqrt A}{\sqrt B}=\sqrt{\frac AB}$.`],
['Không có quy tắc cho phép cộng', T`$\sqrt{9+16}=\sqrt{25}=5$, còn $\sqrt9+\sqrt{16}=3+4=7$. Hai kết quả khác nhau, nên $\sqrt{A+B}\ne\sqrt A+\sqrt B$.`]],
vd: [{ d: T`Tính: a) $\sqrt{12}\cdot\sqrt3$; b) $\sqrt{17^2-8^2}$; c) $\frac{\sqrt{98}}{\sqrt2}$.`, g: [T`a) $\sqrt{12\cdot3}=\sqrt{36}=6$.`, T`b) $\sqrt{(17-8)(17+8)}=\sqrt{9\cdot25}=3\cdot5=15$.`, T`c) $\sqrt{\frac{98}2}=\sqrt{49}=7$.`], k: T`$6$; $15$; $7$` }],
dang: [
{ t: 'Nhân, chia hai căn', id: 'h8a', nb: 'Hai căn mà riêng từng căn không ra số đẹp.', c: ['Gộp vào một căn.', 'Tính bên trong rồi khai căn.'], d: T`Tính $\sqrt5\cdot\sqrt{45}$.`, g: [T`$\sqrt{5\cdot45}=\sqrt{225}=15$.`], k: T`$15$` },
{ t: 'Khai căn hiệu hai bình phương', id: 'h8c', nb: T`Dưới căn có dạng $a^2-b^2$.`, c: ['Phân tích thành tích.', 'Khai căn từng thừa số nếu được.'], d: T`Tính $\sqrt{13^2-12^2}$.`, g: [T`$(13-12)(13+12)=1\cdot25$.`, T`$\sqrt{25}=5$.`], k: T`$5$` }],
loi: [T`Tính $\sqrt{13^2-12^2}=13-12=1$. Sai, vì không có quy tắc khai căn một hiệu.`],
ct: [['Nhân', T`\sqrt A\sqrt B=\sqrt{AB}`], ['Chia', T`\frac{\sqrt A}{\sqrt B}=\sqrt{\frac AB}`]] };

BAI[9] = { t: 'Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai', mt: ['Đưa thừa số ra ngoài, vào trong dấu căn', 'Trục căn thức ở mẫu', 'Rút gọn biểu thức và trả lời câu hỏi kèm theo'],
lt: [
['Đưa thừa số ra ngoài, vào trong', T`- Ra ngoài: $\sqrt{a^2b}=a\sqrt b$ với $a\ge0$. Ví dụ $\sqrt{50}=\sqrt{25\cdot2}=5\sqrt2$.
- Vào trong: $a\sqrt b=\sqrt{a^2b}$ với $a\ge0$. Ví dụ $2\sqrt3=\sqrt{12}$.

Các căn có phần trong giống nhau thì cộng, trừ được như $3\sqrt2+5\sqrt2=8\sqrt2$.`],
['Trục căn thức ở mẫu', T`- Mẫu là $\sqrt B$: nhân tử và mẫu với $\sqrt B$.
- Mẫu là $\sqrt A-\sqrt B$: nhân với **biểu thức liên hợp** $\sqrt A+\sqrt B$, vì $(\sqrt A-\sqrt B)(\sqrt A+\sqrt B)=A-B$.`],
['Rút gọn biểu thức chứa ẩn', T`1. Viết điều kiện xác định.
2. Phân tích mẫu thành nhân tử. Hay gặp: $x-4=(\sqrt x-2)(\sqrt x+2)$.
3. Quy đồng, thu gọn tử, rút gọn.
4. Trả lời câu hỏi kèm theo, đối chiếu điều kiện.`]],
vd: [{ d: T`Cho $P=\frac{\sqrt x}{\sqrt x-3}-\frac{6\sqrt x}{x-9}$ với $x\ge0$, $x\ne9$. Rút gọn $P$ rồi tính $P$ khi $x=16$.`, g: [T`$x-9=(\sqrt x-3)(\sqrt x+3)$.`, T`$P=\frac{\sqrt x(\sqrt x+3)-6\sqrt x}{(\sqrt x-3)(\sqrt x+3)}=\frac{x-3\sqrt x}{(\sqrt x-3)(\sqrt x+3)}$.`, T`Tử là $\sqrt x(\sqrt x-3)$ nên $P=\frac{\sqrt x}{\sqrt x+3}$.`, T`Khi $x=16$: $P=\frac{4}{4+3}=\frac47$.`], k: T`$P=\frac{\sqrt x}{\sqrt x+3}$; $P=\frac47$` }],
dang: [
{ t: 'Cộng trừ căn đồng dạng', id: 'h9b', nb: 'Nhiều căn cộng trừ với nhau.', c: ['Đưa thừa số ra ngoài để phần trong căn giống nhau.', 'Cộng, trừ các hệ số.'], d: T`Rút gọn $\sqrt{27}+2\sqrt{12}-\sqrt3$.`, g: [T`$\sqrt{27}=3\sqrt3$, $2\sqrt{12}=4\sqrt3$.`, T`$(3+4-1)\sqrt3$.`], k: T`$6\sqrt3$` },
{ t: 'Trục căn ở mẫu', id: 'h9c', nb: 'Mẫu còn dấu căn.', c: ['Nhân tử và mẫu với biểu thức liên hợp.', 'Thu gọn mẫu rồi rút gọn.'], d: T`Trục căn ở mẫu của $\frac{6}{\sqrt7-2}$.`, g: [T`Nhân với $\sqrt7+2$: mẫu bằng $7-4=3$.`, T`$\frac{6(\sqrt7+2)}3$.`], k: T`$2\sqrt7+4$` },
{ t: 'Tìm x khi biết giá trị biểu thức', id: 'h9f', nb: T`Cho biểu thức bằng một số, tìm $x$.`, c: ['Nhân chéo để bỏ mẫu.', T`Tìm $\sqrt x$, kiểm tra $\sqrt x\ge0$.`, T`Bình phương, đối chiếu điều kiện.`], d: T`Tìm $x$ để $\frac{\sqrt x+5}{\sqrt x-1}=3$.`, g: [T`$\sqrt x+5=3\sqrt x-3$.`, T`$2\sqrt x=8$, $\sqrt x=4$.`], k: T`$x=16$` }],
loi: [T`Đưa số âm vào trong căn: $-2\sqrt3=-\sqrt{12}$, không phải $\sqrt{12}$.`, 'Trục căn mà chỉ nhân mẫu, quên nhân tử.'],
ct: [['Đưa ra ngoài', T`\sqrt{a^2b}=a\sqrt b`], ['Liên hợp', T`(\sqrt A-\sqrt B)(\sqrt A+\sqrt B)=A-B`]] };

BAI[10] = { t: 'Căn bậc ba và căn thức bậc ba', mt: ['Tính căn bậc ba của một số', 'Phân biệt căn bậc ba với căn bậc hai'],
lt: [
['Căn bậc ba', T`$x$ là căn bậc ba của $a$ nếu $x^3=a$, kí hiệu $\sqrt[3]a$.

Mỗi số thực có **đúng một** căn bậc ba. Số âm cũng có: $\sqrt[3]{-8}=-2$ vì $(-2)^3=-8$.` + HV('Căn bậc ba')],
['Căn thức bậc ba', T`$\sqrt[3]A$ xác định với mọi $A$ xác định, không cần $A\ge0$. Và $\sqrt[3]{A^3}=A$, **không có** dấu giá trị tuyệt đối.`],
['So sánh nhanh', T`- Căn bậc hai: cần số không âm dưới căn, $\sqrt{A^2}=|A|$.
- Căn bậc ba: số nào cũng được, $\sqrt[3]{A^3}=A$.`]],
vd: [{ d: T`Tính $\sqrt[3]{64}-\sqrt[3]{-27}$ và rút gọn $\sqrt[3]{(2x-1)^3}-2x$.`, g: [T`$\sqrt[3]{64}=4$, $\sqrt[3]{-27}=-3$ nên hiệu bằng $4-(-3)=7$.`, T`$\sqrt[3]{(2x-1)^3}=2x-1$ nên kết quả là $2x-1-2x=-1$.`], k: T`$7$ và $-1$` }],
dang: [
{ t: 'Tính giá trị biểu thức có căn bậc ba', id: 'h10b', nb: 'Các số dưới căn là lập phương.', c: [T`Nhớ các lập phương: $8$, $27$, $64$, $125$, $216$, $343$, $512$, $729$, $1000$.`, 'Tính từng căn rồi cộng trừ.'], d: T`Tính $2\sqrt[3]{125}-\sqrt[3]{8}$.`, g: [T`$2\cdot5-2=8$.`], k: T`$8$` },
{ t: 'Cạnh hình lập phương', id: 'h10e', nb: 'Biết thể tích, hỏi cạnh hoặc diện tích.', c: [T`Cạnh $a=\sqrt[3]V$.`, T`Diện tích sáu mặt $6a^2$.`], d: 'Khối rubik có thể tích 216 cm³. Tính cạnh.', g: [T`$\sqrt[3]{216}=6$.`], k: '6 cm' }],
loi: [T`Viết $\sqrt[3]{-8}$ không tồn tại. Chỉ căn bậc hai của số âm mới không có.`, T`Lấy số chia cho $3$: $\sqrt[3]{27}=3$, không phải $9$.`],
ct: [['Định nghĩa', T`\sqrt[3]a=x\iff x^3=a`], ['Lập phương', T`\sqrt[3]{A^3}=A`]] };
