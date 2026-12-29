// Chương 2 và 3
const hinhHop = `<svg class="dt" viewBox="0 0 300 220" role="img" aria-label="Hình hộp ABCD.A'B'C'D'"><path class="tc" d="M70 180L120 140H260M120 140V40"/><path class="canh" d="M70 180H210L260 140V40L210 80V180M210 80H70V180M70 80L120 40H260"/><path class="do" d="M70 180L260 40"/><text x="56" y="190">A</text><text x="214" y="196">B</text><text x="272" y="146">C</text><text x="128" y="134">D</text><text x="54" y="80">A'</text><text x="200" y="74">B'</text><text x="274" y="40">C'</text><text x="112" y="34">D'</text></svg>`;
BAI[6] = { t: 'Vectơ trong không gian', mt: ['Cộng, trừ, nhân vectơ trong không gian', 'Dùng quy tắc hình hộp', 'Tính tích vô hướng'],
lt: [
['Mọi thứ giống trong mặt phẳng', T`Vectơ là đoạn thẳng có hướng. Hai vectơ **bằng nhau** khi cùng hướng và cùng độ dài. Các quy tắc đã học ở lớp 10 vẫn đúng:
- Quy tắc ba điểm: $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$.
- Quy tắc trừ: $\overrightarrow{OB}-\overrightarrow{OA}=\overrightarrow{AB}$.
- Hình bình hành $ABCD$: $\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}$.`],
['Quy tắc hình hộp', T`Trong hình hộp $ABCD.A'B'C'D'$: $$\overrightarrow{AB}+\overrightarrow{AD}+\overrightarrow{AA'}=\overrightarrow{AC'}$$ Ba cạnh cùng xuất phát từ một đỉnh cộng lại thành đường chéo xuất phát từ đỉnh đó.` + hinhHop],
['Tích vô hướng', T`$\vec a\cdot\vec b=|\vec a|\cdot|\vec b|\cdot\cos(\vec a,\vec b)$. Kết quả là **một số**.
- $\vec a\perp\vec b\Leftrightarrow\vec a\cdot\vec b=0$ (hai vectơ khác $\vec0$).
- $\vec a^2=|\vec a|^2$.
- Để tìm góc giữa hai vectơ, phải dời về **chung gốc**.`]],
vd: [{ d: T`Tứ diện đều $ABCD$ cạnh $4$. Tính $\overrightarrow{AB}\cdot\overrightarrow{AC}$ và $\overrightarrow{AB}\cdot\overrightarrow{CD}$.`, g: [T`$\overrightarrow{AB}\cdot\overrightarrow{AC}=4\cdot4\cdot\cos60^\circ=8$.`, T`$\overrightarrow{CD}=\overrightarrow{AD}-\overrightarrow{AC}$ nên $\overrightarrow{AB}\cdot\overrightarrow{CD}=\overrightarrow{AB}\cdot\overrightarrow{AD}-\overrightarrow{AB}\cdot\overrightarrow{AC}=8-8=0$.`], k: T`$8$ và $0$. Suy ra $AB\perp CD$.` }],
dang: [
{ t: 'Rút gọn tổng vectơ trong hình hộp', id: 'b6a', nb: 'Cho hình hộp, hỏi tổng bằng vectơ nào.', c: ['Thay các vectơ bằng vectơ bằng nó để có chung gốc.', 'Dùng quy tắc hình bình hành hoặc hình hộp.'], d: T`Hình hộp $ABCD.A'B'C'D'$: rút gọn $\overrightarrow{AB}+\overrightarrow{B'C'}+\overrightarrow{DD'}$.`, g: [T`$\overrightarrow{B'C'}=\overrightarrow{AD}$, $\overrightarrow{DD'}=\overrightarrow{AA'}$.`], k: T`$\overrightarrow{AC'}$` },
{ t: 'Tính tích vô hướng, góc', id: 'b6e', nb: 'Cho hình đều hoặc hình lập phương, hỏi tích vô hướng hay góc.', c: ['Dời về chung gốc để thấy đúng góc.', 'Nếu góc khó thấy, tách vectơ theo ba cạnh xuất phát từ một đỉnh.'], d: T`Hình lập phương cạnh $3$. Tính $\overrightarrow{AB}\cdot\overrightarrow{A'C'}$.`, g: [T`$\overrightarrow{A'C'}=\overrightarrow{AC}$, dài $3\sqrt2$, tạo với $\overrightarrow{AB}$ góc $45^\circ$.`, T`$3\cdot3\sqrt2\cdot\frac{\sqrt2}{2}=9$.`], k: T`$9$` },
{ t: 'Bài toán hợp lực', id: 'b6f', nb: 'Nhiều lực cùng tác dụng lên một vật.', c: ['Biểu diễn lực bằng vectơ, cộng lại.', T`Ba lực đôi một vuông góc: $F=\sqrt{F_1^2+F_2^2+F_3^2}$.`], d: T`Ba lực đôi một vuông góc có độ lớn $2$ N, $3$ N, $6$ N. Tính hợp lực.`, g: [T`$F=\sqrt{4+9+36}=\sqrt{49}$.`], k: T`$7$ N` }],
loi: [T`Lấy góc giữa $\overrightarrow{AB}$ và $\overrightarrow{BC}$ bằng góc $\widehat{ABC}$. Phải dời về chung gốc, góc đúng là $180^\circ-\widehat{ABC}$.`],
ct: [['Quy tắc hình hộp', T`\overrightarrow{AB}+\overrightarrow{AD}+\overrightarrow{AA'}=\overrightarrow{AC'}`], ['Tích vô hướng', T`\vec a\cdot\vec b=|\vec a||\vec b|\cos(\vec a,\vec b)`]] };

