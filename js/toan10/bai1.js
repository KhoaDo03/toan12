// Toán 10, bài 1 đến 11: mệnh đề, tập hợp, bất phương trình hai ẩn, hệ thức lượng, vectơ. Cùng khuôn với js/toan9/bai1.js
BAI[1] = { t: 'Mệnh đề', mt: ['Nhận ra câu nào là mệnh đề', 'Viết mệnh đề phủ định, kéo theo, đảo', T`Dùng đúng kí hiệu $\forall$, $\exists$`],
lt: [
['Mệnh đề là gì?', T`Là câu khẳng định **chỉ đúng hoặc chỉ sai**, không thể vừa đúng vừa sai. Câu hỏi, câu cảm thán, câu yêu cầu không phải là mệnh đề.

Câu "$x+2=5$" là **mệnh đề chứa biến**: thay $x$ bằng một số mới biết đúng hay sai.`],
['Phủ định, kéo theo, đảo', T`- **Phủ định** của $P$ là $\overline P$ ("không phải $P$"). $P$ đúng thì $\overline P$ sai và ngược lại.
- **Kéo theo** $P\Rightarrow Q$: "Nếu $P$ thì $Q$". Chỉ sai khi $P$ đúng mà $Q$ sai.
- **Đảo** của $P\Rightarrow Q$ là $Q\Rightarrow P$. Mệnh đề đúng thì mệnh đề đảo **chưa chắc** đúng.
- $P\Leftrightarrow Q$ đúng khi cả hai chiều đều đúng.

Khi $P\Rightarrow Q$ đúng: $P$ là điều kiện **đủ** để có $Q$, $Q$ là điều kiện **cần** để có $P$.`],
['Với mọi, tồn tại', T`- $\forall$ đọc là "với mọi". Muốn chỉ ra sai, tìm **một** giá trị không thỏa mãn.
- $\exists$ đọc là "tồn tại". Muốn chỉ ra đúng, tìm **một** giá trị thỏa mãn.

Phủ định: đổi $\forall$ thành $\exists$ (và ngược lại), rồi phủ định phần sau.`]],
vd: [{ d: T`Xét tính đúng sai và viết mệnh đề phủ định của $P$: "$\forall x\in\mathbb R,\ x^2\ge x$".`, g: [T`Thử $x=\frac12$: $x^2=\frac14<\frac12$.`, T`Có một giá trị không thỏa mãn nên $P$ sai.`, T`Phủ định: đổi $\forall$ thành $\exists$, đổi $\ge$ thành $<$.`], k: T`$P$ sai; $\overline P$: "$\exists x\in\mathbb R,\ x^2<x$"` }],
dang: [
{ t: 'Phủ định mệnh đề có với mọi, tồn tại', id: 'k1b', nb: T`Câu có $\forall$ hoặc $\exists$.`, c: [T`Đổi $\forall$ với $\exists$.`, T`Đổi dấu: $>$ với $\le$, $<$ với $\ge$, $=$ với $\ne$.`], d: T`Phủ định "$\exists x\in\mathbb R,\ x^2+1=0$".`, g: [T`$\exists$ thành $\forall$, $=$ thành $\ne$.`], k: T`"$\forall x\in\mathbb R,\ x^2+1\ne0$"` },
{ t: 'Điều kiện cần, điều kiện đủ', id: 'k1c', nb: 'Hỏi cách phát biểu một định lí.', c: [T`Viết định lí dạng "Nếu $P$ thì $Q$".`, T`$P$ là điều kiện đủ, $Q$ là điều kiện cần.`], d: T`"Nếu tứ giác là hình vuông thì nó có hai đường chéo bằng nhau". Có hai đường chéo bằng nhau là điều kiện gì để tứ giác là hình vuông?`, g: [T`Đó là vế $Q$.`], k: 'Điều kiện cần' }],
loi: [T`Phủ định của $>$ viết thành $<$. Đúng phải là $\le$.`, 'Thấy mệnh đề đúng thì cho là mệnh đề đảo cũng đúng.'],
ct: [['Phủ định với mọi', T`\overline{\forall x,P(x)}:\exists x,\overline{P(x)}`], ['Phủ định tồn tại', T`\overline{\exists x,P(x)}:\forall x,\overline{P(x)}`]] };

