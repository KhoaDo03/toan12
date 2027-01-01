// Toán 9, phần hình học: bài 11 đến 17 và 27 đến 32. Hình lấy từ js/toan9/hinh.js
BAI[11] = { t: 'Tỉ số lượng giác của góc nhọn', mt: ['Chỉ ra cạnh đối, cạnh kề, cạnh huyền của một góc nhọn', 'Viết sin, côsin, tang, côtang', 'Nhớ giá trị ở các góc 30°, 45°, 60°'],
lt: [
['Đối, kề, huyền', T`Trong tam giác vuông, chọn một góc nhọn $\alpha$:

- cạnh **đối** là cạnh không chạm góc $\alpha$;
- cạnh **kề** là cạnh góc vuông chạm góc $\alpha$;
- cạnh **huyền** đối diện góc vuông, dài nhất.

$\sin\alpha=\frac{\text{đối}}{\text{huyền}}$, $\cos\alpha=\frac{\text{kề}}{\text{huyền}}$, $\tan\alpha=\frac{\text{đối}}{\text{kề}}$, $\cot\alpha=\frac{\text{kề}}{\text{đối}}$.

Mẹo nhớ: "Sin đi học, cos không hư, tang đoàn kết, cotang kết đoàn".` + HV('Tỉ số lượng giác của góc nhọn')],
['Hai góc phụ nhau', T`Nếu $\alpha+\beta=90^\circ$ thì sin góc này bằng côsin góc kia, tang góc này bằng côtang góc kia. Ví dụ $\sin70^\circ=\cos20^\circ$.` + HV('Hai góc phụ nhau')],
['Các góc đặc biệt', T`- $30^\circ$: $\sin=\frac12$, $\cos=\frac{\sqrt3}2$, $\tan=\frac{\sqrt3}3$.
- $45^\circ$: $\sin=\cos=\frac{\sqrt2}2$, $\tan=1$.
- $60^\circ$: $\sin=\frac{\sqrt3}2$, $\cos=\frac12$, $\tan=\sqrt3$.` + HV('Góc 30°, 45°, 60°')]],
vd: [{ d: T`Tam giác $ABC$ vuông tại $A$ có $AB=8$, $AC=6$. Tính các tỉ số lượng giác của góc $B$.`, g: [T`$BC=\sqrt{AB^2+AC^2}=\sqrt{8^2+6^2}=10$.`, T`Với góc $B$: đối là $AC=6$, kề là $AB=8$, huyền là $BC=10$.`, T`$\sin B=\frac6{10}$, $\cos B=\frac8{10}$, $\tan B=\frac68$, $\cot B=\frac86$.`], k: T`$\sin B=0{,}6$; $\cos B=0{,}8$; $\tan B=0{,}75$; $\cot B=\frac43$` }],
dang: [
{ t: 'Viết tỉ số lượng giác', id: 'h11a', nb: 'Cho độ dài các cạnh của tam giác vuông.', c: ['Thiếu cạnh thì dùng định lí Pythagore.', 'Xác định đối, kề, huyền của đúng góc đề hỏi.', 'Viết tỉ số rồi rút gọn.'], d: T`Tam giác vuông tại $A$ có $AB=5$, $AC=12$, $BC=13$. Tính $\cos C$.`, g: [T`Góc $C$: kề là $AC=12$, huyền là $BC=13$.`], k: T`$\frac{12}{13}$` },
{ t: 'Tính một tỉ số từ tỉ số khác', id: 'h11c', nb: T`Biết $\sin\alpha$, hỏi $\cos\alpha$ hoặc $\tan\alpha$.`, c: [T`Vẽ tam giác vuông có đối và huyền đúng như tỉ số.`, 'Tính cạnh còn lại bằng Pythagore.', 'Viết tỉ số cần tìm.'], d: T`Góc nhọn $\alpha$ có $\sin\alpha=\frac35$. Tính $\cos\alpha$.`, g: [T`Lấy đối bằng $3$, huyền bằng $5$.`, T`Kề bằng $\sqrt{5^2-3^2}=4$.`], k: T`$\frac45$` },
{ t: 'Dùng hai góc phụ nhau', id: 'h11e', nb: T`Có hai góc cộng lại bằng $90^\circ$.`, c: ['Đổi một góc sang góc phụ.', 'Đổi sin thành côsin, tang thành côtang.'], d: T`Tính $\frac{\sin32^\circ}{\cos58^\circ}$.`, g: [T`$32^\circ+58^\circ=90^\circ$ nên $\sin32^\circ=\cos58^\circ$.`], k: T`$1$` }],
loi: ['Lấy nhầm cạnh đối của góc khác. Mỗi góc nhọn có cạnh đối riêng.', T`Tính ra $\sin$ hoặc $\cos$ lớn hơn $1$: chắc chắn đã chia ngược.`],
ct: [['Sin và côsin', T`\sin\alpha=\frac{\text{đối}}{\text{huyền}},\ \cos\alpha=\frac{\text{kề}}{\text{huyền}}`], ['Tang', T`\tan\alpha=\frac{\text{đối}}{\text{kề}}`]] };

