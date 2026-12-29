// Bảng công thức. "@ chương", "# nhóm :: số bài", "= tên :: công thức", "? đề ví dụ", "- bước giải", "! đáp số".
// Sửa ví dụ xong thì chạy: node kiem-tra/cong-thuc.js
const CONGTHUC = (s => {
  const C = []; let g, x;
  for (const d of s.split('\n')) { const k = d[0], t = d.slice(2).trim(); if (k === '@') C.push([t, []]); else if (k === '#') { const [a, b] = t.split(' :: '); C.at(-1)[1].push([a, +b, g = []]); } else if (k === '=') { const [a, b] = t.split(' :: '); g.push(x = [a, b, '', [], '']); } else if (k === '?') x[2] = t; else if (k === '-') x[3].push(t); else if (k === '!') x[4] = t; }
  return C;
})(String.raw`
@ Kiến thức nền lớp 9, 10, 11
# Bảng đạo hàm :: 0
= Lũy thừa :: (x^n)'=n\,x^{n-1}
? Tính đạo hàm của $y=2x^5-3x^2+7$.
- Đưa số mũ xuống làm hệ số rồi giảm số mũ đi $1$: $(x^5)'=5x^4$, $(x^2)'=2x$.
- Nhân với hệ số có sẵn: $2\cdot5x^4-3\cdot2x$. Đạo hàm của hằng số $7$ bằng $0$.
! $y'=10x^4-6x$
= Căn bậc hai :: (\sqrt x)'=\frac{1}{2\sqrt x}
? Cho $f(x)=\sqrt x$. Tính $f'(9)$.
- Áp dụng công thức: $f'(x)=\frac{1}{2\sqrt x}$.
- Thay $x=9$: $\frac{1}{2\sqrt{9}}=\frac{1}{2\cdot3}$.
! $f'(9)=\frac16$
= Nghịch đảo :: \left(\frac1x\right)'=-\frac{1}{x^2}
? Cho $f(x)=\frac1x$. Tính $f'(2)$.
- $f'(x)=-\frac{1}{x^2}$, luôn âm nên hàm này luôn nghịch biến trên từng khoảng xác định.
- Thay $x=2$.
! $f'(2)=-\frac14$
= Sin và cos :: (\sin x)'=\cos x,\quad(\cos x)'=-\sin x
? Tính đạo hàm của $y=3\sin x+\cos x$.
- $(3\sin x)'=3\cos x$.
- $(\cos x)'=-\sin x$, nhớ dấu trừ ở đạo hàm của cos.
! $y'=3\cos x-\sin x$
= Tan và cot :: (\tan x)'=\frac{1}{\cos^2x},\quad(\cot x)'=-\frac{1}{\sin^2x}
? Cho $f(x)=\tan x$. Tính $f'\left(\frac\pi4\right)$.
- $f'(x)=\frac{1}{\cos^2x}$.
- $\cos\frac\pi4=\frac{\sqrt2}{2}$ nên bình phương bằng $\frac12$, nghịch đảo lại được $2$.
! $f'\left(\frac\pi4\right)=2$
= Hàm mũ :: (e^x)'=e^x,\quad(a^x)'=a^x\ln a
? Tính đạo hàm của $y=2^x+e^x$.
- Cơ số $2$ khác $e$ nên phải nhân thêm $\ln2$: $(2^x)'=2^x\ln2$.
- $(e^x)'=e^x$, giữ nguyên.
! $y'=2^x\ln2+e^x$
= Hàm lôgarit :: (\ln x)'=\frac1x,\quad(\log_ax)'=\frac{1}{x\ln a}
? Tính đạo hàm của $y=\log_3x$ tại $x=1$.
- $y'=\frac{1}{x\ln3}$.
- Thay $x=1$.
! $y'(1)=\frac{1}{\ln3}$
= Đạo hàm của tích :: (uv)'=u'v+uv'
? Tính đạo hàm của $y=x\,e^x$.
- Đặt $u=x$, $v=e^x$. Khi đó $u'=1$, $v'=e^x$.
- Ráp vào công thức: $y'=1\cdot e^x+x\cdot e^x$, rồi đặt $e^x$ làm nhân tử chung.
! $y'=(x+1)e^x$
= Đạo hàm của thương :: \left(\frac uv\right)'=\frac{u'v-uv'}{v^2}
? Tính đạo hàm của $y=\frac{x^2}{x+1}$.
- $u=x^2$ có $u'=2x$; $v=x+1$ có $v'=1$.
- Tử số: $2x(x+1)-x^2\cdot1$, thu gọn thành $x^2+2x$. Mẫu số là $v^2$.
! $y'=\frac{x^2+2x}{(x+1)^2}$
= Đạo hàm hàm hợp :: \big(f(u)\big)'=f'(u)\cdot u'
? Tính đạo hàm của $y=(2x+1)^3$.
- Coi $u=2x+1$, đạo hàm lớp ngoài: $3u^2$.
- Nhân với đạo hàm lớp trong $u'=2$. Đây là bước hay quên.
! $y'=6(2x+1)^2$
# Đại số hay dùng :: 0
= Hằng đẳng thức đáng nhớ :: (a\pm b)^2=a^2\pm2ab+b^2,\quad a^2-b^2=(a-b)(a+b)
? Tính nhanh $51^2-49^2$.
- Dùng hiệu hai bình phương với $a=51$, $b=49$.
- $(51-49)(51+49)=2\cdot100$.
! $200$
= Nghiệm phương trình bậc hai :: \Delta=b^2-4ac,\quad x_{1,2}=\frac{-b\pm\sqrt\Delta}{2a}
? Giải phương trình $x^2-5x+6=0$.
- $\Delta=(-5)^2-4\cdot1\cdot6=1$, dương nên có hai nghiệm phân biệt.
- $\frac{5-1}{2}=2$ và $\frac{5+1}{2}=3$.
! $x=2$ hoặc $x=3$
= Định lí Vi-ét :: x_1+x_2=-\frac ba,\quad x_1x_2=\frac ca
? Gọi $x_1,x_2$ là hai nghiệm của $2x^2-6x+1=0$. Tính $x_1^2+x_2^2$.
- Tổng $S=\frac62=3$, tích $P=\frac12$. Không cần tìm từng nghiệm.
- $x_1^2+x_2^2=S^2-2P$, thay số: $9-1=8$.
! $8$
= Tam thức luôn không âm :: ax^2+bx+c\ge0\ \forall x\quad\iff a>0\text{ và }\Delta\le0
? Tìm $m$ để $x^2-4x+m\ge0$ với mọi $x$.
- $a=1>0$ đã thỏa mãn, chỉ còn cần $\Delta\le0$.
- $\Delta=16-4m\le0\iff m\ge4$.
! $m\ge4$
= Lũy thừa :: a^m\cdot a^n=a^{m+n},\quad\frac{a^m}{a^n}=a^{m-n},\quad(a^m)^n=a^{mn},\quad a^{\frac mn}=\sqrt[n]{a^m}
? Tính $8^{\frac23}$.
- Viết $8=2^3$ để khử mẫu của số mũ.
- $(2^3)^{\frac23}=2^2$.
! $4$
= Lôgarit của tích, thương, lũy thừa :: \ln(ab)=\ln a+\ln b,\quad\ln\frac ab=\ln a-\ln b,\quad\ln a^n=n\ln a
? Viết gọn $\ln12-\ln3+2\ln5$ thành một lôgarit.
- $\ln12-\ln3=\ln\frac{12}{3}=\ln4$.
- $2\ln5=\ln25$ vì $5^2=25$, rồi cộng lại: $\ln4+\ln25=\ln(4\cdot25)$.
! $\ln100$
= Đổi cơ số :: \log_ab=\frac{\ln b}{\ln a},\quad\log_ab=\frac{1}{\log_ba}
? Tính $\log_48$.
- Đưa về cơ số $2$: tử là $\log_28=3$, mẫu là $\log_24=2$.
- Chia hai số.
! $\log_48=\frac32$
# Lượng giác hay dùng :: 0
= Hệ thức cơ bản :: \sin^2x+\cos^2x=1,\quad1+\tan^2x=\frac{1}{\cos^2x}
? Cho $\sin x=\frac35$ và $0<x<\frac\pi2$. Tính $\cos x$.
- $\cos^2x=1-\frac{9}{25}=\frac{16}{25}$.
- Góc nhọn nên $\cos x>0$, lấy căn dương.
! $\cos x=\frac45$
= Công thức nhân đôi :: \sin2x=2\sin x\cos x,\quad\cos2x=2\cos^2x-1=1-2\sin^2x
? Cho $\sin x=\frac13$. Tính $\cos2x$.
- Đã biết sin nên chọn dạng $1-2\sin^2x$.
- $1-2\cdot\frac19=\frac79$.
! $\cos2x=\frac79$
= Hạ bậc :: \sin^2x=\frac{1-\cos2x}{2},\quad\cos^2x=\frac{1+\cos2x}{2}
? Viết $\sin^2x$ thành dạng dễ lấy nguyên hàm rồi tính $\int\sin^2x\,dx$.
- Hạ bậc: $\sin^2x=\frac12-\frac12\cos2x$.
- Nguyên hàm của $\cos2x$ là $\frac12\sin2x$, nhân với $-\frac12$ thành $-\frac14\sin2x$.
! $\frac x2-\frac{\sin2x}{4}+C$
= Công thức cộng :: \sin(a\pm b)=\sin a\cos b\pm\cos a\sin b,\quad\cos(a\pm b)=\cos a\cos b\mp\sin a\sin b
? Tính $\cos75^\circ$.
- Tách thành hai góc quen: $75^\circ=45^\circ+30^\circ$.
- $\frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}-\frac{\sqrt2}{2}\cdot\frac12$, quy đồng mẫu $4$.
! $\cos75^\circ=\frac{\sqrt6-\sqrt2}{4}$
# Hình học hay dùng :: 0
= Diện tích tam giác :: S=\frac12\,a\,h_a=\frac12\,ab\sin C
? Tam giác có hai cạnh $6$ và $8$, góc xen giữa $30^\circ$. Tính diện tích.
- Biết hai cạnh và góc xen giữa nên dùng $\frac12ab\sin C$.
- $\frac12\cdot6\cdot8\cdot\frac12=12$.
! $S=12$
= Định lí côsin :: a^2=b^2+c^2-2bc\cos A
? Tam giác có $b=5$, $c=8$, $\widehat A=60^\circ$. Tính $a$.
- $a^2=25+64-2\cdot5\cdot8\cdot\frac12=49$.
- Lấy căn.
! $a=7$
= Thể tích khối chóp, lăng trụ :: V_{\text{chóp}}=\frac13Sh,\quad V_{\text{lăng trụ}}=Sh
? Khối chóp có đáy là hình vuông cạnh $3$, chiều cao $4$. Tính thể tích.
- Diện tích đáy $S=3^2=9$.
- $V=\frac13\cdot9\cdot4=12$.
! $V=12$
= Hình trụ, hình nón :: V_{\text{trụ}}=\pi R^2h,\quad V_{\text{nón}}=\frac13\pi R^2h,\quad S_{\text{xq trụ}}=2\pi Rh
? Lon nước hình trụ bán kính $3$ cm, cao $10$ cm chứa được bao nhiêu ml?
- $V=\pi\cdot3^2\cdot10=90\pi$.
- $1$ cm³ bằng $1$ ml, lấy $\pi\approx3{,}14$.
! khoảng $283$ ml
= Hình cầu :: S=4\pi R^2,\quad V=\frac43\pi R^3
? Quả bóng có đường kính $6$. Tính thể tích.
- Bán kính bằng nửa đường kính: $R=3$.
- $V=\frac43\pi\cdot3^3=36\pi$.
! $V=36\pi$
@ Chương 1
# Đơn điệu và cực trị :: 1
= Đồng biến :: f'(x)>0\ \ \forall x\in K\quad\Rightarrow f\text{ đồng biến trên }K
? Tìm khoảng đồng biến của $y=x^2-4x+1$.
- $y'=2x-4$.
- Giải $y'>0$: $2x-4>0\iff x>2$.
! Đồng biến trên $(2;+\infty)$
= Nghịch biến :: f'(x)<0\ \ \forall x\in K\quad\Rightarrow f\text{ nghịch biến trên }K
? Tìm khoảng nghịch biến của $y=x^3-3x$.
- $y'=3x^2-3$, có nghiệm $x=-1$ và $x=1$.
- Tam thức có $a>0$ nên âm ở trong khoảng hai nghiệm.
! Nghịch biến trên $(-1;1)$
= Điểm cực đại :: f'\text{ đổi dấu từ }+\text{ sang }-\text{ qua }x_0
? Tìm điểm cực đại và giá trị cực đại của $y=x^3-3x$.
- $y'=3x^2-3$ dương khi $x<-1$, âm trên $(-1;1)$.
- Qua $x=-1$ đạo hàm đổi dấu từ $+$ sang $-$ nên đây là điểm cực đại.
- Thay vào hàm số ban đầu, không thay vào $y'$: $y(-1)=-1+3$.
! $x=-1$, giá trị cực đại bằng $2$
= Điểm cực tiểu :: f'\text{ đổi dấu từ }-\text{ sang }+\text{ qua }x_0
? Tìm điểm cực tiểu và giá trị cực tiểu của $y=x^3-3x$.
- $y'$ âm trên $(-1;1)$, dương khi $x>1$.
- Qua $x=1$ đạo hàm đổi dấu từ $-$ sang $+$ nên đây là điểm cực tiểu.
- $y(1)=1-3$.
! $x=1$, giá trị cực tiểu bằng $-2$
= Hàm số đạt cực trị tại điểm cho trước :: f\text{ có đạo hàm, đạt cực trị tại }x_0\quad\Rightarrow f'(x_0)=0
? Tìm $m$ để $y=x^3-mx^2+3$ đạt cực tiểu tại $x=2$.
- $y'=3x^2-2mx$. Điều kiện cần: $y'(2)=12-4m=0$, suy ra $m=3$.
- Thử lại: $y'=3x^2-6x$ đổi dấu từ $-$ sang $+$ qua $x=2$, đúng là cực tiểu.
! $m=3$
= Hàm bậc ba đồng biến trên ℝ :: a>0\quad\text{và }b^2-3ac\le0
? Tìm $m$ để $y=x^3+3x^2+mx$ đồng biến trên $\mathbb R$.
- Ở đây $a=1$, $b=3$, $c=m$. Điều kiện $a>0$ đã có.
- $b^2-3ac=9-3m\le0\iff m\ge3$.
! $m\ge3$
= Hàm bậc ba có hai cực trị :: b^2-3ac>0
? Hàm số $y=x^3-3x^2+1$ có mấy điểm cực trị?
- $a=1$, $b=-3$, $c=0$ nên $b^2-3ac=9>0$, có hai cực trị.
- Cụ thể $y'=3x^2-6x=0$ khi $x=0$ hoặc $x=2$.
! Hai điểm cực trị
= Hàm phân thức đơn điệu trên từng khoảng :: y=\frac{ax+b}{cx+d}\quad ad-bc>0:\text{ đồng biến}\quad ad-bc<0:\text{ nghịch biến}
? Tìm $m$ để $y=\frac{x+m}{x+2}$ đồng biến trên từng khoảng xác định.
- $ad-bc=1\cdot2-m\cdot1=2-m$.
- Cần $2-m>0$. Không lấy dấu bằng vì khi đó hàm số là hằng số.
! $m<2$
# Giá trị lớn nhất, nhỏ nhất :: 2
= Trên đoạn [a; b] :: \text{so sánh }f(a),\ f(b),\ f(x_i)\quad\text{với }f'(x_i)=0
? Tìm giá trị lớn nhất, nhỏ nhất của $y=x^3-3x$ trên $[0;2]$.
- $y'=3x^2-3=0$ khi $x=\pm1$. Chỉ nhận $x=1$ vì $-1$ nằm ngoài đoạn.
- Tính ba giá trị: $y(0)=0$, $y(1)=-2$, $y(2)=2$.
- So sánh ba số này.
! Lớn nhất $2$, nhỏ nhất $-2$
= Đạo hàm hàm phân thức :: \left(\frac{ax+b}{cx+d}\right)'=\frac{ad-bc}{(cx+d)^2}
? Tìm giá trị lớn nhất của $y=\frac{2x+1}{x-3}$ trên $[0;2]$.
- $ad-bc=2\cdot(-3)-1\cdot1=-7$, âm nên hàm nghịch biến trên đoạn.
- Hàm nghịch biến thì lớn nhất ở đầu trái: $y(0)=\frac{1}{-3}$.
! $-\frac13$
= Bất đẳng thức Cô-si :: a+b\ge2\sqrt{ab}\quad(a,b\ge0),\ \text{bằng khi }a=b
? Tìm giá trị nhỏ nhất của $y=x+\frac9x$ với $x>0$.
- Hai số dương có tích không đổi: $x\cdot\frac9x=9$.
- $y\ge2\sqrt9=6$. Dấu bằng khi $x=\frac9x$, tức $x=3$.
! Nhỏ nhất bằng $6$ khi $x=3$
= Trên khoảng, chỉ có một cực trị :: \text{một cực tiểu duy nhất}\Rightarrow\text{giá trị nhỏ nhất}
? Tìm giá trị nhỏ nhất của $y=x^2+\frac{16}{x}$ trên $(0;+\infty)$.
- $y'=2x-\frac{16}{x^2}=0\iff x^3=8\iff x=2$.
- $y'<0$ khi $x<2$, $y'>0$ khi $x>2$ nên $x=2$ là cực tiểu duy nhất.
- $y(2)=4+8$.
! Nhỏ nhất bằng $12$
# Đường tiệm cận :: 3
= Tiệm cận ngang :: \lim_{x\to\pm\infty}f(x)=y_0\quad\Rightarrow y=y_0
? Tìm tiệm cận ngang của $y=\frac{3x-1}{x+2}$.
- Chia cả tử và mẫu cho $x$: khi $x\to\pm\infty$ thì $\frac1x\to0$.
- Giới hạn còn lại là $\frac31$.
! $y=3$
= Tiệm cận đứng :: \lim_{x\to x_0^{\pm}}f(x)=\pm\infty\quad\Rightarrow x=x_0
? Đồ thị $y=\frac{x-1}{x^2-1}$ có mấy tiệm cận đứng?
- Mẫu bằng $0$ tại $x=1$ và $x=-1$, nhưng phải kiểm tra tử.
- Tại $x=1$ tử cũng bằng $0$, rút gọn còn $\frac{1}{x+1}$ có giới hạn $\frac12$ nên không phải tiệm cận.
- Tại $x=-1$ giới hạn là vô cực.
! Một tiệm cận đứng, $x=-1$
= Tiệm cận của (ax+b)/(cx+d) :: x=-\frac dc,\quad y=\frac ac
? Tìm hai tiệm cận của $y=\frac{4x+1}{2x-6}$.
- Tiệm cận đứng: cho mẫu bằng $0$, $2x-6=0\iff x=3$.
- Tiệm cận ngang: tỉ số hệ số của $x$, $\frac42=2$.
! $x=3$ và $y=2$
= Tiệm cận xiên :: f(x)=ax+b+\frac{c}{mx+n}\quad\Rightarrow y=ax+b
? Tìm tiệm cận xiên của $y=\frac{x^2+x+1}{x-1}$.
- Chia đa thức: $x^2+x+1$ chia cho $x-1$ được thương $x+2$, dư $3$.
- Vậy $y=x+2+\frac{3}{x-1}$, phần $\frac{3}{x-1}\to0$ khi $x\to\pm\infty$.
! $y=x+2$
= Hệ số của tiệm cận xiên :: a=\lim_{x\to\infty}\frac{f(x)}{x},\quad b=\lim_{x\to\infty}\big(f(x)-ax\big)
? Tìm tiệm cận xiên của $y=\frac{2x^2+3x}{x+1}$ bằng giới hạn.
- $a=\lim\frac{2x^2+3x}{x^2+x}$, tỉ số hệ số bậc cao nhất là $2$.
- $b=\lim\left(\frac{2x^2+3x}{x+1}-2x\right)=\lim\frac{x}{x+1}$, bằng $1$.
! $y=2x+1$
# Đồ thị hàm số :: 4
= Giao điểm với hai trục :: Oy:\ x=0,\quad Ox:\ f(x)=0
? Tìm giao điểm của $y=\frac{x-2}{x+1}$ với hai trục tọa độ.
- Cắt $Oy$: thay $x=0$ được $y=-2$.
- Cắt $Ox$: cho tử bằng $0$ được $x=2$.
! $(0;-2)$ và $(2;0)$
= Tâm đối xứng hàm bậc ba :: x_I=-\frac{b}{3a},\quad y_I=f(x_I)
? Tìm tâm đối xứng của đồ thị $y=x^3-3x^2+4$.
- $x_I=\frac{3}{3\cdot1}=1$. Đây cũng là nghiệm của $y''=0$.
- $y_I=1-3+4=2$.
! $I(1;2)$
= Tâm đối xứng hàm phân thức :: I\left(-\frac dc;\ \frac ac\right)
? Tìm tâm đối xứng của đồ thị $y=\frac{2x-1}{x+1}$.
- Tâm đối xứng là giao điểm hai đường tiệm cận.
- Tiệm cận đứng $x=-1$, tiệm cận ngang $y=2$.
! $I(-1;2)$
= Phương trình tiếp tuyến :: y=f'(x_0)(x-x_0)+f(x_0)
? Viết tiếp tuyến của $y=x^2$ tại điểm có hoành độ $3$.
- $f(3)=9$ và $f'(x)=2x$ nên hệ số góc $f'(3)=6$.
- $y=6(x-3)+9$, khai triển ra.
! $y=6x-9$
= Đường thẳng qua hai cực trị của (ax²+bx+c)/(mx+n) :: y=\frac{(ax^2+bx+c)'}{(mx+n)'}=\frac{2ax+b}{m}
? Viết đường thẳng qua hai điểm cực trị của $y=\frac{x^2+3}{x-1}$.
- Đạo hàm tử là $2x$, đạo hàm mẫu là $1$, chia nhau được $y=2x$.
- Thử lại: cực trị tại $x=3$ và $x=-1$, giá trị lần lượt là $6$ và $-2$, đúng bằng $2x$.
! $y=2x$
= Số nghiệm của f(x) = m :: \text{số giao điểm của }y=f(x)\text{ và }y=m
? Tìm $m$ để $x^3-3x=m$ có ba nghiệm phân biệt.
- Hàm $y=x^3-3x$ có giá trị cực đại $2$ và giá trị cực tiểu $-2$.
- Đường ngang $y=m$ cắt đồ thị tại ba điểm khi nằm hẳn giữa hai giá trị này.
! $-2<m<2$
# Bài toán thực tế :: 5
= Vận tốc, gia tốc :: v(t)=s'(t),\quad a(t)=v'(t)=s''(t)
? Vật chuyển động theo $s=t^3-6t^2$ (m, $t$ tính bằng giây). Tính vận tốc và gia tốc lúc $t=5$.
- $v=3t^2-12t$, tại $t=5$: $75-60=15$.
- $a=6t-12$, tại $t=5$: $30-12=18$.
! $15$ m/s và $18$ m/s²
= Tốc độ thay đổi :: \text{tốc độ thay đổi của }y\text{ tại }x_0=y'(x_0)
? Dân số một thị trấn sau $t$ năm là $N(t)=100+4t^2$ (nghìn người). Lúc $t=5$ dân số tăng nhanh cỡ nào?
- "Tăng nhanh cỡ nào" là hỏi đạo hàm: $N'(t)=8t$.
- $N'(5)=8\cdot5=40$.
! $40$ nghìn người mỗi năm
= Lợi nhuận :: P(x)=R(x)-C(x)
? Bán $x$ sản phẩm thu $R=50x$, chi phí $C=x^2+10x$ (nghìn đồng). Bán bao nhiêu thì lãi nhất?
- $P=50x-x^2-10x$, thu gọn thành $40x-x^2$.
- $P'=40-2x=0$ khi $x=20$, là cực đại duy nhất.
- $P(20)=800-400=400$.
! $20$ sản phẩm, lãi $400$ nghìn đồng
= Chi phí trung bình :: \overline C(x)=\frac{C(x)}{x}
? Chi phí làm $x$ sản phẩm là $C=x^2+2x+100$. Tìm $x$ để chi phí trung bình mỗi sản phẩm nhỏ nhất.
- $\overline C=x+2+\frac{100}{x}$.
- $\overline C'=1-\frac{100}{x^2}=0$ khi $x=10$.
- $\overline C(10)=10+2+10=22$.
! $x=10$, chi phí trung bình $22$
= Hình chữ nhật chu vi không đổi :: a+b\text{ không đổi}\Rightarrow ab\text{ lớn nhất khi }a=b
? Có $40$ m lưới, rào mảnh vườn hình chữ nhật sát tường nên chỉ rào ba cạnh. Diện tích lớn nhất là bao nhiêu?
- Gọi hai cạnh vuông góc với tường là $x$, cạnh còn lại là $40-2x$.
- $S=x(40-2x)$, $S'=40-4x=0$ khi $x=10$.
- $S(10)=10\cdot20=200$.
! $200$ m²
= Hộp không nắp từ tấm bìa :: V=x(a-2x)^2,\quad\text{lớn nhất khi }x=\frac a6
? Tấm bìa vuông cạnh $12$ cm, cắt bốn góc hình vuông cạnh $x$ rồi gập thành hộp. Tìm thể tích lớn nhất.
- Đáy hộp là hình vuông cạnh $12-2x$, chiều cao $x$, với $0<x<6$.
- $V=x(12-2x)^2$ có $V'=(12-2x)(12-6x)$, bằng $0$ khi $x=2$.
- $V(2)=2\cdot8^2=128$.
! $128$ cm³
@ Chương 2
# Vectơ trong không gian :: 6
= Quy tắc ba điểm :: \overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC},\quad\overrightarrow{OB}-\overrightarrow{OA}=\overrightarrow{AB}
? Rút gọn $\overrightarrow{MN}+\overrightarrow{PQ}+\overrightarrow{NP}$.
- Sắp lại cho điểm cuối nối với điểm đầu: $\overrightarrow{MN}+\overrightarrow{NP}+\overrightarrow{PQ}$.
- Đi từ $M$ qua $N$, $P$ rồi đến $Q$.
! $\overrightarrow{MQ}$
= Quy tắc hình hộp :: \overrightarrow{AB}+\overrightarrow{AD}+\overrightarrow{AA'}=\overrightarrow{AC'}
? Hình lập phương cạnh $2$. Tính độ dài của $\overrightarrow{AB}+\overrightarrow{AD}+\overrightarrow{AA'}$.
- Ba vectơ cùng gốc $A$ theo ba cạnh, tổng là đường chéo $\overrightarrow{AC'}$.
- Đường chéo hình lập phương: $\sqrt{4+4+4}=2\sqrt3$.
! $2\sqrt3$
= Trung điểm I của AB :: \overrightarrow{MA}+\overrightarrow{MB}=2\overrightarrow{MI}
? Tam giác $MAB$ có trung tuyến $MI=5$. Tính $|\overrightarrow{MA}+\overrightarrow{MB}|$.
- $I$ là trung điểm $AB$ nên tổng hai vectơ bằng $2\overrightarrow{MI}$.
- Độ dài bằng $2\cdot5=10$.
! $10$
= Trọng tâm tam giác, tứ diện :: \overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}=3\overrightarrow{MG},\quad\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}+\overrightarrow{GD}=\vec0
? Hình chóp $S.ABC$ có $G$ là trọng tâm đáy, $SG=4$. Tính $|\overrightarrow{SA}+\overrightarrow{SB}+\overrightarrow{SC}|$.
- Áp dụng với $M$ là $S$: tổng bằng $3\overrightarrow{SG}$.
- Độ dài bằng $3\cdot4=12$.
! $12$
= Tích vô hướng :: \vec a\cdot\vec b=|\vec a|\,|\vec b|\cos(\vec a,\vec b)
? Cho $|\vec a|=3$, $|\vec b|=4$, góc giữa chúng là $60^\circ$. Tính $\vec a\cdot\vec b$.
- $\cos60^\circ=\frac12$.
- $3\cdot4\cdot\frac12=6$. Kết quả là một số, không phải vectơ.
! $6$
= Độ dài của tổng :: |\vec a+\vec b|^2=|\vec a|^2+2\,\vec a\cdot\vec b+|\vec b|^2
? Với $|\vec a|=3$, $|\vec b|=4$, $\vec a\cdot\vec b=6$, tính $|\vec a+\vec b|$.
- Không được cộng thẳng $3+4$ vì hai vectơ không cùng hướng. Phải bình phương.
- $9+2\cdot6+16=37$.
! $\sqrt{37}$
= Công của một lực :: A=\vec F\cdot\vec d=F\,d\cos\alpha
? Kéo thùng hàng đi $20$ m bằng lực $50$ N, dây kéo tạo với mặt đất góc $60^\circ$. Tính công.
- Chỉ thành phần lực theo hướng đi sinh công nên nhân với $\cos60^\circ$.
- $50\cdot20\cdot\frac12=500$.
! $500$ J
# Tọa độ điểm và vectơ :: 7
= Tọa độ từ vectơ đơn vị :: \vec u=x\vec i+y\vec j+z\vec k\quad\iff\vec u=(x;y;z)
? Viết tọa độ của $\vec u=2\vec i-\vec k$.
- Hệ số của $\vec i$, $\vec j$, $\vec k$ lần lượt là $2$, $0$, $-1$.
- Thiếu $\vec j$ thì ghi số $0$ ở giữa.
! $(2;0;-1)$
= Vectơ qua hai điểm :: \overrightarrow{AB}=(x_B-x_A;\ y_B-y_A;\ z_B-z_A)
? Cho $A(1;2;3)$, $B(4;0;5)$. Tìm $\overrightarrow{AB}$.
- Lấy tọa độ điểm cuối $B$ trừ điểm đầu $A$.
- $4-1=3$, $0-2=-2$, $5-3=2$.
! $(3;-2;2)$
= Đỉnh thứ tư của hình bình hành :: ABCD:\quad D=A+C-B
? Cho $A(1;0;2)$, $B(3;1;0)$, $C(4;5;1)$. Tìm $D$ để $ABCD$ là hình bình hành.
- $ABCD$ là hình bình hành khi $\overrightarrow{AD}=\overrightarrow{BC}$, suy ra $D=A+C-B$.
- $1+4-3=2$, $0+5-1=4$, $2+1-0=3$.
! $D(2;4;3)$
= Hình chiếu lên mặt phẳng tọa độ :: M(x;y;z)\text{ chiếu lên}\quad(Oxy):(x;y;0)\quad(Oyz):(0;y;z)\quad(Oxz):(x;0;z)
? Tìm hình chiếu của $M(3;-1;4)$ lên mặt phẳng $(Oxy)$.
- Mặt phẳng $(Oxy)$ gồm các điểm có $z=0$.
- Giữ $x$ và $y$, thay $z$ bằng $0$.
! $(3;-1;0)$
= Hình chiếu lên trục :: M(x;y;z)\text{ chiếu lên}\quad Ox:(x;0;0)\quad Oy:(0;y;0)\quad Oz:(0;0;z)
? Tính khoảng cách từ $M(3;-1;4)$ đến trục $Oz$.
- Hình chiếu của $M$ lên $Oz$ là $H(0;0;4)$.
- $MH=\sqrt{9+1+0}=\sqrt{10}$.
! $\sqrt{10}$
= Điểm đối xứng :: \text{qua }(Oxy):(x;y;-z)\quad\text{qua }Oz:(-x;-y;z)\quad\text{qua }O:(-x;-y;-z)
? Tìm điểm đối xứng của $M(3;-1;4)$ qua $(Oxy)$ và qua $Oz$.
- Mẹo: đối xứng qua cái gì thì giữ nguyên chữ có tên trong đó, các chữ còn lại đổi dấu.
- Qua $(Oxy)$ giữ $x,y$, đổi dấu $z$. Qua $Oz$ giữ $z$, đổi dấu $x,y$.
! $(3;-1;-4)$ và $(-3;1;4)$
# Tính toán với tọa độ :: 8
= Cộng, trừ, nhân với số :: \vec a\pm\vec b=(a_1\pm b_1;\,a_2\pm b_2;\,a_3\pm b_3)\quad k\vec a=(ka_1;ka_2;ka_3)
? Cho $\vec a=(1;2;0)$, $\vec b=(3;-1;1)$. Tìm $2\vec a-\vec b$.
- $2\vec a=(2;4;0)$.
- Trừ từng tọa độ: $2-3=-1$, $4+1=5$, $0-1=-1$.
! $(-1;5;-1)$
= Tích vô hướng theo tọa độ :: \vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3
? Tính $\vec a\cdot\vec b$ với $\vec a=(1;2;3)$, $\vec b=(4;-1;2)$.
- Nhân từng cặp tọa độ cùng vị trí rồi cộng lại.
- $1\cdot4+2\cdot(-1)+3\cdot2=8$.
! $8$
= Độ dài vectơ :: |\vec a|=\sqrt{a_1^2+a_2^2+a_3^2}
? Tính độ dài của $\vec a=(2;-1;2)$.
- Bình phương từng tọa độ, số âm bình phương thành dương.
- $\sqrt{4+1+4}=3$.
! $3$
= Khoảng cách hai điểm :: AB=\sqrt{a^2+b^2+c^2}\quad a=x_B-x_A\quad b=y_B-y_A\quad c=z_B-z_A
? Tính khoảng cách giữa $A(1;0;2)$ và $B(3;3;8)$.
- $\overrightarrow{AB}=(2;3;6)$.
- $\sqrt{4+9+36}=7$.
! $AB=7$
= Góc giữa hai vectơ :: \cos(\vec a,\vec b)=\frac{\vec a\cdot\vec b}{|\vec a|\,|\vec b|}
? Tính góc giữa $\vec a=(1;0;1)$ và $\vec b=(0;0;2)$.
- $\vec a\cdot\vec b=2$, $|\vec a|=\sqrt2$, $|\vec b|=2$.
- $\frac{2}{2\sqrt2}=\frac{\sqrt2}{2}$. Góc có cos bằng số này là $45^\circ$.
! $45^\circ$
= Hai vectơ vuông góc :: \vec a\perp\vec b\quad\iff a_1b_1+a_2b_2+a_3b_3=0
? Tìm $m$ để $\vec a=(2;1;-1)$ vuông góc với $\vec b=(1;m;4)$.
- Cho tích vô hướng bằng $0$: $2+m-4=0$.
- Giải ra $m$.
! $m=2$
= Hai vectơ cùng phương :: \vec a=k\vec b\quad\iff a_1=kb_1,\ a_2=kb_2,\ a_3=kb_3
? Tìm $m,n$ để $\vec a=(2;m;6)$ cùng phương với $\vec b=(1;-2;n)$.
- So tọa độ thứ nhất: $2=k\cdot1$ nên $k=2$.
- $m=2\cdot(-2)$, còn $6=2n$.
! $m=-4$, $n=3$
= Ba điểm thẳng hàng :: \overrightarrow{AB}=k\,\overrightarrow{AC}
? $A(1;1;1)$, $B(2;3;4)$, $C(3;5;7)$ có thẳng hàng không?
- $\overrightarrow{AB}=(1;2;3)$, $\overrightarrow{AC}=(2;4;6)$.
- $\overrightarrow{AC}=2\overrightarrow{AB}$ nên cùng phương, lại chung điểm $A$.
! Thẳng hàng
= Tọa độ trung điểm :: M\left(\tfrac{x_A+x_B}{2};\ \tfrac{y_A+y_B}{2};\ \tfrac{z_A+z_B}{2}\right)
? Tìm trung điểm của $A(1;2;3)$ và $B(5;0;-1)$.
- Lấy trung bình cộng từng tọa độ.
- $\frac{1+5}{2}=3$, $\frac{2+0}{2}=1$, $\frac{3-1}{2}=1$.
! $(3;1;1)$
= Tọa độ trọng tâm :: G\left(\tfrac{x_A+x_B+x_C}{3};\ \tfrac{y_A+y_B+y_C}{3};\ \tfrac{z_A+z_B+z_C}{3}\right)
? Tìm trọng tâm tam giác có ba đỉnh $A(1;0;2)$, $B(2;3;1)$, $C(3;3;0)$.
- Cộng ba tọa độ cùng loại rồi chia $3$. Tứ diện thì cộng bốn đỉnh rồi chia $4$.
- $\frac{1+2+3}{3}=2$, $\frac{0+3+3}{3}=2$, $\frac{2+1+0}{3}=1$.
! $G(2;2;1)$
= Điểm chia đoạn thẳng :: \overrightarrow{AM}=k\overrightarrow{AB}\quad\Rightarrow M=A+k\,(B-A)
? Cho $A(1;1;0)$, $B(4;7;3)$. Tìm $M$ trên đoạn $AB$ sao cho $AM=2MB$.
- $AM$ chiếm $2$ phần trong $3$ phần nên $k=\frac23$.
- $\overrightarrow{AB}=(3;6;3)$, nhân $\frac23$ được $(2;4;2)$, rồi cộng vào $A$.
! $M(3;5;2)$
@ Chương 3
# Khoảng biến thiên, tứ phân vị :: 9
= Giá trị đại diện :: x_i=\frac{a_i+a_{i+1}}{2}
? Tìm giá trị đại diện của nhóm $[20;30)$.
- Lấy điểm chính giữa nhóm: $\frac{20+30}{2}=25$.
! $25$
= Khoảng biến thiên :: R=a_{k+1}-a_1
? Bảng số liệu có các nhóm từ $[10;20)$ đến $[50;60)$, nhóm nào cũng có số liệu. Tính khoảng biến thiên.
- Lấy đầu phải nhóm cuối trừ đầu trái nhóm đầu. Nhóm có tần số $0$ ở hai đầu thì bỏ qua.
- $60-10=50$.
! $R=50$
= Tìm nhóm chứa tứ phân vị :: \text{nhóm đầu tiên có}\quad\text{tần số tích lũy}\ge\frac{in}{4}
? Bốn nhóm có tần số $5;10;20;5$. Nhóm nào chứa $Q_1$, nhóm nào chứa $Q_3$?
- $n=40$ nên $\frac n4=10$ và $\frac{3n}{4}=30$.
- Tần số tích lũy lần lượt là $5;15;35;40$. Số đầu tiên từ $10$ trở lên là $15$, từ $30$ trở lên là $35$.
! $Q_1$ ở nhóm $2$, $Q_3$ ở nhóm $3$
= Tứ phân vị thứ i :: Q_i=a_p+\frac{\frac{in}{4}-C}{m_p}\,(a_{p+1}-a_p)
? Các nhóm $[10;20)$, $[20;30)$, $[30;40)$, $[40;50)$ có tần số $5;10;20;5$. Tính $Q_1$.
- $n=40$, $\frac n4=10$ nên $Q_1$ nằm ở nhóm $[20;30)$, có $m_p=10$.
- $C$ là tổng tần số các nhóm đứng trước: $C=5$.
- $20+\frac{10-5}{10}\cdot10=25$.
! $Q_1=25$
= Trung vị :: M_e=Q_2=a_p+\frac{\frac n2-C}{m_p}\,(a_{p+1}-a_p)
? Vẫn bảng trên (tần số $5;10;20;5$). Tính trung vị.
- $\frac n2=20$ nên trung vị nằm ở nhóm $[30;40)$, có $m_p=20$.
- Trước đó có $C=5+10=15$.
- $30+\frac{20-15}{20}\cdot10=32{,}5$.
! $M_e=32{,}5$
= Khoảng tứ phân vị :: \Delta_Q=Q_3-Q_1
? Vẫn bảng trên, biết $Q_1=25$. Tính $\Delta_Q$.
- $Q_3$ ở nhóm $[30;40)$: $30+\frac{30-15}{20}\cdot10=37{,}5$.
- $37{,}5-25=12{,}5$. Số này đo độ phân tán của nửa số liệu ở giữa.
! $\Delta_Q=12{,}5$
= Giá trị ngoại lệ :: x<Q_1-1{,}5\Delta_Q\quad\text{hoặc }x>Q_3+1{,}5\Delta_Q
? Với $Q_1=25$, $Q_3=37{,}5$, giá trị $60$ có phải ngoại lệ không?
- $\Delta_Q=12{,}5$ nên $1{,}5\cdot12{,}5=18{,}75$.
- Ngưỡng trên: $37{,}5+18{,}75=56{,}25$, mà $60$ lớn hơn ngưỡng này.
! Có, $60$ là giá trị ngoại lệ
# Phương sai, độ lệch chuẩn :: 10
= Số trung bình :: \overline x=\frac{m_1x_1+m_2x_2+\dots+m_kx_k}{n}
? Các nhóm $[0;10)$, $[10;20)$, $[20;30)$ có tần số $2;5;3$. Tính số trung bình.
- Thay mỗi nhóm bằng giá trị đại diện $5;15;25$.
- $\frac{2\cdot5+5\cdot15+3\cdot25}{10}=16$.
! $\overline x=16$
= Phương sai :: s^2=\frac{m_1(x_1-\overline x)^2+\dots+m_k(x_k-\overline x)^2}{n}
? Vẫn số liệu trên, $\overline x=16$. Tính phương sai.
- Độ lệch so với trung bình: $5-16=-11$, $15-16=-1$, $25-16=9$.
- Bình phương rồi nhân tần số: $\frac{2\cdot121+5\cdot1+3\cdot81}{10}=49$.
! $s^2=49$
= Phương sai, cách tính nhanh :: s^2=\frac{m_1x_1^2+\dots+m_kx_k^2}{n}-\overline x^2
? Tính lại phương sai trên bằng cách nhanh.
- Trung bình của các bình phương: $\frac{2\cdot25+5\cdot225+3\cdot625}{10}=305$.
- Trừ bình phương của trung bình: $305-16^2=49$.
! $s^2=49$
= Độ lệch chuẩn :: s=\sqrt{s^2}
? Phương sai bằng $49$ (điểm²). Độ lệch chuẩn là bao nhiêu?
- Lấy căn để về cùng đơn vị với số liệu: $\sqrt{49}=7$.
! $s=7$ điểm
= So sánh độ đồng đều :: s\text{ nhỏ hơn}\Rightarrow\text{số liệu đều hơn, ổn định hơn}
? Hai lớp cùng điểm trung bình $7$. Lớp A có $s=0{,}8$, lớp B có $s^2=1{,}44$. Lớp nào học đều hơn?
- Đưa về cùng một loại số: $s_B=\sqrt{1{,}44}=1{,}2$.
- $0{,}8<1{,}2$ nên điểm lớp A tập trung quanh trung bình hơn.
! Lớp A
@ Chương 4
# Bảng nguyên hàm :: 11
= Nguyên hàm của hằng số :: \int k\,dx=kx+C
? Tính $\int5\,dx$.
- Hàm nào có đạo hàm bằng $5$? Đó là $5x$.
- Cộng thêm hằng số $C$ vì đạo hàm của hằng số bằng $0$.
! $5x+C$
= Nguyên hàm lũy thừa :: \int x^{\alpha}dx=\frac{x^{\alpha+1}}{\alpha+1}+C\quad(\alpha\ne-1)
? Tính $\int(x^4+6x)dx$.
- Tăng số mũ lên $1$ rồi chia cho số mũ mới: $x^4$ cho $\frac{x^5}{5}$.
- $6x$ cho $6\cdot\frac{x^2}{2}$, tức $3x^2$.
! $\frac{x^5}{5}+3x^2+C$
= Nguyên hàm của căn :: \int\sqrt x\,dx=\frac23x\sqrt x+C,\quad\int\frac{dx}{\sqrt x}=2\sqrt x+C
? Tính $\int_1^4\frac{dx}{\sqrt x}$.
- Nguyên hàm là $2\sqrt x$.
- Thay cận: $2\sqrt4-2\sqrt1=2$.
! $2$
= Nguyên hàm của 1/x :: \int\frac1x\,dx=\ln|x|+C
? Tính $\int\left(\frac3x+2\right)dx$.
- $\frac3x=3\cdot\frac1x$ nên cho $3\ln|x|$. Nhớ dấu giá trị tuyệt đối.
- $2$ cho $2x$.
! $3\ln|x|+2x+C$
= Nguyên hàm của 1/x² :: \int\frac{1}{x^2}\,dx=-\frac1x+C
? Tính $\int\frac{4}{x^2}dx$.
- Viết $\frac{1}{x^2}=x^{-2}$, tăng số mũ thành $-1$ rồi chia cho $-1$.
- Không được viết thành $\ln x^2$.
! $-\frac4x+C$
= Nguyên hàm hàm mũ :: \int e^xdx=e^x+C,\quad\int a^xdx=\frac{a^x}{\ln a}+C
? Tính $\int(3^x+2e^x)dx$.
- Đạo hàm $3^x$ thì nhân $\ln3$, nguyên hàm thì chia $\ln3$.
- $2e^x$ giữ nguyên.
! $\frac{3^x}{\ln3}+2e^x+C$
= Nguyên hàm của sin, cos :: \int\sin x\,dx=-\cos x+C,\quad\int\cos x\,dx=\sin x+C
? Tính $\int(2\cos x-\sin x)dx$.
- $\int2\cos x\,dx=2\sin x+C$.
- $\int\sin x\,dx=-\cos x+C$, trước nó có dấu trừ nên thành $+\cos x$.
! $2\sin x+\cos x+C$
= Nguyên hàm ra tan, cot :: \int\frac{dx}{\cos^2x}=\tan x+C,\quad\int\frac{dx}{\sin^2x}=-\cot x+C
? Tính $\int\tan^2x\,dx$.
- Chưa có trong bảng nên đổi: $\tan^2x=\frac{1}{\cos^2x}-1$.
- Lấy nguyên hàm từng số hạng: $\tan x$ và $x$.
! $\tan x-x+C$
# Nguyên hàm: tính chất và mở rộng :: 11
= Tổng, hiệu và hệ số :: \int\big(kf(x)\pm g(x)\big)dx=k\int f(x)dx\pm\int g(x)dx
? Tính $\int(6x^2-4x+1)dx$.
- Tách ra ba phần, đưa hệ số ra ngoài.
- $6\cdot\frac{x^3}{3}$, $4\cdot\frac{x^2}{2}$ và $x$.
! $2x^3-2x^2+x+C$
= Tích thì phải khai triển trước :: \int f(x)g(x)dx\ne\int f(x)dx\cdot\int g(x)dx
? Tính $\int x(x+2)dx$.
- Không lấy nguyên hàm từng thừa số. Nhân ra trước: $x(x+2)=x^2+2x$.
- Rồi mới lấy nguyên hàm.
! $\frac{x^3}{3}+x^2+C$
= Tìm hằng số C :: F(x_0)=y_0\quad\Rightarrow C
? Tìm $F(x)$ biết $F'(x)=2x$ và $F(1)=5$.
- $F(x)=x^2+C$.
- Thay $x=1$: $1+C=5$ nên $C=4$.
! $F(x)=x^2+4$
= Tìm vận tốc từ gia tốc :: v(t)=v_0+\int_0^ta(u)du
? Xe đang chạy $10$ m/s thì tăng tốc với $a(t)=2t$ (m/s²). Tính vận tốc sau $3$ giây.
- $v(t)=t^2+C$, lúc $t=0$ có $v=10$ nên $C=10$.
- $v(3)=9+10=19$.
! $19$ m/s
= Lũy thừa của ax+b (mở rộng) :: \int(ax+b)^ndx=\frac1a\cdot\frac{(ax+b)^{n+1}}{n+1}+C
? Tính $\int(2x+1)^3dx$.
- Làm như $\int u^3du$ được $\frac{(2x+1)^4}{4}$.
- Chia thêm cho hệ số của $x$ là $2$.
! $\frac{(2x+1)^4}{8}+C$
= Phân thức 1/(ax+b) (mở rộng) :: \int\frac{dx}{ax+b}=\frac1a\ln|ax+b|+C
? Tính $\int\frac{dx}{3x-2}$.
- Dạng $\frac1u$ cho $\ln|u|$ với $u=3x-2$.
- Chia cho hệ số của $x$ là $3$.
! $\frac13\ln|3x-2|+C$
= Mũ và lượng giác của ax+b (mở rộng) :: \int e^{ax+b}dx=\frac1ae^{ax+b}+C\quad\int\cos(ax+b)dx=\frac1a\sin(ax+b)+C\quad\int\sin(ax+b)dx=-\frac1a\cos(ax+b)+C
? Tính $\int(e^{2x}+\cos3x)dx$.
- $e^{2x}$: giữ nguyên rồi chia $2$.
- $\cos3x$: thành $\sin3x$ rồi chia $3$.
! $\frac12e^{2x}+\frac13\sin3x+C$
# Tích phân :: 12
= Newton – Leibniz :: \int_a^bf(x)dx=F(b)-F(a)
? Tính $\int_1^3(2x+1)dx$.
- Nguyên hàm $F(x)=x^2+x$.
- Lấy giá trị ở cận trên trừ cận dưới: $F(3)=12$, $F(1)=2$, nên $12-2=10$.
! $10$
= Tích phân của đạo hàm :: \int_a^bf'(x)dx=f(b)-f(a)
? Cho $f(1)=3$ và $\int_1^4f'(x)dx=7$. Tính $f(4)$.
- $f(4)-f(1)=7$.
- $f(4)=7+3=10$.
! $f(4)=10$
= Đổi cận :: \int_b^af(x)dx=-\int_a^bf(x)dx,\quad\int_a^af(x)dx=0
? Cho $\int_0^2f(x)dx=5$. Tính $\int_2^03f(x)dx$.
- Đổi hai cận thì đổi dấu: $\int_2^0f(x)dx$ bằng $-5$.
- Nhân hệ số: $3\cdot(-5)=-15$.
! $-15$
= Nối đoạn :: \int_a^bf(x)dx+\int_b^cf(x)dx=\int_a^cf(x)dx
? Cho $\int_0^2f(x)dx=3$, $\int_0^5f(x)dx=7$. Tính $\int_2^5f(x)dx$.
- Đoạn $[0;5]$ gồm $[0;2]$ và $[2;5]$.
- Lấy cả đoạn trừ phần đã biết: $7-3=4$.
! $4$
= Tổng, hiệu và hệ số của tích phân :: \int_a^b(kf\pm g)dx=k\int_a^bf\,dx\pm\int_a^bg\,dx
? Cho $\int_0^1f(x)dx=2$, $\int_0^1g(x)dx=-1$. Tính $\int_0^1\big(3f(x)-g(x)\big)dx$.
- Tách ra: $3\cdot2-(-1)=7$. Cẩn thận trừ một số âm.
! $7$
= Tích phân có dấu giá trị tuyệt đối :: \int_a^b|f|dx=\left|\int_a^cf\,dx\right|+\left|\int_c^bf\,dx\right|\quad\text{(khi }f\text{ chỉ đổi dấu tại }c)
? Tính $\int_0^3|x-1|dx$.
- $x-1$ đổi dấu tại $x=1$ nên tách thành $[0;1]$ và $[1;3]$.
- Trên $[0;1]$ là $\int_0^1(1-x)dx$, bằng $\frac12$. Trên $[1;3]$ là $\int_1^3(x-1)dx$, bằng $2$.
- Cộng lại: $\frac12+2=\frac52$.
! $\frac52$
= Hàm chẵn, hàm lẻ trên [−a; a] :: f\text{ lẻ: }\int_{-a}^af\,dx=0\quad f\text{ chẵn: }\int_{-a}^af\,dx=2\int_0^af\,dx
? Tính $\int_{-2}^2(x^3+3x^2)dx$.
- $x^3$ là hàm lẻ nên phần này bằng $0$.
- $3x^2$ là hàm chẵn: $2\int_0^23x^2dx$, mà $\int_0^23x^2dx$ bằng $8$, nên được $2\cdot8=16$.
! $16$
= Quãng đường :: s=\int_{t_1}^{t_2}|v(t)|dt
? Xe đang chạy thì phanh, $v(t)=20-4t$ (m/s). Từ lúc phanh đến khi dừng xe đi bao xa?
- Xe dừng khi $v=0$: $20-4t=0$ nên $t=5$.
- $s=\int_0^5(20-4t)dt$, nguyên hàm $20t-2t^2$, tại $5$: $100-50=50$.
! $50$ m
= Giá trị trung bình :: \overline f=\frac{1}{b-a}\int_a^bf(x)dx
? Nhiệt độ sau $x$ giờ là $f(x)=x^2+20$ (°C). Tính nhiệt độ trung bình trong $3$ giờ đầu.
- $\int_0^3(x^2+20)dx$, nguyên hàm $\frac{x^3}{3}+20x$, tại $3$: $9+60=69$.
- Chia cho độ dài khoảng thời gian: $\frac{69}{3}=23$.
! $23$ °C
= Biến thiên của đại lượng :: F(b)=F(a)+\int_a^bF'(x)dx
? Bể đang có $100$ lít, nước chảy vào với tốc độ $6t$ lít/phút. Sau $5$ phút bể có bao nhiêu lít?
- Lượng nước thêm: $\int_0^56t\,dt$, nguyên hàm $3t^2$, bằng $3\cdot25=75$.
- Cộng với lượng có sẵn: $100+75=175$.
! $175$ lít
# Diện tích, thể tích :: 13
= Diện tích với trục hoành :: S=\int_a^b|f(x)|dx
? Tính diện tích hình phẳng giới hạn bởi $y=x^2-1$, trục $Ox$, $x=0$ và $x=1$.
- Trên $[0;1]$ có $x^2-1\le0$ nên $|x^2-1|=1-x^2$.
- $\int_0^1(1-x^2)dx$, nguyên hàm $x-\frac{x^3}{3}$, bằng $1-\frac13=\frac23$.
! $S=\frac23$
= Diện tích giữa hai đồ thị :: S=\int_a^b|f(x)-g(x)|dx
? Tính diện tích hình phẳng giới hạn bởi $y=x^2$ và $y=2x$.
- Tìm cận: $x^2=2x$ khi $x=0$ hoặc $x=2$.
- Trên $(0;2)$ đường $y=2x$ nằm trên, lấy trên trừ dưới: $2x-x^2$.
- Nguyên hàm $x^2-\frac{x^3}{3}$, tại $2$: $4-\frac83=\frac43$.
! $S=\frac43$
= Diện tích parabol và đường thẳng :: S=\frac{|a|}{6}(x_2-x_1)^3
? Kiểm tra nhanh kết quả trên bằng công thức này.
- Hệ số bậc hai $a=1$, hai hoành độ giao điểm $0$ và $2$.
- $\frac16\cdot2^3=\frac43$, khớp.
! $S=\frac43$
= Diện tích cổng parabol :: S=\frac23\cdot\text{đáy}\cdot\text{cao}
? Cổng hình parabol rộng $6$ m, cao $4$ m, làm cửa kính giá $500$ nghìn đồng mỗi m². Tính số tiền.
- Diện tích: $\frac23\cdot6\cdot4=16$ (m²).
- Số tiền: $16\cdot500=8000$ (nghìn đồng).
! $8$ triệu đồng
= Thể tích theo thiết diện :: V=\int_a^bS(x)dx
? Vật thể nằm giữa $x=0$ và $x=3$, cắt vuông góc với $Ox$ tại $x$ được hình vuông cạnh $x$. Tính thể tích.
- Diện tích thiết diện $S(x)=x^2$.
- $\int_0^3x^2dx$, nguyên hàm $\frac{x^3}{3}$, bằng $\frac{27}{3}=9$.
! $V=9$
= Khối tròn xoay :: V=\pi\int_a^bf^2(x)dx
? Quay hình phẳng giới hạn bởi $y=\sqrt x$, $Ox$, $x=0$, $x=4$ quanh $Ox$. Tính thể tích.
- Bình phương hàm số trước: $(\sqrt x)^2=x$.
- $\pi\int_0^4x\,dx$, nguyên hàm $\frac{x^2}{2}$, tại $4$ bằng $8$. Đừng quên $\pi$.
! $V=8\pi$
= Tròn xoay giữa hai đồ thị :: V=\pi\int_a^b\left|f^2(x)-g^2(x)\right|dx
? Quay hình phẳng giới hạn bởi $y=x$ và $y=x^2$ quanh $Ox$. Tính thể tích.
- Hai đường cắt nhau tại $x=0$ và $x=1$.
- Lấy hiệu của hai bình phương, không phải bình phương của hiệu: $x^2-x^4$.
- $\frac13-\frac15=\frac{2}{15}$, nhân với $\pi$.
! $V=\frac{2\pi}{15}$
= Khối cầu và chỏm cầu :: V_{\text{chỏm}}=\pi h^2\left(R-\frac h3\right)
? Bát hình chỏm cầu của mặt cầu bán kính $R=6$ cm, sâu $h=3$ cm. Tính sức chứa.
- $\pi\cdot3^2\cdot\left(6-\frac33\right)=45\pi$.
- Lấy $\pi\approx3{,}14$.
! $45\pi$, khoảng $141$ cm³
@ Chương 5
# Phương trình mặt phẳng :: 14
= Tích có hướng :: [\vec u,\vec v]=(a;b;c)\quad a=u_2v_3-u_3v_2\quad b=u_3v_1-u_1v_3\quad c=u_1v_2-u_2v_1
? Tính $[\vec u,\vec v]$ với $\vec u=(1;0;2)$, $\vec v=(0;1;1)$.
- $a=0\cdot1-2\cdot1=-2$. Tìm tọa độ nào thì che cột đó đi.
- $b=2\cdot0-1\cdot1=-1$ và $c=1\cdot1-0\cdot0=1$.
- Kiểm tra: tích vô hướng với $\vec u$ là $-2+0+2=0$, đúng.
! $(-2;-1;1)$
= Mặt phẳng qua điểm, có pháp tuyến :: A(x-x_0)+B(y-y_0)+C(z-z_0)=0
? Viết mặt phẳng qua $M(1;2;0)$ có vectơ pháp tuyến $\vec n=(2;-1;3)$.
- $2(x-1)-1(y-2)+3(z-0)=0$.
- Khai triển: $2x-2-y+2+3z=0$.
! $2x-y+3z=0$
= Mặt phẳng song song với mặt phẳng cho trước :: (Q)\parallel(P)\quad\Rightarrow(Q):Ax+By+Cz+D'=0
? Viết mặt phẳng qua $M(1;1;2)$, song song với $x-2y+z+3=0$.
- Giữ nguyên phần chứa $x,y,z$: $x-2y+z+D'=0$.
- Thay tọa độ $M$: $1-2+2+D'=0$ nên $D'=-1$, khác $3$ nên thỏa mãn.
! $x-2y+z-1=0$
= Mặt phẳng qua ba điểm :: \vec n=[\overrightarrow{AB},\overrightarrow{AC}]
? Viết mặt phẳng qua $A(1;0;0)$, $B(0;1;0)$, $C(0;0;2)$.
- $\overrightarrow{AB}=(-1;1;0)$, $\overrightarrow{AC}=(-1;0;2)$.
- Tích có hướng $\vec n=(2;2;1)$.
- Qua $A$: $2(x-1)+2y+z=0$.
! $2x+2y+z-2=0$
= Mặt phẳng đoạn chắn :: \frac xa+\frac yb+\frac zc=1
? Viết mặt phẳng cắt ba trục tại $(2;0;0)$, $(0;3;0)$, $(0;0;6)$.
- $a=2$, $b=3$, $c=6$ nên $\frac x2+\frac y3+\frac z6=1$.
- Nhân hai vế với $6$ cho hết mẫu.
! $3x+2y+z-6=0$
= Mặt phẳng trung trực của AB :: \text{qua trung điểm của }AB,\quad\vec n=\overrightarrow{AB}
? Viết mặt phẳng trung trực của đoạn $AB$ với $A(0;0;0)$, $B(2;4;0)$.
- Trung điểm $I(1;2;0)$.
- $\overrightarrow{AB}=(2;4;0)$, chọn gọn hơn $\vec n=(1;2;0)$.
- $(x-1)+2(y-2)=0$.
! $x+2y-5=0$
= Khoảng cách từ điểm đến mặt phẳng :: d=\frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}
? Tính khoảng cách từ $M(1;2;3)$ đến $2x-y+2z+3=0$.
- Tử số: thay tọa độ $M$ vào vế trái, $2-2+6+3=9$.
- Mẫu số: $\sqrt{4+1+4}=3$.
- $\frac93=3$.
! $d=3$
= Khoảng cách hai mặt phẳng song song :: d=\frac{|D-D'|}{\sqrt{A^2+B^2+C^2}}
? Tính khoảng cách giữa $x+2y-2z+1=0$ và $2x+4y-4z+14=0$.
- Đưa về cùng hệ số: chia phương trình thứ hai cho $2$ được $x+2y-2z+7=0$.
- $\frac{7-1}{\sqrt{1+4+4}}=2$.
! $d=2$
= Hai mặt phẳng song song :: \frac{A}{A'}=\frac{B}{B'}=\frac{C}{C'}\ne\frac{D}{D'}
? $x-2y+z+1=0$ và $2x-4y+2z+5=0$ có song song không?
- Tỉ số hệ số của $x,y,z$ đều bằng $\frac12$.
- Tỉ số hệ số tự do là $\frac15$, khác $\frac12$ nên không trùng nhau.
! Song song
= Hai mặt phẳng vuông góc :: AA'+BB'+CC'=0
? Tìm $m$ để $x+y-z=0$ vuông góc với $2x-y+mz+3=0$.
- Hai pháp tuyến $(1;1;-1)$ và $(2;-1;m)$ phải vuông góc.
- $2-1-m=0$.
! $m=1$
= Hình chiếu của điểm lên mặt phẳng :: H=M-k\,\vec n\quad k=\frac{Ax_0+By_0+Cz_0+D}{A^2+B^2+C^2}
? Tìm hình chiếu của $M(3;2;4)$ lên $x+2y+2z-6=0$.
- Thay $M$ vào vế trái: $3+4+8-6=9$. Tổng bình phương hệ số: $1+4+4=9$. Vậy $k=1$.
- $H=(3-1;\ 2-2;\ 4-2)$.
- Thử lại: $2+0+4-6=0$, đúng là nằm trên mặt phẳng.
! $H(2;0;2)$
# Phương trình đường thẳng :: 15
= Phương trình tham số :: x=x_0+at,\quad y=y_0+bt,\quad z=z_0+ct
? Viết phương trình tham số của đường thẳng qua $M(1;0;2)$ có vectơ chỉ phương $\vec u=(3;-1;4)$.
- Số đứng một mình là tọa độ điểm $M$.
- Số nhân với $t$ là tọa độ $\vec u$.
! $x=1+3t,\ y=-t,\ z=2+4t$
= Phương trình chính tắc :: \frac{x-x_0}{a}=\frac{y-y_0}{b}=\frac{z-z_0}{c}\quad(abc\ne0)
? Điểm $N(4;-1;6)$ có thuộc $\frac{x-1}{3}=\frac{y}{-1}=\frac{z-2}{4}$ không?
- Thay tọa độ $N$: $\frac{4-1}{3}=1$, $\frac{-1}{-1}=1$, $\frac{6-2}{4}=1$.
- Ba tỉ số bằng nhau.
! Có
= Đường thẳng qua hai điểm :: \vec u=\overrightarrow{AB}
? Viết phương trình chính tắc của đường thẳng qua $A(1;1;0)$ và $B(2;3;5)$.
- $\overrightarrow{AB}=(1;2;5)$ là vectơ chỉ phương.
- Lấy điểm $A$ để viết.
! $\frac{x-1}{1}=\frac{y-1}{2}=\frac z5$
= Đường thẳng vuông góc mặt phẳng :: \vec u_d=\vec n_{(P)}
? Viết đường thẳng qua $M(1;0;1)$, vuông góc với $x-2y+3z+1=0$.
- Vuông góc với mặt phẳng thì cùng phương với pháp tuyến: $\vec u=(1;-2;3)$.
- Ghép với điểm $M$.
! $x=1+t,\ y=-2t,\ z=1+3t$
= Giao điểm của đường thẳng và mặt phẳng :: \text{thay }x,y,z\text{ theo }t\text{ vào mặt phẳng}
? Tìm giao điểm của $x=1+t,\ y=-t,\ z=2t$ với $x+y+z-5=0$.
- Thay vào: $(1+t)+(-t)+2t-5=0$, thu gọn $2t=4$ nên $t=2$.
- Thay $t=2$ ngược lại vào đường thẳng.
! $(3;-2;4)$
= Giao tuyến hai mặt phẳng :: \vec u=[\vec n_1,\vec n_2]
? Tìm vectơ chỉ phương của giao tuyến hai mặt phẳng $x+y=0$ và $y+z=0$.
- $\vec n_1=(1;1;0)$, $\vec n_2=(0;1;1)$. Giao tuyến vuông góc với cả hai.
- $[\vec n_1,\vec n_2]=(1;-1;1)$.
! $\vec u=(1;-1;1)$
= Hai đường thẳng song song, trùng nhau :: \vec u_1=k\vec u_2\quad\text{song song khi thêm }M_1\notin d_2
? Xét vị trí của $d_1$ qua $M_1(1;0;0)$, $\vec u_1=(1;2;-1)$ và $d_2:\ x=2t,\ y=4t,\ z=-2t$.
- $\vec u_2=(2;4;-2)$ gấp đôi $\vec u_1$ nên song song hoặc trùng.
- $M_1$ thuộc $d_2$ thì $2t=1$ và $4t=0$, vô lí.
! Song song
= Hai đường thẳng cắt nhau :: [\vec u_1,\vec u_2]\ne\vec0\quad\text{và }[\vec u_1,\vec u_2]\cdot\overrightarrow{M_1M_2}=0
? $d_1$ có $\vec u_1=(1;0;0)$, $d_2$ có $\vec u_2=(0;1;0)$, $\overrightarrow{M_1M_2}=(2;3;0)$. Hai đường thẳng có cắt nhau không?
- $[\vec u_1,\vec u_2]=(0;0;1)$, khác $\vec0$ nên không song song.
- Nhân vô hướng với $\overrightarrow{M_1M_2}$: $0\cdot2+0\cdot3+1\cdot0=0$.
! Cắt nhau
= Hai đường thẳng chéo nhau :: [\vec u_1,\vec u_2]\cdot\overrightarrow{M_1M_2}\ne0
? Vẫn hai vectơ chỉ phương trên nhưng $\overrightarrow{M_1M_2}=(2;3;4)$. Vị trí thế nào?
- $0\cdot2+0\cdot3+1\cdot4=4$, khác $0$ nên hai đường không cùng nằm trong một mặt phẳng.
! Chéo nhau
= Hình chiếu của điểm lên đường thẳng :: H\in d,\quad\overrightarrow{MH}\cdot\vec u=0
? Tìm hình chiếu của $M(2;3;1)$ lên $d:\ x=t,\ y=t,\ z=1$.
- $H(t;t;1)$ nên $\overrightarrow{MH}=(t-2;t-3;0)$.
- Nhân với $\vec u=(1;1;0)$: $2t-5=0$ nên $t=\frac52$.
! $H\left(\frac52;\frac52;1\right)$
= Khoảng cách từ điểm đến đường thẳng (mở rộng) :: d=\frac{\left|[\overrightarrow{M_0M},\vec u]\right|}{|\vec u|}
? Tính khoảng cách từ $M(3;4;5)$ đến trục $Oz$.
- Lấy $M_0$ là gốc $O$, $\vec u=(0;0;1)$.
- $[\overrightarrow{OM},\vec u]=(4;-3;0)$, độ dài $\sqrt{16+9}=5$.
! $d=5$
= Khoảng cách hai đường thẳng chéo nhau (mở rộng) :: d=\frac{\left|[\vec u_1,\vec u_2]\cdot\overrightarrow{M_1M_2}\right|}{\left|[\vec u_1,\vec u_2]\right|}
? $\vec u_1=(1;0;0)$, $\vec u_2=(0;1;0)$, $\overrightarrow{M_1M_2}=(2;3;4)$. Tính khoảng cách.
- Tử số đã tính ở trên bằng $4$.
- Mẫu số là độ dài của $(0;0;1)$, bằng $1$.
! $d=4$
# Góc trong không gian :: 16
= Góc hai đường thẳng :: \cos\varphi=\frac{|\vec u_1\cdot\vec u_2|}{|\vec u_1|\,|\vec u_2|}
? Tính góc giữa hai đường thẳng có vectơ chỉ phương $(1;1;0)$ và $(0;-1;1)$.
- Tích vô hướng bằng $-1$, lấy giá trị tuyệt đối thành $1$ vì góc giữa hai đường thẳng không tù.
- $\frac{1}{\sqrt2\cdot\sqrt2}=\frac12$.
! $60^\circ$
= Góc đường thẳng và mặt phẳng :: \sin\varphi=\frac{|\vec u\cdot\vec n|}{|\vec u|\,|\vec n|}
? Tính góc giữa đường thẳng có $\vec u=(1;0;1)$ và mặt phẳng $(Oxy)$.
- $(Oxy)$ có pháp tuyến $\vec n=(0;0;1)$, tích vô hướng bằng $1$.
- Công thức này cho **sin**: $\frac{1}{\sqrt2\cdot1}=\frac{\sqrt2}{2}$.
! $45^\circ$
= Góc hai mặt phẳng :: \cos\varphi=\frac{|\vec n_1\cdot\vec n_2|}{|\vec n_1|\,|\vec n_2|}
? Mái nhà nằm trên $x+2y+2z=0$, mặt đất là $z=0$. Mái nghiêng bao nhiêu độ?
- $\vec n_1=(1;2;2)$ dài $3$, $\vec n_2=(0;0;1)$ dài $1$, tích vô hướng bằng $2$.
- $\cos\varphi=\frac23$, bấm máy tính ra góc.
! khoảng $48^\circ$
# Phương trình mặt cầu :: 17
= Mặt cầu tâm I(a; b; c) :: (x-a)^2+(y-b)^2+(z-c)^2=R^2
? Viết mặt cầu tâm $I(1;-2;3)$, bán kính $4$.
- Trừ tọa độ tâm: $y-(-2)$ thành $y+2$.
- Vế phải là $R^2$, tức $4^2=16$.
! $(x-1)^2+(y+2)^2+(z-3)^2=16$
= Mặt cầu dạng khai triển :: x^2+y^2+z^2-2ax-2by-2cz+d=0\quad R=\sqrt{a^2+b^2+c^2-d}
? Tìm tâm và bán kính của $x^2+y^2+z^2-2x+4y-4=0$.
- Lấy hệ số của $x,y,z$ chia cho $-2$: tâm $I(1;-2;0)$.
- $R=\sqrt{1+4+0-(-4)}=3$. Ở đây $d=-4$ nên trừ thành cộng.
! $I(1;-2;0)$, $R=3$
= Mặt cầu đường kính AB :: I\text{ là trung điểm của }AB,\quad R=\frac{AB}{2}
? Viết mặt cầu đường kính $AB$ với $A(1;0;0)$, $B(3;4;4)$.
- Tâm là trung điểm $I(2;2;2)$.
- $AB=\sqrt{4+16+16}=6$ nên $R=3$.
! $(x-2)^2+(y-2)^2+(z-2)^2=9$
= Mặt cầu tiếp xúc mặt phẳng :: d\big(I,(P)\big)=R
? Tính bán kính mặt cầu tâm $I(1;1;1)$ tiếp xúc với $x+2y+2z+4=0$.
- Tiếp xúc thì khoảng cách từ tâm đến mặt phẳng bằng bán kính.
- $\frac{1+2+2+4}{\sqrt{1+4+4}}=3$.
! $R=3$
= Mặt phẳng cắt mặt cầu :: r=\sqrt{R^2-h^2}\quad h=d\big(I,(P)\big)<R
? Mặt cầu bán kính $5$ bị cắt bởi mặt phẳng cách tâm $3$. Tính bán kính đường tròn giao tuyến.
- Tam giác vuông có cạnh huyền $R=5$, một cạnh góc vuông $h=3$.
- $\sqrt{25-9}=4$.
! $r=4$
= Điểm nằm trong, ngoài mặt cầu :: IM<R:\text{ trong}\quad IM=R:\text{ trên}\quad IM>R:\text{ ngoài}
? Trạm phát sóng đặt ở $I(0;0;0)$, phủ sóng bán kính $5$ km. Nhà ở $M(2;3;3)$ có bắt được sóng không?
- $IM=\sqrt{4+9+9}=\sqrt{22}$, khoảng $4{,}69$.
- So với bán kính: $4{,}69<5$.
! Có
= Mặt phẳng tiếp xúc tại một điểm :: \vec n=\overrightarrow{IM}
? Viết mặt phẳng tiếp xúc với mặt cầu tâm $I(1;0;0)$ tại $M(2;2;2)$.
- Bán kính tại điểm tiếp xúc vuông góc với mặt phẳng: $\vec n=(1;2;2)$.
- $(x-2)+2(y-2)+2(z-2)=0$.
! $x+2y+2z-10=0$
@ Chương 6
# Xác suất có điều kiện :: 18
= Xác suất có điều kiện :: P(A\mid B)=\frac{P(A\cap B)}{P(B)}
? Trong lớp, $50\%$ học sinh thích Toán, $20\%$ thích cả Toán và Văn. Chọn một em thích Toán, xác suất em đó cũng thích Văn là bao nhiêu?
- Điều đã biết là "thích Toán", nên đó là biến cố $B$ nằm ở mẫu: $P(B)=0{,}5$.
- $\frac{0{,}2}{0{,}5}=0{,}4$.
! $0{,}4$
= Tính bằng cách đếm :: P(A\mid B)=\frac{n(A\cap B)}{n(B)}
? Gieo một xúc xắc, biết đã ra số chẵn. Tính xác suất ra số lớn hơn $3$.
- Biết ra số chẵn nên chỉ còn ba khả năng: $2;4;6$.
- Trong đó lớn hơn $3$ có $4$ và $6$, tức hai khả năng.
! $\frac23$
= Công thức nhân :: P(A\cap B)=P(B)\cdot P(A\mid B)
? Hộp có $6$ bi đỏ, $4$ bi xanh. Lấy lần lượt hai bi, không trả lại. Tính xác suất cả hai đều đỏ.
- Lần đầu đỏ: $\frac{6}{10}$.
- Đã lấy một bi đỏ nên còn $5$ đỏ trong $9$ bi: $\frac59$.
- $\frac{6}{10}\cdot\frac59=\frac13$.
! $\frac13$
= Biến cố đối :: P(\overline A)=1-P(A),\quad P(\overline A\mid B)=1-P(A\mid B)
? Biết trời mưa, xác suất Nam đi muộn là $0{,}4$. Biết trời mưa, xác suất Nam đi đúng giờ là bao nhiêu?
- "Đúng giờ" là đối của "muộn", với cùng điều kiện trời mưa.
- $1-0{,}4=0{,}6$.
! $0{,}6$
= Hai biến cố độc lập :: P(A\cap B)=P(A)\cdot P(B)\quad\iff P(A\mid B)=P(A)
? Hai xạ thủ bắn trúng với xác suất $0{,}8$ và $0{,}7$, bắn độc lập. Tính xác suất cả hai cùng trúng.
- Độc lập nên nhân thẳng, không cần xác suất có điều kiện.
- $0{,}8\cdot0{,}7=0{,}56$.
! $0{,}56$
= Kiểm tra tính độc lập :: P(A\cap B)\ne P(A)P(B)\quad\Rightarrow A,B\text{ không độc lập}
? $P(A)=0{,}5$, $P(B)=0{,}4$, $P(A\cap B)=0{,}3$. Hai biến cố có độc lập không?
- Tính tích: $0{,}5\cdot0{,}4=0{,}2$.
- So với $P(A\cap B)$: $0{,}2\ne0{,}3$.
! Không độc lập
= Quy tắc cộng :: P(A\cup B)=P(A)+P(B)-P(A\cap B)
? Hai xạ thủ trên cùng bắn. Tính xác suất có ít nhất một người trúng.
- Cộng hai xác suất thì trường hợp cả hai cùng trúng bị tính hai lần, phải trừ đi một lần.
- $0{,}8+0{,}7-0{,}56=0{,}94$.
! $0{,}94$
= Có ít nhất một lần :: P=1-(1-p)^n
? Ném bóng rổ mỗi lần trúng với xác suất $0{,}6$. Tính xác suất có ít nhất một lần trúng trong $3$ lần ném độc lập.
- Tính ngược: cả ba lần đều trượt, mỗi lần trượt $0{,}4$.
- $0{,}4^3=0{,}064$ rồi lấy $1-0{,}064=0{,}936$.
! $0{,}936$
# Xác suất toàn phần, Bayes :: 19
= Sơ đồ cây :: \text{đi dọc nhánh thì nhân},\quad\text{khác nhánh thì cộng}
? Hộp có $3$ bi đỏ, $2$ bi xanh. Lấy lần lượt hai bi không trả lại. Tính xác suất hai bi khác màu.
- Nhánh đỏ rồi xanh: $\frac35\cdot\frac24=\frac{3}{10}$.
- Nhánh xanh rồi đỏ: $\frac25\cdot\frac34=\frac{3}{10}$.
- Cộng hai nhánh: $\frac{3}{10}+\frac{3}{10}=\frac35$.
! $\frac35$
= Xác suất toàn phần :: P(A)=P(B)\,P(A\mid B)+P(\overline B)\,P(A\mid\overline B)
? Máy I làm $60\%$ sản phẩm, tỉ lệ lỗi $2\%$. Máy II làm phần còn lại, tỉ lệ lỗi $5\%$. Lấy một sản phẩm, tính xác suất bị lỗi.
- Lỗi từ máy I: $0{,}6\cdot0{,}02=0{,}012$.
- Lỗi từ máy II: $0{,}4\cdot0{,}05=0{,}02$.
- Cộng hai đường: $0{,}012+0{,}02=0{,}032$.
! $0{,}032$
= Toàn phần với ba trường hợp :: P(A)=P(B_1)P(A\mid B_1)+P(B_2)P(A\mid B_2)+P(B_3)P(A\mid B_3)
? Kho hàng lấy $50\%$ từ xưởng X, $30\%$ từ Y, $20\%$ từ Z, tỉ lệ lỗi lần lượt $1\%$, $2\%$, $4\%$. Tính tỉ lệ lỗi chung.
- Kiểm tra ba xưởng đủ cả kho: $0{,}5+0{,}3+0{,}2=1$.
- $0{,}5\cdot0{,}01+0{,}3\cdot0{,}02+0{,}2\cdot0{,}04=0{,}019$.
! $1{,}9\%$
= Công thức Bayes :: P(B\mid A)=\frac{P(B)\,P(A\mid B)}{P(A)}
? Vẫn hai máy ở trên. Lấy phải một sản phẩm lỗi, xác suất nó do máy I làm là bao nhiêu?
- Biết kết quả (lỗi), hỏi ngược nguyên nhân (máy nào) nên dùng Bayes.
- Phần lỗi do máy I là $0{,}012$, tổng phần lỗi là $0{,}032$.
- $\frac{0{,}012}{0{,}032}=0{,}375$.
! $0{,}375$
= Bayes viết đầy đủ :: P(B\mid A)=\frac{P(B)P(A\mid B)}{P(B)P(A\mid B)+P(\overline B)P(A\mid\overline B)}
? Bệnh có ở $1\%$ dân số. Người bệnh xét nghiệm dương tính $95\%$, người khỏe dương tính nhầm $5\%$. Một người dương tính thì khả năng mắc bệnh là bao nhiêu?
- Bệnh và dương tính: $0{,}01\cdot0{,}95=0{,}0095$.
- Khỏe nhưng dương tính: $0{,}99\cdot0{,}05=0{,}0495$.
- Lấy phần bệnh chia cho tổng: $\frac{0{,}0095}{0{,}0095+0{,}0495}\approx0{,}16$.
! khoảng $16\%$, thấp vì người khỏe đông hơn nhiều
`);
