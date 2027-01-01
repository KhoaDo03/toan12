// Toán 10, bài 12 đến 27: thống kê, hàm số, tọa độ, tổ hợp, xác suất
BAI[12] = { t: 'Số gần đúng và sai số', mt: ['Tính sai số tuyệt đối, sai số tương đối', 'Quy tròn số theo độ chính xác'],
lt: [
['Sai số', T`$a$ là số gần đúng của số đúng $\overline a$.

- **Sai số tuyệt đối:** $\Delta_a=|\overline a-a|$.
- Viết $\overline a=a\pm d$ nghĩa là $a-d\le\overline a\le a+d$. Số $d$ gọi là **độ chính xác**.
- **Sai số tương đối:** $\delta_a=\frac{\Delta_a}{|a|}\le\frac d{|a|}$, thường viết dưới dạng phần trăm. Càng nhỏ thì phép đo càng tốt.`],
['Quy tròn số', T`- Làm tròn đến một hàng: xét chữ số ngay sau. Nhỏ hơn $5$ thì bỏ, từ $5$ trở lên thì tăng hàng làm tròn thêm $1$.
- Biết độ chính xác $d$: làm tròn đến **hàng thấp nhất mà $d$ nhỏ hơn một đơn vị của hàng đó**. Ví dụ $d=30$ thì làm tròn đến hàng trăm.`]],
vd: [{ d: T`Dân số một xã là $12\,847\pm50$ người. Viết số quy tròn và ước lượng sai số tương đối.`, g: [T`$d=50<100$ nên làm tròn đến hàng trăm: $12\,800$.`, T`$\delta_a\le\frac{50}{12847}\approx0{,}0039$.`], k: T`$12\,800$; khoảng $0{,}39\%$` }],
dang: [
{ t: 'Quy tròn theo độ chính xác', id: 'k12b', nb: T`Cho $a\pm d$.`, c: [T`So $d$ với $1$, $10$, $100$…`, 'Làm tròn đến hàng tìm được.'], d: T`Quy tròn $a=3456$ biết $d=7$.`, g: [T`$7<10$ nên làm tròn đến hàng chục.`], k: T`$3460$` },
{ t: 'Sai số tương đối', id: 'k12e', nb: T`Cho kết quả đo $a\pm d$.`, c: [T`$\frac d{|a|}\cdot100\%$.`], d: T`Đo được $25\pm0{,}5$ cm. Ước lượng sai số tương đối.`, g: [T`$\frac{0{,}5}{25}$.`], k: T`Không quá $2\%$` }],
loi: ['So độ tốt của hai phép đo bằng sai số tuyệt đối. Phải so sai số tương đối.'],
ct: [['Tuyệt đối', T`\Delta_a=|\overline a-a|`], ['Tương đối', T`\delta_a\le\frac d{|a|}`]] };

BAI[13] = { t: 'Các số đặc trưng đo xu thế trung tâm', mt: ['Tính số trung bình, trung vị, tứ phân vị, mốt', 'Biết nên dùng số nào'],
lt: [
['Trung bình và trung vị', T`- **Số trung bình** $\overline x$: tổng chia cho số lượng.
- **Trung vị**: xếp **tăng dần** rồi lấy số đứng giữa. $n$ chẵn thì lấy trung bình cộng hai số giữa.

Có số quá lớn hoặc quá nhỏ thì trung vị phản ánh tốt hơn trung bình.`],
['Tứ phân vị', T`1. Xếp tăng dần, tìm trung vị $Q_2$.
2. $Q_1$ là trung vị của nửa bên trái $Q_2$.
3. $Q_3$ là trung vị của nửa bên phải $Q_2$.

Nếu $n$ **lẻ** thì không đưa $Q_2$ vào hai nửa.` + HV('Tứ phân vị')],
['Mốt', T`Là giá trị xuất hiện **nhiều lần nhất**. Một mẫu có thể có nhiều mốt.`]],
vd: [{ d: T`Điểm của $9$ bạn: $7;5;8;9;6;7;10;4;7$. Tìm trung bình, trung vị, tứ phân vị, mốt.`, g: [T`Xếp: $4;5;6;7;7;7;8;9;10$.`, T`Trung bình $\frac{63}9=7$.`, T`Số thứ $5$ là $7$ nên $Q_2=7$.`, T`Nửa trái $4;5;6;7$: $Q_1=5{,}5$. Nửa phải $7;8;9;10$: $Q_3=8{,}5$.`, T`$7$ xuất hiện $3$ lần.`], k: T`$\overline x=7$; $Q_1=5{,}5$; $Q_2=7$; $Q_3=8{,}5$; mốt $7$` }],
dang: [
{ t: 'Tứ phân vị', id: 'k13c', nb: 'Dãy số chưa xếp.', c: ['Xếp tăng dần.', T`Tìm $Q_2$, chia hai nửa.`, 'Tìm trung vị từng nửa.'], d: T`Tìm $Q_3$ của $1;3;4;6;8;9$.`, g: [T`Nửa phải: $6;8;9$.`], k: T`$8$` },
{ t: 'Tìm số chưa biết', id: 'k13e', nb: 'Biết số trung bình.', c: ['Tổng bằng trung bình nhân số lượng.', 'Trừ các số đã biết.'], d: T`Trung bình của $4;6;x$ là $7$. Tìm $x$.`, g: [T`$21-10$.`], k: T`$11$` }],
loi: ['Tìm trung vị khi chưa xếp thứ tự.'],
ct: [['Trung bình', T`\overline x=\frac{x_1+\dots+x_n}n`]] };