BAI[12] = { t: 'Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng', mt: ['Tính cạnh khi biết một cạnh và một góc nhọn', 'Giải tam giác vuông', 'Đo chiều cao, khoảng cách bằng góc nhìn'],
lt: [
['Biết cạnh huyền', T`Cạnh góc vuông $=$ cạnh huyền $\cdot$ sin góc **đối** $=$ cạnh huyền $\cdot$ côsin góc **kề**.` + HV('Cạnh góc vuông theo cạnh huyền')],
['Biết một cạnh góc vuông', T`Cạnh góc vuông này $=$ cạnh góc vuông kia $\cdot$ tang góc **đối** $=$ cạnh góc vuông kia $\cdot$ côtang góc **kề**.` + HV('Cạnh góc vuông theo cạnh góc vuông')],
['Ứng dụng đo chiều cao', T`Đứng cách chân tháp một khoảng $d$, nhìn đỉnh tháp dưới góc $\alpha$ so với phương ngang: phần cao hơn mắt là $d\cdot\tan\alpha$. Nếu đề cho chiều cao mắt (giác kế) thì nhớ **cộng thêm**.` + HV('Đo chiều cao bằng góc nhìn')]],
vd: [{ d: T`Giải tam giác $ABC$ vuông tại $A$ biết $BC=12$ cm, $\widehat C=35^\circ$ (làm tròn đến hàng phần mười).`, g: [T`$\widehat B=90^\circ-35^\circ=55^\circ$.`, T`$AB=BC\cdot\sin C=12\cdot\sin35^\circ\approx6{,}9$ (cm).`, T`$AC=BC\cdot\cos C=12\cdot\cos35^\circ\approx9{,}8$ (cm).`], k: T`$\widehat B=55^\circ$; $AB\approx6{,}9$ cm; $AC\approx9{,}8$ cm` }],
dang: [
{ t: 'Tính cạnh của tam giác vuông', id: 'h12b', nb: 'Biết một cạnh và một góc nhọn.', c: ['Xem cạnh đã biết và cạnh cần tìm là đối, kề hay huyền.', 'Có huyền thì dùng sin, côsin. Không có huyền thì dùng tang, côtang.'], d: T`Tam giác vuông tại $A$ có $AB=7$, $\widehat B=40^\circ$. Tính $AC$ (làm tròn đến hàng phần mười).`, g: [T`$AC$ đối góc $B$, $AB$ kề góc $B$: $AC=AB\tan B$.`, T`$7\cdot\tan40^\circ\approx5{,}87$.`], k: T`$5{,}9$` },
{ t: 'Đo chiều cao', id: 'h12c', nb: 'Có tháp, cây, tia nắng, góc nâng.', c: ['Vẽ tam giác vuông.', T`Dùng $h=d\cdot\tan\alpha$.`, 'Cộng chiều cao mắt nếu đề cho.'], d: T`Đứng cách tòa nhà $50$ m, giác kế cao $1{,}5$ m nhìn đỉnh nhà dưới góc $38^\circ$. Tính chiều cao tòa nhà (làm tròn đến hàng phần mười).`, g: [T`Phần trên giác kế: $50\cdot\tan38^\circ\approx39{,}06$ (m).`, T`Cả tòa nhà: $39{,}06+1{,}5=40{,}56$ (m).`], k: T`$40{,}6$ m` },
{ t: 'Tính góc', id: 'h12e', nb: 'Biết hai cạnh, hỏi góc.', c: ['Viết tỉ số lượng giác chứa hai cạnh đã biết.', T`Bấm máy SHIFT rồi sin, cos hoặc tan.`], d: T`Tam giác vuông tại $A$ có $AB=4$, $AC=7$. Tính $\widehat B$ (làm tròn đến độ).`, g: [T`$\tan B=\frac{AC}{AB}=\frac74$.`, T`$\widehat B\approx60{,}26^\circ$.`], k: T`$60^\circ$` }],
loi: ['Máy tính đang ở chế độ radian. Phải thấy chữ D trên màn hình.', 'Làm tròn từ giữa bài khiến đáp số lệch. Chỉ làm tròn ở bước cuối.'],
ct: [['Theo cạnh huyền', T`b=a\sin B=a\cos C`], ['Theo cạnh góc vuông', T`b=c\tan B=c\cot C`]] };

BAI[13] = { t: 'Mở đầu về đường tròn', mt: ['Xác định vị trí của điểm với đường tròn', 'Biết tâm đối xứng, trục đối xứng của đường tròn'],
lt: [
['Đường tròn', T`Đường tròn tâm $O$ bán kính $R$, kí hiệu $(O;R)$, gồm **mọi điểm cách $O$ một khoảng bằng $R$**.

- $OM<R$: $M$ nằm trong đường tròn.
- $OM=R$: $M$ nằm trên đường tròn.
- $OM>R$: $M$ nằm ngoài đường tròn.` + HV('Vị trí của điểm với đường tròn')],
['Tính đối xứng', T`Tâm $O$ là **tâm đối xứng** duy nhất. Mọi đường thẳng đi qua $O$ đều là **trục đối xứng**, nên đường tròn có vô số trục đối xứng.` + HV('Tính đối xứng của đường tròn')]],
vd: [{ d: T`Cho hình chữ nhật $ABCD$ có $AB=8$ cm, $BC=6$ cm. Chứng minh bốn đỉnh cùng thuộc một đường tròn và tính bán kính.`, g: [T`Gọi $O$ là giao điểm hai đường chéo. Hình chữ nhật có hai đường chéo bằng nhau, cắt nhau tại trung điểm.`, T`Vậy $OA=OB=OC=OD$, bốn đỉnh thuộc đường tròn tâm $O$.`, T`$AC=\sqrt{AB^2+BC^2}=\sqrt{8^2+6^2}=10$ nên $R=\frac{AC}2=5$ (cm).`], k: T`$R=5$ cm` }],
dang: [
{ t: 'Vị trí của điểm', id: 'h13a', nb: T`Cho $R$ và khoảng cách $OM$.`, c: [T`So $OM$ với $R$.`], d: T`Đường tròn $(O;7)$, $OM=7$. Điểm $M$ nằm ở đâu?`, g: [T`$OM=R$.`], k: 'Trên đường tròn' },
{ t: 'Đường tròn qua các đỉnh hình chữ nhật', id: 'h13c', nb: 'Hình chữ nhật, hình vuông, hỏi bán kính.', c: ['Tâm là giao hai đường chéo.', 'Bán kính bằng nửa đường chéo.'], d: T`Hình chữ nhật có hai cạnh $5$ và $12$. Tính $R$.`, g: [T`Đường chéo $\sqrt{5^2+12^2}=13$.`, T`$R=\frac{13}2$.`], k: T`$6{,}5$` }],
loi: ['Lẫn đường kính với bán kính. Đọc kĩ đề cho số nào.'],
ct: [['Điểm trên đường tròn', T`M\in(O;R)\iff OM=R`]] };

