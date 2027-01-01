// Toán 11, bài 1 đến 17. Cùng khuôn với js/toan9/bai1.js
BAI[1] = { t: 'Giá trị lượng giác của góc lượng giác', mt: ['Đổi độ và radian, tính độ dài cung', 'Xác định dấu và tính các giá trị lượng giác', 'Dùng quan hệ giữa các góc liên quan đặc biệt'],
lt: [
['Góc lượng giác và radian', T`Góc lượng giác có **chiều quay**: ngược chiều kim đồng hồ là dương, cùng chiều là âm. Hai góc cùng tia đầu, tia cuối hơn kém nhau $k360^\circ$ (hay $k2\pi$).

Đổi đơn vị: $180^\circ=\pi$ rad. Cung có số đo $\alpha$ **rad** trên đường tròn bán kính $R$ dài $l=R\alpha$.` + HV('Độ dài cung tròn')],
['Đường tròn lượng giác', T`Tâm $O$, bán kính $1$. Điểm $M(x;y)$ biểu diễn góc $\alpha$ thì $\cos\alpha=x$, $\sin\alpha=y$.

Dấu của sin xem $M$ ở **trên hay dưới** trục hoành, dấu của côsin xem $M$ ở **bên phải hay bên trái** trục tung.` + HV('Đường tròn lượng giác') + HV('Dấu của các giá trị lượng giác')],
['Góc có liên quan đặc biệt', T`Câu nhớ: **cos đối, sin bù, phụ chéo, hơn kém $\pi$ thì tang, côtang**.

- Đối: $\cos(-\alpha)=\cos\alpha$, còn sin, tang, côtang đổi dấu.
- Bù: $\sin(\pi-\alpha)=\sin\alpha$, còn lại đổi dấu.
- Phụ: $\sin\left(\frac\pi2-\alpha\right)=\cos\alpha$, $\tan\left(\frac\pi2-\alpha\right)=\cot\alpha$.
- Hơn kém $\pi$: $\tan(\pi+\alpha)=\tan\alpha$, sin và côsin đổi dấu.` + HV('Góc có liên quan đặc biệt')]],
vd: [{ d: T`Cho $\cos\alpha=-\frac45$ với $\pi<\alpha<\frac{3\pi}2$. Tính $\sin\alpha$, $\tan\alpha$.`, g: [T`$\sin^2\alpha=1-\cos^2\alpha=1-\frac{16}{25}=\frac9{25}$.`, T`$\pi<\alpha<\frac{3\pi}2$ nên $\sin\alpha<0$: $\sin\alpha=-\frac35$.`, T`$\tan\alpha=\frac{\sin\alpha}{\cos\alpha}=\frac34$.`], k: T`$\sin\alpha=-\frac35$; $\tan\alpha=\frac34$` }],
dang: [
{ t: 'Tính giá trị còn lại', id: 'm1c', nb: 'Biết một giá trị và khoảng của góc.', c: [T`Dùng $\sin^2\alpha+\cos^2\alpha=1$.`, 'Xem góc phần tư để chọn dấu.'], d: T`$\sin\alpha=\frac5{13}$, $\frac\pi2<\alpha<\pi$. Tính $\cos\alpha$.`, g: [T`$\cos^2\alpha=\frac{144}{169}$, côsin âm.`], k: T`$-\frac{12}{13}$` },
{ t: 'Góc liên quan đặc biệt', id: 'm1f', nb: T`Có $-\alpha$, $\pi\pm\alpha$, $\frac\pi2-\alpha$.`, c: ['Xác định đối, bù, phụ hay hơn kém π.', 'Dùng câu nhớ.'], d: T`Rút gọn $\sin(\pi-x)+\cos\left(\frac\pi2-x\right)$.`, g: [T`$\sin x+\sin x$.`], k: T`$2\sin x$` },
{ t: 'Độ dài cung', id: 'm1e', nb: 'Biết bán kính và số đo cung.', c: ['Đổi độ ra radian.', T`$l=R\alpha$.`], d: T`Tính độ dài cung $60^\circ$, $R=9$.`, g: [T`$9\cdot\frac\pi3$.`], k: T`$3\pi$` }],
loi: ['Máy tính để nhầm chế độ độ và radian.', T`Dùng $l=R\alpha$ mà $\alpha$ còn tính bằng độ.`],
ct: [['Radian', T`180^\circ=\pi`], ['Cơ bản', T`\sin^2\alpha+\cos^2\alpha=1`]] };