BAI[14] = { t: 'Các số đặc trưng đo độ phân tán', mt: ['Tính khoảng biến thiên, khoảng tứ phân vị', 'Tính phương sai, độ lệch chuẩn', 'Tìm giá trị bất thường'],
lt: [
['Khoảng biến thiên và khoảng tứ phân vị', T`- $R=x_{max}-x_{min}$.
- $\Delta_Q=Q_3-Q_1$, đo độ trải của nửa dữ liệu ở giữa.` + HV('Khoảng biến thiên, khoảng tứ phân vị')],
['Phương sai và độ lệch chuẩn', T`1. Tính $\overline x$.
2. Lấy từng số trừ $\overline x$ rồi bình phương.
3. Trung bình cộng các bình phương đó là phương sai $s^2$.
4. Độ lệch chuẩn $s=\sqrt{s^2}$, cùng đơn vị với số liệu.

Số càng lớn thì số liệu càng phân tán.`],
['Giá trị bất thường', T`Là số nhỏ hơn $Q_1-1{,}5\Delta_Q$ hoặc lớn hơn $Q_3+1{,}5\Delta_Q$.`]],
vd: [{ d: T`Hai bạn ném bóng $5$ lượt. An: $6;7;7;7;8$. Bình: $3;5;7;9;11$. Ai ném đều hơn?`, g: [T`Cả hai có trung bình $7$.`, T`An: $s^2=\frac{1+0+0+0+1}5=0{,}4$.`, T`Bình: $s^2=\frac{16+4+0+4+16}5=8$.`], k: 'An ném đều hơn vì phương sai nhỏ hơn.' }],
dang: [
{ t: 'Khoảng tứ phân vị', id: 'k14b', nb: 'Dãy số, hỏi độ trải của nửa giữa.', c: ['Xếp tăng dần.', T`Tìm $Q_1$, $Q_3$ rồi trừ.`], d: T`Tính $\Delta_Q$ của $2;4;5;8;9;12$.`, g: [T`$Q_1=4$, $Q_3=9$.`], k: T`$5$` },
{ t: 'Phương sai, độ lệch chuẩn', id: 'k14c', nb: 'Hỏi độ phân tán quanh trung bình.', c: ['Tính trung bình.', 'Trung bình của các bình phương độ lệch.', 'Khai căn nếu hỏi độ lệch chuẩn.'], d: T`Tính phương sai của $1;3;5;7$.`, g: [T`$\overline x=4$.`, T`$\frac{9+1+1+9}4$.`], k: T`$5$` }],
loi: [T`Quên chia cho $n$.`, 'Trả lời phương sai khi đề hỏi độ lệch chuẩn.'],
ct: [['Khoảng tứ phân vị', T`\Delta_Q=Q_3-Q_1`], ['Phương sai', T`s^2=\frac{\sum(x_i-\overline x)^2}n`]] };

BAI[15] = { t: 'Hàm số', mt: ['Tìm tập xác định, tính giá trị hàm số', 'Nhận ra khoảng đồng biến, nghịch biến trên đồ thị'],
lt: [
['Hàm số và tập xác định', T`Mỗi $x$ thuộc $D$ cho **đúng một** giá trị $y$ thì $y$ là hàm số của $x$. Tập xác định là các $x$ để biểu thức có nghĩa:

- có mẫu: mẫu khác $0$;
- có căn: trong căn không âm;
- căn nằm ở mẫu: trong căn **dương**.`],
['Hàm số cho bởi nhiều công thức', T`Xem $x$ thuộc khoảng nào thì dùng công thức của khoảng đó. Giá cước taxi, tiền điện là những ví dụ quen thuộc.`],
['Đồng biến, nghịch biến', T`- Đồng biến: $x$ tăng thì $y$ tăng, đồ thị **đi lên** từ trái sang phải.
- Nghịch biến: $x$ tăng thì $y$ giảm, đồ thị **đi xuống**.

Khoảng đồng biến, nghịch biến đọc trên **trục $Ox$**.` + HV('Đồng biến, nghịch biến')]],
vd: [{ d: T`Tìm tập xác định của $y=\frac{\sqrt{x+2}}{x-3}$.`, g: [T`$x+2\ge0$ khi $x\ge-2$.`, T`$x-3\ne0$ khi $x\ne3$.`], k: T`$D=[-2;+\infty)\setminus\{3\}$` }],
dang: [
{ t: 'Tập xác định', id: 'k15a', nb: 'Hàm số có mẫu hoặc căn.', c: ['Viết điều kiện từng phần.', 'Giải rồi lấy phần chung.'], d: T`Tìm tập xác định của $y=\frac1{\sqrt{4-2x}}$.`, g: [T`$4-2x>0$.`], k: T`$(-\infty;2)$` },
{ t: 'Bài toán tính cước', id: 'k15e', nb: 'Giá thay đổi theo mức.', c: ['Tính phần đầu theo giá đầu.', 'Tính phần vượt theo giá sau.', 'Cộng lại.'], d: T`$2$ km đầu giá $15$ nghìn mỗi km, sau đó $12$ nghìn mỗi km. Đi $7$ km hết bao nhiêu?`, g: [T`$2\cdot15+5\cdot12$.`], k: T`$90$ nghìn đồng` }],
loi: ['Đọc khoảng đồng biến trên trục tung.', T`Căn ở mẫu mà chỉ cho $\ge0$.`],
ct: [['Tập xác định', T`\frac1{\sqrt A}:A>0`]] };

