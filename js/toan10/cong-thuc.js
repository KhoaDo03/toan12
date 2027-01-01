// Bảng công thức Toán 10. Cùng khuôn với js/toan9/cong-thuc.js. Chỉ số 0 là kiến thức nền
const CONGTHUC = [
['Kiến thức nền lớp 9', [
  ['Phương trình và căn', 0, [
    ['Công thức nghiệm phương trình bậc hai', T`\Delta=b^2-4ac,\quad x_{1,2}=\frac{-b\pm\sqrt\Delta}{2a}`, T`Giải $x^2-5x+6=0$.`, [T`$\Delta=25-24=1$.`, T`$x=\frac{5\pm1}2$.`], T`$x=3$, $x=2$`],
    ['Định lí Viète', T`x_1+x_2=-\frac ba,\quad x_1x_2=\frac ca`, T`Tính tổng và tích hai nghiệm của $2x^2-6x+1=0$.`, [T`Tổng $\frac62=3$, tích $\frac12$.`], T`$3$ và $\frac12$`],
    ['Căn của một bình phương', T`\sqrt{A^2}=|A|`, T`Tính $\sqrt{(-7)^2}$.`, [T`$|-7|=7$.`], T`$7$`]]],
  ['Tam giác vuông', 0, [
    ['Tỉ số lượng giác của góc nhọn', T`\sin\alpha=\frac{\text{đối}}{\text{huyền}},\quad\cos\alpha=\frac{\text{kề}}{\text{huyền}},\quad\tan\alpha=\frac{\text{đối}}{\text{kề}}`, T`Tam giác vuông có cạnh đối $3$, cạnh huyền $5$. Tính $\sin\alpha$.`, [T`$\sin\alpha=\frac35$.`], T`$0{,}6$`]]]]],
['Mệnh đề và tập hợp', [
  ['Mệnh đề', 1, [
    ['Mệnh đề phủ định', T`\overline P\text{ đúng khi }P\text{ sai, sai khi }P\text{ đúng}`, T`Phủ định “$7$ là số chẵn”.`, [T`Thêm “không phải”.`], T`“$7$ không phải là số chẵn”, mệnh đề đúng`],
    ['Phủ định của với mọi, tồn tại', T`\overline{\forall x,\ P(x)}:\ \exists x,\ \overline{P(x)}\quad\overline{\exists x,\ P(x)}:\ \forall x,\ \overline{P(x)}`, T`Phủ định “$\forall x\in\mathbb R,\ x^2>0$”.`, [T`Đổi $\forall$ thành $\exists$.`, T`Đổi $>$ thành $\le$.`], T`“$\exists x\in\mathbb R,\ x^2\le0$”`],
    ['Điều kiện cần, điều kiện đủ', T`P\Rightarrow Q:\quad P\text{ là điều kiện đủ để có }Q\quad Q\text{ là điều kiện cần để có }P`, T`“Nếu $n$ chia hết cho $6$ thì $n$ chia hết cho $3$”. Điều kiện đủ là gì?`, [T`$P$: “$n$ chia hết cho $6$” là vế “nếu”.`], T`“$n$ chia hết cho $6$”`]]],
  ['Tập hợp', 2, [
    ['Số tập con', T`A\text{ có }n\text{ phần tử thì có }2^n\text{ tập con}`, T`$A=\{1;2;3\}$ có bao nhiêu tập con?`, [T`$2^3=8$.`], T`$8$`],
    ['Giao của hai tập hợp', T`A\cap B=\{x\mid x\in A\text{ và }x\in B\}`, T`$A=\{1;2;3\}$, $B=\{2;3;5\}$. Tìm $A\cap B$.`, [T`Phần tử chung là $2$ và $3$.`], T`$\{2;3\}$`],
    ['Hợp của hai tập hợp', T`A\cup B=\{x\mid x\in A\text{ hoặc }x\in B\}`, T`$A=\{1;2;3\}$, $B=\{2;3;5\}$. Tìm $A\cup B$.`, [T`Gom lại, phần tử chung viết một lần.`], T`$\{1;2;3;5\}$`],
    ['Hiệu của hai tập hợp', T`A\setminus B=\{x\mid x\in A\text{ và }x\notin B\}`, T`$A=\{1;2;3\}$, $B=\{2;3;5\}$. Tìm $A\setminus B$.`, [T`Bỏ $2$ và $3$ khỏi $A$.`], T`$\{1\}$`],
    ['Phần bù', T`C_EA=E\setminus A\quad(A\subset E)`, T`Tìm $C_{\mathbb R}[2;+\infty)$.`, [T`Các số thực không thuộc $[2;+\infty)$ là $x<2$.`], T`$(-\infty;2)$`],
    ['Khoảng, đoạn, nửa khoảng', T`[a;b]:\ a\le x\le b\quad(a;b):\ a<x<b\quad[a;b):\ a\le x<b`, T`Viết $\{x\mid-1<x\le4\}$ dưới dạng nửa khoảng.`, [T`Không lấy $-1$, lấy $4$.`], T`$(-1;4]$`],
    ['Số phần tử của hợp', T`n(A\cup B)=n(A)+n(B)-n(A\cap B)`, T`$20$ bạn thích Toán, $15$ bạn thích Văn, $6$ bạn thích cả hai. Bao nhiêu bạn thích ít nhất một môn?`, [T`$20+15-6=29$.`], T`$29$`]]]]],
['Bất phương trình và hệ bất phương trình bậc nhất hai ẩn', [
  ['Một bất phương trình', 3, [
    ['Miền nghiệm của bất phương trình', T`ax+by\le c:\text{ một nửa mặt phẳng bờ }ax+by=c`, T`Miền nghiệm của $x+2y\le4$ có chứa gốc $O$ không?`, [T`Thay $x=y=0$: $0\le4$ đúng.`], 'Có, kể cả bờ']]],
  ['Hệ bất phương trình', 4, [
    ['Miền nghiệm của hệ', T`\text{giao của các miền nghiệm}`, T`$(2;1)$ có thuộc miền nghiệm của hệ $x+y\le4$ và $2x-y\ge1$ không?`, [T`$2+1=3\le4$ đúng.`, T`$2\cdot2-1=3\ge1$ đúng.`], 'Có'],
    ['Giá trị lớn nhất, nhỏ nhất trên miền đa giác', T`F=ax+by\text{ đạt giá trị lớn nhất, nhỏ nhất tại một đỉnh}`, T`Miền tam giác có đỉnh $(0;0)$, $(4;0)$, $(0;3)$. Tìm giá trị lớn nhất của $F=2x+3y$.`, [T`$F(0;0)=0$, $F(4;0)=8$, $F(0;3)=9$.`], T`$9$`]]]]],
['Hệ thức lượng trong tam giác', [
  ['Góc từ 0° đến 180°', 5, [
    ['Giá trị lượng giác của một góc', T`M(x_0;y_0):\quad\sin\alpha=y_0,\quad\cos\alpha=x_0,\quad\tan\alpha=\frac{\sin\alpha}{\cos\alpha}`, T`Góc tù có $\cos\alpha$ dương hay âm?`, [T`$M$ nằm bên trái trục tung nên $x_0<0$.`], T`$\cos\alpha<0$`],
    ['Hai góc bù nhau', T`\sin(180^\circ-\alpha)=\sin\alpha\quad\cos(180^\circ-\alpha)=-\cos\alpha\quad\tan(180^\circ-\alpha)=-\tan\alpha`, T`Tính $\cos120^\circ$.`, [T`$120^\circ=180^\circ-60^\circ$.`, T`$\cos120^\circ=-\cos60^\circ$.`], T`$-\frac12$`],
    ['Hệ thức cơ bản', T`\sin^2\alpha+\cos^2\alpha=1\quad1+\tan^2\alpha=\frac1{\cos^2\alpha}`, T`$\alpha$ tù, $\sin\alpha=\frac35$. Tính $\cos\alpha$.`, [T`$\cos^2\alpha=1-\frac9{25}=\frac{16}{25}$.`, T`$\alpha$ tù nên lấy dấu trừ.`], T`$-\frac45$`]]],
  ['Tam giác bất kì', 6, [
    ['Định lí côsin', T`a^2=b^2+c^2-2bc\cos A`, T`$b=5$, $c=8$, $\widehat A=60^\circ$. Tính $a$.`, [T`$a^2=25+64-2\cdot5\cdot8\cdot\frac12=49$.`], T`$a=7$`],
    ['Tính góc theo ba cạnh', T`\cos A=\frac{b^2+c^2-a^2}{2bc}`, T`$a=7$, $b=5$, $c=8$. Tính $\widehat A$.`, [T`$\cos A=\frac{25+64-49}{80}=\frac12$.`], T`$60^\circ$`],
    ['Định lí sin', T`\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}=2R`, T`$a=6$, $\widehat A=30^\circ$. Tính $R$.`, [T`$2R=\frac6{\sin30^\circ}=12$.`], T`$R=6$`],
    ['Diện tích tam giác', T`S=\frac12bc\sin A=\frac{abc}{4R}=pr`, T`$b=6$, $c=10$, $\widehat A=30^\circ$. Tính $S$.`, [T`$S=\frac12\cdot6\cdot10\cdot\frac12$.`], T`$15$`],
    ['Công thức Heron', T`S=\sqrt{p(p-a)(p-b)(p-c)},\quad p=\frac{a+b+c}2`, T`Tam giác có ba cạnh $13$, $14$, $15$. Tính $S$.`, [T`$p=21$.`, T`$S=\sqrt{21\cdot8\cdot7\cdot6}=\sqrt{7056}$.`], T`$84$`]]]]],
['Vectơ', [
  ['Vectơ và phép cộng, trừ', 8, [
    ['Hai vectơ bằng nhau', T`\overrightarrow{AB}=\overrightarrow{DC}\quad\iff ABCD\text{ là hình bình hành (}A,B,C,D\text{ không thẳng hàng)}`, T`Hình vuông $ABCD$: vectơ nào bằng $\overrightarrow{AD}$?`, [T`$BC$ song song, bằng $AD$ và cùng hướng.`], T`$\overrightarrow{BC}$`],
    ['Quy tắc ba điểm', T`\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}`, T`Tính $\overrightarrow{MN}+\overrightarrow{NP}$.`, [T`Điểm cuối $N$ trùng điểm đầu $N$.`], T`$\overrightarrow{MP}$`],
    ['Quy tắc hình bình hành', T`ABCD\text{ là hình bình hành}\quad\Rightarrow\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}`, T`Hình vuông cạnh $3$. Tính $|\overrightarrow{AB}+\overrightarrow{AD}|$.`, [T`Bằng độ dài đường chéo $AC=3\sqrt2$.`], T`$3\sqrt2$`],
    ['Quy tắc hiệu', T`\overrightarrow{AB}-\overrightarrow{AC}=\overrightarrow{CB}`, T`Tính $\overrightarrow{OM}-\overrightarrow{ON}$.`, ['Đi từ điểm cuối của vectơ trừ.'], T`$\overrightarrow{NM}$`]]],
  ['Tích vectơ với một số', 9, [
    ['Tích của vectơ với một số', T`|k\vec a|=|k|\cdot|\vec a|\quad k>0:\text{ cùng hướng}\quad k<0:\text{ ngược hướng}`, T`$|\vec a|=4$. Tính $|-3\vec a|$.`, [T`$|-3|\cdot4=12$.`], T`$12$`],
    ['Trung điểm của đoạn thẳng', T`\overrightarrow{MA}+\overrightarrow{MB}=\vec0\quad\overrightarrow{OA}+\overrightarrow{OB}=2\overrightarrow{OM}`, T`$M$ là trung điểm của $BC$. Tính $\overrightarrow{AB}+\overrightarrow{AC}$.`, [T`Chọn $O$ là $A$.`], T`$2\overrightarrow{AM}$`],
    ['Trọng tâm của tam giác', T`\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec0\quad\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}=3\overrightarrow{OG}`, T`$AM$ là trung tuyến, $G$ là trọng tâm. Viết $\overrightarrow{AG}$ theo $\overrightarrow{AM}$.`, [T`$AG=\frac23AM$, cùng hướng.`], T`$\overrightarrow{AG}=\frac23\overrightarrow{AM}$`]]],
  ['Tọa độ', 10, [
    ['Tọa độ của vectơ', T`\overrightarrow{AB}=(x_B-x_A;y_B-y_A)`, T`$A(1;1)$, $B(4;3)$. Tìm $\overrightarrow{AB}$.`, [T`$(4-1;3-1)$.`], T`$(3;2)$`],
    ['Khoảng cách hai điểm', T`AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}`, T`$A(1;2)$, $B(4;6)$. Tính $AB$.`, [T`$\sqrt{3^2+4^2}=5$.`], T`$5$`],
    ['Tọa độ trung điểm, trọng tâm', T`I\left(\frac{x_A+x_B}2;\frac{y_A+y_B}2\right)\quad G\left(\frac{x_A+x_B+x_C}3;\frac{y_A+y_B+y_C}3\right)`, T`$A(1;5)$, $B(3;-1)$. Tìm trung điểm của $AB$.`, [T`$\left(\frac{1+3}2;\frac{5-1}2\right)$.`], T`$(2;2)$`],
    ['Hai vectơ cùng phương', T`\vec a=(x;y),\ \vec b=(x';y')\text{ cùng phương}\quad\iff xy'-x'y=0`, T`$(2;3)$ và $(4;6)$ có cùng phương không?`, [T`$2\cdot6-4\cdot3=0$.`], 'Có']]],
  ['Tích vô hướng', 11, [
    ['Góc giữa hai vectơ', T`\vec a\cdot\vec b=|\vec a|\cdot|\vec b|\cdot\cos(\vec a,\vec b)`, T`$|\vec a|=3$, $|\vec b|=4$, góc $60^\circ$. Tính $\vec a\cdot\vec b$.`, [T`$3\cdot4\cdot\frac12$.`], T`$6$`],
    ['Tích vô hướng theo tọa độ', T`\vec a\cdot\vec b=xx'+yy'\quad\cos(\vec a,\vec b)=\frac{xx'+yy'}{\sqrt{x^2+y^2}\cdot\sqrt{x'^2+y'^2}}`, T`Tính $(1;2)\cdot(3;-1)$.`, [T`$1\cdot3+2\cdot(-1)$.`], T`$1$`],
    ['Hai vectơ vuông góc', T`\vec a\perp\vec b\quad\iff\vec a\cdot\vec b=0`, T`$(2;3)$ và $(3;-2)$ có vuông góc không?`, [T`$2\cdot3+3\cdot(-2)=0$.`], 'Có'],
    ['Công của lực', T`A=F\cdot s\cdot\cos\alpha`, T`Lực $50$ N hợp với đường đi góc $60^\circ$, vật đi $10$ m. Tính công.`, [T`$50\cdot10\cdot\frac12$.`], T`$250$ J`]]]]],
['Các số đặc trưng của mẫu số liệu không ghép nhóm', [
  ['Số gần đúng', 12, [
    ['Sai số tuyệt đối', T`\Delta_a=|\overline a-a|\quad\Delta_a\le d:\ \overline a=a\pm d`, T`Số đúng $3{,}1416$, số gần đúng $3{,}14$. Tính sai số tuyệt đối.`, [T`$|3{,}1416-3{,}14|$.`], T`$0{,}0016$`],
    ['Sai số tương đối', T`\delta_a=\frac{\Delta_a}{|a|}\le\frac d{|a|}`, T`Đo được $50\pm0{,}5$. Sai số tương đối tối đa là bao nhiêu phần trăm?`, [T`$\frac{0{,}5}{50}=0{,}01$.`], T`$1\%$`]]],
  ['Xu thế trung tâm', 13, [
    ['Số trung bình', T`\overline x=\frac{x_1+x_2+\dots+x_n}n`, T`Tính trung bình của $4;7;7;10$.`, [T`$\frac{28}4$.`], T`$7$`],
    ['Trung vị', T`n\text{ lẻ: số đứng giữa}\quad n\text{ chẵn: trung bình hai số giữa}`, T`Tìm trung vị của $3;5;8;12$.`, [T`Hai số giữa: $5$ và $8$.`], T`$6{,}5$`],
    ['Tứ phân vị', T`Q_2\text{ là trung vị}\quad Q_1,Q_3\text{ là trung vị nửa trái, nửa phải (bỏ }Q_2\text{ nếu }n\text{ lẻ)}`, T`Tìm $Q_1$, $Q_3$ của $2;4;5;7;9;10;13$.`, [T`$Q_2=7$.`, T`Nửa trái $2;4;5$, nửa phải $9;10;13$.`], T`$Q_1=4$, $Q_3=10$`]]],
  ['Độ phân tán', 14, [
    ['Khoảng biến thiên, khoảng tứ phân vị', T`R=x_{max}-x_{min}\quad\Delta_Q=Q_3-Q_1`, T`Dãy $2;4;5;7;9;10;13$ có $Q_1=4$, $Q_3=10$. Tính $R$ và $\Delta_Q$.`, [T`$13-2=11$, $10-4=6$.`], T`$11$ và $6$`],
    ['Phương sai, độ lệch chuẩn', T`s^2=\frac{(x_1-\overline x)^2+\dots+(x_n-\overline x)^2}n\quad s=\sqrt{s^2}`, T`Tính phương sai của $2;4;6$.`, [T`$\overline x=4$.`, T`$\frac{4+0+4}3$.`], T`$\frac83$`],
    ['Giá trị bất thường', T`x<Q_1-1{,}5\Delta_Q\quad\text{hoặc}\ x>Q_3+1{,}5\Delta_Q`, T`$Q_1=4$, $Q_3=10$. Số $20$ có bất thường không?`, [T`$10+1{,}5\cdot6=19$ và $20>19$.`], 'Có']]]]],
['Hàm số, đồ thị và ứng dụng', [
  ['Hàm số', 15, [
    ['Tập xác định', T`\frac1{A}:\ A\ne0\quad\sqrt A:\ A\ge0\quad\frac1{\sqrt A}:\ A>0`, T`Tìm tập xác định của $y=\sqrt{x-3}$.`, [T`$x-3\ge0$.`], T`$[3;+\infty)$`],
    ['Đồng biến, nghịch biến', T`x_1<x_2\Rightarrow f(x_1)<f(x_2):\text{ đồng biến}\quad x_1<x_2\Rightarrow f(x_1)>f(x_2):\text{ nghịch biến}`, T`$y=-2x+1$ đồng biến hay nghịch biến?`, [T`$x$ tăng thì $-2x$ giảm.`], T`Nghịch biến trên $\mathbb R$`]]],
  ['Hàm số bậc hai', 16, [
    ['Đồ thị hàm số bậc hai', T`y=ax^2+bx+c:\quad I\left(-\frac b{2a};-\frac\Delta{4a}\right)\quad\text{trục }x=-\frac b{2a}`, T`Tìm đỉnh của $y=x^2-4x+1$.`, [T`$x=\frac42=2$, $y=4-8+1=-3$.`], T`$I(2;-3)$`]]],
  ['Tam thức bậc hai', 17, [
    ['Dấu của tam thức bậc hai', T`\Delta<0:\text{ cùng dấu với }a\quad\Delta>0:\text{ trong trái, ngoài cùng}`, T`Giải $x^2-3x+2<0$.`, [T`Nghiệm $1$ và $2$, $a=1>0$.`, 'Trong khoảng hai nghiệm trái dấu với a nên âm.'], T`$(1;2)$`],
    ['Tam thức luôn dương, luôn âm', T`f(x)>0\ \forall x:\ a>0,\Delta<0\quad f(x)<0\ \forall x:\ a<0,\Delta<0`, T`$x^2+x+1$ có luôn dương không?`, [T`$\Delta=1-4=-3<0$, $a=1>0$.`], 'Có']]],
  ['Phương trình chứa căn', 18, [
    ['Hai vế là căn', T`\sqrt{f(x)}=\sqrt{g(x)}:\text{ bình phương, giải rồi thử lại}`, T`Giải $\sqrt{x^2-3}=\sqrt{2x}$.`, [T`$x^2-2x-3=0$, $x=3$ hoặc $x=-1$.`, T`$x=-1$: $2x<0$, loại.`], T`$x=3$`],
    ['Một vế là căn', T`\sqrt{f(x)}=g(x):\text{ bình phương, giải, chỉ nhận }x\text{ có }g(x)\ge0`, T`Giải $\sqrt{x+6}=x$.`, [T`$x^2-x-6=0$, $x=3$ hoặc $x=-2$.`, T`$x=-2$ làm vế phải âm, loại.`], T`$x=3$`]]]]],
['Phương pháp tọa độ trong mặt phẳng', [
  ['Đường thẳng', 19, [
    ['Vectơ pháp tuyến, vectơ chỉ phương', T`\vec n=(a;b)\quad\Rightarrow\vec u=(b;-a)`, T`Đường thẳng $2x-3y+1=0$ có vectơ chỉ phương nào?`, [T`$\vec n=(2;-3)$ nên $\vec u=(-3;-2)$, cùng phương với $(3;2)$.`], T`$(3;2)$`],
    ['Phương trình tổng quát', T`a(x-x_0)+b(y-y_0)=0`, T`Viết đường thẳng qua $M(1;2)$, $\vec n=(3;-1)$.`, [T`$3(x-1)-(y-2)=0$.`], T`$3x-y-1=0$`],
    ['Phương trình tham số', T`\begin{cases}x=x_0+u_1t\\y=y_0+u_2t\end{cases}`, T`Viết đường thẳng qua $A(1;2)$, $B(3;5)$.`, [T`$\vec u=\overrightarrow{AB}=(2;3)$.`], T`$x=1+2t$, $y=2+3t$`]]],
  ['Góc và khoảng cách', 20, [
    ['Vị trí tương đối của hai đường thẳng', T`a_1b_2-a_2b_1\ne0:\text{ cắt nhau}\quad\vec{n_1}\cdot\vec{n_2}=0:\text{ vuông góc}`, T`$x+2y=0$ và $2x-y+3=0$ có vuông góc không?`, [T`$1\cdot2+2\cdot(-1)=0$.`], 'Có'],
    ['Góc giữa hai đường thẳng', T`\cos\varphi=\frac{|a_1a_2+b_1b_2|}{\sqrt{a_1^2+b_1^2}\cdot\sqrt{a_2^2+b_2^2}}`, T`Tính góc giữa $x+y=0$ và $x=0$.`, [T`$\vec{n_1}=(1;1)$, $\vec{n_2}=(1;0)$.`, T`$\cos\varphi=\frac1{\sqrt2}$.`], T`$45^\circ$`],
    ['Khoảng cách từ điểm đến đường thẳng', T`d(M,\Delta)=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}`, T`Tính khoảng cách từ $M(1;2)$ đến $3x+4y-1=0$.`, [T`$\frac{|3+8-1|}{\sqrt{9+16}}=\frac{10}5$.`], T`$2$`]]],
  ['Đường tròn', 21, [
    ['Phương trình đường tròn', T`(x-a)^2+(y-b)^2=R^2`, T`Viết đường tròn tâm $I(2;-1)$, $R=3$.`, [T`$a=2$, $b=-1$, $R^2=9$.`], T`$(x-2)^2+(y+1)^2=9$`],
    ['Đường tròn dạng khai triển', T`x^2+y^2-2ax-2by+c=0\quad R=\sqrt{a^2+b^2-c}`, T`Tìm tâm, bán kính của $x^2+y^2-4x+6y-3=0$.`, [T`$a=2$, $b=-3$, $c=-3$.`, T`$R=\sqrt{4+9+3}=4$.`], T`$I(2;-3)$, $R=4$`],
    ['Tiếp tuyến của đường tròn', T`(x_0-a)(x-x_0)+(y_0-b)(y-y_0)=0`, T`Viết tiếp tuyến của $x^2+y^2=5$ tại $M(1;2)$.`, [T`$\overrightarrow{OM}=(1;2)$.`, T`$1(x-1)+2(y-2)=0$.`], T`$x+2y-5=0$`]]],
  ['Ba đường conic', 22, [
    ['Elip', T`\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\ (a>b>0)\quad c=\sqrt{a^2-b^2}\quad MF_1+MF_2=2a`, T`Tìm tiêu điểm của $\frac{x^2}{25}+\frac{y^2}{9}=1$.`, [T`$c=\sqrt{25-9}=4$.`], T`$F_1(-4;0)$, $F_2(4;0)$`],
    ['Hypebol', T`\frac{x^2}{a^2}-\frac{y^2}{b^2}=1\quad c=\sqrt{a^2+b^2}\quad|MF_1-MF_2|=2a`, T`Tìm tiêu điểm của $\frac{x^2}{16}-\frac{y^2}{9}=1$.`, [T`$c=\sqrt{16+9}=5$.`], T`$F_1(-5;0)$, $F_2(5;0)$`],
    ['Parabol', T`y^2=2px\ (p>0)\quad F\left(\frac p2;0\right)\quad\Delta:\ x=-\frac p2`, T`Tìm tiêu điểm của $y^2=8x$.`, [T`$2p=8$, $p=4$.`], T`$F(2;0)$`]]]]],
['Đại số tổ hợp', [
  ['Quy tắc đếm', 23, [
    ['Quy tắc cộng', T`\text{hai phương án tách rời: }m+n`, T`Có $2$ loại chè và $3$ loại kem. Chọn một món thì có mấy cách?`, [T`$2+3$.`], T`$5$`],
    ['Quy tắc nhân', T`\text{hai công đoạn liên tiếp: }m\cdot n`, T`Có $3$ áo và $2$ quần. Có mấy cách chọn một bộ?`, [T`$3\cdot2$.`], T`$6$`]]],
  ['Hoán vị, chỉnh hợp, tổ hợp', 24, [
    ['Hoán vị', T`P_n=n!=n(n-1)\cdots2\cdot1`, T`Xếp $4$ bạn thành một hàng thì có mấy cách?`, [T`$4!=24$.`], T`$24$`],
    ['Chỉnh hợp', T`A_n^k=\frac{n!}{(n-k)!}`, T`Chọn một trưởng, một phó từ $6$ bạn.`, [T`$A_6^2=6\cdot5$.`], T`$30$`],
    ['Tổ hợp', T`C_n^k=\frac{n!}{k!(n-k)!}\quad C_n^k=C_n^{n-k}`, T`Chọn $2$ bạn từ $6$ bạn đi trực nhật.`, [T`$C_6^2=\frac{6\cdot5}2$.`], T`$15$`]]],
  ['Nhị thức Newton', 25, [
    ['Nhị thức Newton', T`(a+b)^4=a^4+4a^3b+6a^2b^2+4ab^3+b^4\quad(a+b)^5=a^5+5a^4b+10a^3b^2+10a^2b^3+5ab^4+b^5`, T`Khai triển $(x+1)^4$.`, [T`$a=x$, $b=1$.`], T`$x^4+4x^3+6x^2+4x+1$`],
    ['Tam giác Pascal', T`C_n^k=C_{n-1}^{k-1}+C_{n-1}^k`, T`Hàng $n=3$ là $1;3;3;1$. Viết hàng $n=4$.`, [T`$1$; $1+3$; $3+3$; $3+1$; $1$.`], T`$1;4;6;4;1$`]]]]],
['Tính xác suất theo định nghĩa cổ điển', [
  ['Xác suất', 26, [
    ['Định nghĩa cổ điển của xác suất', T`P(E)=\frac{n(E)}{n(\Omega)}`, T`Gieo một con xúc xắc. Tính xác suất ra mặt chia hết cho $3$.`, [T`$E=\{3;6\}$, $n(\Omega)=6$.`], T`$\frac13$`],
    ['Gieo hai con xúc xắc', T`n(\Omega)=36`, T`Tính xác suất để tổng bằng $8$.`, [T`$(2;6)$, $(3;5)$, $(4;4)$, $(5;3)$, $(6;2)$.`], T`$\frac5{36}$`],
    ['Biến cố đối', T`P(\overline E)=1-P(E)`, T`Xác suất mưa là $0{,}3$. Tính xác suất không mưa.`, [T`$1-0{,}3$.`], T`$0{,}7$`]]],
  ['Tính bằng tổ hợp', 27, [
    ['Xác suất chọn nhóm', T`P=\frac{C_a^x\cdot C_b^y}{C_{a+b}^{x+y}}`, T`Có $3$ nam, $2$ nữ. Chọn $2$ bạn, tính xác suất được một nam, một nữ.`, [T`$n(\Omega)=C_5^2=10$.`, T`$3\cdot2=6$ cách.`], T`$\frac35$`]]]]],
];
