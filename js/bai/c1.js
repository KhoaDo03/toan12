// Chương 1. Mỗi bài: t tên, mt mục tiêu, lt lý thuyết [tiêu đề, nội dung], vd ví dụ, dang dạng bài (id: câu luyện tương ứng), loi lỗi hay gặp, ct công thức
BAI[1] = { t: 'Tính đơn điệu và cực trị của hàm số', mt: ['Dùng dấu của đạo hàm để biết hàm số tăng hay giảm', 'Lập bảng biến thiên', 'Tìm điểm cực đại, cực tiểu'],
lt: [
['Đạo hàm cho biết hàm số tăng hay giảm', T`Cho hàm số $y=f(x)$ có đạo hàm trên khoảng $K$.
- Nếu $f'(x)>0$ với mọi $x\in K$ thì $f$ **đồng biến** trên $K$ (đồ thị đi lên).
- Nếu $f'(x)<0$ với mọi $x\in K$ thì $f$ **nghịch biến** trên $K$ (đồ thị đi xuống).

Kết luận vẫn đúng khi $f'(x)\ge0$ (hoặc $\le0$) và $f'(x)=0$ chỉ tại hữu hạn điểm.` + veDT({ x: [-3, 3], y: [-3, 3], f: [{ f: x => (x ** 3 - 3 * x) }], pt: [[-1, 2, 'cực đại', -20, -10], [1, -2, 'cực tiểu', -18, 18]], nhan: 'Đồ thị tăng, giảm rồi lại tăng' })],
['Cực trị là nơi đồ thị đổi chiều', T`- $f'$ đổi dấu từ $+$ sang $-$ khi qua $x_0$: $x_0$ là **điểm cực đại**.
- $f'$ đổi dấu từ $-$ sang $+$ khi qua $x_0$: $x_0$ là **điểm cực tiểu**.
- $f'$ không đổi dấu: $x_0$ không phải điểm cực trị, dù $f'(x_0)=0$.

Phân biệt ba cách gọi: **điểm cực đại** của hàm số là $x_0$; **giá trị cực đại** là $f(x_0)$; điểm cực đại **của đồ thị** là $(x_0;f(x_0))$.`],
['Bốn bước lập bảng biến thiên', T`1. Tìm tập xác định.
2. Tính $y'$, tìm các điểm mà $y'=0$ hoặc $y'$ không tồn tại.
3. Sắp các điểm đó theo thứ tự tăng dần, xét dấu $y'$ trên từng khoảng.
4. Ghi mũi tên lên, xuống và kết luận.`]],
vd: [{ d: T`Tìm khoảng đơn điệu và cực trị của $y=x^3-3x^2-9x+1$.`, g: [T`Tập xác định $\mathbb{R}$. $y'=3x^2-6x-9=3(x+1)(x-3)$.`, T`$y'=0\Leftrightarrow x=-1$ hoặc $x=3$. Tính $y(-1)=6$, $y(3)=-26$.`, 'Bảng biến thiên:' + veBBT({ x: ['-∞', -1, 3, '+∞'], s: '+-+', y: ['-∞', 6, -26, '+∞'] })], k: T`Đồng biến trên $(-\infty;-1)$ và $(3;+\infty)$, nghịch biến trên $(-1;3)$. Cực đại tại $x=-1$, $y_{CĐ}=6$; cực tiểu tại $x=3$, $y_{CT}=-26$.` }],
dang: [
{ t: 'Đọc bảng biến thiên', id: 'b1a', nb: 'Đề cho sẵn bảng, hỏi khoảng đồng biến, nghịch biến hoặc cực trị.', c: [T`Khoảng đơn điệu: nhìn dấu $y'$, lấy số ở dòng $x$.`, T`Điểm cực trị: lấy ở dòng $x$. Giá trị cực trị: lấy ở dòng $y$.`], d: T`Hàm số có $y'>0$ trên $(-\infty;0)$ và $(2;+\infty)$, $y'<0$ trên $(0;2)$. Hàm số nghịch biến trên khoảng nào?`, g: [T`$y'<0$ ứng với nghịch biến.`], k: T`$(0;2)$` },
{ t: 'Tìm cực trị bằng đạo hàm', id: 'b1b', nb: 'Đề cho công thức hàm số.', c: [T`Giải $y'=0$.`, T`Xét dấu $y'$ hai bên từng nghiệm.`, T`Thay vào $y$ nếu hỏi giá trị cực trị.`], d: T`Tìm giá trị cực tiểu của $y=x^4-2x^2+5$.`, g: [T`$y'=4x^3-4x=4x(x-1)(x+1)$, nghiệm $-1;0;1$.`, T`Dấu $y'$: $-,+,-,+$ nên cực tiểu tại $x=\pm1$.`], k: T`$y_{CT}=y(\pm1)=4$` },
{ t: 'Tìm tham số m để hàm bậc ba đơn điệu', id: 'b1f', nb: T`Đề hỏi $m$ để hàm số đồng biến (nghịch biến) trên $\mathbb{R}$.`, c: [T`Tính $y'=ax^2+bx+c$.`, T`Đồng biến trên $\mathbb{R}$: $a>0$ và $\Delta\le0$. Nghịch biến: $a<0$ và $\Delta\le0$.`], d: T`Tìm $m$ để $y=x^3-3mx^2+3x$ đồng biến trên $\mathbb{R}$.`, g: [T`$y'=3(x^2-2mx+1)$.`, T`$\Delta'=m^2-1\le0$.`], k: T`$-1\le m\le1$` }],
loi: [T`Viết "đồng biến trên $(-\infty;-1)\cup(3;+\infty)$". Phải viết là đồng biến trên **từng khoảng**, nối bằng chữ "và".`, T`Thấy $f'(x_0)=0$ là kết luận cực trị, quên kiểm tra đổi dấu. Ví dụ $y=x^3$ không có cực trị.`],
ct: [['Đồng biến', T`f'(x)>0`], ['Nghịch biến', T`f'(x)<0`], ['Hàm bậc ba đồng biến trên ℝ', T`a>0,\ b^2-3ac\le0`]] };