BAI[16] = { t: 'Hàm số bậc hai', mt: ['Tìm đỉnh, trục đối xứng, vẽ parabol', 'Tìm giá trị lớn nhất, nhỏ nhất', 'Giải bài toán thực tế'],
lt: [
['Đồ thị', T`$y=ax^2+bx+c$ ($a\ne0$) có đồ thị là parabol:

- đỉnh $I\left(-\frac b{2a};-\frac\Delta{4a}\right)$. Nên tính $x_I$ trước rồi thay vào để tìm $y_I$;
- trục đối xứng $x=-\frac b{2a}$;
- bề lõm quay lên nếu $a>0$, quay xuống nếu $a<0$;
- cắt $Oy$ tại $(0;c)$.` + HV('Đồ thị hàm số bậc hai')],
['Tính đơn điệu và giá trị lớn nhất, nhỏ nhất', T`- $a>0$: nghịch biến trên $\left(-\infty;-\frac b{2a}\right)$, đồng biến trên $\left(-\frac b{2a};+\infty\right)$, có giá trị **nhỏ nhất** tại đỉnh.
- $a<0$: ngược lại, có giá trị **lớn nhất** tại đỉnh.`]],
vd: [{ d: T`Cho $y=-x^2+4x-1$. Tìm đỉnh, khoảng đồng biến và giá trị lớn nhất.`, g: [T`$x_I=-\frac b{2a}=-\frac4{-2}=2$.`, T`$y_I=-4+8-1=3$.`, T`$a=-1<0$: đồng biến rồi nghịch biến.`], k: T`$I(2;3)$; đồng biến trên $(-\infty;2)$; lớn nhất bằng $3$` }],
dang: [
{ t: 'Giá trị lớn nhất, nhỏ nhất', id: 'k16c', nb: 'Hàm số bậc hai, không kèm điều kiện.', c: [T`Tính $x=-\frac b{2a}$.`, 'Thay vào hàm số.'], d: T`Tìm giá trị nhỏ nhất của $y=x^2-6x+10$.`, g: [T`$x=3$, $y=9-18+10$.`], k: T`$1$` },
{ t: 'Nhận ra hàm số từ đồ thị', id: 'k16f', nb: 'Cho hình parabol.', c: [T`Bề lõm cho dấu của $a$.`, 'Thử tọa độ đỉnh, giao với trục tung.'], d: T`Parabol quay lên, đỉnh $(1;-2)$, $a=1$. Viết hàm số.`, g: [T`$y=(x-1)^2-2$.`], k: T`$y=x^2-2x-1$` },
{ t: 'Parabol trong thực tế', id: 'k16e', nb: 'Độ cao quả bóng, doanh thu.', c: ['Viết hàm số bậc hai.', 'Tìm giá trị tại đỉnh.'], d: T`Giá $20$ nghìn có $60$ khách, tăng $1$ nghìn bớt $2$ khách. Tăng bao nhiêu để doanh thu lớn nhất?`, g: [T`$T=(20+x)(60-2x)=-2x^2+20x+1200$.`, T`$x=-\frac{20}{-4}$.`], k: T`Tăng $5$ nghìn đồng` }],
loi: [T`Quên dấu trừ trong $-\frac b{2a}$.`, T`Trả lời $x$ khi đề hỏi giá trị lớn nhất.`],
ct: [['Đỉnh', T`x_I=-\frac b{2a}`]] };

BAI[17] = { t: 'Dấu của tam thức bậc hai', mt: ['Xét dấu tam thức', 'Giải bất phương trình bậc hai', 'Tìm tham số để tam thức không đổi dấu'],
lt: [
['Định lí về dấu', T`Cho $f(x)=ax^2+bx+c$ ($a\ne0$), $\Delta=b^2-4ac$.

- $\Delta<0$: $f(x)$ **luôn cùng dấu với $a$**.
- $\Delta=0$: cùng dấu với $a$, trừ $x=-\frac b{2a}$ thì bằng $0$.
- $\Delta>0$, hai nghiệm $x_1<x_2$: **trong trái, ngoài cùng**. Trong khoảng hai nghiệm trái dấu với $a$, ngoài khoảng hai nghiệm cùng dấu với $a$.` + HV('Dấu của tam thức bậc hai')],
['Giải bất phương trình bậc hai', T`1. Chuyển hết về một vế.
2. Tìm nghiệm của tam thức.
3. Dùng quy tắc xét dấu, chọn khoảng đúng.
4. Dấu $\ge$, $\le$ thì lấy cả nghiệm.`],
['Luôn dương, luôn âm', T`- $f(x)>0$ với mọi $x$: $a>0$ và $\Delta<0$.
- $f(x)<0$ với mọi $x$: $a<0$ và $\Delta<0$.`]],
vd: [{ d: T`Giải bất phương trình $-x^2+2x+3\ge0$.`, g: [T`Nghiệm của tam thức: $x=-1$, $x=3$.`, T`$a=-1<0$, cần $f(x)\ge0$ là trái dấu với $a$: lấy trong khoảng hai nghiệm.`, T`Dấu $\ge$ nên lấy cả hai đầu.`], k: T`$[-1;3]$` }],
dang: [
{ t: 'Giải bất phương trình bậc hai', id: 'k17a', nb: T`So tam thức với $0$.`, c: ['Tìm nghiệm.', 'Trong trái, ngoài cùng.'], d: T`Giải $x^2-4>0$.`, g: [T`Nghiệm $\pm2$, $a>0$, lấy phía ngoài.`], k: T`$(-\infty;-2)\cup(2;+\infty)$` },
{ t: 'Đếm nghiệm nguyên', id: 'k17c', nb: 'Hỏi số nghiệm nguyên.', c: ['Giải bất phương trình.', 'Đếm các số nguyên trong khoảng.'], d: T`$x^2-5x+4\le0$ có bao nhiêu nghiệm nguyên?`, g: [T`$1\le x\le4$.`], k: T`$4$` },
{ t: 'Tìm m', id: 'k17e', nb: T`Yêu cầu $f(x)>0$ với mọi $x$.`, c: [T`$a>0$ và $\Delta<0$.`, T`Giải theo $m$.`], d: T`Tìm $m$ để $x^2+4x+m>0$ với mọi $x$.`, g: [T`$\Delta'=4-m<0$.`], k: T`$m>4$` }],
loi: [T`Từ $x^2>4$ suy ra $x>2$, thiếu $x<-2$.`, T`Quên xét dấu của $a$.`],
ct: [['Luôn dương', T`a>0,\ \Delta<0`]] };

