// Toán 9, bài 18 đến 26: hàm số y = ax², phương trình bậc hai, thống kê, xác suất
const BANG9 = (a, b, A, B) => `\n\n<div class="cuon"><table class="bang-so"><tr><th>${a}</th>${A.map(x => `<td>${x}</td>`).join('')}</tr><tr><th>${b}</th>${B.map(x => `<td>${x}</td>`).join('')}</tr></table></div>`;
BAI[18] = { t: 'Hàm số y = ax² (a ≠ 0)', mt: ['Tính giá trị của hàm số', T`Vẽ và nhận ra parabol $y=ax^2$`, 'Tìm hệ số a'],
lt: [
['Hàm số và bảng giá trị', T`$y=ax^2$ xác định với mọi $x$. Vì $(-x)^2=x^2$ nên $x$ và $-x$ cho **cùng một giá trị** $y$.

Ví dụ với $y=\frac12x^2$:` + BANG9('x', 'y', ['−4', '−2', '0', '2', '4'], ['8', '2', '0', '2', '8'])],
['Đồ thị', T`Là một **parabol** đỉnh $O$, nhận trục $Oy$ làm trục đối xứng.

- $a>0$: nằm phía trên trục hoành, $O$ là điểm thấp nhất.
- $a<0$: nằm phía dưới trục hoành, $O$ là điểm cao nhất.` + HV('Đồ thị hàm số y = ax²')],
['Cách vẽ', T`1. Lập bảng ít nhất $5$ giá trị đối xứng qua $0$.
2. Chấm các điểm lên mặt phẳng tọa độ.
3. Nối bằng đường cong trơn, không nối bằng đoạn thẳng.`]],
vd: [{ d: T`Parabol $y=ax^2$ đi qua $A(-2;-8)$. Tìm $a$ và các điểm trên parabol có tung độ $-18$.`, g: [T`$-8=a\cdot(-2)^2=4a$ nên $a=-2$.`, T`$y=-18$: $-2x^2=-18$, $x^2=9$, $x=\pm3$.`], k: T`$a=-2$; hai điểm $(3;-18)$ và $(-3;-18)$` }],
dang: [
{ t: 'Tìm hệ số a', id: 'h18c', nb: 'Cho một điểm của parabol.', c: [T`Thay $x$, $y$ vào $y=ax^2$.`, T`$a=\frac y{x^2}$.`], d: T`Parabol $y=ax^2$ đi qua $(4;8)$. Tìm $a$.`, g: [T`$8=16a$.`], k: T`$0{,}5$` },
{ t: 'Parabol trong thực tế', id: 'h18e', nb: 'Cổng vòm, cầu, dây cáp, quãng đường rơi.', c: ['Đặt đỉnh parabol vào gốc tọa độ.', T`Tìm $a$ từ một điểm đã biết.`, 'Thay số để trả lời.'], d: T`Cổng hình parabol $y=-ax^2$ (đỉnh ở $O$), chân cổng rộng $8$ m, cao $8$ m. Tìm $a$.`, g: [T`Chân cổng ở $x=4$, $y=-8$.`, T`$-8=-16a$.`], k: T`$0{,}5$` }],
loi: [T`Tính $-2\cdot3^2=36$. Phải bình phương trước: $-2\cdot9=-18$.`, T`Quên rằng $y=18$ ứng với **hai** giá trị $x$ đối nhau.`],
ct: [['Hàm số', T`y=ax^2\ (a\ne0)`]] };