BAI[14] = { t: 'Cung và dây của một đường tròn', mt: ['Biết đường kính là dây lớn nhất', 'Tính số đo cung theo góc ở tâm', 'Tính độ dài dây theo khoảng cách từ tâm'],
lt: [
['Dây và đường kính', T`Đoạn thẳng nối hai điểm của đường tròn là **dây**. Dây đi qua tâm là **đường kính**, dài $2R$ và là dây **lớn nhất**.` + HV('Đường kính và dây')],
['Góc ở tâm và số đo cung', T`Góc có đỉnh ở tâm là **góc ở tâm**.

- Số đo cung nhỏ bằng số đo góc ở tâm chắn nó.
- Số đo cung lớn bằng $360^\circ$ trừ số đo cung nhỏ.
- Nửa đường tròn có số đo $180^\circ$.` + HV('Góc ở tâm và số đo cung')],
['Kẻ từ tâm vuông góc với dây', T`Tam giác $OAB$ cân tại $O$ nên đường cao $OH$ cũng là trung tuyến: $HA=HB$. Từ tam giác vuông $OHA$: $HA=\sqrt{R^2-OH^2}$.` + HV('Khoảng cách từ tâm đến dây')]],
vd: [{ d: T`Đường tròn $(O;13)$ có dây $AB=24$. Tính khoảng cách từ $O$ đến $AB$.`, g: [T`Kẻ $OH\perp AB$ tại $H$. Tam giác $OAB$ cân tại $O$ nên $HA=\frac{AB}2=12$.`, T`Tam giác $OHA$ vuông tại $H$: $OH=\sqrt{OA^2-HA^2}=\sqrt{13^2-12^2}=5$.`], k: T`$5$` }],
dang: [
{ t: 'Tính số đo cung', id: 'h14e', nb: 'Biết góc ở tâm hoặc một cung.', c: ['Cung nhỏ bằng góc ở tâm.', T`Cung lớn lấy $360^\circ$ trừ đi.`], d: T`$\widehat{AOB}=130^\circ$. Tính số đo cung lớn $AB$.`, g: [T`$360^\circ-130^\circ$.`], k: T`$230^\circ$` },
{ t: 'Tính độ dài dây', id: 'h14c', nb: T`Biết $R$ và khoảng cách từ tâm đến dây.`, c: [T`Kẻ $OH$ vuông góc với dây.`, 'Tính nửa dây bằng Pythagore.', 'Nhân đôi.'], d: T`$R=10$, khoảng cách từ tâm đến dây là $6$. Tính độ dài dây.`, g: [T`Nửa dây: $\sqrt{10^2-6^2}=8$.`], k: T`$16$` }],
loi: ['Tính xong nửa dây quên nhân đôi.', 'Nói số đo cung lớn bằng góc ở tâm.'],
ct: [['Dây', T`AB=2\sqrt{R^2-d^2}`]] };

BAI[15] = { t: 'Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên', mt: ['Tính độ dài cung', 'Tính diện tích hình quạt và hình vành khuyên'],
lt: [
['Độ dài cung tròn', T`Cả đường tròn $360^\circ$ dài $2\pi R$. Cung $1^\circ$ dài $\frac{2\pi R}{360}=\frac{\pi R}{180}$, nên cung $n^\circ$ dài $l=\frac{\pi Rn}{180}$.` + HV('Độ dài cung tròn')],
['Diện tích hình quạt', T`Cả hình tròn có diện tích $\pi R^2$. Hình quạt $n^\circ$ chiếm $\frac n{360}$: $S=\frac{\pi R^2n}{360}$. Biết độ dài cung thì $S=\frac{lR}2$.` + HV('Diện tích hình quạt tròn')],
['Hình vành khuyên', T`Phần nằm giữa hai đường tròn cùng tâm bán kính $R>r$: $S=\pi(R^2-r^2)$.` + HV('Diện tích hình vành khuyên')]],
vd: [{ d: T`Một chiếc quạt giấy khi xòe hết là hình quạt $150^\circ$, bán kính $24$ cm. Tính độ dài cung và diện tích hình quạt.`, g: [T`$l=\frac{\pi Rn}{180}=\frac{\pi\cdot24\cdot150}{180}=20\pi\approx62{,}8$ (cm).`, T`$S=\frac{lR}2=\frac{20\pi\cdot24}2=240\pi\approx754$ (cm²).`], k: T`$20\pi$ cm và $240\pi$ cm²` }],
dang: [
{ t: 'Tính độ dài cung', id: 'h15a', nb: T`Biết $R$ và số đo cung.`, c: [T`Thay vào $l=\frac{\pi Rn}{180}$.`, 'Rút gọn trước rồi mới bấm máy.'], d: T`Tính độ dài cung $45^\circ$ của đường tròn bán kính $12$.`, g: [T`$\frac{\pi\cdot12\cdot45}{180}=3\pi$.`], k: T`$3\pi$` },
{ t: 'Diện tích vành khuyên', id: 'h15d', nb: 'Hai đường tròn cùng tâm.', c: [T`Dùng $\pi(R^2-r^2)$. Đề cho đường kính thì chia đôi trước.`], d: T`Tính diện tích vành khuyên có $R=10$, $r=6$.`, g: [T`$\pi(10^2-6^2)=64\pi$.`], k: T`$64\pi$` },
{ t: 'Bánh xe lăn', id: 'h15f', nb: 'Bánh xe quay nhiều vòng, hỏi quãng đường.', c: [T`Một vòng đi được $2\pi R$.`, 'Nhân với số vòng, đổi đơn vị.'], d: T`Bánh xe bán kính $35$ cm quay $100$ vòng thì đi được bao nhiêu mét (làm tròn đến hàng đơn vị)?`, g: [T`Một vòng: $2\pi\cdot0{,}35\approx2{,}199$ (m).`, T`$100$ vòng: khoảng $219{,}9$ m.`], k: T`$220$ m` }],
loi: [T`Tính $\pi(R-r)^2$ thay cho $\pi(R^2-r^2)$.`, T`Lẫn $180$ trong công thức độ dài với $360$ trong công thức diện tích.`],
ct: [['Cung', T`l=\frac{\pi Rn}{180}`], ['Quạt', T`S=\frac{\pi R^2n}{360}`], ['Vành khuyên', T`S=\pi(R^2-r^2)`]] };