BAI[2] = { t: 'Tập hợp và các phép toán trên tập hợp', mt: ['Viết tập hợp, tìm tập con', 'Tìm giao, hợp, hiệu, phần bù', 'Làm việc với khoảng, đoạn'],
lt: [
['Tập hợp và tập con', T`Hai cách viết: **liệt kê** $A=\{1;2;3\}$ hoặc **nêu tính chất** $A=\{n\in\mathbb N\mid1\le n\le3\}$.

- $a\in A$: $a$ là phần tử của $A$.
- $A\subset B$: mọi phần tử của $A$ đều thuộc $B$.
- $\varnothing$: tập hợp không có phần tử nào, là tập con của mọi tập hợp.
- Tập hợp có $n$ phần tử thì có $2^n$ tập con.`],
['Giao, hợp, hiệu', T`- $A\cap B$: thuộc **cả hai**.
- $A\cup B$: thuộc **ít nhất một**.
- $A\setminus B$: thuộc $A$ mà **không** thuộc $B$.` + HV('Giao của hai tập hợp') + HV('Hiệu của hai tập hợp')],
['Khoảng, đoạn, nửa khoảng', T`- $[a;b]$: $a\le x\le b$. $(a;b)$: $a<x<b$. $[a;b)$: $a\le x<b$.
- $(-\infty;a)$: $x<a$. $[a;+\infty)$: $x\ge a$. Bên vô cực luôn là ngoặc tròn.

Tìm giao, hợp của các khoảng: **vẽ trục số**, gạch bỏ phần không lấy.` + HV('Khoảng, đoạn, nửa khoảng')]],
vd: [{ d: T`Cho $A=[-1;3)$ và $B=(1;5]$. Tìm $A\cap B$, $A\cup B$, $A\setminus B$.`, g: [T`Trên trục số, $A$ từ $-1$ (lấy) đến $3$ (không lấy), $B$ từ $1$ (không lấy) đến $5$ (lấy).`, T`Phần chung từ $1$ đến $3$, không lấy cả hai đầu.`, T`Gộp lại từ $-1$ đến $5$, lấy cả hai đầu.`, T`Bỏ phần thuộc $B$ khỏi $A$: còn từ $-1$ đến $1$. Số $1$ không thuộc $B$ nên được giữ.`], k: T`$A\cap B=(1;3)$; $A\cup B=[-1;5]$; $A\setminus B=[-1;1]$` }],
dang: [
{ t: 'Phép toán trên khoảng', id: 'k2c', nb: 'Hai khoảng, đoạn và một phép toán.', c: ['Vẽ hai tập hợp trên cùng trục số.', 'Đọc phần cần lấy.', 'Xét riêng từng đầu mút.'], d: T`Tìm $(-\infty;2]\cap(-3;5)$.`, g: [T`Lớn hơn $-3$ và không quá $2$.`], k: T`$(-3;2]$` },
{ t: 'Bài toán đếm', id: 'k2e', nb: 'Lớp học, hai môn, thích cả hai.', c: ['Vẽ biểu đồ Ven.', T`Dùng $n(A\cup B)=n(A)+n(B)-n(A\cap B)$.`], d: T`Lớp $40$ bạn, $25$ bạn biết bơi, $18$ bạn biết chơi đàn, $10$ bạn biết cả hai. Bao nhiêu bạn không biết cả hai?`, g: [T`Biết ít nhất một: $25+18-10=33$.`, T`$40-33$.`], k: T`$7$ bạn` },
{ t: 'Tìm m', id: 'k2f', nb: T`Đầu mút chứa $m$, yêu cầu $A\subset B$ hoặc $A\cap B\ne\varnothing$.`, c: ['Vẽ hình cho trường hợp thỏa mãn.', 'So các đầu mút.', 'Thử lại khi dấu bằng xảy ra.'], d: T`Tìm $m$ để $(-\infty;m]\cap[3;5]\ne\varnothing$.`, g: [T`$m$ phải chạm tới $3$.`], k: T`$m\ge3$` }],
loi: [T`Viết $1\subset A$. Phần tử thì dùng $\in$, tập hợp thì dùng $\subset$.`, 'Quên xét đầu mút có được lấy hay không.'],
ct: [['Số phần tử', T`n(A\cup B)=n(A)+n(B)-n(A\cap B)`], ['Số tập con', T`2^n`]] };

BAI[3] = { t: 'Bất phương trình bậc nhất hai ẩn', mt: ['Kiểm tra nghiệm', 'Xác định miền nghiệm trên mặt phẳng tọa độ'],
lt: [
['Bất phương trình và nghiệm', T`Dạng $ax+by\le c$ (hoặc $<$, $\ge$, $>$), $a$ và $b$ không cùng bằng $0$. Cặp $(x_0;y_0)$ là nghiệm nếu thay vào thấy đúng. Bất phương trình luôn có **vô số nghiệm**.`],
['Miền nghiệm', T`Là một **nửa mặt phẳng**. Các bước vẽ miền nghiệm của $ax+by\le c$:

1. Vẽ đường thẳng $d$: $ax+by=c$.
2. Lấy một điểm không thuộc $d$, thường là $O(0;0)$, thay vào.
3. Đúng thì lấy nửa mặt phẳng chứa điểm đó, sai thì lấy nửa bên kia.

Dấu $\le$, $\ge$ thì **lấy cả bờ**. Dấu $<$, $>$ thì **bỏ bờ** (vẽ nét đứt).` + HV('Miền nghiệm của bất phương trình')]],
vd: [{ d: T`Xác định miền nghiệm của $2x-y>4$.`, g: [T`Vẽ $d$: $2x-y=4$ qua $(2;0)$ và $(0;-4)$.`, T`Thay $O(0;0)$: $0>4$ sai.`, T`Lấy nửa mặt phẳng không chứa $O$. Dấu $>$ nên bỏ bờ.`], k: T`Nửa mặt phẳng bờ $d$ không chứa $O$, không kể $d$` }],
dang: [
{ t: 'Xác định miền nghiệm', id: 'k3c', nb: 'Hỏi miền nghiệm là nửa mặt phẳng nào.', c: [T`Thử gốc $O$.`, 'Xem dấu có dấu bằng hay không.'], d: T`Miền nghiệm của $x+y\ge-2$ có chứa $O$ không, có lấy bờ không?`, g: [T`$0\ge-2$ đúng.`, T`Dấu $\ge$ nên lấy bờ.`], k: T`Chứa $O$ và lấy cả bờ` },
{ t: 'Bài toán mua hàng', id: 'k3e', nb: 'Số tiền có hạn, hai loại hàng.', c: [T`Gọi $x$, $y$ là số lượng.`, T`Tổng tiền $\le$ số tiền có.`, 'Kết quả là số tự nhiên.'], d: T`Có $100$ nghìn, vở $10$ nghìn, bút $6$ nghìn. Đã mua $4$ vở thì mua thêm nhiều nhất mấy bút?`, g: [T`$40+6y\le100$.`, T`$y\le10$.`], k: T`$10$ bút` }],
loi: [T`Đường thẳng đi qua $O$ mà vẫn thử bằng $O$. Khi đó phải chọn điểm khác, như $(1;0)$.`],
ct: [['Dạng chung', T`ax+by\le c`]] };

