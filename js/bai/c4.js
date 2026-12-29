// Chương 4
BAI[11] = { t: 'Nguyên hàm', mt: ['Hiểu nguyên hàm là phép làm ngược của đạo hàm', 'Thuộc bảng nguyên hàm cơ bản', 'Tìm nguyên hàm thỏa điều kiện cho trước'],
lt: [
['Nguyên hàm là gì?', T`$F(x)$ là một nguyên hàm của $f(x)$ trên $K$ nếu $F'(x)=f(x)$ với mọi $x\in K$.

Ví dụ $(x^3)'=3x^2$ nên $x^3$ là một nguyên hàm của $3x^2$. Nhưng $x^3+1$ và $x^3-7$ cũng vậy, vì hằng số có đạo hàm bằng $0$. Do đó họ tất cả các nguyên hàm là $$\int f(x)dx=F(x)+C$$`],
['Bảng nguyên hàm cần thuộc', T`<div class="bang2">$\int 0\,dx=C$|$\int 1\,dx=x+C$|$\int x^\alpha dx=\frac{x^{\alpha+1}}{\alpha+1}+C\ (\alpha\neq-1)$|$\int\frac1x dx=\ln|x|+C$|$\int e^xdx=e^x+C$|$\int a^xdx=\frac{a^x}{\ln a}+C\ (0<a\ne1)$|$\int\cos x\,dx=\sin x+C$|$\int\sin x\,dx=-\cos x+C$|$\int\frac{1}{\cos^2x}dx=\tan x+C$|$\int\frac{1}{\sin^2x}dx=-\cot x+C$</div>`],
['Tính chất', T`- $\int kf(x)dx=k\int f(x)dx$ ($k\neq0$): đưa hằng số ra ngoài.
- $\int[f(x)\pm g(x)]dx=\int f(x)dx\pm\int g(x)dx$: tách tổng, hiệu.

**Không có** quy tắc tương tự cho tích và thương. Gặp tích thì nhân ra, gặp thương thì chia ra trước.`]],
vd: [{ d: T`Tìm $\int\left(6x^2-\frac3x+2\sin x\right)dx$.`, g: [T`Tách thành ba phần: $6\int x^2dx-3\int\frac1xdx+2\int\sin x\,dx$.`, T`$=6\cdot\frac{x^3}{3}-3\ln|x|+2(-\cos x)+C$.`], k: T`$2x^3-3\ln|x|-2\cos x+C$` },
{ d: T`Tìm nguyên hàm $F(x)$ của $f(x)=4x-3$ biết $F(1)=5$.`, g: [T`$F(x)=2x^2-3x+C$.`, T`$F(1)=2-3+C=5\Rightarrow C=6$.`], k: T`$F(x)=2x^2-3x+6$` }],
dang: [
{ t: 'Nguyên hàm đa thức và hàm cơ bản', id: 'c11a', nb: 'Hàm số là tổng của các hàm trong bảng.', c: ['Tách từng số hạng.', 'Áp dụng bảng, cộng một chữ C ở cuối.', 'Đạo hàm lại để kiểm tra.'], d: T`Tìm $\int(8x^3-6x+5)dx$.`, g: [T`$8\cdot\frac{x^4}{4}-6\cdot\frac{x^2}{2}+5x$.`], k: T`$2x^4-3x^2+5x+C$` },
{ t: 'Đưa về lũy thừa rồi mới tính', id: 'c11c', nb: T`Có căn, có $x$ dưới mẫu, có tích hoặc thương.`, c: [T`$\sqrt x=x^{\frac12}$, $\frac1{x^n}=x^{-n}$.`, 'Nhân ngoặc hoặc chia từng số hạng cho mẫu.', 'Dùng công thức lũy thừa.'], d: T`Tìm $\int\frac{x^3+2}{x^2}dx$ (với $x\neq0$).`, g: [T`$=\int(x+2x^{-2})dx$.`, T`$=\frac{x^2}{2}+2\cdot\frac{x^{-1}}{-1}+C$.`], k: T`$\frac{x^2}{2}-\frac2x+C$` },
{ t: 'Tìm hằng số C theo điều kiện', id: 'c11e', nb: T`Đề cho thêm $F(x_0)=y_0$.`, c: [T`Tìm họ nguyên hàm có chữ $C$.`, T`Thay $x_0$, $y_0$ để tính $C$.`], d: T`$F'(x)=e^x+2x$, $F(0)=3$. Tìm $F(x)$.`, g: [T`$F(x)=e^x+x^2+C$, $F(0)=1+C=3$.`], k: T`$F(x)=e^x+x^2+2$` },
{ t: 'Bài toán thực tế: biết tốc độ, tìm đại lượng', id: 'c11f', nb: 'Cho vận tốc hoặc tốc độ tăng, hỏi quãng đường hoặc số lượng.', c: ['Lấy nguyên hàm của tốc độ.', T`Dùng giá trị ban đầu để tìm $C$.`], d: T`Cây cao $20$ cm lúc trồng, tốc độ lớn $h'(t)=6t^{\frac12}$ (cm/tháng). Sau $4$ tháng cây cao bao nhiêu?`, g: [T`$h(t)=6\cdot\frac{t^{\frac32}}{\frac32}+C=4t\sqrt t+C$, $C=20$.`, T`$h(4)=4\cdot4\cdot2+20$.`], k: T`$52$ cm` }],
loi: [T`Quên $+C$.`, T`$\int\sin x\,dx=\cos x+C$ là **sai**, thiếu dấu trừ.`, T`Lấy nguyên hàm từng thừa số của một tích.`, T`$\int\frac1x dx$ không dùng công thức lũy thừa, kết quả là $\ln|x|+C$.`],
ct: [['Lũy thừa', T`\int x^\alpha dx=\frac{x^{\alpha+1}}{\alpha+1}+C`], ['Nghịch đảo', T`\int\frac1xdx=\ln|x|+C`], ['Mũ', T`\int a^xdx=\frac{a^x}{\ln a}+C`], ['Sin, cos', T`\int\sin x\,dx=-\cos x+C,\ \int\cos x\,dx=\sin x+C`], ['Tan, cot', T`\int\frac{dx}{\cos^2x}=\tan x+C,\ \int\frac{dx}{\sin^2x}=-\cot x+C`]] };