BAI[19] = { t: 'Phương trình bậc hai một ẩn', mt: ['Xác định các hệ số a, b, c', 'Giải bằng công thức nghiệm', 'Biện luận số nghiệm'],
lt: [
['Dạng phương trình', T`$ax^2+bx+c=0$ với $a\ne0$. Xác định hệ số **kèm cả dấu**: $2x^2-x-3=0$ có $a=2$, $b=-1$, $c=-3$.

Khi thiếu $b$ hoặc $c$ thì giải nhanh hơn:

- $x^2-9=0$: $x^2=9$, $x=\pm3$.
- $x^2-5x=0$: $x(x-5)=0$, $x=0$ hoặc $x=5$.`],
['Công thức nghiệm', T`Tính $\Delta=b^2-4ac$.

- $\Delta>0$: hai nghiệm phân biệt $x_{1,2}=\frac{-b\pm\sqrt\Delta}{2a}$.
- $\Delta=0$: nghiệm kép $x=-\frac b{2a}$.
- $\Delta<0$: vô nghiệm.

Nếu $a$ và $c$ trái dấu thì $\Delta>0$, chắc chắn có hai nghiệm.` + HV('Số nghiệm theo Δ')],
['Công thức nghiệm thu gọn', T`Khi $b=2b'$: $\Delta'=b'^2-ac$, $x_{1,2}=\frac{-b'\pm\sqrt{\Delta'}}a$. Số nhỏ hơn nên đỡ nhầm.`]],
vd: [{ d: T`Giải phương trình $3x^2-5x-2=0$.`, g: [T`$a=3$, $b=-5$, $c=-2$.`, T`$\Delta=b^2-4ac=(-5)^2-4\cdot3\cdot(-2)=49$, $\sqrt\Delta=7$.`, T`$x_1=\frac{-b+\sqrt\Delta}{2a}=\frac{5+7}6=2$.`, T`$x_2=\frac{-b-\sqrt\Delta}{2a}=\frac{5-7}6=-\frac13$.`], k: T`$x=2$, $x=-\frac13$` }],
dang: [
{ t: 'Giải phương trình bậc hai', id: 'h19b', nb: 'Đủ ba hệ số.', c: [T`Viết $a$, $b$, $c$.`, T`Tính $\Delta$.`, 'Thay vào công thức nghiệm.'], d: T`Giải $x^2-3x-10=0$.`, g: [T`$\Delta=(-3)^2-4\cdot1\cdot(-10)=49$.`, T`$x=\frac{3\pm7}2$.`], k: T`$x=5$, $x=-2$` },
{ t: 'Số nghiệm', id: 'h19f', nb: 'Hỏi có mấy nghiệm.', c: [T`Chỉ cần xét dấu của $\Delta$.`], d: T`Phương trình $2x^2-3x+4=0$ có mấy nghiệm?`, g: [T`$\Delta=9-32=-23<0$.`], k: 'Vô nghiệm' },
{ t: 'Tìm tham số để có nghiệm kép', id: 'h19e', nb: T`Có chữ $m$, yêu cầu nghiệm kép.`, c: [T`Tính $\Delta$ hoặc $\Delta'$ theo $m$.`, 'Cho bằng 0 rồi giải.'], d: T`Tìm $m$ để $x^2-6x+m=0$ có nghiệm kép.`, g: [T`$\Delta'=(-3)^2-m=9-m$.`, T`$9-m=0$.`], k: T`$m=9$` }],
loi: [T`Lấy $b$ thiếu dấu trừ: với $b=-5$ thì $-b=5$.`, T`Tính $-4ac$ sai dấu khi $c$ âm.`, T`Chỉ chia $\sqrt\Delta$ cho $2a$. Phải chia **cả tử**.`],
ct: [['Biệt thức', T`\Delta=b^2-4ac`], ['Nghiệm', T`x=\frac{-b\pm\sqrt\Delta}{2a}`]] };

