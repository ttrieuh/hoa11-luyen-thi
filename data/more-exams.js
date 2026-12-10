/* Bốn bộ đề chuẩn bổ sung (Mã 0312, 0418, 0524, 0630) bám sát 6 bài HK1 Kết nối tri thức. */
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

  const exam3 = {
    id: 'exam-03',
    code: '0312',
    title: 'Đề chuẩn số 03',
    subtitle: 'Trọng tâm cốt lõi · Bài 7, 8, 10, 11, 12, 13',
    durationMinutes: 50,
    atoms: 'H = 1; C = 12; N = 14; O = 16; S = 32; Fe = 56; Cu = 64; Zn = 65; Ba = 137.',
    source: 'Biên soạn chuẩn cấu trúc 18–4–6 theo SGK Hóa học 11 Kết nối tri thức',
    multipleChoice: [
      mcq('e3-m1', 'Số oxi hóa của sulfur trong các chất H₂S, S, SO₂, H₂SO₄ lần lượt là', ['−2, 0, +4, +6.', '−2, +2, +4, +6.', '0, −2, +4, +6.', '−2, 0, +6, +4.'], 0, 'Trong H₂S là −2; đơn chất S là 0; SO₂ là +4; H₂SO₄ là +6.', 'Số oxi hóa', 7),
      mcq('e3-m2', 'Đun nóng hỗn hợp bột sắt và bột sulfur trong ống nghiệm, sản phẩm rắn chính tạo thành là', ['Fe₂S₃.', 'FeS.', 'FeS₂.', 'FeSO₄.'], 1, 'Fe + S → FeS (t°), trong đó sắt có số oxi hóa +2 và sulfur là −2.', 'Sulfur', 7),
      mcq('e3-m3', 'Phát biểu nào sau đây đúng khi nói về khí sulfur dioxide (SO₂)?', ['Không tan trong nước ở điều kiện thường.', 'Làm quỳ tím khô chuyển đỏ ngay lập tức.', 'Là oxide acid, vừa có tính oxi hóa vừa có tính khử.', 'Chỉ đóng vai trò chất khử trong mọi phản ứng oxi hóa – khử.'], 2, 'SO₂ là oxide acid, S có số oxi hóa trung gian +4 nên vừa oxi hóa vừa khử.', 'Sulfur dioxide', 7),
      mcq('e3-m4', 'Khi pha loãng dung dịch H₂SO₄ đặc trong phòng thí nghiệm, thao tác đúng và an toàn là', ['Rót nhanh nước vào acid đặc.', 'Rót từ từ acid đặc vào nước và khuấy nhẹ.', 'Rót nước đá trực tiếp vào bình chứa acid.', 'Đun nóng acid đặc trước khi thêm nước.'], 1, 'Quá trình hòa tan H₂SO₄ đặc tỏa nhiệt rất lớn nên phải rót từ từ acid vào nước.', 'An toàn hóa học', 8),
      mcq('e3-m5', 'Kim loại nào sau đây tan tốt trong dung dịch H₂SO₄ loãng và giải phóng khí H₂?', ['Cu.', 'Ag.', 'Zn.', 'Au.'], 2, 'Zn đứng trước H trong dãy hoạt động hóa học nên tác dụng với H₂SO₄ loãng tạo ZnSO₄ và H₂.', 'Sulfuric acid loãng', 8),
      mcq('e3-m6', 'Muối sulfate nào ít tan trong nước, không độc và được dùng làm chất cản quang khi chụp X-quang đường tiêu hóa?', ['CuSO₄.', 'BaSO₄.', 'MgSO₄.', 'Na₂SO₄.'], 1, 'BaSO₄ rất ít tan trong nước và acid dạ dày, lại hấp thụ tia X tốt.', 'Muối sulfate', 8),
      mcq('e3-m7', 'Chất nào sau đây thuộc loại hợp chất hữu cơ?', ['CO.', 'K₂CO₃.', 'CaC₂.', 'CH₃COOC₂H₅.'], 3, 'Ethyl acetate là hợp chất hữu cơ; ba chất còn lại là các ngoại lệ carbon vô cơ.', 'Đại cương hữu cơ', 10),
      mcq('e3-m8', 'Nhóm chức –CHO đặc trưng cho loại hợp chất hữu cơ nào?', ['Alcohol.', 'Aldehyde.', 'Ketone.', 'Carboxylic acid.'], 1, '–CHO là nhóm formyl (nhóm chức aldehyde).', 'Nhóm chức', 10),
      mcq('e3-m9', 'Trên phổ hồng ngoại (IR) của ethanol (C₂H₅OH), dải hấp thụ rộng đặc trưng ở khoảng 3600–3200 cm⁻¹ ứng với dao động của liên kết nào?', ['C–H.', 'C=O.', 'O–H.', 'C–O.'], 2, 'Nhóm –OH tạo liên kết hydrogen nên cho dải hấp thụ O–H tù, rộng vùng 3600–3200 cm⁻¹.', 'Phổ IR', 10),
      mcq('e3-m10', 'Phương pháp kết tinh thường dùng để tinh chế chất nào dựa trên sự thay đổi độ tan theo nhiệt độ?', ['Chất rắn.', 'Chất khí.', 'Hai chất lỏng tan lẫn.', 'Khí hiếm.'], 0, 'Kết tinh tách và tinh chế chất rắn bằng cách hòa tan nóng rồi làm nguội cho kết tinh.', 'Kết tinh', 11),
      mcq('e3-m11', 'Để tách hai chất lỏng không trộn lẫn như dầu thực vật và nước, dụng cụ phù hợp nhất là', ['Ống sinh hàn.', 'Phễu chiết.', 'Cột chưng cất phân đoạn.', 'Bình cầu đáy tròn.'], 1, 'Phễu chiết dùng để tách các lớp chất lỏng không tan vào nhau.', 'Chiết', 11),
      mcq('e3-m12', 'Cơ sở của phương pháp sắc kí cột trong tách biệt hợp chất hữu cơ là sự khác nhau về', ['Nhiệt độ sôi của các chất.', 'Khối lượng riêng của các chất.', 'Khả năng hấp phụ trên pha tĩnh và hòa tan trong pha động.', 'Nhiệt độ nóng chảy của các chất.'], 2, 'Các cấu tử tương tác khác nhau với pha tĩnh và pha động nên di chuyển với tốc độ khác nhau.', 'Sắc kí cột', 11),
      mcq('e3-m13', 'Công thức đơn giản nhất của glucose (C₆H₁₂O₆) là', ['C₆H₁₂O₆.', 'C₂H₄O₂.', 'CH₂O.', 'CHO.'], 2, 'Chia các chỉ số 6, 12, 6 cho ước chung lớn nhất là 6 thu được CH₂O.', 'CTĐGN', 12),
      mcq('e3-m14', 'Một hợp chất hữu cơ có công thức đơn giản nhất là CH₃O và phân tử khối bằng 62. Công thức phân tử của chất đó là', ['CH₃O.', 'C₂H₆O₂.', 'C₃H₉O₃.', 'C₂H₄O₂.'], 1, 'M(CH₃O) = 31 nên n = 62 / 31 = 2; nhân đôi chỉ số được C₂H₆O₂.', 'CTPT', 12),
      mcq('e3-m15', 'Trên phổ khối lượng (MS) của acetic acid (CH₃COOH), peak ion phân tử [M]⁺ xuất hiện tại giá trị m/z bằng', ['30.', '45.', '60.', '74.'], 2, 'M(CH₃COOH) = 2×12 + 4×1 + 2×16 = 60.', 'Phổ MS', 12),
      mcq('e3-m16', 'Nguyên nhân xuất hiện hiện tượng đồng phân ở các hợp chất hữu cơ là do các phân tử có cùng công thức phân tử nhưng khác nhau về', ['Phân tử khối.', 'Thành phần nguyên tố.', 'Cấu tạo hóa học.', 'Số nguyên tử carbon.'], 2, 'Các đồng phân khác nhau về cách và thứ tự liên kết giữa các nguyên tử.', 'Đồng phân', 13),
      mcq('e3-m17', 'Số đồng phân cấu tạo ứng với công thức phân tử C₄H₁₀ là', ['1.', '2.', '3.', '4.'], 1, 'C₄H₁₀ có 2 đồng phân mạch carbon: mạch không nhánh (butane) và mạch nhánh (isobutane).', 'Đồng phân', 13),
      mcq('e3-m18', 'Cặp chất nào sau đây thuộc cùng một dãy đồng đẳng?', ['CH₃OH và CH₃CH₂CH₂OH.', 'CH₃OH và CH₃OCH₃.', 'CH₂=CH₂ và CH≡CH.', 'CH₃COOH và HCOOCH₃.'], 0, 'Methanol và propan-1-ol đều là alcohol no, đơn chức, mạch hở và hơn kém nhau 2 nhóm CH₂.', 'Đồng đẳng', 13)
    ],
    trueFalse: [
      tf('e3-t1', 'Xét cấu tạo và tính chất hóa học của đơn chất sulfur và khí sulfur dioxide.', [
        'Nguyên tử sulfur (Z = 16) có cấu hình electron lớp ngoài cùng là 3s²3p⁴.',
        'Ở điều kiện thường, bột sulfur có thể tác dụng với thủy ngân kim loại.',
        'Trong phản ứng SO₂ + 2H₂S → 3S + 2H₂O, SO₂ đóng vai trò chất oxi hóa.',
        'Khí SO₂ hoàn toàn không có ứng dụng nào trong đời sống hay công nghiệp.'
      ], [true, true, true, false], [
        'Đúng: sulfur thuộc ô 16, chu kì 3, nhóm 16.',
        'Đúng: Hg + S → HgS ngay ở nhiệt độ thường nên dùng S xử lí thủy ngân rơi vãi.',
        'Đúng: S(+4) trong SO₂ giảm xuống 0 nên SO₂ là chất oxi hóa.',
        'Sai: SO₂ là nguyên liệu trung gian quan trọng để sản xuất H₂SO₄ và có tác dụng tẩy màu, sát khuẩn.'
      ], 'Tổng hợp Bài 7', 7),
      tf('e3-t2', 'Xét tính chất hóa học của dung dịch H₂SO₄ loãng và H₂SO₄ đặc.', [
        'Dung dịch H₂SO₄ loãng phản ứng với Cu giải phóng khí SO₂.',
        'Kim loại Fe bị thụ động hóa trong dung dịch H₂SO₄ đặc, nguội.',
        'Nhỏ vài giọt H₂SO₄ đặc lên tờ giấy trắng làm giấy bị hóa đen.',
        'Kết tủa trắng BaSO₄ tạo thành khi nhận biết ion sulfate dễ tan trong dung dịch HCl dư.'
      ], [false, true, true, false], [
        'Sai: Cu không tác dụng với H₂SO₄ loãng.',
        'Đúng: Fe, Al, Cr tạo màng oxide bền nên thụ động trong H₂SO₄ đặc, nguội.',
        'Đúng: H₂SO₄ đặc háo nước mạnh, làm cellulose trong giấy bị than hóa.',
        'Sai: BaSO₄ hầu như không tan trong dung dịch HCl.'
      ], 'Tổng hợp Bài 8', 8),
      tf('e3-t3', 'Hợp chất hữu cơ X (chỉ chứa C, H, O) có 48,65% C; 8,11% H về khối lượng và peak ion phân tử [M]⁺ trên phổ MS ở m/z = 74.', [
        'Phần trăm khối lượng nguyên tố oxygen trong X là 43,24%.',
        'Công thức đơn giản nhất của X là CH₂O.',
        'Công thức phân tử của X trùng với công thức đơn giản nhất là C₃H₆O₂.',
        'Tổng số nguyên tử trong một phân tử X là 11.'
      ], [true, false, true, true], [
        'Đúng: 100% − 48,65% − 8,11% = 43,24%.',
        'Sai: tỉ lệ C : H : O = 48,65/12 : 8,11/1 : 43,24/16 ≈ 4,05 : 8,11 : 2,70 = 3 : 6 : 2, không rút gọn thêm được.',
        'Đúng: M(C₃H₆O₂) = 74 khớp với [M]⁺ = 74.',
        'Đúng: 3 + 6 + 2 = 11 nguyên tử.'
      ], 'Phân tích nguyên tố & MS', 12),
      tf('e3-t4', 'Cho các hydrocarbon: (1) CH₃–CH₂–CH₂–CH₃; (2) CH₃–CH(CH₃)–CH₃; (3) CH₃–CH₂–CH₃; (4) CH₂=CH–CH₂–CH₃.', [
        '(1) và (2) là đồng phân mạch carbon của nhau.',
        '(1) và (3) thuộc cùng dãy đồng đẳng alkane.',
        '(1) và (4) là đồng phân cấu tạo vì cùng có 4 nguyên tử carbon.',
        'Cả bốn chất đều là hydrocarbon.'
      ], [true, true, false, true], [
        'Đúng: cả hai đều có CTPT C₄H₁₀ nhưng một chất không nhánh, một chất phân nhánh.',
        'Đúng: C₄H₁₀ và C₃H₈ đều là alkane, hơn kém nhau một nhóm CH₂.',
        'Sai: (1) là C₄H₁₀ còn (4) là C₄H₈, khác CTPT nên không phải đồng phân.',
        'Đúng: phân tử cả bốn chất chỉ gồm nguyên tố C và H.'
      ], 'Đồng phân và đồng đẳng', 13)
    ],
    shortAnswer: [
      short('e3-s1', 'Đốt cháy hoàn toàn 4,8 g sulfur trong khí oxygen dư. Tính thể tích khí SO₂ thu được ở điều kiện chuẩn (24,79 L mol⁻¹), làm tròn đến hàng phần trăm.', ['3.72', '3,72'], '3,72 L', 'n(S) = 4,8 / 32 = 0,15 mol; n(SO₂) = 0,15 mol → V = 0,15 × 24,79 = 3,7185 ≈ 3,72 L.', 'Bài toán sulfur', 7),
      short('e3-s2', 'Hòa tan hoàn toàn 3,2 g Cu trong dung dịch H₂SO₄ đặc, nóng, dư. Tính thể tích khí SO₂ thu được ở đkc (24,79 L mol⁻¹), làm tròn đến hàng phần trăm.', ['1.24', '1,24'], '1,24 L', 'n(Cu) = 3,2 / 64 = 0,05 mol. Theo Cu + 2H₂SO₄(đặc) → CuSO₄ + SO₂ + 2H₂O, n(SO₂) = 0,05 mol → V = 0,05 × 24,79 = 1,2395 ≈ 1,24 L.', 'H₂SO₄ đặc nóng', 8),
      short('e3-s3', 'Cho các chất: CH₃Cl, C₂H₂, C₆H₆, CH₃COCH₃, C₂H₅OH, C₃H₈, HCOOH, CH₃NH₂. Có bao nhiêu chất là dẫn xuất của hydrocarbon?', ['5'], '5', 'Năm dẫn xuất là CH₃Cl, CH₃COCH₃, C₂H₅OH, HCOOH và CH₃NH₂.', 'Phân loại hợp chất hữu cơ', 10),
      short('e3-s4', 'Xét 5 quá trình: (1) nấu rượu từ dịch lên men; (2) kết tinh đường từ nước mía; (3) ngâm nghệ trong ethanol lấy curcumin; (4) tách lớp hexane và nước bằng phễu chiết; (5) tách sắc tố trên cột silica gel. Có bao nhiêu quá trình là phương pháp chiết?', ['2'], '2', 'Gồm (3) chiết lỏng–rắn và (4) chiết lỏng–lỏng.', 'Phương pháp tách', 11),
      short('e3-s5', 'Hợp chất hữu cơ Y có công thức đơn giản nhất là C₂H₃O và peak ion phân tử [M]⁺ trên phổ MS tại m/z = 86. Tổng số nguyên tử trong một phân tử Y là bao nhiêu?', ['12'], '12', 'M(C₂H₃O) = 43 → n = 86 / 43 = 2 → CTPT là C₄H₆O₂. Tổng số nguyên tử = 4 + 6 + 2 = 12.', 'Xác định CTPT', 12),
      short('e3-s6', 'Có bao nhiêu đồng phân cấu tạo mạch hở ứng với công thức phân tử C₄H₈? (Chỉ xét mạch carbon hở và vị trí liên kết đôi C=C).', ['3'], '3', 'Gồm CH₂=CH–CH₂–CH₃, CH₃–CH=CH–CH₃ và CH₂=C(CH₃)–CH₃ (chưa tính đồng phân hình học).', 'Đếm đồng phân', 13)
    ]
  };

  const exam4 = {
    id: 'exam-04',
    code: '0418',
    title: 'Đề chuẩn số 04',
    subtitle: 'Thực nghiệm · Nhận biết · Phổ học & Tách chiết',
    durationMinutes: 50,
    atoms: 'H = 1; C = 12; N = 14; O = 16; Na = 23; S = 32; Cl = 35,5; Fe = 56; Ba = 137.',
    source: 'Biên soạn trọng tâm thực hành thí nghiệm và phổ học Hóa 11 KNTT',
    multipleChoice: [
      mcq('e4-m1', 'Trong phòng thí nghiệm, dùng khí hoặc dung dịch nào để phân biệt nhanh hai khí không màu CO₂ và SO₂?', ['Dung dịch Ca(OH)₂.', 'Dung dịch nước bromine.', 'Dung dịch NaOH.', 'Giấy quỳ tím ẩm.'], 1, 'SO₂ làm mất màu nước bromine còn CO₂ không phản ứng.', 'Nhận biết khí', 7),
      mcq('e4-m2', 'Hiện tượng quan sát được khi đun nóng nhẹ bột sắt với bột sulfur theo tỉ lệ thích hợp trong ống nghiệm là', ['Hỗn hợp cháy sáng đỏ, tạo chất rắn màu xám đen.', 'Tạo chất khí màu vàng lục.', 'Không có phản ứng xảy ra.', 'Chỉ có sulfur bay hơi hết không phản ứng.'], 0, 'Phản ứng Fe + S → FeS tỏa nhiệt mạnh, hỗn hợp cháy sáng tạo chất rắn FeS màu xám đen.', 'Sulfur', 7),
      mcq('e4-m3', 'Trong phản ứng nào sau đây, SO₂ đóng vai trò chất oxi hóa?', ['SO₂ + 2NaOH → Na₂SO₃ + H₂O.', '2SO₂ + O₂ ⇌ 2SO₃.', 'SO₂ + 2H₂S → 3S↓ + 2H₂O.', 'SO₂ + KMnO₄ + H₂O → K₂SO₄ + MnSO₄ + H₂SO₄.'], 2, 'S(+4) nhận electron giảm xuống S(0) khi gặp chất khử H₂S.', 'Oxi hóa – khử', 7),
      mcq('e4-m4', 'Khi nghi ngờ dung dịch X chứa ion SO₄²⁻ và có thể lẫn ion CO₃²⁻, thuốc thử dùng theo đúng trình tự là', ['Thêm ngay Ba(NO₃)₂.', 'Acid hóa bằng dung dịch HCl dư rồi thêm dung dịch BaCl₂.', 'Thêm dung dịch NaOH rồi thêm NaCl.', 'Thêm dung dịch AgNO₃.'], 1, 'HCl dư phân hủy CO₃²⁻ thành khí CO₂ bay ra, sau đó BaCl₂ mới kết tủa đặc trưng SO₄²⁻.', 'Nhận biết ion', 8),
      mcq('e4-m5', 'Một bạn học sinh làm đổ vài giọt H₂SO₄ đặc lên bàn tay. Bước xử trí đầu tiên và đúng nhất là', ['Xối ngay vùng da dưới vòi nước sạch chảy liên tục ít nhất 15 phút.', 'Dùng khăn giấy khô lau sạch acid.', 'Rắc ngay bột vôi tôi lên vết bỏng.', 'Bôi thuốc mỡ ngay lập tức.'], 0, 'Xối nhiều nước sạch liên tục để pha loãng nhanh và rửa trôi acid trước khi xử trí y tế.', 'An toàn hóa học', 8),
      mcq('e4-m6', 'Để làm khô khí CO₂ có lẫn hơi nước trong phòng thí nghiệm, có thể dẫn khí đi qua bình đựng chất nào sau đây?', ['Dung dịch H₂SO₄ đặc.', 'Dung dịch NaOH đặc.', 'Dung dịch Ca(OH)₂ dư.', 'Nước cất.'], 0, 'H₂SO₄ đặc hút ẩm mạnh và không phản ứng với khí có tính acid yếu như CO₂.', 'Tính háo nước', 8),
      mcq('e4-m7', 'Đặc điểm nào sau đây thường đúng với đa số hợp chất hữu cơ?', ['Nhiệt độ nóng chảy rất cao, dẫn điện tốt ở thể rắn.', 'Liên kết chủ yếu là cộng hóa trị, dễ cháy và thường ít tan trong nước.', 'Phản ứng xảy ra tức thời và chỉ theo một hướng duy nhất.', 'Luôn tan vô hạn trong nước.'], 1, 'Phần lớn hợp chất hữu cơ liên kết cộng hóa trị, dễ cháy và phản ứng thường chậm, nhiều hướng.', 'Tính chất hợp chất hữu cơ', 10),
      mcq('e4-m8', 'Phổ hồng ngoại (IR) của một chất lỏng X có peak hấp thụ rất mạnh, nhọn gần 1720 cm⁻¹ nhưng hoàn toàn không có dải hấp thụ rộng ở 3600–2500 cm⁻¹. Chất X có thể là', ['CH₃CH₂OH.', 'CH₃COOH.', 'CH₃COCH₃.', 'CH₃NH₂.'], 2, 'Peak gần 1720 cm⁻¹ ứng với nhóm C=O; không có O–H loại bỏ alcohol và carboxylic acid, phù hợp với acetone.', 'Phổ IR', 10),
      mcq('e4-m9', 'Nhóm chức –COO– là nhóm đặc trưng của loại hợp chất nào?', ['Ether.', 'Ester.', 'Ketone.', 'Amine.'], 1, '–COO– là nhóm chức ester; ether là –O– và ketone là >C=O.', 'Nhóm chức', 10),
      mcq('e4-m10', 'Khi chiết một chất hữu cơ hòa tan trong nước bằng dung môi dichloromethane (CH₂Cl₂, d = 1,33 g cm⁻³), sau khi lắc và để yên phân lớp trong phễu chiết thì', ['Lớp CH₂Cl₂ nằm ở phía dưới lớp nước.', 'Lớp CH₂Cl₂ nằm ở phía trên lớp nước.', 'Hai chất lỏng trộn lẫn hoàn toàn thành một pha.', 'Chất hữu cơ kết tủa hết ở thành phễu.'], 0, 'Do d(CH₂Cl₂) = 1,33 > d(nước) = 1,00 nên lớp dichloromethane nặng hơn và nằm ở phía dưới.', 'Chiết', 11),
      mcq('e4-m11', 'Hỗn hợp gồm benzene (nhiệt độ sôi 80 °C) và toluene (nhiệt độ sôi 111 °C) tan lẫn hoàn toàn vào nhau. Phương pháp hiệu quả nhất để tách riêng hai chất là', ['Lọc qua giấy lọc.', 'Chiết bằng phễu chiết.', 'Chưng cất phân đoạn.', 'Kết tinh.'], 2, 'Hai chất lỏng tan lẫn có nhiệt độ sôi chênh lệch 31 °C tách hiệu quả bằng chưng cất phân đoạn.', 'Chưng cất', 11),
      mcq('e4-m12', 'Trong quy trình sắc kí cột, sau khi cho hỗn hợp lên đỉnh cột nhồi silica gel và cho dung môi chảy qua, cấu tử nào sẽ đi ra khỏi cột trước?', ['Cấu tử bị pha tĩnh hấp phụ yếu hơn và tan tốt hơn trong pha động.', 'Cấu tử bị pha tĩnh hấp phụ rất chặt.', 'Cấu tử có khối lượng riêng lớn nhất.', 'Cấu tử có nhiệt độ nóng chảy cao nhất.'], 0, 'Chất ít bị giữ lại trên pha tĩnh di chuyển nhanh hơn theo pha động.', 'Sắc kí cột', 11),
      mcq('e4-m13', 'Phổ khối lượng (MS) của chất A có peak base ở m/z = 43 (cường độ 100%) và peak ion phân tử [M]⁺ ở m/z = 58. Phân tử khối của A là', ['43.', '58.', '101.', '15.'], 1, 'Phân tử khối đọc tại peak ion phân tử [M]⁺ (m/z = 58), không phải base peak.', 'Phổ MS', 12),
      mcq('e4-m14', 'Một chất hữu cơ X có phần trăm khối lượng: 54,55% C; 9,09% H; 36,36% O. Công thức đơn giản nhất của X là', ['CH₂O.', 'C₂H₄O.', 'C₂H₆O.', 'C₃H₆O.'], 1, 'Tỉ lệ C : H : O = 54,55/12 : 9,09/1 : 36,36/16 ≈ 4,546 : 9,09 : 2,272 = 2 : 4 : 1 → C₂H₄O.', 'CTĐGN', 12),
      mcq('e4-m15', 'Chất X có công thức đơn giản nhất CH₂O và phân tử khối M = 90. Công thức phân tử của X là', ['C₂H₄O₂.', 'C₃H₆O₃.', 'C₄H₈O₄.', 'C₆H₁₂O₆.'], 1, 'M(CH₂O) = 30; n = 90 / 30 = 3 → C₃H₆O₃.', 'CTPT', 12),
      mcq('e4-m16', 'Trong công thức khung phân tử của hexane (CH₃–CH₂–CH₂–CH₂–CH₂–CH₃), đường gấp khúc có tổng cộng bao nhiêu đoạn thẳng?', ['4.', '5.', '6.', '7.'], 1, '6 nguyên tử carbon nối tiếp tạo thành 5 liên kết C–C, tương ứng 5 đoạn thẳng gấp khúc.', 'Công thức khung', 13),
      mcq('e4-m17', 'Cặp chất nào sau đây là đồng phân nhóm chức của nhau?', ['CH₃CH₂OH và CH₃OCH₃.', 'CH₃CH₂CH₂OH và CH₃CH(OH)CH₃.', 'CH₃CH₂CH₂CH₃ và CH₃CH(CH₃)CH₃.', 'CH₃OH và C₂H₅OH.'], 0, 'Ethanol (alcohol) và dimethyl ether (ether) cùng CTPT C₂H₆O nhưng khác loại nhóm chức.', 'Đồng phân', 13),
      mcq('e4-m18', 'Phát biểu nào sau đây không đúng về dãy đồng đẳng?', ['Các chất trong cùng dãy đồng đẳng có cấu tạo tương tự nhau.', 'Các chất trong cùng dãy đồng đẳng có tính chất hóa học tương tự nhau.', 'Các chất liên tiếp trong dãy đồng đẳng hơn kém nhau một nhóm CH₂.', 'Hai chất hơn kém nhau một nhóm CH₂ luôn thuộc cùng một dãy đồng đẳng.'], 3, 'Ngoài hơn kém CH₂, hai chất phải có cấu tạo và nhóm chức tương tự mới cùng dãy đồng đẳng (ví dụ CH₃OH và CH₃OCH₃ không cùng dãy).', 'Đồng đẳng', 13)
    ],
    trueFalse: [
      tf('e4-t1', 'Trong phòng thí nghiệm, học sinh thực hiện đốt cháy một ít bột sulfur trong bình chứa khí oxygen dư rồi dẫn sản phẩm khí vào nước có pha vài giọt quỳ tím.', [
        'Sulfur cháy trong khí oxygen với ngọn lửa màu xanh mờ, tạo khí mùi hắc.',
        'Sản phẩm khí sinh ra chủ yếu là SO₃.',
        'Dung dịch thu được làm quỳ tím chuyển sang màu đỏ.',
        'Có thể dùng dung dịch nước vôi trong dư để hấp thụ khí SO₂ dư.'
      ], [true, false, true, true], [
        'Đúng: đây là hiện tượng đặc trưng khi đốt S trong O₂.',
        'Sai: đốt S trong O₂ tạo sản phẩm chính là SO₂.',
        'Đúng: SO₂ + H₂O ⇌ H₂SO₃ tạo môi trường acid.',
        'Đúng: SO₂ là oxide acid phản ứng với Ca(OH)₂ tạo kết tủa CaSO₃.'
      ], 'Thí nghiệm Bài 7', 7),
      tf('e4-t2', 'Tiến hành thí nghiệm cho 3 ống nghiệm lần lượt chứa: (1) lá Al vào H₂SO₄ đặc, nguội; (2) lá Zn vào H₂SO₄ loãng; (3) sợi Cu vào H₂SO₄ đặc, đun nóng.', [
        'Ở ống (1), không thấy khí thoát ra do Al bị thụ động hóa.',
        'Ở ống (2), có bọt khí không màu thoát ra là khí H₂.',
        'Ở ống (3), dung dịch chuyển màu xanh lam và có khí mùi hắc bay ra.',
        'Cả ba phản ứng đều giải phóng khí SO₂.'
      ], [true, true, true, false], [
        'Đúng: Al thụ động trong H₂SO₄ đặc, nguội.',
        'Đúng: Zn + H₂SO₄(loãng) → ZnSO₄ + H₂↑.',
        'Đúng: tạo CuSO₄ màu xanh và khí SO₂ mùi hắc.',
        'Sai: ống (1) thụ động không sinh khí, ống (2) sinh H₂.'
      ], 'Thí nghiệm Bài 8', 8),
      tf('e4-t3', 'Xét mẫu phổ hồng ngoại (IR) của carboxylic acid CH₃COOH.', [
        'Vùng số sóng 3300–2500 cm⁻¹ xuất hiện dải hấp thụ rất rộng của nhóm O–H acid.',
        'Peak hấp thụ mạnh khoảng 1710 cm⁻¹ đặc trưng cho liên kết C=O.',
        'Từ phổ IR có thể xác định chính xác trực tiếp phân tử khối bằng 60.',
        'CH₃COOH vừa thuộc loại dẫn xuất hydrocarbon vừa có tính chất của nhóm carboxyl.'
      ], [true, true, false, true], [
        'Đúng: liên kết hydrogen mạnh của nhóm –COOH làm dải O–H trải rộng 3300–2500 cm⁻¹.',
        'Đúng: liên kết C=O hấp thụ mạnh quanh 1700–1725 cm⁻¹.',
        'Sai: phổ MS mới dùng xác định phân tử khối; IR nhận diện liên kết/nhóm chức.',
        'Đúng: phân tử chứa oxygen và nhóm chức –COOH.'
      ], 'Phổ IR', 10),
      tf('e4-t4', 'Một học sinh tiến hành tinh chế hợp chất rắn X (tan nhiều trong nước nóng, ít tan trong nước lạnh) lẫn một lượng nhỏ tạp chất tan tốt ở cả nhiệt độ thường.', [
        'Phương pháp thích hợp nhất là kết tinh lại.',
        'Cần dùng lượng tối thiểu dung môi nóng để hòa tan hoàn toàn mẫu rắn.',
        'Sau khi lọc nóng loại bỏ tạp chất không tan (nếu có), cần làm lạnh từ từ để X kết tinh.',
        'Nếu dùng phễu chiết ở bước đầu sẽ tách được ngay tinh thể X tinh khiết.'
      ], [true, true, true, false], [
        'Đúng: dựa vào độ tan chênh lệch theo nhiệt độ.',
        'Đúng: tránh dùng quá dư dung môi làm hao hụt tinh thể khi làm lạnh.',
        'Đúng: làm lạnh giúp tạo tinh thể tinh khiết và giữ tạp chất tan lại trong nước cái.',
        'Sai: phễu chiết chỉ tách hai pha lỏng không trộn lẫn.'
      ], 'Kết tinh', 11)
    ],
    shortAnswer: [
      short('e4-s1', 'Cho 4 phát biểu về sulfur: (1) S là chất rắn màu vàng ở điều kiện thường; (2) S tan rất tốt trong nước; (3) S có số oxi hóa 0 trong đơn chất S₈; (4) S vừa thể hiện tính oxi hóa vừa thể hiện tính khử. Có bao nhiêu phát biểu đúng?', ['3'], '3', 'Các phát biểu (1), (3), (4) đúng; phát biểu (2) sai vì S không tan trong nước.', 'Sulfur', 7),
      short('e4-s2', 'Cho 100 mL dung dịch Na₂SO₄ 0,2 M tác dụng với lượng dư dung dịch BaCl₂. Tính khối lượng kết tủa BaSO₄ thu được (theo gam, làm tròn hai chữ số thập phân).', ['4.66', '4,66'], '4,66 g', 'n(BaSO₄) = n(Na₂SO₄) = 0,1 × 0,2 = 0,02 mol. M(BaSO₄) = 137 + 32 + 64 = 233 → m = 0,02 × 233 = 4,66 g.', 'Nhận biết sulfate', 8),
      short('e4-s3', 'Cho danh sách: CH₄, CO₂, CH₃CHO, NaHCO₃, C₂H₅Cl, C₆H₆, CH₃NH₂, CaC₂. Có bao nhiêu chất là hợp chất hữu cơ?', ['5'], '5', 'Năm hợp chất hữu cơ là CH₄, CH₃CHO, C₂H₅Cl, C₆H₆ và CH₃NH₂. CO₂, NaHCO₃, CaC₂ là vô cơ.', 'Phân loại hợp chất hữu cơ', 10),
      short('e4-s4', 'Trong các cặp kỹ thuật sau: (1) chưng cất thường; (2) chiết lỏng–lỏng; (3) chiết lỏng–rắn; (4) kết tinh; (5) sắc kí cột. Có bao nhiêu kỹ thuật có thể dùng để tách một hỗn hợp gồm hai chất lỏng tan lẫn có nhiệt độ sôi khác nhau nhiều?', ['1'], '1', 'Chỉ có (1) chưng cất thường phù hợp cho hai chất lỏng tan lẫn có nhiệt độ sôi khác biệt rõ.', 'Phương pháp tách', 11),
      short('e4-s5', 'Một chất hữu cơ chứa 60,00% C; 13,33% H; 26,67% O và có peak [M]⁺ tại m/z = 60. Số nguyên tử carbon trong một phân tử chất này là bao nhiêu?', ['3'], '3', 'Tỉ lệ C:H:O = 60/12 : 13,33/1 : 26,67/16 = 5 : 13,33 : 1,667 = 3 : 8 : 1 → CTĐGN C₃H₈O (M = 60) trùng CTPT, có 3 nguyên tử C.', 'Lập CTPT', 12),
      short('e4-s6', 'Có bao nhiêu đồng phân cấu tạo là alcohol ứng với công thức phân tử C₄H₁₀O?', ['4'], '4', 'Gồm butan-1-ol, butan-2-ol, 2-methylpropan-1-ol và 2-methylpropan-2-ol.', 'Đếm đồng phân', 13)
    ]
  };

  const exam5 = {
    id: 'exam-05',
    code: '0524',
    title: 'Đề chuẩn số 05',
    subtitle: 'Bẫy lý thuyết & Bài toán định lượng',
    durationMinutes: 50,
    atoms: 'H = 1; C = 12; N = 14; O = 16; Mg = 24; S = 32; Fe = 56; Cu = 64; Ag = 108.',
    source: 'Biên soạn trọng tâm bài tập tính toán và bẫy lý thuyết Hóa 11 KNTT',
    multipleChoice: [
      mcq('e5-m1', 'Trong phản ứng S + 3F₂ → SF₆, số oxi hóa của nguyên tử sulfur thay đổi như thế nào?', ['Tăng từ 0 lên +6.', 'Giảm từ 0 xuống −2.', 'Tăng từ 0 lên +4.', 'Không thay đổi.'], 0, 'Trong SF₆, F có số oxi hóa −1 nên S có số oxi hóa +6; S thể hiện tính khử.', 'Oxi hóa – khử', 7),
      mcq('e5-m2', 'Dẫn 2,479 L khí SO₂ (đkc) vào bình đựng nước bromine dư. Số mol Br₂ tối đa đã phản ứng là', ['0,05 mol.', '0,10 mol.', '0,20 mol.', '0,40 mol.'], 1, 'SO₂ + Br₂ + 2H₂O → H₂SO₄ + 2HBr nên n(Br₂) = n(SO₂) = 2,479 / 24,79 = 0,10 mol.', 'Bài toán SO₂', 7),
      mcq('e5-m3', 'Phát biểu nào sau đây sai về sulfur dioxide?', ['Làm mất màu cánh hoa hồng hoặc thuốc tím.', 'Khi tác dụng với NaOH dư tạo muối Na₂SO₃.', 'Trong tự nhiên sinh ra một phần từ núi lửa phun trào.', 'Trong công nghiệp không thể điều chế bằng cách đốt quặng pyrite sắt.'], 3, 'Nung/đốt quặng FeS₂ trong không khí là nguồn tạo SO₂ quan trọng trong sản xuất H₂SO₄.', 'Sulfur dioxide', 7),
      mcq('e5-m4', 'Dãy kim loại nào sau đây không tác dụng với H₂SO₄ loãng, nhưng tác dụng được với H₂SO₄ đặc, nóng?', ['Fe, Al, Cr.', 'Cu, Ag.', 'Mg, Zn, Al.', 'Fe, Mg, Cu.'], 1, 'Cu và Ag đứng sau H nên không phản ứng với acid loãng, nhưng bị H₂SO₄ đặc, nóng oxi hóa.', 'Sulfuric acid', 8),
      mcq('e5-m5', 'Hòa tan hết 2,4 g Mg trong dung dịch H₂SO₄ loãng dư. Thể tích khí H₂ thu được ở đkc (24,79 L mol⁻¹) là', ['1,24 L.', '2,48 L.', '4,96 L.', '3,72 L.'], 1, 'n(Mg) = 2,4 / 24 = 0,10 mol → n(H₂) = 0,10 mol → V = 0,10 × 24,79 = 2,479 ≈ 2,48 L.', 'Bài toán H₂SO₄', 8),
      mcq('e5-m6', 'Hòa tan 1 mol SO₃ vào 1 mol H₂SO₄ nguyên chất tạo thành oleum có công thức là', ['H₂SO₄·2SO₃.', 'H₂S₂O₇.', 'H₂SO₄·0,5SO₃.', 'H₂SO₃.'], 1, 'H₂SO₄ + SO₃ → H₂S₂O₇ (tương ứng n = 1 trong H₂SO₄·nSO₃).', 'Oleum', 8),
      mcq('e5-m7', 'Cho các chất: CCl₄, Na₂CO₃, CH₃NH₂, HCN, C₆H₅OH, Al₄C₃. Số hợp chất hữu cơ trong dãy là', ['2.', '3.', '4.', '5.'], 1, 'Ba hợp chất hữu cơ là CCl₄, CH₃NH₂ và C₆H₅OH. Na₂CO₃, HCN (cyanide), Al₄C₃ (carbide) thuộc nhóm vô cơ.', 'Phân loại hợp chất hữu cơ', 10),
      mcq('e5-m8', 'Hợp chất nào sau đây chứa đồng thời hai loại nhóm chức khác nhau?', ['CH₃–CH₂–COOH.', 'HO–CH₂–CHO.', 'CH₃–CO–CH₃.', 'CH₃–O–CH₃.'], 1, 'HO–CH₂–CHO vừa có nhóm –OH (alcohol) vừa có nhóm –CHO (aldehyde).', 'Nhóm chức', 10),
      mcq('e5-m9', 'Khi kiểm tra phổ IR của một mẫu ester thuần khiết CH₃COOC₂H₅, tín hiệu nào chắc chắn xuất hiện rõ rệt?', ['Dải rất rộng 3600–3200 cm⁻¹ của –OH.', 'Peak mạnh khoảng 1750–1735 cm⁻¹ của C=O.', 'Peak nhọn khoảng 2250 cm⁻¹ của C≡N.', 'Dải rộng đặc trưng của nhóm –COOH.'], 1, 'Ester không có nhóm –OH tự do hay –COOH nhưng luôn có liên kết C=O đặc trưng gần 1740 cm⁻¹.', 'Phổ IR', 10),
      mcq('e5-m10', 'Khi thực hiện chiết lỏng–lỏng trong phễu chiết để tách iodine khỏi nước bằng hexane, vì sao không nên chiết 1 lần bằng 60 mL hexane mà nên chia làm 3 lần, mỗi lần 20 mL?', ['Vì tổng khối lượng hexane sẽ tăng lên.', 'Vì chiết lặp nhiều lần thu hồi được tỉ lệ chất tan cao hơn.', 'Vì hexane không bay hơi khi chia nhỏ.', 'Vì tránh phải mở khóa xả khí.'], 1, 'Theo định luật phân bố, chia nhỏ dung môi chiết nhiều lần đạt hiệu suất tách cao hơn một lần.', 'Chiết', 11),
      mcq('e5-m11', 'Muốn tách riêng đường saccharose tinh khiết từ dung dịch nước mía đã lọc sạch bã và tạp chất không tan, người ta thường áp dụng quá trình nào?', ['Chưng cất lôi cuốn hơi nước.', 'Cô đặc rồi kết tinh.', 'Chiết bằng phễu chiết.', 'Sắc kí khí.'], 1, 'Cô bớt dung môi rồi hạ nhiệt độ để đường kết tinh thành tinh thể.', 'Kết tinh', 11),
      mcq('e5-m12', 'Điểm nào cần tránh khi chọn dung môi để kết tinh lại một chất rắn hữu cơ?', ['Hòa tan tốt chất cần tinh chế khi nóng.', 'Ít hòa tan chất cần tinh chế khi lạnh.', 'Phản ứng hóa học với chất cần tinh chế khi đun nóng.', 'Dễ loại bỏ bằng làm khô tinh thể sau lọc.'], 2, 'Dung môi kết tinh tuyệt đối không được phản ứng hóa học với chất cần tinh chế.', 'Kết tinh', 11),
      mcq('e5-m13', 'Đốt cháy hoàn toàn 0,1 mol một hydrocarbon X thu được 0,3 mol CO₂ và 0,4 mol H₂O. Công thức phân tử của X là', ['C₃H₆.', 'C₃H₈.', 'C₃H₄.', 'C₄H₈.'], 1, 'Số C = 0,3 / 0,1 = 3; số H = (2 × 0,4) / 0,1 = 8 → C₃H₈.', 'Bài toán đốt cháy', 12),
      mcq('e5-m14', 'Chất X có thành phần phần trăm khối lượng: 40,00% C; 6,67% H; 53,33% O. Biết tỉ khối hơi của X so với khí hydrogen bằng 30. Công thức phân tử của X là', ['CH₂O.', 'C₂H₄O₂.', 'C₃H₆O₃.', 'C₂H₆O.'], 1, 'M(X) = 30 × 2 = 60. CTĐGN là CH₂O (M = 30) → n = 60 / 30 = 2 → C₂H₄O₂.', 'Lập CTPT', 12),
      mcq('e5-m15', 'Một amine đơn chức X có phần trăm khối lượng nitrogen là 31,11% và trên phổ MS có peak ion phân tử [M]⁺ tại m/z = 45. Công thức phân tử của X là', ['CH₅N.', 'C₂H₇N.', 'C₃H₉N.', 'C₂H₅N.'], 1, 'M = 45; số N = (45 × 31,11%) / 14 ≈ 1; phần C, H còn lại = 31 → C₂H₇N (24 + 7 + 14 = 45).', 'MS và CTPT', 12),
      mcq('e5-m16', 'Công thức nào sau đây biểu diễn đúng hóa trị IV của nguyên tử carbon trong hợp chất hữu cơ?', ['CH₂=CH₂–CH₃.', 'CH₃–CH=CH₂.', 'CH≡CH₂–CH₃.', 'CH₄–CH₃.'], 1, 'Trong CH₃–CH=CH₂, mỗi C đều tạo đủ 4 liên kết (hóa trị IV). Các đáp án khác có C hóa trị V.', 'Thuyết cấu tạo', 13),
      mcq('e5-m17', 'Hai chất nào sau đây là đồng đẳng của nhau?', ['CH₃–CH₂–OH và CH₃–O–CH₃.', 'CH₃–CHO và CH₃–CH₂–CHO.', 'CH₂=CH₂ và CH₃–CH₃.', 'CH₃–COOH và HCOOCH₃.'], 1, 'Acetaldehyde và propanal đều là aldehyde no, đơn chức, mạch hở và hơn kém nhau 1 nhóm CH₂.', 'Đồng đẳng', 13),
      mcq('e5-m18', 'Số đồng phân cấu tạo có cùng công thức phân tử C₂H₆O là', ['1.', '2.', '3.', '4.'], 1, 'Gồm CH₃–CH₂–OH (alcohol) và CH₃–O–CH₃ (ether).', 'Đồng phân', 13)
    ],
    trueFalse: [
      tf('e5-t1', 'Xét phản ứng của SO₂ với các chất khác nhau.', [
        'Sục SO₂ vào dung dịch KMnO₄, màu tím của dung dịch nhạt dần đến mất màu.',
        'Sục SO₂ vào dung dịch NaOH dư thu được muối NaHSO₃ là sản phẩm chính.',
        'Trong phản ứng SO₂ + 2H₂S → 3S + 2H₂O, tỉ lệ số mol SO₂ bị khử và H₂S bị oxi hóa là 1 : 2.',
        'Khí SO₂ nặng gấp khoảng 2,2 lần không khí (M không khí ≈ 29).'
      ], [true, false, true, true], [
        'Đúng: SO₂ khử MnO₄⁻ trong dung dịch.',
        'Sai: NaOH dư tạo muối trung hòa Na₂SO₃; SO₂ dư mới ưu tiên tạo NaHSO₃.',
        'Đúng: 1 mol SO₂ nhận 4e và 2 mol H₂S nhường 4e.',
        'Đúng: M(SO₂) = 64; 64 / 29 ≈ 2,21.'
      ], 'Phản ứng SO₂', 7),
      tf('e5-t2', 'Từ quặng pyrite (chứa FeS₂) sản xuất H₂SO₄ theo sơ đồ: FeS₂ → 2SO₂ → 2SO₃ → 2H₂SO₄.', [
        'Theo bảo toàn nguyên tố sulfur, 1 mol FeS₂ tối đa tạo ra 1 mol H₂SO₄.',
        'Giai đoạn oxi hóa SO₂ thành SO₃ là phản ứng thuận nghịch, cần xúc tác V₂O₅.',
        'Trong công nghiệp, người ta hấp thụ trực tiếp SO₃ bằng nước tinh khiết để tránh tạo sương mù acid.',
        'Hấp thụ SO₃ vào H₂SO₄ đặc tạo thành oleum trước khi pha loãng.'
      ], [false, true, false, true], [
        'Sai: 1 mol FeS₂ có 2 mol S nên tối đa tạo 2 mol H₂SO₄.',
        'Đúng: 2SO₂ + O₂ ⇌ 2SO₃ dùng xúc tác V₂O₅ ở khoảng 450 °C.',
        'Sai: dùng nước trực tiếp tạo sương mù acid khó hấp thụ; thực tế dùng H₂SO₄ đặc.',
        'Đúng: tạo oleum H₂SO₄·nSO₃ rồi mới pha loãng.'
      ], 'Sản xuất H₂SO₄', 8),
      tf('e5-t3', 'Xét hợp chất ester có công thức cấu tạo thu gọn CH₃–COO–CH₂–CH₃ (ethyl acetate).', [
        'Công thức phân tử của ethyl acetate là C₄H₈O₂.',
        'Công thức đơn giản nhất của ethyl acetate là C₂H₄O.',
        'Phân tử khối của ethyl acetate bằng 86.',
        'Trong một phân tử ethyl acetate có chứa 1 liên kết π.'
      ], [true, true, false, true], [
        'Đúng: có 4 C, 8 H và 2 O.',
        'Đúng: rút gọn 4 : 8 : 2 chia cho 2 được C₂H₄O.',
        'Sai: M = 4×12 + 8×1 + 2×16 = 88.',
        'Đúng: có 1 liên kết π trong nhóm C=O của nhóm chức ester.'
      ], 'CTĐGN & CTPT', 12),
      tf('e5-t4', 'Xét mối quan hệ giữa ba chất hữu cơ: (X) CH₃–COOH; (Y) H–COO–CH₃; (Z) CH₃–CH₂–COOH.', [
        'X và Y là đồng phân cấu tạo của nhau.',
        'X và Z thuộc cùng dãy đồng đẳng carboxylic acid.',
        'Y và Z là đồng đẳng của nhau vì hơn kém nhau một nhóm CH₂.',
        'X và Y có phần trăm khối lượng các nguyên tố giống hệt nhau.'
      ], [true, true, false, true], [
        'Đúng: cả hai đều có CTPT C₂H₄O₂ nhưng khác nhóm chức.',
        'Đúng: đều là carboxylic acid no, đơn chức, mạch hở và hơn kém 1 nhóm CH₂.',
        'Sai: Y là ester còn Z là carboxylic acid, khác loại nhóm chức.',
        'Đúng: hai đồng phân có cùng CTPT nên tỉ lệ % khối lượng các nguyên tố như nhau.'
      ], 'Đồng phân & Đồng đẳng', 13)
    ],
    shortAnswer: [
      short('e5-s1', 'Cho phản ứng: 2SO₂ + O₂ ⇌ 2SO₃. Nếu có 0,4 mol SO₂ tham gia phản ứng với hiệu suất 75% thì thu được bao nhiêu mol SO₃?', ['0.3', '0,3', '0.30', '0,30'], '0,3 mol', 'n(SO₃) = 0,4 × 0,75 = 0,30 mol.', 'Bài toán SO₂', 7),
      short('e5-s2', 'Từ 6,4 tấn sulfur (chứa 100% S), sản xuất dung dịch H₂SO₄ 98% với hiệu suất cả quá trình là 75%. Tính khối lượng dung dịch H₂SO₄ 98% thu được (theo tấn).', ['15', '15.0', '15,0'], '15 tấn', 'n(S) = 6,4 / 32 = 0,20 triệu mol → m(H₂SO₄ nguyên chất) = 0,20 × 98 × 0,75 = 14,7 tấn → m(dd 98%) = 14,7 / 0,98 = 15 tấn.', 'Hiệu suất sản xuất H₂SO₄', 8),
      short('e5-s3', 'Trong các chất sau: (1) CH₃OH; (2) CH₃CHO; (3) HCOOH; (4) CH₃COCH₃; (5) C₂H₅NH₂; (6) CH₃COOCH₃. Có bao nhiêu chất có nhóm carbonyl (C=O) trong nhóm chức?', ['4'], '4', 'Gồm aldehyde (2), carboxylic acid (3), ketone (4) và ester (6) đều chứa liên kết C=O.', 'Nhóm chức', 10),
      short('e5-s4', 'Để làm tinh khiết một hỗn hợp rắn gồm 95% benzoic acid và 5% tạp chất cát không tan trong nước nóng bằng kết tinh lại, có bao nhiêu bước chính trong trình tự: (1) hòa tan trong nước nóng; (2) lọc nóng bỏ cát; (3) làm nguội để kết tinh; (4) lọc, rửa và làm khô tinh thể?', ['4'], '4', 'Quy trình kết tinh lại gồm đầy đủ cả 4 bước từ hòa tan nóng, lọc nóng, làm nguội kết tinh đến lọc thu tinh thể.', 'Kết tinh', 11),
      short('e5-s5', 'Đốt cháy hoàn toàn một hydrocarbon X thu được 0,4 mol CO₂ và 0,5 mol H₂O. Tổng số nguyên tử trong một phân tử X là bao nhiêu?', ['14'], '14', 'n(X) = n(H₂O) − n(CO₂) = 0,5 − 0,4 = 0,1 mol (alkane). Số C = 0,4/0,1 = 4 → C₄H₁₀, tổng nguyên tử = 4 + 10 = 14.', 'Bài toán đốt cháy', 12),
      short('e5-s6', 'Có bao nhiêu đồng phân cấu tạo mạch hở chứa nhóm chức ester ứng với công thức phân tử C₃H₆O₂?', ['2'], '2', 'Gồm HCOOCH₂CH₃ (ethyl formate) và CH₃COOCH₃ (methyl acetate).', 'Đếm đồng phân', 13)
    ]
  };

  const exam6 = {
    id: 'exam-06',
    code: '0630',
    title: 'Đề chuẩn số 06',
    subtitle: 'Vận dụng thực tiễn & Tổng ôn học kì I',
    durationMinutes: 50,
    atoms: 'H = 1; C = 12; N = 14; O = 16; S = 32; Ca = 40; Fe = 56.',
    source: 'Biên soạn gắn với các hợp chất tự nhiên, dược phẩm và môi trường (HK1 Hóa 11 KNTT)',
    multipleChoice: [
      mcq('e6-m1', 'Trong khí quyển, khí SO₂ bị oxi hóa rồi hòa tan vào nước mưa tạo thành acid góp phần gây ra hiện tượng nào?', ['Hiệu ứng nhà kính tự nhiên.', 'Mưa acid.', 'Suy giảm tầng ozone do CFC.', 'Hiện tượng El Nino.'], 1, 'SO₂ và NOₓ là hai tác nhân chính gây mưa acid làm ăn mòn công trình và hại cây trồng.', 'Môi trường', 7),
      mcq('e6-m2', 'Để giảm lượng SO₂ thải ra từ khí thải công nghiệp trước khi ra môi trường, có thể dẫn khí thải qua chất hấp thụ phổ biến nào sau đây?', ['Nước cất lạnh.', 'Sữa vôi (Ca(OH)₂) hoặc đá vôi.', 'Dung dịch NaCl.', 'Dung dịch H₂SO₄ loãng.'], 1, 'SO₂ là oxide acid phản ứng tốt với base hoặc đá vôi tạo muối sulfite/sulfate ít phát tán.', 'Xử lí khí thải', 7),
      mcq('e6-m3', 'Quặng khoáng vật nào sau đây thường được sử dụng trực tiếp làm nguồn nguyên liệu sulfur để sản xuất sulfuric acid?', ['Thạch anh (SiO₂).', 'Pyrite (FeS₂).', 'Bauxite (Al₂O₃·2H₂O).', 'Đá vôi (CaCO₃).'], 1, 'FeS₂ là nguồn nguyên liệu chứa sulfur phổ biến bên cạnh sulfur mỏ.', 'Sulfur', 7),
      mcq('e6-m4', 'Trong sản xuất công nghiệp, hợp chất của sulfate nào dùng để bó bột chỉnh hình và đúc tượng?', ['Thạch cao nung (CaSO₄·0,5H₂O).', 'Muối Epsom (MgSO₄·7H₂O).', 'Phèn xanh (CuSO₄·5H₂O).', 'Barium sulfate (BaSO₄).'], 0, 'Thạch cao nung trộn với nước sẽ đông cứng nhanh thành khối rắn bền dùng bó bột, đúc tượng.', 'Muối sulfate', 8),
      mcq('e6-m5', 'Vì sao không dùng bình thép thông thường để chứa dung dịch H₂SO₄ loãng trong thời gian dài, nhưng bồn thép kín lại vận chuyển được H₂SO₄ đặc, nguội?', ['Vì H₂SO₄ loãng hòa tan Fe còn H₂SO₄ đặc, nguội làm thụ động hóa Fe.', 'Vì H₂SO₄ đặc không phản ứng với bất kì kim loại nào.', 'Vì H₂SO₄ loãng có nhiệt độ sôi cao hơn.', 'Vì thép không chứa sắt.'], 0, 'Fe tan trong H₂SO₄ loãng tạo FeSO₄ và H₂, nhưng bị thụ động hóa trong H₂SO₄ đặc, nguội.', 'Sulfuric acid', 8),
      mcq('e6-m6', 'Cho dung dịch Na₂CO₃ tác dụng vừa đủ với dung dịch H₂SO₄ loãng thu được khí X làm đục nước vôi trong. Công thức của khí X là', ['SO₂.', 'H₂.', 'CO₂.', 'SO₃.'], 2, 'Na₂CO₃ + H₂SO₄(loãng) → Na₂SO₄ + CO₂↑ + H₂O.', 'Tính acid', 8),
      mcq('e6-m7', 'Vanillin (C₈H₈O₃) là hợp chất tạo hương thơm trong quả vani. Công thức phân tử cho biết vanillin thuộc loại', ['Hydrocarbon.', 'Dẫn xuất của hydrocarbon.', 'Hợp chất vô cơ.', 'Oxide acid.'], 1, 'Ngoài C và H, vanillin còn chứa nguyên tố O nên là dẫn xuất của hydrocarbon.', 'Phân loại', 10),
      mcq('e6-m8', 'Menthol (thành phần chính trong tinh dầu bạc hà) chứa nhóm chức –OH gắn vào nguyên tử carbon no của vòng cyclohexane. Menthol thuộc loại hợp chất nào?', ['Aldehyde.', 'Alcohol.', 'Carboxylic acid.', 'Ester.'], 1, 'Nhóm –OH liên kết với carbon no đặc trưng cho hợp chất alcohol.', 'Nhóm chức', 10),
      mcq('e6-m9', 'Khi đo phổ IR của acetic acid trong giấm ăn, vì sao dải O–H lại kéo dài rất rộng từ 3300 đến 2500 cm⁻¹ thay vì gọn như nước tinh khiết?', ['Do nhóm –COOH tạo liên kết hydrogen mạnh giữa các phân tử.', 'Do acetic acid không chứa nguyên tử oxygen.', 'Do phổ IR đo nhầm khối lượng phân tử.', 'Do có tạp chất kim loại nặng.'], 0, 'Liên kết hydrogen mạnh dạng dimer của carboxylic acid làm mở rộng vùng hấp thụ O–H.', 'Phổ IR', 10),
      mcq('e6-m10', 'Người ta ngâm hoa cúc khô với ethanol 70° để thu lấy dịch chiết hoạt chất pha trà dược liệu. Đây là ứng dụng của phương pháp nào?', ['Chưng cất lôi cuốn hơi nước.', 'Chiết lỏng–rắn.', 'Kết tinh phân đoạn.', 'Sắc kí khí.'], 1, 'Dung môi lỏng (ethanol) hòa tan hoạt chất từ nguyên liệu rắn là chiết lỏng–rắn.', 'Chiết', 11),
      mcq('e6-m11', 'Trong phòng thí nghiệm hóa dược, để tách một lượng rất nhỏ hai chất đồng phân gần giống nhau về nhiệt độ sôi từ cao chiết thực vật, phương pháp ưu tiên hàng đầu là', ['Chưng cất thường.', 'Sắc kí cột.', 'Cô cạn bằng đèn cồn.', 'Lọc trọng lực.'], 1, 'Sắc kí cột tách hiệu quả lượng nhỏ các cấu tử có tính chất gần nhau nhờ tương tác pha tĩnh – pha động.', 'Sắc kí cột', 11),
      mcq('e6-m12', 'Quy trình nấu tinh dầu bưởi tại hộ gia đình bằng nồi hơi cho hơi nước kéo theo tinh dầu rồi làm lạnh ngưng tụ thành hai lớp lỏng là kết hợp của', ['Chưng cất lôi cuốn hơi nước và tách lớp/chiết.', 'Kết tinh và lọc chân không.', 'Sắc kí cột và kết tinh.', 'Chưng cất khô và đốt cháy.'], 0, 'Hơi nước lôi cuốn tinh dầu rồi ngưng tụ, sau đó tách lớp tinh dầu nổi lên trên nước.', 'Phương pháp tách', 11),
      mcq('e6-m13', 'Aspirin có công thức phân tử là C₉H₈O₄. Phân tử khối của aspirin bằng', ['164.', '180.', '192.', '176.'], 1, 'M(C₉H₈O₄) = 9×12 + 8×1 + 4×16 = 108 + 8 + 64 = 180.', 'CTPT', 12),
      mcq('e6-m14', 'Vitamin C (ascorbic acid) có công thức phân tử C₆H₈O₆. Công thức đơn giản nhất của vitamin C là', ['CH₂O.', 'C₃H₄O₃.', 'C₂H₃O₂.', 'C₆H₈O₆.'], 1, 'Chia các chỉ số 6, 8, 6 cho 2 được C₃H₄O₃.', 'CTĐGN', 12),
      mcq('e6-m15', 'Geraniol (thành phần tinh dầu hoa hồng) có công thức đơn giản nhất trùng công thức phân tử và trên phổ MS thấy peak [M]⁺ tại m/z = 154. Biết phân tử chứa 1 nguyên tử O và 18 nguyên tử H, số nguyên tử C trong geraniol là', ['8.', '9.', '10.', '11.'], 2, '12x + 18 + 16 = 154 → 12x = 120 → x = 10 (C₁₀H₁₈O).', 'MS và CTPT', 12),
      mcq('e6-m16', 'Trong phân tử C₂H₅OH và CH₃OCH₃, cả hai đều có 2 C, 6 H và 1 O nhưng C₂H₅OH là chất lỏng sôi ở 78,4 °C còn CH₃OCH₃ là chất khí ở điều kiện thường. Điều này minh họa trực tiếp cho luận điểm nào?', ['Tính chất các chất chỉ phụ thuộc số nguyên tử.', 'Tính chất hóa lí phụ thuộc cấu tạo hóa học của phân tử.', 'Mọi chất hữu cơ đều có nhiệt độ sôi thấp hơn nước.', 'Carbon chỉ có hóa trị II trong ether.'], 1, 'Cùng thành phần phân tử nhưng khác thứ tự liên kết dẫn đến khác cấu tạo và tính chất.', 'Thuyết cấu tạo', 13),
      mcq('e6-m17', 'Số nguyên tử hydrogen còn thiếu cần gắn vào mỗi nguyên tử carbon để hoàn chỉnh mạch khung C–C=C–C (mạch hở) lần lượt từ trái sang phải là', ['3, 1, 1, 3.', '3, 2, 2, 3.', '2, 1, 1, 2.', '3, 1, 2, 3.'], 0, 'C1 nối đơn → 3H; C2 có 1 đơn + 1 đôi (=3) → 1H; C3 tương tự → 1H; C4 nối đơn → 3H.', 'Công thức khung', 13),
      mcq('e6-m18', 'Hai chất thuộc cùng một dãy đồng đẳng có khối lượng phân tử chênh lệch nhau bao nhiêu đơn vị amu nếu hơn kém nhau 2 nhóm CH₂?', ['14.', '28.', '42.', '30.'], 1, 'Mỗi nhóm CH₂ có khối lượng 12 + 2 = 14 amu; 2 nhóm CH₂ chênh nhau 28 amu.', 'Đồng đẳng', 13)
    ],
    trueFalse: [
      tf('e6-t1', 'Trong một thí nghiệm môi trường, khí thải công nghiệp chứa SO₂ được xử lí bằng sữa vôi Ca(OH)₂ trước khi xả ra ống khói.', [
        'SO₂ phản ứng với Ca(OH)₂ tạo kết tủa CaSO₃.',
        'Xử lí SO₂ giúp hạn chế nguy cơ hình thành mưa acid.',
        'Trong phản ứng SO₂ + Ca(OH)₂ → CaSO₃ + H₂O, số oxi hóa của sulfur tăng từ +4 lên +6.',
        'SO₂ có mùi hắc và độc hại đối với đường hô hấp của con người.'
      ], [true, true, false, true], [
        'Đúng: đây là phản ứng giữa oxide acid và base.',
        'Đúng: giảm lượng SO₂ phát tán vào khí quyển.',
        'Sai: số oxi hóa của S giữ nguyên ở mức +4.',
        'Đúng: SO₂ là khí độc, gây kích ứng đường hô hấp.'
      ], 'SO₂ và môi trường', 7),
      tf('e6-t2', 'Xét hai bình chứa: Bình (1) đựng dung dịch H₂SO₄ loãng 10%; Bình (2) đựng dung dịch H₂SO₄ đặc 98%.', [
        'Có thể dùng một mẩu Cu nhỏ đun nhẹ để phân biệt hai bình.',
        'Ở nhiệt độ thường, bình (1) phản ứng với Mg nhanh hơn với Fe.',
        'Có thể dùng quỳ tím để nhận biết nhanh bình nào là acid, bình nào là muối sulfate trung tính Na₂SO₄.',
        'Đổ trực tiếp nước vào bình (2) là thao tác chuẩn để chuyển bình (2) thành bình (1).'
      ], [true, true, true, false], [
        'Đúng: Cu không phản ứng ở bình (1) nhưng tan và sủi khí mùi hắc SO₂ ở bình (2) khi đun nóng.',
        'Đúng: Mg hoạt động hóa học mạnh hơn Fe.',
        'Đúng: H₂SO₄ làm quỳ tím hóa đỏ, còn Na₂SO₄ có môi trường trung tính.',
        'Sai: tuyệt đối không đổ nước vào H₂SO₄ đặc vì tỏa nhiệt mạnh gây bắn acid nguy hiểm.'
      ], 'Phân biệt H₂SO₄', 8),
      tf('e6-t3', 'Eugenol (thành phần chính tạo mùi thơm tinh dầu đinh hương) có công thức phân tử C₁₀H₁₂O₂.', [
        'Eugenol thuộc loại hydrocarbon thơm.',
        'Phân tử khối của eugenol bằng 164.',
        'Công thức đơn giản nhất của eugenol là C₅H₆O.',
        'Phần trăm khối lượng carbon trong eugenol nhỏ hơn 70%.'
      ], [false, true, true, false], [
        'Sai: phân tử có chứa nguyên tố oxygen nên là dẫn xuất hydrocarbon.',
        'Đúng: M = 10×12 + 12×1 + 2×16 = 164.',
        'Đúng: chia 10 : 12 : 2 cho 2 được C₅H₆O.',
        'Sai: %m(C) = 120 / 164 × 100% ≈ 73,17% > 70%.'
      ], 'Công thức phân tử', 12),
      tf('e6-t4', 'Trong dược học, người ta thu tinh dầu sả từ thân lá sả bằng chưng cất lôi cuốn hơi nước, thu được hỗn hợp gồm nước và tinh dầu nổi phía trên.', [
        'Tinh dầu sả nhẹ hơn nước và không tan trong nước.',
        'Có thể dùng phễu chiết để tách lớp tinh dầu khỏi lớp nước bên dưới.',
        'Nếu dùng chưng cất lôi cuốn hơi nước thì không cần sự khác biệt về nhiệt độ sôi hay áp suất hơi.',
        'Sau khi tách sơ bộ, có thể thêm chất hút ẩm trơ thích hợp để làm khan phần tinh dầu ẩm.'
      ], [true, true, false, true], [
        'Đúng: tinh dầu nổi phía trên chứng tỏ khối lượng riêng nhỏ hơn nước và hầu như không tan.',
        'Đúng: hai chất lỏng không trộn lẫn tách dễ dàng bằng phễu chiết.',
        'Sai: nguyên tắc vẫn dựa trên việc hỗn hợp đồng sôi theo hơi nước ở áp suất hơi tổng cộng.',
        'Đúng: bước làm khan giúp loại bỏ vết nước còn lẫn trong pha hữu cơ.'
      ], 'Tách tinh dầu', 11)
    ],
    shortAnswer: [
      short('e6-s1', 'Trong khí thải có chứa 0,64 kg SO₂. Cần tối thiểu bao nhiêu kg CaO để hấp thụ hoàn toàn lượng SO₂ này theo phản ứng CaO + SO₂ → CaSO₃? (Làm tròn đến hàng phần trăm).', ['0.56', '0,56'], '0,56 kg', 'n(SO₂) = 640 / 64 = 10 mol → n(CaO) = 10 mol → m(CaO) = 10 × 56 = 560 g = 0,56 kg.', 'Xử lí SO₂', 7),
      short('e6-s2', 'Cho 4 dung dịch riêng biệt: HCl, H₂SO₄ loãng, Na₂SO₄, NaCl. Khi nhỏ dung dịch BaCl₂ dư vào từng dung dịch, có bao nhiêu ống nghiệm xuất hiện kết tủa trắng?', ['2'], '2', 'Chỉ có H₂SO₄ và Na₂SO₄ chứa ion SO₄²⁻ nên tạo kết tủa trắng BaSO₄.', 'Nhận biết sulfate', 8),
      short('e6-s3', 'Paracetamol có công thức phân tử C₈H₉NO₂. Tổng số nguyên tử có trong một phân tử paracetamol là bao nhiêu?', ['20'], '20', 'Tổng số nguyên tử = 8 + 9 + 1 + 2 = 20.', 'Thành phần phân tử', 10),
      short('e6-s4', 'Trong các ứng dụng thực tế sau: (1) chưng cất dầu mỏ; (2) làm đường cát từ mật mía bằng cô kết tinh; (3) ngâm rượu thuốc bắc; (4) tách chiết tinh dầu cam bằng dung môi; (5) pha trà bằng nước nóng. Có bao nhiêu ứng dụng mang bản chất của phương pháp chiết?', ['3'], '3', 'Gồm (3) ngâm rượu thuốc, (4) chiết bằng dung môi và (5) hãm/chiết hoạt chất trà bằng nước nóng.', 'Ứng dụng phương pháp tách', 11),
      short('e6-s5', 'Caffeine (C₈H₁₀N₄O₂) có phần trăm khối lượng của nguyên tố nitrogen là bao nhiêu %? (Làm tròn đến hàng phần mười).', ['28.9', '28,9'], '28,9%', 'M(caffeine) = 8×12 + 10×1 + 4×14 + 2×16 = 194. %N = (56 / 194) × 100% ≈ 28,87% ≈ 28,9%.', 'Thành phần phần trăm', 12),
      short('e6-s6', 'Cho các công thức cấu tạo: (1) CH₃CH₂CH₂CH₃; (2) CH₃CH(CH₃)CH₃; (3) CH₃CH₂CH₂OH; (4) CH₃OCH₂CH₃; (5) CH₃CH(OH)CH₃. Có bao nhiêu cặp chất là đồng phân cấu tạo của nhau?', ['4'], '4', 'Gồm cặp (1)-(2) (C₄H₁₀) và 3 cặp giữa các chất (3), (4), (5) (đều C₃H₈O): (3)-(4), (3)-(5), (4)-(5). Tổng cộng 1 + 3 = 4 cặp.', 'Đồng phân', 13)
    ]
  };

  Object.assign(window.CHEM_EXAMS, { exam3, exam4, exam5, exam6 });
})();