BAI[2] = { t: 'Công thức lượng giác', mt: ['Dùng công thức cộng, nhân đôi', 'Biến đổi tích thành tổng, tổng thành tích'],
lt: [
['Công thức cộng', T`- $\cos(a-b)=\cos a\cos b+\sin a\sin b$.
- $\cos(a+b)=\cos a\cos b-\sin a\sin b$.
- $\sin(a\pm b)=\sin a\cos b\pm\cos a\sin b$.
- $\tan(a\pm b)=\frac{\tan a\pm\tan b}{1\mp\tan a\tan b}$.

Câu nhớ: "cos thì cos cos sin sin, sin thì sin cos cos sin; cos thì trái dấu, sin thì cùng dấu".`],
['Công thức nhân đôi', T`Cho $b=a$ trong công thức cộng:

- $\sin2a=2\sin a\cos a$.
- $\cos2a=\cos^2a-\sin^2a=2\cos^2a-1=1-2\sin^2a$.

Suy ra công thức hạ bậc: $\cos^2a=\frac{1+\cos2a}2$, $\sin^2a=\frac{1-\cos2a}2$.`],
['Tích thành tổng, tổng thành tích', T`- $\cos a\cos b=\frac12[\cos(a-b)+\cos(a+b)]$.
- $\cos u+\cos v=2\cos\frac{u+v}2\cos\frac{u-v}2$.
- $\sin u+\sin v=2\sin\frac{u+v}2\cos\frac{u-v}2$.`]],
vd: [{ d: T`Cho $\sin a=\frac35$, $0<a<\frac\pi2$. Tính $\sin2a$, $\cos2a$ và $\cos\left(a+\frac\pi3\right)$.`, g: [T`$a$ nhọn nên $\cos a=\sqrt{1-\frac9{25}}=\frac45$.`, T`$\sin2a=2\sin a\cos a=2\cdot\frac35\cdot\frac45=\frac{24}{25}$.`, T`$\cos2a=1-2\sin^2a=1-\frac{18}{25}=\frac7{25}$.`, T`$\cos\left(a+\frac\pi3\right)=\cos a\cos\frac\pi3-\sin a\sin\frac\pi3=\frac45\cdot\frac12-\frac35\cdot\frac{\sqrt3}2$.`], k: T`$\frac{24}{25}$; $\frac7{25}$; $\frac{4-3\sqrt3}{10}$` }],
dang: [
{ t: 'Công thức cộng', id: 'm2a', nb: T`Có tổng, hiệu hai góc.`, c: ['Chọn công thức sin hay cos.', 'Thay giá trị của góc đặc biệt.'], d: T`Tính $\sin15^\circ$.`, g: [T`$\sin(45^\circ-30^\circ)=\frac{\sqrt2}2\cdot\frac{\sqrt3}2-\frac{\sqrt2}2\cdot\frac12$.`], k: T`$\frac{\sqrt6-\sqrt2}4$` },
{ t: 'Nhân đôi', id: 'm2b', nb: T`Biết $\sin\alpha$ hoặc $\cos\alpha$, hỏi góc $2\alpha$.`, c: [T`Chọn dạng của $\cos2\alpha$ chỉ chứa giá trị đã biết.`], d: T`$\cos\alpha=\frac14$. Tính $\cos2\alpha$.`, g: [T`$2\cdot\frac1{16}-1$.`], k: T`$-\frac78$` }],
loi: [T`Viết $\sin(a+b)=\sin a+\sin b$.`, T`Viết $\sin2a=2\sin a$.`],
ct: [['Cộng', T`\cos(a\pm b)=\cos a\cos b\mp\sin a\sin b`], ['Nhân đôi', T`\cos2a=2\cos^2a-1=1-2\sin^2a`]] };

BAI[3] = { t: 'Hàm số lượng giác', mt: ['Tìm tập xác định, tập giá trị, chu kì', 'Đọc đồ thị, tìm giá trị lớn nhất, nhỏ nhất'],
lt: [
['Hàm số tuần hoàn, chẵn, lẻ', T`- **Tuần hoàn** chu kì $T$: $f(x+T)=f(x)$ với $T$ là số dương nhỏ nhất.
- **Chẵn**: $f(-x)=f(x)$, đồ thị đối xứng qua $Oy$.
- **Lẻ**: $f(-x)=-f(x)$, đồ thị đối xứng qua $O$.

$y=\cos x$ là hàm chẵn. $y=\sin x$, $y=\tan x$, $y=\cot x$ là hàm lẻ.`],
['Sin và côsin', T`Xác định với mọi $x$, tập giá trị $[-1;1]$, chu kì $2\pi$. Với $a\ne0$, $y=\sin ax$ và $y=\cos ax$ có chu kì $\frac{2\pi}{|a|}$.` + HV('Hàm số y = sin x') + HV('Hàm số y = cos x')],
['Tang và côtang', T`- $y=\tan x$: $x\ne\frac\pi2+k\pi$, chu kì $\pi$, tập giá trị $\mathbb R$.
- $y=\cot x$: $x\ne k\pi$, chu kì $\pi$, tập giá trị $\mathbb R$.` + HV('Hàm số y = tan x')]],
vd: [{ d: T`Tìm tập giá trị và chu kì của hàm số $y=2\sin3x-1$.`, g: [T`$-1\le\sin3x\le1$ nên $-2\le2\sin3x\le2$.`, T`Trừ $1$: $-3\le y\le1$.`, T`Chu kì $\frac{2\pi}3$.`], k: T`Tập giá trị $[-3;1]$, chu kì $\frac{2\pi}3$` }],
dang: [
{ t: 'Giá trị lớn nhất, nhỏ nhất', id: 'm3c', nb: T`$y=a\sin bx+c$ hoặc $y=a\cos bx+c$.`, c: [T`Viết $-1\le\sin bx\le1$.`, T`Nhân với $a$, cộng $c$.`], d: T`Tìm giá trị lớn nhất của $y=5-2\cos x$.`, g: [T`$\cos x\ge-1$ nên $-2\cos x\le2$.`], k: T`$7$` },
{ t: 'Tập xác định', id: 'm3a', nb: 'Có tang, côtang hoặc mẫu chứa sin, cos.', c: ['Viết điều kiện cho phần bên trong.', T`Giải ra $x$, chia cả chu kì.`], d: T`Tìm tập xác định của $y=\tan2x$.`, g: [T`$2x\ne\frac\pi2+k\pi$.`], k: T`$x\ne\frac\pi4+k\frac\pi2$` },
{ t: 'Bài toán thực tế', id: 'm3e', nb: 'Thủy triều, vòng quay.', c: [T`Dùng $-1\le\cos\le1$ hoặc thay thời điểm.`], d: T`$h=3\cos\frac{\pi t}6+10$. Tìm mực nước thấp nhất.`, g: [T`$10-3$.`], k: T`$7$` }],
loi: [T`Chia cho hệ số mà quên chia $k\pi$.`],
ct: [['Chu kì sin, cos', T`\frac{2\pi}{|a|}`], ['Chu kì tan, cot', T`\frac\pi{|a|}`]] };