BAI[20] = { t: 'Định lí Viète và ứng dụng', mt: ['Tính tổng, tích hai nghiệm mà không cần giải', 'Nhẩm nghiệm', 'Tìm hai số biết tổng và tích'],
lt: [
['Định lí Viète', T`Nếu $ax^2+bx+c=0$ ($a\ne0$) có hai nghiệm $x_1$, $x_2$ thì

$x_1+x_2=-\frac ba$, $x_1x_2=\frac ca$.

**Phải chắc phương trình có nghiệm** ($\Delta\ge0$) rồi mới dùng.`],
['Nhẩm nghiệm', T`- $a+b+c=0$: $x_1=1$, $x_2=\frac ca$.
- $a-b+c=0$: $x_1=-1$, $x_2=-\frac ca$.`],
['Tìm hai số', T`Hai số có tổng $S$, tích $P$ là hai nghiệm của $x^2-Sx+P=0$, điều kiện $S^2\ge4P$.`],
['Biểu thức đối xứng hay gặp', T`- $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$.
- $(x_1-x_2)^2=(x_1+x_2)^2-4x_1x_2$.
- $\frac1{x_1}+\frac1{x_2}=\frac{x_1+x_2}{x_1x_2}$.`]],
vd: [{ d: T`Phương trình $2x^2-9x+4=0$ có hai nghiệm $x_1$, $x_2$. Không giải, tính $x_1^2+x_2^2$.`, g: [T`$\Delta=81-32=49>0$ nên có hai nghiệm.`, T`$x_1+x_2=-\frac ba=\frac92$, $x_1x_2=\frac ca=2$.`, T`$x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=\frac{81}4-4=\frac{65}4$.`], k: T`$\frac{65}4$` }],
dang: [
{ t: 'Tính biểu thức của hai nghiệm', id: 'h20b', nb: T`Biểu thức có $x_1$, $x_2$ đổi chỗ vẫn như cũ.`, c: [T`Kiểm tra $\Delta\ge0$.`, 'Viết tổng và tích.', 'Đưa biểu thức về tổng và tích.'], d: T`$x^2-4x-3=0$ có hai nghiệm $x_1$, $x_2$. Tính $x_1^2+x_2^2$.`, g: [T`Tổng $4$, tích $-3$.`, T`$4^2-2\cdot(-3)$.`], k: T`$22$` },
{ t: 'Nhẩm nghiệm', id: 'h20f', nb: T`Cộng thử các hệ số được $0$.`, c: [T`Xét $a+b+c$, rồi $a-b+c$.`], d: T`Giải $5x^2+2x-7=0$.`, g: [T`$5+2-7=0$.`, T`$x_1=1$, $x_2=\frac ca$.`], k: T`$x=1$, $x=-\frac75$` },
{ t: 'Tìm tham số', id: 'h20e', nb: T`Có $m$ và một hệ thức giữa hai nghiệm.`, c: [T`Điều kiện có nghiệm.`, T`Thay Viète vào hệ thức.`, T`Giải $m$ rồi đối chiếu điều kiện.`], d: T`Tìm $m$ để $x^2-5x+m=0$ có hai nghiệm thỏa $x_1^2+x_2^2=17$.`, g: [T`$\Delta=25-4m\ge0$, tức $m\le6{,}25$.`, T`$25-2m=17$, $m=4$.`, T`Thỏa điều kiện.`], k: T`$m=4$` }],
loi: [T`Viết $x_1+x_2=\frac ba$, quên dấu trừ.`, T`Dùng Viète khi $\Delta<0$.`],
ct: [['Viète', T`x_1+x_2=-\frac ba,\ x_1x_2=\frac ca`]] };