BAI[2] = { t: 'Giá trị lớn nhất và giá trị nhỏ nhất', mt: ['Phân biệt giá trị lớn nhất với giá trị cực đại', 'Tìm GTLN, GTNN trên đoạn và trên khoảng'],
lt: [
['Định nghĩa', T`$M$ là giá trị lớn nhất của $f$ trên $D$ nếu $f(x)\le M$ với mọi $x\in D$ **và** có $x_0\in D$ để $f(x_0)=M$. Giá trị nhỏ nhất định nghĩa tương tự. Kí hiệu $\max\limits_D f$ và $\min\limits_D f$.

Cực đại chỉ là cao nhất **trong một vùng nhỏ** quanh điểm đó. Lớn nhất là cao nhất **trên cả tập đang xét**.`],
['Trên một đoạn [a; b]', T`Hàm số liên tục trên đoạn luôn có GTLN và GTNN. Chỉ cần ba bước:
1. Tìm các điểm $x_i\in(a;b)$ mà $f'(x_i)=0$ hoặc $f'$ không tồn tại.
2. Tính $f(a)$, $f(b)$ và các $f(x_i)$.
3. So sánh: số lớn nhất là GTLN, số nhỏ nhất là GTNN.`],
['Trên một khoảng', 'Không có hai đầu mút để thay số nên phải **lập bảng biến thiên**. Hàm số có thể không có GTLN hoặc GTNN.' + veBBT({ x: ['0', '2', '+∞'], s: '-+', y: ['+∞', '4', '+∞'] }) + T`Bảng của $y=x+\frac4x$ trên $(0;+\infty)$: GTNN bằng $4$, không có GTLN.`]],
vd: [{ d: T`Tìm GTLN, GTNN của $y=x^3-3x+2$ trên $[0;2]$.`, g: [T`$y'=3x^2-3=0\Leftrightarrow x=\pm1$. Chỉ $x=1$ thuộc $(0;2)$.`, T`$y(0)=2$, $y(1)=0$, $y(2)=4$.`], k: T`$\max y=4$ tại $x=2$; $\min y=0$ tại $x=1$.` }],
dang: [
{ t: 'GTLN, GTNN trên đoạn', id: 'b2a', nb: T`Đề có đoạn $[a;b]$ và hàm số liên tục.`, c: [T`Giải $y'=0$, chỉ giữ nghiệm nằm trong $(a;b)$.`, 'Thay hai đầu mút và các nghiệm vào hàm số rồi so sánh.'], d: T`Tìm GTNN của $y=x^4-8x^2+3$ trên $[0;3]$.`, g: [T`$y'=4x(x^2-4)$, trong $(0;3)$ có $x=2$.`, T`$y(0)=3$, $y(2)=-13$, $y(3)=12$.`], k: T`$\min y=-13$` },
{ t: 'Hàm phân thức bậc nhất trên bậc nhất', id: 'b2c', nb: T`$y=\frac{ax+b}{cx+d}$ trên đoạn không chứa nghiệm của mẫu.`, c: [T`Đạo hàm $\frac{ad-bc}{(cx+d)^2}$ không đổi dấu nên hàm số đơn điệu.`, 'GTLN, GTNN nằm ở hai đầu mút, chỉ cần thay hai số.'], d: T`Tìm GTLN của $y=\frac{2x-1}{x+1}$ trên $[0;2]$.`, g: [T`$y'=\frac{3}{(x+1)^2}>0$ nên đồng biến.`, T`GTLN tại $x=2$.`], k: T`$\max y=y(2)=1$` },
{ t: 'GTNN, GTLN trên khoảng', id: 'b2b', nb: T`Đề cho khoảng như $(0;+\infty)$.`, c: ['Lập bảng biến thiên trên khoảng đó.', 'Nếu có đúng một điểm cực trị thì đó cũng là nơi đạt GTLN hoặc GTNN.'], d: T`Tìm GTNN của $y=x+\frac{9}{x}$ trên $(0;+\infty)$.`, g: [T`$y'=1-\frac{9}{x^2}=0\Leftrightarrow x=3$ (do $x>0$).`, T`$y'$ đổi dấu $-$ sang $+$ tại $x=3$.`], k: T`$\min y=6$` }],
loi: ['Quên loại nghiệm nằm ngoài đoạn.', 'Quên tính giá trị ở hai đầu mút.', T`Trả lời $x_0$ trong khi đề hỏi giá trị $f(x_0)$.`],
ct: [['Đạo hàm hàm phân thức', T`\left(\frac{ax+b}{cx+d}\right)'=\frac{ad-bc}{(cx+d)^2}`]] };

