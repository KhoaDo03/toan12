// Toán 11, bài 18 đến 33. Cùng khuôn với js/toan9/bai1.js
BAI[18] = { t: 'Lũy thừa với số mũ thực', mt: ['Tính và rút gọn lũy thừa', 'So sánh lũy thừa', 'Giải bài toán lãi kép'],
lt: [
['Các loại số mũ', T`- Số mũ nguyên âm: $a^{-n}=\frac1{a^n}$; $a^0=1$ ($a\ne0$).
- Số mũ hữu tỉ: $a^{\frac mn}=\sqrt[n]{a^m}$ ($a>0$).
- Số mũ thực: giới hạn của các lũy thừa với số mũ hữu tỉ, cần $a>0$.`],
['Tính chất', T`- $a^m\cdot a^n=a^{m+n}$; $\frac{a^m}{a^n}=a^{m-n}$; $(a^m)^n=a^{mn}$.
- $(ab)^m=a^mb^m$; $\left(\frac ab\right)^m=\frac{a^m}{b^m}$.
- $a>1$: số mũ lớn hơn thì lũy thừa **lớn hơn**. $0<a<1$: số mũ lớn hơn thì lũy thừa **nhỏ hơn**.`],
['Lãi kép', T`Gửi $P$, lãi suất $r$ mỗi kì, lãi nhập gốc: sau $n$ kì có $A=P(1+r)^n$.`]],
vd: [{ d: T`Rút gọn $A=\frac{a^{\frac13}\cdot\sqrt a}{a^{\frac56}}$ với $a>0$ và tính $16^{\frac34}+\left(\frac18\right)^{-\frac13}$.`, g: [T`$\sqrt a=a^{\frac12}$ nên tử là $a^{\frac13+\frac12}=a^{\frac56}$, $A=1$.`, T`$16^{\frac34}=(2^4)^{\frac34}=8$; $\left(\frac18\right)^{-\frac13}=8^{\frac13}=2$.`], k: T`$A=1$; $10$` }],
dang: [
{ t: 'Rút gọn', id: 'm18a', nb: 'Nhân, chia các lũy thừa cùng cơ số.', c: ['Đổi căn thành số mũ hữu tỉ.', 'Cộng, trừ, nhân số mũ.'], d: T`$x^{\frac12}\cdot x^{\frac23}$.`, g: [T`$\frac12+\frac23=\frac76$.`], k: T`$x^{\frac76}$` },
{ t: 'Lãi kép', id: 'm18e', nb: 'Lãi nhập vào gốc.', c: [T`$A=P(1+r)^n$.`, 'Lãi suất và số kì phải cùng đơn vị thời gian.'], d: T`Gửi $50$ triệu, $6\%$ một năm, sau $3$ năm (làm tròn đến hàng phần mười).`, g: [T`$50\cdot1{,}06^3\approx59{,}55$.`], k: T`Khoảng $59{,}6$ triệu` }],
loi: [T`Viết $2^3\cdot2^4=2^{12}$. Nhân thì cộng số mũ.`, T`Viết $3^{-2}=-9$.`],
ct: [['Hữu tỉ', T`a^{\frac mn}=\sqrt[n]{a^m}`], ['Lãi kép', T`A=P(1+r)^n`]] };

BAI[19] = { t: 'Lôgarit', mt: ['Tính lôgarit', 'Dùng quy tắc tính và công thức đổi cơ số'],
lt: [
['Định nghĩa', T`$\log_ab$ là số mũ phải nâng $a$ lên để được $b$: $\alpha=\log_ab\Leftrightarrow a^\alpha=b$, với $a>0$, $a\ne1$, $b>0$.

$\log_a1=0$; $\log_aa=1$; $a^{\log_ab}=b$; $\log_aa^\alpha=\alpha$.

Lôgarit thập phân: $\log b=\log_{10}b$. Lôgarit tự nhiên: $\ln b=\log_eb$.`],
['Quy tắc tính', T`- $\log_a(MN)=\log_aM+\log_aN$.
- $\log_a\frac MN=\log_aM-\log_aN$.
- $\log_aM^\alpha=\alpha\log_aM$.`],
['Đổi cơ số', T`$\log_ab=\frac{\log_cb}{\log_ca}$, đặc biệt $\log_ab=\frac1{\log_ba}$ và $\log_{a^k}b=\frac1k\log_ab$.`]],
vd: [{ d: T`Tính $\log_3\frac19$, $\log_812-\log_815+\log_820$ và biểu diễn $\log_2 45$ theo $a=\log_23$, $b=\log_25$.`, g: [T`$\frac19=3^{-2}$ nên $\log_3\frac19=-2$.`, T`$\log_8\frac{12\cdot20}{15}=\log_816=\frac43$.`, T`$45=3^2\cdot5$ nên $\log_245=2a+b$.`], k: T`$-2$; $\frac43$; $2a+b$` }],
dang: [
{ t: 'Tính lôgarit', id: 'm19a', nb: 'Cơ số và số đều là lũy thừa của một số.', c: ['Viết cả hai về cùng một cơ số.', 'Lấy số mũ chia nhau.'], d: T`$\log_98=?$ theo $\log_32$.`, g: [T`$\log_{3^2}2^3=\frac32\log_32$.`], k: T`$\frac32\log_32$` },
{ t: 'Biểu diễn theo a', id: 'm19b', nb: T`Cho $\log_ab=\dots$, tính lôgarit khác.`, c: ['Phân tích số ra thừa số nguyên tố.', 'Tách bằng quy tắc nhân, chia.'], d: T`$\log_52=a$. Tính $\log_550$.`, g: [T`$50=2\cdot5^2$.`], k: T`$a+2$` },
{ t: 'Độ pH, mức âm', id: 'm19e', nb: 'Công thức có log.', c: ['Thay số.', T`$\log(c\cdot10^k)=k+\log c$.`], d: T`$[H^+]=10^{-5}$. Tính pH.`, g: [T`$-\log10^{-5}$.`], k: T`$5$` }],
loi: [T`Viết $\log(M+N)=\log M+\log N$.`, T`Quên điều kiện $M>0$, $N>0$.`],
ct: [['Định nghĩa', T`\log_ab=\alpha\iff a^\alpha=b`], ['Đổi cơ số', T`\log_ab=\frac{\log_cb}{\log_ca}`]] };