BAI[4] = { t: 'Hệ bất phương trình bậc nhất hai ẩn', mt: ['Tìm miền nghiệm của hệ', 'Tìm giá trị lớn nhất, nhỏ nhất trên miền đa giác', 'Giải bài toán tối ưu trong thực tế'],
lt: [
['Miền nghiệm của hệ', T`Là **phần chung** của các miền nghiệm. Vẽ lần lượt từng bất phương trình, gạch bỏ phần không lấy, phần còn trắng là miền nghiệm.` + HV('Miền nghiệm của hệ')],
['Giá trị lớn nhất, nhỏ nhất', T`Trên miền đa giác, $F=ax+by$ đạt giá trị lớn nhất, nhỏ nhất **tại một đỉnh**. Vì vậy chỉ cần:

1. Tìm tọa độ các đỉnh.
2. Tính $F$ tại từng đỉnh.
3. So sánh.`]],
vd: [{ d: T`Xưởng may hai loại áo. Mỗi áo loại I cần $2$ giờ may, $1$ giờ hoàn thiện, lãi $60$ nghìn. Mỗi áo loại II cần $1$ giờ may, $2$ giờ hoàn thiện, lãi $50$ nghìn. Mỗi ngày có nhiều nhất $16$ giờ may và $14$ giờ hoàn thiện. Làm thế nào để lãi nhiều nhất?`, g: [T`Gọi $x$, $y$ là số áo loại I, II: $x\ge0$, $y\ge0$, $2x+y\le16$, $x+2y\le14$.`, T`Lãi $F=60x+50y$ (nghìn đồng).`, T`Giao của $2x+y=16$ và $x+2y=14$ là $(6;4)$. Các đỉnh: $(0;0)$, $(8;0)$, $(6;4)$, $(0;7)$.`, T`$F=0;\ 480;\ 560;\ 350$.`], k: T`$6$ áo loại I, $4$ áo loại II, lãi $560$ nghìn đồng` }],
dang: [
{ t: 'Giá trị lớn nhất, nhỏ nhất trên miền đa giác', id: 'k4c', nb: T`Cho hệ và biểu thức $F$.`, c: ['Tìm các đỉnh.', T`Tính $F$ tại từng đỉnh.`], d: T`Tìm giá trị nhỏ nhất của $F=x-2y$ trên miền $0\le x\le3$, $0\le y\le2$.`, g: [T`Đỉnh: $(0;0)$, $(3;0)$, $(3;2)$, $(0;2)$.`, T`$F=0;\ 3;\ -1;\ -4$.`], k: T`$-4$` },
{ t: 'Bài toán lợi nhuận', id: 'k4e', nb: 'Hai loại sản phẩm, nguyên liệu có hạn.', c: ['Mỗi loại nguyên liệu cho một bất phương trình.', T`Thêm $x\ge0$, $y\ge0$.`, T`Tính $F$ tại các đỉnh.`], d: T`$x,y\ge0$, $x+y\le5$, lãi $F=3x+4y$. Tìm lãi lớn nhất.`, g: [T`Đỉnh $(0;0)$, $(5;0)$, $(0;5)$.`, T`$F=0;\ 15;\ 20$.`], k: T`$20$` }],
loi: [T`Quên điều kiện $x\ge0$, $y\ge0$ trong bài thực tế.`, 'Lấy giao của đường thẳng với trục mà điểm đó nằm ngoài miền nghiệm.'],
ct: [['Tối ưu', T`F=ax+by\text{ xét tại các đỉnh}`]] };