BAI[18] = { t: 'Phương trình quy về phương trình bậc hai', mt: ['Giải phương trình có dấu căn', 'Biết thử lại để loại nghiệm'],
lt: [
['Hai vế đều là căn', T`$\sqrt{f(x)}=\sqrt{g(x)}$:

1. Bình phương hai vế được $f(x)=g(x)$.
2. Giải phương trình.
3. **Thử lại** từng giá trị vào phương trình ban đầu (hoặc kiểm tra $g(x)\ge0$).`],
['Một vế là căn', T`$\sqrt{f(x)}=g(x)$:

1. Bình phương hai vế được $f(x)=[g(x)]^2$.
2. Giải phương trình.
3. Chỉ nhận giá trị làm $g(x)\ge0$, vì căn bậc hai không âm.`]],
vd: [{ d: T`Giải phương trình $\sqrt{2x^2-3x-1}=x-1$.`, g: [T`Bình phương: $2x^2-3x-1=x^2-2x+1$.`, T`$x^2-x-2=0$, $x=2$ hoặc $x=-1$.`, T`$x=2$: vế phải $1\ge0$, nhận. $x=-1$: vế phải $-2<0$, loại.`], k: T`$x=2$` }],
dang: [
{ t: 'Một vế là căn', id: 'k18b', nb: T`$\sqrt{f(x)}=ax+b$.`, c: ['Bình phương, thu gọn, giải.', 'Kiểm tra vế phải không âm.'], d: T`Giải $\sqrt{2x+3}=x$.`, g: [T`$x^2-2x-3=0$: $x=3$, $x=-1$.`, T`$x=-1$ loại.`], k: T`$x=3$` },
{ t: 'Bài toán thực tế', id: 'k18e', nb: 'Quãng đường gồm một đoạn chéo và một đoạn thẳng.', c: ['Đặt ẩn là đoạn trên đường thẳng.', 'Đoạn chéo tính bằng Pythagore.', 'Lập phương trình chứa căn.'], d: T`Tìm $x\ge0$ để $\sqrt{x^2+9}=x+1$.`, g: [T`$x^2+9=x^2+2x+1$.`], k: T`$x=4$` }],
loi: ['Bình phương xong nhận hết nghiệm, không thử lại.', T`Bình phương $x-1$ thành $x^2-1$.`],
ct: [['Một vế là căn', T`\sqrt{f}=g\Rightarrow f=g^2,\ g\ge0`]] };

BAI[19] = { t: 'Phương trình đường thẳng', mt: ['Viết phương trình tổng quát, tham số', 'Chuyển qua lại giữa hai dạng'],
lt: [
['Vectơ pháp tuyến, vectơ chỉ phương', T`- $\vec n$ **vuông góc** với đường thẳng: vectơ pháp tuyến.
- $\vec u$ **song song hoặc nằm trên** đường thẳng: vectơ chỉ phương.

$\vec n=(a;b)$ thì $\vec u=(b;-a)$: đổi chỗ và đổi dấu một số.` + HV('Vectơ pháp tuyến, vectơ chỉ phương')],
['Phương trình tổng quát', T`Qua $M(x_0;y_0)$, pháp tuyến $\vec n=(a;b)$: $a(x-x_0)+b(y-y_0)=0$, thu gọn được $ax+by+c=0$.`],
['Phương trình tham số', T`Qua $M(x_0;y_0)$, chỉ phương $\vec u=(u_1;u_2)$: $x=x_0+u_1t$, $y=y_0+u_2t$. Mỗi số $t$ cho một điểm.`]],
vd: [{ d: T`Viết phương trình tổng quát và tham số của đường thẳng qua $A(1;2)$, $B(4;-2)$.`, g: [T`$\vec u=\overrightarrow{AB}=(3;-4)$.`, T`Tham số: $x=1+3t$, $y=2-4t$.`, T`$\vec n=(4;3)$: $4(x-1)+3(y-2)=0$.`], k: T`$4x+3y-10=0$` }],
dang: [
{ t: 'Viết phương trình tổng quát', id: 'k19b', nb: 'Biết một điểm và một vectơ.', c: ['Có chỉ phương thì đổi sang pháp tuyến.', 'Thay vào công thức.'], d: T`Viết đường thẳng qua $M(2;0)$, $\vec n=(1;5)$.`, g: [T`$1(x-2)+5(y-0)=0$.`], k: T`$x+5y-2=0$` },
{ t: 'Đường cao, trung tuyến', id: 'k19f', nb: 'Cho ba đỉnh tam giác.', c: [T`Đường cao từ $A$: pháp tuyến là $\overrightarrow{BC}$.`, T`Trung tuyến từ $A$: đi qua trung điểm của $BC$.`], d: T`$A(1;1)$, $B(0;3)$, $C(4;1)$. Viết đường cao từ $A$.`, g: [T`$\overrightarrow{BC}=(4;-2)$, lấy $\vec n=(2;-1)$.`, T`$2(x-1)-(y-1)=0$.`], k: T`$2x-y-1=0$` }],
loi: ['Lấy vectơ chỉ phương làm pháp tuyến.'],
ct: [['Tổng quát', T`a(x-x_0)+b(y-y_0)=0`]] };