BAI[16] = { t: 'Vị trí tương đối của đường thẳng và đường tròn', mt: ['Nhận ra ba vị trí tương đối', 'Chứng minh và dùng tiếp tuyến', 'Dùng tính chất hai tiếp tuyến cắt nhau'],
lt: [
['Ba vị trí', T`Gọi $d$ là khoảng cách từ tâm $O$ đến đường thẳng.

- $d<R$: cắt nhau, hai điểm chung.
- $d=R$: tiếp xúc, một điểm chung.
- $d>R$: không giao nhau.` + HV('Đường thẳng và đường tròn')],
['Tiếp tuyến', T`Tiếp tuyến **vuông góc với bán kính tại tiếp điểm**. Ngược lại, đường thẳng đi qua điểm $A$ của đường tròn và vuông góc với $OA$ là tiếp tuyến.

Muốn chứng minh tiếp tuyến: chỉ ra $A$ thuộc đường tròn và $a\perp OA$.` + HV('Tiếp tuyến của đường tròn')],
['Hai tiếp tuyến cắt nhau', T`Hai tiếp tuyến tại $A$, $B$ cắt nhau ở $M$ thì:

- $MA=MB$;
- $MO$ là phân giác của $\widehat{AMB}$, $OM$ là phân giác của $\widehat{AOB}$;
- $OM$ là đường trung trực của $AB$.` + HV('Hai tiếp tuyến cắt nhau')]],
vd: [{ d: T`Cho $(O;6)$ và điểm $M$ với $OM=10$. Kẻ hai tiếp tuyến $MA$, $MB$. Tính $MA$ và độ dài $AB$.`, g: [T`$MA\perp OA$ nên $MA=\sqrt{OM^2-OA^2}=\sqrt{10^2-6^2}=8$.`, T`$OM$ là trung trực của $AB$, cắt $AB$ tại trung điểm $H$. $AH$ là đường cao của tam giác vuông $OAM$.`, T`$S=\frac12OA\cdot MA=\frac12OM\cdot AH$ nên $AH=\frac{6\cdot8}{10}=4{,}8$.`, T`$AB=2AH=9{,}6$.`], k: T`$MA=8$; $AB=9{,}6$` }],
dang: [
{ t: 'Tính độ dài tiếp tuyến', id: 'h16c', nb: T`Biết $R$ và khoảng cách $OM$.`, c: [T`Tam giác $OAM$ vuông tại $A$.`, T`$MA=\sqrt{OM^2-R^2}$.`], d: T`$R=5$, $OM=13$. Tính $MA$.`, g: [T`$\sqrt{13^2-5^2}=\sqrt{144}$.`], k: T`$12$` },
{ t: 'Góc tạo bởi hai tiếp tuyến', id: 'h16e', nb: T`Cho một trong hai góc $\widehat{AMB}$, $\widehat{AOB}$.`, c: [T`Tứ giác $MAOB$ có hai góc vuông ở $A$, $B$.`, T`$\widehat{AMB}+\widehat{AOB}=180^\circ$.`], d: T`$\widehat{AOB}=110^\circ$. Tính $\widehat{AMO}$.`, g: [T`$\widehat{AMB}=180^\circ-110^\circ=70^\circ$.`, T`$MO$ là phân giác nên $\widehat{AMO}=35^\circ$.`], k: T`$35^\circ$` }],
loi: [T`Áp dụng Pythagore mà coi $MA$ là cạnh huyền. Cạnh huyền là $OM$.`, T`Chứng minh tiếp tuyến mà quên nói $A$ thuộc đường tròn.`],
ct: [['Tiếp tuyến', T`MA=\sqrt{OM^2-R^2}`], ['Hai góc', T`\widehat{AMB}+\widehat{AOB}=180^\circ`]] };