BAI[7] = { t: 'Hệ trục tọa độ trong không gian', mt: ['Đọc và viết tọa độ của điểm, của vectơ', 'Gắn hệ trục vào hình hộp, bài toán thực tế'],
lt: [
['Hệ trục Oxyz', T`Ba trục $Ox$, $Oy$, $Oz$ đôi một vuông góc tại $O$, với ba vectơ đơn vị $\vec i,\vec j,\vec k$. Ba mặt phẳng tọa độ là $(Oxy)$, $(Oyz)$, $(Oxz)$.` + `<svg class="dt" viewBox="0 0 300 220" role="img" aria-label="Điểm M(x; y; z) trong hệ trục Oxyz"><path class="truc" d="M120 130L30 205m5 -11l-5 11l12 -3M120 130H280m-9 -5l9 5l-9 5M120 130V14m-5 9l5 -9l5 9"/><path class="tc" d="M75 167.500H195L240 130M195 167.500V87.500L240 50H120M195 87.500H75L120 50M75 167.500V87.500M240 130V50"/><circle class="cham" cx="195" cy="87.500" r="4"/><text x="22" y="198">x</text><text x="284" y="146">y</text><text x="134" y="22">z</text><text x="108" y="124">O</text><text class="nh" x="202" y="82">M</text></svg>`],
['Tọa độ của điểm và vectơ', T`- $\vec u=x\vec i+y\vec j+z\vec k\Leftrightarrow\vec u=(x;y;z)$.
- $M(x;y;z)\Leftrightarrow\overrightarrow{OM}=x\vec i+y\vec j+z\vec k$.
- $\overrightarrow{AB}=(x_B-x_A;\,y_B-y_A;\,z_B-z_A)$: **cuối trừ đầu**.
- Hai vectơ bằng nhau khi ba tọa độ tương ứng bằng nhau.`],
['Hình chiếu và điểm đặc biệt', T`Hình chiếu của $M(a;b;c)$: lên $(Oxy)$ là $(a;b;0)$, lên $Ox$ là $(a;0;0)$. Quy tắc chung: **tên có gì giữ nấy**, còn lại cho bằng $0$.

Điểm thuộc $(Oxy)$ có $z=0$; điểm thuộc $Oz$ có $x=y=0$.`]],
vd: [{ d: T`Hình hộp chữ nhật $OABC.O'A'B'C'$ có $A\in Ox$, $C\in Oy$, $O'\in Oz$, $OA=3$, $OC=5$, $OO'=2$. Tìm tọa độ $B'$ và $\overrightarrow{AC'}$.`, g: [T`$A(3;0;0)$, $C(0;5;0)$, $O'(0;0;2)$.`, T`$B(3;5;0)$, lên cao $2$ được $B'(3;5;2)$.`, T`$C'(0;5;2)$ nên $\overrightarrow{AC'}=(0-3;5-0;2-0)$.`], k: T`$B'(3;5;2)$, $\overrightarrow{AC'}=(-3;5;2)$` }],
dang: [
{ t: 'Tìm tọa độ vectơ, tọa độ điểm', id: 'b7a', nb: 'Cho hai điểm, hoặc một điểm và một vectơ.', c: ['Vectơ: cuối trừ đầu.', 'Điểm cuối: điểm đầu cộng vectơ.'], d: T`$A(1;-2;3)$, $\overrightarrow{AB}=(2;5;-1)$. Tìm $B$.`, g: [T`$B(1+2;-2+5;3-1)$.`], k: T`$B(3;3;2)$` },
{ t: 'Hình chiếu lên trục, mặt phẳng', id: 'b7b', nb: 'Có chữ "hình chiếu vuông góc".', c: ['Giữ các tọa độ có trong tên, còn lại bằng 0.'], d: T`Hình chiếu của $M(4;-1;7)$ lên $(Oxz)$?`, g: [T`Giữ $x$ và $z$.`], k: T`$(4;0;7)$` },
{ t: 'Đỉnh thứ tư của hình bình hành', id: 'b7e', nb: T`Cho ba đỉnh, tìm $D$ để $ABCD$ là hình bình hành.`, c: [T`Dùng $\overrightarrow{AB}=\overrightarrow{DC}$, tức $D=A+C-B$.`], d: T`$A(1;0;2)$, $B(3;1;0)$, $C(4;4;4)$. Tìm $D$.`, g: [T`$D=(1+4-3;\,0+4-1;\,2+4-0)$.`], k: T`$D(2;3;6)$` }],
loi: [T`Tính $\overrightarrow{AB}$ thành đầu trừ cuối nên sai hết dấu.`, T`Viết $\vec u=2\vec i-3\vec k$ thành $(2;-3)$ hoặc $(2;-3;0)$. Đúng là $(2;0;-3)$.`],
ct: [['Vectơ qua hai điểm', T`\overrightarrow{AB}=(x_B-x_A;\,y_B-y_A;\,z_B-z_A)`]] };