BAI[5] = { t: T`Giá trị lượng giác của một góc từ 0° đến 180°`, mt: ['Hiểu giá trị lượng giác trên nửa đường tròn đơn vị', 'Dùng quan hệ hai góc bù nhau', 'Tính một giá trị khi biết giá trị khác'],
lt: [
['Nửa đường tròn đơn vị', T`Lấy điểm $M(x_0;y_0)$ trên nửa đường tròn tâm $O$ bán kính $1$ sao cho góc từ tia $Ox$ đến $OM$ bằng $\alpha$. Khi đó:

$\sin\alpha=y_0$, $\cos\alpha=x_0$, $\tan\alpha=\frac{y_0}{x_0}$, $\cot\alpha=\frac{x_0}{y_0}$.

Với $0^\circ<\alpha<180^\circ$ thì $\sin\alpha>0$. Góc tù có $\cos\alpha$, $\tan\alpha$, $\cot\alpha$ **âm**.` + HV('Giá trị lượng giác của một góc')],
['Hai góc bù nhau', T`- $\sin(180^\circ-\alpha)=\sin\alpha$.
- $\cos(180^\circ-\alpha)=-\cos\alpha$, tương tự với tang và côtang.

Mẹo: bù thì **sin bằng, còn lại đối nhau**.` + HV('Hai góc bù nhau')],
['Hệ thức cơ bản', T`- $\sin^2\alpha+\cos^2\alpha=1$.
- $\tan\alpha\cdot\cot\alpha=1$.
- $1+\tan^2\alpha=\frac1{\cos^2\alpha}$.`]],
vd: [{ d: T`Cho góc tù $\alpha$ có $\sin\alpha=\frac5{13}$. Tính $\cos\alpha$ và $\tan\alpha$.`, g: [T`$\cos^2\alpha=1-\sin^2\alpha=1-\frac{25}{169}=\frac{144}{169}$.`, T`$\alpha$ tù nên $\cos\alpha<0$: $\cos\alpha=-\frac{12}{13}$.`, T`$\tan\alpha=\frac{\sin\alpha}{\cos\alpha}=-\frac5{12}$.`], k: T`$\cos\alpha=-\frac{12}{13}$; $\tan\alpha=-\frac5{12}$` }],
dang: [
{ t: 'Góc đặc biệt', id: 'k5a', nb: T`Góc $120^\circ$, $135^\circ$, $150^\circ$.`, c: ['Đổi sang góc bù.', 'Ghi dấu: chỉ sin giữ nguyên.'], d: T`Tính $\cos150^\circ$.`, g: [T`$\cos150^\circ=-\cos30^\circ$.`], k: T`$-\frac{\sqrt3}2$` },
{ t: 'Tính giá trị còn lại', id: 'k5c', nb: T`Biết $\sin\alpha$ hoặc $\cos\alpha$.`, c: [T`Dùng $\sin^2\alpha+\cos^2\alpha=1$.`, 'Xem góc nhọn hay tù để chọn dấu.'], d: T`$\alpha$ tù, $\sin\alpha=0{,}6$. Tính $\cos\alpha$.`, g: [T`$\cos^2\alpha=0{,}64$.`], k: T`$-0{,}8$` },
{ t: 'Biểu thức theo tang', id: 'k5e', nb: T`Tử và mẫu đều bậc nhất theo $\sin\alpha$, $\cos\alpha$.`, c: [T`Chia cả tử và mẫu cho $\cos\alpha$.`, T`Thay $\tan\alpha$.`], d: T`$\tan\alpha=2$. Tính $\frac{\sin\alpha+\cos\alpha}{\sin\alpha-\cos\alpha}$.`, g: [T`$\frac{\tan\alpha+1}{\tan\alpha-1}=\frac31$.`], k: T`$3$` }],
loi: [T`Quên dấu âm của $\cos\alpha$ khi góc tù.`],
ct: [['Bù nhau', T`\cos(180^\circ-\alpha)=-\cos\alpha`], ['Cơ bản', T`\sin^2\alpha+\cos^2\alpha=1`]] };

