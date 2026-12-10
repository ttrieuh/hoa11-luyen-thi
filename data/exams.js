/* Dữ liệu đề Hóa 11 — chỉ chứa nội dung học tập đã trích từ hai tệp Word. */
(function () {
  const resolveImageLesson = (imageOrLesson, lesson) => (
    typeof imageOrLesson === 'number'
      ? { image: undefined, lesson: imageOrLesson }
      : { image: imageOrLesson, lesson }
  );
  const mcq = (id, text, options, answer, explanation, topic, imageOrLesson, lesson) => ({
    id, text, options, answer, explanation, topic, ...resolveImageLesson(imageOrLesson, lesson)
  });
  const tf = (id, text, statements, answers, explanations, topic, imageOrLesson, lesson) => ({
    id, text, statements, answers, explanations, topic, ...resolveImageLesson(imageOrLesson, lesson)
  });
  const short = (id, text, accepted, answerLabel, explanation, topic, imageOrLesson, lesson) => ({
    id, text, accepted, answerLabel, explanation, topic, ...resolveImageLesson(imageOrLesson, lesson)
  });

  const exam1 = {
    id: 'exam-01',
    code: '0001',
    title: 'Đề ôn số 01',
    subtitle: 'Kiểm tra học kì I · Hóa học 11',
    durationMinutes: 50,
    atoms: 'H = 1; C = 12; N = 14; O = 16; S = 32; Fe = 56.',
    source: '01_ĐỀ MẪU _HóaHọc11_HKI_2026-2027.docx',
    multipleChoice: [
      mcq('e1-m1', 'Trong tự nhiên, lưu huỳnh (sulfur) tồn tại chủ yếu ở những dạng nào?', ['Đơn chất và hợp chất.', 'Chỉ ở dạng đơn chất.', 'Chỉ ở dạng hợp chất.', 'Chỉ ở dạng ion sulfate.'], 0, 'Sulfur vừa gặp ở dạng đơn chất trong mỏ, vừa có trong sulfide và sulfate.', 'Sulfur', 7),
      mcq('e1-m2', 'Ở điều kiện thường, sulfur tồn tại ở dạng tinh thể, được tạo nên từ các phân tử sulfur. Số nguyên tử trong mỗi phân tử sulfur là', ['2.', '4.', '6.', '8.'], 3, 'Dạng bền phổ biến ở điều kiện thường là phân tử vòng S₈.', 'Sulfur', 7),
      mcq('e1-m3', 'Khi nhiệt kế thủy ngân vỡ, rắc chất bột nào sau đây lên thủy ngân rơi vãi sẽ chuyển hóa chúng thành hợp chất bền, ít độc hại?', ['Than đá.', 'Đá vôi.', 'Muối ăn.', 'Sulfur.'], 3, 'Bột sulfur phản ứng với Hg tạo HgS bền, ít bay hơi và ít độc hơn thủy ngân kim loại.', 'An toàn hóa học', 7),
      mcq('e1-m4', 'Sulfur dioxide tham gia hai phản ứng: (1) SO₂ + 2H₂S → 3S + 2H₂O; (2) 2SO₂ + O₂ + 2H₂O → 2H₂SO₄. Tính chất của SO₂ được diễn tả đúng nhất là', ['SO₂ thể hiện tính khử.', 'SO₂ thể hiện tính oxi hóa.', 'SO₂ vừa thể hiện tính oxi hóa vừa thể hiện tính khử.', 'SO₂ là acidic oxide.'], 2, 'Ở (1), S trong SO₂ giảm từ +4 xuống 0 nên SO₂ là chất oxi hóa; ở (2), S tăng từ +4 lên +6 nên SO₂ là chất khử.', 'Oxi hóa – khử', 7),
      mcq('e1-m5', 'Bước sơ cứu đầu tiên cần làm ngay khi một người bị bỏng sulfuric acid là', ['Rửa với nước sạch liên tục.', 'Trung hòa acid bằng NaHCO₃.', 'Băng bó tạm thời vết bỏng.', 'Đưa đến cơ sở y tế gần nhất.'], 0, 'Phải xối thật nhiều nước sạch ngay để pha loãng và cuốn acid khỏi da trước các bước xử trí tiếp theo.', 'An toàn hóa học', 8),
      mcq('e1-m6', 'Dãy nào sau đây gồm các kim loại đều bị thụ động hóa trong H₂SO₄ đặc, nguội?', ['Al, Mg, Fe.', 'Fe, Al, Cr.', 'Ag, Cu, Au.', 'Ag, Cu, Fe.'], 1, 'Fe, Al và Cr tạo lớp oxide bảo vệ bền trong H₂SO₄ đặc, nguội nên bị thụ động.', 'Sulfuric acid', 8),
      mcq('e1-m7', 'Trong quy trình sản xuất sulfuric acid, SO₃ được hấp thụ vào H₂SO₄ đặc tạo thành oleum. Công thức chung của oleum là', ['H₂S₂O₇.', 'H₂SO₄.', 'H₂SO₄·nSO₃.', '(SO₃)ₙ.'], 2, 'Oleum là dung dịch SO₃ trong H₂SO₄ đặc, được biểu diễn chung bằng H₂SO₄·nSO₃.', 'Sulfuric acid', 8),
      mcq('e1-m8', 'Cho vài giọt dung dịch BaCl₂ vào dung dịch nào sau đây sẽ tạo kết tủa trắng?', ['NaCl.', 'Na₂SO₄.', 'NaNO₃.', 'NaOH.'], 1, 'Ba²⁺ + SO₄²⁻ → BaSO₄↓, kết tủa trắng rất ít tan.', 'Nhận biết ion', 8),
      mcq('e1-m9', 'Hợp chất hữu cơ là các hợp chất của … (trừ các oxide của carbon, muối carbonate, cyanide, carbide,…). Điền từ thích hợp.', ['Carbon.', 'Hydrogen.', 'Oxygen.', 'Nitrogen.'], 0, 'Theo định nghĩa phổ thông, hợp chất hữu cơ là hợp chất của carbon, ngoại trừ một số nhóm hợp chất carbon vô cơ.', 'Đại cương hữu cơ', 10),
      mcq('e1-m10', 'Trong các hợp chất sau, chất nào là hydrocarbon?', ['HCHO.', 'CH₃Cl.', 'CH₃–NH–CH₃.', 'CH₄.'], 3, 'Hydrocarbon chỉ chứa hai nguyên tố C và H; CH₄ thỏa điều kiện này.', 'Đại cương hữu cơ', 10),
      mcq('e1-m11', 'Trong các chất sau đây, chất nào dễ cháy nhất?', ['CO₂.', 'Na₂CO₃.', 'C₂H₅OH.', 'N₂.'], 2, 'Ethanol là hợp chất hữu cơ dễ cháy; CO₂, Na₂CO₃ và N₂ không cháy trong điều kiện thường.', 'Tính chất hợp chất hữu cơ', 10),
      mcq('e1-m12', 'Hợp chất C₂H₅OH thuộc loại hợp chất nào sau đây?', ['Dẫn xuất halogen.', 'Ketone.', 'Ester.', 'Alcohol.'], 3, 'C₂H₅OH chứa nhóm hydroxyl –OH liên kết với carbon no nên là alcohol.', 'Nhóm chức', 10),
      mcq('e1-m13', 'Sơ đồ thí nghiệm dưới đây dùng để tách và tinh chế hợp chất hữu cơ theo phương pháp nào?', ['Sắc kí cột.', 'Kết tinh.', 'Chiết.', 'Chưng cất.'], 2, 'Phễu chiết tách các chất lỏng không trộn lẫn dựa vào sự khác nhau về khối lượng riêng và độ tan.', 'Phương pháp tách', 'assets/pheu-chiet.png', 11),
      mcq('e1-m14', 'Sau khi lên men, người ta đun nóng dịch rượu và làm lạnh phần hơi để thu rượu. Phương pháp tách được sử dụng là', ['Chưng cất.', 'Chiết.', 'Kết tinh.', 'Sắc kí cột.'], 0, 'Chưng cất dựa trên sự khác nhau về nhiệt độ sôi: ethanol bay hơi rồi được ngưng tụ.', 'Phương pháp tách', 11),
      mcq('e1-m15', 'Trên phổ khối lượng (MS) của một hợp chất hữu cơ, giá trị m/z của peak nào sau đây cho biết phân tử khối của chất?', ['Peak ion phân tử [M]⁺ có m/z lớn nhất.', 'Peak có cường độ lớn nhất.', 'Peak có giá trị m/z nhỏ nhất.', 'Peak có cường độ nhỏ nhất.'], 0, 'Với ion mang điện tích +1, peak ion phân tử [M]⁺ có m/z tương ứng phân tử khối.', 'Phổ khối lượng', 12),
      mcq('e1-m16', 'Công thức phân tử cho biết thông tin nào sau đây về phân tử hợp chất hữu cơ?', ['Thành phần nguyên tố và số lượng nguyên tử của mỗi nguyên tố.', 'Chỉ thành phần nguyên tố và tỉ lệ số lượng nguyên tử.', 'Số lượng nguyên tử mỗi nguyên tố và trật tự liên kết.', 'Tỉ lệ số lượng nguyên tử và trật tự liên kết.'], 0, 'Công thức phân tử cho biết nguyên tố có mặt và số nguyên tử mỗi nguyên tố, không cho biết trật tự liên kết.', 'Công thức hợp chất hữu cơ', 12),
      mcq('e1-m17', 'Công thức cấu tạo thu gọn của hợp chất trong hình là', ['CH₂=CHCH₂CH=CH₂.', 'CH₂=C=CH₂.', 'CH₂=CHCH=CH₂.', 'CH₃CH=CHCH₃.'], 2, 'Hình biểu diễn mạch 4 carbon với hai liên kết đôi xen kẽ ở vị trí 1 và 3: CH₂=CH–CH=CH₂.', 'Công thức cấu tạo', 'assets/cong-thuc-khung.png', 13),
      mcq('e1-m18', 'Cặp chất nào sau đây cùng dãy đồng đẳng?', ['CH₄ và C₂H₄.', 'CH₄ và C₂H₆.', 'C₂H₄ và C₂H₆.', 'C₂H₂ và C₄H₄.'], 1, 'CH₄ và C₂H₆ đều là alkane, hơn kém nhau một nhóm CH₂.', 'Đồng đẳng', 13)
    ],
    trueFalse: [
      tf('e1-t1', 'Khí sulfur dioxide (SO₂) do các nhà máy thải ra là một nguyên nhân gây ô nhiễm môi trường.', ['SO₂ là chất khí, không màu, mùi hắc, không tan trong nước.', 'Khi cho SO₂ tác dụng với O₂ ở điều kiện thích hợp, SO₂ đóng vai trò chất oxi hóa.', 'Sục SO₂ vào nước bromine, nước bromine bị nhạt màu dần.', 'Sulfur dioxide là một nguyên nhân chính gây mưa acid.'], [false, false, true, true], ['Sai: SO₂ tan khá tốt trong nước.', 'Sai: S tăng số oxi hóa từ +4 lên +6, nên SO₂ là chất khử.', 'Đúng: SO₂ khử Br₂ làm dung dịch bromine mất màu.', 'Đúng: SO₂ trong khí quyển tạo acid, góp phần gây mưa acid.'], 'Sulfur dioxide', 7),
      tf('e1-t2', 'Nhỏ từ từ vài giọt H₂SO₄ đặc vào đường kính trong cốc.', ['Đường hóa đen, có hiện tượng sủi bọt đẩy carbon trào ra ngoài cốc.', 'Thí nghiệm chứng minh tính háo nước của H₂SO₄ đặc.', 'Thay đường bằng bột mì, bột gạo, giấy hoặc sợi bông cho hiện tượng tương tự.', 'Khí thoát ra có thể làm vẩn đục nước vôi trong.'], [true, true, true, true], ['Đúng: đường bị tách nước tạo carbon và khối xốp dâng lên.', 'Đúng: H₂SO₄ đặc hút nước rất mạnh.', 'Đúng: các vật liệu giàu carbohydrate cũng bị than hóa.', 'Đúng: phản ứng phụ tạo CO₂; CO₂ làm đục nước vôi trong.'], 'Sulfuric acid', 8),
      tf('e1-t3', 'Methyl methacrylate là nguyên liệu tổng hợp nhựa PMMA. Hình dưới mô tả các cách biểu diễn công thức của chất này.', ['Methyl methacrylate thuộc loại hợp chất ester.', '(1) là công thức cấu tạo thu gọn, còn (2) là công thức cấu tạo đầy đủ.', 'Công thức phân tử của methyl methacrylate là C₅H₁₀O₂.', 'Phần trăm khối lượng nguyên tố O trong methyl methacrylate là 32,0%.'], [true, false, false, true], ['Đúng: phân tử chứa nhóm –COO–.', 'Sai: (1) là công thức khung phân tử, không phải công thức cấu tạo thu gọn.', 'Sai: công thức đúng là C₅H₈O₂.', 'Đúng: M = 100; %m(O) = 32/100 × 100% = 32,0%.'], 'Công thức hợp chất hữu cơ', 'assets/methyl-methacrylate.png', 12),
      tf('e1-t4', 'Cho (X) CH₃–CH₂–CH₂–OH, (Y) CH₃–CH₂–OH và (Z) CH₃–O–CH₂–CH₃. Hình dưới là phổ khối lượng của một trong ba chất.', ['Mỗi nguyên tử carbon đều tuân theo hóa trị IV.', 'Phổ khối lượng trên là của chất X.', 'X và Z là đồng phân cấu tạo của nhau.', 'Y và Z thuộc cùng dãy đồng đẳng vì hơn kém nhau một nhóm CH₂.'], [true, false, true, false], ['Đúng: carbon tạo đủ bốn liên kết trong các công thức đã cho.', 'Sai: peak ion phân tử lớn nhất m/z = 46, phù hợp với Y (C₂H₆O).', 'Đúng: X và Z cùng công thức C₃H₈O nhưng khác nhóm chức.', 'Sai: Y là alcohol còn Z là ether, không cùng dãy đồng đẳng.'], 'Phổ khối lượng', 'assets/pho-ms-de-1.png', 13)
    ],
    shortAnswer: [
      short('e1-s1', 'Cho các phản ứng: (a) S + O₂ → SO₂; (b) Fe + S → FeS; (c) Hg + S → HgS; (d) H₂ + S → H₂S; (e) S + 3F₂ → SF₆. Có bao nhiêu phản ứng trong đó sulfur đơn chất đóng vai trò chất khử?', ['2'], '2', 'Sulfur là chất khử khi số oxi hóa tăng: phản ứng (a) từ 0 lên +4 và (e) từ 0 lên +6.', 'Oxi hóa – khử', 7),
      short('e1-s2', 'Quặng pyrite chứa 96% FeS₂. Theo chuỗi hiệu suất 80% → 50% → 70% → 90%, cần bao nhiêu tấn quặng để sản xuất 150 tấn dung dịch H₂SO₄ 98%? Làm tròn đến hàng đơn vị.', ['372'], '372 tấn', 'Khối lượng H₂SO₄ nguyên chất là 147 tấn. Dùng tỉ lệ 120 kg FeS₂ → 196 kg H₂SO₄ và nhân 0,96 × 0,80 × 0,50 × 0,70 × 0,90, suy ra m ≈ 372,02 tấn.', 'Bài toán hiệu suất', 8),
      short('e1-s3', 'Cho CH₄; CH₃CH₂NH₂; CH₂=CH₂; CH₃COOH; CH₃CHO; CH₃COOCH₂CH₃; CH≡CH; C₆H₅OH. Có bao nhiêu chất là dẫn xuất của hydrocarbon?', ['5'], '5', 'Năm dẫn xuất là ethylamine, acetic acid, acetaldehyde, ethyl acetate và phenol. Ba chất còn lại chỉ chứa C, H.', 'Phân loại hợp chất hữu cơ', 10),
      short('e1-s4', 'Trên phổ IR của aldehyde dưới đây, peak hấp thụ đặc trưng của liên kết C=O xuất hiện ở số sóng bao nhiêu cm⁻¹?', ['1733'], '1733 cm⁻¹', 'Peak mạnh tại 1733 cm⁻¹ nằm trong vùng hấp thụ đặc trưng 1740–1685 cm⁻¹ của liên kết C=O aldehyde.', 'Phổ hồng ngoại', 'assets/pho-ir-aldehyde.png', 10),
      short('e1-s5', 'Dopamine có % khối lượng C, H, O, N lần lượt là 62,75%; 7,19%; 20,91%; 9,15% và M = 153. Tổng số nguyên tử trong một phân tử dopamine là bao nhiêu?', ['22'], '22', 'Quy đổi theo M = 153 được công thức C₈H₁₁NO₂; tổng số nguyên tử là 8 + 11 + 1 + 2 = 22.', 'Xác định công thức phân tử', 'assets/dopamine.jpeg', 12),
      short('e1-s6', 'Xét các cặp: (1) CH₃CH₂COOH/HCOOCH₂CH₃; (2) CH₃CH₂CH₂OH/CH₃CH₂OCH₃; (3) CH₃NHCH₃/NH₂CH₂NH₂; (4) CH₂=CHCOOH/HCOOCH=CH₂. Có bao nhiêu cặp là đồng phân cấu tạo?', ['3'], '3', 'Các cặp (1), (2), (4) có cùng công thức phân tử nhưng khác cấu tạo; cặp (3) không cùng công thức phân tử.', 'Đồng phân', 13)
    ]
  };

  const exam2 = {
    id: 'exam-02',
    code: '0225',
    title: 'Đề mẫu số 02',
    subtitle: 'Ôn kiểm tra học kì I · Hóa học 11',
    durationMinutes: 50,
    atoms: 'C = 12; H = 1; O = 16; N = 14; Ag = 108; Na = 23; K = 39; Cl = 35,5; Br = 80; S = 32.',
    source: '02_ĐỀ MẪU HÓA 11_HK1-NH 2026-2027.docx',
    multipleChoice: [
      mcq('e2-m1', 'Pyrite là khoáng vật chứa sulfur dùng làm nguyên liệu sản xuất sulfuric acid. Thành phần chính của quặng pyrite sắt là', ['CuFeS₂.', 'ZnS.', 'FeS₂.', 'FeS.'], 2, 'Pyrite sắt có công thức FeS₂.', 'Sulfur', 7),
      mcq('e2-m2', 'Khí X không màu, mùi trứng thối, rất độc; sinh ra khi xác động, thực vật phân hủy và có trong khí núi lửa. Công thức của X là', ['NH₃.', 'SO₃.', 'H₂S.', 'SO₂.'], 2, 'Hydrogen sulfide H₂S có mùi trứng thối đặc trưng và rất độc.', 'Hợp chất của sulfur', 7),
      mcq('e2-m3', 'Số oxi hóa của sulfur trong phân tử SO₂ là', ['+4.', '−2.', '+6.', '0.'], 0, 'O có số oxi hóa −2; x + 2(−2) = 0 nên x = +4.', 'Số oxi hóa', 7),
      mcq('e2-m4', 'Trong phản ứng nào sau đây, SO₂ thể hiện tính khử?', ['SO₂ + NaOH → NaHSO₃.', 'SO₂ + CaO → CaSO₃.', 'SO₂ + 2H₂S → 3S + 2H₂O.', 'SO₂ + Br₂ + 2H₂O → 2HBr + H₂SO₄.'], 3, 'Ở phản ứng với Br₂, sulfur tăng từ +4 lên +6 nên SO₂ nhường electron và là chất khử.', 'Oxi hóa – khử', 7),
      mcq('e2-m5', 'Dãy gồm các kim loại bị thụ động hóa trong dung dịch sulfuric acid đặc, nguội là', ['Ag, Fe, Zn.', 'Al, Fe, Cr.', 'Cu, Fe, Zn.', 'Mg, Al, Cu.'], 1, 'Al, Fe và Cr đều bị thụ động bởi H₂SO₄ đặc, nguội.', 'Sulfuric acid', 8),
      mcq('e2-m6', 'Khi không may bị bỏng sulfuric acid đặc, cách sơ cứu đúng là', ['Lau khô rồi băng kín.', 'Rửa ngay bằng nhiều nước sạch, sau đó rửa bằng NaHCO₃ loãng.', 'Bôi ngay dầu ăn.', 'Rửa ngay bằng NaOH đặc.'], 1, 'Xối nhiều nước trước; dung dịch NaHCO₃ loãng có thể dùng sau đó để xử lý acid còn sót.', 'An toàn hóa học', 8),
      mcq('e2-m7', 'Nhỏ vài giọt sulfuric acid đặc vào đường saccharose, đường hóa đen và khối xốp dâng lên. Hiện tượng chứng tỏ sulfuric acid đặc có', ['Tính háo nước.', 'Tính khử.', 'Tính dễ bay hơi.', 'Tính base.'], 0, 'H₂SO₄ đặc tách H và O theo tỉ lệ tạo nước, làm carbohydrate bị than hóa.', 'Sulfuric acid', 8),
      mcq('e2-m8', 'Nguyên tố bắt buộc phải có trong thành phần phân tử của hợp chất hữu cơ là', ['Carbon.', 'Carbon và nitrogen.', 'Carbon và hydrogen.', 'Carbon, hydrogen và oxygen.'], 0, 'Carbon là nguyên tố bắt buộc; một số hợp chất hữu cơ không chứa H, O hoặc N.', 'Đại cương hữu cơ', 10),
      mcq('e2-m9', 'Chất nào sau đây là hợp chất hữu cơ?', ['CO₂.', 'CaC₂.', 'Na₂CO₃.', 'C₂H₅OH.'], 3, 'Ethanol là hợp chất hữu cơ; ba chất còn lại thuộc các ngoại lệ carbon vô cơ.', 'Đại cương hữu cơ', 10),
      mcq('e2-m10', 'Nhóm nguyên tử –COOH được gọi là nhóm', ['Hydroxyl.', 'Carbonyl.', 'Amino.', 'Carboxyl.'], 3, '–COOH là nhóm carboxyl, nhóm chức của carboxylic acid.', 'Nhóm chức', 10),
      mcq('e2-m11', 'Chất nào sau đây thuộc loại hydrocarbon?', ['C₂H₅OH.', 'CH₃Cl.', 'CH₃COOH.', 'C₆H₆.'], 3, 'Benzene C₆H₆ chỉ gồm C và H nên là hydrocarbon.', 'Đại cương hữu cơ', 10),
      mcq('e2-m12', 'Phương pháp chưng cất được dùng để tách các chất lỏng có', ['Khả năng hấp phụ khác nhau.', 'Màu sắc khác nhau.', 'Độ tan trong nước khác nhau.', 'Nhiệt độ sôi khác nhau.'], 3, 'Chưng cất dựa vào sự khác biệt nhiệt độ sôi của các cấu tử.', 'Phương pháp tách', 11),
      mcq('e2-m13', 'Để nấu rượu thủ công, người ta đun hỗn hợp sau lên men; hơi bay lên được làm lạnh để ngưng tụ thành rượu. Kĩ thuật tinh chế là', ['Chiết.', 'Chưng cất.', 'Kết tinh.', 'Sắc kí.'], 1, 'Quá trình hóa hơi rồi ngưng tụ là chưng cất.', 'Phương pháp tách', 11),
      mcq('e2-m14', 'Công thức đơn giản nhất cho biết thông tin nào về phân tử hợp chất hữu cơ?', ['Thành phần nguyên tố và số nguyên tử mỗi nguyên tố.', 'Thành phần nguyên tố và tỉ lệ tối giản số nguyên tử.', 'Phân tử khối và trật tự liên kết.', 'Số nguyên tử mỗi nguyên tố và trật tự liên kết.'], 1, 'Công thức đơn giản nhất chỉ nêu tỉ lệ số nguyên tử tối giản giữa các nguyên tố.', 'Công thức hợp chất hữu cơ', 12),
      mcq('e2-m15', 'Phổ khối lượng dưới đây có peak ion phân tử [M]⁺ tại m/z lớn nhất. Hợp chất hữu cơ A có thể là', ['C₂H₆O.', 'C₃H₈O.', 'C₂H₄O₂.', 'CH₄O.'], 0, 'Peak có m/z lớn nhất là 46 nên M = 46; C₂H₆O có phân tử khối 46.', 'Phổ khối lượng', 'assets/pho-ms-de-2.png', 12),
      mcq('e2-m16', 'Phát biểu nào sau đây không đúng theo thuyết cấu tạo hóa học?', ['Tính chất của các chất chỉ phụ thuộc vào thành phần phân tử.', 'Các nguyên tử liên kết theo đúng hóa trị và một thứ tự nhất định.', 'Thay đổi thứ tự liên kết tạo ra chất khác.', 'Carbon hóa trị IV và có thể liên kết tạo mạch carbon.'], 0, 'Tính chất phụ thuộc cả thành phần và cấu tạo hóa học, không chỉ thành phần phân tử.', 'Thuyết cấu tạo hóa học', 13),
      mcq('e2-m17', 'Cặp chất nào sau đây là đồng phân của nhau?', ['HCOOH và CH₃COOH.', 'CH₃OH và CH₃CH₂OH.', 'CH₃CH₂OH và CH₃–O–CH₃.', 'CH₄ và CH₃–CH₃.'], 2, 'Ethanol và dimethyl ether cùng công thức C₂H₆O nhưng khác cấu tạo.', 'Đồng phân', 13),
      mcq('e2-m18', 'Chất nào sau đây là đồng đẳng của ethylene (CH₂=CH₂)?', ['CH₂=CH–CH₃.', 'CH₃–CH₃.', 'C₆H₆.', 'CH≡CH.'], 0, 'Propene và ethylene đều là alkene, hơn kém nhau một nhóm CH₂.', 'Đồng đẳng', 13)
    ],
    trueFalse: [
      tf('e2-t1', 'Xét các phát biểu về sulfur dioxide (SO₂).', ['SO₂ là khí không màu, mùi hắc, nặng hơn không khí.', 'Trong SO₂ + 2H₂S → 3S + 2H₂O, SO₂ là chất khử.', 'SO₂ được dùng tẩy trắng giấy, bột giấy và chống nấm mốc với liều lượng cho phép.', 'Đốt hoàn toàn 6,4 g sulfur trong oxygen dư thu được 2,479 L SO₂ ở đkc.'], [true, false, true, false], ['Đúng: M(SO₂) = 64 lớn hơn M trung bình của không khí.', 'Sai: S trong SO₂ giảm từ +4 xuống 0 nên SO₂ là chất oxi hóa.', 'Đúng: SO₂ có tính sát khuẩn và tẩy màu.', 'Sai: n(S) = 0,2 mol nên V(SO₂) = 0,2 × 24,79 = 4,958 L ở đkc.'], 'Sulfur dioxide', 7),
      tf('e2-t2', 'Cho vài mảnh copper vào 2 mL H₂SO₄ đặc, đun nóng nhẹ; dẫn khí thoát ra vào KMnO₄ loãng.', ['Copper tan dần, dung dịch chuyển xanh và có khí mùi hắc.', 'Khí thoát ra là hydrogen.', 'Khí làm mất màu KMnO₄, chứng tỏ có tính khử.', 'H₂SO₄ đặc chỉ thể hiện tính acid.'], [true, false, true, false], ['Đúng: tạo CuSO₄ màu xanh và SO₂ mùi hắc.', 'Sai: khí sinh ra là SO₂.', 'Đúng: SO₂ khử MnO₄⁻ nên làm dung dịch mất màu.', 'Sai: H₂SO₄ đặc vừa là acid vừa là chất oxi hóa.'], 'Sulfuric acid', 8),
      tf('e2-t3', 'Lactic acid có công thức cấu tạo CH₃–CH(OH)–COOH.', ['Công thức phân tử là C₃H₆O₂.', 'Phân tử chứa nhóm chức alcohol và carboxyl.', 'Trong một phân tử có 2 liên kết π.', 'Công thức đơn giản nhất là CH₂O.'], [false, true, false, true], ['Sai: công thức phân tử là C₃H₆O₃.', 'Đúng: có một –OH alcohol và một –COOH.', 'Sai: chỉ có một liên kết π trong nhóm C=O.', 'Đúng: rút gọn tỉ lệ 3:6:3 được CH₂O.'], 'Nhóm chức', 10),
      tf('e2-t4', 'Tinh dầu sả chanh được tách bằng chưng cất lôi cuốn hơi nước. Citral có công thức C₁₀H₁₆O.', ['Phương pháp phù hợp vì tinh dầu không tan trong nước và dễ bay hơi theo hơi nước.', 'Có thể dùng phễu chiết tách lớp tinh dầu khỏi nước.', 'Phân tử khối của citral là 150.', 'Citral thuộc loại hydrocarbon.'], [true, true, false, false], ['Đúng: đó là cơ sở của chưng cất lôi cuốn hơi nước.', 'Đúng: hai lớp chất lỏng không trộn lẫn tách bằng phễu chiết.', 'Sai: M = 10×12 + 16×1 + 16 = 152.', 'Sai: citral chứa oxygen nên là dẫn xuất hydrocarbon.'], 'Phương pháp tách', 11)
    ],
    shortAnswer: [
      short('e2-s1', 'Trong 8 ý sau, hãy ghi các số đúng theo thứ tự tăng dần: (1) S là chất rắn vàng, không tan trong nước; (2) S luôn có số oxi hóa −2; (3) SO₂ gây mưa acid; (4) H₂SO₄ đặc làm than hóa giấy, vải, đường; (5) pha loãng bằng cách rót nhanh nước vào acid; (6) BaSO₄ tan tốt; (7) thạch cao nung dùng bó bột, đúc tượng; (8) H₂SO₄ loãng phản ứng Cu giải phóng H₂.', ['1347'], '1347', 'Đúng là (1), (3), (4), (7). Các ý (2), (5), (6), (8) sai.', 'Tổng hợp sulfur', 7),
      short('e2-s2', 'Sản xuất H₂SO₄ theo S → SO₂ → SO₃ → H₂SO₄. Từ 1,6 tấn sulfur, hiệu suất cả quá trình 80%, thu được m tấn dung dịch H₂SO₄ 98%. Tính m, làm tròn đến hàng phần mười.', ['4', '4.0', '4,0'], '4,0 tấn', '1 mol S tạo 1 mol H₂SO₄. Khối lượng H₂SO₄ nguyên chất = 1,6×98/32×0,80 = 3,92 tấn; dung dịch 98% có khối lượng 3,92/0,98 = 4,0 tấn.', 'Bài toán hiệu suất', 8),
      short('e2-s3', 'Citric acid có công thức HOOC–CH₂–C(OH)(COOH)–CH₂–COOH. Có bao nhiêu nhóm chức?', ['4'], '4', 'Phân tử có ba nhóm carboxyl –COOH và một nhóm hydroxyl –OH, tổng cộng 4 nhóm chức.', 'Nhóm chức', 10),
      short('e2-s4', 'Cho CH₄, C₂H₅Cl, C₆H₆, CH₃COOH, C₃H₈, CH₃NH₂, C₂H₂, HCHO. Có bao nhiêu hydrocarbon?', ['4'], '4', 'Các hydrocarbon là CH₄, C₆H₆, C₃H₈ và C₂H₂.', 'Phân loại hợp chất hữu cơ', 10),
      short('e2-s5', 'Ethyl acetate có %C = 54,55%; %H = 9,09%; còn lại là O và peak [M]⁺ tại m/z = 88. Tổng số nguyên tử trong một phân tử là bao nhiêu?', ['14'], '14', 'Công thức phân tử là C₄H₈O₂; tổng số nguyên tử = 4 + 8 + 2 = 14.', 'Xác định công thức phân tử', 12),
      short('e2-s6', 'Cho C₂H₆; C₃H₆; C₄H₁₀; C₅H₁₂; C₂H₄; C₆H₆; C₈H₁₈; C₃H₈. Có bao nhiêu chất thuộc dãy đồng đẳng của methane?', ['5'], '5', 'Các alkane thỏa CₙH₂ₙ₊₂ là C₂H₆, C₄H₁₀, C₅H₁₂, C₈H₁₈ và C₃H₈.', 'Đồng đẳng', 13)
    ]
  };

  window.CHEM_EXAMS = { exam1, exam2 };
})();