BAI[4] = { t: 'Phương trình lượng giác cơ bản', mt: ['Giải phương trình sin, cos, tan, cot', 'Tìm nghiệm thỏa mãn điều kiện'],
lt: [
['Phương trình sin x = m', T`- $|m|>1$: vô nghiệm.
- $|m|\le1$: chọn $\alpha$ để $\sin\alpha=m$, nghiệm là $x=\alpha+k2\pi$ hoặc $x=\pi-\alpha+k2\pi$.` + HV('Phương trình sin x = m')],
['Phương trình cos x = m', T`$|m|\le1$: chọn $\alpha$ để $\cos\alpha=m$, nghiệm là $x=\pm\alpha+k2\pi$.` + HV('Phương trình cos x = m')],
['Phương trình tan x = m, cot x = m', T`Luôn có nghiệm: $x=\alpha+k\pi$.

Trong cùng một phương trình chỉ dùng **một đơn vị**: hoặc độ, hoặc radian.`]],
vd: [{ d: T`Giải phương trình $2\cos2x+1=0$.`, g: [T`$\cos2x=-\frac12=\cos\frac{2\pi}3$.`, T`$2x=\pm\frac{2\pi}3+k2\pi$.`, T`Chia cho $2$: $x=\pm\frac\pi3+k\pi$.`], k: T`$x=\pm\frac\pi3+k\pi$ $(k\in\mathbb Z)$` }],
dang: [
{ t: 'Giải phương trình cơ bản', id: 'm4a', nb: 'Một hàm lượng giác bằng một số.', c: ['Viết số đó thành giá trị của góc đặc biệt.', 'Dùng công thức nghiệm.'], d: T`Giải $\sin x=-\frac{\sqrt3}2$.`, g: [T`$=\sin\left(-\frac\pi3\right)$.`, T`$\pi+\frac\pi3=\frac{4\pi}3$.`], k: T`$x=-\frac\pi3+k2\pi$, $x=\frac{4\pi}3+k2\pi$` },
{ t: 'Đếm nghiệm', id: 'm4b', nb: 'Hỏi số nghiệm trên một khoảng.', c: ['Đếm số vòng.', 'Mỗi vòng có 2 giao điểm (trừ trường hợp đặc biệt).'], d: T`$\cos x=\frac13$ có mấy nghiệm trên $(0;4\pi)$?`, g: [T`Hai vòng, mỗi vòng $2$ nghiệm.`], k: T`$4$` }],
loi: [T`Thiếu họ nghiệm $\pi-\alpha$ của phương trình sin.`, T`Viết $30^\circ+k2\pi$, lẫn hai đơn vị.`],
ct: [['Sin', T`x=\alpha+k2\pi;\ x=\pi-\alpha+k2\pi`], ['Cos', T`x=\pm\alpha+k2\pi`], ['Tan', T`x=\alpha+k\pi`]] };

BAI[5] = { t: 'Dãy số', mt: ['Tính số hạng của dãy số', 'Xét tính tăng, giảm, bị chặn'],
lt: [
['Dãy số và cách cho', T`Dãy số $(u_n)$ là hàm số xác định trên tập số nguyên dương. Hai cách cho thường gặp:

- **Số hạng tổng quát**: $u_n=2n+1$, thay $n$ là tính được ngay.
- **Hệ thức truy hồi**: cho $u_1$ và cách tính $u_{n+1}$ theo $u_n$, phải tính lần lượt.`],
['Tăng, giảm, bị chặn', T`- Tăng: $u_{n+1}>u_n$ với mọi $n$. Giảm: $u_{n+1}<u_n$ với mọi $n$. Thường xét dấu của $u_{n+1}-u_n$.
- Bị chặn trên: có $M$ để $u_n\le M$. Bị chặn dưới: có $m$ để $u_n\ge m$. Bị chặn: cả hai.`]],
vd: [{ d: T`Xét tính tăng, giảm và bị chặn của dãy số $u_n=\frac{n}{n+1}$.`, g: [T`$u_n=1-\frac1{n+1}$.`, T`$n$ tăng thì $\frac1{n+1}$ giảm nên $u_n$ tăng.`, T`$0<u_n<1$ với mọi $n$.`], k: 'Dãy số tăng và bị chặn' }],
dang: [
{ t: 'Truy hồi', id: 'm5b', nb: T`Cho $u_1$ và công thức $u_{n+1}$.`, c: ['Tính lần lượt từng số hạng.'], d: T`$u_1=1$, $u_{n+1}=2u_n+3$. Tính $u_4$.`, g: [T`$u_2=5$, $u_3=13$.`], k: T`$29$` },
{ t: 'Tăng hay giảm', id: 'm5c', nb: 'Hỏi tính tăng, giảm.', c: [T`Xét $u_{n+1}-u_n$.`], d: T`$u_n=5-2n$.`, g: [T`$u_{n+1}-u_n=-2<0$.`], k: 'Giảm' }],
loi: ['Chỉ thử vài số hạng đầu rồi kết luận tăng hay giảm.'],
ct: [['Tăng', T`u_{n+1}>u_n`]] };

BAI[6] = { t: 'Cấp số cộng', mt: ['Tìm công sai, số hạng tổng quát', 'Tính tổng', 'Giải bài toán thực tế'],
lt: [
['Định nghĩa', T`Kể từ số hạng thứ hai, mỗi số hạng bằng số hạng ngay trước **cộng** một số không đổi $d$ (công sai): $u_{n+1}=u_n+d$.

Số hạng tổng quát: $u_n=u_1+(n-1)d$.` + HV('Cấp số cộng')],
['Tổng n số hạng đầu', T`$S_n=\frac{n(u_1+u_n)}2=\frac{n[2u_1+(n-1)d]}2$.`]],
vd: [{ d: T`Cấp số cộng có $u_3=7$, $u_8=22$. Tìm $u_1$, $d$ và $S_{20}$.`, g: [T`$u_8-u_3=5d=15$ nên $d=3$.`, T`$u_1=u_3-2d=1$.`, T`$S_{20}=\frac{20(2\cdot1+19\cdot3)}2=590$.`], k: T`$u_1=1$; $d=3$; $S_{20}=590$` }],
dang: [
{ t: 'Tìm số hạng', id: 'm6b', nb: T`Biết $u_1$, $d$.`, c: [T`$u_n=u_1+(n-1)d$.`], d: T`$u_1=5$, $d=-2$. Tính $u_{12}$.`, g: [T`$5+11\cdot(-2)$.`], k: T`$-17$` },
{ t: 'Tính tổng, bài thực tế', id: 'm6e', nb: 'Hàng ghế, tiền lương tăng đều.', c: [T`Xác định $u_1$, $d$, $n$.`, T`Hỏi một lần thì dùng $u_n$, hỏi tất cả thì dùng $S_n$.`], d: T`Rạp có $10$ hàng, hàng đầu $15$ ghế, mỗi hàng sau thêm $2$ ghế. Có bao nhiêu ghế?`, g: [T`$\frac{10(30+18)}2$.`], k: T`$240$` }],
loi: [T`Dùng $u_n=u_1+nd$.`],
ct: [['Số hạng', T`u_n=u_1+(n-1)d`], ['Tổng', T`S_n=\frac{n[2u_1+(n-1)d]}2`]] };