BAI[6] = { t: 'Hệ thức lượng trong tam giác', mt: ['Dùng định lí côsin, định lí sin', 'Tính diện tích tam giác', 'Giải tam giác, đo khoảng cách'],
lt: [
['Định lí côsin', T`Kí hiệu $a=BC$, $b=CA$, $c=AB$.

$a^2=b^2+c^2-2bc\cos A$, và tương tự cho $b$, $c$.

Dùng khi biết **hai cạnh và góc xen giữa**, hoặc biết **ba cạnh** để tính góc: $\cos A=\frac{b^2+c^2-a^2}{2bc}$.` + HV('Định lí côsin')],
['Định lí sin', T`$\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}=2R$.

Dùng khi biết **một cạnh và hai góc**, hoặc cần bán kính đường tròn ngoại tiếp $R$.` + HV('Định lí sin')],
['Diện tích', T`- $S=\frac12ah_a=\frac12bc\sin A$.
- $S=\frac{abc}{4R}$; $S=pr$ với $p=\frac{a+b+c}2$.
- Heron: $S=\sqrt{p(p-a)(p-b)(p-c)}$.` + HV('Diện tích tam giác')]],
vd: [{ d: T`Tam giác $ABC$ có $AB=5$, $AC=8$, $\widehat A=60^\circ$. Tính $BC$, diện tích và bán kính đường tròn ngoại tiếp.`, g: [T`$BC^2=AC^2+AB^2-2\cdot AC\cdot AB\cos A=64+25-2\cdot8\cdot5\cdot\frac12=49$, $BC=7$.`, T`$S=\frac12\cdot AB\cdot AC\cdot\sin A=\frac12\cdot5\cdot8\cdot\frac{\sqrt3}2=10\sqrt3$.`, T`$R=\frac{BC}{2\sin A}=\frac7{\sqrt3}=\frac{7\sqrt3}3$.`], k: T`$BC=7$; $S=10\sqrt3$; $R=\frac{7\sqrt3}3$` }],
dang: [
{ t: 'Tính cạnh, tính góc', id: 'k6c', nb: 'Biết ba cạnh, hỏi góc.', c: [T`$\cos A=\frac{b^2+c^2-a^2}{2bc}$.`, T`Bấm SHIFT cos.`], d: T`$a=7$, $b=3$, $c=5$. Tính $\widehat A$.`, g: [T`$\cos A=\frac{9+25-49}{30}=-\frac12$.`], k: T`$120^\circ$` },
{ t: 'Diện tích và bán kính', id: 'k6e', nb: 'Biết ba cạnh, hỏi diện tích, r, đường cao.', c: ['Tính nửa chu vi.', 'Dùng công thức Heron.', T`$r=\frac Sp$, $h_a=\frac{2S}a$.`], d: T`Ba cạnh $5$, $6$, $7$. Tính $S$.`, g: [T`$p=9$.`, T`$S=\sqrt{9\cdot4\cdot3\cdot2}=\sqrt{216}$.`], k: T`$6\sqrt6$` },
{ t: 'Đo khoảng cách', id: 'k6f', nb: 'Một điểm không tới được, đo một cạnh và hai góc.', c: ['Tính góc thứ ba.', 'Dùng định lí sin.'], d: T`$AB=100$ m, $\widehat A=60^\circ$, $\widehat B=75^\circ$. Tính $BC$ (làm tròn đến hàng đơn vị).`, g: [T`$\widehat C=45^\circ$.`, T`$BC=\frac{100\sin60^\circ}{\sin45^\circ}\approx122{,}5$.`], k: T`$122$ m` }],
loi: ['Dùng góc không xen giữa hai cạnh trong định lí côsin.', T`Tính $a^2$ xong quên khai căn.`],
ct: [['Côsin', T`a^2=b^2+c^2-2bc\cos A`], ['Sin', T`\frac a{\sin A}=2R`], ['Diện tích', T`S=\frac12bc\sin A`]] };

BAI[7] = { t: 'Các khái niệm mở đầu', mt: ['Hiểu vectơ, độ dài, phương, hướng', 'Nhận ra hai vectơ bằng nhau'],
lt: [
['Vectơ là gì?', T`Là **đoạn thẳng có hướng**: chỉ rõ điểm đầu, điểm cuối. $\overrightarrow{AB}$ có điểm đầu $A$, điểm cuối $B$. Độ dài kí hiệu $|\overrightarrow{AB}|=AB$.

**Vectơ–không** $\vec0$ có điểm đầu trùng điểm cuối, độ dài bằng $0$.`],
['Cùng phương, cùng hướng, bằng nhau', T`- **Cùng phương**: hai giá song song hoặc trùng nhau.
- Hai vectơ cùng phương thì cùng hướng hoặc ngược hướng.
- **Bằng nhau**: cùng hướng **và** cùng độ dài.

Ba điểm $A$, $B$, $C$ thẳng hàng khi $\overrightarrow{AB}$ và $\overrightarrow{AC}$ cùng phương.` + HV('Hai vectơ bằng nhau')]],
vd: [{ d: T`Cho hình bình hành $ABCD$ tâm $O$. Tìm các vectơ bằng $\overrightarrow{AO}$ và bằng $\overrightarrow{AB}$ có điểm đầu, điểm cuối trong các điểm $A,B,C,D,O$.`, g: [T`$O$ là trung điểm của $AC$ nên $\overrightarrow{AO}=\overrightarrow{OC}$.`, T`$DC$ song song, bằng $AB$ và cùng hướng: $\overrightarrow{AB}=\overrightarrow{DC}$.`], k: T`$\overrightarrow{OC}$ và $\overrightarrow{DC}$` }],
dang: [
{ t: 'Hai vectơ bằng nhau', id: 'k7b', nb: 'Cho hình bình hành, lục giác đều.', c: ['Tìm đoạn song song và bằng nhau.', 'Kiểm tra hướng.'], d: T`Hình vuông $ABCD$. Vectơ nào bằng $\overrightarrow{CB}$?`, g: [T`$DA$ song song, bằng $CB$ và cùng hướng.`], k: T`$\overrightarrow{DA}$` },
{ t: 'Độ dài vectơ', id: 'k7e', nb: T`Hỏi $|\overrightarrow{AC}|$.`, c: ['Độ dài vectơ là độ dài đoạn thẳng.', 'Dùng Pythagore hoặc hệ thức lượng.'], d: T`Hình chữ nhật $AB=6$, $BC=8$. Tính $|\overrightarrow{AC}|$.`, g: [T`$\sqrt{36+64}$.`], k: T`$10$` }],
loi: [T`Viết $\overrightarrow{AB}=\overrightarrow{CD}$ trong hình bình hành $ABCD$. Đúng phải là $\overrightarrow{DC}$.`, 'Hai đoạn bằng nhau thì cho là hai vectơ bằng nhau, quên xét hướng.'],
ct: [['Hình bình hành', T`\overrightarrow{AB}=\overrightarrow{DC}`]] };

