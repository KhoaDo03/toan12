// Chương 5 và 6
const hinhMP = `<svg class="dt" viewBox="0 0 320 190" role="img" aria-label="Mặt phẳng (P) với vectơ pháp tuyến n vuông góc"><path class="to" d="M20 140L110 80H300L220 140Z"/><path class="canh" d="M20 140L110 80H300L220 140Z"/><path class="do" d="M160 112V24m-6 11l6 -11l6 11"/><circle class="cham" cx="160" cy="112" r="4"/><text class="nh" x="170" y="34">n</text><text x="150" y="128">M</text><text x="48" y="136">(P)</text></svg>`;
BAI[14] = { t: 'Phương trình mặt phẳng', mt: ['Tìm vectơ pháp tuyến', 'Viết phương trình mặt phẳng', 'Tính khoảng cách, xét vị trí tương đối'],
lt: [
['Vectơ pháp tuyến', T`Vectơ $\vec n\neq\vec0$ có giá vuông góc với $(P)$ là một vectơ pháp tuyến của $(P)$. Nhân $\vec n$ với một số khác $0$ vẫn được pháp tuyến.` + hinhMP],
['Tích có hướng', T`Nếu $\vec u,\vec v$ không cùng phương và có giá song song hoặc nằm trong $(P)$ thì $\vec n=[\vec u,\vec v]$. $$[\vec u,\vec v]=(u_2v_3-u_3v_2;\;u_3v_1-u_1v_3;\;u_1v_2-u_2v_1)$$ Kiểm tra: $\vec n\cdot\vec u=0$ và $\vec n\cdot\vec v=0$.`],
['Phương trình tổng quát', T`Mặt phẳng qua $M(x_0;y_0;z_0)$, pháp tuyến $\vec n=(A;B;C)$: $$A(x-x_0)+B(y-y_0)+C(z-z_0)=0$$ Thu gọn thành $Ax+By+Cz+D=0$. Nhìn ngược lại, hệ số của $x,y,z$ chính là pháp tuyến.

Mặt phẳng cắt ba trục tại $(a;0;0)$, $(0;b;0)$, $(0;0;c)$ với $abc\neq0$: $\frac xa+\frac yb+\frac zc=1$.`],
['Khoảng cách và vị trí tương đối', T`$$d(M,(P))=\frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}$$
- $(P)\parallel(Q)$: hai pháp tuyến cùng phương và hai mặt phẳng không trùng nhau.
- $(P)\perp(Q)\Leftrightarrow\vec n_P\cdot\vec n_Q=0$.`]],
vd: [{ d: T`Viết phương trình mặt phẳng qua $A(1;0;2)$, $B(2;1;1)$, $C(0;2;1)$.`, g: [T`$\overrightarrow{AB}=(1;1;-1)$, $\overrightarrow{AC}=(-1;2;-1)$.`, T`$\vec n=[\overrightarrow{AB},\overrightarrow{AC}]=(1;2;3)$.`, T`$1(x-1)+2(y-0)+3(z-2)=0$.`], k: T`$x+2y+3z-7=0$. Thử $B$: $2+2+3-7=0$ ✓` }],
dang: [
{ t: 'Biết điểm và pháp tuyến', id: 'd14b', nb: T`Cho sẵn $\vec n$, hoặc "vuông góc với $AB$", "song song với $(Q)$".`, c: [T`Vuông góc với $AB$: $\vec n=\overrightarrow{AB}$. Song song với $(Q)$: dùng chung pháp tuyến.`, 'Thay điểm vào công thức.'], d: T`Mặt phẳng qua $M(1;2;-1)$, song song $(Q):2x-y+3z-5=0$.`, g: [T`$2(x-1)-(y-2)+3(z+1)=0$.`], k: T`$2x-y+3z+3=0$` },
{ t: 'Đi qua ba điểm', id: 'd14d', nb: 'Cho ba điểm không thẳng hàng.', c: ['Tính hai vectơ chung gốc.', 'Lấy tích có hướng làm pháp tuyến.', 'Thử lại bằng hai điểm còn lại.'], d: T`Viết phương trình mặt phẳng qua $A(2;0;0)$, $B(0;3;0)$, $C(0;0;6)$.`, g: [T`Ba điểm nằm trên ba trục: $\frac x2+\frac y3+\frac z6=1$.`], k: T`$3x+2y+z-6=0$` },
{ t: 'Khoảng cách từ điểm đến mặt phẳng', id: 'd14c', nb: 'Hỏi khoảng cách, chiều cao.', c: ['Đưa phương trình về dạng vế phải bằng 0.', 'Thay tọa độ vào tử, lấy trị tuyệt đối; mẫu là độ dài pháp tuyến.'], d: T`Tính khoảng cách từ $M(1;1;1)$ đến $(P):2x+2y-z+3=0$.`, g: [T`$\frac{|2+2-1+3|}{\sqrt{4+4+1}}=\frac63$.`], k: T`$2$` }],
loi: [T`Đổi nhầm dấu: qua $M(1;-2;3)$ thì có $(y+2)$, không phải $(y-2)$.`, T`Đưa cả $D$ vào mẫu của công thức khoảng cách.`],
ct: [['Phương trình mặt phẳng', T`A(x-x_0)+B(y-y_0)+C(z-z_0)=0`], ['Đoạn chắn', T`\frac xa+\frac yb+\frac zc=1`], ['Khoảng cách', T`d=\frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}`], ['Tích có hướng', T`[\vec u,\vec v]=(u_2v_3-u_3v_2;u_3v_1-u_1v_3;u_1v_2-u_2v_1)`]] };