BAI[20] = { t: 'Hàm số mũ và hàm số lôgarit', mt: ['Tìm tập xác định', 'Xét tính đồng biến, nghịch biến, đọc đồ thị'],
lt: [
['Hàm số mũ', T`$y=a^x$ ($a>0$, $a\ne1$): tập xác định $\mathbb R$, tập giá trị $(0;+\infty)$, đồ thị luôn nằm trên trục hoành và đi qua $(0;1)$, $(1;a)$.` + HV('Hàm số mũ y = aˣ')],
['Hàm số lôgarit', T`$y=\log_ax$: tập xác định $(0;+\infty)$, tập giá trị $\mathbb R$, đồ thị nằm bên phải trục tung và đi qua $(1;0)$, $(a;1)$.` + HV('Hàm số lôgarit')],
['Đồng biến, nghịch biến', T`Cả hai hàm số: $a>1$ thì **đồng biến**, $0<a<1$ thì **nghịch biến** trên tập xác định.`]],
vd: [{ d: T`Tìm tập xác định của $y=\log_2(x^2-3x)$.`, g: [T`Điều kiện $x^2-3x>0$.`, T`$x(x-3)>0$: $x<0$ hoặc $x>3$.`], k: T`$D=(-\infty;0)\cup(3;+\infty)$` }],
dang: [
{ t: 'Tập xác định', id: 'm20a', nb: 'Hàm số lôgarit.', c: [T`Cho biểu thức trong lôgarit **lớn hơn** $0$.`, 'Giải bất phương trình.'], d: T`$y=\log_3(6-2x)$.`, g: [T`$6-2x>0$.`], k: T`$(-\infty;3)$` },
{ t: 'Bài toán tăng trưởng, phân rã', id: 'm20e', nb: T`Công thức $A\cdot e^{rt}$ hoặc $m_0\left(\frac12\right)^{\frac tT}$.`, c: ['Thay số, bấm máy.'], d: T`Chu kì bán rã $5$ ngày, có $80$ g. Sau $15$ ngày còn bao nhiêu?`, g: [T`$80\cdot\left(\frac12\right)^3$.`], k: T`$10$ g` }],
loi: [T`Cho biểu thức trong lôgarit $\ge0$. Phải là $>0$.`],
ct: [['Mũ', T`D=\mathbb R,\ y>0`], ['Lôgarit', T`D=(0;+\infty)`]] };

BAI[21] = { t: 'Phương trình, bất phương trình mũ và lôgarit', mt: ['Giải phương trình, bất phương trình mũ, lôgarit cơ bản', 'Giải bài toán thực tế'],
lt: [
['Phương trình', T`- $a^x=b$: $b>0$ thì $x=\log_ab$, $b\le0$ thì vô nghiệm. Đưa được về cùng cơ số thì cho hai số mũ bằng nhau.
- $\log_af(x)=b$: $f(x)=a^b$.
- $\log_af(x)=\log_ag(x)$: $f(x)=g(x)$ và $f(x)>0$.`],
['Bất phương trình', T`Đưa về cùng cơ số rồi so sánh:

- cơ số $a>1$: **giữ nguyên chiều**;
- cơ số $0<a<1$: **đổi chiều**.

Bất phương trình lôgarit luôn phải kèm **điều kiện** biểu thức trong lôgarit dương.`]],
vd: [{ d: T`Giải $3^{2x-1}=27$ và $\log_{\frac12}(x-1)\ge-2$.`, g: [T`$27=3^3$ nên $2x-1=3$, $x=2$.`, T`Điều kiện $x>1$. $-2=\log_{\frac12}4$.`, T`Cơ số nhỏ hơn $1$ nên đổi chiều: $x-1\le4$.`], k: T`$x=2$; $1<x\le5$` }],
dang: [
{ t: 'Phương trình', id: 'm21b', nb: T`$\log_a(kx+b)=c$.`, c: [T`Đổi thành $kx+b=a^c$.`, 'Giải.'], d: T`$\log_2(3x+1)=4$.`, g: [T`$3x+1=16$.`], k: T`$x=5$` },
{ t: 'Bất phương trình', id: 'm21f', nb: 'Dấu lớn hơn, nhỏ hơn.', c: ['Viết điều kiện.', 'Xem cơ số lớn hơn hay nhỏ hơn 1.', 'Kết hợp điều kiện.'], d: T`$\log_3x<2$.`, g: [T`$x>0$ và $x<9$.`], k: T`$(0;9)$` },
{ t: 'Tìm thời gian', id: 'm21e', nb: 'Hỏi bao nhiêu năm thì đạt số tiền.', c: [T`Lập $(1+r)^n\ge k$.`, T`$n\ge\log_{1+r}k$, lấy số nguyên nhỏ nhất.`], d: T`Lãi $7\%$ một năm, sau bao nhiêu năm thì tiền gấp đôi?`, g: [T`$\log_{1{,}07}2\approx10{,}24$.`], k: T`$11$ năm` }],
loi: ['Cơ số nhỏ hơn 1 mà không đổi chiều.', 'Quên điều kiện của lôgarit.'],
ct: [['Mũ', T`a^x=b\iff x=\log_ab`], ['Lôgarit', T`\log_ax=b\iff x=a^b`]] };