BAI[21] = { t: 'Giải bài toán bằng cách lập phương trình', mt: ['Lập phương trình bậc hai từ đề bài', 'Giải bài toán hình chữ nhật, chuyển động, năng suất'],
lt: [
['Ba bước', T`**1. Lập phương trình:** chọn ẩn, đặt điều kiện, biểu diễn các đại lượng khác theo ẩn, viết phương trình.

**2. Giải phương trình.**

**3. Trả lời:** loại nghiệm không hợp điều kiện (số âm, số lẻ khi đếm người…).`],
['Kẻ bảng cho bài chuyển động', T`Ba cột quãng đường, tốc độ, thời gian. Điền $s$, đặt $v=x$, suy ra $t=\frac sx$. Phương trình thường là **hiệu hai thời gian** bằng thời gian chênh lệch, nhớ đổi phút ra giờ.`],
['Bài năng suất, làm chung', T`Thời gian $=$ tổng sản phẩm $:$ năng suất. Làm chung công việc thì mỗi giờ làm được $\frac1x$ công việc.`]],
vd: [{ d: T`Một người đi xe đạp từ $A$ đến $B$ dài $36$ km. Lúc về đi nhanh hơn $3$ km/h nên ít hơn $36$ phút. Tính tốc độ lúc đi.`, g: [T`Gọi tốc độ lúc đi là $x$ (km/h), $x>0$. $36$ phút $=\frac35$ giờ.`, T`Thời gian đi $\frac{36}x$, về $\frac{36}{x+3}$ (giờ): $\frac{36}x-\frac{36}{x+3}=\frac35$.`, T`Khử mẫu: $36\cdot3\cdot5=3x(x+3)$, tức $x^2+3x-180=0$.`, T`$\Delta=9+720=729=27^2$, $x=12$ (nhận) hoặc $x=-15$ (loại).`], k: T`$12$ km/h` }],
dang: [
{ t: 'Hình chữ nhật', id: 'h21a', nb: 'Biết diện tích và quan hệ hai cạnh.', c: [T`Chiều rộng $x$, chiều dài theo $x$.`, 'Diện tích cho phương trình.'], d: T`Mảnh vườn chữ nhật có chiều dài hơn chiều rộng $5$ m, diện tích $84$ m². Tính chiều rộng.`, g: [T`$x(x+5)=84$, $x^2+5x-84=0$.`, T`$\Delta=25+336=361=19^2$, $x=7$.`], k: T`$7$ m` },
{ t: 'Chuyển động', id: 'h21b', nb: 'Hai tốc độ, chênh lệch thời gian.', c: ['Đặt ẩn là một tốc độ.', 'Viết hiệu hai thời gian.'], d: T`Hai xe cùng đi $120$ km, xe thứ nhất nhanh hơn $10$ km/h nên đến sớm $1$ giờ. Tính tốc độ xe thứ hai.`, g: [T`$\frac{120}x-\frac{120}{x+10}=1$.`, T`$x^2+10x-1200=0$, $x=30$.`], k: T`$30$ km/h` },
{ t: 'Năng suất', id: 'h21e', nb: 'Mỗi ngày làm hơn kế hoạch, xong sớm.', c: ['Đặt ẩn là năng suất dự định.', 'Viết hiệu số ngày.'], d: T`Một tổ phải làm $240$ sản phẩm. Mỗi ngày làm hơn $8$ sản phẩm nên xong sớm $1$ ngày. Mỗi ngày tổ dự định làm bao nhiêu?`, g: [T`$\frac{240}x-\frac{240}{x+8}=1$.`, T`$x^2+8x-1920=0$, $x=40$.`], k: T`$40$ sản phẩm` }],
loi: ['Không đổi phút ra giờ.', 'Trừ hai thời gian ngược. Đi chậm hơn thì lâu hơn, lấy số lớn trừ số nhỏ.'],
ct: [['Thời gian', T`t=\frac sv`]] };