BAI[20] = { t: 'Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách', mt: ['Xét vị trí tương đối', 'Tính góc, khoảng cách'],
lt: [
['Vị trí tương đối', T`Xét hai vectơ pháp tuyến:

- không cùng phương: **cắt nhau**; nếu $\vec{n_1}\cdot\vec{n_2}=0$ thì **vuông góc**;
- cùng phương: **song song** hoặc **trùng nhau**, thử một điểm để phân biệt.`],
['Góc giữa hai đường thẳng', T`$\cos\varphi=\frac{|\vec{n_1}\cdot\vec{n_2}|}{|\vec{n_1}|\cdot|\vec{n_2}|}$. Có **giá trị tuyệt đối** nên góc không quá $90^\circ$.` + HV('Góc giữa hai đường thẳng')],
['Khoảng cách', T`$d(M,\Delta)=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$. Đưa đường thẳng về dạng tổng quát trước khi dùng.` + HV('Khoảng cách từ điểm đến đường thẳng')]],
vd: [{ d: T`Cho $d_1$: $x-2y+3=0$, $d_2$: $3x-y-1=0$. Tính góc giữa hai đường thẳng và khoảng cách từ $O$ đến $d_1$.`, g: [T`$\vec{n_1}=(1;-2)$, $\vec{n_2}=(3;-1)$.`, T`$\cos\varphi=\frac{|3+2|}{\sqrt5\cdot\sqrt{10}}=\frac5{5\sqrt2}=\frac1{\sqrt2}$.`, T`$d(O,d_1)=\frac{|3|}{\sqrt{1+4}}=\frac3{\sqrt5}$.`], k: T`$45^\circ$ và $\frac3{\sqrt5}$` }],
dang: [
{ t: 'Song song, vuông góc', id: 'k20e', nb: 'Viết đường thẳng qua một điểm.', c: [T`Song song: giữ $a$, $b$, đổi $c$.`, T`Vuông góc: dùng $(b;-a)$.`], d: T`Viết đường thẳng qua $M(1;1)$, song song với $2x+3y=0$.`, g: [T`$2x+3y+c=0$, thay $M$: $c=-5$.`], k: T`$2x+3y-5=0$` },
{ t: 'Khoảng cách', id: 'k20b', nb: 'Một điểm và một đường thẳng.', c: ['Đưa về dạng tổng quát.', 'Thay vào công thức.'], d: T`Tính khoảng cách từ $(2;1)$ đến $4x-3y+5=0$.`, g: [T`$\frac{|8-3+5|}5$.`], k: T`$2$` },
{ t: 'Diện tích tam giác', id: 'k20f', nb: 'Ba đỉnh có tọa độ.', c: [T`Tính $BC$ và phương trình $BC$.`, T`$S=\frac12BC\cdot d(A,BC)$.`], d: T`$A(0;4)$, $B(0;0)$, $C(3;0)$. Tính $S$.`, g: [T`$BC=3$, $d(A,BC)=4$.`], k: T`$6$` }],
loi: ['Quên giá trị tuyệt đối.', T`Viết đường song song mà không kiểm tra $M$ có nằm trên $d$ không.`],
ct: [['Góc', T`\cos\varphi=\frac{|\vec{n_1}\cdot\vec{n_2}|}{|\vec{n_1}||\vec{n_2}|}`], ['Khoảng cách', T`\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}`]] };

BAI[21] = { t: 'Đường tròn trong mặt phẳng tọa độ', mt: ['Tìm tâm, bán kính', 'Viết phương trình đường tròn, tiếp tuyến'],
lt: [
['Phương trình đường tròn', T`Tâm $I(a;b)$, bán kính $R$: $(x-a)^2+(y-b)^2=R^2$.` + HV('Phương trình đường tròn')],
['Dạng khai triển', T`$x^2+y^2-2ax-2by+c=0$ là đường tròn khi $a^2+b^2-c>0$. Khi đó tâm $I(a;b)$, $R=\sqrt{a^2+b^2-c}$.

Cách nhớ: lấy hệ số của $x$, $y$ **chia cho $-2$** được tọa độ tâm.`],
['Tiếp tuyến tại một điểm', T`Tiếp tuyến tại $M(x_0;y_0)$ nhận $\overrightarrow{IM}$ làm vectơ pháp tuyến: $(x_0-a)(x-x_0)+(y_0-b)(y-y_0)=0$.` + HV('Tiếp tuyến của đường tròn')]],
vd: [{ d: T`Viết phương trình đường tròn tâm $I(1;-2)$ tiếp xúc với đường thẳng $3x-4y+4=0$.`, g: [T`$R=d(I,\Delta)=\frac{|3+8+4|}5=3$.`, T`Thay vào phương trình.`], k: T`$(x-1)^2+(y+2)^2=9$` }],
dang: [
{ t: 'Viết phương trình đường tròn', id: 'k21b', nb: 'Biết tâm và một điểm, hoặc đường kính.', c: ['Tìm tâm.', T`Tính $R^2$.`], d: T`Đường kính $AB$ với $A(0;0)$, $B(4;2)$.`, g: [T`$I(2;1)$, $R^2=IA^2=5$.`], k: T`$(x-2)^2+(y-1)^2=5$` },
{ t: 'Tiếp tuyến', id: 'k21e', nb: T`Cho điểm $M$ thuộc đường tròn.`, c: [T`Tính $\overrightarrow{IM}$.`, T`Viết đường thẳng qua $M$ với pháp tuyến $\overrightarrow{IM}$.`], d: T`Tiếp tuyến của $(x-1)^2+y^2=5$ tại $M(3;1)$.`, g: [T`$\overrightarrow{IM}=(2;1)$.`, T`$2(x-3)+(y-1)=0$.`], k: T`$2x+y-7=0$` },
{ t: 'Độ dài dây cung', id: 'k21f', nb: 'Đường thẳng cắt đường tròn.', c: [T`Tính $d(I,\Delta)$.`, T`$AB=2\sqrt{R^2-d^2}$.`], d: T`$R=5$, $d=4$. Tính $AB$.`, g: [T`$2\sqrt{25-16}$.`], k: T`$6$` }],
loi: [T`Lấy $R=R^2$: đường tròn $(x-1)^2+y^2=9$ có $R=3$.`, T`Đọc sai dấu tâm: $(x+2)^2$ cho hoành độ $-2$.`],
ct: [['Chính tắc', T`(x-a)^2+(y-b)^2=R^2`], ['Khai triển', T`R=\sqrt{a^2+b^2-c}`]] };