BAI[22] = { t: 'Hai đường thẳng vuông góc', mt: ['Tính góc giữa hai đường thẳng', 'Nhận ra hai đường thẳng vuông góc'],
lt: [
['Góc giữa hai đường thẳng', T`Góc giữa $a$ và $b$ là góc giữa hai đường thẳng $a'$, $b'$ cùng đi qua một điểm, $a'/\!/ a$, $b'/\!/ b$. Góc này từ $0^\circ$ đến $90^\circ$.

Cách làm: dời một đường thẳng đến vị trí **song song** với nó và cắt đường kia, rồi tính trong tam giác.` + HV('Góc giữa hai đường thẳng')],
['Hai đường thẳng vuông góc', T`Góc bằng $90^\circ$. Hai đường thẳng vuông góc có thể **cắt nhau hoặc chéo nhau**. $a/\!/ b$ và $c\perp a$ thì $c\perp b$.`]],
vd: [{ d: T`Hình lập phương $ABCD.A'B'C'D'$. Tính góc giữa $A'B$ và $B'C'$, góc giữa $AC$ và $A'B$.`, g: [T`$B'C'/\!/ BC$ và $BC\perp(ABB'A')$ nên $BC\perp A'B$: góc $90^\circ$.`, T`$AC/\!/ A'C'$. Tam giác $A'BC'$ có ba cạnh là ba đường chéo mặt bằng nhau nên đều: góc $60^\circ$.`], k: T`$90^\circ$ và $60^\circ$` }],
dang: [
{ t: 'Góc trong hình lập phương', id: 'm22a', nb: 'Hai đường là cạnh hoặc đường chéo mặt.', c: ['Dời về chung một điểm.', T`Cạnh với đường chéo cùng mặt: $45^\circ$. Hai đường chéo ở hai mặt kề: $60^\circ$.`], d: T`Góc giữa $AB$ và $B'D'$.`, g: [T`$B'D'/\!/ BD$.`], k: T`$45^\circ$` },
{ t: 'Góc trong hình hộp chữ nhật', id: 'm22c', nb: 'Có ba kích thước.', c: ['Đưa về tam giác vuông.', 'Dùng tang.'], d: T`$AB=1$, $AA'=\sqrt3$. Góc giữa $AB'$ và $CD$.`, g: [T`$CD/\!/ AB$, $\tan\widehat{B'AB}=\sqrt3$.`], k: T`$60^\circ$` }],
loi: ['Lấy góc tù làm góc giữa hai đường thẳng.'],
ct: [['Dời song song', T`(a,b)=(a',b')`]] };

BAI[23] = { t: 'Đường thẳng vuông góc với mặt phẳng', mt: ['Chứng minh đường thẳng vuông góc với mặt phẳng', 'Dùng để chứng minh hai đường thẳng vuông góc'],
lt: [
['Dấu hiệu', T`$d$ vuông góc với **hai đường thẳng cắt nhau** nằm trong $(P)$ thì $d\perp(P)$. Khi đó $d$ vuông góc với **mọi** đường thẳng nằm trong $(P)$.` + HV('Đường thẳng vuông góc với mặt phẳng')],
['Liên hệ với song song', T`- $a/\!/ b$, $a\perp(P)$ thì $b\perp(P)$.
- Hai đường thẳng phân biệt cùng vuông góc với một mặt phẳng thì song song.
- Hai mặt phẳng phân biệt cùng vuông góc với một đường thẳng thì song song.`],
['Mô hình hay gặp', T`Chóp có $SA\perp$ đáy, đáy là hình chữ nhật:

- $BC\perp(SAB)$, $CD\perp(SAD)$;
- các tam giác $SAB$, $SAC$, $SAD$, $SBC$, $SCD$ đều vuông;
- thêm đáy là hình vuông thì $BD\perp(SAC)$.`]],
vd: [{ d: T`Chóp $S.ABC$ có $SA\perp(ABC)$, tam giác $ABC$ vuông tại $B$. Chứng minh tam giác $SBC$ vuông.`, g: [T`$BC\perp AB$ (giả thiết), $BC\perp SA$ (vì $SA\perp(ABC)$).`, T`Suy ra $BC\perp(SAB)$.`, T`$SB\subset(SAB)$ nên $BC\perp SB$.`], k: T`Tam giác $SBC$ vuông tại $B$` }],
dang: [
{ t: 'Tìm mặt phẳng vuông góc', id: 'm23a', nb: 'Hỏi đường thẳng vuông góc với mặt phẳng nào.', c: ['Tìm hai đường thẳng cắt nhau vuông góc với nó.', 'Mặt phẳng chứa hai đường đó là đáp án.'], d: T`$SA\perp(ABCD)$, đáy vuông. $CD$ vuông góc với mặt nào?`, g: [T`$CD\perp AD$, $CD\perp SA$.`], k: T`$(SAD)$` },
{ t: 'Tính độ dài', id: 'm23c', nb: 'Cần cạnh bên.', c: ['Dùng tam giác vuông nhờ quan hệ vuông góc.', 'Pythagore hai lần.'], d: T`$SA\perp(ABCD)$, $SA=2$, đáy hình chữ nhật $1\times2$. Tính $SC$.`, g: [T`$AC^2=5$, $SC^2=9$.`], k: T`$3$` }],
loi: ['Chỉ chứng minh vuông góc với một đường thẳng đã kết luận vuông góc với mặt phẳng.'],
ct: [['Dấu hiệu', T`d\perp a,\ d\perp b\Rightarrow d\perp(P)`]] };