BAI[8] = { t: 'Tổng và hiệu của hai vectơ', mt: ['Dùng quy tắc ba điểm, hình bình hành, hiệu', 'Tính độ dài vectơ tổng', 'Giải bài toán hợp lực'],
lt: [
['Tổng của hai vectơ', T`**Quy tắc ba điểm:** $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$.` + HV('Quy tắc ba điểm') + T`

**Quy tắc hình bình hành:** $ABCD$ là hình bình hành thì $\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}$.` + HV('Quy tắc hình bình hành')],
['Hiệu của hai vectơ', T`Vectơ đối của $\overrightarrow{AB}$ là $\overrightarrow{BA}$. Hiệu: $\overrightarrow{AB}-\overrightarrow{AC}=\overrightarrow{CB}$ (chung điểm đầu, đi từ cuối của vectơ trừ).` + HV('Quy tắc hiệu')],
['Chú ý về độ dài', T`Nói chung $|\vec a+\vec b|\ne|\vec a|+|\vec b|$. Chỉ bằng khi hai vectơ cùng hướng. Muốn tính phải **gộp thành một vectơ** rồi tính độ dài.`]],
vd: [{ d: T`Cho tam giác đều $ABC$ cạnh $6$. Tính $|\overrightarrow{AB}+\overrightarrow{AC}|$ và $|\overrightarrow{AB}-\overrightarrow{AC}|$.`, g: [T`Dựng hình bình hành $ABDC$: $\overrightarrow{AB}+\overrightarrow{AC}=\overrightarrow{AD}$.`, T`$AD$ gấp đôi đường cao $AH=\frac{6\sqrt3}2=3\sqrt3$ nên $AD=6\sqrt3$.`, T`$\overrightarrow{AB}-\overrightarrow{AC}=\overrightarrow{CB}$ có độ dài $6$.`], k: T`$6\sqrt3$ và $6$` }],
dang: [
{ t: 'Rút gọn tổng, hiệu', id: 'k8a', nb: 'Các vectơ nối đuôi hoặc chung điểm đầu.', c: ['Nối đuôi: quy tắc ba điểm.', 'Chung điểm đầu và có dấu trừ: quy tắc hiệu.'], d: T`Rút gọn $\overrightarrow{AB}-\overrightarrow{CB}$.`, g: [T`$-\overrightarrow{CB}=\overrightarrow{BC}$.`, T`$\overrightarrow{AB}+\overrightarrow{BC}$.`], k: T`$\overrightarrow{AC}$` },
{ t: 'Độ dài vectơ tổng', id: 'k8c', nb: T`Hỏi $|\overrightarrow{AB}+\overrightarrow{AC}|$.`, c: ['Gộp thành một vectơ.', 'Tính độ dài đoạn thẳng đó.'], d: T`Tam giác vuông tại $A$, $AB=3$, $AC=4$. Tính $|\overrightarrow{AB}+\overrightarrow{AC}|$.`, g: [T`Bằng đường chéo hình chữ nhật có hai cạnh $3$, $4$.`], k: T`$5$` },
{ t: 'Hợp lực', id: 'k8e', nb: 'Hai lực cùng đặt tại một vật.', c: ['Dựng hình bình hành.', T`$F^2=F_1^2+F_2^2+2F_1F_2\cos\alpha$.`], d: T`Hai lực $30$ N và $40$ N vuông góc. Tính hợp lực.`, g: [T`$\sqrt{30^2+40^2}$.`], k: T`$50$ N` }],
loi: [T`Tính $|\overrightarrow{AB}+\overrightarrow{AC}|=AB+AC$.`],
ct: [['Ba điểm', T`\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}`], ['Hiệu', T`\overrightarrow{AB}-\overrightarrow{AC}=\overrightarrow{CB}`]] };