BAI[22] = { t: 'Bảng tần số và biểu đồ tần số', mt: ['Lập và đọc bảng tần số', 'Đọc biểu đồ cột, biểu đồ đoạn thẳng', 'Tính số trung bình từ bảng'],
lt: [
['Tần số', T`**Tần số** của một giá trị là số lần giá trị đó xuất hiện. Cộng các tần số lại được tổng số số liệu $n$.

Ví dụ điểm kiểm tra của một tổ:` + BANG9('Điểm', 'Tần số', [6, 7, 8, 9], [2, 3, 4, 1]) + T`

Tổ có $2+3+4+1=10$ bạn.`],
['Biểu đồ tần số', T`Trục ngang ghi giá trị, trục đứng ghi tần số. Cột càng cao thì giá trị xuất hiện càng nhiều.` + HV('Biểu đồ cột')]],
vd: [{ d: T`Tính điểm trung bình của tổ trong bảng ở phần lý thuyết.`, g: [T`$\overline x=\frac{m_1x_1+m_2x_2+\dots}n$.`, T`$\frac{2\cdot6+3\cdot7+4\cdot8+1\cdot9}{10}=\frac{74}{10}$.`], k: T`$7{,}4$` }],
dang: [
{ t: 'Tìm tần số còn thiếu', id: 'h22b', nb: 'Bảng có một ô trống, biết tổng.', c: ['Lấy tổng trừ các tần số đã biết.'], d: T`Có $30$ bạn, tần số ba giá trị đầu là $8$, $12$, $6$. Tìm tần số giá trị thứ tư.`, g: [T`$30-8-12-6$.`], k: T`$4$` },
{ t: 'Số trung bình', id: 'h22e', nb: 'Bảng giá trị và tần số.', c: ['Nhân từng giá trị với tần số.', 'Cộng lại, chia cho tổng tần số.'], d: T`Giá trị $2$, $3$, $4$ có tần số $5$, $3$, $2$. Tính số trung bình.`, g: [T`$\frac{5\cdot2+3\cdot3+2\cdot4}{10}=\frac{27}{10}$.`], k: T`$2{,}7$` }],
loi: ['Lấy trung bình của các giá trị mà không nhân tần số.'],
ct: [['Tổng tần số', T`m_1+m_2+\dots+m_k=n`]] };

BAI[23] = { t: 'Bảng tần số tương đối và biểu đồ tần số tương đối', mt: ['Tính tần số tương đối', 'Đọc và vẽ biểu đồ hình quạt tròn'],
lt: [
['Tần số tương đối', T`Là tỉ số phần trăm giữa tần số và tổng số số liệu: $f=\frac mn\cdot100\%$. Tổng các tần số tương đối bằng $100\%$.

Nó cho biết giá trị đó **chiếm bao nhiêu phần**, tiện khi so hai nhóm đông ít khác nhau.`],
['Biểu đồ hình quạt tròn', T`Cả hình tròn là $100\%$, ứng với $360^\circ$. Mỗi $1\%$ ứng với $3{,}6^\circ$.` + HV('Biểu đồ quạt')]],
vd: [{ d: T`Khảo sát $50$ bạn về môn thể thao thích nhất: bóng đá $20$, cầu lông $15$, bơi $10$, còn lại chạy bộ. Tính tần số tương đối của từng môn và góc của phần bóng đá.`, g: [T`Chạy bộ: $50-20-15-10=5$ (bạn).`, T`$\frac{20}{50}=40\%$, $\frac{15}{50}=30\%$, $\frac{10}{50}=20\%$, $\frac5{50}=10\%$.`, T`Góc phần bóng đá: $360^\circ\cdot40\%=144^\circ$.`], k: T`$40\%$, $30\%$, $20\%$, $10\%$; góc $144^\circ$` }],
dang: [
{ t: 'Tính tần số tương đối', id: 'h23a', nb: 'Biết tần số và tổng.', c: [T`$\frac mn\cdot100\%$.`], d: T`Lớp $40$ bạn có $18$ bạn nữ. Tính tần số tương đối của nữ.`, g: [T`$\frac{18}{40}\cdot100\%$.`], k: T`$45\%$` },
{ t: 'Tìm tần số', id: 'h23b', nb: 'Biết phần trăm và tổng.', c: [T`$m=n\cdot f$.`], d: T`$200$ bạn, $35\%$ đi xe buýt. Có bao nhiêu bạn đi xe buýt?`, g: [T`$200\cdot35\%$.`], k: T`$70$ bạn` }],
loi: ['Lấy tần số chia cho số giá trị thay vì chia cho tổng số số liệu.'],
ct: [['Tần số tương đối', T`f=\frac mn\cdot100\%`]] };