BAI[8] = { t: 'Biểu thức tọa độ của các phép toán vectơ', mt: ['Tính toán với vectơ bằng tọa độ', 'Tính độ dài, góc, trung điểm, trọng tâm'],
lt: [
['Cộng, trừ, nhân với số', T`Cho $\vec a=(a_1;a_2;a_3)$, $\vec b=(b_1;b_2;b_3)$. Làm riêng từng tọa độ:
- $\vec a\pm\vec b=(a_1\pm b_1;\,a_2\pm b_2;\,a_3\pm b_3)$
- $k\vec a=(ka_1;ka_2;ka_3)$
- $\vec a$ cùng phương $\vec b\neq\vec0$ khi có số $k$ để $\vec a=k\vec b$.`],
['Tích vô hướng, độ dài, góc', T`$$\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3$$ $$|\vec a|=\sqrt{a_1^2+a_2^2+a_3^2}\qquad\cos(\vec a,\vec b)=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}$$ Khoảng cách hai điểm: $AB=|\overrightarrow{AB}|$.`],
['Trung điểm, trọng tâm', T`Trung điểm $AB$: cộng hai tọa độ rồi chia $2$. Trọng tâm tam giác $ABC$: cộng ba tọa độ rồi chia $3$.`]],
vd: [{ d: T`Cho $A(1;2;0)$, $B(3;1;2)$, $C(2;4;0)$. Chứng minh tam giác $ABC$ vuông tại $A$ và tính diện tích.`, g: [T`$\overrightarrow{AB}=(2;-1;2)$, $\overrightarrow{AC}=(1;2;0)$.`, T`$\overrightarrow{AB}\cdot\overrightarrow{AC}=2-2+0=0$ nên $AB\perp AC$.`, T`$AB=3$, $AC=\sqrt5$.`], k: T`Vuông tại $A$, diện tích $\frac{3\sqrt5}{2}$.` }],
dang: [
{ t: 'Tính tổ hợp vectơ', id: 'b8b', nb: T`Hỏi tọa độ của $m\vec a+n\vec b$.`, c: ['Nhân số vào từng vectơ trước.', 'Cộng, trừ từng tọa độ.'], d: T`$\vec a=(1;0;-2)$, $\vec b=(3;1;1)$. Tính $2\vec a-\vec b$.`, g: [T`$(2;0;-4)-(3;1;1)$.`], k: T`$(-1;-1;-5)$` },
{ t: 'Độ dài, khoảng cách', id: 'b8e', nb: 'Hỏi độ dài đoạn, quãng đường bay thẳng.', c: ['Tìm vectơ nối hai điểm.', 'Lấy căn của tổng bình phương.'], d: T`$A(0;1;2)$, $B(2;4;8)$. Tính $AB$.`, g: [T`$\overrightarrow{AB}=(2;3;6)$, $\sqrt{4+9+36}$.`], k: T`$7$` },
{ t: 'Tìm m để vuông góc', id: 'b8f', nb: 'Có tham số, yêu cầu hai vectơ vuông góc.', c: ['Cho tích vô hướng bằng 0.', 'Giải phương trình bậc nhất.'], d: T`Tìm $m$ để $\vec a=(m;2;1)\perp\vec b=(3;-1;5)$.`, g: [T`$3m-2+5=0$.`], k: T`$m=-1$` }],
loi: [T`Quên ngoặc khi bình phương số âm: $(-3)^2=9$, không phải $-9$.`, 'Viết kết quả tích vô hướng thành một bộ ba số.'],
ct: [['Tích vô hướng', T`\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3`], ['Độ dài', T`|\vec a|=\sqrt{a_1^2+a_2^2+a_3^2}`], ['Trung điểm', T`M\left(\tfrac{x_A+x_B}{2};\tfrac{y_A+y_B}{2};\tfrac{z_A+z_B}{2}\right)`], ['Trọng tâm', T`G\left(\tfrac{x_A+x_B+x_C}{3};\tfrac{y_A+y_B+y_C}{3};\tfrac{z_A+z_B+z_C}{3}\right)`]] };