BAI[3] = { t: 'Đường tiệm cận của đồ thị hàm số', mt: ['Tìm tiệm cận đứng, ngang, xiên', 'Hiểu ý nghĩa của tiệm cận trong bài toán thực tế'],
lt: [
['Tiệm cận ngang', T`Nếu $\lim\limits_{x\to+\infty}f(x)=y_0$ hoặc $\lim\limits_{x\to-\infty}f(x)=y_0$ thì đường thẳng $y=y_0$ là tiệm cận ngang.

Với hàm phân thức: bậc tử **nhỏ hơn** bậc mẫu thì tiệm cận ngang là $y=0$; bậc **bằng nhau** thì lấy tỉ số hai hệ số cao nhất; bậc tử **lớn hơn** thì không có tiệm cận ngang.`],
['Tiệm cận đứng', T`Nếu $f(x)$ tiến ra vô cực khi $x\to x_0$ từ ít nhất một phía thì $x=x_0$ là tiệm cận đứng.

Với hàm phân thức: tìm nghiệm của mẫu, rồi **kiểm tra tử khác 0** tại đó. Nếu tử cũng bằng $0$ thì rút gọn trước.` + veDT({ x: [-4, 6], y: [-4, 6], f: [{ f: x => (x + 1) / (x - 1) }], tc: [{ x: 1 }, { y: 1 }], nhan: 'Đồ thị có tiệm cận đứng x = 1 và tiệm cận ngang y = 1' }) + T`Đồ thị $y=\frac{x+1}{x-1}$ với hai tiệm cận $x=1$ và $y=1$.`],
['Tiệm cận xiên', T`Đường thẳng $y=ax+b$ ($a\ne0$) là tiệm cận xiên nếu $f(x)-(ax+b)\to0$ khi $x\to+\infty$ hoặc $x\to-\infty$.

Với hàm bậc hai trên bậc nhất: **chia tử cho mẫu**, phần thương chính là tiệm cận xiên.` + veDT({ x: [-4, 6], y: [-5, 7], f: [{ f: x => x + 1 / (x - 1) }], tc: [{ x: 1 }, { f: x => x }], nhan: 'Đồ thị có tiệm cận xiên y = x' }) + T`Đồ thị $y=x+\frac{1}{x-1}$ với tiệm cận đứng $x=1$, tiệm cận xiên $y=x$.`]],
vd: [{ d: T`Tìm các đường tiệm cận của $y=\frac{2x^2-x+1}{x-1}$.`, g: [T`Mẫu bằng $0$ tại $x=1$, tử tại đó bằng $2\neq0$: tiệm cận đứng $x=1$.`, T`Chia tử cho mẫu: $y=2x+1+\frac{2}{x-1}$.`, T`Khi $x\to\pm\infty$ thì $\frac{2}{x-1}\to0$.`], k: T`Tiệm cận đứng $x=1$, tiệm cận xiên $y=2x+1$.` }],
dang: [
{ t: 'Tiệm cận của hàm bậc nhất trên bậc nhất', id: 'b3a', nb: T`$y=\frac{ax+b}{cx+d}$.`, c: [T`Đứng: $x=-\frac dc$.`, T`Ngang: $y=\frac ac$.`], d: T`Tìm tiệm cận của $y=\frac{3x-2}{x+4}$.`, g: [T`Mẫu bằng $0$ khi $x=-4$; tỉ số hệ số $\frac31$.`], k: T`$x=-4$ và $y=3$` },
{ t: 'Đếm số đường tiệm cận', id: 'b3e', nb: 'Mẫu bậc hai, đề hỏi có bao nhiêu tiệm cận.', c: ['Phân tích tử và mẫu thành nhân tử, rút gọn.', 'Mỗi nghiệm còn lại của mẫu cho một tiệm cận đứng.', 'Xét bậc để tìm tiệm cận ngang.'], d: T`Đồ thị $y=\frac{x-2}{x^2-4}$ có bao nhiêu tiệm cận?`, g: [T`$y=\frac{1}{x+2}$ với $x\neq\pm2$.`, T`Tiệm cận đứng $x=-2$, tiệm cận ngang $y=0$.`], k: 'Hai đường' },
{ t: 'Tìm tiệm cận xiên', id: 'b3c', nb: 'Bậc tử lớn hơn bậc mẫu đúng 1.', c: ['Chia đa thức tử cho mẫu.', 'Phần thương là tiệm cận xiên.'], d: T`Tìm tiệm cận xiên của $y=\frac{x^2+3x}{x+1}$.`, g: [T`$x^2+3x=(x+1)(x+2)-2$.`, T`$y=x+2-\frac{2}{x+1}$.`], k: T`$y=x+2$` }],
loi: ['Lấy mọi nghiệm của mẫu làm tiệm cận đứng mà không kiểm tra tử.', T`Nhầm $x=$ với $y=$: tiệm cận đứng là $x=\dots$, tiệm cận ngang là $y=\dots$`],
ct: [['Tiệm cận của (ax+b)/(cx+d)', T`x=-\frac{d}{c},\quad y=\frac{a}{c}`]] };