BAI[12] = { t: 'Tích phân', mt: ['Tính tích phân bằng công thức Newton – Leibniz', 'Dùng tính chất để tính nhanh', 'Hiểu tích phân là phần tích lũy'],
lt: [
['Định nghĩa', T`Nếu $F$ là một nguyên hàm của hàm số liên tục $f$ trên $[a;b]$ thì $$\int_a^bf(x)dx=F(x)\Big|_a^b=F(b)-F(a)$$ Kết quả là **một con số**, không có $+C$. Nhớ: cận trên trừ cận dưới.`],
['Ý nghĩa hình học', T`Khi $f(x)\ge0$ trên $[a;b]$, tích phân bằng diện tích hình thang cong giới hạn bởi đồ thị, trục $Ox$ và hai đường $x=a$, $x=b$.` + veDT({ x: [-1, 5], y: [-1, 5], f: [{ f: x => .25 * x * x + 1 }], to: [{ a: 1, b: 3.5, f: x => .25 * x * x + 1 }], nhan: 'Diện tích dưới đồ thị từ a đến b' }) + T`Trong thực tế: tích phân của **tốc độ thay đổi** cho **lượng thay đổi**. $\int_a^bv(t)dt=s(b)-s(a)$.`],
['Tính chất', T`- $\int_a^af(x)dx=0$ và $\int_b^af(x)dx=-\int_a^bf(x)dx$.
- $\int_a^bkf(x)dx=k\int_a^bf(x)dx$.
- $\int_a^b[f(x)\pm g(x)]dx=\int_a^bf(x)dx\pm\int_a^bg(x)dx$.
- $\int_a^bf(x)dx+\int_b^cf(x)dx=\int_a^cf(x)dx$: nối hai đoạn liền nhau.`]],
vd: [{ d: T`Tính $I=\int_1^2(3x^2-4x+1)dx$.`, g: [T`Một nguyên hàm: $F(x)=x^3-2x^2+x$.`, T`$F(2)=8-8+2=2$, $F(1)=1-2+1=0$.`], k: T`$I=2-0=2$` },
{ d: T`Tính $J=\int_0^3|x-2|dx$.`, g: [T`$x-2=0\Leftrightarrow x=2$. Tách tại $x=2$.`, T`$J=\int_0^2(2-x)dx+\int_2^3(x-2)dx=2+\frac12$.`], k: T`$J=\frac52$` }],
dang: [
{ t: 'Tính tích phân trực tiếp', id: 'c12b', nb: 'Hàm số lấy được nguyên hàm ngay.', c: ['Tìm nguyên hàm (bỏ C).', 'Thay cận trên, trừ đi thay cận dưới. Luôn đặt ngoặc khi trừ.'], d: T`Tính $\int_0^{\frac\pi2}\cos x\,dx$.`, g: [T`$\sin x\Big|_0^{\frac\pi2}=\sin\frac\pi2-\sin0$.`], k: T`$1$` },
{ t: 'Dùng tính chất, không biết f(x)', id: 'c12a', nb: 'Đề chỉ cho giá trị của vài tích phân.', c: ['Tách tổng, đưa hằng số ra ngoài.', 'Nối hoặc đổi cận cho khớp dữ kiện.'], d: T`$\int_0^2f=3$, $\int_0^5f=10$. Tính $\int_2^5f$.`, g: [T`$\int_2^5f=\int_0^5f-\int_0^2f=10-3$.`], k: T`$7$` },
{ t: 'Tích phân có giá trị tuyệt đối', id: 'c12f', nb: T`Có dấu $|\ |$ trong tích phân.`, c: ['Tìm nghiệm của biểu thức bên trong.', 'Tách tích phân tại nghiệm nằm trong đoạn.', 'Đoạn nào âm thì đổi dấu.'], d: T`Tính $\int_{-1}^1|2x|dx$.`, g: [T`$\int_{-1}^0(-2x)dx+\int_0^12x\,dx=1+1$.`], k: T`$2$` },
{ t: 'Quãng đường, lượng tích lũy', id: 'c12e', nb: 'Cho vận tốc, lưu lượng, tốc độ.', c: ['Lấy tích phân của tốc độ trên khoảng thời gian.', T`Quãng đường khi vật có thể đổi chiều: $\int_a^b|v(t)|dt$.`], d: T`Nước chảy vào bể với tốc độ $f(t)=20+4t$ (lít/phút). Trong $5$ phút đầu có bao nhiêu lít?`, g: [T`$\int_0^5(20+4t)dt=(20t+2t^2)\Big|_0^5$.`], k: T`$150$ lít` }],
loi: [T`Quên ngoặc: $2-(-1)$ viết thành $2-1$.`, 'Lấy cận dưới trừ cận trên.', T`Viết $\int_a^bf\cdot g=\int_a^bf\cdot\int_a^bg$. Không có công thức này.`],
ct: [['Newton – Leibniz', T`\int_a^bf(x)dx=F(b)-F(a)`], ['Đổi cận', T`\int_b^af(x)dx=-\int_a^bf(x)dx`], ['Nối đoạn', T`\int_a^bf+\int_b^cf=\int_a^cf`], ['Quãng đường', T`s=\int_a^b|v(t)|dt`]] };