BAI[7] = { t: 'Cấp số nhân', mt: ['Tìm công bội, số hạng tổng quát', 'Tính tổng', 'Giải bài toán tăng trưởng'],
lt: [
['Định nghĩa', T`Kể từ số hạng thứ hai, mỗi số hạng bằng số hạng ngay trước **nhân** với một số không đổi $q$ (công bội): $u_{n+1}=u_n\cdot q$.

Số hạng tổng quát: $u_n=u_1\cdot q^{n-1}$.` + HV('Cấp số nhân')],
['Tổng n số hạng đầu', T`$S_n=\frac{u_1(1-q^n)}{1-q}$ với $q\ne1$. Nếu $q=1$ thì $S_n=nu_1$.

Tăng $p\%$ mỗi kì là nhân với $1+\frac p{100}$, giảm $p\%$ là nhân với $1-\frac p{100}$.`]],
vd: [{ d: T`Cấp số nhân có $u_2=6$, $u_5=48$. Tìm $u_1$, $q$ và $S_8$.`, g: [T`$\frac{u_5}{u_2}=q^3=8$ nên $q=2$.`, T`$u_1=\frac{u_2}q=3$.`, T`$S_8=\frac{3(1-2^8)}{1-2}=765$.`], k: T`$u_1=3$; $q=2$; $S_8=765$` }],
dang: [
{ t: 'Tìm số hạng', id: 'm7b', nb: T`Biết $u_1$, $q$.`, c: [T`$u_n=u_1q^{n-1}$.`], d: T`$u_1=5$, $q=-2$. Tính $u_5$.`, g: [T`$5\cdot(-2)^4$.`], k: T`$80$` },
{ t: 'Bài thực tế', id: 'm7e', nb: 'Nhân đôi, giảm theo phần trăm.', c: ['Tìm số lần nhân.', 'Nhân với lũy thừa của công bội.'], d: T`Xe $800$ triệu, mỗi năm giảm $10\%$. Sau $3$ năm còn bao nhiêu?`, g: [T`$800\cdot0{,}9^3$.`], k: T`$583{,}2$ triệu` }],
loi: [T`Dùng số mũ $n$ thay cho $n-1$.`, T`$q$ âm mà quên ngoặc: $(-2)^4=16$.`],
ct: [['Số hạng', T`u_n=u_1q^{n-1}`], ['Tổng', T`S_n=\frac{u_1(1-q^n)}{1-q}`]] };

BAI[8] = { t: 'Mẫu số liệu ghép nhóm', mt: ['Đọc và lập bảng tần số ghép nhóm', 'Tìm giá trị đại diện'],
lt: [
['Mẫu số liệu ghép nhóm', T`Số liệu được gom vào các nhóm $[a;b)$, gồm các giá trị $x$ với $a\le x<b$: **lấy đầu trái, không lấy đầu phải**.

- Độ dài nhóm: $b-a$.
- Cỡ mẫu $n$: tổng các tần số.
- Giá trị đại diện: $\frac{a+b}2$.`],
['Khi nào ghép nhóm?', T`Khi số liệu nhiều, gần như không lặp lại (chiều cao, thời gian…). Ghép nhóm giúp nhìn nhanh, đổi lại không còn biết chính xác từng số liệu.`]],
vd: [{ d: T`Thời gian tự học (phút) của $30$ bạn: $[0;30)$ có $4$, $[30;60)$ có $10$, $[60;90)$ có $12$, $[90;120)$ có $4$. Bao nhiêu phần trăm tự học từ $60$ phút trở lên?`, g: [T`$12+4=16$ bạn.`, T`$\frac{16}{30}\approx53{,}3\%$.`], k: T`Khoảng $53{,}3\%$` }],
dang: [
{ t: 'Đếm số liệu', id: 'm8c', nb: 'Hỏi có bao nhiêu số liệu từ một mốc.', c: ['Cộng tần số các nhóm thỏa mãn.'], d: T`Các nhóm $[0;10)$, $[10;20)$, $[20;30)$ có tần số $3$, $5$, $2$. Có bao nhiêu số liệu nhỏ hơn $20$?`, g: [T`$3+5$.`], k: T`$8$` }],
loi: ['Xếp số liệu bằng đầu phải vào nhóm đó.'],
ct: [['Đại diện', T`\frac{a+b}2`]] };

