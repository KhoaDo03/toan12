// Bảng công thức Toán 9. [tên chương, [[nhóm, bài, [[tên, công thức, ví dụ, [các bước], đáp số]]]]]. Chỉ số 0 là kiến thức nền
const CONGTHUC = [
['Kiến thức nền lớp 8', [
  ['Hằng đẳng thức', 0, [
    ['Bình phương của tổng, hiệu', T`(A\pm B)^2=A^2\pm2AB+B^2`, T`Khai triển $(x-3)^2$.`, [T`$A=x$, $B=3$.`, T`$x^2-2\cdot x\cdot3+3^2$.`], T`$x^2-6x+9$`],
    ['Hiệu hai bình phương', T`A^2-B^2=(A-B)(A+B)`, T`Tính nhanh $51^2-49^2$.`, [T`$(51-49)(51+49)$.`, T`$2\cdot100=200$.`], T`$200$`],
    ['Tổng, hiệu hai lập phương', T`A^3\pm B^3=(A\pm B)(A^2\mp AB+B^2)`, T`Phân tích $x^3-8$.`, [T`$8=2^3$ nên $A=x$, $B=2$.`, T`Thay vào công thức hiệu hai lập phương.`], T`$(x-2)(x^2+2x+4)$`]]],
  ['Hình học hay dùng', 0, [
    ['Định lí Pythagore', T`BC^2=AB^2+AC^2\quad(\widehat A=90^\circ)`, T`Tam giác vuông có hai cạnh góc vuông $6$ và $8$. Tính cạnh huyền.`, [T`$6^2+8^2=36+64=100$.`, T`Cạnh huyền bằng $\sqrt{100}$.`], T`$10$`],
    ['Diện tích tam giác vuông', T`S=\frac12\,AB\cdot AC`, T`Tam giác vuông có hai cạnh góc vuông $5$ và $12$. Tính diện tích.`, [T`$\frac12\cdot5\cdot12=30$.`], T`$30$`]]]]],
['Phương trình và hệ hai phương trình bậc nhất hai ẩn', [
  ['Phương trình hai ẩn', 1, [
    ['Phương trình bậc nhất hai ẩn', T`ax+by=c\quad(a\ne0\text{ hoặc }b\ne0)`, T`Cặp số $(3;-1)$ có là nghiệm của $x+y=2$ không?`, [T`Thay $x=3$, $y=-1$: $3+(-1)=2$.`, 'Hai vế bằng nhau.'], 'Có'],
    ['Đường thẳng biểu diễn nghiệm', T`ax+by=c\quad\iff y=-\frac abx+\frac cb\quad(b\ne0)`, T`Viết $4x+2y=6$ dưới dạng $y=\dots$`, [T`Chuyển vế: $2y=-4x+6$.`, T`Chia hai vế cho $2$.`], T`$y=-2x+3$`]]],
  ['Số nghiệm của hệ', 2, [
    ['Hệ có một nghiệm', T`\frac{a'}{a}\ne\frac{b'}{b}`, T`Hệ $x+y=3$ và $x-y=1$ có mấy nghiệm?`, [T`$\frac11\ne\frac{-1}1$ nên có một nghiệm duy nhất.`, T`Cộng hai phương trình: $2x=4$, được $x=2$, $y=1$.`], T`Một nghiệm $(2;1)$`],
    ['Hệ vô nghiệm', T`\frac{a'}{a}=\frac{b'}{b}\ne\frac{c'}{c}`, T`Xét hệ $x+2y=3$ và $2x+4y=5$.`, [T`$\frac21=\frac42=2$ nhưng $\frac53\ne2$.`, 'Hai đường thẳng song song.'], 'Vô nghiệm'],
    ['Hệ có vô số nghiệm', T`\frac{a'}{a}=\frac{b'}{b}=\frac{c'}{c}`, T`Xét hệ $x-y=2$ và $3x-3y=6$.`, [T`$\frac31=\frac{-3}{-1}=\frac62=3$.`, 'Hai phương trình là một.'], 'Vô số nghiệm']]],
  ['Lập hệ phương trình', 3, [
    ['Số có hai chữ số', T`\overline{xy}=10x+y`, T`Số có hai chữ số, chữ số hàng chục $4$, hàng đơn vị $7$. Đổi chỗ hai chữ số thì số tăng bao nhiêu?`, [T`Số cũ: $10\cdot4+7=47$. Số mới: $10\cdot7+4=74$.`, T`$74-47=27$.`], T`Tăng $27$`],
    ['Chuyển động ngược chiều', T`(v_1+v_2)\cdot t=s`, T`Hai xe cách nhau $180$ km đi ngược chiều, tốc độ $50$ km/h và $40$ km/h. Sau bao lâu thì gặp nhau?`, [T`Mỗi giờ hai xe đi được $50+40=90$ (km).`, T`$180:90=2$.`], T`$2$ giờ`]]]]],
['Phương trình và bất phương trình bậc nhất một ẩn', [
  ['Phương trình quy về bậc nhất', 4, [
    ['Phương trình tích', T`A\cdot B=0\quad\iff A=0\text{ hoặc }B=0`, T`Giải $(x-2)(2x+5)=0$.`, [T`$x-2=0$ khi $x=2$.`, T`$2x+5=0$ khi $x=-\frac52$.`], T`$x=2$, $x=-\frac52$`],
    ['Phương trình chứa ẩn ở mẫu', T`\text{điều kiện: mọi mẫu}\ne0`, T`Giải $\frac{2}{x-1}=\frac{3}{x}$.`, [T`Điều kiện $x\ne1$, $x\ne0$.`, T`Nhân chéo: $2x=3(x-1)$, tức $x=3$.`, 'Thỏa mãn điều kiện.'], T`$x=3$`]]],
  ['Bất đẳng thức', 5, [
    ['Thứ tự trên trục số', T`a<b,\ b<c\quad\Rightarrow a<c`, T`So sánh $\sqrt{10}$ và $4$ qua số $\sqrt{16}$.`, [T`$\sqrt{10}<\sqrt{16}$ và $\sqrt{16}=4$.`], T`$\sqrt{10}<4$`],
    ['Cộng hai vế với một số', T`a<b\quad\Rightarrow a+c<b+c`, T`Cho $a<b$. So sánh $a-5$ và $b-5$.`, ['Cộng hai vế với $-5$, giữ nguyên chiều.'], T`$a-5<b-5$`],
    ['Nhân với số dương thì giữ chiều', T`a<b,\ c>0\quad\Rightarrow ac<bc`, T`Cho $a<b$. So sánh $3a+1$ và $3b+1$.`, [T`Nhân với $3>0$: $3a<3b$.`, T`Cộng $1$: giữ chiều.`], T`$3a+1<3b+1$`],
    ['Nhân với số âm thì đổi chiều', T`a<b,\ c<0\quad\Rightarrow ac>bc`, T`Cho $a<b$. So sánh $-2a$ và $-2b$.`, [T`Nhân hai vế với $-2<0$ nên đổi chiều.`], T`$-2a>-2b$`]]],
  ['Bất phương trình', 6, [
    ['Nghiệm của bất phương trình', T`ax+b>0\quad\iff x>-\frac ba\ (a>0)\quad x<-\frac ba\ (a<0)`, T`Giải $-3x+6>0$.`, [T`Chuyển vế: $-3x>-6$.`, T`Chia cho $-3$ là số âm nên đổi chiều: $x<2$.`], T`$x<2$`]]]]],
['Căn bậc hai và căn bậc ba', [
  ['Căn bậc hai', 7, [
    ['Căn bậc hai', T`x=\sqrt a\quad\iff x\ge0\text{ và }x^2=a`, T`Tìm các căn bậc hai của $49$.`, [T`$7^2=49$ và $(-7)^2=49$.`, T`Kí hiệu $\sqrt{49}$ chỉ bằng $7$.`], T`$7$ và $-7$`],
    ['Điều kiện xác định của căn', T`\sqrt A\text{ xác định}\quad\iff A\ge0`, T`Tìm điều kiện của $\sqrt{2x-6}$.`, [T`$2x-6\ge0$.`, T`$x\ge3$.`], T`$x\ge3$`],
    ['Căn của một bình phương', T`\sqrt{A^2}=|A|`, T`Rút gọn $\sqrt{(1-\sqrt2)^2}$.`, [T`Bằng $|1-\sqrt2|$.`, T`$1<\sqrt2$ nên giá trị tuyệt đối bằng $\sqrt2-1$.`], T`$\sqrt2-1$`]]],
  ['Phép tính với căn', 8, [
    ['Căn của tích hai số', T`\sqrt{A\cdot B}=\sqrt A\cdot\sqrt B\quad(A,B\ge0)`, T`Tính $\sqrt2\cdot\sqrt{32}$.`, [T`$\sqrt{2\cdot32}=\sqrt{64}=8$.`], T`$8$`],
    ['Căn của một thương', T`\sqrt{\frac AB}=\frac{\sqrt A}{\sqrt B}\quad(A\ge0,\ B>0)`, T`Tính $\frac{\sqrt{75}}{\sqrt3}$.`, [T`$\sqrt{\frac{75}{3}}=\sqrt{25}=5$.`], T`$5$`]]],
  ['Biến đổi căn', 9, [
    ['Đưa thừa số ra ngoài dấu căn', T`\sqrt{a^2b}=a\sqrt b\quad(a,b\ge0)`, T`Rút gọn $\sqrt{72}$.`, [T`$72=36\cdot2=6^2\cdot2$.`, T`$\sqrt{72}=6\sqrt2$.`], T`$6\sqrt2$`],
    ['Đưa thừa số vào trong dấu căn', T`a\sqrt b=\sqrt{a^2b}\quad(a,b\ge0)`, T`So sánh $3\sqrt5$ và $2\sqrt{11}$.`, [T`$3\sqrt5=\sqrt{45}$, $2\sqrt{11}=\sqrt{44}$.`, T`$45>44$.`], T`$3\sqrt5>2\sqrt{11}$`],
    ['Trục căn thức ở mẫu', T`\frac{A}{\sqrt B}=\frac{A\sqrt B}{B}\quad(B>0)`, T`Trục căn ở mẫu của $\frac{6}{\sqrt3}$.`, [T`Nhân tử và mẫu với $\sqrt3$: $\frac{6\sqrt3}{3}$.`], T`$2\sqrt3$`],
    ['Trục căn bằng biểu thức liên hợp', T`\frac{C}{\sqrt A-\sqrt B}=\frac{C(\sqrt A+\sqrt B)}{A-B}`, T`Trục căn ở mẫu của $\frac{4}{\sqrt5-1}$.`, [T`Nhân tử và mẫu với $\sqrt5+1$.`, T`Mẫu: $5-1=4$.`], T`$\sqrt5+1$`]]],
  ['Căn bậc ba', 10, [
    ['Căn bậc ba', T`x=\sqrt[3]a\quad\iff x^3=a,\quad\sqrt[3]{A^3}=A`, T`Tính $\sqrt[3]{-64}$.`, [T`$(-4)^3=-64$.`, 'Số âm vẫn có căn bậc ba.'], T`$-4$`]]]]],
['Hệ thức lượng trong tam giác vuông', [
  ['Tỉ số lượng giác', 11, [
    ['Tỉ số lượng giác của góc nhọn', T`\sin\alpha=\frac{\text{đối}}{\text{huyền}},\quad\cos\alpha=\frac{\text{kề}}{\text{huyền}},\quad\tan\alpha=\frac{\text{đối}}{\text{kề}},\quad\cot\alpha=\frac{\text{kề}}{\text{đối}}`, T`Tam giác vuông tại $A$ có $AB=4$, $AC=3$, $BC=5$. Tính $\sin B$, $\tan B$.`, [T`Góc $B$: đối là $AC=3$, kề là $AB=4$, huyền là $5$.`, T`$\sin B=\frac35$, $\tan B=\frac34$.`], T`$\sin B=0{,}6$; $\tan B=0{,}75$`],
    ['Hai góc phụ nhau', T`\alpha+\beta=90^\circ:\quad\sin\alpha=\cos\beta,\quad\tan\alpha=\cot\beta`, T`Viết $\sin65^\circ$ thành côsin của góc nhỏ hơn $45^\circ$.`, [T`$90^\circ-65^\circ=25^\circ$.`], T`$\cos25^\circ$`],
    ['Góc 30°, 45°, 60°', T`\sin30^\circ=\frac12,\quad\sin45^\circ=\frac{\sqrt2}2,\quad\sin60^\circ=\frac{\sqrt3}2,\quad\tan30^\circ=\frac{\sqrt3}3,\quad\tan45^\circ=1,\quad\tan60^\circ=\sqrt3`, T`Tính $2\sin30^\circ+\tan45^\circ$.`, [T`$2\cdot\frac12+1=2$.`], T`$2$`]]],
  ['Hệ thức giữa cạnh và góc', 12, [
    ['Cạnh góc vuông theo cạnh huyền', T`b=a\sin B=a\cos C,\quad c=a\cos B=a\sin C`, T`Cạnh huyền $a=10$, $\widehat B=30^\circ$. Tính hai cạnh góc vuông.`, [T`$b=10\sin30^\circ=5$.`, T`$c=10\cos30^\circ=5\sqrt3$.`], T`$5$ và $5\sqrt3$`],
    ['Cạnh góc vuông theo cạnh góc vuông', T`b=c\tan B=c\cot C`, T`$c=6$, $\widehat B=60^\circ$. Tính $b$.`, [T`$b=6\tan60^\circ=6\sqrt3$.`], T`$6\sqrt3$`],
    ['Đo chiều cao bằng góc nhìn', T`h=d\cdot\tan\alpha`, T`Bóng cây dài $10$ m, tia nắng tạo với mặt đất góc $45^\circ$. Cây cao bao nhiêu?`, [T`$h=10\cdot\tan45^\circ=10$ (m).`], T`$10$ m`]]]]],
['Đường tròn', [
  ['Đường tròn, cung và dây', 13, [
    ['Vị trí của điểm với đường tròn', T`OM<R:\text{ trong}\quad OM=R:\text{ trên}\quad OM>R:\text{ ngoài}`, T`Đường tròn $(O;5)$, $OM=4$. Điểm $M$ ở đâu?`, [T`$4<5$.`], 'Trong đường tròn'],
    ['Tính đối xứng của đường tròn', T`O\text{ là tâm đối xứng, mỗi đường kính nằm trên một trục đối xứng}`, T`$A$ thuộc đường tròn $(O;3)$, $B$ đối xứng với $A$ qua $O$. Tính $AB$.`, [T`$B$ cũng thuộc đường tròn và $AB$ là đường kính.`, T`$AB=2\cdot3=6$.`], T`$6$`]]],
  ['Cung và dây', 14, [
    ['Đường kính và dây', T`\text{mọi dây }CD\le2R`, T`Đường tròn bán kính $4$ cm có dây dài $9$ cm không?`, [T`Dây dài nhất là đường kính: $2\cdot4=8$ (cm).`, T`$9>8$.`], 'Không có'],
    ['Góc ở tâm và số đo cung', T`\text{sđ cung nhỏ }AB=\widehat{AOB}\quad\text{sđ cung lớn }AB=360^\circ-\widehat{AOB}`, T`$\widehat{AOB}=100^\circ$. Tính số đo cung lớn $AB$.`, [T`$360^\circ-100^\circ=260^\circ$.`], T`$260^\circ$`],
    ['Khoảng cách từ tâm đến dây', T`AB=2\sqrt{R^2-d^2}`, T`Đường tròn bán kính $5$, dây cách tâm $3$. Tính độ dài dây.`, [T`$\sqrt{5^2-3^2}=\sqrt{16}=4$.`, T`$AB=2\cdot4=8$.`], T`$8$`]]],
  ['Độ dài cung, diện tích', 15, [
    ['Độ dài cung tròn', T`l=\frac{\pi Rn}{180}\quad\text{chu vi }C=2\pi R`, T`Tính độ dài cung $60^\circ$ của đường tròn bán kính $9$ cm.`, [T`$l=\frac{\pi\cdot9\cdot60}{180}=3\pi$.`], T`$3\pi\approx9{,}4$ cm`],
    ['Diện tích hình quạt tròn', T`S=\frac{\pi R^2n}{360}=\frac{l\cdot R}2`, T`Tính diện tích hình quạt $90^\circ$ bán kính $4$ cm.`, [T`$S=\frac{\pi\cdot4^2\cdot90}{360}=4\pi$.`], T`$4\pi$ cm²`],
    ['Diện tích hình vành khuyên', T`S=\pi(R^2-r^2)`, T`Hai đường tròn cùng tâm bán kính $5$ và $3$. Tính diện tích vành khuyên.`, [T`$\pi(5^2-3^2)=16\pi$.`], T`$16\pi$`]]],
  ['Đường thẳng và đường tròn', 16, [
    ['Đường thẳng và đường tròn', T`d<R:\text{ cắt nhau}\quad d=R:\text{ tiếp xúc}\quad d>R:\text{ không giao nhau}`, T`$R=6$, đường thẳng cách tâm $6$. Có mấy điểm chung?`, [T`$d=R$ nên tiếp xúc.`], 'Một điểm chung'],
    ['Tiếp tuyến của đường tròn', T`a\text{ là tiếp tuyến tại }A\quad\iff a\perp OA`, T`$OA=5$, tiếp tuyến $MA=12$. Tính $OM$.`, [T`Tam giác $OAM$ vuông tại $A$.`, T`$OM=\sqrt{5^2+12^2}=13$.`], T`$13$`],
    ['Hai tiếp tuyến cắt nhau', T`MA=MB,\quad MO\text{ là phân giác của }\widehat{AMB}`, T`$\widehat{AMB}=50^\circ$. Tính $\widehat{AOB}$.`, [T`$\widehat{AOB}=180^\circ-50^\circ$.`], T`$130^\circ$`]]],
  ['Hai đường tròn', 17, [
    ['Hai đường tròn cắt nhau', T`R-r<OO'<R+r`, T`$R=5$, $r=3$, $OO'=6$. Hai đường tròn có cắt nhau không?`, [T`$5-3=2$, $5+3=8$ và $2<6<8$.`], 'Có, hai điểm chung'],
    ['Hai đường tròn tiếp xúc', T`OO'=R+r\text{ (ngoài)}\quad OO'=R-r\text{ (trong)}`, T`$R=7$, $r=4$. Tìm $OO'$ để hai đường tròn tiếp xúc ngoài.`, [T`$OO'=7+4=11$.`], T`$11$`],
    ['Hai đường tròn không giao nhau', T`OO'>R+r\text{ (ở ngoài nhau)}\quad OO'<R-r\text{ (đựng nhau)}`, T`$R=6$, $r=2$, $OO'=3$.`, [T`$6-2=4$ và $3<4$.`], T`$(O)$ đựng $(O')$`]]]]],
['Hàm số y = ax² và phương trình bậc hai', [
  ['Hàm số y = ax²', 18, [
    ['Đồ thị hàm số y = ax²', T`y=ax^2\ (a\ne0)\quad\text{parabol đỉnh }O,\text{ trục đối xứng }Oy`, T`Parabol $y=ax^2$ đi qua $A(2;8)$. Tìm $a$.`, [T`$8=a\cdot2^2=4a$.`, T`$a=2$.`], T`$a=2$`]]],
  ['Phương trình bậc hai', 19, [
    ['Biệt thức Δ và công thức nghiệm', T`\Delta=b^2-4ac,\quad x_{1,2}=\frac{-b\pm\sqrt\Delta}{2a}`, T`Giải $2x^2-7x+3=0$.`, [T`$\Delta=(-7)^2-4\cdot2\cdot3=25$, $\sqrt\Delta=5$.`, T`$x_1=\frac{7+5}{4}=3$, $x_2=\frac{7-5}{4}=\frac12$.`], T`$x=3$, $x=\frac12$`],
    ['Số nghiệm theo Δ', T`\Delta>0:\text{ 2 nghiệm}\quad\Delta=0:\text{ nghiệm kép }-\frac b{2a}\quad\Delta<0:\text{ vô nghiệm}`, T`Phương trình $x^2-6x+9=0$ có mấy nghiệm?`, [T`$\Delta=36-4\cdot9=0$.`, T`Nghiệm kép $x=\frac62=3$.`], T`Nghiệm kép $x=3$`],
    ['Công thức nghiệm thu gọn', T`b=2b':\quad\Delta'=b'^2-ac,\quad x_{1,2}=\frac{-b'\pm\sqrt{\Delta'}}{a}`, T`Giải $x^2-8x+7=0$.`, [T`$b'=-4$, $\Delta'=16-7=9$.`, T`$x=4+3=7$ hoặc $x=4-3=1$.`], T`$x=7$, $x=1$`]]],
  ['Định lí Viète', 20, [
    ['Định lí Viète', T`x_1+x_2=-\frac ba,\quad x_1x_2=\frac ca`, T`Cho $x^2-5x+3=0$ có hai nghiệm $x_1$, $x_2$. Tính $x_1^2+x_2^2$.`, [T`$x_1+x_2=5$, $x_1x_2=3$.`, T`$x_1^2+x_2^2=5^2-2\cdot3=19$.`], T`$19$`],
    ['Nhẩm nghiệm', T`a+b+c=0:\ x_1=1,\ x_2=\frac ca\quad a-b+c=0:\ x_1=-1,\ x_2=-\frac ca`, T`Nhẩm nghiệm của $3x^2-5x+2=0$.`, [T`$3-5+2=0$ nên có nghiệm $x_1=1$.`, T`$x_2=\frac23$.`], T`$x=1$, $x=\frac23$`],
    ['Tìm hai số biết tổng và tích', T`x^2-Sx+P=0\quad(S^2\ge4P)`, T`Tìm hai số có tổng $9$, tích $20$.`, [T`$x^2-9x+20=0$, $\Delta=81-80=1$.`, T`$x=5$ hoặc $x=4$.`], T`$4$ và $5$`]]],
  ['Lập phương trình', 21, [
    ['Năng suất làm chung', T`\frac1x+\frac1y=\frac1c`, T`Người thứ nhất làm một mình $3$ giờ xong, người thứ hai $6$ giờ xong. Làm chung thì mấy giờ xong?`, [T`Mỗi giờ cả hai làm được $\frac13+\frac16=\frac12$ công việc.`], T`$2$ giờ`]]]]],
['Tần số và tần số tương đối', [
  ['Tần số', 22, [
    ['Biểu đồ cột', T`m_1+m_2+\dots+m_k=n`, T`Các tần số là $4$, $7$, $12$, $9$, $3$. Có bao nhiêu số liệu?`, [T`$4+7+12+9+3=35$.`], T`$n=35$`],
    ['Số trung bình', T`\overline x=\frac{m_1x_1+m_2x_2+\dots+m_kx_k}{n}`, T`Có $2$ bạn được $7$ điểm, $3$ bạn được $9$ điểm. Tính điểm trung bình.`, [T`$\frac{2\cdot7+3\cdot9}{5}=\frac{41}{5}$.`], T`$8{,}2$`]]],
  ['Tần số tương đối', 23, [
    ['Tần số tương đối', T`f_i=\frac{m_i}{n}\cdot100\%`, T`Lớp $40$ bạn có $14$ bạn đi xe đạp. Tính tần số tương đối.`, [T`$\frac{14}{40}\cdot100\%=35\%$.`], T`$35\%$`],
    ['Biểu đồ quạt', T`\text{góc}=360^\circ\cdot f_i`, T`Phần $40\%$ có góc ở tâm bao nhiêu độ?`, [T`$360^\circ\cdot40\%=144^\circ$.`], T`$144^\circ$`]]],
  ['Ghép nhóm', 24, [
    ['Nhóm nửa khoảng', T`x\in[a;b)\quad\iff a\le x<b`, T`Bạn cao $155$ cm thuộc nhóm $[150;155)$ hay $[155;160)$?`, ['Lấy đầu trái, không lấy đầu phải.'], T`$[155;160)$`]]]]],
['Xác suất của biến cố', [
  ['Không gian mẫu', 25, [
    ['Đếm kết quả bằng sơ đồ cây', T`n(\Omega)=m\cdot n`, T`Chọn một trong $2$ loại bánh và một trong $3$ loại nước. Có bao nhiêu cách?`, [T`$2\cdot3=6$.`], T`$6$ cách`]]],
  ['Xác suất', 26, [
    ['Xác suất của biến cố', T`P(E)=\frac{\text{số kết quả thuận lợi}}{\text{số kết quả có thể}}`, T`Hộp có $3$ bi đỏ, $7$ bi xanh. Lấy một viên, tính xác suất được bi đỏ.`, [T`Có $10$ kết quả, $3$ kết quả thuận lợi.`], T`$0{,}3$`],
    ['Gieo hai con xúc xắc', T`n(\Omega)=6\cdot6=36`, T`Tính xác suất để tổng số chấm bằng $7$.`, [T`Kết quả thuận lợi: $(1;6)$, $(2;5)$, $(3;4)$, $(4;3)$, $(5;2)$, $(6;1)$.`, T`$\frac6{36}=\frac16$.`], T`$\frac16$`]]]]],
['Đường tròn ngoại tiếp và đường tròn nội tiếp', [
  ['Góc nội tiếp', 27, [
    ['Góc nội tiếp', T`\widehat{ACB}=\frac12\,\text{sđ}\,AB=\frac12\widehat{AOB}`, T`$\widehat{AOB}=84^\circ$, $C$ thuộc cung lớn $AB$. Tính $\widehat{ACB}$.`, [T`$\frac12\cdot84^\circ=42^\circ$.`], T`$42^\circ$`],
    ['Góc nội tiếp chắn nửa đường tròn', T`AB\text{ là đường kính}\quad\Rightarrow\widehat{ACB}=90^\circ`, T`$AB=10$ là đường kính, $C$ thuộc đường tròn, $AC=6$. Tính $BC$.`, [T`Tam giác $ABC$ vuông tại $C$.`, T`$BC=\sqrt{10^2-6^2}=8$.`], T`$8$`],
    ['Các góc nội tiếp cùng chắn một cung', T`\widehat{ACB}=\widehat{ADB}=\widehat{AEB}`, T`$\widehat{ACB}=37^\circ$, $D$ cùng phía với $C$ trên đường tròn. Tính $\widehat{ADB}$.`, ['Hai góc cùng chắn cung $AB$ nên bằng nhau.'], T`$37^\circ$`]]],
  ['Đường tròn của tam giác', 28, [
    ['Đường tròn ngoại tiếp tam giác', T`OA=OB=OC=R`, T`Tâm đường tròn ngoại tiếp tam giác nằm trên những đường nào?`, ['Cách đều hai đầu đoạn thẳng thì nằm trên đường trung trực.'], 'Ba đường trung trực của ba cạnh'],
    ['Tam giác vuông và đường tròn ngoại tiếp', T`R=\frac{\text{cạnh huyền}}2`, T`Tam giác vuông có hai cạnh góc vuông $6$, $8$. Tính $R$.`, [T`Cạnh huyền $\sqrt{6^2+8^2}=10$.`, T`$R=\frac{10}2$.`], T`$5$`],
    ['Đường tròn nội tiếp tam giác', T`S=\frac12(a+b+c)\,r`, T`Tam giác vuông cạnh $6$, $8$, $10$. Tính bán kính đường tròn nội tiếp.`, [T`$S=\frac12\cdot6\cdot8=24$.`, T`$24=\frac12\cdot24\cdot r$.`], T`$r=2$`],
    ['Tam giác đều và hai đường tròn', T`R=\frac{a\sqrt3}3,\quad r=\frac{a\sqrt3}6`, T`Tam giác đều cạnh $6$. Tính $R$ và $r$.`, [T`$R=\frac{6\sqrt3}3=2\sqrt3$.`, T`$r=\frac{6\sqrt3}6=\sqrt3$.`], T`$2\sqrt3$ và $\sqrt3$`]]],
  ['Tứ giác nội tiếp', 29, [
    ['Tứ giác nội tiếp', T`\widehat A+\widehat C=180^\circ,\quad\widehat B+\widehat D=180^\circ`, T`Tứ giác nội tiếp $ABCD$ có $\widehat A=75^\circ$, $\widehat B=110^\circ$. Tính $\widehat C$, $\widehat D$.`, [T`$\widehat C=180^\circ-75^\circ=105^\circ$.`, T`$\widehat D=180^\circ-110^\circ=70^\circ$.`], T`$105^\circ$ và $70^\circ$`]]],
  ['Đa giác đều', 30, [
    ['Góc của đa giác đều', T`\frac{(n-2)\cdot180^\circ}{n}`, T`Tính mỗi góc của bát giác đều.`, [T`$\frac{6\cdot180^\circ}{8}=135^\circ$.`], T`$135^\circ$`],
    ['Lục giác đều nội tiếp', T`\text{cạnh}=R`, T`Lục giác đều nội tiếp đường tròn bán kính $7$. Tính chu vi.`, [T`$6\cdot7=42$.`], T`$42$`],
    ['Phép quay giữ nguyên đa giác đều', T`\text{góc quay}=k\cdot\frac{360^\circ}{n}`, T`Các góc quay giữ nguyên tam giác đều là bao nhiêu?`, [T`$\frac{360^\circ}3=120^\circ$.`, T`Lấy $k=1;2;3$.`], T`$120^\circ$, $240^\circ$, $360^\circ$`]]]]],
['Một số hình khối trong thực tiễn', [
  ['Hình trụ, hình nón', 31, [
    ['Hình trụ', T`S_{xq}=2\pi Rh,\quad V=\pi R^2h`, T`Hình trụ có $R=3$, $h=10$. Tính $S_{xq}$ và $V$.`, [T`$S_{xq}=2\pi\cdot3\cdot10=60\pi$.`, T`$V=\pi\cdot3^2\cdot10=90\pi$.`], T`$60\pi$ và $90\pi$`],
    ['Hình nón', T`S_{xq}=\pi Rl,\quad V=\frac13\pi R^2h,\quad l=\sqrt{R^2+h^2}`, T`Hình nón có $R=6$, $h=8$. Tính $S_{xq}$ và $V$.`, [T`$l=\sqrt{6^2+8^2}=10$.`, T`$S_{xq}=\pi\cdot6\cdot10=60\pi$, $V=\frac13\pi\cdot6^2\cdot8=96\pi$.`], T`$60\pi$ và $96\pi$`]]],
  ['Hình cầu', 32, [
    ['Mặt cầu, hình cầu', T`S=4\pi R^2,\quad V=\frac43\pi R^3`, T`Hình cầu bán kính $3$. Tính $S$ và $V$.`, [T`$S=4\pi\cdot3^2=36\pi$.`, T`$V=\frac43\pi\cdot3^3=36\pi$.`], T`$36\pi$ và $36\pi$`],
    ['Hình cầu nằm vừa khít trong hình trụ', T`V_{\text{cầu}}=\frac23V_{\text{trụ}}`, T`Hộp hình trụ đựng khít quả bóng có thể tích $150$ cm³. Tính thể tích quả bóng.`, [T`$\frac23\cdot150=100$.`], T`$100$ cm³`]]]]],
];