BAI[24] = { t: 'Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng', mt: ['Tìm hình chiếu vuông góc', 'Tính góc giữa đường thẳng và mặt phẳng'],
lt: [
['Phép chiếu vuông góc', T`Chiếu theo phương vuông góc với $(P)$. Hình chiếu của $M$ là chân đường vuông góc $H$ kẻ từ $M$.

**Định lí ba đường vuông góc**: $b$ nằm trong $(P)$, $a'$ là hình chiếu của $a$ trên $(P)$ thì $b\perp a\Leftrightarrow b\perp a'$.` + HV('Định lí ba đường vuông góc')],
['Góc giữa đường thẳng và mặt phẳng', T`- $d\perp(P)$: góc bằng $90^\circ$.
- Không vuông góc: là góc giữa $d$ và **hình chiếu** $d'$ của nó.

Các bước: tìm giao điểm $O$ của $d$ với $(P)$; lấy $M$ trên $d$, tìm hình chiếu $H$; góc cần tìm là $\widehat{MOH}$.` + HV('Góc giữa đường thẳng và mặt phẳng')]],
vd: [{ d: T`Chóp $S.ABCD$ đáy hình vuông cạnh $a$, $SA\perp(ABCD)$, $SA=a\sqrt2$. Tính góc giữa $SC$ và đáy.`, g: [T`Hình chiếu của $SC$ trên đáy là $AC$.`, T`Góc cần tìm là $\widehat{SCA}$.`, T`$AC=a\sqrt2$, $\tan\widehat{SCA}=\frac{SA}{AC}=1$.`], k: T`$45^\circ$` }],
dang: [
{ t: 'Xác định góc', id: 'm24a', nb: 'Hỏi góc nào.', c: ['Tìm hình chiếu của đường thẳng.', 'Góc giữa đường thẳng và hình chiếu.'], d: T`$SA\perp(ABC)$. Góc giữa $SB$ và $(ABC)$ là góc nào?`, g: [T`Hình chiếu của $SB$ là $AB$.`], k: T`$\widehat{SBA}$` },
{ t: 'Tính góc', id: 'm24b', nb: 'Có độ dài các cạnh.', c: ['Xác định góc.', 'Dùng tang trong tam giác vuông.'], d: T`$SA=3$, $AB=4$. Tính góc giữa $SB$ và đáy (làm tròn đến độ).`, g: [T`$\tan=\frac34$.`], k: T`$37^\circ$` }],
loi: [T`Lấy góc $\widehat{ASC}$ (góc với $SA$) thay cho góc với hình chiếu.`],
ct: [['Góc', T`(d,(P))=(d,d')`]] };

BAI[25] = { t: 'Hai mặt phẳng vuông góc', mt: ['Chứng minh hai mặt phẳng vuông góc', 'Tính góc nhị diện', 'Biết các hình lăng trụ đứng, hình chóp đều'],
lt: [
['Dấu hiệu', T`$(Q)$ **chứa một đường thẳng vuông góc** với $(P)$ thì $(Q)\perp(P)$.

Tính chất: hai mặt phẳng vuông góc, đường thẳng nằm trong mặt này mà vuông góc với **giao tuyến** thì vuông góc với mặt kia. Hai mặt phẳng cắt nhau cùng vuông góc với $(P)$ thì giao tuyến vuông góc với $(P)$.` + HV('Hai mặt phẳng vuông góc')],
['Góc nhị diện', T`Từ điểm $O$ trên cạnh, kẻ hai tia vuông góc với cạnh, mỗi tia nằm trong một mặt. Góc giữa hai tia là **góc phẳng nhị diện**, số đo từ $0^\circ$ đến $180^\circ$. Kí hiệu $[S,BC,A]$: cạnh $BC$, hai mặt chứa $S$ và $A$.` + HV('Góc nhị diện')],
['Một số hình đặc biệt', T`- **Lăng trụ đứng**: cạnh bên vuông góc với đáy. Lăng trụ đều: lăng trụ đứng có đáy là đa giác đều.
- **Hình hộp chữ nhật**: đường chéo $\sqrt{a^2+b^2+c^2}$.
- **Hình chóp đều**: đáy là đa giác đều, các cạnh bên bằng nhau, chân đường cao là tâm của đáy.`]],
vd: [{ d: T`Chóp $S.ABCD$ đáy hình vuông cạnh $a$, $SA\perp(ABCD)$, $SA=a\sqrt3$. Tính số đo $[S,CD,A]$.`, g: [T`$CD\perp AD$, $CD\perp SA$ nên $CD\perp SD$.`, T`Góc phẳng nhị diện là $\widehat{SDA}$.`, T`$\tan\widehat{SDA}=\frac{SA}{AD}=\sqrt3$.`], k: T`$60^\circ$` }],
dang: [
{ t: 'Nhận ra hai mặt phẳng vuông góc', id: 'm25a', nb: T`Có $SA\perp$ đáy.`, c: ['Tìm đường thẳng nằm trong mặt này, vuông góc với mặt kia.'], d: T`$SA\perp(ABCD)$, đáy vuông. $(SBC)$ vuông góc với mặt bên nào?`, g: [T`$BC\perp(SAB)$.`], k: T`$(SAB)$` },
{ t: 'Góc nhị diện', id: 'm25b', nb: T`Kí hiệu $[S,BC,A]$.`, c: ['Tìm hai đường vuông góc với cạnh tại một điểm.', 'Tính góc bằng tam giác vuông.'], d: T`$SA\perp(ABCD)$, $SA=AB=2$, đáy vuông. Tính $[S,BC,A]$.`, g: [T`$\widehat{SBA}$, $\tan=1$.`], k: T`$45^\circ$` }],
loi: ['Nghĩ hai mặt phẳng vuông góc thì mọi đường thẳng của mặt này vuông góc với mặt kia.'],
ct: [['Dấu hiệu', T`d\subset(Q),\ d\perp(P)\Rightarrow(Q)\perp(P)`]] };

