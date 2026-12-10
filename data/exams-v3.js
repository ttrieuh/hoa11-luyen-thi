/* Ba bộ đề chuẩn bổ sung (Mã 0736, 0842, 0948) theo phạm vi Bài 7, 8, 10, 11, 12, 13 Hóa học 11 Kết nối tri thức. */
(function () {
  const mcq = (id, text, options, answer, explanation, topic, lesson) => ({
    id, text, options, answer, explanation, topic, lesson
  });
  const tf = (id, text, statements, answers, explanations, topic, lesson) => ({
    id, text, statements, answers, explanations, topic, lesson
  });
  const short = (id, text, accepted, answerLabel, explanation, topic, lesson) => ({
    id, text, accepted, answerLabel, explanation, topic, lesson
  });

  const exam7 = {
    id: 'exam-07',
    code: '0736',
    title: 'Đề chuẩn số 07',
    subtitle: 'Thông hiểu & Vận dụng · Bài 7, 8, 10, 11, 12, 13',
    durationMinutes: 50,
    atoms: 'H = 1; C = 12; N = 14; O = 16; Na = 23; S = 32; Cl = 35,5; Fe = 56; Cu = 64; Zn = 65.',
    source: 'Biên soạn theo dạng đề HK1 công khai (Loigiaihay, VietJack, VnDoc) – viết lại, không chép nguyên văn',
    multipleChoice: [
      mcq('e7-m1', 'Phát biểu nào sau đây không đúng về khí hydrogen sulfide (H₂S)?', ['Là chất khí không màu, mùi trứng thối đặc trưng.', 'Rất độc, cần tránh hít phải trong phòng thí nghiệm.', 'Tan trong nước tạo dung dịch có tính base mạnh làm xanh quỳ tím.', 'Thể hiện tính khử khi tác dụng với SO₂ tạo lưu huỳnh.'], 2, 'H₂S tan trong nước tạo dung dịch acid yếu (hydrosulfuric acid), không có tính base.', 'Hợp chất của sulfur', 7),
      mcq('e7-m2', 'Trong phòng thí nghiệm, để hạn chế khí SO₂ dư thoát ra gây độc khi điều chế, người ta thường đặt ở miệng bình thu một miếng bông tẩm dung dịch nào?', ['Dung dịch NaOH hoặc Ca(OH)₂.', 'Dung dịch HCl đặc.', 'Dung dịch NaCl bão hòa.', 'Nước cất nguyên chất.'], 0, 'SO₂ là oxide acid nên bị dung dịch kiềm hấp thụ nhanh tạo muối sulfite.', 'An toàn hóa học', 7),
      mcq('e7-m3', 'Đun nóng hỗn hợp gồm 3,25 g bột Zn với bột sulfur dư đến khi phản ứng xảy ra hoàn toàn. Khối lượng muối ZnS thu được là', ['4,85 g.', '3,25 g.', '9,70 g.', '6,45 g.'], 0, 'n(Zn) = 3,25 / 65 = 0,05 mol → n(ZnS) = 0,05 mol → m = 0,05 × (65 + 32) = 4,85 g.', 'Bài toán sulfur', 7),
      mcq('e7-m4', 'Chất rắn khan nào có màu trắng, chuyển sang màu xanh lam khi hấp thụ nước và thường dùng để nhận biết vết nước lẫn trong chất lỏng hữu cơ?', ['CuSO₄ khan.', 'BaSO₄.', 'CaSO₄·2H₂O.', 'Na₂SO₄ khan.'], 0, 'CuSO₄ khan màu trắng kết hợp với nước tạo tinh thể CuSO₄·5H₂O màu xanh lam.', 'Muối sulfate', 8),
      mcq('e7-m5', 'Muối ammonium sulfate (NH₄)₂SO₄ được sử dụng phổ biến trong nông nghiệp với vai trò chính là', ['Phân đạm cung cấp nitrogen cho cây trồng.', 'Chất tẩy trắng giấy.', 'Chất bó bột trong y tế.', 'Thuốc thử nhận biết ion chloride.'], 0, '(NH₄)₂SO₄ là một loại phân đạm ammonium quan trọng.', 'Muối sulfate', 8),
      mcq('e7-m6', 'Cho 5,6 g Fe tan hoàn toàn trong dung dịch H₂SO₄ loãng dư. Tổng số mol electron mà lượng sắt trên đã nhường là', ['0,10 mol.', '0,20 mol.', '0,30 mol.', '0,15 mol.'], 1, 'n(Fe) = 5,6 / 56 = 0,10 mol. Fe → Fe²⁺ + 2e nên số mol electron nhường = 0,10 × 2 = 0,20 mol.', 'Bài toán H₂SO₄', 8),
      mcq('e7-m7', 'Hợp chất nào sau đây thuộc loại phenol (có nhóm –OH gắn trực tiếp vào vòng benzene)?', ['C₆H₅OH.', 'C₆H₅CH₂OH.', 'CH₃OH.', 'CH₃COOH.'], 0, 'Phenol C₆H₅OH có nhóm –OH liên kết trực tiếp với nguyên tử carbon của vòng benzene.', 'Nhóm chức', 10),
      mcq('e7-m8', 'Trên phổ hồng ngoại (IR) của hợp chất nitrile CH₃CH₂C≡N, peak hấp thụ đặc trưng của liên kết ba C≡N thường xuất hiện ở vùng số sóng khoảng', ['2260–2210 cm⁻¹.', '3600–3200 cm⁻¹.', '1750–1700 cm⁻¹.', '1150–1050 cm⁻¹.'], 0, 'Liên kết ba C≡N hấp thụ đặc trưng trong vùng 2260–2210 cm⁻¹.', 'Phổ IR', 10),
      mcq('e7-m9', 'Trong các chất: C₂H₅OH, CH₃NH₂, H₂NCH₂COOH, C₂H₂, chất nào có chứa đồng thời nhóm chức amine và nhóm chức carboxyl?', ['H₂NCH₂COOH.', 'C₂H₅OH.', 'CH₃NH₂.', 'C₂H₂.'], 0, 'Glycine (H₂NCH₂COOH) vừa có nhóm –NH₂ vừa có nhóm –COOH.', 'Nhóm chức', 10),
      mcq('e7-m10', 'Để chưng cất tinh chế một chất lỏng hữu cơ dễ bị phân hủy ở nhiệt độ cao khi sôi ở áp suất khí quyển, người ta áp dụng kĩ thuật nào?', ['Chưng cất dưới áp suất thấp.', 'Kết tinh từ dung dịch kiềm.', 'Lọc qua giấy lọc thường.', 'Đun sôi thật mạnh dưới áp suất cao.'], 0, 'Giảm áp suất giúp hạ nhiệt độ sôi của chất lỏng, tránh phân hủy nhiệt.', 'Chưng cất', 11),
      mcq('e7-m11', 'Điểm chung về nguyên tắc tách giữa sắc kí giấy và sắc kí cột là cả hai phương pháp đều dựa trên', ['Sự phân bố khác nhau của các chất giữa pha tĩnh và pha động.', 'Sự chênh lệch nhiệt độ sôi rất lớn của chất rắn.', 'Phản ứng kết tủa tạo muối sulfate.', 'Sự khác nhau về từ tính của các phân tử.'], 0, 'Mọi kĩ thuật sắc kí đều tách chất nhờ khác biệt tương tác với pha tĩnh và pha động.', 'Sắc kí', 11),
      mcq('e7-m12', 'Trong quy trình kết tinh lại một chất rắn hữu cơ có lẫn tạp chất không tan, bước cần thực hiện ngay sau khi hòa tan mẫu bằng lượng tối thiểu dung môi nóng là', ['Lọc nóng để loại bỏ tạp chất không tan.', 'Thêm ngay nước đá trực tiếp vào cốc.', 'Đem chưng cất phân đoạn dung môi.', 'Cho vào phễu chiết để tách lớp.'], 0, 'Lọc nóng giữ chất cần tinh chế trong dung dịch qua phễu và loại tạp chất rắn không tan.', 'Kết tinh', 11),
      mcq('e7-m13', 'Tỉ khối hơi của hợp chất hữu cơ X so với khí nitrogen (N₂) bằng 2,0. Phân tử khối của X là', ['28.', '56.', '44.', '60.'], 1, 'M(X) = 2,0 × M(N₂) = 2,0 × 28 = 56.', 'Phân tử khối', 12),
      mcq('e7-m14', 'Đốt cháy hoàn toàn 0,10 mol một amine đơn chức X thu được 0,20 mol CO₂, 0,35 mol H₂O và 0,05 mol N₂. Công thức phân tử của X là', ['CH₅N.', 'C₂H₇N.', 'C₂H₅N.', 'C₃H₉N.'], 1, 'Số C = 0,20/0,10 = 2; số H = (2×0,35)/0,10 = 7; số N = (2×0,05)/0,10 = 1 → C₂H₇N.', 'Bài toán đốt cháy', 12),
      mcq('e7-m15', 'Chất hữu cơ Y có công thức đơn giản nhất là C₂H₄O và có tỉ khối hơi so với khí helium (He = 4) bằng 22. Công thức phân tử của Y là', ['C₂H₄O.', 'C₄H₈O₂.', 'C₆H₁₂O₃.', 'C₃H₆O.'], 1, 'M(Y) = 22 × 4 = 88. M(C₂H₄O) = 44 nên n = 88 / 44 = 2 → C₄H₈O₂.', 'Lập CTPT', 12),
      mcq('e7-m16', 'Có bao nhiêu đồng phân cấu tạo mạch hở là alkene ứng với công thức phân tử C₅H₁₀?', ['3.', '4.', '5.', '6.'], 2, 'Gồm pent-1-ene, pent-2-ene, 2-methylbut-1-ene, 3-methylbut-1-ene và 2-methylbut-2-ene (5 đồng phân cấu tạo).', 'Đếm đồng phân', 13),
      mcq('e7-m17', 'Số đồng phân cấu tạo là amine ứng với công thức phân tử C₃H₉N là', ['2.', '3.', '4.', '5.'], 2, 'Gồm propan-1-amine, propan-2-amine, N-methylethanamine và trimethylamine (4 đồng phân).', 'Đếm đồng phân', 13),
      mcq('e7-m18', 'Số đồng phân cấu tạo là ester ứng với công thức phân tử C₄H₈O₂ là', ['2.', '3.', '4.', '5.'], 2, 'Gồm HCOOCH₂CH₂CH₃, HCOOCH(CH₃)₂, CH₃COOC₂H₅ và C₂H₅COOCH₃ (4 ester).', 'Đếm đồng phân', 13)
    ],
    trueFalse: [
      tf('e7-t1', 'Xét các phản ứng của muối sulfite và khí sulfur dioxide.', [
        'Cho dung dịch H₂SO₄ loãng vào tinh thể Na₂SO₃ thấy có khí mùi hắc SO₂ thoát ra.',
        'Sục khí SO₂ từ từ đến dư vào dung dịch Ca(OH)₂, ban đầu xuất hiện kết tủa trắng, sau đó kết tủa tan dần.',
        'Khí H₂S chỉ thể hiện tính oxi hóa trong các phản ứng hóa học.',
        'Trong phản ứng Na₂SO₃ + H₂SO₄ → Na₂SO₄ + SO₂↑ + H₂O, sulfur không thay đổi số oxi hóa.'
      ], [true, true, false, true], [
        'Đúng: acid mạnh đẩy acid yếu H₂SO₃ kém bền phân hủy thành SO₂ và H₂O.',
        'Đúng: ban đầu tạo CaSO₃ kết tủa, khi SO₂ dư tạo muối tan Ca(HSO₃)₂.',
        'Sai: S trong H₂S có số oxi hóa thấp nhất −2 nên thể hiện tính khử mạnh.',
        'Đúng: S trong Na₂SO₃ và SO₂ đều là +4; S trong H₂SO₄ và Na₂SO₄ đều là +6.'
      ], 'Hợp chất của sulfur', 7),
      tf('e7-t2', 'Xét thành phần của thạch cao và oleum.', [
        'Thạch cao sống có công thức hóa học là CaSO₄·2H₂O.',
        'Khi nung thạch cao sống ở nhiệt độ thích hợp thu được thạch cao nung CaSO₄·0,5H₂O.',
        'Cho kim loại Zn tác dụng với H₂SO₄ đặc, nóng luôn thu được khí H₂ tinh khiết.',
        'Trong công thức oleum H₂SO₄·nSO₃, khi n = 1 thì công thức gộp là H₂S₂O₇.'
      ], [true, true, false, true], [
        'Đúng: đây là dạng tinh thể ngậm 2 phân tử nước.',
        'Đúng: thạch cao nung dùng trong y tế và xây dựng.',
        'Sai: H₂SO₄ đặc, nóng oxi hóa kim loại và bị khử thành SO₂, S hoặc H₂S.',
        'Đúng: H₂SO₄ + SO₃ → H₂S₂O₇.'
      ], 'Muối sulfate & Oleum', 8),
      tf('e7-t3', 'So sánh các kĩ thuật tách và tinh chế hợp chất hữu cơ.', [
        'Chia dung môi để chiết lặp 3 lần (mỗi lần 10 mL) cho hiệu suất tách cao hơn chiết 1 lần bằng 30 mL.',
        'Chưng cất dưới áp suất thấp làm tăng nhiệt độ sôi của chất cần tách.',
        'Trong sắc kí cột, chất bị pha tĩnh hấp phụ yếu hơn sẽ di chuyển nhanh hơn theo pha động.',
        'Có thể dùng phễu chiết để tách trực tiếp hỗn hợp ethanol và nước thành hai lớp.'
      ], [true, false, true, false], [
        'Đúng: chiết nhiều lần với thể tích nhỏ khai thác tối đa cân bằng phân bố.',
        'Sai: giảm áp suất làm giảm nhiệt độ sôi của chất lỏng.',
        'Đúng: chất ít bám vào pha tĩnh được rửa giải ra trước.',
        'Sai: ethanol và nước trộn lẫn vô hạn, không tạo hai lớp.'
      ], 'Phương pháp tách', 11),
      tf('e7-t4', 'Xét đồng phân và đồng đẳng của một số hợp chất hữu cơ.', [
        'Ứng với công thức phân tử C₄H₈O₂ có 4 đồng phân cấu tạo là ester.',
        'Ứng với công thức phân tử C₄H₁₀O có 3 đồng phân cấu tạo là ether.',
        'CH₃CH₂CH₂OH và CH₃OCH₂CH₃ là hai chất đồng đẳng của nhau.',
        'Ứng với công thức phân tử C₅H₁₀ có 5 đồng phân cấu tạo alkene mạch hở.'
      ], [true, true, false, true], [
        'Đúng: gồm 2 formate, 1 acetate và 1 propanoate.',
        'Đúng: gồm CH₃–O–CH₂CH₂CH₃, CH₃–O–CH(CH₃)₂ và C₂H₅–O–C₂H₅.',
        'Sai: chúng cùng CTPT C₃H₈O nên là đồng phân nhóm chức, không phải đồng đẳng.',
        'Đúng: gồm 2 đồng phân mạch thẳng và 3 đồng phân mạch nhánh.'
      ], 'Đồng phân', 13)
    ],
    shortAnswer: [
      short('e7-s1', 'Cho 0,20 mol tinh thể Na₂SO₃ tác dụng hoàn toàn với dung dịch HCl dư. Tính thể tích khí SO₂ thu được ở đkc (24,79 L mol⁻¹), làm tròn đến hàng phần trăm.', ['4.96', '4,96'], '4,96 L', 'n(SO₂) = n(Na₂SO₃) = 0,20 mol → V = 0,20 × 24,79 = 4,958 ≈ 4,96 L.', 'Điều chế SO₂', 7),
      short('e7-s2', 'Hòa tan hoàn toàn 33,8 g một loại oleum có công thức H₂SO₄·nSO₃ vào nước thu được dung dịch chứa tổng cộng 0,40 mol H₂SO₄. Giá trị của n bằng bao nhiêu?', ['3'], '3', 'n(H₂SO₄ tổng) = n(oleum)·(1 + n) = 0,40 và m = n(oleum)·(98 + 80n) = 33,8. Chia hai vế: (98 + 80n)/(1 + n) = 84,5 → 98 + 80n = 84,5 + 84,5n → 4,5n = 13,5 → n = 3.', 'Bài toán oleum', 8),
      short('e7-s3', 'Trong các chất: C₆H₅OH, CH₃CN, C₂H₆, CH₃CONH₂, C₆H₆, CH₃COOC₂H₅, C₃H₈, có bao nhiêu chất là dẫn xuất của hydrocarbon?', ['4'], '4', 'Bốn dẫn xuất là C₆H₅OH, CH₃CN, CH₃CONH₂ và CH₃COOC₂H₅.', 'Phân loại hợp chất hữu cơ', 10),
      short('e7-s4', 'Khi chiết một chất hữu cơ X từ 100 mL pha nước bằng dung môi ether, mỗi lần dùng 20 mL ether sẽ thu được 60% lượng X còn lại trong pha nước. Nếu chiết liên tiếp 2 lần (mỗi lần 20 mL ether), tổng cộng đã tách được bao nhiêu phần trăm lượng X ban đầu?', ['84'], '84%', 'Lần 1 tách 60% (còn 40%); lần 2 tách thêm 60% × 40% = 24%. Tổng = 60% + 24% = 84%.', 'Hiệu suất chiết', 11),
      short('e7-s5', 'Đốt cháy hoàn toàn 0,15 mol chất hữu cơ X (chứa C, H, O) thu được 0,45 mol CO₂ và 0,45 mol H₂O. Biết tỉ khối hơi của X so với H₂ bằng 37. Tổng số nguyên tử trong một phân tử X là bao nhiêu?', ['11'], '11', 'Số C = 0,45/0,15 = 3; số H = (2×0,45)/0,15 = 6; M = 37 × 2 = 74 → số O = (74 − 36 − 6)/16 = 2 → C₃H₆O₂. Tổng nguyên tử = 3 + 6 + 2 = 11.', 'Xác định CTPT', 12),
      short('e7-s6', 'Tổng số đồng phân cấu tạo mạch hở (bao gồm cả alcohol và ether) ứng với công thức phân tử C₄H₁₀O là bao nhiêu?', ['7'], '7', 'Gồm 4 đồng phân alcohol (butan-1-ol, butan-2-ol, 2-methylpropan-1-ol, 2-methylpropan-2-ol) và 3 đồng phân ether.', 'Đếm đồng phân', 13)
    ]
  };

  const exam8 = {
    id: 'exam-08',
    code: '0842',
    title: 'Đề chuẩn số 08',
    subtitle: 'Thi thử cuối kì · Vận dụng cao',
    durationMinutes: 50,
    atoms: 'H = 1; C = 12; N = 14; O = 16; Na = 23; Mg = 24; Al = 27; S = 32; Cl = 35,5; Fe = 56; Cu = 64; Zn = 65.',
    source: 'Biên soạn theo dạng đề HK1 công khai (Loigiaihay, VietJack, VnDoc) – viết lại, không chép nguyên văn',
    multipleChoice: [
      mcq('e8-m1', 'Trong phản ứng nung quặng pyrite sắt theo sơ đồ: 4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂, khi oxi hóa hoàn toàn 1 mol FeS₂ thì số mol khí SO₂ thu được là', ['1 mol.', '2 mol.', '4 mol.', '8 mol.'], 1, 'Theo bảo toàn nguyên tố S, 1 mol FeS₂ chứa 2 mol S nên tạo 2 mol SO₂.', 'Sản xuất SO₂', 7),
      mcq('e8-m2', 'Hấp thụ hoàn toàn 0,15 mol khí SO₂ vào 200 mL dung dịch NaOH 1,0 M. Muối thu được trong dung dịch sau phản ứng gồm', ['Chỉ Na₂SO₃.', 'Chỉ NaHSO₃.', 'Cả Na₂SO₃ và NaHSO₃.', 'Na₂SO₄ và NaHSO₄.'], 2, 'n(NaOH) = 0,20 mol; tỉ lệ n(NaOH)/n(SO₂) = 0,20 / 0,15 ≈ 1,33 nằm giữa 1 và 2 nên tạo cả hai muối.', 'Bài toán SO₂ + kiềm', 7),
      mcq('e8-m3', 'Dẫn hỗn hợp khí gồm CO₂ và SO₂ đi chậm qua bình đựng dung dịch nước bromine dư, khí thoát ra được dẫn tiếp vào nước vôi trong dư thấy có kết tủa trắng. Khí thoát ra khỏi bình nước bromine là', ['SO₂.', 'CO₂.', 'HBr.', 'SO₃.'], 1, 'SO₂ bị giữ lại hoàn toàn do phản ứng với nước bromine; CO₂ không phản ứng đi qua làm đục nước vôi trong.', 'Nhận biết và tách khí', 7),
      mcq('e8-m4', 'Cho 5,6 g hỗn hợp gồm 2,4 g Mg và 3,2 g Cu vào dung dịch H₂SO₄ loãng dư. Thể tích khí H₂ thu được ở đkc (24,79 L mol⁻¹) là', ['2,48 L.', '3,72 L.', '1,24 L.', '4,96 L.'], 0, 'Cu không phản ứng với H₂SO₄ loãng; n(Mg) = 2,4 / 24 = 0,10 mol → n(H₂) = 0,10 mol → V ≈ 2,48 L.', 'Hỗn hợp kim loại + H₂SO₄', 8),
      mcq('e8-m5', 'Cho 11,9 g hỗn hợp gồm 5,4 g Al và 6,5 g Zn tác dụng với lượng dư dung dịch H₂SO₄ đặc, nguội. Thể tích khí SO₂ (đkc, 24,79 L mol⁻¹) thu được (coi chỉ tạo SO₂) là', ['2,48 L.', '7,44 L.', '9,92 L.', '4,96 L.'], 0, 'Al bị thụ động hóa trong H₂SO₄ đặc, nguội; chỉ có Zn (0,10 mol) phản ứng nhường 0,20 mol e → n(SO₂) = 0,10 mol → V ≈ 2,48 L.', 'Thụ động hóa', 8),
      mcq('e8-m6', 'Thể tích tối thiểu dung dịch H₂SO₄ 1,0 M cần dùng để hòa tan hoàn toàn 8,0 g CuO là', ['100 mL.', '50 mL.', '200 mL.', '150 mL.'], 0, 'n(CuO) = 8,0 / 80 = 0,10 mol; CuO + H₂SO₄ → CuSO₄ + H₂O → V = 0,10 / 1,0 = 0,10 L = 100 mL.', 'Bài toán H₂SO₄', 8),
      mcq('e8-m7', 'Trên phổ hồng ngoại (IR) của acetamide (CH₃CONH₂), hai vùng hấp thụ đặc trưng rõ nhất giúp nhận biết phân tử này thuộc về liên kết', ['N–H và C=O.', 'O–H và C≡C.', 'C≡N và S–H.', 'C–Cl và O–H.'], 0, 'Nhóm amide –CONH₂ có dao động hóa trị N–H vùng 3500–3100 cm⁻¹ và C=O vùng ~1680 cm⁻¹.', 'Phổ IR', 10),
      mcq('e8-m8', 'Hợp chất C₆H₅NH₂ (aniline) thuộc loại hợp chất hữu cơ nào sau đây?', ['Amine.', 'Alcohol.', 'Aldehyde.', 'Ester.'], 0, 'Phân tử có nhóm –NH₂ liên kết với gốc hydrocarbon nên thuộc loại amine.', 'Nhóm chức', 10),
      mcq('e8-m9', 'Để phân biệt nhanh mẫu acetic acid (CH₃COOH) và ethyl acetate (CH₃COOC₂H₅) trên phổ IR, dấu hiệu quyết định là', ['Dải hấp thụ rất rộng vùng 3300–2500 cm⁻¹ của liên kết O–H chỉ có ở CH₃COOH.', 'Peak C=O quanh 1720 cm⁻¹ chỉ có ở ethyl acetate.', 'Peak C–H quanh 2950 cm⁻¹ chỉ có ở CH₃COOH.', 'Cả hai chất đều hoàn toàn không hấp thụ bức xạ IR.'], 0, 'Cả acid và ester đều có peak C=O nhưng chỉ carboxylic acid có dải O–H rộng 3300–2500 cm⁻¹.', 'Phổ IR', 10),
      mcq('e8-m10', 'Sau khi dùng dung môi dễ bay hơi hexane để chiết tinh dầu từ vỏ cam, phương pháp phù hợp để tách riêng tinh dầu và thu hồi hexane tái sử dụng là', ['Chưng cất ở áp suất thích hợp.', 'Thêm nhiều nước lạnh để kết tinh hexane.', 'Lọc qua phễu thủy tinh xốp.', 'Đốt cháy phần dung môi.'], 0, 'Hexane có nhiệt độ sôi thấp (69 °C) nên chưng cất tách được hexane khỏi tinh dầu sôi cao và thu hồi dung môi.', 'Tách và thu hồi dung môi', 11),
      mcq('e8-m11', 'Trong sắc kí cột dùng pha tĩnh là silica gel phân cực và pha động là dung môi hữu cơ, giữa hai chất có độ phân cực khác nhau thì chất bị pha tĩnh hấp phụ chặt hơn sẽ', ['Di chuyển chậm hơn và ra khỏi cột sau.', 'Di chuyển nhanh hơn và ra khỏi cột trước.', 'Bay hơi ngay ở miệng cột.', 'Kết tinh thành khối rắn làm tắc cột ngay lập tức.'], 0, 'Tương tác mạnh với pha tĩnh làm chất bị giữ lại lâu hơn trên cột.', 'Sắc kí cột', 11),
      mcq('e8-m12', 'Trong kĩ thuật kết tinh lại một chất rắn từ nước nóng, nếu học sinh dùng lượng nước sôi dư gấp ba lần mức tối thiểu cần thiết thì điều gì xảy ra khi làm nguội?', ['Lượng tinh thể tách ra ít đi, làm giảm hiệu suất thu hồi.', 'Tinh thể kết tinh nhiều gấp ba lần.', 'Chất rắn sẽ chuyển hết sang thể khí.', 'Tạp chất không tan sẽ tự biến mất.'], 0, 'Dung môi quá dư giữ lại phần lớn chất cần tinh chế ở trạng thái hòa tan ngay cả khi làm lạnh.', 'Kết tinh', 11),
      mcq('e8-m13', 'Hợp chất hữu cơ X có công thức đơn giản nhất C₂H₃O và tỉ khối hơi so với khí hydrogen (H₂) bằng 43. Công thức phân tử của X là', ['C₂H₃O.', 'C₄H₆O₂.', 'C₆H₉O₃.', 'C₄H₈O₂.'], 1, 'M(X) = 43 × 2 = 86; M(C₂H₃O) = 43 → n = 86 / 43 = 2 → C₄H₆O₂.', 'Lập CTPT', 12),
      mcq('e8-m14', 'Đốt cháy hoàn toàn 4,6 g một hợp chất hữu cơ X chỉ thu được 8,8 g CO₂ và 5,4 g H₂O. Khối lượng nguyên tố oxygen có trong 4,6 g chất X là', ['1,6 g.', '3,2 g.', '0,8 g.', '0,0 g.'], 0, 'n(C) = 8,8/44 = 0,2 mol (2,4 g); n(H) = 2×(5,4/18) = 0,6 mol (0,6 g) → m(O) = 4,6 − 2,4 − 0,6 = 1,6 g.', 'Bài toán đốt cháy', 12),
      mcq('e8-m15', 'Methyl salicylate (thành phần trong dầu nóng xoa bóp) có công thức phân tử C₈H₈O₃. Trên phổ MS của chất này, peak ion phân tử [M]⁺ xuất hiện tại m/z bằng', ['138.', '152.', '166.', '148.'], 1, 'M(C₈H₈O₃) = 8×12 + 8×1 + 3×16 = 96 + 8 + 48 = 152.', 'Phổ MS', 12),
      mcq('e8-m16', 'Hai chất CH₃–CH₂–CH₂–CH₂–OH và CH₃–CH(CH₃)–CH₂–OH là cặp đồng phân về', ['Mạch carbon.', 'Loại nhóm chức.', 'Vị trí liên kết ba.', 'Số nguyên tử oxygen.'], 0, 'Cả hai đều là alcohol bậc I cùng có nhóm –CH₂OH nhưng khung carbon một chất không nhánh, một chất phân nhánh.', 'Đồng phân', 13),
      mcq('e8-m17', 'Công thức khung phân tử của 2-methylbutane (CH₃–CH(CH₃)–CH₂–CH₃) có tổng cộng bao nhiêu đoạn thẳng biểu diễn liên kết C–C?', ['3.', '4.', '5.', '6.'], 1, 'Phân tử có 5 nguyên tử C mạch hở (3 liên kết trên mạch chính + 1 liên kết tới nhánh CH₃) = 4 đoạn thẳng.', 'Công thức khung', 13),
      mcq('e8-m18', 'Một alkane X có tỉ khối hơi so với khí H₂ bằng 36. Số đồng phân cấu tạo ứng với công thức phân tử của X là', ['2.', '3.', '4.', '5.'], 1, 'M(X) = 72 → C₅H₁₂ (14n + 2 = 72 → n = 5), có 3 đồng phân cấu tạo mạch hở.', 'Đếm đồng phân', 13)
    ],
    trueFalse: [
      tf('e8-t1', 'Xét quá trình tạo và hấp thụ khí sulfur dioxide.', [
        'Theo phương trình 4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂, đốt cháy hoàn toàn 1 mol FeS₂ tạo 2 mol SO₂.',
        'Hấp thụ 0,10 mol SO₂ vào dung dịch chứa 0,15 mol NaOH chỉ thu được một muối duy nhất.',
        'Khí SO₂ làm mất màu dung dịch thuốc tím KMnO₄.',
        'Khí SO₂ tan trong nước tạo dung dịch có pH < 7.'
      ], [true, false, true, true], [
        'Đúng: bảo toàn nguyên tố S cho hệ số 2 mol SO₂/1 mol FeS₂.',
        'Sai: tỉ lệ n(NaOH)/n(SO₂) = 1,5 nên tạo cả NaHSO₃ và Na₂SO₃.',
        'Đúng: SO₂ khử MnO₄⁻ trong dung dịch.',
        'Đúng: SO₂ + H₂O ⇌ H₂SO₃ tạo môi trường acid.'
      ], 'Phản ứng SO₂', 7),
      tf('e8-t2', 'Xét phản ứng của hai kim loại Fe và Cu với dung dịch H₂SO₄.', [
        'Fe tan trong dung dịch H₂SO₄ loãng tạo dung dịch muối FeSO₄ và khí H₂.',
        'Cu tan dễ dàng trong dung dịch H₂SO₄ loãng giải phóng khí SO₂.',
        'Cu tác dụng với dung dịch H₂SO₄ đặc, nóng tạo muối CuSO₄ và khí SO₂.',
        'Cho 0,10 mol Fe tan hoàn toàn trong dung dịch H₂SO₄ đặc, nóng, dư thu được 0,15 mol SO₂ (sản phẩm khử duy nhất).'
      ], [true, false, true, true], [
        'Đúng: Fe + H₂SO₄(loãng) → FeSO₄ + H₂.',
        'Sai: Cu đứng sau H nên không phản ứng với H₂SO₄ loãng.',
        'Đúng: Cu + 2H₂SO₄(đặc, t°) → CuSO₄ + SO₂ + 2H₂O.',
        'Đúng: theo bảo toàn electron, 0,10 × 3 = 2 × n(SO₂) → n(SO₂) = 0,15 mol.'
      ], 'H₂SO₄ với kim loại', 8),
      tf('e8-t3', 'Đốt cháy hoàn toàn 3,0 g hợp chất hữu cơ Y thu được 4,4 g CO₂ và 1,8 g H₂O. Phổ MS của Y có peak ion phân tử [M]⁺ ở m/z = 60.', [
        'Trong phân tử Y có chứa nguyên tố oxygen.',
        'Công thức đơn giản nhất của Y là CH₂O.',
        'Công thức phân tử của Y là C₃H₆O₃.',
        'Phần trăm khối lượng carbon trong Y bằng 40,0%.'
      ], [true, true, false, true], [
        'Đúng: m(C) = 1,2 g; m(H) = 0,2 g → m(O) = 3,0 − 1,4 = 1,6 g > 0.',
        'Đúng: tỉ lệ mol C : H : O = 0,1 : 0,2 : 0,1 = 1 : 2 : 1.',
        'Sai: M(Y) = 60, M(CH₂O) = 30 → n = 2 nên CTPT là C₂H₄O₂.',
        'Đúng: %C = (1,2 / 3,0) × 100% = 40,0%.'
      ], 'Đốt cháy & Phổ MS', 12),
      tf('e8-t4', 'Cho các hợp chất: (1) CH₃COOC₂H₅; (2) CH₃CH₂COOCH₃; (3) CH₃COOH; (4) CH₃CH₂COOH.', [
        '(1) và (2) là đồng phân cấu tạo của nhau.',
        '(3) và (4) thuộc cùng dãy đồng đẳng carboxylic acid.',
        '(1) và (3) thuộc cùng một dãy đồng đẳng vì đều chứa nhóm C=O.',
        'Trong một phân tử của (1) và một phân tử của (3) đều có đúng 1 liên kết π.'
      ], [true, true, false, true], [
        'Đúng: cả hai đều có CTPT C₄H₈O₂ nhưng khác cách nối gốc hydrocarbon.',
        'Đúng: đều là acid no, đơn chức, mạch hở và hơn kém nhau 1 nhóm CH₂.',
        'Sai: (1) là ester, (3) là carboxylic acid, khác loại nhóm chức.',
        'Đúng: cả hai đều có 1 liên kết đôi C=O chứa 1 liên kết π.'
      ], 'Đồng phân & Đồng đẳng', 13)
    ],
    shortAnswer: [
      short('e8-s1', 'Đốt cháy hoàn toàn 24 g một mẫu quặng pyrite chứa 75% FeS₂ (phần còn lại là tạp chất trơ không chứa sulfur). Dẫn toàn bộ lượng khí SO₂ sinh ra vào dung dịch NaOH dư. Tính số mol muối Na₂SO₃ thu được.', ['0.3', '0,3', '0.30', '0,30'], '0,3 mol', 'm(FeS₂) = 24 × 0,75 = 18 g → n(FeS₂) = 18 / 120 = 0,15 mol → n(SO₂) = 2 × 0,15 = 0,30 mol → n(Na₂SO₃) = 0,30 mol.', 'Bài toán quặng pyrite', 7),
      short('e8-s2', 'Hòa tan hoàn toàn hỗn hợp gồm 6,4 g Cu và 5,6 g Fe trong dung dịch H₂SO₄ đặc, nóng, dư (chỉ sinh ra khí SO₂ là sản phẩm khử duy nhất). Tính tổng số mol khí SO₂ thu được.', ['0.25', '0,25'], '0,25 mol', 'n(Cu) = 0,10 mol (nhường 0,20 mol e); n(Fe) = 0,10 mol (lên Fe³⁺ nhường 0,30 mol e). Tổng mol e = 0,50 → n(SO₂) = 0,50 / 2 = 0,25 mol.', 'Bảo toàn electron', 8),
      short('e8-s3', 'Trong các chất sau: CH₃NH₂, C₂H₅OH, CH₃CN, C₆H₅OH, CH₃OCH₃, CH₃CHO, có bao nhiêu chất có chứa nguyên tử oxygen trong phân tử?', ['4'], '4', 'Bốn chất chứa O là C₂H₅OH, C₆H₅OH, CH₃OCH₃ và CH₃CHO.', 'Thành phần hợp chất hữu cơ', 10),
      short('e8-s4', 'Xét 5 hỗn hợp sau: (1) dầu thực vật và nước; (2) ethanol và nước; (3) dung dịch nước muối loãng; (4) sắc tố lá xanh lượng nhỏ; (5) toluene không tan nổi trên nước. Có bao nhiêu hỗn hợp tách được trực tiếp hai lớp lỏng bằng phễu chiết?', ['2'], '2', 'Gồm hỗn hợp (1) và (5) đều gồm hai chất lỏng không trộn lẫn.', 'Phương pháp chiết', 11),
      short('e8-s5', 'Đốt cháy hoàn toàn 0,10 mol chất hữu cơ X thu được 0,40 mol CO₂ và 0,40 mol H₂O. Biết phân tử khối của X bằng 88. Số nguyên tử oxygen trong một phân tử X là bao nhiêu?', ['2'], '2', 'Số C = 0,40/0,10 = 4; số H = (2×0,40)/0,10 = 8. Khối lượng phần C, H = 4×12 + 8 = 56 → phần O = 88 − 56 = 32 → số O = 32 / 16 = 2.', 'Xác định CTPT', 12),
      short('e8-s6', 'Tổng số đồng phân cấu tạo mạch hở chứa nhóm chức –COOH (carboxylic acid) hoặc –COO– (ester) ứng với công thức phân tử C₄H₈O₂ là bao nhiêu?', ['6'], '6', 'Gồm 2 carboxylic acid (butanoic acid, 2-methylpropanoic acid) và 4 ester (tổng 2 + 4 = 6).', 'Đếm đồng phân', 13)
    ]
  };

  const exam9 = {
    id: 'exam-09',
    code: '0948',
    title: 'Đề chuẩn số 09',
    subtitle: 'Lấy gốc · Nhận biết & Củng cố nền tảng',
    durationMinutes: 50,
    atoms: 'H = 1; C = 12; N = 14; O = 16; Na = 23; S = 32; Cl = 35,5; Fe = 56; Ba = 137.',
    source: 'Biên soạn theo dạng đề HK1 công khai (Loigiaihay, VietJack, VnDoc) – viết lại, không chép nguyên văn',
    multipleChoice: [
      mcq('e9-m1', 'Ở điều kiện thường, đơn chất sulfur có màu sắc và trạng thái nào?', ['Chất rắn màu vàng, không tan trong nước.', 'Chất khí màu vàng lục, tan tốt trong nước.', 'Chất lỏng màu nâu đỏ, bốc khói.', 'Chất rắn màu trắng bạc, dẫn điện tốt.'], 0, 'Sulfur là chất rắn màu vàng ở điều kiện thường và hầu như không tan trong nước.', 'Sulfur', 7),
      mcq('e9-m2', 'Trong phản ứng Fe + S → FeS (đun nóng), nguyên tử sulfur đóng vai trò là', ['Chất oxi hóa.', 'Chất khử.', 'Môi trường.', 'Chất xúc tác.'], 0, 'Số oxi hóa của sulfur giảm từ 0 xuống −2 nên sulfur nhận electron (chất oxi hóa).', 'Oxi hóa – khử', 7),
      mcq('e9-m3', 'Khí nào sau đây vừa có tính oxi hóa vừa có tính khử và là một trong những nguyên nhân chính gây mưa acid?', ['CO₂.', 'SO₂.', 'N₂.', 'CH₄.'], 1, 'SO₂ có số oxi hóa trung gian +4 và bị oxi hóa trong khí quyển tạo H₂SO₄ gây mưa acid.', 'Sulfur dioxide', 7),
      mcq('e9-m4', 'Thuốc thử thường dùng nhất để nhận biết ion sulfate (SO₄²⁻) trong dung dịch là dung dịch chứa ion nào?', ['Ba²⁺ (như BaCl₂).', 'Na⁺ (như NaCl).', 'K⁺ (như KNO₃).', 'Cl⁻ (như HCl).'], 0, 'Ba²⁺ kết hợp với SO₄²⁻ tạo kết tủa trắng BaSO₄ không tan trong acid mạnh.', 'Nhận biết sulfate', 8),
      mcq('e9-m5', 'Hòa tan sulfuric acid đặc vào nước tỏa rất nhiều nhiệt. Cách pha loãng đúng nguyên tắc an toàn là', ['Rót từ từ acid vào nước và khuấy đều.', 'Rót nhanh nước vào acid.', 'Đun sôi acid trước khi rót nước.', 'Lắc mạnh bình kín chứa acid và nước.'], 0, 'Rót từ từ acid nặng hơn vào nước giúp nhiệt phân tán an toàn trong khối nước.', 'An toàn hóa học', 8),
      mcq('e9-m6', 'Trong phương pháp tiếp xúc sản xuất H₂SO₄, bước oxi hóa SO₂ bằng O₂ sử dụng chất xúc tác là', ['V₂O₅.', 'Bột sắt.', 'Bạc.', 'Than hoạt tính.'], 0, 'Vanadium(V) oxide (V₂O₅) là xúc tác công nghiệp ở khoảng 450 °C.', 'Sản xuất sulfuric acid', 8),
      mcq('e9-m7', 'Trong các chất: Na₂CO₃, CO₂, CH₃OH, CaC₂, chất nào là hợp chất hữu cơ?', ['CH₃OH.', 'Na₂CO₃.', 'CO₂.', 'CaC₂.'], 0, 'Methanol (CH₃OH) là hợp chất hữu cơ; các chất còn lại là hợp chất carbon vô cơ.', 'Đại cương hữu cơ', 10),
      mcq('e9-m8', 'Liên kết hóa học chủ yếu tồn tại giữa các nguyên tử trong phân tử hợp chất hữu cơ là', ['Liên kết cộng hóa trị.', 'Liên kết ion.', 'Liên kết kim loại.', 'Tương tác van der Waals.'], 0, 'Carbon tạo liên kết cộng hóa trị bền với nhau và với H, O, N, halogen.', 'Liên kết hữu cơ', 10),
      mcq('e9-m9', 'Nhóm chức –OH liên kết với nguyên tử carbon no đặc trưng cho loại hợp chất hữu cơ nào?', ['Alcohol.', 'Aldehyde.', 'Carboxylic acid.', 'Ketone.'], 0, 'Nhóm hydroxyl –OH gắn vào carbon no là nhóm chức của alcohol.', 'Nhóm chức', 10),
      mcq('e9-m10', 'Để thu lấy tinh dầu sả từ lá sả bằng nước sôi kéo theo hơi tinh dầu rồi ngưng tụ, người ta dùng phương pháp', ['Chưng cất lôi cuốn hơi nước.', 'Kết tinh phân đoạn.', 'Sắc kí giấy.', 'Lọc chân không.'], 0, 'Hơi nước lôi cuốn tinh dầu không tan trong nước và dễ bay hơi.', 'Chưng cất', 11),
      mcq('e9-m11', 'Cơ sở của phương pháp kết tinh để tinh chế chất rắn là dựa vào', ['Độ tan khác nhau và sự thay đổi độ tan theo nhiệt độ.', 'Nhiệt độ sôi của hai chất lỏng.', 'Màu sắc của tinh thể.', 'Khối lượng riêng của hai chất lỏng không tan.'], 0, 'Hòa tan nóng rồi làm lạnh giúp chất có độ tan giảm mạnh kết tinh tinh khiết.', 'Kết tinh', 11),
      mcq('e9-m12', 'Dụng cụ đặc trưng dùng để tách hai chất lỏng không trộn lẫn vào nhau trong phòng thí nghiệm là', ['Phễu chiết.', 'Ống đong.', 'Bình tam giác.', 'Bát sứ cô cạn.'], 0, 'Phễu chiết có khóa đáy giúp xả riêng lớp dưới và giữ lớp trên.', 'Chiết', 11),
      mcq('e9-m13', 'Công thức đơn giản nhất của acetic acid (C₂H₄O₂) là', ['CH₂O.', 'C₂H₄O₂.', 'CHO.', 'CH₄O.'], 0, 'Rút gọn các chỉ số 2 : 4 : 2 bằng cách chia cho 2 thu được CH₂O.', 'CTĐGN', 12),
      mcq('e9-m14', 'Trên phổ khối lượng (MS) của một hợp chất hữu cơ đơn giản, giá trị phân tử khối của chất thường được đọc từ', ['Giá trị m/z của peak ion phân tử [M]⁺.', 'Cường độ phần trăm của peak cao nhất.', 'Nhiệt độ của buồng ion hóa.', 'Số lượng đỉnh trên toàn bộ phổ.'], 0, 'Với ion mang điện tích +1, m/z của ion phân tử [M]⁺ ứng với phân tử khối.', 'Phổ MS', 12),
      mcq('e9-m15', 'Chất X có công thức đơn giản nhất CH₂O và phân tử khối M = 60. Công thức phân tử của X là', ['C₂H₄O₂.', 'CH₂O.', 'C₃H₆O₃.', 'C₄H₈O₄.'], 0, 'M(CH₂O) = 30 → n = 60 / 30 = 2 → C₂H₄O₂.', 'CTPT', 12),
      mcq('e9-m16', 'Theo thuyết cấu tạo hóa học, trong hợp chất hữu cơ nguyên tử carbon luôn có hóa trị mấy?', ['IV.', 'II.', 'III.', 'I.'], 0, 'Carbon có 4 electron lớp ngoài cùng và tạo 4 liên kết cộng hóa trị (hóa trị IV).', 'Thuyết cấu tạo', 13),
      mcq('e9-m17', 'Hai chất CH₃CH₂OH và CH₃OCH₃ có cùng công thức phân tử C₂H₆O nhưng cấu tạo khác nhau được gọi là', ['Hai chất đồng phân.', 'Hai chất đồng đẳng.', 'Cùng một chất.', 'Hai đồng vị.'], 0, 'Cùng CTPT nhưng khác cấu tạo hóa học là định nghĩa của đồng phân.', 'Đồng phân', 13),
      mcq('e9-m18', 'Chất nào sau đây thuộc cùng dãy đồng đẳng với methane (CH₄)?', ['C₃H₈.', 'C₂H₄.', 'C₂H₂.', 'C₆H₆.'], 0, 'Propane (C₃H₈) là alkane thỏa công thức CₙH₂ₙ₊₂ giống methane.', 'Đồng đẳng', 13)
    ],
    trueFalse: [
      tf('e9-t1', 'Nhận diện tính chất cơ bản của sulfur và khí sulfur dioxide.', [
        'Ở điều kiện thường, phân tử sulfur bền phổ biến gồm 8 nguyên tử (S₈).',
        'Đốt cháy sulfur trong không khí thu được khí SO₂ có mùi hắc.',
        'Khí SO₂ làm mất màu nước bromine do SO₂ thể hiện tính oxi hóa.',
        'Trong công nghiệp, SO₂ được dùng làm nguyên liệu đầu vào sản xuất H₂SO₄.'
      ], [true, true, false, true], [
        'Đúng: phân tử vòng S₈ là dạng bền phổ biến.',
        'Đúng: S + O₂ → SO₂.',
        'Sai: S(+4) tăng lên +6 khi phản ứng với Br₂ nên SO₂ là chất khử.',
        'Đúng: SO₂ được oxi hóa thành SO₃ rồi hấp thụ tạo H₂SO₄.'
      ], 'Nền tảng Bài 7', 7),
      tf('e9-t2', 'Nhận diện tính chất của dung dịch H₂SO₄ loãng và đặc.', [
        'Dung dịch H₂SO₄ loãng làm quỳ tím chuyển sang màu đỏ.',
        'Nhỏ H₂SO₄ đặc vào đường ăn thấy đường chuyển màu đen và sủi bọt trào lên.',
        'Kim loại Al và Fe phản ứng mạnh tạo khí H₂ với H₂SO₄ đặc, nguội.',
        'Khi bị H₂SO₄ bắn vào da cần lập tức xối nhiều nước sạch liên tục.'
      ], [true, true, false, true], [
        'Đúng: H₂SO₄ là acid mạnh.',
        'Đúng: do tính háo nước mạnh gây than hóa carbohydrate.',
        'Sai: Al, Fe, Cr bị thụ động hóa trong H₂SO₄ đặc, nguội.',
        'Đúng: đây là bước sơ cứu quan trọng nhất đầu tiên.'
      ], 'Nền tảng Bài 8', 8),
      tf('e9-t3', 'Xác định hợp chất hữu cơ và nhóm chức quen thuộc.', [
        'Hydrocarbon là hợp chất hữu cơ chỉ gồm hai nguyên tố C và H.',
        'Nhóm –COOH là nhóm chức đặc trưng của alcohol.',
        'Phổ hồng ngoại IR giúp dự đoán các liên kết hoặc nhóm chức có mặt trong phân tử.',
        'Hợp chất CH₃Cl thuộc loại dẫn xuất hydrocarbon.'
      ], [true, false, true, true], [
        'Đúng: không chứa nguyên tố nào khác ngoài C và H.',
        'Sai: –COOH là nhóm carboxyl của carboxylic acid; alcohol có nhóm –OH.',
        'Đúng: mỗi liên kết hấp thụ ở vùng số sóng đặc trưng.',
        'Đúng: có nguyên tử chlorine ngoài C và H.'
      ], 'Nền tảng Bài 10', 10),
      tf('e9-t4', 'Đọc hiểu công thức đơn giản nhất và công thức phân tử.', [
        'Công thức đơn giản nhất cho biết tỉ lệ số nguyên tử tối giản của các nguyên tố.',
        'Nếu công thức phân tử là C₂H₆O thì công thức đơn giản nhất cũng là C₂H₆O.',
        'Biết phần trăm khối lượng các nguyên tố và M có thể xác định được CTPT.',
        'Công thức phân tử cho biết đầy đủ trật tự liên kết giữa các nguyên tử.'
      ], [true, true, true, false], [
        'Đúng: rút gọn các chỉ số về ước chung lớn nhất bằng 1.',
        'Đúng: tỉ lệ 2 : 6 : 1 đã tối giản.',
        'Đúng: tìm CTĐGN rồi dùng M suy ra hệ số n.',
        'Sai: công thức cấu tạo mới biểu diễn trật tự liên kết.'
      ], 'Nền tảng Bài 12', 12)
    ],
    shortAnswer: [
      short('e9-s1', 'Trong các phản ứng: (1) S + O₂ → SO₂; (2) Fe + S → FeS; (3) SO₂ + 2H₂S → 3S + 2H₂O; (4) SO₂ + Br₂ + 2H₂O → H₂SO₄ + 2HBr. Có bao nhiêu phản ứng trong đó SO₂ hoặc S đóng vai trò chất khử?', ['2'], '2', 'Gồm phản ứng (1) S từ 0 → +4 và phản ứng (4) S từ +4 → +6.', 'Oxi hóa – khử', 7),
      short('e9-s2', 'Cho các chất: Cu, Mg, ZnO, NaOH, BaCl₂, Ag. Có bao nhiêu chất phản ứng được với dung dịch H₂SO₄ loãng ở điều kiện thường?', ['4'], '4', 'Gồm Mg, ZnO, NaOH và BaCl₂ (Cu và Ag không phản ứng với H₂SO₄ loãng).', 'Tính chất H₂SO₄ loãng', 8),
      short('e9-s3', 'Cho danh sách: CH₄, C₂H₅OH, CH₃COOH, C₆H₆, HCHO, C₃H₈. Có bao nhiêu chất là hydrocarbon?', ['3'], '3', 'Ba hydrocarbon là CH₄, C₆H₆ và C₃H₈.', 'Phân loại', 10),
      short('e9-s4', 'Trong các quá trình: (1) tách dầu ăn và nước bằng phễu chiết; (2) chưng cất nước cất từ nước máy; (3) tách hai lớp hexane và nước; (4) kết tinh muối từ nước biển. Có bao nhiêu quá trình thuộc phương pháp chiết?', ['2'], '2', 'Gồm (1) và (3) dùng phễu chiết tách hai lớp chất lỏng không trộn lẫn.', 'Phương pháp tách', 11),
      short('e9-s5', 'Hợp chất glucose có công thức phân tử C₆H₁₂O₆. Phân tử khối của glucose bằng bao nhiêu?', ['180'], '180', 'M = 6×12 + 12×1 + 6×16 = 72 + 12 + 96 = 180.', 'Tính phân tử khối', 12),
      short('e9-s6', 'Cho các công thức: CH₄, C₂H₆, C₂H₄, C₄H₁₀, C₆H₆, C₅H₁₂. Có bao nhiêu chất thuộc dãy đồng đẳng của methane (alkane)?', ['4'], '4', 'Gồm CH₄, C₂H₆, C₄H₁₀ và C₅H₁₂ (thỏa công thức CₙH₂ₙ₊₂).', 'Đồng đẳng', 13)
    ]
  };

  Object.assign(window.CHEM_EXAMS, { exam7, exam8, exam9 });
})();