BAI[22] = { t: 'Ba đường conic', mt: ['Nhận ra elip, hypebol, parabol', 'Tìm tiêu điểm, tiêu cự', 'Viết phương trình chính tắc'],
lt: [
['Elip', T`Tập hợp các điểm $M$ có $MF_1+MF_2=2a$. Phương trình $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$ với $a>b>0$, $c=\sqrt{a^2-b^2}$.` + HV('Elip')],
['Hypebol', T`Tập hợp các điểm $M$ có $|MF_1-MF_2|=2a$. Phương trình $\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$, $c=\sqrt{a^2+b^2}$.` + HV('Hypebol')],
['Parabol', T`Tập hợp các điểm cách đều tiêu điểm $F$ và đường chuẩn $\Delta$. Phương trình $y^2=2px$ với $p>0$, $F\left(\frac p2;0\right)$, $\Delta$: $x=-\frac p2$.

Elip, hypebol có hai tiêu điểm $F_1(-c;0)$, $F_2(c;0)$, tiêu cự $2c$.` + HV('Parabol')]],
vd: [{ d: T`Viết phương trình chính tắc của elip có một tiêu điểm $F_2(3;0)$ và đi qua $A(5;0)$.`, g: [T`$c=3$; $A(5;0)$ thuộc elip nên $a=5$.`, T`$b^2=a^2-c^2=25-9=16$.`], k: T`$\frac{x^2}{25}+\frac{y^2}{16}=1$` }],
dang: [
{ t: 'Tìm tiêu điểm', id: 'k22a', nb: 'Cho phương trình chính tắc.', c: ['Dấu cộng là elip, dấu trừ là hypebol.', T`Elip lấy hiệu, hypebol lấy tổng để tìm $c^2$.`], d: T`Tìm tiêu điểm của $\frac{x^2}9-\frac{y^2}{16}=1$.`, g: [T`$c=\sqrt{9+16}=5$.`], k: T`$(-5;0)$, $(5;0)$` },
{ t: 'Viết phương trình elip', id: 'k22e', nb: T`Biết hai trong ba số $a$, $b$, $c$.`, c: [T`Tìm $a$, $c$ từ đề bài.`, T`$b^2=a^2-c^2$.`], d: T`Elip có $2a=10$, tiêu cự $8$.`, g: [T`$a=5$, $c=4$, $b^2=9$.`], k: T`$\frac{x^2}{25}+\frac{y^2}9=1$` },
{ t: 'Conic trong thực tế', id: 'k22f', nb: 'Mái vòm, chảo ăng-ten.', c: ['Chọn hệ trục tọa độ.', 'Tìm phương trình từ số đo.', 'Thay số.'], d: T`Chảo parabol $y^2=2px$ sâu $10$ cm, miệng rộng $40$ cm. Tìm khoảng cách từ đỉnh đến tiêu điểm.`, g: [T`Đi qua $(10;20)$: $400=20p$, $p=20$.`, T`$\frac p2$.`], k: T`$10$ cm` }],
loi: [T`Dùng $c^2=a^2-b^2$ cho hypebol.`, T`Trả lời $c$ khi đề hỏi tiêu cự $2c$.`],
ct: [['Elip', T`c^2=a^2-b^2`], ['Hypebol', T`c^2=a^2+b^2`], ['Parabol', T`F\left(\frac p2;0\right)`]] };

BAI[23] = { t: 'Quy tắc đếm', mt: ['Dùng quy tắc cộng, quy tắc nhân', 'Đếm số lập từ các chữ số'],
lt: [
['Quy tắc cộng', T`Công việc làm theo **một trong** các phương án tách rời: cộng số cách của các phương án.` + HV('Quy tắc cộng')],
['Quy tắc nhân', T`Công việc gồm **nhiều công đoạn liên tiếp**: nhân số cách của các công đoạn.` + HV('Quy tắc nhân')],
['Khi lập số', T`- Chữ số đầu tiên **khác $0$**.
- "Đôi một khác nhau": mỗi chữ số chỉ dùng một lần, số cách giảm dần.
- Có điều kiện ở hàng nào (chẵn, chia hết cho $5$) thì **chọn hàng đó trước**.`]],
vd: [{ d: T`Từ các chữ số $0;1;2;3;4$ lập được bao nhiêu số chẵn có $3$ chữ số đôi một khác nhau?`, g: [T`Hàng đơn vị là $0$: hàng trăm $4$ cách, hàng chục $3$ cách, có $12$ số.`, T`Hàng đơn vị là $2$ hoặc $4$: $2$ cách; hàng trăm khác $0$ và khác hàng đơn vị: $3$ cách; hàng chục $3$ cách, có $18$ số.`, T`$12+18=30$.`], k: T`$30$ số` }],
dang: [
{ t: 'Cộng hay nhân', id: 'k23a', nb: 'Chọn đồ từ hai nhóm.', c: ['"Hoặc" thì cộng.', '"Và", "rồi" thì nhân.'], d: T`$5$ áo, $4$ quần. Có bao nhiêu bộ gồm một áo và một quần?`, g: [T`$5\cdot4$.`], k: T`$20$` },
{ t: 'Lập số', id: 'k23b', nb: 'Cho tập các chữ số.', c: [T`Chọn hàng đầu trước, chú ý số $0$.`, 'Nhân số cách từng hàng.'], d: T`Từ $1;2;3;4;5$ lập được bao nhiêu số có $3$ chữ số khác nhau?`, g: [T`$5\cdot4\cdot3$.`], k: T`$60$` }],
loi: [T`Để số $0$ đứng đầu.`, 'Cộng khi phải nhân.'],
ct: [['Cộng', T`m+n`], ['Nhân', T`m\cdot n`]] };