BAI[17] = { t: 'Vị trí tương đối của hai đường tròn', mt: ['Xác định vị trí của hai đường tròn theo khoảng cách hai tâm', 'Dùng tính chất đường nối tâm'],
lt: [
['Hai đường tròn cắt nhau', T`$R-r<OO'<R+r$ (với $R\ge r$): có hai điểm chung $A$, $B$. Đoạn $AB$ là **dây chung**, $OO'$ là đường trung trực của $AB$.` + HV('Hai đường tròn cắt nhau')],
['Hai đường tròn tiếp xúc', T`Có một điểm chung, điểm đó nằm trên đường nối tâm.

- Tiếp xúc ngoài: $OO'=R+r$.
- Tiếp xúc trong: $OO'=R-r>0$.` + HV('Hai đường tròn tiếp xúc')],
['Hai đường tròn không giao nhau', T`- Ở ngoài nhau: $OO'>R+r$.
- $(O)$ đựng $(O')$: $OO'<R-r$.` + HV('Hai đường tròn không giao nhau')]],
vd: [{ d: T`Hai đường tròn $(O;20)$ và $(O';15)$ cắt nhau tại $A$, $B$, $OO'=25$. Tính $AB$.`, g: [T`$OA^2+O'A^2=20^2+15^2=625=25^2=OO'^2$ nên tam giác $AOO'$ vuông tại $A$.`, T`$OO'$ là trung trực của $AB$, cắt $AB$ tại $H$, $AH\perp OO'$.`, T`$AH=\frac{OA\cdot O'A}{OO'}=\frac{20\cdot15}{25}=12$.`, T`$AB=2\cdot12=24$.`], k: T`$24$` }],
dang: [
{ t: 'Xác định vị trí tương đối', id: 'h17a', nb: T`Cho $R$, $r$ và $OO'$.`, c: [T`Tính $R+r$ và $R-r$.`, T`So $OO'$ với hai số đó.`], d: T`$R=8$, $r=3$, $OO'=5$.`, g: [T`$R-r=5=OO'$.`], k: 'Tiếp xúc trong' },
{ t: 'Hai đường tròn tiếp xúc', id: 'h17c', nb: 'Cho tiếp xúc ngoài hoặc trong, tìm bán kính.', c: [T`Ngoài: $R+r=OO'$.`, T`Trong: $R-r=OO'$.`], d: T`$(O;9)$ tiếp xúc ngoài với $(O';r)$, $OO'=14$. Tìm $r$.`, g: [T`$9+r=14$.`], k: T`$r=5$` },
{ t: 'Tính dây chung', id: 'h17e', nb: T`Hai đường tròn cắt nhau tại $A$, $B$, hỏi $AB$.`, c: [T`Kẻ $AH\perp OO'$.`, T`Tính $AH$ bằng diện tích hoặc Pythagore.`, 'Nhân đôi.'], d: T`$R=8$, $r=6$, $OO'=10$. Tính $AB$.`, g: [T`$8^2+6^2=10^2$ nên tam giác $AOO'$ vuông tại $A$.`, T`$AH=\frac{8\cdot6}{10}=4{,}8$.`], k: T`$9{,}6$` }],
loi: [T`Chỉ xét $OO'<R+r$ đã kết luận cắt nhau. Phải xét cả $OO'>R-r$.`],
ct: [['Cắt nhau', T`R-r<OO'<R+r`], ['Tiếp xúc', T`OO'=R\pm r`]] };

BAI[27] = { t: 'Góc nội tiếp', mt: ['Nhận ra góc nội tiếp và cung bị chắn', 'Tính góc nội tiếp theo góc ở tâm', 'Dùng góc nội tiếp chắn nửa đường tròn'],
lt: [
['Góc nội tiếp là gì?', T`Là góc có **đỉnh nằm trên đường tròn**, hai cạnh chứa hai dây của đường tròn. Cung nằm bên trong góc là **cung bị chắn**.

Số đo góc nội tiếp bằng **nửa** số đo cung bị chắn, nên bằng nửa góc ở tâm cùng chắn cung đó (khi cung bị chắn là cung nhỏ).` + HV('Góc nội tiếp')],
['Chắn cùng một cung', T`Các góc nội tiếp cùng chắn một cung, hoặc chắn các cung bằng nhau, thì **bằng nhau**.` + HV('Các góc nội tiếp cùng chắn một cung')],
['Chắn nửa đường tròn', T`Góc nội tiếp chắn nửa đường tròn là **góc vuông**. Gặp đường kính $AB$ và điểm $C$ trên đường tròn, nghĩ ngay tới $\widehat{ACB}=90^\circ$.` + HV('Góc nội tiếp chắn nửa đường tròn')]],
vd: [{ d: T`Cho đường tròn $(O)$ đường kính $AB=10$. Điểm $C$ trên đường tròn sao cho $\widehat{CAB}=30^\circ$. Tính $BC$ và $\widehat{COB}$.`, g: [T`$\widehat{ACB}=90^\circ$ vì chắn nửa đường tròn.`, T`$BC=AB\cdot\sin\widehat{CAB}=10\cdot\sin30^\circ=5$.`, T`$\widehat{COB}=2\widehat{CAB}=60^\circ$ vì cùng chắn cung $BC$.`], k: T`$BC=5$; $\widehat{COB}=60^\circ$` }],
dang: [
{ t: 'Góc nội tiếp và góc ở tâm', id: 'h27a', nb: 'Cho một góc, hỏi góc kia cùng chắn một cung.', c: ['Kiểm tra hai góc cùng chắn một cung.', 'Góc nội tiếp bằng nửa góc ở tâm.'], d: T`$\widehat{ACB}=55^\circ$ là góc nội tiếp. Tính góc ở tâm $\widehat{AOB}$ cùng chắn cung nhỏ $AB$.`, g: [T`$2\cdot55^\circ$.`], k: T`$110^\circ$` },
{ t: 'Góc nội tiếp và độ dài', id: 'h27e', nb: 'Có đường kính, hỏi độ dài một dây.', c: ['Chỉ ra góc vuông chắn nửa đường tròn.', 'Dùng Pythagore hoặc tỉ số lượng giác.'], d: T`$AB=26$ là đường kính, $AC=10$. Tính $BC$.`, g: [T`$\widehat{ACB}=90^\circ$.`, T`$BC=\sqrt{26^2-10^2}=\sqrt{576}$.`], k: T`$24$` }],
loi: ['Lấy góc nội tiếp bằng góc ở tâm, quên chia đôi.', 'Hai góc không cùng chắn một cung mà vẫn kết luận bằng nhau.'],
ct: [['Góc nội tiếp', T`\widehat{ACB}=\frac12\widehat{AOB}`], ['Nửa đường tròn', T`\widehat{ACB}=90^\circ`]] };