BAI[15] = { t: 'Phương trình đường thẳng trong không gian', mt: ['Viết phương trình tham số, chính tắc', 'Tìm giao điểm, xét vị trí tương đối'],
lt: [
['Vectơ chỉ phương', T`Vectơ $\vec u\neq\vec0$ có giá song song hoặc trùng với $d$ là một vectơ chỉ phương của $d$. Muốn có phương trình đường thẳng cần **một điểm** và **một hướng**.`],
['Hai dạng phương trình', T`Qua $M(x_0;y_0;z_0)$, chỉ phương $\vec u=(a;b;c)$:
- **Tham số:** $\begin{cases}x=x_0+at\\y=y_0+bt\\z=z_0+ct\end{cases}$. Mỗi giá trị $t$ cho một điểm, giống vị trí của vật sau $t$ giây.
- **Chính tắc** (khi $abc\neq0$): $\frac{x-x_0}{a}=\frac{y-y_0}{b}=\frac{z-z_0}{c}$.`],
['Vị trí tương đối của hai đường thẳng', T`Cho $d_1$ qua $M_1$, chỉ phương $\vec u_1$; $d_2$ qua $M_2$, chỉ phương $\vec u_2$.
- $\vec u_1,\vec u_2$ cùng phương: **song song** (hoặc trùng nếu $M_1\in d_2$).
- Không cùng phương, hệ có nghiệm: **cắt nhau**.
- Không cùng phương, hệ vô nghiệm: **chéo nhau**.
- $\vec u_1\cdot\vec u_2=0$: vuông góc (có thể cắt hoặc chéo).`]],
vd: [{ d: T`Tìm giao điểm của $d:\begin{cases}x=1+t\\y=2-t\\z=3t\end{cases}$ và $(P):x+2y+z-9=0$.`, g: [T`Thay vào $(P)$: $(1+t)+2(2-t)+3t-9=0$.`, T`$2t-4=0\Leftrightarrow t=2$.`, T`Thay $t=2$ vào $d$.`], k: T`$(3;0;6)$. Thử: $3+0+6-9=0$ ✓` }],
dang: [
{ t: 'Viết phương trình đường thẳng', id: 'd15b', nb: 'Qua hai điểm, song song đường khác, vuông góc mặt phẳng.', c: [T`Qua $A,B$: $\vec u=\overrightarrow{AB}$.`, T`Vuông góc $(P)$: $\vec u=\vec n_P$. Song song $d'$: dùng chung chỉ phương.`, T`Vuông góc với cả $d_1,d_2$: $\vec u=[\vec u_1,\vec u_2]$.`], d: T`Viết phương trình $d$ qua $M(1;0;2)$, vuông góc $(P):x-3y+2z=0$.`, g: [T`$\vec u=(1;-3;2)$.`], k: T`$\begin{cases}x=1+t\\y=-3t\\z=2+2t\end{cases}$` },
{ t: 'Giao điểm với mặt phẳng', id: 'd15e', nb: 'Hỏi điểm chung, hình chiếu, điểm chạm.', c: [T`Thay $x,y,z$ theo $t$ vào mặt phẳng.`, T`Giải $t$ rồi thay ngược lại.`], d: T`Tìm hình chiếu của $A(3;2;5)$ lên $(P):x+y+2z-3=0$.`, g: [T`Đường qua $A$, chỉ phương $\vec n=(1;1;2)$: $(3+t;2+t;5+2t)$.`, T`$6t+12=0\Leftrightarrow t=-2$.`], k: T`$H(1;0;1)$` },
{ t: 'Vật chuyển động thẳng đều', id: 'd15f', nb: 'Máy bay, drone, tàu ngầm.', c: [T`Vị trí sau $t$: điểm đầu cộng $t$ lần vectơ vận tốc.`, T`Tốc độ là độ dài vectơ vận tốc.`], d: T`Drone từ $(0;0;10)$, vận tốc $(3;4;0)$ m/s. Sau $6$ giây ở đâu, bay được bao xa?`, g: [T`Vị trí $(18;24;10)$. Tốc độ $\sqrt{9+16}=5$ m/s.`], k: T`Tại $(18;24;10)$, đã bay $30$ m` }],
loi: ['Lấy tọa độ điểm làm chỉ phương và ngược lại.', T`Xét hai đường thẳng mà dùng chung một chữ $t$. Phải đặt $t$ và $s$ khác nhau.`, 'Tìm được t, s từ hai dòng đầu nhưng quên thử dòng thứ ba.'],
ct: [['Tham số', T`x=x_0+at,\ y=y_0+bt,\ z=z_0+ct`], ['Chính tắc', T`\frac{x-x_0}{a}=\frac{y-y_0}{b}=\frac{z-z_0}{c}`]] };