BAI[24] = { t: 'Bảng tần số, tần số tương đối ghép nhóm và biểu đồ', mt: ['Xếp số liệu vào nhóm', 'Đọc bảng và biểu đồ ghép nhóm'],
lt: [
['Vì sao ghép nhóm?', T`Khi số liệu nhiều và khác nhau từng chút (chiều cao, cân nặng, thời gian), ta gom vào các nhóm dạng $[a;b)$, gồm các số $x$ với $a\le x<b$. **Lấy đầu trái, không lấy đầu phải.**

Ví dụ chiều cao $160$ cm thuộc nhóm $[160;165)$, không thuộc $[155;160)$.`],
['Bảng ghép nhóm', T`Tần số của nhóm là số các số liệu rơi vào nhóm đó.` + BANG9('Chiều cao (cm)', 'Tần số', ['[150; 155)', '[155; 160)', '[160; 165)'], [6, 14, 10]) + T`

Tần số tương đối của nhóm $[155;160)$: $\frac{14}{30}\approx46{,}7\%$.`],
['Biểu đồ', T`- Biểu đồ **cột**: các cột liền nhau, mỗi cột là một nhóm.
- Biểu đồ **đoạn thẳng**: nối các điểm có hoành độ là giá trị đại diện (điểm chính giữa nhóm).`]],
vd: [{ d: T`Thời gian chạy $100$ m (giây) của $8$ bạn: $14{,}2$; $15$; $15{,}6$; $16$; $14{,}9$; $16{,}4$; $15{,}1$; $14{,}5$. Ghép vào các nhóm $[14;15)$, $[15;16)$, $[16;17)$.`, g: [T`$[14;15)$: $14{,}2$; $14{,}9$; $14{,}5$, tần số $3$.`, T`$[15;16)$: $15$; $15{,}6$; $15{,}1$, tần số $3$.`, T`$[16;17)$: $16$; $16{,}4$, tần số $2$.`, T`Kiểm tra: $3+3+2=8$.`], k: T`Tần số $3$; $3$; $2$` }],
dang: [
{ t: 'Tần số tương đối ghép nhóm', id: 'h24c', nb: 'Bảng có các nhóm.', c: ['Tính tổng số số liệu.', 'Lấy tần số nhóm chia cho tổng.'], d: T`Ba nhóm có tần số $5$, $12$, $8$. Tính tần số tương đối của nhóm thứ hai.`, g: [T`$n=25$.`, T`$\frac{12}{25}\cdot100\%$.`], k: T`$48\%$` }],
loi: ['Xếp số liệu đúng bằng đầu phải vào nhóm đó.'],
ct: [['Nhóm', T`[a;b):\ a\le x<b`]] };

BAI[25] = { t: 'Phép thử ngẫu nhiên và không gian mẫu', mt: ['Nhận ra phép thử ngẫu nhiên', 'Viết và đếm không gian mẫu'],
lt: [
['Phép thử ngẫu nhiên', T`Là việc làm mà ta **không đoán trước được kết quả**, nhưng biết **tất cả các kết quả có thể xảy ra**. Tập hợp các kết quả đó là **không gian mẫu**, kí hiệu $\Omega$.

Ví dụ gieo một con xúc xắc: $\Omega=\{1;2;3;4;5;6\}$.`],
['Đếm kết quả', T`Làm hai bước thì kẻ **bảng** hoặc vẽ **sơ đồ cây**. Bước một có $m$ cách, bước hai luôn có $n$ cách thì có $m\cdot n$ kết quả.` + HV('Đếm kết quả bằng sơ đồ cây') + HV('Gieo hai con xúc xắc')],
['Có trả lại hay không?', T`Lấy lần lượt hai viên từ hộp $4$ viên:

- có trả lại: $4\cdot4=16$ kết quả;
- không trả lại: $4\cdot3=12$ kết quả.`]],
vd: [{ d: T`Gieo một đồng xu rồi gieo một con xúc xắc. Viết không gian mẫu và đếm số phần tử.`, g: [T`Kí hiệu $S$ là sấp, $N$ là ngửa.`, T`$\Omega=\{S1;S2;S3;S4;S5;S6;N1;N2;N3;N4;N5;N6\}$.`, T`Đếm: $2\cdot6=12$.`], k: T`$12$ phần tử` }],
dang: [
{ t: 'Đếm không gian mẫu', id: 'h25a', nb: 'Hỏi có bao nhiêu kết quả có thể.', c: ['Chia thành từng bước.', 'Nhân số cách của các bước.', 'Chú ý có trả lại hay không.'], d: T`Chọn một bạn nam trong $5$ bạn nam và một bạn nữ trong $4$ bạn nữ. Có bao nhiêu kết quả?`, g: [T`$5\cdot4$.`], k: T`$20$` }],
loi: [T`Gieo hai con xúc xắc, coi $(2;5)$ và $(5;2)$ là một. Đó là hai kết quả khác nhau.`],
ct: [['Hai bước', T`n(\Omega)=m\cdot n`]] };