BAI[13] = { t: 'Ứng dụng hình học của tích phân', mt: ['Tính diện tích hình phẳng', 'Tính thể tích vật thể và khối tròn xoay'],
lt: [
['Diện tích giữa đồ thị và trục Ox', T`$$S=\int_a^b|f(x)|dx$$ Phần nằm dưới trục $Ox$ có tích phân âm, nên cần dấu giá trị tuyệt đối.`],
['Diện tích giữa hai đồ thị', T`$$S=\int_a^b|f(x)-g(x)|dx$$ Nếu biết đường nào ở trên thì lấy **trên trừ dưới**.` + veDT({ x: [-2, 3], y: [-1, 5], f: [{ f: x => x * x }, { f: x => x + 2 }], to: [{ a: -1, b: 2, f: x => x + 2, g: x => x * x }], pt: [[-1, 1, '(−1; 1)', -52, 4], [2, 4, '(2; 4)', 8, 6]], nhan: 'Hình phẳng giữa y = x² và y = x + 2' })],
['Thể tích', T`Vật thể có diện tích thiết diện vuông góc với $Ox$ tại $x$ là $S(x)$: $V=\int_a^bS(x)dx$.

Quay hình phẳng giới hạn bởi $y=f(x)$, $Ox$, $x=a$, $x=b$ quanh $Ox$: thiết diện là hình tròn bán kính $|f(x)|$ nên $$V=\pi\int_a^bf^2(x)dx$$`]],
vd: [{ d: T`Tính diện tích hình phẳng giới hạn bởi $y=x^2$ và $y=x+2$.`, g: [T`$x^2=x+2\Leftrightarrow x=-1$ hoặc $x=2$.`, T`Trên $(-1;2)$ đường thẳng ở trên (thử $x=0$: $2>0$).`, T`$S=\int_{-1}^2(x+2-x^2)dx=\left(\frac{x^2}{2}+2x-\frac{x^3}{3}\right)\Big|_{-1}^2=\frac{10}{3}+\frac76$.`], k: T`$S=\frac92$` },
{ d: T`Quay hình phẳng giới hạn bởi $y=\sqrt x$, $Ox$, $x=4$ quanh $Ox$. Tính thể tích.`, g: [T`Cận dưới là $x=0$ (vì $\sqrt x=0$).`, T`$V=\pi\int_0^4(\sqrt x)^2dx=\pi\int_0^4x\,dx$.`], k: T`$V=8\pi$` }],
dang: [
{ t: 'Diện tích với trục hoành', id: 'c13c', nb: T`Một đồ thị và trục $Ox$.`, c: [T`Giải $f(x)=0$ để tìm cận hoặc điểm tách.`, 'Tính từng phần, lấy giá trị tuyệt đối từng phần rồi cộng.'], d: T`Diện tích giới hạn bởi $y=x^2-4$ và $Ox$?`, g: [T`$x=\pm2$. $\int_{-2}^2(4-x^2)dx=16-\frac{16}{3}$.`], k: T`$\frac{32}{3}$` },
{ t: 'Diện tích giữa hai đồ thị', id: 'c13e', nb: 'Hai đường cong hoặc đường thẳng cắt nhau.', c: ['Giải phương trình hoành độ giao điểm.', 'Thử một điểm ở giữa để biết đường nào trên.', 'Tích phân trên trừ dưới.'], d: T`Diện tích giữa $y=x^2$ và $y=x$?`, g: [T`$x=0$, $x=1$; $\int_0^1(x-x^2)dx=\frac12-\frac13$.`], k: T`$\frac16$` },
{ t: 'Thể tích khối tròn xoay', id: 'c13b', nb: T`Có chữ "quay quanh trục $Ox$".`, c: ['Bình phương hàm số trước.', T`Tích phân rồi nhân $\pi$.`], d: T`Quay hình giới hạn bởi $y=2x$, $Ox$, $x=3$ quanh $Ox$.`, g: [T`$\pi\int_0^34x^2dx=\pi\cdot\frac{4\cdot27}{3}$.`], k: T`$36\pi$` },
{ t: 'Bài toán thực tế có parabol', id: 'c13f', nb: 'Cổng, mái vòm, mảnh vườn hình parabol.', c: ['Đặt trục tọa độ, gốc ở giữa đáy.', T`Viết phương trình $y=h-ax^2$.`, T`Diện tích phần parabol: $\frac23\cdot$ đáy $\cdot$ cao.`], d: T`Cổng parabol rộng $6$ m, cao $4$ m. Tính diện tích.`, g: [T`$\frac23\cdot6\cdot4$.`], k: T`$16\text{ m}^2$` }],
loi: ['Đồ thị cắt trục Ox bên trong đoạn mà không tách, phần âm và dương triệt tiêu nhau.', T`Quên $\pi$ hoặc quên bình phương khi tính thể tích.`],
ct: [['Diện tích', T`S=\int_a^b|f(x)-g(x)|dx`], ['Thể tích theo thiết diện', T`V=\int_a^bS(x)dx`], ['Khối tròn xoay', T`V=\pi\int_a^bf^2(x)dx`]] };