BAI[9] = { t: 'Các số đặc trưng đo xu thế trung tâm', mt: ['Tính số trung bình, trung vị, tứ phân vị, mốt của mẫu ghép nhóm'],
lt: [
['Số trung bình', T`Coi mỗi số liệu bằng giá trị đại diện của nhóm: $\overline x=\frac{m_1x_1+\dots+m_kx_k}n$.`],
['Trung vị và tứ phân vị', T`1. Tính $\frac n2$ (với $Q_1$ là $\frac n4$, với $Q_3$ là $\frac{3n}4$).
2. Cộng dồn tần số để tìm nhóm chứa nó: $[a_p;a_{p+1})$, tần số $m_p$.
3. $M_e=a_p+\frac{\frac n2-(m_1+\dots+m_{p-1})}{m_p}\cdot(a_{p+1}-a_p)$.` + HV('Trung vị của mẫu số liệu ghép nhóm')],
['Mốt', T`Nhóm chứa mốt là nhóm có tần số **lớn nhất** (các nhóm dài bằng nhau).

$M_o=a_j+\frac{m_j-m_{j-1}}{(m_j-m_{j-1})+(m_j-m_{j+1})}\cdot h$. Không có nhóm liền trước hoặc liền sau thì coi tần số đó bằng $0$.` + HV('Mốt của mẫu số liệu ghép nhóm')]],
vd: [{ d: T`Bảng: $[0;10)$: $5$; $[10;20)$: $8$; $[20;30)$: $12$; $[30;40)$: $5$. Tính trung bình, trung vị, mốt.`, g: [T`$n=30$. $\overline x=\frac{5\cdot5+8\cdot15+12\cdot25+5\cdot35}{30}=\frac{620}{30}\approx20{,}67$.`, T`$\frac n2=15$, cộng dồn $5;13;25$: nhóm $[20;30)$. $M_e=20+\frac{15-13}{12}\cdot10\approx21{,}67$.`, T`Nhóm chứa mốt $[20;30)$: $M_o=20+\frac{4}{4+7}\cdot10\approx23{,}64$.`], k: T`$20{,}67$; $21{,}67$; $23{,}64$` }],
dang: [
{ t: 'Trung vị, tứ phân vị', id: 'm9b', nb: 'Bảng ghép nhóm.', c: ['Tìm nhóm chứa bằng cách cộng dồn.', 'Thay vào công thức.'], d: T`$n=40$, nhóm chứa $Q_3$ là $[50;60)$, tần số $10$, trước đó có $25$. Tính $Q_3$.`, g: [T`$\frac{3n}4=30$.`, T`$50+\frac{30-25}{10}\cdot10$.`], k: T`$55$` },
{ t: 'Mốt', id: 'm9e', nb: 'Hỏi giá trị hay gặp nhất.', c: ['Tìm nhóm tần số lớn nhất.', 'Lấy hai hiệu với nhóm bên cạnh.'], d: T`Nhóm $[4;6)$ tần số $9$, bên cạnh là $5$ và $3$.`, g: [T`$4+\frac4{4+6}\cdot2$.`], k: T`$4{,}8$` }],
loi: ['Cộng dồn luôn cả nhóm chứa trung vị.', T`Nhân với tần số thay vì độ dài nhóm.`],
ct: [['Trung vị', T`M_e=a_p+\frac{\frac n2-(m_1+\dots+m_{p-1})}{m_p}h`], ['Mốt', T`M_o=a_j+\frac{m_j-m_{j-1}}{(m_j-m_{j-1})+(m_j-m_{j+1})}h`]] };

BAI[10] = { t: 'Đường thẳng và mặt phẳng trong không gian', mt: ['Biết các cách xác định mặt phẳng', 'Tìm giao tuyến, giao điểm'],
lt: [
['Cách xác định mặt phẳng', T`Một mặt phẳng được xác định khi biết:

- ba điểm không thẳng hàng;
- một đường thẳng và một điểm nằm ngoài nó;
- hai đường thẳng cắt nhau;
- hai đường thẳng song song.`],
['Tìm giao tuyến', T`Giao tuyến là đường thẳng chung của hai mặt phẳng. Cách tìm: chỉ ra **hai điểm chung** rồi nối lại. Điểm chung thứ hai thường là giao của hai đường thẳng nằm trong hai mặt phẳng.` + HV('Giao tuyến của hai mặt phẳng')],
['Hình chóp, hình tứ diện', T`Hình chóp $S.A_1A_2\dots A_n$ có đỉnh $S$, đáy là đa giác, $n$ mặt bên là tam giác. Hình chóp tam giác còn gọi là hình tứ diện, có $4$ mặt, $6$ cạnh.

Khi vẽ: đường nhìn thấy vẽ nét liền, đường bị che vẽ nét đứt.`]],
vd: [{ d: T`Cho hình chóp $S.ABCD$ có $AB$ cắt $CD$ tại $E$. Tìm giao tuyến của $(SAB)$ và $(SCD)$.`, g: [T`$S$ là điểm chung thứ nhất.`, T`$E\in AB\subset(SAB)$ và $E\in CD\subset(SCD)$ nên $E$ là điểm chung thứ hai.`], k: T`$SE$` }],
dang: [
{ t: 'Tìm giao tuyến', id: 'm10b', nb: 'Hỏi giao tuyến của hai mặt phẳng.', c: ['Tìm điểm chung có sẵn trong tên hai mặt phẳng.', 'Tìm điểm chung thứ hai từ hai đường thẳng cắt nhau.'], d: T`Chóp $S.ABCD$. Tìm $(SAB)\cap(SBC)$.`, g: [T`$S$ và $B$ đều thuộc cả hai.`], k: T`$SB$` }],
loi: ['Lấy giao của hai đường thẳng không cùng nằm trong một mặt phẳng. Trên hình vẽ có vẻ cắt nhau nhưng thật ra chéo nhau.'],
ct: [['Giao tuyến', T`A,B\in(P)\cap(Q)\Rightarrow(P)\cap(Q)=AB`]] };

