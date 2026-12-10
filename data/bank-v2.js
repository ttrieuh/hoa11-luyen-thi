/* Ngân hàng câu hỏi mở rộng v2 (+15 MCQ, +2 TF, +3 Short cho mỗi bài 7, 8, 10, 11, 12, 13). */
(function () {
  const q = (lesson, text, options, answer, explanation, topic) => ({ lesson, text, options, answer, explanation, topic });
  const tf = (lesson, text, statements, answers, explanations, topic) => ({ lesson, text, statements, answers, explanations, topic });
  const short = (lesson, text, accepted, answerLabel, explanation, topic) => ({ lesson, text, accepted, answerLabel, explanation, topic });

  const v2 = {
    7: {
      questions: [
        q(7, 'Hai dạng thù hình phổ biến của đơn chất sulfur ở điều kiện áp suất thường là', ['Sulfur tà phương và sulfur đơn tà', 'Than chì và kim cương', 'Oxygen và ozone', 'Phosphorus trắng và đỏ'], 0, 'Sulfur tồn tại hai dạng tinh thể phổ biến là tà phương (Sα) và đơn tà (Sβ).', 'Dạng thù hình'),
        q(7, 'Trong bảng tuần hoàn, nguyên tố sulfur (Z = 16) nằm ở', ['Chu kì 2, nhóm VIA', 'Chu kì 3, nhóm VIA', 'Chu kì 3, nhóm IVA', 'Chu kì 4, nhóm VIA'], 1, 'Cấu hình electron 1s²2s²2p⁶3s²3p⁴: 3 lớp electron (chu kì 3) và 6 electron hóa trị (nhóm VIA/16).', 'Cấu tạo nguyên tử'),
        q(7, 'Ở nhiệt độ phòng, đơn chất sulfur tan tốt nhất trong dung môi nào sau đây?', ['Nước cất', 'Carbon disulfide (CS₂)', 'Dung dịch NaCl bão hòa', 'Giấm ăn'], 1, 'Sulfur hầu như không tan trong nước nhưng tan tốt trong dung môi hữu cơ không phân cực như CS₂.', 'Tính chất vật lí'),
        q(7, 'Đun nóng bột sulfur với lượng dư khí hydrogen ở nhiệt độ thích hợp thu được sản phẩm là', ['H₂SO₃', 'H₂S', 'SO₂', 'H₂SO₄'], 1, 'H₂ + S → H₂S (t°), trong đó sulfur giảm số oxi hóa từ 0 xuống −2.', 'Tính oxi hóa của S'),
        q(7, 'Số oxi hóa của sulfur trong phân tử H₂SO₃ và muối Na₂SO₄ lần lượt là', ['+4 và +6', '+2 và +6', '+4 và +4', '−2 và +6'], 0, 'Trong H₂SO₃ là +4; trong Na₂SO₄ là +6.', 'Số oxi hóa'),
        q(7, 'Khi dẫn khí SO₂ vào dung dịch NaOH theo tỉ lệ mol 1 : 1, sản phẩm muối chủ yếu thu được là', ['Na₂SO₃', 'NaHSO₃', 'Na₂SO₄', 'NaHSO₄'], 1, 'SO₂ + NaOH → NaHSO₃ (tỉ lệ mol 1:1 tạo muối acid).', 'Oxide acid'),
        q(7, 'Trong phản ứng SO₂ + 2NaOH → Na₂SO₃ + H₂O, vai trò của SO₂ là', ['Chất oxi hóa', 'Chất khử', 'Oxide acid', 'Chất xúc tác'], 2, 'Số oxi hóa của S giữ nguyên +4; SO₂ tác dụng với base tạo muối và nước nên là oxide acid.', 'Oxide acid'),
        q(7, 'Phản ứng nào sau đây chứng minh SO₂ có tính oxi hóa?', ['SO₂ + Ca(OH)₂ → CaSO₃ + H₂O', 'SO₂ + 2H₂S → 3S + 2H₂O', '2SO₂ + O₂ ⇌ 2SO₃', 'SO₂ + Br₂ + 2H₂O → H₂SO₄ + 2HBr'], 1, 'Với H₂S, số oxi hóa của S trong SO₂ giảm từ +4 xuống 0.', 'Oxi hóa – khử'),
        q(7, 'Dẫn khí SO₂ vào dung dịch KMnO₄ loãng thấy hiện tượng', ['Dung dịch từ màu tím nhạt dần rồi mất màu', 'Xuất hiện kết tủa màu vàng đậm ngay lập tức', 'Có khí màu nâu đỏ thoát ra', 'Không có hiện tượng'], 0, 'SO₂ khử MnO₄⁻ (màu tím) thành Mn²⁺ (không màu).', 'Tính khử của SO₂'),
        q(7, 'Ứng dụng nào sau đây không phải của sulfur dioxide?', ['Sản xuất sulfuric acid', 'Tẩy trắng bột giấy', 'Chống nấm mốc cho một số thực phẩm khô với liều kiểm soát', 'Làm nhiên liệu cho động cơ tên lửa'], 3, 'SO₂ không cháy để làm nhiên liệu đẩy tên lửa.', 'Ứng dụng SO₂'),
        q(7, 'Biện pháp nào góp phần giảm phát thải SO₂ vào khí quyển hiệu quả nhất?', ['Tăng đốt than đá hàm lượng sulfur cao', 'Loại bỏ tạp chất sulfur khỏi nhiên liệu và xử lí khí thải trước khi xả', 'Xây ống khói thật cao nhưng không xử lí khí', 'Thay toàn bộ nước làm mát bằng nước biển'], 1, 'Khử sulfur trong nhiên liệu và hấp thụ SO₂ trong khí thải giúp giảm phát thải trực tiếp.', 'Môi trường'),
        q(7, 'Quá trình đốt cháy hoàn toàn quặng zinc blende (ZnS) trong oxygen tạo ra ZnO và khí nào?', ['H₂S', 'SO₂', 'SO₃', 'CO₂'], 1, '2ZnS + 3O₂ → 2ZnO + 2SO₂ (t°).', 'Sản xuất SO₂'),
        q(7, 'Đốt cháy hoàn toàn 9,6 g sulfur trong oxygen dư. Số mol SO₂ thu được là', ['0,15 mol', '0,20 mol', '0,30 mol', '0,60 mol'], 2, 'n(S) = 9,6 / 32 = 0,30 mol → n(SO₂) = 0,30 mol.', 'Bài toán sulfur'),
        q(7, 'Hấp thụ hoàn toàn 0,15 mol SO₂ bằng dung dịch NaOH dư, khối lượng muối Na₂SO₃ (M = 126) thu được là', ['15,6 g', '18,9 g', '25,2 g', '12,6 g'], 1, 'n(Na₂SO₃) = n(SO₂) = 0,15 mol → m = 0,15 × 126 = 18,9 g.', 'Bài toán SO₂'),
        q(7, 'Cho 11,2 g Fe phản ứng vừa đủ với bột sulfur ở nhiệt độ cao thu được bao nhiêu gam FeS (M = 88)?', ['14,4 g', '17,6 g', '22,0 g', '8,8 g'], 1, 'n(Fe) = 11,2 / 56 = 0,20 mol → n(FeS) = 0,20 mol → m = 0,20 × 88 = 17,6 g.', 'Bài toán sulfur')
      ],
      trueFalse: [
        tf(7, 'Xét sự biến đổi số oxi hóa của sulfur trong các phản ứng hóa học.', [
          'Đơn chất S vừa có tính oxi hóa vừa có tính khử vì số oxi hóa 0 nằm giữa −2 và +4, +6.',
          'Khi tác dụng với khí F₂ dư tạo SF₆, sulfur đóng vai trò chất oxi hóa.',
          'Khi tác dụng với kim loại Zn tạo ZnS, sulfur nhận 2 electron mỗi nguyên tử.',
          'Trong phản ứng SO₂ + H₂O ⇌ H₂SO₃, sulfur đóng vai trò chất khử.'
        ], [true, false, true, false], [
          'Đúng: S(0) có thể giảm xuống −2 hoặc tăng lên +4, +6.',
          'Sai: S tăng từ 0 lên +6 nên S là chất khử.',
          'Đúng: S(0) + 2e → S(−2).',
          'Sai: số oxi hóa của S không đổi (+4), đây không phải phản ứng oxi hóa – khử.'
        ], 'Số oxi hóa của S'),
        tf(7, 'Xét tính chất vật lí, hóa học và tác động môi trường của khí SO₂.', [
          'SO₂ là khí không màu, mùi hắc, độc, tan nhiều trong nước hơn O₂.',
          'SO₂ tan trong nước tạo dung dịch acid yếu H₂SO₃.',
          'Sục khí SO₂ vào nước vôi trong dư chỉ thu được dung dịch trong suốt, không có kết tủa.',
          'Khí SO₂ góp phần gây mưa acid khi bị oxi hóa và chuyển thành H₂SO₄ trong khí quyển.'
        ], [true, true, false, true], [
          'Đúng: SO₂ tan khá tốt trong nước (khoảng 40 thể tích SO₂/1 thể tích nước ở 20 °C).',
          'Đúng: H₂SO₃ là acid yếu hai nấc.',
          'Sai: nước vôi trong dư tạo kết tủa trắng CaSO₃.',
          'Đúng: đó là cơ chế chính tạo mưa acid từ SO₂.'
        ], 'Sulfur dioxide')
      ],
      shortAnswer: [
        short(7, 'Đốt cháy hoàn toàn 1,6 g sulfur trong không khí. Tính thể tích khí SO₂ sinh ra ở đkc (24,79 L mol⁻¹), làm tròn đến hàng phần trăm.', ['1.24', '1,24'], '1,24 L', 'n(S) = 1,6 / 32 = 0,05 mol → V = 0,05 × 24,79 = 1,2395 ≈ 1,24 L.', 'Bài toán sulfur'),
        short(7, 'Cho 5,6 g bột Fe tác dụng hết với bột sulfur dư khi đun nóng. Tính khối lượng FeS (theo gam, Fe = 56, S = 32) thu được.', ['8.8', '8,8'], '8,8 g', 'n(Fe) = 5,6 / 56 = 0,10 mol → m(FeS) = 0,10 × 88 = 8,8 g.', 'Bài toán sulfur'),
        short(7, 'Trong các chất: H₂S, SO₂, FeS, H₂SO₄, Na₂SO₃, có bao nhiêu chất mà nguyên tử sulfur có số oxi hóa +4?', ['2'], '2', 'Sulfur có số oxi hóa +4 trong SO₂ và Na₂SO₃.', 'Số oxi hóa')
      ]
    },
    8: {
      questions: [
        q(8, 'Sulfuric acid tinh khiết (gần 98%) ở điều kiện thường có đặc điểm nào?', ['Chất khí mùi hắc, nhẹ hơn không khí', 'Chất lỏng sánh như dầu, không màu, nặng hơn nước', 'Chất rắn kết tinh màu vàng', 'Chất lỏng nhẹ hơn nước và dễ bay hơi'], 1, 'H₂SO₄ đặc là chất lỏng sánh, không màu, khối lượng riêng khoảng 1,84 g cm⁻³.', 'Tính chất vật lí'),
        q(8, 'Vì sao tuyệt đối không rót nước vào dung dịch H₂SO₄ đặc?', ['Vì nước không hòa tan được H₂SO₄', 'Vì nước nhẹ hơn nổi trên bề mặt, nhiệt tỏa ra làm nước sôi mạnh gây bắn acid', 'Vì sẽ sinh ra khí H₂ dễ nổ', 'Vì acid sẽ bị đông đặc ngay'], 1, 'Nước nhẹ hơn nằm trên mặt và sôi đột ngột do nhiệt hòa tan rất lớn, làm bắn giọt acid nguy hiểm.', 'An toàn hóa học'),
        q(8, 'Kim loại nào sau đây không phản ứng với dung dịch H₂SO₄ loãng?', ['Mg', 'Fe', 'Zn', 'Ag'], 3, 'Ag đứng sau H trong dãy hoạt động hóa học nên không phản ứng với H₂SO₄ loãng.', 'Sulfuric acid loãng'),
        q(8, 'Khi cho dung dịch H₂SO₄ loãng tác dụng với FeO, sản phẩm thu được là', ['Fe₂(SO₄)₃ và H₂', 'FeSO₄ và H₂O', 'Fe₂(SO₄)₃ và H₂O', 'FeSO₄ và SO₂'], 1, 'FeO + H₂SO₄(loãng) → FeSO₄ + H₂O (phản ứng trao đổi acid – oxide base, giữ nguyên hóa trị II của Fe).', 'Sulfuric acid loãng'),
        q(8, 'Cho Fe dư tác dụng với dung dịch H₂SO₄ đặc, nóng đến khi phản ứng hoàn toàn (chỉ thu SO₂ là sản phẩm khử), muối cuối cùng thu được sau khi Fe khử Fe³⁺ là', ['FeSO₄', 'Fe₂(SO₄)₃', 'FeS', 'Fe(OH)₃'], 0, 'Ban đầu tạo Fe³⁺, nhưng vì Fe còn dư nên Fe + Fe₂(SO₄)₃ → 3FeSO₄.', 'H₂SO₄ đặc nóng'),
        q(8, 'Cho thanh Al vào ba dung dịch riêng biệt: (1) H₂SO₄ loãng; (2) H₂SO₄ đặc, nguội; (3) H₂SO₄ đặc, nóng. Trường hợp nào Al bị thụ động hóa?', ['Chỉ (1)', 'Chỉ (2)', 'Chỉ (3)', '(2) và (3)'], 1, 'Al, Fe, Cr chỉ bị thụ động hóa trong H₂SO₄ đặc, nguội.', 'Thụ động hóa'),
        q(8, 'Chất nào sau đây vừa tác dụng được với H₂SO₄ loãng vừa tạo kết tủa trắng?', ['NaOH', 'Ba(NO₃)₂', 'CuO', 'Zn'], 1, 'Ba²⁺ + SO₄²⁻ → BaSO₄↓ màu trắng, không tan trong acid.', 'Nhận biết sulfate'),
        q(8, 'Trong phương pháp tiếp xúc sản xuất H₂SO₄, vì sao người ta dùng H₂SO₄ đặc hấp thụ SO₃ thay vì dùng nước trực tiếp?', ['Vì SO₃ không phản ứng với nước', 'Vì dùng nước tỏa nhiệt lớn tạo sương mù H₂SO₄ khó thu hồi', 'Vì H₂SO₄ đặc làm SO₃ biến thành SO₂', 'Vì nước làm phân hủy V₂O₅'], 1, 'Hấp thụ SO₃ bằng nước tạo mù acid bay hơi, khó ngưng tụ và hiệu suất thấp.', 'Sản xuất sulfuric acid'),
        q(8, 'Công thức hóa học của muối copper(II) sulfate ngậm nước (phèn xanh) thường gặp là', ['CuSO₄·5H₂O', 'CuSO₄·2H₂O', 'Cu₂SO₄·5H₂O', 'CuSO₃·5H₂O'], 0, 'Phèn xanh có công thức CuSO₄·5H₂O, tinh thể màu xanh lam.', 'Muối sulfate'),
        q(8, 'Muối nào sau đây được dùng trong y tế làm thuốc nhuận tràng hoặc bổ sung magnesium trong công nghiệp, nông nghiệp?', ['BaSO₄', 'MgSO₄', 'PbSO₄', 'CaSO₄'], 1, 'Magnesium sulfate (muối Epsom, MgSO₄·7H₂O) có nhiều ứng dụng trong nông nghiệp và y tế.', 'Muối sulfate'),
        q(8, 'Không dùng H₂SO₄ đặc để làm khô khí nào sau đây?', ['O₂', 'N₂', 'NH₃', 'CO₂'], 2, 'NH₃ có tính base nên phản ứng với acid H₂SO₄ tạo muối ammonium sulfate.', 'Tính háo nước'),
        q(8, 'Để phân biệt hai dung dịch mất nhãn là H₂SO₄ loãng và HCl, thuốc thử đơn giản nhất là', ['Quỳ tím', 'Dung dịch BaCl₂', 'Dung dịch NaOH', 'Kim loại Zn'], 1, 'BaCl₂ tạo kết tủa trắng BaSO₄ với H₂SO₄ loãng và không tạo kết tủa với HCl.', 'Nhận biết sulfate'),
        q(8, 'Cho 6,5 g Zn tan hoàn toàn trong dung dịch H₂SO₄ loãng dư. Thể tích khí H₂ thu được ở đkc (24,79 L mol⁻¹) là', ['1,24 L', '2,48 L', '3,72 L', '4,96 L'], 1, 'n(Zn) = 6,5 / 65 = 0,10 mol → n(H₂) = 0,10 mol → V = 2,479 ≈ 2,48 L.', 'Bài toán H₂SO₄'),
        q(8, 'Hòa tan hoàn toàn 24,5 g H₂SO₄ vào nước thu được 500 mL dung dịch. Nồng độ mol của dung dịch acid thu được là', ['0,25 M', '0,50 M', '1,00 M', '0,20 M'], 1, 'n(H₂SO₄) = 24,5 / 98 = 0,25 mol; CM = 0,25 / 0,5 = 0,50 M.', 'Nồng độ dung dịch'),
        q(8, 'Cần tối thiểu bao nhiêu gam dung dịch BaCl₂ 10% để kết tủa hoàn toàn ion SO₄²⁻ có trong 0,05 mol Na₂SO₄? (Ba = 137, Cl = 35,5)', ['104,0 g', '208,0 g', '10,4 g', '52,0 g'], 0, 'n(BaCl₂) = 0,05 mol → m(BaCl₂) = 0,05 × 208 = 10,4 g → m(dd 10%) = 10,4 / 0,1 = 104,0 g.', 'Bài toán sulfate')
      ],
      trueFalse: [
        tf(8, 'Xét muối sulfate và ứng dụng thực tiễn của sulfuric acid.', [
          'BaSO₄ hầu như không tan trong nước và dung dịch acid mạnh.',
          'Thạch cao sống có công thức CaSO₄·2H₂O.',
          'Sulfuric acid là một trong những hóa chất công nghiệp sản xuất nhiều nhất, dùng trong sản xuất phân bón, chất tẩy rửa.',
          'Dung dịch Na₂SO₄ làm quỳ tím chuyển sang màu đỏ rõ rệt.'
        ], [true, true, true, false], [
          'Đúng: đây là cơ sở nhận biết ion sulfate.',
          'Đúng: thạch cao sống là CaSO₄·2H₂O, thạch cao nung là CaSO₄·0,5H₂O.',
          'Đúng: H₂SO₄ dùng rộng rãi để sản xuất phân lân, ammonium sulfate, phẩm nhuộm, acquy.',
          'Sai: Na₂SO₄ là muối của acid mạnh và base mạnh nên có pH trung tính.'
        ], 'Muối sulfate & Ứng dụng'),
        tf(8, 'Xét khả năng phản ứng của các kim loại với dung dịch sulfuric acid.', [
          'H₂SO₄ loãng oxi hóa Fe thành muối Fe(II) và giải phóng H₂.',
          'H₂SO₄ đặc, nóng oxi hóa Fe dư đến cùng thành muối Fe(III) không đổi.',
          'Mg tác dụng với H₂SO₄ loãng giải phóng khí H₂.',
          'Al phản ứng mãnh liệt với H₂SO₄ đặc, nguội tạo khí SO₂.'
        ], [true, false, true, false], [
          'Đúng: Fe + H₂SO₄(loãng) → FeSO₄ + H₂.',
          'Sai: khi Fe dư, Fe khử Fe³⁺ về Fe²⁺.',
          'Đúng: Mg đứng trước H trong dãy hoạt động hóa học.',
          'Sai: Al bị thụ động hóa trong H₂SO₄ đặc, nguội.'
        ], 'Phản ứng kim loại với H₂SO₄')
      ],
      shortAnswer: [
        short(8, 'Cho 10,8 g Al tan hết trong dung dịch H₂SO₄ loãng dư. Tính số mol khí H₂ thu được.', ['0.6', '0,6', '0.60', '0,60'], '0,6 mol', 'n(Al) = 10,8 / 27 = 0,4 mol. Theo 2Al + 3H₂SO₄ → Al₂(SO₄)₃ + 3H₂, n(H₂) = 1,5 × 0,4 = 0,6 mol.', 'Bài toán H₂SO₄'),
        short(8, 'Cho 0,2 mol Cu tác dụng vừa đủ với H₂SO₄ đặc, nóng tạo CuSO₄, SO₂ và H₂O. Tính thể tích khí SO₂ thu được ở đkc (24,79 L mol⁻¹), làm tròn đến hàng phần trăm.', ['4.96', '4,96'], '4,96 L', 'n(SO₂) = n(Cu) = 0,2 mol → V = 0,2 × 24,79 = 4,958 ≈ 4,96 L.', 'H₂SO₄ đặc nóng'),
        short(8, 'Trong dãy các kim loại: Mg, Al, Fe, Cu, Cr, Ag, có bao nhiêu kim loại bị thụ động hóa trong dung dịch H₂SO₄ đặc, nguội?', ['3'], '3', 'Gồm 3 kim loại là Al, Fe và Cr.', 'Thụ động hóa')
      ]
    },
    10: {
      questions: [
        q(10, 'Hợp chất nào sau đây thuộc nhóm ngoại lệ hợp chất carbon vô cơ (không xếp vào hợp chất hữu cơ)?', ['CH₃COOH', 'C₆H₁₂O₆', 'NaHCO₃', 'CH₃CH₂NH₂'], 2, 'Muối hydrogencarbonate NaHCO₃ thuộc hóa vô cơ.', 'Khái niệm hợp chất hữu cơ'),
        q(10, 'Nguyên nhân chính khiến các hợp chất hữu cơ thường có nhiệt độ nóng chảy và nhiệt độ sôi thấp hơn nhiều so với hợp chất ion vô cơ là', ['Vì phân tử hữu cơ có liên kết cộng hóa trị, tương tác giữa các phân tử yếu', 'Vì phân tử hữu cơ không chứa nguyên tử nặng', 'Vì hợp chất hữu cơ luôn ở thể khí', 'Vì hợp chất hữu cơ không có lực hút hạt nhân'], 0, 'Liên kết cộng hóa trị tạo phân tử riêng lẻ, lực liên kết giữa các phân tử yếu hơn mạng tinh thể ion.', 'Tính chất hợp chất hữu cơ'),
        q(10, 'Chất nào sau đây là dẫn xuất halogen của hydrocarbon?', ['CH₂=CHCl', 'CH₃OH', 'CH₃CHO', 'CH₃NH₂'], 0, 'CH₂=CHCl (vinyl chloride) chứa nguyên tử chlorine liên kết với gốc hydrocarbon.', 'Phân loại'),
        q(10, 'Hợp chất CH₃–O–C₂H₅ thuộc loại hợp chất nào?', ['Alcohol', 'Ether', 'Ester', 'Ketone'], 1, 'Nhóm –O– nối giữa hai gốc hydrocarbon là nhóm chức ether.', 'Nhóm chức'),
        q(10, 'Nhóm chức –NH₂ trong phân tử CH₃CH₂NH₂ đặc trưng cho loại hợp chất nào?', ['Amide', 'Amine', 'Nitro', 'Nitrile'], 1, '–NH₂ gắn vào gốc hydrocarbon là nhóm chức amine.', 'Nhóm chức'),
        q(10, 'Hợp chất nào sau đây thuộc loại aldehyde?', ['CH₃COCH₃', 'HCHO', 'CH₃COOH', 'HCOOCH₃'], 1, 'HCHO (methanal/formaldehyde) chứa nhóm chức –CHO.', 'Nhóm chức'),
        q(10, 'Phát biểu đúng về tính chất chung của phản ứng hữu cơ là', ['Thường xảy ra rất nhanh như phản ứng trao đổi ion', 'Thường xảy ra chậm, không hoàn toàn và có thể tạo hỗn hợp sản phẩm', 'Không bao giờ cần xúc tác hay đun nóng', 'Chỉ xảy ra trong dung môi nước'], 1, 'Do liên kết cộng hóa trị bền, phản ứng hữu cơ thường chậm và theo nhiều hướng.', 'Đặc điểm phản ứng'),
        q(10, 'Quan sát phổ IR của một hợp chất hữu cơ thấy peak hấp thụ mạnh ở 1715 cm⁻¹ và không có tín hiệu rộng trên 3000 cm⁻¹ của –OH. Nhóm chức phù hợp nhất là', ['Hydroxyl (–OH)', 'Carbonyl (C=O)', 'Amino (–NH₂)', 'Carboxyl (–COOH)'], 1, 'Vùng ~1715 cm⁻¹ là dao động đặc trưng của liên kết C=O; không có –OH loại nhóm alcohol và acid.', 'Phổ IR'),
        q(10, 'Đỉnh hấp thụ (peak) trên phổ hồng ngoại IR được đặc trưng bởi đại lượng nào trên trục hoành?', ['Số sóng (cm⁻¹)', 'Tỉ số khối lượng/điện tích (m/z)', 'Độ tan (g/100 g nước)', 'Nhiệt độ sôi (°C)'], 0, 'Trục hoành của phổ IR biểu diễn số sóng (đơn vị cm⁻¹).', 'Phổ IR'),
        q(10, 'Trong các hợp chất: CH₄, C₂H₂, C₂H₅OH, CH₃Cl, C₆H₆, HCOOH, số lượng hydrocarbon là', ['2', '3', '4', '5'], 1, 'Ba hydrocarbon là CH₄, C₂H₂ và C₆H₆.', 'Phân loại'),
        q(10, 'Vitamin A, tinh dầu bạc hà và dầu ăn có đặc điểm chung về độ tan là', ['Tan tốt trong nước lạnh', 'Ít tan hoặc không tan trong nước, tan tốt trong dung môi hữu cơ không phân cực', 'Không tan trong bất kì dung môi nào', 'Tan tốt trong H₂SO₄ loãng'], 1, 'Các hợp chất hữu cơ ít phân cực thường tan tốt trong dung môi hữu cơ và kị nước.', 'Tính chất hợp chất hữu cơ'),
        q(10, 'Hợp chất CH₃–CH(OH)–CH₃ chứa nhóm chức gì và thuộc loại chất nào?', ['Nhóm –OH, loại alcohol', 'Nhóm >C=O, loại ketone', 'Nhóm –CHO, loại aldehyde', 'Nhóm –COOH, loại carboxylic acid'], 0, 'Nhóm –OH gắn với carbon no nên thuộc loại alcohol.', 'Nhóm chức'),
        q(10, 'Cặp chất nào sau đây đều chứa nhóm chức carboxyl (–COOH)?', ['HCOOH và CH₃COOH', 'HCOOCH₃ và CH₃COOH', 'CH₃CHO và HCOOH', 'C₂H₅OH và CH₃OH'], 0, 'Formic acid (HCOOH) và acetic acid (CH₃COOH) đều là carboxylic acid.', 'Nhóm chức'),
        q(10, 'Phổ IR của butan-1-ol khác biệt rõ nhất so với diethyl ether (cùng CTPT C₄H₁₀O) ở tín hiệu nào?', ['Vùng hấp thụ C–H quanh 2950 cm⁻¹', 'Dải hấp thụ rộng của liên kết O–H quanh 3600–3200 cm⁻¹', 'Phân tử khối bằng 74', 'Peak ion phân tử [M]⁺'], 1, 'Alcohol có liên kết O–H cho dải hấp thụ rộng 3600–3200 cm⁻¹, ether không có.', 'Phổ IR'),
        q(10, 'Khi đốt cháy hoàn toàn bất kì hợp chất hữu cơ nào chỉ chứa C, H và O, sản phẩm luôn thu được gồm', ['CO₂ và H₂O', 'CO và H₂', 'C và O₂', 'CH₄ và H₂O'], 0, 'Đốt cháy hoàn toàn hợp chất C, H, O tạo khí CO₂ và hơi H₂O.', 'Tính chất hợp chất hữu cơ')
      ],
      trueFalse: [
        tf(10, 'Xét phân loại hợp chất hữu cơ và ứng dụng phổ IR.', [
          'Các oxide của carbon (CO, CO₂) và muối carbonate thuộc về hóa học vô cơ.',
          'Dẫn xuất hydrocarbon luôn phải chứa nguyên tố oxygen trong phân tử.',
          'Trên phổ IR, vùng số sóng khoảng 1750–1680 cm⁻¹ thường gợi ý sự có mặt của liên kết C=O.',
          'Phổ hồng ngoại giúp xác định liên kết hoặc nhóm chức đặc trưng trong phân tử.'
        ], [true, false, true, true], [
          'Đúng: đây là các ngoại lệ carbon vô cơ quen thuộc.',
          'Sai: dẫn xuất halogen (CH₃Cl) hay amine (CH₃NH₂) không chứa oxygen.',
          'Đúng: nhóm C=O của aldehyde, ketone, acid, ester hấp thụ mạnh trong vùng này.',
          'Đúng: mỗi loại liên kết dao động và hấp thụ bức xạ IR ở vùng số sóng đặc trưng.'
        ], 'Tổng hợp Bài 10'),
        tf(10, 'Cho các chất: (1) C₂H₄; (2) CH₃COCH₃; (3) CH₃COOCH₃; (4) CH₃CH₂NH₂.', [
          'Chỉ có chất (1) là hydrocarbon.',
          'Chất (2) là aldehyde vì có nhóm C=O.',
          'Chất (3) thuộc loại ester có nhóm chức –COO–.',
          'Chất (4) thuộc loại amine vì có nhóm chức –NH₂.'
        ], [true, false, true, true], [
          'Đúng: chỉ C₂H₄ chỉ chứa C và H.',
          'Sai: CH₃COCH₃ là ketone (nhóm C=O gắn hai gốc carbon), không phải aldehyde.',
          'Đúng: methyl acetate là ester.',
          'Đúng: ethylamine chứa nhóm –NH₂.'
        ], 'Nhận diện nhóm chức')
      ],
      shortAnswer: [
        short(10, 'Trong dãy chất: CO, CH₃Cl, C₆H₆, K₂CO₃, C₂H₅OH, CaC₂, HCHO, C₃H₈, có bao nhiêu chất là hợp chất hữu cơ?', ['5'], '5', 'Năm hợp chất hữu cơ là CH₃Cl, C₆H₆, C₂H₅OH, HCHO và C₃H₈.', 'Phân loại'),
        short(10, 'Một phân tử hợp chất hữu cơ X có công thức cấu tạo HO–CH₂–CH(OH)–COOH. Có bao nhiêu nhóm chức –OH (alcohol) và –COOH (carboxyl) cộng lại trong phân tử X?', ['3'], '3', 'Gồm 2 nhóm –OH alcohol và 1 nhóm –COOH, tổng là 3 nhóm chức.', 'Nhóm chức'),
        short(10, 'Trong các loại hợp chất: alcohol, ketone, aldehyde, ether, ester, có bao nhiêu loại hợp chất có liên kết đôi C=O trong nhóm chức?', ['3'], '3', 'Gồm ketone (>C=O), aldehyde (–CHO) và ester (–COO–) có nhóm C=O.', 'Nhóm chức')
      ]
    },
    11: {
      questions: [
        q(11, 'Để tách riêng ethanol (sôi ở 78,3 °C) và nước (sôi ở 100 °C) đạt độ tinh khiết cao hơn trong phòng thí nghiệm, dùng phương pháp', ['Chưng cất', 'Chiết lỏng–lỏng', 'Kết tinh lại', 'Lọc qua giấy'], 0, 'Hai chất lỏng tan lẫn có nhiệt độ sôi khác nhau tách bằng chưng cất.', 'Chưng cất'),
        q(11, 'Chưng cất phân đoạn khác chưng cất thường ở điểm nào quan trọng nhất?', ['Có thêm cột phân đoạn giúp tách tốt các chất lỏng có nhiệt độ sôi gần nhau', 'Chỉ dùng cho chất rắn không tan', 'Không cần ống sinh hàn làm lạnh', 'Không cần đun nóng hỗn hợp'], 0, 'Cột phân đoạn thực hiện nhiều chu trình bay hơi – ngưng tụ liên tiếp để tách hai chất sôi gần nhau.', 'Chưng cất'),
        q(11, 'Trong bộ dụng cụ chưng cất thường, vai trò của ống sinh hàn là', ['Đo áp suất bình cầu', 'Làm lạnh hơi bay sang để ngưng tụ thành chất lỏng', 'Giữ tạp chất rắn lại', 'Tăng nhiệt độ sôi của hỗn hợp'], 1, 'Nước lạnh chạy ngoài thành ống sinh hàn giúp ngưng tụ hơi thành dịch cất.', 'Chưng cất'),
        q(11, 'Khi lắp ống sinh hàn nằm nghiêng trong thí nghiệm chưng cất, dòng nước làm mát nên đi vào từ', ['Đầu thấp hơn và đi ra ở đầu cao hơn', 'Đầu cao hơn và đi ra ở đầu thấp hơn', 'Ở giữa ống', 'Không cần cho nước chảy'], 0, 'Cho nước vào từ đầu thấp và ra ở đầu cao để nước lấp đầy hoàn toàn khoang làm lạnh và trao đổi nhiệt ngược chiều.', 'Thực hành chưng cất'),
        q(11, 'Phương pháp nào phù hợp để làm đường kết tinh (đường phèn) từ dung dịch nước mía bão hòa?', ['Kết tinh', 'Chiết lỏng–lỏng', 'Sắc kí cột', 'Chưng cất phân đoạn'], 0, 'Làm bay hơi bớt nước rồi để nguội chậm giúp đường tạo tinh thể.', 'Kết tinh'),
        q(11, 'Khi pha trà bằng nước sôi để lấy hương vị và caffeine từ lá trà khô vào nước, quá trình này tương ứng với', ['Chiết lỏng–rắn', 'Chưng cất thường', 'Kết tinh lại', 'Sắc kí cột'], 0, 'Dung môi lỏng (nước nóng) hòa tan chất tan ra khỏi pha rắn (lá trà).', 'Chiết'),
        q(11, 'Vì sao sau khi làm sạch kết tinh lại một chất rắn, người ta thường rửa tinh thể trên phễu lọc bằng một lượng nhỏ dung môi lạnh?', ['Để hòa tan hết tinh thể thu được', 'Để rửa trôi nước cái chứa tạp chất bám trên bề mặt mà ít làm hao hụt tinh thể', 'Để tăng khối lượng tạp chất', 'Để làm chảy lỏng tinh thể'], 1, 'Dung môi lạnh ít hòa tan tinh thể chính nhưng cuốn đi lớp nước cái có tạp chất.', 'Kết tinh'),
        q(11, 'Cho hỗn hợp gồm nước (d = 1,00 g cm⁻³) và hexane (d = 0,66 g cm⁻³) vào phễu chiết, lắc đều rồi để yên. Nhận định đúng là', ['Hexane nhẹ hơn nên tạo lớp ở phía trên', 'Nước nhẹ hơn nên tạo lớp ở phía trên', 'Hai chất trộn lẫn thành một lớp đồng nhất', 'Hexane đóng băng ở đáy phễu'], 0, 'Dung môi có khối lượng riêng nhỏ hơn (0,66 < 1,00) nổi lên trên.', 'Chiết'),
        q(11, 'Trong phòng thí nghiệm, việc cho vài viên đá bọt (hoặc mảnh sứ xốp) vào bình cầu trước khi chưng cất nhằm mục đích', ['Tạo màu cho sản phẩm', 'Giúp chất lỏng sôi đều, tránh hiện tượng quá nhiệt bắn trào', 'Hấp thụ hết nước', 'Tăng khối lượng riêng chất lỏng'], 1, 'Đá bọt tạo các tâm bọt khí giúp dung dịch sôi êm, không bị sôi bùng.', 'Thực hành chưng cất'),
        q(11, 'Trong sắc kí cột, các hạt chất hấp phụ (như silica gel hoặc alumina) được nhồi cố định trong cột đóng vai trò là', ['Pha động', 'Pha tĩnh', 'Chất chỉ thị màu', 'Chất tạo kết tủa'], 1, 'Chất nhồi cố định trong cột là pha tĩnh; dung môi rửa giải chảy qua là pha động.', 'Sắc kí cột'),
        q(11, 'Khi cần tách riêng lượng nhỏ sắc tố thực vật (chlorophyll, carotene) trong dịch chiết lá xanh, phương pháp hiệu quả nhất là', ['Sắc kí cột', 'Chưng cất thường', 'Kết tinh từ nước nóng', 'Lọc cát'], 0, 'Các sắc tố khác nhau hấp phụ và phân bố khác nhau trên cột sắc kí nên tách thành dải màu riêng.', 'Sắc kí cột'),
        q(11, 'Tính chất nào là cơ sở của phương pháp tách các dầu mỏ thành các phân đoạn như xăng, dầu hỏa, dầu diesel?', ['Nhiệt độ sôi khác nhau của các phân đoạn', 'Độ tan khác nhau trong nước', 'Khả năng kết tinh ở nhiệt độ thường', 'Màu sắc khác nhau'], 0, 'Chưng cất phân đoạn dầu mỏ dựa vào sự khác nhau về khoảng nhiệt độ sôi.', 'Chưng cất'),
        q(11, 'Phát biểu nào sau đây sai về phương pháp chiết lỏng–lỏng?', ['Hai dung môi được chọn phải không trộn lẫn vào nhau', 'Chất cần chiết phải tan tốt hơn trong dung môi chiết', 'Dung môi chiết càng khó loại bỏ càng tốt', 'Cần xả áp định kì khi lắc phễu chiết có dung môi dễ bay hơi'], 2, 'Dung môi chiết cần dễ bay hơi/dễ loại bỏ để thu lại chất tinh khiết sau chiết.', 'Chiết'),
        q(11, 'Để tách iodine ra khỏi dung dịch nước iodine loãng bằng dung môi hữu cơ (như hexane), nên dùng phương pháp nào?', ['Chiết lỏng–lỏng', 'Kết tinh', 'Chưng cất phân đoạn', 'Lọc trọng lực'], 0, 'Iodine tan rất tốt trong hexane và hexane không trộn lẫn với nước nên dùng chiết lỏng–lỏng.', 'Chiết'),
        q(11, 'Một hỗn hợp rắn gồm chất X (tan tốt trong ethanol nóng, rất ít tan trong ethanol lạnh) và tạp chất Y (không tan trong ethanol kể cả khi đun sôi). Bước lọc nóng dung dịch thu được nhằm loại bỏ', ['Chất X', 'Tạp chất Y không tan', 'Dung môi ethanol', 'Không khí hòa tan'], 1, 'Lọc ngay khi còn nóng giữ chất X ở dạng dung dịch đi qua giấy lọc và loại bỏ tạp chất Y không tan trên phễu.', 'Kết tinh')
      ],
      trueFalse: [
        tf(11, 'Xét cây quyết định chọn bốn phương pháp tách và tinh chế hợp chất hữu cơ.', [
          'Chưng cất dùng để tách các chất lỏng có nhiệt độ sôi khác nhau.',
          'Chiết lỏng–lỏng dùng hai dung môi trộn lẫn hoàn toàn để tăng diện tích tiếp xúc.',
          'Kết tinh tinh chế chất rắn dựa trên độ tan và sự thay đổi độ tan theo nhiệt độ.',
          'Sắc kí cột thường dùng tách lượng nhỏ hỗn hợp khó tách nhờ tương tác khác nhau với pha tĩnh và pha động.'
        ], [true, false, true, true], [
          'Đúng: dựa vào sự chênh lệch nhiệt độ sôi.',
          'Sai: hai dung môi phải không trộn lẫn mới tách thành hai lớp trong phễu chiết.',
          'Đúng: hòa tan ở nhiệt độ cao rồi làm nguội để kết tinh.',
          'Đúng: mỗi cấu tử di chuyển với tốc độ khác nhau qua cột.'
        ], 'So sánh 4 phương pháp'),
        tf(11, 'Một học sinh dùng phễu chiết để tách lớp chất hữu cơ Y hòa tan trong nước bằng dung môi chloroform (CHCl₃, d = 1,49 g cm⁻³).', [
          'Trong phễu chiết xuất hiện hai lớp chất lỏng tách biệt.',
          'Lớp nước nằm phía dưới vì là dung môi vô cơ.',
          'Khi lắc phễu chiết cần đóng nắp chặt và thỉnh thoảng lật ngược phễu mở khóa xả khí.',
          'Để thu được Y từ dịch chiết CHCl₃, có thể chưng cất loại bỏ dung môi CHCl₃ dễ bay hơi.'
        ], [true, false, true, true], [
          'Đúng: CHCl₃ không trộn lẫn với nước.',
          'Sai: CHCl₃ có d = 1,49 > 1,00 nên CHCl₃ nằm dưới, lớp nước nổi lên trên.',
          'Đúng: mở khóa xả hơi dung môi tránh tăng áp suất trong phễu.',
          'Đúng: CHCl₃ sôi ở 61 °C nên dễ tách khỏi chất hữu cơ bằng chưng cất/cô quay.'
        ], 'Thao tác chiết')
      ],
      shortAnswer: [
        short(11, 'Có 4 tính chất vật lí sau: (1) nhiệt độ sôi; (2) sự phân bố giữa hai dung môi không trộn lẫn; (3) độ tan thay đổi theo nhiệt độ; (4) mức độ hấp phụ trên pha tĩnh. Có bao nhiêu tính chất là cơ sở chính của một trong bốn phương pháp tách đã học ở Bài 11?', ['4'], '4', 'Tương ứng lần lượt với: (1) chưng cất, (2) chiết, (3) kết tinh, (4) sắc kí cột.', 'Nguyên tắc tách'),
        short(11, 'Trong hỗn hợp gồm 3 chất lỏng: nước (d = 1,00), diethyl ether (d = 0,71) và tetrachloromethane CCl₄ (d = 1,59). Khi chiết một chất từ nước bằng CCl₄, nếu lớp phía dưới có thể tích 25 mL và lớp phía trên có thể tích 40 mL thì lớp CCl₄ có thể tích bao nhiêu mL?', ['25'], '25 mL', 'CCl₄ có d = 1,59 > 1,00 nên nằm ở lớp dưới, ứng với thể tích 25 mL.', 'Chiết lỏng–lỏng'),
        short(11, 'Để thu 24 g tinh thể chất A từ dung dịch bão hòa ở 80 °C (độ tan 40 g/100 g nước) khi làm lạnh xuống 20 °C (độ tan 16 g/100 g nước), cần lượng nước dùng làm dung môi là bao nhiêu gam?', ['100'], '100 g', 'Cứ 100 g nước khi hạ từ 80 °C xuống 20 °C tách ra được 40 − 16 = 24 g tinh thể A.', 'Bài toán kết tinh')
      ]
    },
    12: {
      questions: [
        q(12, 'Công thức đơn giản nhất của benzene (C₆H₆) và acetylene (C₂H₂) lần lượt là', ['CH và CH', 'C₆H₆ và CH', 'CH₂ và CH', 'CH và C₂H₂'], 0, 'Cả 6:6 và 2:2 khi rút gọn tối giản đều cho tỉ lệ 1:1 (CH).', 'CTĐGN'),
        q(12, 'Hợp chất hữu cơ nào sau đây có công thức phân tử trùng với công thức đơn giản nhất?', ['C₂H₄O₂', 'C₃H₆O', 'C₄H₈', 'C₆H₁₂O₆'], 1, 'Chỉ số 3 : 6 : 1 đã tối giản nên C₃H₆O có CTPT trùng CTĐGN.', 'CTĐGN và CTPT'),
        q(12, 'Để thiết lập công thức phân tử của hợp chất hữu cơ từ công thức đơn giản nhất, cần biết thêm đại lượng nào?', ['Nhiệt độ nóng chảy', 'Phân tử khối (M)', 'Thể tích dung dịch', 'Khối lượng riêng'], 1, 'Từ CTPT = (CTĐGN)ₙ, ta tính n = M / M(CTĐGN).', 'CTPT'),
        q(12, 'Một hợp chất hữu cơ có công thức đơn giản nhất là CH₂ và phân tử khối bằng 56. Công thức phân tử của hợp chất là', ['C₂H₄', 'C₃H₆', 'C₄H₈', 'C₅H₁₀'], 2, 'M(CH₂) = 14 → n = 56 / 14 = 4 → C₄H₈.', 'CTPT'),
        q(12, 'Hợp chất X chứa 75% C và 25% H về khối lượng. Công thức đơn giản nhất của X là', ['CH₂', 'CH₃', 'CH₄', 'C₂H₅'], 2, 'Tỉ lệ C : H = 75/12 : 25/1 = 6,25 : 25 = 1 : 4 → CH₄.', 'Phân tích nguyên tố'),
        q(12, 'Một dẫn xuất halogen chứa 24,24% C; 4,04% H; còn lại là chlorine (Cl = 35,5). Công thức đơn giản nhất là', ['CH₂Cl', 'CH₃Cl', 'C₂H₄Cl', 'CHCl₂'], 0, '%Cl = 71,72%. Tỉ lệ 24,24/12 : 4,04/1 : 71,72/35,5 ≈ 2,02 : 4,04 : 2,02 = 1 : 2 : 1 → CH₂Cl.', 'Phân tích nguyên tố'),
        q(12, 'Trên phổ khối lượng (MS) của ethanol (C₂H₅OH), peak ion phân tử [M]⁺ xuất hiện tại giá trị m/z bằng', ['31', '45', '46', '60'], 2, 'M(C₂H₅OH) = 2×12 + 6×1 + 16 = 46.', 'Phổ MS'),
        q(12, 'Trên phổ khối lượng MS, một hợp chất hữu cơ X cho peak ion phân tử [M]⁺ ở m/z = 72. Biết X chỉ chứa C và H, công thức phân tử của X là', ['C₅H₁₀', 'C₅H₁₂', 'C₆H₆', 'C₄H₁₀'], 1, 'M(C₅H₁₂) = 5×12 + 12 = 72.', 'MS và CTPT'),
        q(12, 'Trong bước tìm công thức đơn giản nhất từ phần trăm khối lượng, học sinh tính được tỉ lệ số mol C : H : O = 1 : 2,5 : 0,5. Công thức đơn giản nhất đúng là', ['CH₂O', 'C₂H₅O', 'C₂H₄O', 'CH₃O'], 1, 'Nhân tất cả với 2 để được các số nguyên nhỏ nhất: 2 : 5 : 1 → C₂H₅O.', 'CTĐGN'),
        q(12, 'Hợp chất Y có thành phần phần trăm: 52,17% C; 13,04% H; 34,79% O và phổ MS có peak [M]⁺ = 46. Công thức phân tử của Y là', ['CH₄O', 'C₂H₆O', 'C₂H₄O₂', 'C₃H₈O'], 1, 'CTĐGN là C₂H₆O có M = 46 khớp với [M]⁺ = 46.', 'MS và CTPT'),
        q(12, 'Phân tử khối của chất nào sau đây trùng với giá trị m/z = 78 của peak ion phân tử [M]⁺ trên phổ MS?', ['Toluene (C₇H₈)', 'Benzene (C₆H₆)', 'Hexane (C₆H₁₄)', 'Phenol (C₆H₆O)'], 1, 'M(C₆H₆) = 6×12 + 6 = 78.', 'Phổ MS'),
        q(12, 'Đốt cháy hoàn toàn 0,05 mol chất hữu cơ X thu được 0,10 mol CO₂ và 0,15 mol H₂O. Số nguyên tử C và H trong một phân tử X lần lượt là', ['1 và 3', '2 và 6', '2 và 4', '3 và 6'], 1, 'Số C = 0,10 / 0,05 = 2; số H = (2 × 0,15) / 0,05 = 6.', 'Bài toán đốt cháy'),
        q(12, 'Hợp chất hữu cơ Z có %C = 64,86%; %H = 13,51%; %O = 21,63% và phân tử khối bằng 74. Công thức phân tử của Z là', ['C₃H₆O₂', 'C₄H₁₀O', 'C₄H₈O', 'C₃H₈O'], 1, 'Số C = 74×64,86%/12 ≈ 4; số H = 74×13,51%/1 ≈ 10; số O = 74×21,63%/16 ≈ 1 → C₄H₁₀O.', 'Lập CTPT'),
        q(12, 'Vì sao trên phổ khối lượng MS thường thấy nhiều peak có m/z nhỏ hơn peak ion phân tử [M]⁺?', ['Do phân tử bị phân mảnh thành các ion mảnh nhỏ hơn khi bắn phá bằng electron', 'Do máy đo cân sai khối lượng', 'Do nhiệt độ làm tăng số proton', 'Do các chất hữu cơ tự phân hủy thành kim loại'], 0, 'Trong máy MS, phân tử mất electron thành [M]⁺ và tiếp tục phân mảnh thành các ion có m/z nhỏ hơn.', 'Phổ MS'),
        q(12, 'Chất X có công thức phân tử C₅H₁₀O₂. Phần trăm khối lượng của nguyên tố oxygen trong X (làm tròn một chữ số thập phân) là', ['31,4%', '32,0%', '15,7%', '28,6%'], 0, 'M = 5×12 + 10 + 32 = 102. %O = 32 / 102 × 100% ≈ 31,37% ≈ 31,4%.', 'Thành phần phần trăm')
      ],
      trueFalse: [
        tf(12, 'Xét quy trình lập công thức phân tử hợp chất hữu cơ CₓHᵧO𝓏.', [
          'Tỉ lệ x : y : z bằng tỉ lệ %C/12 : %H/1 : %O/16.',
          'Nếu biết phần trăm C và H mà hợp chất chỉ chứa C, H, O thì %O = 100% − %C − %H.',
          'Sau khi tìm được CTĐGN, hệ số n = M(chất) / M(CTĐGN) có thể nhận giá trị thập phân như 1,5.',
          'Tổng các chỉ số nguyên tử trong CTĐGN luôn nhỏ hơn hoặc bằng tổng các chỉ số trong CTPT.'
        ], [true, true, false, true], [
          'Đúng: đây là tỉ lệ số mol nguyên tử các nguyên tố.',
          'Đúng: tổng phần trăm khối lượng các nguyên tố trong chất tinh khiết bằng 100%.',
          'Sai: số nguyên tử phải nguyên dương nên n luôn là số nguyên dương.',
          'Đúng: vì CTPT = (CTĐGN)ₙ với n ≥ 1 nguyên dương.'
        ], 'Quy trình lập CTPT'),
        tf(12, 'Phân tích nguyên tố hợp chất X cho 68,18% C; 13,64% H; 18,18% O và phổ MS có peak [M]⁺ = 88.', [
          'Số mol nguyên tử O trong 100 g chất X xấp xỉ 1,136 mol.',
          'Công thức đơn giản nhất của X là C₅H₁₂O.',
          'Phân tử khối của X bằng 88.',
          'Trong một phân tử X có tổng cộng 18 nguyên tử.'
        ], [true, true, true, true], [
          'Đúng: 18,18 / 16 ≈ 1,13625 mol.',
          'Đúng: tỉ lệ C:H:O = 5,682 : 13,64 : 1,136 ≈ 5 : 12 : 1.',
          'Đúng: M(C₅H₁₂O) = 60 + 12 + 16 = 88 khớp với [M]⁺.',
          'Đúng: 5 + 12 + 1 = 18 nguyên tử.'
        ], 'Phân tích phổ MS & CTPT')
      ],
      shortAnswer: [
        short(12, 'Một hợp chất hữu cơ có công thức đơn giản nhất CH₂O và phân tử khối bằng 120. Hệ số n bằng bao nhiêu?', ['4'], '4', 'M(CH₂O) = 30 → n = 120 / 30 = 4.', 'Hệ số n'),
        short(12, 'Menthol có công thức phân tử C₁₀H₂₀O. Phân tử khối của menthol là bao nhiêu?', ['156'], '156', 'M = 10×12 + 20×1 + 16 = 156.', 'Tính phân tử khối'),
        short(12, 'Đốt cháy hoàn toàn 0,1 mol một alkane thu được 0,5 mol CO₂. Tổng số nguyên tử trong một phân tử alkane đó là bao nhiêu?', ['17'], '17', 'Số C = 0,5 / 0,1 = 5 → công thức C₅H₁₂ → tổng số nguyên tử = 5 + 12 = 17.', 'Bài toán đốt cháy')
      ]
    },
    13: {
      questions: [
        q(13, 'Luận điểm nào sau đây thuộc thuyết cấu tạo hóa học của Butlerov?', ['Mọi hợp chất hữu cơ đều tan trong nước', 'Các nguyên tử liên kết với nhau theo đúng hóa trị và theo một thứ tự nhất định', 'Carbon chỉ có hóa trị II trong hợp chất hữu cơ', 'Tính chất chất chỉ phụ thuộc phân tử khối'], 1, 'Các nguyên tử liên kết đúng hóa trị, theo thứ tự xác định gọi là cấu tạo hóa học.', 'Thuyết cấu tạo'),
        q(13, 'Hợp chất nào sau đây có mạch carbon vòng?', ['CH₃–CH₂–CH₃', 'CH₃–CH(CH₃)–CH₃', 'Cyclohexane (C₆H₁₂)', 'CH₂=CH–CH₃'], 2, 'Cyclohexane có 6 nguyên tử carbon liên kết thành vòng kín.', 'Mạch carbon'),
        q(13, 'Trong phân tử C₂H₄ (ethylene), mỗi nguyên tử carbon tạo thành bao nhiêu liên kết với các nguyên tử xung quanh (tính 1 liên kết đôi là 2 liên kết)?', ['2', '3', '4', '5'], 2, 'Mỗi nguyên tử C trong CH₂=CH₂ có 2 liên kết đơn C–H và 1 liên kết đôi C=C, tổng hóa trị là IV.', 'Hóa trị carbon'),
        q(13, 'Cặp chất nào sau đây biểu diễn cùng một hợp chất hữu cơ chứ không phải hai đồng phân?', ['CH₃–CH₂–OH và CH₃–O–CH₃', 'CH₃–CH₂–CH₂–CH₃ và CH₃–CH(CH₃)–CH₃', 'CH₃–CH₂–CH₂–OH và HO–CH₂–CH₂–CH₃', 'CH₃–CH=CH–CH₃ và CH₂=CH–CH₂–CH₃'], 2, 'Cả hai đều là propan-1-ol (chỉ viết theo chiều ngược nhau từ trái sang phải).', 'Nhận biết cấu tạo trùng'),
        q(13, 'Hai chất CH₃–CH₂–CH₂–CH₃ và CH₃–CH(CH₃)–CH₃ thuộc loại đồng phân gì?', ['Đồng phân vị trí nhóm chức', 'Đồng phân mạch carbon', 'Đồng phân loại nhóm chức', 'Đồng phân vị trí liên kết bội'], 1, 'Một chất mạch thẳng không nhánh, một chất mạch phân nhánh nhưng cùng CTPT C₄H₁₀.', 'Đồng phân mạch carbon'),
        q(13, 'Cặp chất nào sau đây là đồng phân vị trí nhóm chức?', ['Propan-1-ol và propan-2-ol', 'Ethanol và dimethyl ether', 'Butane và isobutane', 'Methanol và ethanol'], 0, 'Cả hai đều có mạch 3C và nhóm –OH ở vị trí số 1 hoặc số 2.', 'Đồng phân vị trí'),
        q(13, 'Số đồng phân cấu tạo mạch hở của hợp chất có công thức phân tử C₅H₁₂ là', ['2', '3', '4', '5'], 1, 'C₅H₁₂ có 3 đồng phân mạch carbon: pentane, 2-methylbutane (isopentane) và 2,2-dimethylpropane (neopentane).', 'Đếm đồng phân'),
        q(13, 'Chất nào sau đây là đồng đẳng kế tiếp của methanol (CH₃OH)?', ['CH₃OCH₃', 'CH₃CH₂OH', 'HCOOH', 'CH₃CH₂CH₂OH'], 1, 'Ethanol (C₂H₅OH) cùng dãy đồng đẳng alcohol no đơn chức và hơn CH₃OH đúng 1 nhóm CH₂.', 'Đồng đẳng'),
        q(13, 'Vì sao ethyl acetate (CH₃COOCH₂CH₃) và methyl propanoate (CH₃CH₂COOCH₃) là đồng phân của nhau?', ['Vì cùng CTPT C₄H₈O₂ và khác công thức cấu tạo', 'Vì cùng khối lượng phân tử nhưng khác số nguyên tử O', 'Vì hơn kém nhau một nhóm CH₂', 'Vì đều là hydrocarbon'], 0, 'Cả hai đều có CTPT C₄H₈O₂ nhưng gốc R và R′ khác nhau.', 'Đồng phân'),
        q(13, 'Khi biểu diễn propene (CH₂=CH–CH₃) bằng công thức khung phân tử, hình vẽ gồm', ['2 đoạn thẳng gấp khúc, trong đó có 1 đoạn vẽ nét đôi', '3 đoạn thẳng gấp khúc', '1 đoạn thẳng đơn và 1 vòng tam giác', '4 đoạn thẳng'], 0, 'Mạch 3 carbon tạo 2 liên kết C–C: một liên kết đôi (=) và một liên kết đơn (–).', 'Công thức khung'),
        q(13, 'Nhận định nào sau đây đúng về cặp chất CH₂=CH–CH₃ và CH₃–CH₂–CH₃?', ['Là đồng phân cấu tạo', 'Là hai chất đồng đẳng', 'Không phải đồng phân cũng không phải đồng đẳng', 'Là cùng một chất'], 2, 'Một chất là alkene (C₃H₆), một chất là alkane (C₃H₈); khác CTPT và khác họ cấu tạo.', 'Phân loại quan hệ'),
        q(13, 'Công thức cấu tạo thu gọn nhất nào sau đây viết đúng cho 2-methylpropane?', ['CH₃CH(CH₃)CH₃', 'CH₃CH₂CH₂CH₃', 'CH₃C(CH₃)₃', '(CH₃)₂CH₂'], 0, 'Mạch chính 3 carbon có một nhánh –CH₃ gắn vào C giữa.', 'Biểu diễn cấu tạo'),
        q(13, 'Cặp chất nào sau đây thuộc cùng dãy đồng đẳng carboxylic acid no, đơn chức, mạch hở?', ['HCOOH và CH₃CH₂COOH', 'CH₃COOH và HCOOCH₃', 'CH₂=CHCOOH và CH₃COOH', 'C₂H₅OH và CH₃COOH'], 0, 'Formic acid và propanoic acid đều có công thức dạng CₙH₂ₙO₂ với nhóm –COOH.', 'Đồng đẳng'),
        q(13, 'Trong công thức khung phân tử của benzene (hình lục giác đều có vòng tròn hoặc 3 nét đôi xen kẽ), mỗi đỉnh của lục giác biểu diễn', ['Một nhóm CH', 'Một nguyên tử H', 'Một nhóm CH₃', 'Một nguyên tử O'], 0, 'Mỗi đỉnh C trong vòng benzene đã có 3 liên kết với hai C lân cận nên gắn thêm đúng 1 nguyên tử H (nhóm CH).', 'Công thức khung'),
        q(13, 'Để kiểm tra hai công thức cấu tạo có phải là đồng phân của nhau hay không, bước đầu tiên cần làm là', ['Kiểm tra xem hai chất có cùng công thức phân tử và khác cấu tạo hay không', 'Đo nhiệt độ nóng chảy của hai chất', 'Đếm số liên kết đơn C–H', 'So sánh mùi hương'], 0, 'Điều kiện cần và đủ để là đồng phân: cùng CTPT và khác cấu tạo (không trùng nhau).', 'Đồng phân')
      ],
      trueFalse: [
        tf(13, 'Xét các công thức cấu tạo của những hợp chất hữu cơ chứa 3 nguyên tử carbon sau: (1) CH₃–CH₂–CH₂–OH; (2) CH₃–CH(OH)–CH₃; (3) CH₃–O–CH₂–CH₃; (4) CH₃–CH₂–O–CH₃.', [
          '(1) và (2) là đồng phân vị trí nhóm chức.',
          '(1) và (3) là đồng phân loại nhóm chức.',
          '(3) và (4) là hai đồng phân khác nhau.',
          'Cả bốn công thức đều ứng với cùng một công thức phân tử C₃H₈O.'
        ], [true, true, false, true], [
          'Đúng: nhóm –OH ở vị trí C1 và C2.',
          'Đúng: (1) là alcohol, (3) là ether.',
          'Sai: (3) và (4) cùng là methoxyethane (chỉ viết lật ngược từ phải sang trái).',
          'Đúng: đều gồm 3 C, 8 H và 1 O.'
        ], 'Phân biệt đồng phân và cấu tạo trùng'),
        tf(13, 'Xét khái niệm đồng đẳng và công thức khung phân tử.', [
          'Các chất trong dãy đồng đẳng alkane có công thức phân tử chung là CₙH₂ₙ₊₂ (n ≥ 1).',
          'Methanol (CH₃OH) và methyl ether (CH₃OCH₃) là hai chất đồng đẳng vì hơn kém nhau 1 nhóm CH₂.',
          'Trong công thức khung phân tử, liên kết C=C được biểu diễn bằng hai vạch song song.',
          'Tính chất hóa học của các chất đồng phân khác loại nhóm chức thường khác nhau rõ rệt.'
        ], [true, false, true, true], [
          'Đúng: dãy đồng đẳng methane có công thức chung CₙH₂ₙ₊₂.',
          'Sai: CH₃OH là alcohol còn CH₃OCH₃ là ether, không tương tự nhau về nhóm chức.',
          'Đúng: liên kết đôi vẽ 2 gạch, liên kết ba vẽ 3 gạch.',
          'Đúng: ví dụ ethanol tác dụng được với Na giải phóng H₂ còn dimethyl ether thì không.'
        ], 'Đồng đẳng & Biểu diễn cấu tạo')
      ],
      shortAnswer: [
        short(13, 'Có bao nhiêu đồng phân cấu tạo là aldehyde (chứa nhóm –CHO) ứng với công thức phân tử C₄H₈O?', ['2'], '2', 'Gồm CH₃CH₂CH₂CHO (butanal) và (CH₃)₂CHCHO (2-methylpropanal).', 'Đếm đồng phân'),
        short(13, 'Cho các chất: CH₄, C₂H₄, C₃H₈, C₄H₆, C₅H₁₂, C₆H₆. Có bao nhiêu chất thuộc cùng dãy đồng đẳng với ethane (C₂H₆)?', ['3'], '3', 'Các alkane cùng dãy đồng đẳng với C₂H₆ là CH₄, C₃H₈ và C₅H₁₂.', 'Đồng đẳng'),
        short(13, 'Trong phân tử hợp chất có công thức khung hình vuông (cyclobutane, C₄H₈), tổng số nguyên tử hydrogen trong một phân tử là bao nhiêu?', ['8'], '8', 'Mỗi đỉnh của hình vuông là một nhóm –CH₂– nên có 4 × 2 = 8 nguyên tử H.', 'Công thức khung')
      ]
    }
  };

  Object.entries(v2).forEach(([number, extra]) => {
    const lesson = window.CHEM_LESSONS.lessons.find(item => item.number === Number(number));
    if (!lesson) return;
    lesson.questions.push(...extra.questions);
    lesson.trueFalse = [...(lesson.trueFalse || []), ...extra.trueFalse];
    lesson.shortAnswer = [...(lesson.shortAnswer || []), ...extra.shortAnswer];
  });
})();