BAI[28] = { t: 'Đường tròn ngoại tiếp và đường tròn nội tiếp của một tam giác', mt: ['Xác định tâm của hai đường tròn', 'Tính bán kính với tam giác vuông, tam giác đều'],
lt: [
['Đường tròn ngoại tiếp', T`Đi qua **ba đỉnh** của tam giác. Tâm là giao điểm ba **đường trung trực**.` + HV('Đường tròn ngoại tiếp tam giác') + T`

Tam giác vuông thì tâm là **trung điểm cạnh huyền**, $R$ bằng nửa cạnh huyền.` + HV('Tam giác vuông và đường tròn ngoại tiếp')],
['Đường tròn nội tiếp', T`**Tiếp xúc với ba cạnh** của tam giác. Tâm là giao điểm ba **đường phân giác**.

Nối tâm với ba đỉnh, chia tam giác thành ba tam giác nhỏ cùng chiều cao $r$, được $S=\frac12(a+b+c)r$.` + HV('Đường tròn nội tiếp tam giác')],
['Tam giác đều', T`Hai đường tròn có cùng tâm là trọng tâm tam giác. Với cạnh $a$: $R=\frac{a\sqrt3}3$, $r=\frac{a\sqrt3}6$, $R=2r$.` + HV('Tam giác đều và hai đường tròn')]],
vd: [{ d: T`Tam giác $ABC$ vuông tại $A$ có $AB=9$, $AC=12$. Tính $R$ và $r$.`, g: [T`$BC=\sqrt{9^2+12^2}=15$.`, T`$R=\frac{BC}2=7{,}5$.`, T`$S=\frac12\cdot9\cdot12=54$.`, T`$S=\frac12(9+12+15)r=18r$ nên $r=\frac{54}{18}=3$.`], k: T`$R=7{,}5$; $r=3$` }],
dang: [
{ t: 'Bán kính đường tròn ngoại tiếp tam giác vuông', id: 'h28a', nb: 'Tam giác có góc vuông.', c: ['Tính cạnh huyền.', 'Chia đôi.'], d: T`Hai cạnh góc vuông $7$ và $24$. Tính $R$.`, g: [T`Cạnh huyền $\sqrt{7^2+24^2}=25$.`], k: T`$12{,}5$` },
{ t: 'Tam giác đều', id: 'h28c', nb: 'Biết cạnh tam giác đều.', c: [T`$R=\frac{a\sqrt3}3$, $r=\frac R2$.`], d: T`Tam giác đều cạnh $12$. Tính $r$.`, g: [T`$r=\frac{12\sqrt3}6$.`], k: T`$2\sqrt3$` },
{ t: 'Bán kính đường tròn nội tiếp', id: 'h28e', nb: 'Biết ba cạnh hoặc diện tích và chu vi.', c: ['Tính diện tích.', T`$r=\frac{2S}{a+b+c}$.`], d: T`Tam giác vuông cạnh $5$, $12$, $13$. Tính $r$.`, g: [T`$S=\frac12\cdot5\cdot12=30$.`, T`$r=\frac{60}{30}$.`], k: T`$2$` }],
loi: ['Đổi nhầm: ngoại tiếp dùng trung trực, nội tiếp dùng phân giác.'],
ct: [['Tam giác vuông', T`R=\frac{\text{cạnh huyền}}2`], ['Nội tiếp', T`r=\frac{2S}{a+b+c}`]] };

BAI[29] = { t: 'Tứ giác nội tiếp', mt: ['Tính góc của tứ giác nội tiếp', 'Nhận ra hình chữ nhật, hình vuông nội tiếp đường tròn'],
lt: [
['Tứ giác nội tiếp', T`Là tứ giác có **bốn đỉnh cùng nằm trên một đường tròn**. Tổng hai góc đối bằng $180^\circ$.` + HV('Tứ giác nội tiếp')],
['Hình chữ nhật, hình vuông', T`Luôn nội tiếp được đường tròn. Tâm là giao điểm hai đường chéo, bán kính bằng **nửa đường chéo**.`],
['Cách chứng minh thường gặp', T`Chỉ ra bốn điểm cùng thuộc một đường tròn. Hay dùng nhất: hai góc vuông cùng nhìn đoạn $BC$ thì cả hai đỉnh góc vuông nằm trên **đường tròn đường kính $BC$**.`]],
vd: [{ d: T`Tam giác nhọn $ABC$ có hai đường cao $BE$, $CF$ cắt nhau tại $H$. Chứng minh $AEHF$ và $BCEF$ là các tứ giác nội tiếp.`, g: [T`$\widehat{AEH}=\widehat{AFH}=90^\circ$ nên tam giác $AEH$, $AFH$ vuông, cùng cạnh huyền $AH$. Bốn điểm $A,E,H,F$ thuộc đường tròn đường kính $AH$.`, T`$\widehat{BEC}=\widehat{BFC}=90^\circ$ nên tam giác $BEC$, $BFC$ vuông, cùng cạnh huyền $BC$. Bốn điểm $B,C,E,F$ thuộc đường tròn đường kính $BC$.`], k: 'Hai tứ giác đều nội tiếp.' }],
dang: [
{ t: 'Tính góc đối', id: 'h29a', nb: 'Biết một góc của tứ giác nội tiếp.', c: [T`Lấy $180^\circ$ trừ góc đối.`], d: T`Tứ giác nội tiếp $MNPQ$ có $\widehat M=82^\circ$. Tính $\widehat P$.`, g: [T`$\widehat M$ và $\widehat P$ đối nhau: $180^\circ-82^\circ$.`], k: T`$98^\circ$` },
{ t: 'Kết hợp góc nội tiếp', id: 'h29e', nb: 'Có góc ở tâm hoặc góc giữa cạnh và đường chéo.', c: ['Tìm các góc cùng chắn một cung.', 'Dùng tổng hai góc đối.'], d: T`Tứ giác $ABCD$ nội tiếp $(O)$, góc ở tâm $\widehat{BOD}=120^\circ$ chắn cung nhỏ $BD$, $A$ thuộc cung lớn $BD$. Tính $\widehat{BCD}$.`, g: [T`$\widehat{BAD}=\frac12\cdot120^\circ=60^\circ$.`, T`$\widehat{BCD}=180^\circ-60^\circ$.`], k: T`$120^\circ$` }],
loi: [T`Cộng hai góc **kề** bằng $180^\circ$. Chỉ hai góc **đối** mới như vậy.`, 'Nghĩ hình thoi, hình bình hành nào cũng nội tiếp. Chỉ hình chữ nhật và hình vuông mới được.'],
ct: [['Góc đối', T`\widehat A+\widehat C=\widehat B+\widehat D=180^\circ`]] };