BAI[11] = { t: 'Hai đường thẳng song song', mt: ['Phân biệt song song, cắt nhau, chéo nhau', 'Chứng minh hai đường thẳng song song'],
lt: [
['Vị trí tương đối', T`- **Đồng phẳng**: cắt nhau, song song hoặc trùng nhau.
- **Không đồng phẳng**: chéo nhau.

Hai đường thẳng không có điểm chung thì **chưa chắc** song song, có thể chéo nhau.` + HV('Hai đường thẳng trong không gian')],
['Cách chứng minh song song', T`- Dùng đường trung bình, định lí Thalès, hình bình hành trong một mặt phẳng.
- Cùng song song với đường thẳng thứ ba.
- Định lí ba giao tuyến: ba mặt phẳng đôi một cắt nhau theo ba giao tuyến phân biệt thì ba giao tuyến đồng quy hoặc đôi một song song. Hệ quả: hai mặt phẳng lần lượt chứa hai đường thẳng song song thì giao tuyến (nếu có) song song với hai đường thẳng đó hoặc trùng với một trong hai.`]],
vd: [{ d: T`Chóp $S.ABCD$ có đáy là hình bình hành. Tìm giao tuyến của $(SAB)$ và $(SCD)$.`, g: [T`$S$ là điểm chung.`, T`$AB/\!/ CD$, $AB\subset(SAB)$, $CD\subset(SCD)$.`, T`Theo hệ quả, giao tuyến đi qua $S$ và song song với $AB$.`], k: T`Đường thẳng qua $S$, song song với $AB$` }],
dang: [
{ t: 'Đường trung bình', id: 'm11b', nb: 'Có trung điểm của hai cạnh bên.', c: ['Tìm tam giác chứa hai trung điểm.', 'Dùng đường trung bình.'], d: T`Tứ diện $ABCD$, $M$, $N$ là trung điểm của $AB$, $AC$. $MN$ song song với đường nào?`, g: [T`Đường trung bình của tam giác $ABC$.`], k: T`$BC$` },
{ t: 'Tính độ dài', id: 'm11c', nb: 'Hai điểm chia hai cạnh theo cùng tỉ số.', c: ['Dùng định lí Thalès.'], d: T`$\frac{SM}{SA}=\frac{SN}{SB}=\frac13$, $AB=12$. Tính $MN$.`, g: [T`$\frac13\cdot12$.`], k: T`$4$` }],
loi: ['Thấy hai đường thẳng không cắt nhau trên hình đã kết luận song song.'],
ct: [['Bắc cầu', T`a/\!/ c,\ b/\!/ c\Rightarrow a/\!/ b`]] };

BAI[12] = { t: 'Đường thẳng và mặt phẳng song song', mt: ['Chứng minh đường thẳng song song với mặt phẳng', 'Dùng tính chất để tìm giao tuyến'],
lt: [
['Dấu hiệu', T`$a$ **không nằm trong** $(P)$ và song song với một đường thẳng $b$ nằm trong $(P)$ thì $a/\!/(P)$.

Muốn chứng minh: tìm trong $(P)$ một đường thẳng song song với $a$.` + HV('Đường thẳng song song với mặt phẳng')],
['Tính chất', T`- $a/\!/(P)$, mặt phẳng $(Q)$ chứa $a$ và cắt $(P)$ theo giao tuyến $b$ thì $a/\!/ b$.
- Hai mặt phẳng cắt nhau cùng song song với $a$ thì giao tuyến song song với $a$.`]],
vd: [{ d: T`Chóp $S.ABCD$ đáy hình bình hành tâm $O$, $M$ là trung điểm của $SC$. Chứng minh $SA/\!/(MBD)$.`, g: [T`$O$ là trung điểm của $AC$, $M$ là trung điểm của $SC$ nên $OM/\!/ SA$.`, T`$OM\subset(MBD)$, $SA\not\subset(MBD)$.`], k: T`$SA/\!/(MBD)$` }],
dang: [
{ t: 'Chứng minh, nhận ra song song', id: 'm12a', nb: 'Hỏi đường thẳng song song với mặt phẳng nào.', c: ['Tìm đường thẳng song song với nó.', 'Kiểm tra đường đó nằm trong mặt phẳng, còn đường đã cho thì không.'], d: T`Chóp $S.ABCD$ đáy hình bình hành. $AD$ song song với mặt bên nào?`, g: [T`$AD/\!/ BC$, $BC\subset(SBC)$.`], k: T`$(SBC)$` },
{ t: 'Tính độ dài giao tuyến', id: 'm12c', nb: 'Mặt phẳng chứa một đường và cắt mặt khác.', c: ['Chỉ ra giao tuyến song song với đường đã cho.', 'Dùng Thalès.'], d: T`Mặt phẳng chứa $CD$ cắt $SA$, $SB$ tại trung điểm $M$ và $N$, $AB=8$. Tính $MN$.`, g: [T`$MN/\!/ AB$.`], k: T`$4$` }],
loi: [T`Quên điều kiện $a$ không nằm trong $(P)$.`],
ct: [['Dấu hiệu', T`a/\!/ b,\ b\subset(P),\ a\not\subset(P)\Rightarrow a/\!/(P)`]] };

BAI[13] = { t: 'Hai mặt phẳng song song', mt: ['Chứng minh hai mặt phẳng song song', 'Dùng định lí Thalès', 'Biết hình lăng trụ, hình hộp'],
lt: [
['Dấu hiệu', T`$(P)$ chứa **hai đường thẳng cắt nhau** cùng song song với $(Q)$ thì $(P)/\!/(Q)$.` + HV('Hai mặt phẳng song song')],
['Tính chất và định lí Thalès', T`- Một mặt phẳng cắt hai mặt phẳng song song theo hai giao tuyến song song.
- **Thalès**: ba mặt phẳng đôi một song song chắn trên hai cát tuyến bất kì các đoạn thẳng tương ứng tỉ lệ.` + HV('Định lí Thalès trong không gian')],
['Hình lăng trụ, hình hộp', T`Lăng trụ có hai đáy nằm trong hai mặt phẳng song song, các cạnh bên song song và bằng nhau, mặt bên là hình bình hành. Lăng trụ có đáy là hình bình hành gọi là **hình hộp**.` + HV('Hình lăng trụ, hình hộp')]],
vd: [{ d: T`Chóp $S.ABCD$ đáy hình bình hành tâm $O$. $M$, $N$ là trung điểm của $SA$, $SD$. Chứng minh $(OMN)/\!/(SBC)$.`, g: [T`$MN/\!/ AD/\!/ BC$ nên $MN/\!/(SBC)$.`, T`$OM$ là đường trung bình của tam giác $SAC$ nên $OM/\!/ SC$, suy ra $OM/\!/(SBC)$.`, T`$MN$ và $OM$ cắt nhau tại $M$.`], k: T`$(OMN)/\!/(SBC)$` }],
dang: [
{ t: 'Nhận ra hai mặt phẳng song song', id: 'm13b', nb: 'Mặt phẳng qua ba trung điểm.', c: ['Tìm hai đường trung bình cắt nhau.', 'Xem chúng cùng song song với mặt nào.'], d: T`Tứ diện $SABC$, $M$, $N$, $P$ là trung điểm của $SA$, $SB$, $SC$.`, g: [T`$MN/\!/ AB$, $NP/\!/ BC$.`], k: T`$(MNP)/\!/(ABC)$` },
{ t: 'Thiết diện song song với đáy', id: 'm13e', nb: T`Biết tỉ số $\frac{SM}{SA}$ và diện tích đáy.`, c: ['Thiết diện đồng dạng với đáy.', 'Diện tích nhân với bình phương tỉ số.'], d: T`$SM=\frac12SA$, diện tích đáy $20$.`, g: [T`$\left(\frac12\right)^2\cdot20$.`], k: T`$5$` }],
loi: ['Chỉ ra hai đường thẳng song song với nhau (không cắt nhau) rồi kết luận hai mặt phẳng song song.'],
ct: [['Thalès', T`\frac{AB}{A'B'}=\frac{BC}{B'C'}`]] };