BAI[16] = { t: 'Công thức tính góc trong không gian', mt: ['Tính góc giữa hai đường thẳng, giữa đường và mặt, giữa hai mặt phẳng'],
lt: [
['Ba công thức', T`- Hai đường thẳng: $\cos(d_1,d_2)=\frac{|\vec u_1\cdot\vec u_2|}{|\vec u_1||\vec u_2|}$
- Đường thẳng và mặt phẳng: $\sin(d,(P))=\frac{|\vec u\cdot\vec n|}{|\vec u||\vec n|}$
- Hai mặt phẳng: $\cos((P),(Q))=\frac{|\vec n_1\cdot\vec n_2|}{|\vec n_1||\vec n_2|}$`],
['Cách nhớ', T`Vế phải lúc nào cũng giống nhau. Chỉ khác ở vế trái: **cùng loại thì cos, khác loại thì sin**.

Các góc này đều từ $0^\circ$ đến $90^\circ$ nên phải có dấu giá trị tuyệt đối. Khác với góc giữa hai vectơ, có thể tù.`]],
vd: [{ d: T`Tính góc giữa $d$ có $\vec u=(1;0;1)$ và $(P):y+z-3=0$.`, g: [T`$\vec n=(0;1;1)$, $\vec u\cdot\vec n=1$.`, T`$\sin\varphi=\frac{1}{\sqrt2\cdot\sqrt2}=\frac12$.`], k: T`$\varphi=30^\circ$` }],
dang: [
{ t: 'Góc giữa hai đường thẳng', id: 'd16a', nb: 'Cho hai chỉ phương hoặc hai phương trình.', c: ['Lấy hai chỉ phương.', 'Thay công thức cos, nhớ trị tuyệt đối.'], d: T`$\vec u_1=(1;2;2)$, $\vec u_2=(2;-2;1)$. Tính $\cos$ góc giữa hai đường thẳng.`, g: [T`$\frac{|2-4+2|}{3\cdot3}=0$.`], k: T`$0$, hai đường vuông góc` },
{ t: 'Góc giữa đường thẳng và mặt phẳng', id: 'd16c', nb: 'Một đường, một mặt.', c: ['Dùng sin, không dùng cos.'], d: T`$\vec u=(0;0;1)$, $\vec n=(1;0;1)$. Tính góc.`, g: [T`$\sin\varphi=\frac{1}{\sqrt2}$.`], k: T`$45^\circ$` },
{ t: 'Góc giữa hai mặt phẳng', id: 'd16b', nb: 'Hai mặt phẳng, góc nghiêng mái nhà.', c: ['Lấy hai pháp tuyến.', 'Thay công thức cos.'], d: T`$(P):x+y=0$ và $(Q):x+z-1=0$. Tính góc.`, g: [T`$\cos\varphi=\frac{1}{\sqrt2\cdot\sqrt2}=\frac12$.`], k: T`$60^\circ$` }],
loi: ['Dùng cos cho góc giữa đường và mặt.', 'Bấm máy đang để đơn vị radian.', 'Ra góc tù mà không nhận ra là quên trị tuyệt đối.'],
ct: [['Hai đường thẳng', T`\cos=\frac{|\vec u_1\cdot\vec u_2|}{|\vec u_1||\vec u_2|}`], ['Đường và mặt', T`\sin=\frac{|\vec u\cdot\vec n|}{|\vec u||\vec n|}`], ['Hai mặt phẳng', T`\cos=\frac{|\vec n_1\cdot\vec n_2|}{|\vec n_1||\vec n_2|}`]] };