BAI[4] = { t: 'Khảo sát sự biến thiên và vẽ đồ thị', mt: ['Nắm trình tự khảo sát một hàm số', 'Nhận dạng đồ thị ba loại hàm trong chương trình', 'Dùng đồ thị để đếm nghiệm phương trình'],
lt: [
['Trình tự khảo sát', T`1. Tập xác định.
2. Sự biến thiên: tính $y'$, tìm cực trị, giới hạn, tiệm cận (nếu có), lập bảng biến thiên.
3. Đồ thị: lấy giao điểm với các trục, vài điểm phụ, chú ý tâm đối xứng.`],
['Hàm bậc ba', T`$y=ax^3+bx^2+cx+d$ ($a\neq0$). Nhánh phải đi lên khi $a>0$, đi xuống khi $a<0$. Hàm số có hai cực trị hoặc không có cực trị nào.

**Tâm đối xứng** có hoành độ là nghiệm của $y''=0$, tức $x=-\frac{b}{3a}$.` + veDT({ x: [-3, 3], y: [-4, 4], f: [{ f: x => x ** 3 - 3 * x }, { f: x => -(x ** 3) / 2 - x }], nhan: 'Hai dạng đồ thị bậc ba: có và không có cực trị' })],
['Hàm phân thức', T`$y=\frac{ax+b}{cx+d}$: đồ thị gồm hai nhánh, hàm số luôn đồng biến hoặc luôn nghịch biến trên từng khoảng xác định, không có cực trị.

$y=\frac{ax^2+bx+c}{px+q}$: có tiệm cận đứng và tiệm cận xiên, có hai cực trị hoặc không có.

Tâm đối xứng của cả hai loại là **giao điểm hai tiệm cận**.`]],
vd: [{ d: T`Khảo sát và vẽ đồ thị $y=x^3-3x^2+2$.`, g: [T`Tập xác định $\mathbb{R}$. $y'=3x^2-6x=0\Leftrightarrow x=0$ hoặc $x=2$.`, 'Bảng biến thiên:' + veBBT({ x: ['-∞', 0, 2, '+∞'], s: '+-+', y: ['-∞', 2, -2, '+∞'] }), T`$y''=6x-6=0\Leftrightarrow x=1$, tâm đối xứng $(1;0)$.` + veDT({ x: [-2, 4], y: [-3, 4], f: [{ f: x => x ** 3 - 3 * x * x + 2 }], pt: [[0, 2, '(0; 2)', 8, -8], [2, -2, '(2; −2)', -16, 18], [1, 0, '(1; 0)', 8, -8]], nhan: 'Đồ thị y = x³ − 3x² + 2' })], k: T`Cực đại $(0;2)$, cực tiểu $(2;-2)$, tâm đối xứng $(1;0)$.` }],
dang: [
{ t: 'Nhận dạng hàm số từ đồ thị', id: 'b4a', nb: 'Đề cho hình, bốn đáp án là bốn công thức.', c: ['Nhìn hình dáng để chọn loại hàm.', T`Nhìn nhánh phải để biết dấu của $a$.`, T`Nhìn giao với $Oy$ để biết hệ số tự do. Cần thì thử thêm một điểm.`], d: T`Đồ thị có hai tiệm cận $x=-1$, $y=2$ và đi qua $(0;1)$. Hàm số là $y=\frac{2x+1}{x+1}$ hay $y=\frac{2x-1}{x+1}$?`, g: [T`Cả hai có đúng hai tiệm cận. Thay $x=0$: hàm thứ nhất cho $1$, hàm thứ hai cho $-1$.`], k: T`$y=\frac{2x+1}{x+1}$` },
{ t: 'Đếm nghiệm của f(x) = m', id: 'b4c', nb: T`Đề cho đồ thị hoặc bảng biến thiên, hỏi số nghiệm.`, c: [T`Số nghiệm bằng số giao điểm của đồ thị với đường ngang $y=m$.`, T`So sánh $m$ với giá trị cực đại, cực tiểu.`], d: T`Tìm $m$ để $x^3-3x^2+2=m$ có ba nghiệm phân biệt.`, g: [T`Giá trị cực đại $2$, cực tiểu $-2$ (ví dụ trên).`], k: T`$-2<m<2$` },
{ t: 'Tìm tâm đối xứng', id: 'b4b', nb: 'Hỏi tâm đối xứng của đồ thị.', c: [T`Hàm bậc ba: giải $y''=0$.`, 'Hàm phân thức: lấy giao hai tiệm cận.'], d: T`Tìm tâm đối xứng của $y=x^3+6x^2-1$.`, g: [T`$y''=6x+12=0\Leftrightarrow x=-2$, $y(-2)=15$.`], k: T`$I(-2;15)$` }],
loi: ['Vẽ đồ thị phân thức cắt qua tiệm cận đứng.', T`Khi $m$ bằng đúng giá trị cực trị thì phương trình bậc ba có **hai** nghiệm, không phải ba.`],
ct: [['Hoành độ tâm đối xứng hàm bậc ba', T`x=-\frac{b}{3a}`]] };