BAI[26] = { t: 'Khoảng cách', mt: ['Tính khoảng cách từ điểm đến mặt phẳng', 'Tính khoảng cách giữa hai đường thẳng chéo nhau'],
lt: [
['Từ điểm đến mặt phẳng', T`Là độ dài đoạn vuông góc kẻ từ điểm đến mặt phẳng.

Mô hình cơ bản: $SA\perp$ đáy, $BC\perp AB$. Kẻ $AH\perp SB$ thì $AH\perp(SBC)$ và $\frac1{AH^2}=\frac1{SA^2}+\frac1{AB^2}$.` + HV('Khoảng cách từ điểm đến mặt phẳng')],
['Đổi điểm', T`- $MN/\!/(P)$ thì $d(M,(P))=d(N,(P))$.
- $MN$ cắt $(P)$ tại $I$ thì $\frac{d(M,(P))}{d(N,(P))}=\frac{MI}{NI}$.

Thường đổi về chân đường cao cho dễ tính.`],
['Hai đường thẳng chéo nhau', T`Là độ dài **đoạn vuông góc chung**. Cách tính hay dùng: chọn $(P)$ chứa $b$ và song song với $a$, khi đó $d(a,b)=d(a,(P))$.` + HV('Khoảng cách giữa hai đường thẳng chéo nhau')]],
vd: [{ d: T`Chóp $S.ABCD$ đáy hình vuông cạnh $a$, $SA\perp(ABCD)$, $SA=a$. Tính $d(A,(SBC))$ và $d(AD,SB)$.`, g: [T`Kẻ $AH\perp SB$. $BC\perp(SAB)$ nên $BC\perp AH$, suy ra $AH\perp(SBC)$.`, T`$\frac1{AH^2}=\frac1{a^2}+\frac1{a^2}$, $AH=\frac{a\sqrt2}2$.`, T`$AD/\!/(SBC)$ nên $d(AD,SB)=d(A,(SBC))$.`], k: T`Cả hai bằng $\frac{a\sqrt2}2$` }],
dang: [
{ t: 'Từ chân đường cao đến mặt bên', id: 'm26a', nb: T`Hỏi $d(A,(SBC))$ với $SA\perp$ đáy.`, c: ['Kẻ đường cao trong tam giác vuông.', T`$AH=\frac{SA\cdot AB}{SB}$.`], d: T`$SA=6$, $AB=8$.`, g: [T`$\frac{6\cdot8}{10}$.`], k: T`$4{,}8$` },
{ t: 'Hai đường chéo nhau', id: 'm26e', nb: 'Hai đường không cùng nằm trong một mặt phẳng.', c: ['Tìm mặt phẳng chứa đường này, song song với đường kia.', 'Đưa về khoảng cách từ điểm đến mặt phẳng.'], d: T`$SA\perp(ABCD)$, $SA=3$, $AD=4$, đáy chữ nhật. Tính $d(AB,SC)$.`, g: [T`$AB/\!/(SCD)$.`, T`$\frac{3\cdot4}5$.`], k: T`$2{,}4$` }],
loi: [T`Lấy luôn $SA$ hoặc $AB$ làm khoảng cách từ $A$ đến $(SBC)$.`],
ct: [['Đường cao', T`\frac1{AH^2}=\frac1{SA^2}+\frac1{AB^2}`]] };