BAI[24] = { t: 'Hoán vị, chỉnh hợp và tổ hợp', mt: ['Phân biệt ba khái niệm', 'Tính và dùng vào bài đếm'],
lt: [
['Ba khái niệm', T`- **Hoán vị**: xếp thứ tự **tất cả** $n$ phần tử. $P_n=n!$.
- **Chỉnh hợp**: chọn $k$ phần tử **và xếp thứ tự**. $A_n^k=\frac{n!}{(n-k)!}$.
- **Tổ hợp**: chọn $k$ phần tử, **không xếp thứ tự**. $C_n^k=\frac{n!}{k!(n-k)!}$.`],
['Hỏi hai câu để chọn đúng', T`1. Có lấy hết không? Lấy hết và xếp thứ tự thì là hoán vị.
2. Đổi chỗ hai phần tử đã chọn có ra kết quả mới không? **Có** thì chỉnh hợp, **không** thì tổ hợp.

Ví dụ chọn lớp trưởng và lớp phó: đổi chỗ thì khác, dùng chỉnh hợp. Chọn hai bạn trực nhật: đổi chỗ vẫn vậy, dùng tổ hợp.`]],
vd: [{ d: T`Một tổ có $6$ nam, $4$ nữ. Có bao nhiêu cách chọn $3$ bạn có ít nhất một nữ?`, g: [T`Chọn tùy ý: $C_{10}^3=120$.`, T`Không có nữ: $C_6^3=20$.`, T`$120-20=100$.`], k: T`$100$ cách` }],
dang: [
{ t: 'Chọn đúng khái niệm', id: 'k24b', nb: 'Đề mô tả một việc chọn hoặc xếp.', c: ['Lấy hết hay lấy một phần?', 'Có phân biệt thứ tự không?'], d: T`Trao ba giải nhất, nhì, ba cho $10$ bạn.`, g: [T`Lấy $3$ trong $10$, có thứ tự.`], k: T`$A_{10}^3=720$` },
{ t: 'Chọn nhóm có điều kiện', id: 'k24c', nb: 'Có nam có nữ, có ít nhất một.', c: ['Chia trường hợp, hoặc', 'Lấy tất cả trừ phần không thỏa mãn.'], d: T`$5$ nam, $4$ nữ. Chọn $2$ nam, $1$ nữ.`, g: [T`$C_5^2\cdot C_4^1=10\cdot4$.`], k: T`$40$` },
{ t: 'Đứng cạnh nhau', id: 'k24e', nb: 'Hai bạn phải đứng cạnh nhau.', c: ['Coi hai bạn là một khối.', T`Nhân với $2!$ vì đổi chỗ trong khối.`], d: T`Xếp $5$ bạn thành hàng, An và Bình cạnh nhau.`, g: [T`$2\cdot4!$.`], k: T`$48$` }],
loi: ['Dùng chỉnh hợp khi chọn nhóm không phân vai trò, kết quả lớn gấp nhiều lần.'],
ct: [['Hoán vị', T`P_n=n!`], ['Chỉnh hợp', T`A_n^k=\frac{n!}{(n-k)!}`], ['Tổ hợp', T`C_n^k=\frac{n!}{k!(n-k)!}`]] };

BAI[25] = { t: 'Nhị thức Newton', mt: [T`Khai triển $(a+b)^4$, $(a+b)^5$`, 'Tìm một hệ số mà không khai triển hết'],
lt: [
['Công thức', T`$(a+b)^4=a^4+4a^3b+6a^2b^2+4ab^3+b^4$.

$(a+b)^5=a^5+5a^4b+10a^3b^2+10a^2b^3+5ab^4+b^5$.

Số mũ của $a$ giảm dần, của $b$ tăng dần, tổng hai số mũ luôn bằng $n$. Các hệ số lấy từ tam giác Pascal hoặc $C_n^k$.` + HV('Tam giác Pascal')],
['Tìm một số hạng', T`Số hạng chứa $b^k$ trong $(a+b)^n$ là $C_n^ka^{n-k}b^k$.

Có dấu trừ thì coi $(a-b)^n=[a+(-b)]^n$: dấu **đan xen** cộng, trừ.`],
['Tổng các hệ số', T`Thay $x=1$ vào đa thức là được tổng tất cả các hệ số.`]],
vd: [{ d: T`Khai triển $(2x-1)^4$ và tìm hệ số của $x^2$.`, g: [T`$a=2x$, $b=-1$.`, T`$(2x)^4+4(2x)^3(-1)+6(2x)^2(-1)^2+4(2x)(-1)^3+(-1)^4$.`, T`$=16x^4-32x^3+24x^2-8x+1$.`], k: T`Hệ số của $x^2$ là $24$` }],
dang: [
{ t: 'Tìm hệ số', id: 'k25b', nb: T`Hỏi hệ số của $x^m$.`, c: [T`Viết số hạng $C_n^k(ax)^{n-k}b^k$.`, T`Chọn $k$ để số mũ của $x$ bằng $m$.`], d: T`Hệ số của $x^3$ trong $(x+2)^5$.`, g: [T`$C_5^2x^3\cdot2^2=10\cdot4x^3$.`], k: T`$40$` },
{ t: 'Tổng các hệ số', id: 'k25e', nb: 'Hỏi tổng tất cả hệ số.', c: [T`Thay $x=1$.`], d: T`Tổng các hệ số của $(3x-1)^4$.`, g: [T`$(3-1)^4$.`], k: T`$16$` }],
loi: [T`Quên lũy thừa hệ số: $(2x)^3=8x^3$, không phải $2x^3$.`],
ct: [['Số hạng', T`C_n^ka^{n-k}b^k`]] };

