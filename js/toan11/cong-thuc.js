// Bảng công thức Toán 11. Cùng khuôn với js/toan9/cong-thuc.js. Chỉ số 0 là kiến thức nền
const CONGTHUC = [
['Kiến thức nền lớp 10', [
  ['Đại số', 0, [
    ['Công thức nghiệm phương trình bậc hai', T`\Delta=b^2-4ac,\quad x_{1,2}=\frac{-b\pm\sqrt\Delta}{2a}`, T`Giải $x^2-3x+2=0$.`, [T`$\Delta=9-8=1$.`, T`$x=\frac{3\pm1}2$.`], T`$x=2$, $x=1$`],
    ['Hoán vị, chỉnh hợp, tổ hợp', T`P_n=n!,\quad A_n^k=\frac{n!}{(n-k)!},\quad C_n^k=\frac{n!}{k!(n-k)!}`, T`Tính $C_5^2$.`, [T`$\frac{5\cdot4}2$.`], T`$10$`]]],
  ['Hình học', 0, [
    ['Định lí côsin', T`a^2=b^2+c^2-2bc\cos A`, T`$b=3$, $c=4$, $\widehat A=90^\circ$. Tính $a$.`, [T`$a^2=9+16-0$.`], T`$5$`],
    ['Đường trung bình', T`MN=\frac12BC,\quad MN/\!/ BC`, T`$M$, $N$ là trung điểm của $AB$, $AC$, $BC=10$. Tính $MN$.`, [T`$\frac12\cdot10$.`], T`$5$`]]]]],
['Hàm số lượng giác và phương trình lượng giác', [
  ['Góc và giá trị lượng giác', 1, [
    ['Đổi độ và radian', T`180^\circ=\pi\text{ rad}\quad1^\circ=\frac\pi{180}\text{ rad}`, T`Đổi $120^\circ$ sang radian.`, [T`$120\cdot\frac\pi{180}$.`], T`$\frac{2\pi}3$`],
    ['Độ dài cung tròn', T`l=R\alpha\quad(\alpha\text{ tính bằng radian})`, T`$R=6$, $\alpha=\frac\pi3$. Tính $l$.`, [T`$6\cdot\frac\pi3$.`], T`$2\pi\approx6{,}28$`],
    ['Đường tròn lượng giác', T`M(x;y):\quad\cos\alpha=x\quad\sin\alpha=y\quad\tan\alpha=\frac{\sin\alpha}{\cos\alpha}`, T`Tính $\cos\pi$ và $\sin\pi$.`, [T`$M(-1;0)$.`], T`$-1$ và $0$`],
    ['Dấu của các giá trị lượng giác', T`\sin\alpha>0:\text{ góc I, II}\quad\cos\alpha>0:\text{ góc I, IV}`, T`$\pi<\alpha<\frac{3\pi}2$ thì $\tan\alpha$ mang dấu gì?`, ['Góc phần tư thứ ba: sin âm, côsin âm.'], 'Dương'],
    ['Hệ thức cơ bản', T`\sin^2\alpha+\cos^2\alpha=1\quad1+\tan^2\alpha=\frac1{\cos^2\alpha}`, T`$\cos\alpha=\frac35$, $0<\alpha<\frac\pi2$. Tính $\sin\alpha$.`, [T`$\sin^2\alpha=1-\frac9{25}=\frac{16}{25}$.`], T`$\frac45$`],
    ['Góc có liên quan đặc biệt', T`\cos(-\alpha)=\cos\alpha\quad\sin(\pi-\alpha)=\sin\alpha\quad\sin\left(\frac\pi2-\alpha\right)=\cos\alpha\quad\tan(\pi+\alpha)=\tan\alpha`, T`Tính $\sin\frac{5\pi}6$.`, [T`$\sin\left(\pi-\frac\pi6\right)=\sin\frac\pi6$.`], T`$\frac12$`]]],
  ['Công thức lượng giác', 2, [
    ['Công thức cộng', T`\cos(a\pm b)=\cos a\cos b\mp\sin a\sin b\quad\sin(a\pm b)=\sin a\cos b\pm\cos a\sin b`, T`Tính $\cos75^\circ$.`, [T`$\cos(45^\circ+30^\circ)=\frac{\sqrt2}2\cdot\frac{\sqrt3}2-\frac{\sqrt2}2\cdot\frac12$.`], T`$\frac{\sqrt6-\sqrt2}4$`],
    ['Công thức nhân đôi', T`\sin2a=2\sin a\cos a\quad\cos2a=2\cos^2a-1=1-2\sin^2a`, T`$\sin a=\frac13$. Tính $\cos2a$.`, [T`$1-2\cdot\frac19$.`], T`$\frac79$`],
    ['Biến tích thành tổng', T`\cos a\cos b=\frac12[\cos(a-b)+\cos(a+b)]\quad\sin a\sin b=\frac12[\cos(a-b)-\cos(a+b)]\quad\sin a\cos b=\frac12[\sin(a-b)+\sin(a+b)]`, T`Tính $\cos75^\circ\cos15^\circ$.`, [T`$\frac12[\cos60^\circ+\cos90^\circ]$.`], T`$\frac14$`],
    ['Biến tổng thành tích', T`\cos u+\cos v=2\cos\frac{u+v}2\cos\frac{u-v}2\quad\sin u+\sin v=2\sin\frac{u+v}2\cos\frac{u-v}2`, T`Tính $\cos75^\circ+\cos15^\circ$.`, [T`$2\cos45^\circ\cos30^\circ$.`], T`$\frac{\sqrt6}2$`]]],
  ['Hàm số lượng giác', 3, [
    ['Hàm số y = sin x', T`D=\mathbb R\quad\text{tập giá trị }[-1;1]\quad\text{hàm lẻ, chu kì }2\pi`, T`Tìm giá trị lớn nhất của $y=3\sin x+1$.`, [T`$\sin x\le1$ nên $y\le4$.`], T`$4$`],
    ['Hàm số y = cos x', T`D=\mathbb R\quad\text{tập giá trị }[-1;1]\quad\text{hàm chẵn, chu kì }2\pi`, T`Tìm chu kì của $y=\cos2x$.`, [T`$\frac{2\pi}2$.`], T`$\pi$`],
    ['Hàm số y = tan x', T`x\ne\frac\pi2+k\pi\quad\text{hàm lẻ, chu kì }\pi`, T`Hàm số $y=\tan x$ có xác định tại $x=\frac{3\pi}2$ không?`, [T`$\frac{3\pi}2=\frac\pi2+\pi$.`], 'Không']]],
  ['Phương trình lượng giác', 4, [
    ['Phương trình sin x = m', T`\sin x=\sin\alpha\quad\iff x=\alpha+k2\pi\text{ hoặc }x=\pi-\alpha+k2\pi`, T`Giải $\sin x=\frac12$.`, [T`$\frac12=\sin\frac\pi6$.`], T`$x=\frac\pi6+k2\pi$, $x=\frac{5\pi}6+k2\pi$`],
    ['Phương trình cos x = m', T`\cos x=\cos\alpha\quad\iff x=\pm\alpha+k2\pi`, T`Giải $\cos x=\frac{\sqrt2}2$.`, [T`$\frac{\sqrt2}2=\cos\frac\pi4$.`], T`$x=\pm\frac\pi4+k2\pi$`],
    ['Phương trình tan x = m', T`\tan x=\tan\alpha\quad\iff x=\alpha+k\pi`, T`Giải $\tan x=1$.`, [T`$1=\tan\frac\pi4$.`], T`$x=\frac\pi4+k\pi$`]]]]],
['Dãy số. Cấp số cộng và cấp số nhân', [
  ['Dãy số', 5, [
    ['Dãy số tăng, dãy số giảm', T`u_{n+1}>u_n\ \forall n:\text{ tăng}\quad u_{n+1}<u_n\ \forall n:\text{ giảm}`, T`$u_n=3n-1$ tăng hay giảm?`, [T`$u_{n+1}-u_n=3>0$.`], 'Tăng']]],
  ['Cấp số cộng', 6, [
    ['Cấp số cộng', T`u_{n+1}=u_n+d\quad u_n=u_1+(n-1)d`, T`$u_1=2$, $d=3$. Tính $u_{10}$.`, [T`$2+9\cdot3$.`], T`$29$`],
    ['Tổng của cấp số cộng', T`S_n=\frac{n(u_1+u_n)}2=\frac{n[2u_1+(n-1)d]}2`, T`Tính $1+2+3+\dots+100$.`, [T`$\frac{100(1+100)}2$.`], T`$5050$`]]],
  ['Cấp số nhân', 7, [
    ['Cấp số nhân', T`u_{n+1}=u_n\cdot q\quad u_n=u_1\cdot q^{n-1}`, T`$u_1=3$, $q=2$. Tính $u_6$.`, [T`$3\cdot2^5$.`], T`$96$`],
    ['Tổng của cấp số nhân', T`S_n=\frac{u_1(1-q^n)}{1-q}\quad(q\ne1)`, T`Tính $1+2+4+\dots+2^9$.`, [T`$u_1=1$, $q=2$, $n=10$.`, T`$\frac{1-2^{10}}{1-2}$.`], T`$1023$`]]]]],
['Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm', [
  ['Mẫu số liệu ghép nhóm', 8, [
    ['Giá trị đại diện', T`[a;b):\quad x=\frac{a+b}2`, T`Tìm giá trị đại diện của nhóm $[160;165)$.`, [T`$\frac{160+165}2$.`], T`$162{,}5$`]]],
  ['Số đặc trưng', 9, [
    ['Số trung bình của mẫu ghép nhóm', T`\overline x=\frac{m_1x_1+\dots+m_kx_k}n`, T`Nhóm $[0;10)$ có $3$ số liệu, $[10;20)$ có $7$ số liệu. Tính $\overline x$.`, [T`$\frac{3\cdot5+7\cdot15}{10}$.`], T`$12$`],
    ['Trung vị của mẫu số liệu ghép nhóm', T`M_e=a_p+\frac{\frac n2-(m_1+\dots+m_{p-1})}{m_p}\cdot(a_{p+1}-a_p)`, T`$n=20$, nhóm chứa trung vị là $[10;20)$ có tần số $8$, trước đó có $6$ số liệu.`, [T`$10+\frac{10-6}8\cdot10$.`], T`$15$`],
    ['Tứ phân vị của mẫu ghép nhóm', T`Q_1=a_p+\frac{\frac n4-(m_1+\dots+m_{p-1})}{m_p}\cdot(a_{p+1}-a_p)`, T`$n=20$, nhóm chứa $Q_1$ là $[10;20)$ có tần số $10$, trước đó có $3$ số liệu.`, [T`$10+\frac{5-3}{10}\cdot10$.`], T`$12$`],
    ['Mốt của mẫu số liệu ghép nhóm', T`M_o=a_j+\frac{m_j-m_{j-1}}{(m_j-m_{j-1})+(m_j-m_{j+1})}\cdot h`, T`Nhóm $[20;30)$ có tần số $12$, hai nhóm bên cạnh có tần số $8$ và $6$.`, [T`$20+\frac4{4+6}\cdot10$.`], T`$24$`]]]]],
['Quan hệ song song trong không gian', [
  ['Mở đầu', 10, [
    ['Giao tuyến của hai mặt phẳng', T`A,B\in(P)\text{ và }A,B\in(Q)\quad\Rightarrow(P)\cap(Q)=AB`, T`Chóp $S.ABCD$, $O=AC\cap BD$. Tìm $(SAC)\cap(SBD)$.`, [T`$S$ và $O$ thuộc cả hai mặt phẳng.`], T`$SO$`]]],
  ['Đường thẳng và mặt phẳng', 11, [
    ['Hai đường thẳng trong không gian', T`\text{đồng phẳng: cắt nhau, song song, trùng nhau}\quad\text{không đồng phẳng: chéo nhau}`, T`Hình hộp $ABCD.A'B'C'D'$: $AB$ và $CC'$ có vị trí thế nào?`, ['Không có mặt phẳng nào chứa cả hai.'], 'Chéo nhau']]],
  ['Quan hệ song song', 12, [
    ['Đường thẳng song song với mặt phẳng', T`a\not\subset(P),\ a/\!/ b,\ b\subset(P)\quad\Rightarrow a/\!/(P)`, T`Chóp $S.ABCD$ đáy hình bình hành. $AB$ song song với $(SCD)$ vì sao?`, [T`$AB/\!/ CD$ và $CD\subset(SCD)$.`], T`$AB/\!/(SCD)$`]]],
  ['Hai mặt phẳng song song', 13, [
    ['Hai mặt phẳng song song', T`a,b\subset(P)\text{ cắt nhau},\ a/\!/(Q),\ b/\!/(Q)\quad\Rightarrow(P)/\!/(Q)`, T`$M,N,P$ là trung điểm của $SA,SB,SC$. $(MNP)$ song song với mặt phẳng nào?`, [T`$MN/\!/ AB$, $NP/\!/ BC$.`], T`$(ABC)$`],
    ['Định lí Thalès trong không gian', T`\frac{AB}{A'B'}=\frac{BC}{B'C'}=\frac{AC}{A'C'}`, T`$AB=2$, $BC=3$, $A'B'=4$. Tính $B'C'$.`, [T`$\frac{3\cdot4}2$.`], T`$6$`],
    ['Hình lăng trụ, hình hộp', T`AA'/\!/ BB'/\!/ CC',\quad AA'=BB'=CC'`, T`Hình hộp có $AA'=5$. Tính $CC'$.`, ['Các cạnh bên bằng nhau.'], T`$5$`]]],
  ['Phép chiếu song song', 14, [
    ['Phép chiếu song song', T`\text{giữ tính thẳng hàng, tính song song và tỉ số trên cùng một phương}`, T`$M$ là trung điểm của $AB$. Hình chiếu $M'$ ở đâu trên $A'B'$?`, ['Tỉ số được giữ nguyên.'], T`Trung điểm của $A'B'$`]]]]],
['Giới hạn. Hàm số liên tục', [
  ['Giới hạn của dãy số', 15, [
    ['Giới hạn cơ bản của dãy số', T`\lim\frac1{n^k}=0\quad\lim q^n=0\ (|q|<1)\quad\lim q^n=+\infty\ (q>1)`, T`Tính $\lim\frac{3n+1}{n-2}$.`, [T`Chia tử và mẫu cho $n$: $\frac{3+\frac1n}{1-\frac2n}$.`], T`$3$`],
    ['Tổng cấp số nhân lùi vô hạn', T`S=\frac{u_1}{1-q}\quad(|q|<1)`, T`Tính $1+\frac12+\frac14+\dots$`, [T`$u_1=1$, $q=\frac12$.`], T`$2$`]]],
  ['Giới hạn của hàm số', 16, [
    ['Giới hạn của hàm số', T`\lim\limits_{x\to x_0}f(x)=L\quad\iff\lim\limits_{x\to x_0^-}f(x)=\lim\limits_{x\to x_0^+}f(x)=L`, T`Tính $\lim\limits_{x\to2}\frac{x^2-x-2}{x-2}$.`, [T`$\frac{(x-2)(x+1)}{x-2}=x+1$.`], T`$3$`],
    ['Giới hạn tại vô cực', T`\lim\limits_{x\to\pm\infty}\frac c{x^k}=0`, T`Tính $\lim\limits_{x\to+\infty}\frac{2x^2+1}{x^2-x}$.`, [T`Chia tử và mẫu cho $x^2$.`], T`$2$`]]],
  ['Hàm số liên tục', 17, [
    ['Hàm số liên tục', T`\lim\limits_{x\to x_0}f(x)=f(x_0)`, T`$f(x)=x^2$ có liên tục tại $x=1$ không?`, [T`$\lim\limits_{x\to1}x^2=1=f(1)$.`], 'Có'],
    ['Phương trình có nghiệm trên khoảng (a; b)', T`f\text{ liên tục trên }[a;b],\ f(a)f(b)<0\quad\Rightarrow\exists c\in(a;b):f(c)=0`, T`$x^3+x-1=0$ có nghiệm thuộc $(0;1)$ không?`, [T`$f(0)=-1$, $f(1)=1$.`], 'Có']]]]],
['Hàm số mũ và hàm số lôgarit', [
  ['Lũy thừa', 18, [
    ['Tính chất của lũy thừa', T`a^m\cdot a^n=a^{m+n}\quad\frac{a^m}{a^n}=a^{m-n}\quad(a^m)^n=a^{mn}\quad(ab)^m=a^mb^m`, T`Tính $2^{\frac12}\cdot2^{\frac32}$.`, [T`$2^{\frac12+\frac32}=2^2$.`], T`$4$`],
    ['Căn và lũy thừa', T`a^{\frac mn}=\sqrt[n]{a^m}\quad(a>0)`, T`Tính $27^{\frac23}$.`, [T`$(3^3)^{\frac23}=3^2$.`], T`$9$`],
    ['Lãi kép', T`A=P(1+r)^n`, T`Gửi $100$ triệu, lãi $6\%$ một năm. Sau $2$ năm có bao nhiêu?`, [T`$100\cdot1{,}06^2$.`], T`$112{,}36$ triệu`]]],
  ['Lôgarit', 19, [
    ['Định nghĩa lôgarit', T`\alpha=\log_ab\quad\iff a^\alpha=b\quad(a>0,a\ne1,b>0)`, T`Tính $\log_28$.`, [T`$2^3=8$.`], T`$3$`],
    ['Quy tắc tính lôgarit', T`\log_a(MN)=\log_aM+\log_aN\quad\log_a\frac MN=\log_aM-\log_aN\quad\log_aM^\alpha=\alpha\log_aM`, T`Tính $\log_62+\log_618$.`, [T`$\log_6(2\cdot18)=\log_636$.`], T`$2$`],
    ['Đổi cơ số', T`\log_ab=\frac{\log_cb}{\log_ca}\quad\log_{a^k}b=\frac1k\log_ab`, T`Tính $\log_48$.`, [T`$\frac{\log_28}{\log_24}=\frac32$.`], T`$1{,}5$`]]],
  ['Hàm số mũ, hàm số lôgarit', 20, [
    ['Hàm số mũ y = aˣ', T`D=\mathbb R\quad y>0\quad a>1:\text{ đồng biến}\quad0<a<1:\text{ nghịch biến}`, T`$y=0{,}5^x$ đồng biến hay nghịch biến?`, [T`$0<0{,}5<1$.`], 'Nghịch biến'],
    ['Hàm số lôgarit', T`y=\log_ax:\quad D=(0;+\infty)\quad a>1:\text{ đồng biến}\quad0<a<1:\text{ nghịch biến}`, T`Tìm tập xác định của $y=\log_2(x-3)$.`, [T`$x-3>0$.`], T`$(3;+\infty)$`]]],
  ['Phương trình, bất phương trình', 21, [
    ['Phương trình mũ, lôgarit cơ bản', T`a^x=b\ (b>0)\iff x=\log_ab\quad\log_ax=b\iff x=a^b`, T`Giải $\log_3(x-1)=2$.`, [T`$x-1=3^2=9$.`], T`$x=10$`],
    ['Bất phương trình mũ, lôgarit', T`a>1:\text{ giữ chiều}\quad0<a<1:\text{ đổi chiều}`, T`Giải $\left(\frac12\right)^x>4$.`, [T`$\left(\frac12\right)^x>\left(\frac12\right)^{-2}$.`, 'Cơ số nhỏ hơn 1 nên đổi chiều.'], T`$x<-2$`]]]]],
['Quan hệ vuông góc trong không gian', [
  ['Vuông góc', 22, [
    ['Góc giữa hai đường thẳng', T`(a,b)=(a',b')\text{ với }a'/\!/ a,\ b'/\!/ b\text{ cắt nhau}`, T`Hình lập phương: tính góc giữa $AB$ và $A'C'$.`, [T`$A'C'/\!/ AC$, góc $\widehat{BAC}$.`], T`$45^\circ$`]]],
  ['Đường thẳng vuông góc với mặt phẳng', 23, [
    ['Đường thẳng vuông góc với mặt phẳng', T`d\perp a,\ d\perp b,\ a\text{ cắt }b,\ a,b\subset(P)\quad\Rightarrow d\perp(P)`, T`$SA\perp(ABCD)$, đáy là hình vuông. Chứng minh $BC\perp(SAB)$.`, [T`$BC\perp AB$, $BC\perp SA$.`], T`$BC\perp(SAB)$`]]],
  ['Góc', 24, [
    ['Định lí ba đường vuông góc', T`b\subset(P):\quad b\perp a\iff b\perp a'\quad(a'\text{ là hình chiếu của }a\text{ trên }(P))`, T`$SA\perp(ABCD)$, đáy là hình vuông. $BD$ có vuông góc với $SC$ không?`, [T`Hình chiếu của $SC$ là $AC$ và $BD\perp AC$.`], 'Có'],
    ['Góc giữa đường thẳng và mặt phẳng', T`\varphi=(d,d')\quad d'\text{ là hình chiếu của }d\text{ trên }(P)`, T`$SA\perp(ABC)$, $SA=AB$. Tính góc giữa $SB$ và $(ABC)$.`, [T`Góc $\widehat{SBA}$, $\tan=1$.`], T`$45^\circ$`]]],
  ['Hai mặt phẳng vuông góc', 25, [
    ['Hai mặt phẳng vuông góc', T`d\perp(P),\ d\subset(Q)\quad\Rightarrow(Q)\perp(P)`, T`$SA\perp(ABCD)$. $(SAC)$ có vuông góc với đáy không?`, [T`$(SAC)$ chứa $SA$.`], 'Có'],
    ['Góc nhị diện', T`Ox\perp a,\ Oy\perp a\quad\Rightarrow\text{số đo bằng }\widehat{xOy}`, T`$SA\perp(ABCD)$, đáy hình vuông cạnh $a$, $SA=a$. Tính $[S,BC,A]$.`, [T`Góc phẳng $\widehat{SBA}$, $\tan=1$.`], T`$45^\circ$`],
    ['Đường chéo hình hộp chữ nhật', T`d=\sqrt{a^2+b^2+c^2}`, T`Tính đường chéo của hình hộp $1\times2\times2$.`, [T`$\sqrt{1+4+4}$.`], T`$3$`]]],
  ['Khoảng cách', 26, [
    ['Khoảng cách từ điểm đến mặt phẳng', T`\frac1{AH^2}=\frac1{SA^2}+\frac1{AB^2}`, T`$SA\perp(ABCD)$, $SA=3$, $AB=4$, đáy chữ nhật. Tính $d(A,(SBC))$.`, [T`$AH=\frac{3\cdot4}5$.`], T`$2{,}4$`],
    ['Khoảng cách giữa hai đường thẳng chéo nhau', T`d(a,b)=d(a,(P))\quad b\subset(P),\ a/\!/(P)`, T`Hình lập phương cạnh $a$: tính $d(AA',BC)$.`, [T`$AB$ vuông góc với cả $AA'$ và $BC$.`], T`$a$`]]],
  ['Thể tích', 27, [
    ['Thể tích khối chóp', T`V=\frac13Bh`, T`$B=12$, $h=5$. Tính $V$.`, [T`$\frac13\cdot12\cdot5$.`], T`$20$`],
    ['Thể tích khối lăng trụ', T`V=Bh`, T`Khối hộp chữ nhật $2\times3\times4$.`, [T`$2\cdot3\cdot4$.`], T`$24$`],
    ['Thể tích khối chóp cụt', T`V=\frac13h\left(S+S'+\sqrt{SS'}\right)`, T`$S=9$, $S'=4$, $h=3$. Tính $V$.`, [T`$\frac13\cdot3(9+4+6)$.`], T`$19$`]]]]],
['Các quy tắc tính xác suất', [
  ['Biến cố', 28, [
    ['Biến cố hợp, biến cố giao', T`A\cup B:\ A\text{ hoặc }B\text{ xảy ra}\quad AB:\text{ cả hai cùng xảy ra}`, T`Gieo xúc xắc, $A$: “số chẵn”, $B$: “số lớn hơn $3$”. Tìm $AB$.`, [T`$A=\{2;4;6\}$, $B=\{4;5;6\}$.`], T`$\{4;6\}$`]]],
  ['Cộng xác suất', 29, [
    ['Công thức cộng xác suất', T`P(A\cup B)=P(A)+P(B)-P(AB)\quad\text{xung khắc: }P(A\cup B)=P(A)+P(B)`, T`$P(A)=0{,}5$, $P(B)=0{,}4$, $P(AB)=0{,}2$. Tính $P(A\cup B)$.`, [T`$0{,}5+0{,}4-0{,}2$.`], T`$0{,}7$`]]],
  ['Nhân xác suất', 30, [
    ['Công thức nhân xác suất', T`A,B\text{ độc lập}\quad\iff P(AB)=P(A)\cdot P(B)`, T`Hai người bắn độc lập, xác suất trúng là $0{,}7$ và $0{,}8$. Tính xác suất cả hai trúng.`, [T`$0{,}7\cdot0{,}8$.`], T`$0{,}56$`]]]]],
['Đạo hàm', [
  ['Ý nghĩa', 31, [
    ['Định nghĩa đạo hàm', T`f'(x_0)=\lim\limits_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}`, T`Dùng định nghĩa tính đạo hàm của $x^2$ tại $x_0=3$.`, [T`$\frac{x^2-9}{x-3}=x+3$, dần về $6$.`], T`$6$`],
    ['Ý nghĩa hình học của đạo hàm', T`k=f'(x_0)\quad y=f'(x_0)(x-x_0)+f(x_0)`, T`Viết tiếp tuyến của $y=x^2$ tại $x_0=1$.`, [T`$y'(1)=2$, $y(1)=1$.`, T`$y=2(x-1)+1$.`], T`$y=2x-1$`],
    ['Vận tốc tức thời', T`v(t)=s'(t)`, T`$s(t)=t^2+3t$. Tính vận tốc tại $t=2$.`, [T`$v(t)=2t+3$.`], T`$7$`]]],
  ['Quy tắc tính', 32, [
    ['Đạo hàm của hàm số sơ cấp', T`(x^n)'=nx^{n-1}\quad\left(\frac1x\right)'=-\frac1{x^2}\quad(\sqrt x)'=\frac1{2\sqrt x}`, T`Tính đạo hàm của $y=x^4-2x$.`, [T`$4x^3-2$.`], T`$4x^3-2$`],
    ['Đạo hàm của tổng, tích, thương', T`(u\pm v)'=u'\pm v'\quad(uv)'=u'v+uv'\quad\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}`, T`Tính đạo hàm của $y=\frac{x}{x+1}$.`, [T`$\frac{1\cdot(x+1)-x\cdot1}{(x+1)^2}$.`], T`$\frac1{(x+1)^2}$`],
    ['Đạo hàm của hàm hợp', T`y'_x=y'_u\cdot u'_x\quad(u^n)'=nu^{n-1}u'`, T`Tính đạo hàm của $y=(2x+1)^3$.`, [T`$3(2x+1)^2\cdot2$.`], T`$6(2x+1)^2$`],
    ['Đạo hàm của hàm lượng giác', T`(\sin x)'=\cos x\quad(\cos x)'=-\sin x\quad(\tan x)'=\frac1{\cos^2x}\quad(\cot x)'=-\frac1{\sin^2x}`, T`Tính đạo hàm của $y=\sin3x$.`, [T`$\cos3x\cdot3$.`], T`$3\cos3x$`],
    ['Đạo hàm của hàm mũ, lôgarit', T`(e^x)'=e^x\quad(a^x)'=a^x\ln a\quad(\ln x)'=\frac1x\quad(\log_ax)'=\frac1{x\ln a}`, T`Tính đạo hàm của $y=e^{2x}$.`, [T`$e^{2x}\cdot2$.`], T`$2e^{2x}$`]]],
  ['Đạo hàm cấp hai', 33, [
    ['Gia tốc tức thời', T`y''=(y')'\quad a(t)=s''(t)`, T`$s(t)=t^3$. Tính gia tốc tại $t=2$.`, [T`$v=3t^2$, $a=6t$.`], T`$12$`]]]]],
];