BAI[27] = { t: 'Thể tích', mt: ['Tính thể tích khối chóp, lăng trụ, hộp, chóp cụt', 'Giải bài toán thực tế'],
lt: [
['Các công thức', T`- Khối chóp: $V=\frac13Bh$.
- Khối lăng trụ: $V=Bh$. Khối hộp chữ nhật: $V=abc$.
- Khối chóp cụt đều: $V=\frac13h\left(S+S'+\sqrt{SS'}\right)$.

$B$ là diện tích đáy, $h$ là chiều cao (độ dài đoạn **vuông góc** với đáy).` + HV('Thể tích khối chóp') + HV('Thể tích khối chóp cụt')],
['Tìm chiều cao', T`- Cạnh bên vuông góc với đáy: chiều cao là cạnh đó.
- Mặt bên vuông góc với đáy: chiều cao là đường cao của mặt bên đó.
- Chóp đều: chiều cao nối đỉnh với tâm của đáy.`]],
vd: [{ d: T`Tính thể tích khối chóp tứ giác đều có tất cả các cạnh bằng $a$.`, g: [T`Đáy hình vuông: $B=a^2$.`, T`$O$ là tâm đáy: $OA=\frac{a\sqrt2}2$, $SO=\sqrt{a^2-\frac{a^2}2}=\frac{a\sqrt2}2$.`, T`$V=\frac13a^2\cdot\frac{a\sqrt2}2$.`], k: T`$\frac{a^3\sqrt2}6$` }],
dang: [
{ t: 'Khối chóp', id: 'm27a', nb: 'Biết đáy và chiều cao.', c: ['Tính diện tích đáy.', T`$V=\frac13Bh$.`], d: T`Đáy hình chữ nhật $3\times4$, chiều cao $5$.`, g: [T`$\frac13\cdot12\cdot5$.`], k: T`$20$` },
{ t: 'Chóp đều', id: 'm27c', nb: 'Các cạnh bên bằng nhau, đáy đều.', c: ['Kẻ đường cao tới tâm đáy.', 'Tính bằng Pythagore.'], d: T`Chóp tứ giác đều cạnh đáy $6$, khoảng cách từ đỉnh đến cạnh đáy là $5$.`, g: [T`$h=\sqrt{25-9}=4$.`, T`$\frac13\cdot36\cdot4$.`], k: T`$48$` },
{ t: 'Chóp cụt, thực tế', id: 'm27e', nb: 'Cái bục, chậu, bể nước.', c: ['Tính hai diện tích đáy.', 'Thay vào công thức, chú ý đơn vị.'], d: T`Hai đáy vuông cạnh $4$ và $2$, cao $3$.`, g: [T`$\frac13\cdot3(16+4+8)$.`], k: T`$28$` }],
loi: [T`Quên $\frac13$ của khối chóp.`, 'Lấy cạnh bên làm chiều cao khi nó không vuông góc với đáy.'],
ct: [['Chóp', T`V=\frac13Bh`], ['Lăng trụ', T`V=Bh`]] };

BAI[28] = { t: 'Biến cố hợp, biến cố giao, biến cố độc lập', mt: ['Mô tả biến cố hợp, giao', 'Nhận ra hai biến cố độc lập'],
lt: [
['Biến cố hợp, biến cố giao', T`- **Hợp** $A\cup B$: $A$ **hoặc** $B$ xảy ra (ít nhất một).
- **Giao** $AB$: $A$ **và** $B$ cùng xảy ra.

Xem biến cố là tập hợp các kết quả thuận lợi thì đó chính là phép hợp và phép giao.` + HV('Biến cố hợp, biến cố giao')],
['Biến cố độc lập', T`$A$ và $B$ **độc lập** nếu việc $A$ xảy ra hay không **không ảnh hưởng** đến xác suất xảy ra của $B$ và ngược lại.

$A$, $B$ độc lập thì các cặp $A$ và $\overline B$, $\overline A$ và $B$, $\overline A$ và $\overline B$ cũng độc lập.

Hai lần gieo khác nhau, hai người làm riêng, lấy **có trả lại**: độc lập. Lấy **không trả lại**: không độc lập.`]],
vd: [{ d: T`Gieo một con xúc xắc. $A$: "số chấm là số chẵn", $B$: "số chấm chia hết cho $3$". Viết $A\cup B$, $AB$.`, g: [T`$A=\{2;4;6\}$, $B=\{3;6\}$.`], k: T`$A\cup B=\{2;3;4;6\}$; $AB=\{6\}$` }],
dang: [
{ t: 'Dịch lời văn', id: 'm28b', nb: 'Có "ít nhất", "cả hai", "không ai".', c: [T`Ít nhất một: $A\cup B$.`, T`Cả hai: $AB$.`, T`Không có cái nào: $\overline A\,\overline B$.`], d: T`"Chỉ người thứ nhất trúng" viết thế nào?`, g: [T`$A$ xảy ra, $B$ không xảy ra.`], k: T`$A\overline B$` },
{ t: 'Đếm kết quả của biến cố hợp', id: 'm28c', nb: 'Số chia hết cho a hoặc b.', c: ['Đếm từng biến cố.', 'Trừ phần chung.'], d: T`Từ $1$ đến $30$, có bao nhiêu số chia hết cho $2$ hoặc $3$?`, g: [T`$15+10-5$.`], k: T`$20$` }],
loi: ['Lẫn độc lập với xung khắc. Xung khắc là không thể cùng xảy ra.'],
ct: [['Hợp', T`A\cup B`], ['Giao', T`AB`]] };

BAI[29] = { t: 'Công thức cộng xác suất', mt: ['Tính xác suất của biến cố hợp'],
lt: [
['Hai biến cố xung khắc', T`$A$, $B$ **xung khắc** khi không thể đồng thời xảy ra ($AB=\varnothing$). Khi đó $P(A\cup B)=P(A)+P(B)$.`],
['Trường hợp tổng quát', T`$P(A\cup B)=P(A)+P(B)-P(AB)$. Trừ $P(AB)$ vì phần chung đã được tính hai lần.

Ngược lại, biết $P(A\cup B)$ thì tính được $P(AB)=P(A)+P(B)-P(A\cup B)$.` + HV('Biến cố hợp, biến cố giao')]],
vd: [{ d: T`Lớp $40$ bạn: $18$ bạn thích Toán, $15$ bạn thích Văn, $7$ bạn thích cả hai. Chọn một bạn, tính xác suất bạn đó không thích môn nào trong hai môn.`, g: [T`$P(A\cup B)=\frac{18}{40}+\frac{15}{40}-\frac7{40}=\frac{26}{40}$.`, T`Biến cố đối: $1-\frac{26}{40}$.`], k: T`$\frac7{20}$` }],
dang: [
{ t: 'Dùng công thức', id: 'm29b', nb: T`Biết ba trong bốn xác suất.`, c: [T`Thay vào $P(A\cup B)=P(A)+P(B)-P(AB)$.`], d: T`$P(A)=0{,}6$, $P(B)=0{,}5$, $P(A\cup B)=0{,}8$. Tính $P(AB)$.`, g: [T`$0{,}6+0{,}5-0{,}8$.`], k: T`$0{,}3$` },
{ t: 'Bài toán lớp học', id: 'm29c', nb: 'Thích môn này, môn kia, cả hai.', c: ['Viết từng xác suất.', 'Cộng rồi trừ phần chung.'], d: T`$30$ bạn, $12$ thích bơi, $10$ thích chạy, $4$ thích cả hai. Xác suất thích ít nhất một.`, g: [T`$\frac{12+10-4}{30}$.`], k: T`$0{,}6$` }],
loi: ['Cộng hai xác suất khi hai biến cố không xung khắc.'],
ct: [['Cộng', T`P(A\cup B)=P(A)+P(B)-P(AB)`]] };