const mauVD = bangGN('Thời gian (phút)', [[0, 10], [10, 20], [20, 30], [30, 40]], [4, 6, 8, 2], 'Số học sinh');
BAI[9] = { t: 'Khoảng biến thiên và khoảng tứ phân vị', mt: ['Tính khoảng biến thiên, khoảng tứ phân vị của mẫu ghép nhóm', 'Hiểu ý nghĩa: số liệu trải rộng hay co cụm'],
lt: [
['Khoảng biến thiên', T`Lấy đầu mút phải của nhóm cuối cùng có số liệu trừ đầu mút trái của nhóm đầu tiên có số liệu: $R=a_{k+1}-a_1$.

$R$ càng lớn thì số liệu trải càng rộng, nhưng $R$ rất dễ bị ảnh hưởng bởi một vài giá trị bất thường.`],
['Tứ phân vị', T`Ba tứ phân vị $Q_1,Q_2,Q_3$ chia mẫu thành bốn phần, mỗi phần khoảng $25\%$ số liệu. Với cỡ mẫu $n$:
1. Tính vị trí $\frac{in}{4}$ ($i=1,2,3$).
2. Cộng dồn tần số, tìm nhóm đầu tiên có tần số tích lũy đạt vị trí đó: nhóm $[a_p;a_{p+1})$, tần số $m_p$.
3. Tính $$Q_i=a_p+\frac{\frac{in}{4}-C}{m_p}\cdot(a_{p+1}-a_p)$$ với $C$ là tổng tần số các nhóm **đứng trước**.`],
['Khoảng tứ phân vị', T`$\Delta_Q=Q_3-Q_1$ đo độ rộng của $50\%$ số liệu ở giữa. Số này ít bị ảnh hưởng bởi giá trị bất thường.

Giá trị $x$ được xem là bất thường nếu $x<Q_1-1{,}5\Delta_Q$ hoặc $x>Q_3+1{,}5\Delta_Q$.`]],
vd: [{ d: 'Tính khoảng biến thiên và khoảng tứ phân vị của mẫu:' + mauVD, g: [T`$n=20$, $R=40-0=40$.`, T`$\frac n4=5$: cộng dồn $4;10;18;20$, vậy thuộc $[10;20)$. $Q_1=10+\frac{5-4}{6}\cdot10\approx11{,}67$.`, T`$\frac{3n}{4}=15$: thuộc $[20;30)$. $Q_3=20+\frac{15-10}{8}\cdot10=26{,}25$.`], k: T`$R=40$, $\Delta_Q\approx26{,}25-11{,}67=14{,}58$` }],
dang: [
{ t: 'Khoảng biến thiên', id: 'b9a', nb: 'Hỏi R.', c: ['Bỏ qua nhóm có tần số 0 ở hai đầu.', 'Đầu mút phải cuối trừ đầu mút trái đầu.'], d: T`Các nhóm $[5;8)$, $[8;11)$, $[11;14)$ đều có số liệu. Tính $R$.`, g: [T`$14-5$.`], k: T`$9$` },
{ t: 'Tìm nhóm chứa tứ phân vị', id: 'b9b', nb: 'Hỏi nhóm, chưa cần tính giá trị.', c: ['Tính vị trí, cộng dồn tần số.', 'Chọn nhóm đầu tiên đạt vị trí đó.'], d: T`Mẫu ở ví dụ trên: nhóm chứa $Q_3$?`, g: [T`Vị trí $15$; cộng dồn $4;10;18$.`], k: T`$[20;30)$` },
{ t: 'Tính tứ phân vị, khoảng tứ phân vị', id: 'b9f', nb: T`Hỏi $Q_1$, $Q_3$ hoặc $\Delta_Q$.`, c: ['Tìm nhóm rồi thay công thức.', T`Kiểm tra: $Q_1$, $Q_3$ phải nằm trong nhóm vừa chọn.`], d: T`Nhóm chứa $Q_1$ là $[4;6)$, tần số $10$, phía trước có $5$ số liệu, $n=40$. Tính $Q_1$.`, g: [T`$Q_1=4+\frac{10-5}{10}\cdot2$.`], k: T`$5$` }],
loi: [T`Cộng luôn tần số của nhóm đang xét vào $C$.`, 'Lấy tần số lớn nhất trừ tần số nhỏ nhất làm khoảng biến thiên.'],
ct: [['Khoảng biến thiên', T`R=a_{k+1}-a_1`], ['Tứ phân vị', T`Q_i=a_p+\frac{\frac{in}{4}-C}{m_p}(a_{p+1}-a_p)`], ['Khoảng tứ phân vị', T`\Delta_Q=Q_3-Q_1`]] };