BAI[26] = { t: 'Biến cố và định nghĩa cổ điển của xác suất', mt: ['Mô tả không gian mẫu, biến cố', 'Tính xác suất theo định nghĩa cổ điển', 'Dùng biến cố đối'],
lt: [
['Không gian mẫu và biến cố', T`- **Không gian mẫu** $\Omega$: tập hợp mọi kết quả có thể.
- **Biến cố** $E$: một tập con của $\Omega$, gồm các kết quả thuận lợi.
- **Biến cố đối** $\overline E$: $E$ không xảy ra.` + HV('Biến cố đối')],
['Định nghĩa cổ điển', T`Khi các kết quả **đồng khả năng**: $P(E)=\frac{n(E)}{n(\Omega)}$.

$0\le P(E)\le1$, $P(\Omega)=1$, $P(\varnothing)=0$, $P(\overline E)=1-P(E)$.` + HV('Gieo hai con xúc xắc')]],
vd: [{ d: T`Gieo hai con xúc xắc. Tính xác suất để tổng số chấm không nhỏ hơn $10$.`, g: [T`$n(\Omega)=36$.`, T`Tổng $10$: $3$ kết quả; tổng $11$: $2$; tổng $12$: $1$.`, T`$n(E)=6$.`], k: T`$\frac6{36}=\frac16$` }],
dang: [
{ t: 'Hai con xúc xắc', id: 'k26b', nb: 'Hỏi về tổng, tích, hiệu số chấm.', c: [T`$n(\Omega)=36$.`, 'Liệt kê các cặp có thứ tự.'], d: T`Xác suất để tích bằng $6$.`, g: [T`$(1;6)$, $(2;3)$, $(3;2)$, $(6;1)$.`], k: T`$\frac19$` },
{ t: 'Biến cố đối', id: 'k26c', nb: 'Có cụm từ "ít nhất một".', c: ['Tìm biến cố đối: không có cái nào.', T`Lấy $1$ trừ đi.`], d: T`Gieo đồng xu $3$ lần, xác suất có ít nhất một mặt ngửa.`, g: [T`$1-\frac18$.`], k: T`$\frac78$` }],
loi: [T`Cho rằng tổng hai con xúc xắc có $11$ giá trị nên xác suất mỗi tổng là $\frac1{11}$. Các tổng không đồng khả năng.`],
ct: [['Cổ điển', T`P(E)=\frac{n(E)}{n(\Omega)}`], ['Đối', T`P(\overline E)=1-P(E)`]] };

BAI[27] = { t: 'Thực hành tính xác suất theo định nghĩa cổ điển', mt: ['Tính xác suất bằng tổ hợp', 'Dùng sơ đồ cây'],
lt: [
['Dùng phương pháp tổ hợp', T`Chọn cùng lúc nhiều phần tử thì $n(\Omega)=C_n^k$. Số kết quả thuận lợi cũng đếm bằng tổ hợp, **cùng một kiểu** với $n(\Omega)$ (cùng có thứ tự hoặc cùng không).`],
['Dùng sơ đồ cây', T`Phép thử gồm vài bước, mỗi bước ít khả năng (đồng xu, giới tính các con…) thì vẽ cây. Mỗi nhánh cuối là một kết quả.`]],
vd: [{ d: T`Hộp có $5$ bi đỏ, $4$ bi xanh. Lấy ngẫu nhiên $3$ viên. Tính xác suất được đúng $2$ bi đỏ.`, g: [T`$n(\Omega)=C_9^3=84$.`, T`$n(E)=C_5^2\cdot C_4^1=10\cdot4=40$.`, T`$P=\frac{40}{84}$.`], k: T`$\frac{10}{21}$` }],
dang: [
{ t: 'Chọn từ hai nhóm', id: 'k27a', nb: 'Hai loại, chọn mấy phần tử.', c: [T`Tính $n(\Omega)$ bằng tổ hợp.`, 'Nhân tổ hợp của từng loại.'], d: T`$3$ nam, $3$ nữ, chọn $2$. Xác suất được một nam một nữ.`, g: [T`$\frac{3\cdot3}{15}$.`], k: T`$\frac35$` },
{ t: 'Ít nhất một', id: 'k27c', nb: 'Có ít nhất một phần tử loại A.', c: ['Tính xác suất không có phần tử nào loại A.', T`Lấy $1$ trừ.`], d: T`$2$ lỗi, $8$ tốt, lấy $2$. Xác suất có ít nhất một sản phẩm lỗi.`, g: [T`$1-\frac{C_8^2}{C_{10}^2}=1-\frac{28}{45}$.`], k: T`$\frac{17}{45}$` },
{ t: 'Rút hai thẻ', id: 'k27e', nb: 'Hỏi tổng hoặc tích chẵn, lẻ.', c: ['Đếm số thẻ chẵn, thẻ lẻ.', 'Tổng chẵn: cùng chẵn hoặc cùng lẻ. Tích lẻ: cả hai lẻ.'], d: T`Thẻ $1$ đến $5$, rút hai thẻ. Xác suất tổng chẵn.`, g: [T`$3$ lẻ, $2$ chẵn: $C_3^2+C_2^2=4$.`, T`$\frac4{10}$.`], k: T`$0{,}4$` }],
loi: [T`Đếm $\Omega$ bằng chỉnh hợp nhưng đếm thuận lợi bằng tổ hợp.`],
ct: [['Chọn nhóm', T`P=\frac{C_a^xC_b^y}{C_{a+b}^{x+y}}`]] };