BAI[14] = { t: 'Phép chiếu song song', mt: ['Biết các tính chất của phép chiếu song song', 'Vẽ hình biểu diễn'],
lt: [
['Phép chiếu song song', T`Cho mặt phẳng $(P)$ và phương $l$ cắt $(P)$. Qua mỗi điểm $M$ kẻ đường thẳng song song với $l$, cắt $(P)$ tại $M'$. $M'$ là hình chiếu song song của $M$.` + HV('Phép chiếu song song')],
['Tính chất', T`- Ba điểm thẳng hàng biến thành ba điểm thẳng hàng, giữ nguyên thứ tự.
- Hai đường thẳng song song biến thành hai đường thẳng song song hoặc trùng nhau.
- Giữ nguyên tỉ số độ dài của hai đoạn thẳng nằm trên cùng một đường thẳng hoặc trên hai đường thẳng song song.

**Không giữ** độ dài và số đo góc.`],
['Hình biểu diễn', T`- Hình bình hành, hình chữ nhật, hình thoi, hình vuông: vẽ thành hình bình hành.
- Mọi loại tam giác: vẽ thành một tam giác tùy ý.
- Hình thang: vẽ thành hình thang giữ tỉ số hai đáy.
- Hình tròn: vẽ thành hình elip.`]],
vd: [{ d: T`Tam giác $ABC$ có trọng tâm $G$. Hình chiếu song song của tam giác là tam giác $A'B'C'$. Hình chiếu $G'$ của $G$ là điểm gì?`, g: [T`$M$ là trung điểm của $BC$ thì $M'$ là trung điểm của $B'C'$.`, T`$G$ thuộc $AM$, $AG=\frac23AM$ nên $A'G'=\frac23A'M'$.`], k: T`Trọng tâm của tam giác $A'B'C'$` }],
dang: [
{ t: 'Tính theo tỉ số', id: 'm14c', nb: 'Biết độ dài một hình chiếu.', c: ['Viết tỉ số được giữ nguyên.'], d: T`$AM=2$, $MB=6$, $A'M'=3$. Tính $M'B'$.`, g: [T`$\frac{3}{M'B'}=\frac26$.`], k: T`$9$` }],
loi: ['Nghĩ hình chiếu của hình vuông luôn là hình vuông.'],
ct: [['Tỉ số', T`\frac{A'M'}{M'B'}=\frac{AM}{MB}`]] };

BAI[15] = { t: 'Giới hạn của dãy số', mt: ['Tính giới hạn hữu hạn, vô cực của dãy số', 'Tính tổng của cấp số nhân lùi vô hạn'],
lt: [
['Giới hạn cơ bản', T`- $\lim\frac1{n^k}=0$ ($k$ nguyên dương); $\lim q^n=0$ nếu $|q|<1$.
- $\lim n^k=+\infty$; $\lim q^n=+\infty$ nếu $q>1$.`],
['Cách tính', T`- **Phân thức theo $n$**: chia tử và mẫu cho lũy thừa cao nhất của $n$ ở mẫu.
- **Có lũy thừa $a^n$**: chia cho lũy thừa có cơ số lớn nhất.
- **Có căn, dạng $\infty-\infty$**: nhân liên hợp.`],
['Tổng của cấp số nhân lùi vô hạn', T`$|q|<1$ thì $S=u_1+u_2+\dots=\frac{u_1}{1-q}$. Dùng để đổi số thập phân vô hạn tuần hoàn ra phân số.` + HV('Tổng cấp số nhân lùi vô hạn')]],
vd: [{ d: T`Tính $\lim\frac{2n^2-3n+1}{n^2+5}$ và đổi $0{,}(3)$ ra phân số.`, g: [T`Chia cho $n^2$: $\frac{2-\frac3n+\frac1{n^2}}{1+\frac5{n^2}}$ có giới hạn $2$.`, T`$0{,}(3)=0{,}3+0{,}03+\dots$, $u_1=0{,}3$, $q=0{,}1$.`, T`$S=\frac{0{,}3}{1-0{,}1}=\frac13$.`], k: T`$2$ và $\frac13$` }],
dang: [
{ t: 'Phân thức', id: 'm15a', nb: 'Tử và mẫu là đa thức của n.', c: ['So bậc của tử và mẫu.', 'Bậc bằng nhau: tỉ số hai hệ số cao nhất. Bậc tử nhỏ hơn: 0. Bậc tử lớn hơn: vô cực.'], d: T`$\lim\frac{5n-1}{n^2+2}$.`, g: [T`Bậc tử nhỏ hơn bậc mẫu.`], k: T`$0$` },
{ t: 'Nhân liên hợp', id: 'm15f', nb: T`$\sqrt{n^2+an}-n$.`, c: ['Nhân và chia biểu thức liên hợp.', T`Chia tử và mẫu cho $n$.`], d: T`$\lim(\sqrt{n^2+4n}-n)$.`, g: [T`$\frac{4n}{\sqrt{n^2+4n}+n}$.`], k: T`$2$` },
{ t: 'Tổng vô hạn', id: 'm15c', nb: 'Các số hạng giảm dần theo cùng một tỉ số.', c: [T`Tìm $u_1$, $q$.`, T`$S=\frac{u_1}{1-q}$.`], d: T`$9+3+1+\frac13+\dots$`, g: [T`$\frac9{1-\frac13}$.`], k: T`$13{,}5$` }],
loi: [T`Cho $\infty-\infty=0$.`],
ct: [['Tổng vô hạn', T`S=\frac{u_1}{1-q}`]] };