BAI[9] = { t: 'Tích của một vectơ với một số', mt: ['Hiểu tích của vectơ với một số', 'Dùng hệ thức trung điểm, trọng tâm', 'Biểu diễn một vectơ theo hai vectơ'],
lt: [
['Định nghĩa', T`$k\vec a$ có độ dài $|k|\cdot|\vec a|$, cùng hướng với $\vec a$ nếu $k>0$, ngược hướng nếu $k<0$.

$\vec a$ và $\vec b\ne\vec0$ cùng phương khi có số $k$ để $\vec a=k\vec b$.` + HV('Tích của vectơ với một số')],
['Trung điểm', T`$M$ là trung điểm của $AB$ thì $\overrightarrow{MA}+\overrightarrow{MB}=\vec0$ và $\overrightarrow{OA}+\overrightarrow{OB}=2\overrightarrow{OM}$ với mọi điểm $O$.` + HV('Trung điểm của đoạn thẳng')],
['Trọng tâm', T`$G$ là trọng tâm tam giác $ABC$ thì $\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec0$ và $\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}=3\overrightarrow{OG}$.` + HV('Trọng tâm của tam giác')]],
vd: [{ d: T`Cho tam giác $ABC$, điểm $M$ trên cạnh $BC$ sao cho $BM=2MC$. Biểu diễn $\overrightarrow{AM}$ theo $\overrightarrow{AB}$ và $\overrightarrow{AC}$.`, g: [T`$BM=2MC$ nên $\overrightarrow{BM}=\frac23\overrightarrow{BC}$.`, T`$\overrightarrow{AM}=\overrightarrow{AB}+\overrightarrow{BM}=\overrightarrow{AB}+\frac23(\overrightarrow{AC}-\overrightarrow{AB})$.`, T`Thu gọn.`], k: T`$\overrightarrow{AM}=\frac13\overrightarrow{AB}+\frac23\overrightarrow{AC}$` }],
dang: [
{ t: 'Điểm chia đoạn thẳng', id: 'k9a', nb: T`Điểm $M$ trên đoạn $AB$, hỏi hệ số.`, c: ['Chia đoạn thành các phần bằng nhau.', 'Tỉ số độ dài cho giá trị tuyệt đối của hệ số.', 'Xét hướng để ghi dấu.'], d: T`$M$ trên đoạn $AB$, $AM=\frac14AB$. Viết $\overrightarrow{MA}$ theo $\overrightarrow{MB}$.`, g: [T`$MA=1$ phần, $MB=3$ phần, ngược hướng.`], k: T`$\overrightarrow{MA}=-\frac13\overrightarrow{MB}$` },
{ t: 'Biểu diễn theo hai vectơ', id: 'k9b', nb: 'Viết một vectơ theo hai vectơ cho trước.', c: ['Chen điểm theo quy tắc ba điểm.', 'Đưa mọi vectơ về chung điểm đầu.'], d: T`$M$ là trung điểm của $BC$. Viết $\overrightarrow{AM}$ theo $\overrightarrow{AB}$, $\overrightarrow{AC}$.`, g: [T`$\overrightarrow{AB}+\overrightarrow{AC}=2\overrightarrow{AM}$.`], k: T`$\frac12\overrightarrow{AB}+\frac12\overrightarrow{AC}$` }],
loi: ['Quên dấu trừ khi hai vectơ ngược hướng.', T`Viết $\overrightarrow{AG}=\frac13\overrightarrow{AM}$. Đúng phải là $\frac23$.`],
ct: [['Trung điểm', T`\overrightarrow{OA}+\overrightarrow{OB}=2\overrightarrow{OM}`], ['Trọng tâm', T`\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec0`]] };

BAI[10] = { t: 'Vectơ trong mặt phẳng tọa độ', mt: ['Tìm tọa độ vectơ, tọa độ điểm', 'Tính độ dài, trung điểm, trọng tâm', 'Xét ba điểm thẳng hàng'],
lt: [
['Tọa độ của vectơ', T`$\vec u=(x;y)$ nghĩa là $\vec u=x\vec i+y\vec j$. Với $A(x_A;y_A)$, $B(x_B;y_B)$:

$\overrightarrow{AB}=(x_B-x_A;y_B-y_A)$, **cuối trừ đầu**.` + HV('Tọa độ của vectơ')],
['Phép tính', T`Với $\vec a=(x;y)$, $\vec b=(x';y')$:

- $\vec a\pm\vec b=(x\pm x';y\pm y')$; $k\vec a=(kx;ky)$.
- $|\vec a|=\sqrt{x^2+y^2}$.
- Cùng phương khi $xy'-x'y=0$.`],
['Trung điểm, trọng tâm', T`- Trung điểm của $AB$: $\left(\frac{x_A+x_B}2;\frac{y_A+y_B}2\right)$.
- Trọng tâm tam giác $ABC$: cộng ba hoành độ chia $3$, cộng ba tung độ chia $3$.`]],
vd: [{ d: T`Cho $A(1;2)$, $B(4;6)$, $C(5;-1)$. a) Tính $AB$. b) Tìm $D$ để $ABCD$ là hình bình hành.`, g: [T`$\overrightarrow{AB}=(3;4)$, $AB=\sqrt{3^2+4^2}=5$.`, T`$ABCD$ là hình bình hành khi $\overrightarrow{AD}=\overrightarrow{BC}=(1;-7)$.`, T`$D(1+1;2-7)$.`], k: T`$AB=5$; $D(2;-5)$` }],
dang: [
{ t: 'Tính toán với tọa độ', id: 'k10b', nb: T`Cho $\vec a$, $\vec b$, tính $m\vec a+n\vec b$.`, c: ['Tính riêng hoành độ, tung độ.'], d: T`$\vec a=(1;-2)$, $\vec b=(3;1)$. Tính $2\vec a-\vec b$.`, g: [T`$(2-3;-4-1)$.`], k: T`$(-1;-5)$` },
{ t: 'Ba điểm thẳng hàng, hình bình hành', id: 'k10e', nb: 'Tìm tọa độ thỏa điều kiện.', c: [T`Thẳng hàng: $\overrightarrow{AB}$, $\overrightarrow{AC}$ cùng phương.`, T`Hình bình hành: $\overrightarrow{AD}=\overrightarrow{BC}$.`], d: T`$A(0;1)$, $B(2;5)$. Tìm $m$ để $C(3;m)$ thẳng hàng với $A$, $B$.`, g: [T`$\overrightarrow{AB}=(2;4)$, $\overrightarrow{AC}=(3;m-1)$.`, T`$2(m-1)=12$.`], k: T`$m=7$` }],
loi: [T`Lấy đầu trừ cuối khi tính $\overrightarrow{AB}$.`, T`$ABCD$ là hình bình hành mà viết $\overrightarrow{AB}=\overrightarrow{CD}$.`],
ct: [['Vectơ', T`\overrightarrow{AB}=(x_B-x_A;y_B-y_A)`], ['Độ dài', T`|\vec a|=\sqrt{x^2+y^2}`]] };