BAI[30] = { t: 'Đa giác đều', mt: ['Tính góc của đa giác đều', 'Biết các phép quay giữ nguyên đa giác đều'],
lt: [
['Đa giác đều', T`Là đa giác lồi có **các cạnh bằng nhau và các góc bằng nhau**. Các đỉnh cùng thuộc một đường tròn, tâm đường tròn là tâm đa giác.

Đa giác $n$ cạnh chia được thành $n-2$ tam giác nên tổng các góc là $(n-2)\cdot180^\circ$. Mỗi góc của đa giác đều bằng $\frac{(n-2)\cdot180^\circ}n$.` + HV('Góc của đa giác đều')],
['Lục giác đều', T`Nối tâm với hai đỉnh kề nhau được tam giác đều, nên **cạnh bằng bán kính**. Muốn vẽ: dùng compa giữ nguyên bán kính, chia đường tròn thành sáu phần.` + HV('Lục giác đều nội tiếp')],
['Phép quay', T`Phép quay tâm $O$ góc $\alpha$ biến mỗi điểm $M$ thành $M'$ sao cho $OM'=OM$ và $\widehat{MOM'}=\alpha$.

Đa giác đều $n$ cạnh trùng với chính nó khi quay quanh tâm các góc $\frac{360^\circ}n$, $2\cdot\frac{360^\circ}n$, …, $360^\circ$ (cùng chiều hoặc ngược chiều kim đồng hồ).` + HV('Phép quay giữ nguyên đa giác đều')]],
vd: [{ d: T`a) Tính mỗi góc của ngũ giác đều. b) Kể các góc quay ngược chiều kim đồng hồ giữ nguyên ngũ giác đều.`, g: [T`a) $\frac{(5-2)\cdot180^\circ}5=108^\circ$.`, T`b) $\frac{360^\circ}5=72^\circ$. Các góc là bội của $72^\circ$.`], k: T`a) $108^\circ$; b) $72^\circ$, $144^\circ$, $216^\circ$, $288^\circ$, $360^\circ$` }],
dang: [
{ t: 'Số đo góc', id: 'h30a', nb: 'Biết số cạnh.', c: [T`Thay vào $\frac{(n-2)\cdot180^\circ}n$.`], d: 'Tính mỗi góc của đa giác đều 12 cạnh.', g: [T`$\frac{10\cdot180^\circ}{12}$.`], k: T`$150^\circ$` },
{ t: 'Tìm số cạnh', id: 'h30b', nb: 'Biết số đo mỗi góc.', c: [T`Góc ngoài bằng $180^\circ$ trừ góc trong.`, T`$n=\frac{360^\circ}{\text{góc ngoài}}$.`], d: T`Đa giác đều có mỗi góc $140^\circ$. Tìm số cạnh.`, g: [T`Góc ngoài $40^\circ$.`, T`$n=360:40$.`], k: T`$9$ cạnh` }],
loi: [T`Chia $(n-2)\cdot180^\circ$ cho $n-2$ thay vì cho $n$.`, 'Hình thoi có các cạnh bằng nhau nhưng góc không bằng nhau nên không phải đa giác đều.'],
ct: [['Mỗi góc', T`\frac{(n-2)\cdot180^\circ}n`], ['Góc quay', T`k\cdot\frac{360^\circ}n`]] };