BAI[26] = { t: 'Xác suất của biến cố liên quan tới phép thử', mt: ['Liệt kê các kết quả thuận lợi', 'Tính xác suất khi các kết quả đồng khả năng'],
lt: [
['Công thức', T`Khi các kết quả **đồng khả năng** (xúc xắc cân đối, thẻ giống nhau…):

$P(E)=\frac{\text{số kết quả thuận lợi cho }E}{\text{số kết quả có thể}}$.

Xác suất luôn từ $0$ đến $1$.`],
['Ba bước tính', T`1. Kiểm tra các kết quả đồng khả năng, đếm $n(\Omega)$.
2. Liệt kê hoặc đếm các kết quả thuận lợi.
3. Chia và rút gọn.` + HV('Gieo hai con xúc xắc')],
['Mẹo với "ít nhất một"', T`Đếm phần ngược lại rồi lấy tất cả trừ đi. Ví dụ gieo hai con xúc xắc, số kết quả không có mặt $6$ là $5\cdot5=25$, nên có ít nhất một mặt $6$ là $36-25=11$.`]],
vd: [{ d: T`Gieo hai con xúc xắc cân đối. Tính xác suất để tổng số chấm bằng $8$.`, g: [T`$n(\Omega)=6\cdot6=36$.`, T`Thuận lợi: $(2;6)$, $(3;5)$, $(4;4)$, $(5;3)$, $(6;2)$, có $5$ kết quả.`, T`$P=\frac5{36}$.`], k: T`$\frac5{36}$` }],
dang: [
{ t: 'Lấy bi, rút thẻ', id: 'h26b', nb: 'Lấy một vật trong hộp.', c: ['Đếm tất cả.', 'Đếm vật đúng yêu cầu.', 'Chia.'], d: T`Hộp có $6$ bi đỏ, $9$ bi xanh. Lấy một viên. Tính xác suất được bi đỏ.`, g: [T`$\frac6{15}$.`], k: T`$0{,}4$` },
{ t: 'Gieo hai con xúc xắc', id: 'h26c', nb: 'Hỏi về tổng, tích, hai mặt giống nhau.', c: [T`$n(\Omega)=36$.`, 'Liệt kê các cặp theo thứ tự.'], d: T`Tính xác suất để hai mặt giống nhau.`, g: [T`$(1;1)$, $(2;2)$, …, $(6;6)$: $6$ kết quả.`, T`$\frac6{36}$.`], k: T`$\frac16$` },
{ t: 'Hai lần chọn', id: 'h26e', nb: 'Lấy lần lượt hai vật.', c: ['Xem có trả lại không.', 'Đếm số kết quả có thể và thuận lợi cùng một cách.'], d: T`Hộp có $2$ bi đỏ, $3$ bi xanh. Lấy lần lượt hai viên không trả lại. Tính xác suất cả hai màu xanh.`, g: [T`Số kết quả: $5\cdot4=20$.`, T`Thuận lợi: $3\cdot2=6$.`], k: T`$0{,}3$` }],
loi: [T`Đếm $(4;4)$ hai lần khi tính tổng bằng $8$.`, 'Đếm tất cả có thứ tự nhưng đếm thuận lợi không có thứ tự.'],
ct: [['Xác suất', T`P(E)=\frac{n(E)}{n(\Omega)}`]] };