BAI[5] = { t: 'Ứng dụng đạo hàm để giải quyết vấn đề thực tiễn', mt: ['Hiểu đạo hàm là tốc độ thay đổi', 'Lập hàm số cho bài toán tối ưu và tìm phương án tốt nhất'],
lt: [
['Đạo hàm là tốc độ thay đổi', T`Đại lượng $y=f(x)$ thay đổi thì $f'(x_0)$ cho biết nó đang thay đổi nhanh hay chậm tại $x_0$.
- Vật có quãng đường $s(t)$ thì vận tốc $v(t)=s'(t)$, gia tốc $a(t)=v'(t)$.
- Dân số $N(t)$ có tốc độ tăng $N'(t)$.
- Chi phí $C(x)$ có chi phí biên $C'(x)$: xấp xỉ số tiền thêm khi làm thêm một sản phẩm.`],
['Năm bước giải bài toán tối ưu', T`1. Chọn ẩn $x$, ghi rõ đơn vị.
2. Tìm **điều kiện** của $x$ (độ dài phải dương, số lượng không âm...).
3. Viết đại lượng cần tối ưu thành hàm số chỉ theo $x$.
4. Dùng đạo hàm tìm GTLN hoặc GTNN trên miền điều kiện.
5. Trả lời đúng câu đề hỏi, kèm đơn vị.`]],
vd: [{ d: T`Tấm bìa vuông cạnh $18$ cm, cắt bốn góc bốn hình vuông cạnh $x$ rồi gấp thành hộp không nắp. Tìm $x$ để thể tích lớn nhất.`, g: [T`Đáy hộp là hình vuông cạnh $18-2x$, chiều cao $x$, điều kiện $0<x<9$.`, T`$V(x)=x(18-2x)^2$.`, T`$V'(x)=(18-2x)(18-6x)=0\Leftrightarrow x=3$ (loại $x=9$).`, T`$V'$ đổi dấu từ $+$ sang $-$ tại $x=3$.`], k: T`$x=3$ cm, thể tích lớn nhất $V(3)=432\text{ cm}^3$.` }],
dang: [
{ t: 'Vận tốc, gia tốc, tốc độ tăng', id: 'b5a', nb: 'Đề cho công thức theo thời gian.', c: ['Đạo hàm quãng đường ra vận tốc, đạo hàm lần nữa ra gia tốc.', 'Tìm vận tốc lớn nhất là tìm GTLN của hàm vận tốc.'], d: T`$s(t)=-t^3+9t^2$ (mét). Tìm vận tốc lớn nhất.`, g: [T`$v=-3t^2+18t$, $v'=-6t+18=0\Leftrightarrow t=3$.`], k: T`$v(3)=27$ m/s` },
{ t: 'Tối ưu diện tích, thể tích', id: 'b5e', nb: 'Có hình vẽ, một đại lượng cố định, một đại lượng cần lớn nhất hoặc nhỏ nhất.', c: ['Dùng đại lượng cố định để rút một cạnh theo cạnh kia.', 'Thay vào diện tích hoặc thể tích rồi đạo hàm.'], d: T`Có $40$ m lưới rào vườn chữ nhật, một cạnh giáp tường không cần rào. Diện tích lớn nhất?`, g: [T`$S(x)=x(40-2x)$, $0<x<20$.`, T`$S'(x)=40-4x=0\Leftrightarrow x=10$.`], k: T`$200\text{ m}^2$` },
{ t: 'Tối ưu lợi nhuận, chi phí', id: 'b5b', nb: 'Có giá bán, chi phí, số lượng.', c: ['Lợi nhuận = doanh thu − chi phí.', 'Viết tất cả theo số lượng hoặc theo giá, rồi tìm GTLN.'], d: T`Bán giá $50$ nghìn thì được $100$ cốc, mỗi lần tăng $1$ nghìn thì bớt $1$ cốc. Giá nào cho doanh thu lớn nhất?`, g: [T`Tăng $x$ nghìn: $R(x)=(50+x)(100-x)$.`, T`$R'(x)=50-2x=0\Leftrightarrow x=25$.`], k: T`$75$ nghìn đồng` }],
loi: ['Quên điều kiện của ẩn nên nhận cả nghiệm vô lí.', T`Tìm được $x$ là dừng, trong khi đề hỏi diện tích hay số tiền.`],
ct: [['Vận tốc, gia tốc', T`v(t)=s'(t),\quad a(t)=v'(t)`], ['Lợi nhuận', T`P(x)=R(x)-C(x)`]] };