BAI[30] = { t: 'Công thức nhân xác suất cho hai biến cố độc lập', mt: ['Tính xác suất của biến cố giao', 'Kết hợp công thức cộng, nhân, biến cố đối'],
lt: [
['Công thức nhân', T`$A$, $B$ độc lập thì $P(AB)=P(A)\cdot P(B)$. Ngược lại nếu $P(AB)\ne P(A)P(B)$ thì $A$, $B$ không độc lập.`],
['Kết hợp các công thức', T`- **Ít nhất một**: $1-P(\overline A)P(\overline B)$.
- **Đúng một**: $P(A)P(\overline B)+P(\overline A)P(B)$.
- Nhiều bước: vẽ sơ đồ cây, nhân dọc nhánh, cộng các nhánh.` + HV('Công thức nhân xác suất')]],
vd: [{ d: T`Hai xạ thủ bắn độc lập, xác suất trúng là $0{,}8$ và $0{,}6$. Tính xác suất: a) cả hai trúng; b) đúng một người trúng; c) có ít nhất một người trúng.`, g: [T`a) $0{,}8\cdot0{,}6=0{,}48$.`, T`b) $0{,}8\cdot0{,}4+0{,}2\cdot0{,}6=0{,}44$.`, T`c) $1-0{,}2\cdot0{,}4=0{,}92$.`], k: T`$0{,}48$; $0{,}44$; $0{,}92$` }],
dang: [
{ t: 'Ít nhất một, đúng một', id: 'm30b', nb: 'Hai người, hai máy làm việc độc lập.', c: ['Ít nhất một: dùng biến cố đối.', 'Đúng một: chia hai trường hợp.'], d: T`Xác suất trúng $0{,}5$ và $0{,}4$. Tính xác suất ít nhất một người trúng.`, g: [T`$1-0{,}5\cdot0{,}6$.`], k: T`$0{,}7$` },
{ t: 'Số lần thử', id: 'm30e', nb: 'Hỏi phải thử ít nhất mấy lần.', c: [T`$1-(1-p)^n>q$.`, 'Thử các giá trị n hoặc dùng lôgarit.'], d: T`Mỗi lần trúng $0{,}5$. Cần mấy lần để xác suất có ít nhất một lần trúng lớn hơn $0{,}9$?`, g: [T`$0{,}5^n<0{,}1$.`, T`$0{,}5^3=0{,}125$, $0{,}5^4=0{,}0625$.`], k: T`$4$ lần` }],
loi: ['Nhân xác suất khi hai biến cố không độc lập, ví dụ lấy bi không trả lại.'],
ct: [['Nhân', T`P(AB)=P(A)P(B)`], ['Ít nhất một', T`1-P(\overline A)P(\overline B)`]] };

BAI[31] = { t: 'Định nghĩa và ý nghĩa của đạo hàm', mt: ['Tính đạo hàm bằng định nghĩa', 'Viết phương trình tiếp tuyến', 'Hiểu vận tốc tức thời'],
lt: [
['Định nghĩa', T`$f'(x_0)=\lim\limits_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}$ (nếu giới hạn tồn tại hữu hạn). Đạo hàm đo **tốc độ thay đổi** của hàm số tại $x_0$.`],
['Ý nghĩa hình học', T`$f'(x_0)$ là **hệ số góc của tiếp tuyến** của đồ thị tại $M(x_0;f(x_0))$.

Phương trình tiếp tuyến: $y=f'(x_0)(x-x_0)+f(x_0)$.` + HV('Ý nghĩa hình học của đạo hàm')],
['Ý nghĩa trong vật lí', T`Chuyển động $s=s(t)$ có vận tốc tức thời $v(t_0)=s'(t_0)$.`]],
vd: [{ d: T`Viết phương trình tiếp tuyến của đồ thị $y=x^2-3x$ tại điểm có hoành độ $x_0=2$.`, g: [T`$y_0=4-6=-2$.`, T`$y'=2x-3$, $y'(2)=1$.`, T`$y=1\cdot(x-2)-2$.`], k: T`$y=x-4$` }],
dang: [
{ t: 'Phương trình tiếp tuyến', id: 'm31b', nb: 'Biết hoành độ tiếp điểm.', c: [T`Tính $y_0$.`, T`Tính $y'(x_0)$.`, 'Thay vào công thức.'], d: T`$y=x^3$ tại $x_0=1$.`, g: [T`$y_0=1$, $y'(1)=3$.`], k: T`$y=3x-2$` },
{ t: 'Vận tốc tức thời', id: 'm31c', nb: T`Cho $s(t)$.`, c: [T`$v(t)=s'(t)$.`, 'Thay thời điểm.'], d: T`$s=2t^2+t$. Tính vận tốc tại $t=3$.`, g: [T`$v=4t+1$.`], k: T`$13$` }],
loi: [T`Lấy $y_0$ làm hệ số góc.`],
ct: [['Tiếp tuyến', T`y=f'(x_0)(x-x_0)+f(x_0)`]] };