BAI[31] = { t: 'Hình trụ và hình nón', mt: ['Tính diện tích xung quanh, thể tích hình trụ', 'Tính diện tích xung quanh, thể tích hình nón', 'Giải bài toán thực tế'],
lt: [
['Hình trụ', T`Quay hình chữ nhật quanh một cạnh được hình trụ. Mặt xung quanh trải phẳng ra là hình chữ nhật có hai cạnh $2\pi R$ và $h$.

- $S_{xq}=2\pi Rh$.
- Diện tích toàn phần: $S_{tp}=2\pi Rh+2\pi R^2$.
- $V=S_{\text{đáy}}\cdot h=\pi R^2h$.` + HV('Hình trụ')],
['Hình nón', T`Quay tam giác vuông quanh một cạnh góc vuông được hình nón. Đường sinh $l=\sqrt{R^2+h^2}$.

- $S_{xq}=\pi Rl$.
- $S_{tp}=\pi Rl+\pi R^2$.
- $V=\frac13\pi R^2h$, bằng **một phần ba** hình trụ cùng đáy, cùng chiều cao.` + HV('Hình nón')]],
vd: [{ d: T`Một chiếc nón lá hình nón có đường kính đáy $40$ cm, chiều cao $15$ cm. Tính diện tích lá phủ mặt xung quanh.`, g: [T`$R=40:2=20$ (cm).`, T`$l=\sqrt{R^2+h^2}=\sqrt{20^2+15^2}=25$ (cm).`, T`$S_{xq}=\pi Rl=\pi\cdot20\cdot25=500\pi\approx1571$ (cm²).`], k: T`$500\pi\approx1571$ cm²` }],
dang: [
{ t: 'Hình trụ', id: 'h31a', nb: T`Biết $R$, $h$.`, c: ['Đề cho đường kính thì chia đôi.', T`$S_{xq}=2\pi Rh$, $V=\pi R^2h$.`], d: T`Hình trụ có đường kính đáy $8$, chiều cao $5$. Tính $V$.`, g: [T`$R=4$.`, T`$V=\pi\cdot4^2\cdot5$.`], k: T`$80\pi$` },
{ t: 'Diện tích xung quanh hình nón', id: 'h31c', nb: T`Biết $R$ và $h$ hoặc $l$.`, c: [T`Chưa có $l$ thì tính $l=\sqrt{R^2+h^2}$.`, T`$S_{xq}=\pi Rl$.`], d: T`Hình nón có $R=5$, $h=12$. Tính $S_{xq}$.`, g: [T`$l=\sqrt{5^2+12^2}=13$.`, T`$\pi\cdot5\cdot13$.`], k: T`$65\pi$` },
{ t: 'Bài toán thực tế', id: 'h31e', nb: 'Bể nước, cốc, đống cát, lon sữa.', c: ['Đổi về cùng đơn vị.', 'Chọn hình trụ hay hình nón.', T`$1$ lít $=1000$ cm³, $1$ m³ $=1000$ lít.`], d: T`Bể hình trụ có bán kính đáy $1$ m, cao $1{,}5$ m chứa được bao nhiêu lít nước (làm tròn đến hàng đơn vị)?`, g: [T`$V=\pi\cdot1^2\cdot1{,}5\approx4{,}7124$ (m³).`, T`Đổi: nhân $1000$.`], k: T`$4712$ lít` }],
loi: [T`Dùng $h$ thay cho $l$ khi tính diện tích xung quanh hình nón.`, T`Quên $\frac13$ trong thể tích hình nón.`, 'Dùng đường kính thay cho bán kính.'],
ct: [['Hình trụ', T`S_{xq}=2\pi Rh,\ V=\pi R^2h`], ['Hình nón', T`S_{xq}=\pi Rl,\ V=\frac13\pi R^2h`]] };

BAI[32] = { t: 'Hình cầu', mt: ['Tính diện tích mặt cầu, thể tích hình cầu', 'Giải bài toán thực tế có hình cầu'],
lt: [
['Hình cầu', T`Quay nửa hình tròn quanh đường kính được hình cầu. Mặt ngoài của nó gọi là **mặt cầu**.

- Diện tích mặt cầu: $S=4\pi R^2$.
- Thể tích hình cầu: $V=\frac43\pi R^3$.

Cắt hình cầu bằng một mặt phẳng, mặt cắt là hình tròn. Mặt phẳng qua tâm cho hình tròn lớn nhất, bán kính $R$.` + HV('Mặt cầu, hình cầu')],
['Hình cầu đặt khít trong hình trụ', T`Hình trụ có bán kính đáy $R$ và chiều cao $2R$. $V_{\text{trụ}}=\pi R^2\cdot2R=2\pi R^3$, nên $\frac{V_{\text{cầu}}}{V_{\text{trụ}}}=\frac23$.` + HV('Hình cầu nằm vừa khít trong hình trụ')],
['Thả vật vào nước', T`Vật chìm hẳn đẩy lên lượng nước có thể tích **bằng thể tích vật**. Trong bình trụ bán kính $r$, mực nước dâng thêm $\frac{V_{\text{vật}}}{\pi r^2}$.`]],
vd: [{ d: T`Thả viên bi sắt bán kính $3$ cm vào cốc nước hình trụ bán kính đáy $6$ cm, bi chìm hẳn và nước không tràn. Nước dâng lên bao nhiêu?`, g: [T`$V_{\text{bi}}=\frac43\pi R^3=\frac43\pi\cdot3^3=36\pi$ (cm³).`, T`Phần nước dâng là hình trụ bán kính $6$, cao $x$: $\pi\cdot6^2\cdot x=36\pi$.`, T`$x=1$.`], k: T`$1$ cm` }],
dang: [
{ t: 'Diện tích, thể tích', id: 'h32b', nb: 'Biết bán kính hoặc đường kính.', c: [T`$S=4\pi R^2$, $V=\frac43\pi R^3$.`], d: T`Tính thể tích hình cầu đường kính $12$.`, g: [T`$R=6$.`, T`$V=\frac43\pi\cdot6^3=\frac43\pi\cdot216$.`], k: T`$288\pi$` },
{ t: 'Tìm bán kính', id: 'h32c', nb: 'Biết diện tích hoặc thể tích.', c: [T`Thay vào công thức, tìm $R^2$ hoặc $R^3$.`, 'Khai căn bậc hai hoặc căn bậc ba.'], d: T`Mặt cầu có diện tích $100\pi$. Tính $R$.`, g: [T`$4\pi R^2=100\pi$, $R^2=25$.`], k: T`$5$` },
{ t: 'Bài toán thực tế', id: 'h32e', nb: 'Thả bi vào nước, đúc lại khối kim loại, bồn chứa.', c: ['Thể tích không đổi trước và sau.', 'Viết phương trình theo đại lượng cần tìm.'], d: T`Nấu chảy $8$ viên bi bán kính $1$ cm để đúc một viên bi lớn. Tính bán kính viên bi lớn.`, g: [T`$\frac43\pi R^3=8\cdot\frac43\pi\cdot1^3$.`, T`$R^3=8$.`], k: T`$2$ cm` }],
loi: [T`Nhầm $4\pi R^2$ với $\frac43\pi R^3$. Diện tích có $R^2$, thể tích có $R^3$.`],
ct: [['Diện tích mặt cầu', T`S=4\pi R^2`], ['Thể tích hình cầu', T`V=\frac43\pi R^3`]] };