BAI[16] = { t: 'Giới hạn của hàm số', mt: ['Tính giới hạn tại một điểm, một bên, tại vô cực', T`Khử dạng $\frac00$`],
lt: [
['Giới hạn tại một điểm', T`$\lim\limits_{x\to x_0}f(x)=L$: khi $x$ càng gần $x_0$ (mà khác $x_0$) thì $f(x)$ càng gần $L$.

Giới hạn tồn tại khi hai giới hạn **bên trái và bên phải** tồn tại và bằng nhau.` + HV('Giới hạn của hàm số')],
['Cách tính', T`- Hàm xác định tại $x_0$: thay trực tiếp.
- Dạng $\frac00$: phân tích thành nhân tử hoặc nhân liên hợp rồi rút gọn.
- Dạng $\frac L0$ với $L\ne0$: kết quả là vô cực, xét dấu của tử và mẫu.
- $x\to\pm\infty$: chia cho lũy thừa cao nhất. Chú ý $\sqrt{x^2}=-x$ khi $x\to-\infty$.`]],
vd: [{ d: T`Tính $\lim\limits_{x\to3}\frac{x^2-9}{x^2-4x+3}$ và $\lim\limits_{x\to1^+}\frac{x-5}{x-1}$.`, g: [T`$\frac{(x-3)(x+3)}{(x-3)(x-1)}=\frac{x+3}{x-1}$, thay $x=3$ được $3$.`, T`Khi $x\to1^+$: tử dần tới $-4<0$, mẫu dần tới $0$ và dương.`], k: T`$3$ và $-\infty$` }],
dang: [
{ t: 'Dạng 0/0', id: 'm16b', nb: 'Thay vào thấy cả tử và mẫu bằng 0.', c: ['Phân tích thành nhân tử.', 'Rút gọn rồi thay số.'], d: T`$\lim\limits_{x\to2}\frac{x^2-5x+6}{x-2}$.`, g: [T`$x-3$.`], k: T`$-1$` },
{ t: 'Giới hạn một bên', id: 'm16c', nb: T`$x\to a^+$ hoặc $x\to a^-$, mẫu dần tới $0$.`, c: ['Tính giới hạn của tử.', 'Xét dấu của mẫu.'], d: T`$\lim\limits_{x\to2^-}\frac{3}{x-2}$.`, g: [T`Mẫu âm.`], k: T`$-\infty$` },
{ t: 'Giới hạn tại vô cực', id: 'm16e', nb: T`$x\to\pm\infty$.`, c: [T`Chia cho lũy thừa cao nhất.`, T`$x\to-\infty$ thì $|x|=-x$.`], d: T`$\lim\limits_{x\to-\infty}\frac{\sqrt{4x^2+1}}{x}$.`, g: [T`$\frac{-x\sqrt{4+\frac1{x^2}}}x$.`], k: T`$-2$` }],
loi: [T`Khi $x\to-\infty$ vẫn viết $\sqrt{x^2}=x$.`],
ct: [['Tồn tại giới hạn', T`\lim\limits_{x\to x_0^-}f(x)=\lim\limits_{x\to x_0^+}f(x)`]] };

BAI[17] = { t: 'Hàm số liên tục', mt: ['Xét tính liên tục tại một điểm, trên khoảng', 'Chứng minh phương trình có nghiệm'],
lt: [
['Liên tục tại một điểm', T`$f$ liên tục tại $x_0$ khi $\lim\limits_{x\to x_0}f(x)=f(x_0)$. Không liên tục thì gọi là **gián đoạn** tại $x_0$.` + HV('Hàm số liên tục')],
['Liên tục trên khoảng', T`Đa thức, $\sin x$, $\cos x$ liên tục trên $\mathbb R$. Phân thức, căn thức, $\tan x$, $\cot x$ liên tục trên từng khoảng của tập xác định.`],
['Phương trình có nghiệm', T`$f$ liên tục trên $[a;b]$ và $f(a)\cdot f(b)<0$ thì phương trình $f(x)=0$ có **ít nhất một nghiệm** thuộc $(a;b)$.` + HV('Phương trình có nghiệm trên khoảng (a; b)')]],
vd: [{ d: T`Tìm $m$ để $f(x)=\begin{cases}\frac{x^2-1}{x-1}&\text{nếu }x\ne1\\m+3&\text{nếu }x=1\end{cases}$ liên tục tại $x=1$.`, g: [T`$\lim\limits_{x\to1}f(x)=\lim\limits_{x\to1}(x+1)=2$.`, T`$f(1)=m+3$.`, T`Liên tục khi $m+3=2$.`], k: T`$m=-1$` }],
dang: [
{ t: 'Tìm m để liên tục', id: 'm17b', nb: T`Hàm cho bởi hai công thức, có $m$.`, c: ['Tính giới hạn tại điểm đó.', 'Cho bằng giá trị của hàm số.'], d: T`$f(x)=2x$ nếu $x\ge1$, $f(x)=x+m$ nếu $x<1$. Tìm $m$.`, g: [T`$2=1+m$.`], k: T`$m=1$` },
{ t: 'Khoảng chứa nghiệm', id: 'm17c', nb: 'Hỏi phương trình có nghiệm trong khoảng nào.', c: ['Tính giá trị ở hai đầu.', 'Trái dấu thì có nghiệm.'], d: T`$x^3-3=0$ có nghiệm thuộc $(1;2)$ không?`, g: [T`$f(1)=-2$, $f(2)=5$.`], k: 'Có' }],
loi: ['Thấy hai đầu cùng dấu đã kết luận vô nghiệm. Cùng dấu thì chưa kết luận được gì.'],
ct: [['Liên tục', T`\lim\limits_{x\to x_0}f(x)=f(x_0)`]] };