BAI[17] = { t: 'Phương trình mặt cầu', mt: ['Đọc tâm, bán kính', 'Viết phương trình mặt cầu', 'Xét vị trí với điểm, mặt phẳng'],
lt: [
['Dạng tâm – bán kính', T`Mặt cầu tâm $I(a;b;c)$, bán kính $R$: $$(x-a)^2+(y-b)^2+(z-c)^2=R^2$$ Số trong ngoặc **đổi dấu** mới ra tọa độ tâm. Vế phải là $R^2$, phải lấy căn.`],
['Dạng khai triển', T`$x^2+y^2+z^2-2ax-2by-2cz+d=0$ là mặt cầu khi $a^2+b^2+c^2-d>0$. Khi đó tâm $I(a;b;c)$ và $R=\sqrt{a^2+b^2+c^2-d}$.

Cách nhanh: lấy hệ số của $x,y,z$ **chia đôi, đổi dấu**.`],
['Mặt cầu và mặt phẳng', T`Đặt $h=d(I,(P))$:
- $h>R$: không có điểm chung.
- $h=R$: **tiếp xúc** tại hình chiếu của $I$ lên $(P)$.
- $h<R$: cắt theo đường tròn bán kính $r=\sqrt{R^2-h^2}$.

Với điểm $M$: so sánh $IM$ với $R$ để biết $M$ nằm ngoài, trên hay trong mặt cầu.` + `<svg class="dt" viewBox="0 0 300 210" role="img" aria-label="Mặt phẳng cắt mặt cầu theo đường tròn bán kính r"><circle class="canh" cx="150" cy="100" r="85"/><ellipse class="to" cx="150" cy="142" rx="74" ry="16"/><ellipse class="canh" cx="150" cy="142" rx="74" ry="16"/><path class="do" d="M150 100V142"/><path class="canh" d="M150 142H224L150 100"/><circle class="cham" cx="150" cy="100" r="4"/><text x="138" y="96">I</text><text x="138" y="126">h</text><text x="196" y="114">R</text><text x="186" y="138">r</text></svg>`]],
vd: [{ d: T`Viết phương trình mặt cầu đường kính $AB$ với $A(1;0;4)$, $B(5;2;0)$.`, g: [T`Tâm là trung điểm: $I(3;1;2)$.`, T`$R^2=IA^2=(-2)^2+(-1)^2+2^2=9$.`], k: T`$(x-3)^2+(y-1)^2+(z-2)^2=9$` }],
dang: [
{ t: 'Đọc tâm và bán kính', id: 'd17c', nb: 'Cho sẵn phương trình.', c: ['Dạng ngoặc: đổi dấu, lấy căn vế phải.', 'Dạng khai triển: chia đôi, đổi dấu, dùng công thức R.'], d: T`$x^2+y^2+z^2-6x+4y+4=0$. Tìm $I$, $R$.`, g: [T`$I(3;-2;0)$, $R=\sqrt{9+4+0-4}$.`], k: T`$I(3;-2;0)$, $R=3$` },
{ t: 'Viết phương trình mặt cầu', id: 'd17b', nb: 'Biết tâm và điểm, đường kính, hoặc tiếp xúc mặt phẳng.', c: [T`Tâm và điểm $A$: $R=IA$.`, T`Đường kính $AB$: tâm là trung điểm.`, T`Tiếp xúc $(P)$: $R=d(I,(P))$.`], d: T`Tâm $I(1;1;0)$, tiếp xúc $(P):2x+y+2z+6=0$.`, g: [T`$R=\frac{|2+1+0+6|}{3}=3$.`], k: T`$(x-1)^2+(y-1)^2+z^2=9$` },
{ t: 'Đường tròn giao tuyến', id: 'd17f', nb: 'Mặt phẳng cắt mặt cầu, hỏi bán kính r.', c: [T`Tính $h=d(I,(P))$.`, T`$r=\sqrt{R^2-h^2}$.`], d: T`Mặt cầu $R=5$, mặt phẳng cách tâm $3$. Tính $r$.`, g: [T`$\sqrt{25-9}$.`], k: T`$4$` }],
loi: [T`$(x+5)^2$ mà lấy hoành độ tâm là $5$. Đúng là $-5$.`, T`Lấy luôn vế phải làm bán kính.`, T`Đường kính $AB$ mà lấy $R=AB$.`],
ct: [['Mặt cầu', T`(x-a)^2+(y-b)^2+(z-c)^2=R^2`], ['Bán kính dạng khai triển', T`R=\sqrt{a^2+b^2+c^2-d}`], ['Đường tròn giao tuyến', T`r=\sqrt{R^2-h^2}`]] };