BAI[11] = { t: 'Tích vô hướng của hai vectơ', mt: ['Tính tích vô hướng bằng định nghĩa và tọa độ', 'Tính góc, xét vuông góc', 'Tính công của lực'],
lt: [
['Định nghĩa', T`$\vec a\cdot\vec b=|\vec a|\cdot|\vec b|\cdot\cos(\vec a,\vec b)$. Kết quả là **một số**, có thể âm.

- Góc nhọn: dương. Góc tù: âm. Vuông góc: bằng $0$.
- $\vec a^2=|\vec a|^2$.` + HV('Góc giữa hai vectơ')],
['Theo tọa độ', T`$\vec a=(x;y)$, $\vec b=(x';y')$ thì $\vec a\cdot\vec b=xx'+yy'$.

- Vuông góc khi $xx'+yy'=0$.
- $\cos(\vec a,\vec b)=\frac{xx'+yy'}{\sqrt{x^2+y^2}\cdot\sqrt{x'^2+y'^2}}$.` + HV('Hai vectơ vuông góc')],
['Công của lực', T`Lực $\vec F$ làm vật dịch chuyển theo $\vec s$ thì công $A=\vec F\cdot\vec s=F\cdot s\cdot\cos\alpha$.` + HV('Công của lực')]],
vd: [{ d: T`Cho $A(1;1)$, $B(4;2)$, $C(0;4)$. Tính $\overrightarrow{AB}\cdot\overrightarrow{AC}$ và góc $A$.`, g: [T`$\overrightarrow{AB}=(3;1)$, $\overrightarrow{AC}=(-1;3)$.`, T`$\overrightarrow{AB}\cdot\overrightarrow{AC}=3\cdot(-1)+1\cdot3=0$.`, T`Hai vectơ vuông góc.`], k: T`$0$; $\widehat A=90^\circ$` }],
dang: [
{ t: 'Tính theo định nghĩa', id: 'k11a', nb: 'Biết hai độ dài và góc.', c: ['Nhân hai độ dài với côsin của góc.'], d: T`$|\vec a|=2$, $|\vec b|=5$, góc $120^\circ$. Tính $\vec a\cdot\vec b$.`, g: [T`$2\cdot5\cdot\left(-\frac12\right)$.`], k: T`$-5$` },
{ t: 'Góc, vuông góc', id: 'k11c', nb: 'Cho tọa độ, hỏi góc hoặc tìm tham số.', c: ['Tính tích vô hướng và hai độ dài.', T`Vuông góc thì cho tích bằng $0$.`], d: T`Tìm $m$ để $(2;m)$ vuông góc với $(3;-1)$.`, g: [T`$6-m=0$.`], k: T`$m=6$` },
{ t: 'Biết ba cạnh tam giác', id: 'k11e', nb: T`Hỏi $\overrightarrow{AB}\cdot\overrightarrow{AC}$.`, c: [T`$\overrightarrow{AB}\cdot\overrightarrow{AC}=\frac{AB^2+AC^2-BC^2}2$.`], d: T`$AB=3$, $AC=5$, $BC=4$. Tính $\overrightarrow{AB}\cdot\overrightarrow{AC}$.`, g: [T`$\frac{9+25-16}2$.`], k: T`$9$` }],
loi: [T`Lấy góc $B$ của tam giác làm góc giữa $\overrightarrow{AB}$ và $\overrightarrow{BC}$. Góc đó là $180^\circ-\widehat B$.`],
ct: [['Định nghĩa', T`\vec a\cdot\vec b=|\vec a||\vec b|\cos(\vec a,\vec b)`], ['Tọa độ', T`\vec a\cdot\vec b=xx'+yy'`]] };