BAI[32] = { t: 'Các quy tắc tính đạo hàm', mt: ['Thuộc bảng đạo hàm', 'Tính đạo hàm của tổng, tích, thương, hàm hợp'],
lt: [
['Bảng đạo hàm', T`- $(x^n)'=nx^{n-1}$; $(\sqrt x)'=\frac1{2\sqrt x}$; $\left(\frac1x\right)'=-\frac1{x^2}$; $(c)'=0$.
- $(\sin x)'=\cos x$; $(\cos x)'=-\sin x$; $(\tan x)'=\frac1{\cos^2x}$; $(\cot x)'=-\frac1{\sin^2x}$.
- $(e^x)'=e^x$; $(a^x)'=a^x\ln a$; $(\ln x)'=\frac1x$; $(\log_ax)'=\frac1{x\ln a}$.`],
['Quy tắc', T`- $(u\pm v)'=u'\pm v'$; $(ku)'=ku'$.
- $(uv)'=u'v+uv'$.
- $\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$.`],
['Đạo hàm của hàm hợp', T`Thay $x$ trong bảng bằng $u(x)$ thì **nhân thêm** $u'$: $(u^n)'=nu^{n-1}u'$, $(\sin u)'=u'\cos u$, $(e^u)'=u'e^u$, $(\ln u)'=\frac{u'}u$, $(\sqrt u)'=\frac{u'}{2\sqrt u}$.`]],
vd: [{ d: T`Tính đạo hàm của $y=x^2\sin x$ và $y=\ln(x^2+1)$.`, g: [T`$(x^2\sin x)'=2x\sin x+x^2\cos x$.`, T`$u=x^2+1$, $u'=2x$: $(\ln u)'=\frac{2x}{x^2+1}$.`], k: T`$2x\sin x+x^2\cos x$; $\frac{2x}{x^2+1}$` }],
dang: [
{ t: 'Đạo hàm của thương', id: 'm32c', nb: T`$y=\frac{ax+b}{cx+d}$.`, c: [T`Dùng quy tắc thương, kết quả $\frac{ad-bc}{(cx+d)^2}$.`, 'Thay số.'], d: T`$y=\frac{2x-1}{x+3}$. Tính $y'(-2)$.`, g: [T`$y'=\frac7{(x+3)^2}$.`], k: T`$7$` },
{ t: 'Hàm hợp', id: 'm32e', nb: T`$(ax+b)^n$, $\sin(ax+b)$, $e^{ax}$.`, c: [T`Đạo hàm phần ngoài, giữ $u$.`, T`Nhân với $u'$.`], d: T`$y=(3x-1)^4$.`, g: [T`$4(3x-1)^3\cdot3$.`], k: T`$12(3x-1)^3$` }],
loi: [T`Viết $(uv)'=u'v'$.`, T`Quên nhân $u'$ khi tính đạo hàm của hàm hợp.`],
ct: [['Tích', T`(uv)'=u'v+uv'`], ['Thương', T`\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}`], ['Hàm hợp', T`y'_x=y'_u\cdot u'_x`]] };

BAI[33] = { t: 'Đạo hàm cấp hai', mt: ['Tính đạo hàm cấp hai', 'Tính gia tốc tức thời'],
lt: [
['Định nghĩa', T`Đạo hàm của $y'$ gọi là đạo hàm cấp hai của $y$: $y''=(y')'$. Chỉ cần đạo hàm hai lần.`],
['Ý nghĩa', T`Chuyển động $s=s(t)$: vận tốc $v(t)=s'(t)$, **gia tốc** $a(t)=s''(t)=v'(t)$. Gia tốc cho biết vận tốc thay đổi nhanh hay chậm.`]],
vd: [{ d: T`Chất điểm chuyển động với $s(t)=t^3-6t^2+9t$ (mét). Tính gia tốc khi $t=3$ và thời điểm gia tốc bằng $0$.`, g: [T`$v(t)=3t^2-12t+9$.`, T`$a(t)=6t-12$.`, T`$a(3)=6$; $a(t)=0$ khi $t=2$.`], k: T`$6$ m/s²; $t=2$ giây` }],
dang: [
{ t: 'Tính đạo hàm cấp hai', id: 'm33a', nb: T`Hỏi $y''$.`, c: [T`Tính $y'$.`, 'Đạo hàm thêm một lần.'], d: T`$y=x^4-2x^2$.`, g: [T`$y'=4x^3-4x$.`], k: T`$12x^2-4$` },
{ t: 'Gia tốc', id: 'm33b', nb: T`Cho $s(t)$, hỏi gia tốc.`, c: [T`$a(t)=s''(t)$.`], d: T`$s=5t^2+2t$.`, g: [T`$v=10t+2$.`], k: T`$10$ m/s²` }],
loi: ['Nhầm gia tốc với vận tốc: chỉ đạo hàm một lần.'],
ct: [['Cấp hai', T`y''=(y')'`], ['Gia tốc', T`a(t)=s''(t)`]] };