BAI[18] = { t: 'Xác suất có điều kiện', mt: ['Tính xác suất khi đã biết thêm thông tin', 'Dùng công thức nhân, xét tính độc lập'],
lt: [
['Biết thêm thông tin, xác suất thay đổi', T`$P(A|B)$ là xác suất của $A$ **khi biết $B$ đã xảy ra**: $$P(A|B)=\frac{P(A\cap B)}{P(B)}\qquad(P(B)>0)$$ Có thể hiểu là thu hẹp không gian mẫu: chỉ còn xét những kết quả làm $B$ xảy ra.

Ví dụ gieo một con xúc xắc. Xác suất ra mặt $6$ là $\frac16$. Nếu biết trước là ra số chẵn thì chỉ còn $2;4;6$, xác suất thành $\frac13$.`],
['Công thức nhân', T`$$P(A\cap B)=P(B)\cdot P(A|B)=P(A)\cdot P(B|A)$$ Dùng khi hai việc xảy ra lần lượt, ví dụ rút hai thẻ không trả lại.`],
['Biến cố độc lập', T`$A$ và $B$ độc lập khi việc này không ảnh hưởng việc kia: $P(A\cap B)=P(A)\cdot P(B)$. Khi đó $P(A|B)=P(A)$.

Ngoài ra $P(\overline A|B)=1-P(A|B)$.`]],
vd: [{ d: T`Hộp có $6$ bi đỏ, $4$ bi xanh. Lấy lần lượt hai viên không trả lại. Tính xác suất cả hai viên đỏ.`, g: [T`Gọi $A$: viên đầu đỏ, $B$: viên sau đỏ. $P(A)=\frac{6}{10}$.`, T`Biết viên đầu đỏ, hộp còn $5$ đỏ trong $9$ viên: $P(B|A)=\frac59$.`, T`$P(A\cap B)=\frac{6}{10}\cdot\frac59$.`], k: T`$\frac13$` }],
dang: [
{ t: 'Dùng công thức trực tiếp', id: 'e18a', nb: T`Cho sẵn các xác suất.`, c: ['Xác định biến cố nào đã xảy ra, đó là mẫu số.'], d: T`$P(B)=0{,}4$, $P(A\cap B)=0{,}1$. Tính $P(A|B)$.`, g: [T`$\frac{0{,}1}{0{,}4}$.`], k: T`$0{,}25$` },
{ t: 'Tính từ bảng số liệu', id: 'e18c', nb: 'Bảng hai chiều, có cụm "biết rằng".', c: ['Chỉ giữ dòng hoặc cột ứng với điều đã biết.', 'Lấy số thuận lợi chia tổng dòng hoặc cột đó.'], d: T`Lớp có $18$ nam ($12$ em đeo kính) và $22$ nữ. Biết chọn được nam, xác suất em đó đeo kính?`, g: [T`Chỉ xét $18$ nam: $\frac{12}{18}$.`], k: T`$\frac23$` },
{ t: 'Hai lần lấy không trả lại', id: 'e18e', nb: 'Rút, bốc lần lượt.', c: ['Sau mỗi lần, sửa lại số lượng còn trong hộp.', 'Nhân các xác suất theo thứ tự.'], d: T`$3$ vé trúng trong $10$ vé. Người thứ nhất đã trúng. Xác suất người thứ hai trúng?`, g: [T`Còn $2$ vé trúng trong $9$ vé.`], k: T`$\frac29$` }],
loi: [T`Nhầm $P(A|B)$ với $P(B|A)$. Hai số này thường khác nhau.`, T`Dùng $P(A)P(B)$ khi chưa biết $A$, $B$ độc lập.`],
ct: [['Xác suất có điều kiện', T`P(A|B)=\frac{P(A\cap B)}{P(B)}`], ['Công thức nhân', T`P(A\cap B)=P(B)\cdot P(A|B)`], ['Độc lập', T`P(A\cap B)=P(A)\cdot P(B)`]] };