BAI[10] = { t: 'Phương sai và độ lệch chuẩn', mt: ['Tính phương sai, độ lệch chuẩn của mẫu ghép nhóm', 'So sánh độ phân tán của hai mẫu'],
lt: [
['Số trung bình', T`Mỗi nhóm được đại diện bởi **trung điểm** $x_i$ của nhóm. $$\overline x=\frac{m_1x_1+m_2x_2+\dots+m_kx_k}{n}$$`],
['Phương sai và độ lệch chuẩn', T`Phương sai là trung bình của bình phương độ lệch so với $\overline x$: $$s^2=\frac{m_1(x_1-\overline x)^2+\dots+m_k(x_k-\overline x)^2}{n}$$ Tính nhanh hơn: $s^2=\frac{m_1x_1^2+\dots+m_kx_k^2}{n}-\overline x^2$.

Độ lệch chuẩn $s=\sqrt{s^2}$, **cùng đơn vị** với số liệu.`],
['Ý nghĩa', T`Độ lệch chuẩn càng lớn, số liệu càng phân tán quanh trung bình. Càng nhỏ, số liệu càng đồng đều. Khi hai mẫu cùng đơn vị và trung bình gần nhau, so sánh độ lệch chuẩn để biết mẫu nào ổn định hơn.`]],
vd: [{ d: 'Tính trung bình, phương sai, độ lệch chuẩn của mẫu:' + mauVD, g: [T`Giá trị đại diện: $5;15;25;35$. $\overline x=\frac{4\cdot5+6\cdot15+8\cdot25+2\cdot35}{20}=19$.`, T`$s^2=\frac{4\cdot14^2+6\cdot4^2+8\cdot6^2+2\cdot16^2}{20}=\frac{1680}{20}=84$.`], k: T`$\overline x=19$, $s^2=84$, $s\approx9{,}17$ (phút)` }],
dang: [
{ t: 'Tính số trung bình', id: 'b10a', nb: 'Bước đầu của mọi bài phương sai.', c: ['Tìm trung điểm từng nhóm.', 'Nhân với tần số, cộng lại, chia cỡ mẫu.'], d: T`Nhóm $[0;4)$ tần số $3$, $[4;8)$ tần số $1$. Tính $\overline x$.`, g: [T`$\frac{3\cdot2+1\cdot6}{4}$.`], k: T`$3$` },
{ t: 'Tính phương sai, độ lệch chuẩn', id: 'b10e', nb: T`Hỏi $s^2$ hoặc $s$.`, c: [T`Tính $\overline x$ trước.`, 'Tính trung bình của bình phương độ lệch, lấy căn nếu hỏi độ lệch chuẩn.'], d: T`Tính $s^2$ của mẫu ở dạng 1.`, g: [T`$\frac{3(2-3)^2+1(6-3)^2}{4}=\frac{12}{4}$.`], k: T`$3$` },
{ t: 'So sánh độ phân tán', id: 'b10c', nb: 'Hỏi lớp nào đều hơn, máy nào ổn định hơn.', c: ['So sánh độ lệch chuẩn khi trung bình bằng hoặc gần nhau.'], d: T`Hai máy đóng gói có trung bình $500$ g, độ lệch chuẩn $2{,}1$ g và $3{,}4$ g. Máy nào ổn định hơn?`, g: ['Độ lệch chuẩn nhỏ hơn là ổn định hơn.'], k: 'Máy thứ nhất' }],
loi: ['Quên bình phương hoặc quên lấy căn.', T`Làm tròn $\overline x$ quá sớm nên $s^2$ bị lệch.`],
ct: [['Số trung bình', T`\overline x=\frac{m_1x_1+\dots+m_kx_k}{n}`], ['Phương sai', T`s^2=\frac{m_1x_1^2+\dots+m_kx_k^2}{n}-\overline x^2`], ['Độ lệch chuẩn', T`s=\sqrt{s^2}`]] };