BAI[19] = { t: 'Công thức xác suất toàn phần và công thức Bayes', mt: ['Tính xác suất khi có nhiều trường hợp', 'Suy ngược nguyên nhân khi biết kết quả'],
lt: [
['Xác suất toàn phần: cộng các trường hợp', T`$$P(A)=P(B)\cdot P(A|B)+P(\overline B)\cdot P(A|\overline B)$$ Chia thành hai trường hợp $B$ xảy ra hoặc không, tính từng trường hợp rồi cộng.`],
['Công thức Bayes: suy ngược', T`$$P(B|A)=\frac{P(B)\cdot P(A|B)}{P(A)}$$ Biết kết quả $A$ đã xảy ra, hỏi khả năng nguyên nhân là $B$. Mẫu số chính là xác suất toàn phần.`],
['Sơ đồ cây', T`Vẽ nhánh theo thứ tự: nguyên nhân trước, kết quả sau.
- Đi dọc một nhánh thì **nhân**.
- Gộp nhiều nhánh cùng kết quả thì **cộng**.
- Bayes = nhánh cần tìm chia cho tổng các nhánh cùng kết quả.` + `<svg class="dt" viewBox="0 0 340 200" role="img" aria-label="Sơ đồ cây hai tầng"><path class="canh" d="M24 100L130 50M24 100L130 150M160 48L270 24M160 52L270 76M160 148L270 124M160 152L270 176"/><text x="146" y="54">B</text><text x="146" y="155">B̅</text><text x="284" y="28">A</text><text x="284" y="80">A̅</text><text x="284" y="128">A</text><text x="284" y="180">A̅</text><text x="66" y="64">P(B)</text><text x="66" y="148">P(B̅)</text><text x="206" y="26">P(A|B)</text><text x="206" y="126">P(A|B̅)</text></svg>`]],
vd: [{ d: T`Một bệnh có tỉ lệ mắc $1\%$. Xét nghiệm dương tính với $95\%$ người bệnh và $5\%$ người không bệnh. Một người dương tính, xác suất mắc bệnh là bao nhiêu?`, g: [T`$B$: mắc bệnh, $A$: dương tính. $P(B)=0{,}01$; $P(A|B)=0{,}95$; $P(A|\overline B)=0{,}05$.`, T`$P(A)=0{,}01\cdot0{,}95+0{,}99\cdot0{,}05=0{,}059$.`, T`$P(B|A)=\frac{0{,}0095}{0{,}059}$.`], k: T`Khoảng $0{,}16$. Bệnh hiếm nên phần lớn người dương tính lại không mắc bệnh.` }],
dang: [
{ t: 'Xác suất toàn phần', id: 'e19c', nb: 'Hai nguồn, hai nhà máy, hai nhóm; hỏi xác suất chung.', c: [T`Gọi $B$ là "thuộc nguồn thứ nhất".`, 'Nhân theo từng nhánh rồi cộng.'], d: T`Máy I làm $60\%$ sản phẩm, lỗi $2\%$; máy II làm $40\%$, lỗi $5\%$. Tỉ lệ lỗi chung?`, g: [T`$0{,}6\cdot2\%+0{,}4\cdot5\%$.`], k: T`$3{,}2\%$` },
{ t: 'Công thức Bayes', id: 'e19e', nb: 'Đã biết kết quả, hỏi ngược về nguồn gốc.', c: ['Tính xác suất toàn phần của kết quả.', 'Lấy nhánh cần hỏi chia cho tổng đó.'], d: T`Tiếp ví dụ trên: lấy một sản phẩm thấy lỗi. Xác suất nó do máy I làm?`, g: [T`$\frac{0{,}6\cdot0{,}02}{0{,}032}=\frac{0{,}012}{0{,}032}$.`], k: T`$0{,}375$` },
{ t: 'Chuyển qua hai bước', id: 'e19f', nb: 'Lấy từ hộp I bỏ sang hộp II rồi lấy tiếp.', c: ['Chia trường hợp theo kết quả bước đầu.', 'Sửa lại số lượng ở hộp II cho từng trường hợp.'], d: T`Hộp I: $1$ đỏ, $1$ xanh. Hộp II: $1$ đỏ, $2$ xanh. Chuyển một bi từ I sang II rồi lấy một bi từ II. Xác suất đỏ?`, g: [T`$\frac12\cdot\frac24+\frac12\cdot\frac14$.`], k: T`$\frac38$` }],
loi: ['Lấy trung bình cộng hai tỉ lệ mà quên nhân tỉ trọng.', T`Trả lời $P(A|B)$ khi đề hỏi $P(B|A)$. Đọc kỹ: điều gì đã biết, điều gì cần tìm.`],
ct: [['Xác suất toàn phần', T`P(A)=P(B)P(A|B)+P(\overline B)P(A|\overline B)`], ['Bayes', T`P(B|A)=\frac{P(B)P(A|B)}{P(A)}`]] };
