/* Ngân hàng mở rộng từ các dạng đề học kì I công khai; câu hỏi được viết lại và kiểm chứng. */
(function () {
  const q = (lesson, text, options, answer, explanation, topic) => ({ lesson, text, options, answer, explanation, topic });
  const tf = (lesson, text, statements, answers, explanations, topic) => ({ lesson, text, statements, answers, explanations, topic });
  const short = (lesson, text, accepted, answerLabel, explanation, topic) => ({ lesson, text, accepted, answerLabel, explanation, topic });

  const additions = {
    7: {
      questions: [
        q(7, 'Cấu hình electron lớp ngoài cùng của sulfur (Z = 16) là', ['3s²3p²', '3s²3p⁴', '3s²3p⁵', '3s¹3p⁵'], 1, 'Sulfur thuộc chu kì 3, nhóm 16 nên có lớp ngoài cùng 3s²3p⁴.', 'Cấu tạo nguyên tử'),
        q(7, 'Tập hợp các số oxi hóa thường gặp của sulfur là', ['−2, 0, +4, +6', '−1, +1, +3', '0, +2, +5', '−3, +3, +7'], 0, 'Bốn mức trọng tâm của sulfur ở lớp 11 là −2, 0, +4 và +6.', 'Số oxi hóa'),
        q(7, 'Phát biểu nào sai về sulfur?', ['Là chất rắn màu vàng', 'Không tan trong nước', 'Tan tốt hơn trong benzene', 'Chỉ có tính oxi hóa'], 3, 'Sulfur vừa có thể nhận electron vừa có thể nhường electron.', 'Sulfur'),
        q(7, 'Kim loại phản ứng với sulfur ngay ở nhiệt độ thường là', ['Fe', 'Al', 'Hg', 'Mg'], 2, 'Hg phản ứng với sulfur tạo HgS ngay ở điều kiện thường.', 'Sulfur'),
        q(7, 'Thuốc thử dùng để phân biệt CO₂ và SO₂ là', ['NaOH', 'Nước bromine', 'CaO', 'Ba(OH)₂'], 1, 'SO₂ làm mất màu nước bromine còn CO₂ không phản ứng theo cách này.', 'Nhận biết'),
        q(7, 'Trong công nghiệp, SO₂ chủ yếu được tạo bằng', ['Nhiệt phân Na₂SO₃', 'Đốt sulfur hoặc quặng sulfide', 'Điện phân H₂SO₄', 'Cho Cu tác dụng acid đặc'], 1, 'Đốt S và nung quặng sulfide là các tuyến sản xuất SO₂ công nghiệp.', 'Sản xuất SO₂'),
        q(7, 'SO₂ luôn thể hiện tính khử khi phản ứng với nhóm chất nào?', ['O₂, Br₂, KMnO₄', 'H₂S, Mg, NaOH', 'CaO, KOH, H₂S', 'H₂S, NaOH, H₂O'], 0, 'O₂, Br₂ và KMnO₄ đều oxi hóa S(+4) trong SO₂ lên +6.', 'Oxi hóa – khử'),
        q(7, 'Đốt hoàn toàn 3,2 g sulfur thu V lít SO₂ ở đkc (24,79 L mol⁻¹). V bằng', ['1,24 L', '2,48 L', '4,96 L', '7,44 L'], 1, 'n(S)=0,10 mol nên V(SO₂)=0,10×24,79≈2,48 L.', 'Bài toán sulfur')
      ],
      trueFalse: [
        tf(7, 'Xét cấu tạo và tính chất của sulfur.', ['Sulfur có cấu hình electron lớp ngoài cùng 3s²3p⁴.', 'Sulfur chỉ tồn tại trong tự nhiên dưới dạng hợp chất.', 'Trong Fe + S → FeS, sulfur là chất oxi hóa.', 'Trong S + O₂ → SO₂, sulfur là chất oxi hóa.'], [true, false, true, false], ['Đúng: sulfur thuộc nhóm 16.', 'Sai: sulfur còn tồn tại ở dạng đơn chất.', 'Đúng: S nhận electron, giảm từ 0 xuống −2.', 'Sai: S tăng từ 0 lên +4 nên là chất khử.'], 'Tổng hợp Bài 7'),
        tf(7, 'Xét tính chất và tác động của sulfur dioxide.', ['SO₂ là oxide acid.', 'SO₂ làm mất màu nước bromine do tính khử.', 'Trong SO₂ + 2H₂S → 3S + 2H₂O, SO₂ là chất khử.', 'SO₂ là một tác nhân gây mưa acid.'], [true, true, false, true], ['Đúng: SO₂ tác dụng với base tạo sulfite/bisulfite.', 'Đúng: S(+4) bị oxi hóa lên +6.', 'Sai: SO₂ bị khử từ +4 xuống 0 nên là chất oxi hóa.', 'Đúng: SO₂ bị oxi hóa và tạo acid trong khí quyển.'], 'Tổng hợp Bài 7')
      ],
      shortAnswer: [
        short(7, 'Đốt hoàn toàn 6,4 g S trong oxygen dư. Tính thể tích SO₂ ở đkc, làm tròn hai chữ số thập phân.', ['4.96', '4,96'], '4,96 L', 'n(S)=6,4/32=0,20 mol; V=0,20×24,79=4,958≈4,96 L.', 'Bài toán sulfur'),
        short(7, 'Cho các phản ứng S + O₂; Fe + S; Hg + S; S + 3F₂. Có bao nhiêu phản ứng sulfur là chất khử?', ['2'], '2', 'S bị oxi hóa khi phản ứng với O₂ và F₂, nên có 2 phản ứng sulfur là chất khử.', 'Oxi hóa – khử')
      ]
    },
    8: {
      questions: [
        q(8, 'Cho Fe vào H₂SO₄ loãng dư, sản phẩm là', ['Fe₂(SO₄)₃ và H₂', 'FeSO₄ và H₂', 'FeSO₄ và SO₂', 'Fe₂(SO₄)₃ và SO₂'], 1, 'Acid loãng thể hiện tính acid thông thường, tạo FeSO₄ và H₂.', 'Sulfuric acid loãng'),
        q(8, 'Dãy đều tác dụng với H₂SO₄ loãng là', ['Mg, ZnO, Ba(OH)₂, CaCO₃', 'Cu, ZnO, NaOH, NaCl', 'Ag, Fe(OH)₃, CO₂, Mg', 'Au, CaCO₃, CuO, BaSO₄'], 0, 'Bốn chất ở A phản ứng theo kiểu kim loại, oxide base, base và carbonate.', 'Tính acid'),
        q(8, 'Khí tạo ra khi H₂SO₄ đặc làm than hóa saccharose chủ yếu gồm', ['H₂ và CO₂', 'H₂S và SO₂', 'CO₂ và SO₂', 'SO₃ và O₂'], 2, 'Carbon mới sinh có thể bị H₂SO₄ đặc oxi hóa tạo CO₂, còn acid bị khử tạo SO₂.', 'Sulfuric acid đặc'),
        q(8, 'Sơ cứu đầu tiên khi H₂SO₄ bắn lên da là', ['Lau bằng khăn khô', 'Xối ngay nhiều nước sạch', 'Bôi NaOH đặc', 'Băng kín'], 1, 'Phải nhanh chóng pha loãng và cuốn acid khỏi da bằng nhiều nước.', 'An toàn hóa học'),
        q(8, 'Để nhận biết SO₄²⁻ khi mẫu có thể chứa CO₃²⁻, thao tác phù hợp là', ['Thêm BaCl₂ ngay', 'Acid hóa mẫu rồi thêm BaCl₂', 'Thêm NaOH', 'Thêm AgNO₃'], 1, 'Acid hóa loại nhiễu carbonate trước khi tạo BaSO₄.', 'Nhận biết sulfate'),
        q(8, 'Công thức của magnesium sulfate là', ['MgSO₃', 'Mg₂SO₄', 'MgSO₄', 'MgS'], 2, 'Mg²⁺ và SO₄²⁻ kết hợp theo tỉ lệ 1:1.', 'Muối sulfate'),
        q(8, 'Phản ứng nào thể hiện tính oxi hóa mạnh của H₂SO₄ đặc?', ['H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O', 'Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O', 'H₂SO₄ + BaCl₂ → BaSO₄ + 2HCl', 'H₂SO₄ + CaO → CaSO₄ + H₂O'], 1, 'Cu không đẩy H khỏi acid; S(+6) trong acid bị khử thành S(+4).', 'Oxi hóa – khử'),
        q(8, 'Từ 0,80 mol SO₃ hấp thụ hoàn toàn rồi pha loãng, lượng H₂SO₄ tối đa tạo thành là', ['0,40 mol', '0,80 mol', '1,60 mol', '2,40 mol'], 1, 'SO₃ + H₂O → H₂SO₄ theo tỉ lệ mol 1:1.', 'Sản xuất sulfuric acid')
      ],
      trueFalse: [
        tf(8, 'Xét an toàn và phản ứng của sulfuric acid.', ['Pha loãng bằng cách rót từ từ acid vào nước.', 'H₂SO₄ loãng tác dụng Cu giải phóng H₂.', 'H₂SO₄ đặc nguội làm thụ động Al, Fe, Cr.', 'Cu + H₂SO₄ đặc nóng tạo H₂.'], [true, false, true, false], ['Đúng: luôn cho acid vào nước.', 'Sai: Cu đứng sau H và không phản ứng với acid loãng.', 'Đúng: Al, Fe, Cr bị thụ động.', 'Sai: sản phẩm khử điển hình là SO₂.'], 'Tổng hợp Bài 8'),
        tf(8, 'Xét sản xuất sulfuric acid và nhận biết sulfate.', ['Oleum có công thức chung H₂SO₄·nSO₃.', 'Xúc tác chuyển SO₂ thành SO₃ là V₂O₅.', 'BaSO₄ là kết tủa trắng tan trong HCl.', 'Acid hóa trước khi thêm BaCl₂ giúp loại nhiễu carbonate.'], [true, true, false, true], ['Đúng: oleum là SO₃ hòa tan trong H₂SO₄.', 'Đúng: phương pháp tiếp xúc dùng V₂O₅.', 'Sai: BaSO₄ hầu như không tan trong HCl.', 'Đúng: carbonate bị loại dưới dạng CO₂.'], 'Tổng hợp Bài 8')
      ],
      shortAnswer: [
        short(8, 'Từ 1,60 tấn quặng chứa 90% FeS₂, hiệu suất toàn quá trình 80%, thu dung dịch H₂SO₄ 98%. Tính khối lượng dung dịch.', ['1.92', '1,92'], '1,92 tấn', 'm(FeS₂)=1,44 t; m(H₂SO₄)=1,44×196/120×0,80=1,8816 t; chia 0,98 được 1,92 t.', 'Hiệu suất sản xuất'),
        short(8, 'Hấp thụ hoàn toàn 0,25 mol SO₃ vào nước. Tính khối lượng H₂SO₄ tối đa.', ['24.5', '24,5'], '24,5 g', 'n(H₂SO₄)=0,25 mol nên m=0,25×98=24,5 g.', 'Sản xuất sulfuric acid')
      ]
    },
    10: {
      questions: [
        q(10, 'Chất nào không được xếp vào hợp chất hữu cơ?', ['CH₃COOH', 'C₂H₅NH₂', 'Na₂CO₃', 'CH₃Cl'], 2, 'Muối carbonate là ngoại lệ thuộc nhóm hợp chất carbon vô cơ.', 'Phân loại hợp chất hữu cơ'),
        q(10, 'Dãy gồm đúng một hydrocarbon và hai dẫn xuất hydrocarbon là', ['CH₄, C₂H₄, C₂H₂', 'CH₄, CH₃Cl, C₂H₅OH', 'CO₂, CH₃OH, C₂H₆', 'CaCO₃, CH₄, CH₃NH₂'], 1, 'CH₄ là hydrocarbon; CH₃Cl và C₂H₅OH là dẫn xuất.', 'Hydrocarbon và dẫn xuất'),
        q(10, 'Hợp chất CH₃CHO chứa nhóm chức', ['–COOH', '–CHO', '–OH', '–COO–'], 1, 'CH₃CHO chứa nhóm aldehyde –CHO.', 'Nhóm chức'),
        q(10, 'Hợp chất CH₃COCH₃ thuộc loại', ['Ketone', 'Aldehyde', 'Ester', 'Alcohol'], 0, 'Nhóm carbonyl nằm giữa hai gốc carbon nên đây là ketone.', 'Nhóm chức'),
        q(10, 'Phổ IR của X có peak mạnh gần 1715 cm⁻¹ và không có dải O–H rộng. X phù hợp nhất là', ['CH₃COCH₃', 'C₂H₅OH', 'CH₃COOH', 'H₂O'], 0, 'Peak 1715 cm⁻¹ phù hợp C=O ketone; không có O–H loại alcohol/acid.', 'Phổ IR'),
        q(10, 'Phổ IR có dải rất rộng 2500–3300 cm⁻¹ cùng peak C=O gần 1700 cm⁻¹ thường gợi ý nhóm', ['Amino', 'Carboxyl', 'Ether', 'Halogen'], 1, 'Carboxylic acid có cả O–H rất rộng và C=O.', 'Phổ IR'),
        q(10, 'Nhóm chức quyết định chủ yếu điều gì của hợp chất hữu cơ?', ['Số proton', 'Phản ứng hóa học đặc trưng', 'Số neutron', 'Trạng thái hạt nhân'], 1, 'Nhóm chức là tâm phản ứng đặc trưng.', 'Nhóm chức'),
        q(10, 'Có bao nhiêu dẫn xuất hydrocarbon trong dãy CH₄, C₂H₄, CH₃OH, CH₃Cl, CH₃NH₂, C₆H₆?', ['2', '3', '4', '5'], 1, 'CH₃OH, CH₃Cl và CH₃NH₂ là ba dẫn xuất.', 'Phân loại')
      ],
      trueFalse: [
        tf(10, 'Xét hợp chất hữu cơ và các phương pháp phổ.', ['Mọi hợp chất chứa carbon đều là hữu cơ.', 'Hydrocarbon chỉ chứa C và H.', 'Peak IR giúp nhận diện liên kết hoặc nhóm chức.', 'Peak IR cho trực tiếp phân tử khối.'], [false, true, true, false], ['Sai: CO, CO₂, carbonate… là ngoại lệ.', 'Đúng: đó là định nghĩa hydrocarbon.', 'Đúng: IR phản ánh dao động liên kết.', 'Sai: MS mới hỗ trợ suy ra phân tử khối.'], 'Tổng hợp Bài 10')
      ],
      shortAnswer: [
        short(10, 'Dãy CH₄, CH₃CHO, C₂H₅OH, C₂H₄, CH₃COOH, C₂H₂ có bao nhiêu dẫn xuất hydrocarbon?', ['3'], '3', 'CH₃CHO, C₂H₅OH và CH₃COOH là dẫn xuất.', 'Phân loại'),
        short(10, 'Một phổ IR có đồng thời dải O–H rất rộng và peak C=O. Trong alcohol, aldehyde, ketone, carboxylic acid có bao nhiêu loại phù hợp cả hai dấu hiệu?', ['1'], '1', 'Chỉ carboxylic acid đồng thời có O–H rất rộng và C=O.', 'Phổ IR')
      ]
    },
    11: {
      questions: [
        q(11, 'Muốn tách lượng nhỏ các chất hữu cơ khó tách khỏi nhau, phương pháp phù hợp là', ['Lọc', 'Sắc kí cột', 'Dùng nam châm', 'Cô cạn'], 1, 'Sắc kí cột tách dựa trên mức hấp phụ hoặc phân bố khác nhau.', 'Sắc kí cột'),
        q(11, 'Trong sắc kí cột, chất giữ cố định trong cột gọi là', ['Pha động', 'Pha tĩnh', 'Dung dịch chuẩn', 'Chất chỉ thị'], 1, 'Pha tĩnh hấp phụ các cấu tử ở mức độ khác nhau.', 'Sắc kí cột'),
        q(11, 'Hỗn hợp hexane (69 °C) và heptane (98 °C) tan lẫn hoàn toàn nên tách bằng', ['Chưng cất', 'Phễu chiết', 'Lọc', 'Kết tinh'], 0, 'Hai chất lỏng tan lẫn có nhiệt độ sôi khác nhau.', 'Chưng cất'),
        q(11, 'Tách tinh dầu không tan trong nước và dễ bay hơi theo hơi nước dùng', ['Kết tinh', 'Chưng cất lôi cuốn hơi nước', 'Lọc', 'Cô cạn'], 1, 'Đây là ứng dụng điển hình của chưng cất lôi cuốn hơi nước.', 'Chưng cất'),
        q(11, 'Trong chiết lỏng–lỏng, thao tác giúp cân bằng áp suất trong phễu là', ['Mở khóa xả khí định kì khi lắc', 'Đun kín phễu', 'Bịt khóa bằng keo', 'Không bao giờ xả khí'], 0, 'Phải xả khí định kì để tránh tăng áp trong phễu chiết.', 'Chiết'),
        q(11, 'Dung môi tốt cho kết tinh lại cần', ['Hòa tan tốt cả nóng lẫn lạnh', 'Hòa tan tốt khi nóng, kém khi lạnh', 'Không hòa tan ở mọi nhiệt độ', 'Phản ứng với chất cần tinh chế'], 1, 'Chênh lệch độ tan theo nhiệt độ giúp tạo tinh thể khi nguội.', 'Kết tinh'),
        q(11, 'Một chất hữu cơ tan tốt trong ether, ít tan trong nước; ether nhẹ hơn nước. Sau chiết, lớp ether nằm', ['Dưới', 'Trên', 'Giữa', 'Không tách lớp'], 1, 'Lớp có khối lượng riêng nhỏ hơn nằm trên.', 'Chiết'),
        q(11, 'Tách sắc tố thực vật thành các dải khác nhau trên cột là do các chất', ['Có mức hấp phụ/phân bố khác nhau', 'Có cùng nhiệt độ sôi', 'Đều kết tinh cùng lúc', 'Đều không tan'], 0, 'Tương tác khác nhau với pha tĩnh và pha động tạo tốc độ di chuyển khác nhau.', 'Sắc kí cột')
      ],
      trueFalse: [
        tf(11, 'Xét các phương pháp tách và tinh chế hợp chất hữu cơ.', ['Chưng cất dựa vào nhiệt độ sôi.', 'Chiết lỏng–lỏng cần hai dung môi trộn lẫn hoàn toàn.', 'Kết tinh dựa vào độ tan và sự thay đổi độ tan theo nhiệt độ.', 'Sắc kí cột có pha tĩnh và pha động.'], [true, false, true, true], ['Đúng: cấu tử dễ bay hơi hơn được làm giàu trong hơi.', 'Sai: hai pha phải không trộn lẫn.', 'Đúng: chất kết tinh khi độ tan giảm.', 'Đúng: khác biệt tương tác với hai pha làm các chất di chuyển khác nhau.'], 'Tổng hợp Bài 11')
      ],
      shortAnswer: [
        short(11, 'Trong bốn tình huống: nấu rượu, ngâm dược liệu bằng ethanol, tách hai lớp dầu–nước, làm tinh khiết muối rắn bằng hòa tan nóng–làm nguội, có bao nhiêu tình huống dùng phương pháp chiết?', ['2'], '2', 'Ngâm dược liệu là chiết lỏng–rắn; tách chất giữa hai lớp là chiết lỏng–lỏng.', 'Chọn phương pháp'),
        short(11, 'Trong chưng cất, chiết, kết tinh, sắc kí cột, có bao nhiêu phương pháp không lấy nhiệt độ sôi làm nguyên tắc chính?', ['3'], '3', 'Chiết, kết tinh và sắc kí cột không lấy nhiệt độ sôi làm nguyên tắc chính.', 'So sánh phương pháp')
      ]
    },
    12: {
      questions: [
        q(12, 'CTĐGN của C₄H₈O₂ là', ['C₂H₄O', 'CH₂O', 'C₄H₈O₂', 'C₂H₈O'], 0, 'Chia các chỉ số cho 2 được C₂H₄O.', 'CTĐGN'),
        q(12, 'Chất có CTĐGN C₂H₄O và M = 88. CTPT là', ['C₂H₄O', 'C₄H₈O₂', 'C₆H₁₂O₃', 'CH₂O'], 1, 'M(C₂H₄O)=44 nên n=2.', 'CTPT'),
        q(12, 'Hợp chất chứa 52,17% C; 13,04% H; còn lại O có CTĐGN là', ['CH₃O', 'C₂H₆O', 'C₂H₄O', 'CH₂O'], 1, 'Tỉ lệ 52,17/12 : 13,04 : 34,79/16 ≈ 2:6:1.', 'Phân tích nguyên tố'),
        q(12, 'Một chất có CTĐGN CH và peak ion phân tử m/z = 78. CTPT là', ['CH', 'C₂H₂', 'C₆H₆', 'C₃H₃'], 2, 'M(CH)=13, n=78/13=6.', 'MS và CTPT'),
        q(12, 'Trên phổ MS, peak cao nhất về cường độ gọi là', ['Ion phân tử bắt buộc', 'Base peak', 'Peak dung môi', 'Peak IR'], 1, 'Base peak có cường độ tương đối 100%.', 'Phổ MS'),
        q(12, 'Nếu n = M/M(CTĐGN) không phải số nguyên dương, cần', ['Làm tròn tùy ý', 'Kiểm tra lại dữ kiện và tỉ lệ', 'Giữ n thập phân', 'Bỏ nguyên tố O'], 1, 'CTPT phải là bội nguyên dương của CTĐGN.', 'Quy trình lập CTPT'),
        q(12, 'Hợp chất có 40% C, 6,67% H, 53,33% O và M=90. CTPT là', ['CH₂O', 'C₂H₄O₂', 'C₃H₆O₃', 'C₆H₁₂O₆'], 2, 'CTĐGN CH₂O có M=30; n=3.', 'CTPT từ phần trăm'),
        q(12, 'Acetone có 62,07% C, 10,34% H, 27,59% O và M=58. CTPT là', ['C₂H₆O', 'C₃H₆O', 'C₃H₈O', 'C₂H₂O₂'], 1, 'Tỉ lệ mol 3:6:1 và M đúng bằng 58.', 'CTPT từ phần trăm')
      ],
      trueFalse: [
        tf(12, 'Xét công thức đơn giản nhất, công thức phân tử và phổ MS.', ['CTĐGN luôn cho số nguyên tử thật trong phân tử.', 'CTPT=(CTĐGN)ₙ với n nguyên dương.', 'Base peak luôn là ion phân tử.', 'm/z của [M]⁺ giúp suy ra phân tử khối trong bài đơn giản.'], [false, true, false, true], ['Sai: CTĐGN chỉ cho tỉ lệ tối giản.', 'Đúng: mọi chỉ số được nhân cùng n.', 'Sai: base peak được xác định theo cường độ.', 'Đúng: với z=1, m/z của ion phân tử cho M.'], 'Tổng hợp Bài 12')
      ],
      shortAnswer: [
        short(12, 'Chất có CTĐGN CH₂O và M=150. Hệ số n bằng bao nhiêu?', ['5'], '5', 'M(CH₂O)=30 nên n=150/30=5.', 'Hệ số n'),
        short(12, 'Hợp chất C₄H₈O₂ có tổng số nguyên tử trong một phân tử là bao nhiêu?', ['14'], '14', 'Tổng số nguyên tử là 4+8+2=14.', 'Đọc CTPT')
      ]
    },
    13: {
      questions: [
        q(13, 'Số đồng phân cấu tạo mạch hở của C₃H₈O là', ['1', '2', '3', '4'], 2, 'Có propan-1-ol, propan-2-ol và methoxyethane.', 'Đồng phân'),
        q(13, 'Propan-1-ol và propan-2-ol là đồng phân về', ['Mạch carbon', 'Vị trí nhóm chức', 'Loại nhóm chức', 'Đồng đẳng'], 1, 'Vị trí nhóm –OH khác nhau trên cùng khung carbon.', 'Đồng phân vị trí'),
        q(13, 'Propan-1-ol và methoxyethane là đồng phân về', ['Loại nhóm chức', 'Vị trí liên kết đôi', 'Đồng đẳng', 'Đồng vị'], 0, 'Một chất là alcohol, chất kia là ether.', 'Đồng phân nhóm chức'),
        q(13, 'Cặp có cùng CTPT nhưng không phải cùng chất là', ['CH₃CH₂OH và CH₃OCH₃', 'CH₄ và C₂H₆', 'C₂H₄ và C₃H₆', 'CH₃OH và C₂H₅OH'], 0, 'Hai chất cùng C₂H₆O nhưng có cấu tạo khác.', 'Đồng phân'),
        q(13, 'Cặp nào không phải đồng đẳng?', ['CH₄ và C₂H₆', 'C₂H₅OH và C₃H₇OH', 'C₂H₄ và C₃H₆', 'C₂H₅OH và CH₃OCH₃'], 3, 'Hai chất ở D khác loại nhóm chức và còn có cùng CTPT.', 'Đồng đẳng'),
        q(13, 'Phát biểu đúng về công thức khung là', ['Đầu mút và điểm gấp biểu diễn C', 'Mọi H gắn C đều phải viết', 'Không biểu diễn liên kết bội', 'Mỗi đoạn thẳng là một H'], 0, 'C và H gắn C thường được lược bỏ trong công thức khung.', 'Biểu diễn cấu tạo'),
        q(13, 'Ethanol và dimethyl ether có tính chất khác nhau vì', ['CTPT khác', 'Cấu tạo và nhóm chức khác', 'Số C khác', 'Phân tử khối khác'], 1, 'Tính chất phụ thuộc cấu tạo, dù cả hai cùng CTPT C₂H₆O.', 'Thuyết cấu tạo'),
        q(13, 'Dãy đồng đẳng alcohol no, đơn chức, mạch hở có công thức chung', ['CₙH₂ₙ₊₂', 'CₙH₂ₙ₊₁OH', 'CₙH₂ₙ', 'CₙH₂ₙ₋₂'], 1, 'Các chất cùng nhóm –OH và hơn kém nhau CH₂.', 'Đồng đẳng')
      ],
      trueFalse: [
        tf(13, 'Xét cấu tạo, đồng phân và đồng đẳng.', ['Carbon thường có hóa trị IV.', 'Cùng phân tử khối thì chắc chắn là đồng phân.', 'Đồng phân có cùng CTPT nhưng cấu tạo khác.', 'Hai chất đồng đẳng có cấu tạo tương tự và hơn kém nhau CH₂.'], [true, false, true, true], ['Đúng: carbon tạo bốn liên kết.', 'Sai: cùng M chưa đủ kết luận cùng CTPT.', 'Đúng: đây là định nghĩa đồng phân.', 'Đúng: đây là đặc điểm dãy đồng đẳng.'], 'Tổng hợp Bài 13')
      ],
      shortAnswer: [
        short(13, 'Có bao nhiêu đồng phân cấu tạo mạch hở ứng với C₃H₈O?', ['3'], '3', 'Gồm hai alcohol và một ether.', 'Đếm đồng phân'),
        short(13, 'Trong các cặp (1) CH₃CH₂OH/CH₃OCH₃; (2) CH₄/C₂H₆; (3) CH₃CH₂CH₂OH/CH₃CH(OH)CH₃; (4) C₂H₄/C₃H₆, có bao nhiêu cặp đồng phân?', ['2'], '2', 'Các cặp (1) và (3) cùng CTPT nhưng khác cấu tạo.', 'Phân loại quan hệ')
      ]
    }
  };

  const methods = {
    7: [
      { cue: 'Thấy nhiều phản ứng của S hoặc SO₂', title: 'Xác định vai trò oxi hóa – khử', steps: ['Ghi số oxi hóa của S trước và sau phản ứng.', 'Số oxi hóa tăng: chất khử; giảm: chất oxi hóa.', 'Nếu không đổi số oxi hóa, đó không phải vai trò oxi hóa – khử.'], check: 'SO₂ có S(+4): lên +6 khi gặp Br₂/O₂; xuống 0 khi gặp H₂S.', trap: 'Không gán SO₂ một vai trò cố định trong mọi phản ứng.' },
      { cue: 'Cần phân biệt SO₂ với khí khác', title: 'Chọn thuốc thử nhận biết', steps: ['Liệt kê tính chất riêng của từng khí.', 'Ưu tiên phản ứng có tín hiệu rõ: mất màu, kết tủa hoặc mùi.', 'Kiểm tra thuốc thử có phản ứng với cả hai khí hay không.'], check: 'Nước bromine mất màu với SO₂ nhưng không với CO₂.', trap: 'NaOH hấp thụ cả CO₂ và SO₂ nên không phân biệt trực tiếp.' },
      { cue: 'Đốt sulfur, tính khí SO₂', title: 'Bài toán theo tỉ lệ mol', steps: ['Đổi m(S) ra mol.', 'Dùng n(SO₂)=n(S) khi đốt hoàn toàn.', 'Đổi mol khí theo thể tích mol đề cho.'], check: 'Khối lượng tăng/giảm phải phù hợp tỉ lệ 32 g S → 1 mol SO₂.', trap: 'Dùng nhầm 22,4 L khi đề cho đkc 24,79 L mol⁻¹.' }
    ],
    8: [
      { cue: 'Đề có từ loãng/đặc/nóng/nguội', title: 'Chọn chế độ phản ứng của H₂SO₄', steps: ['Khoanh điều kiện của acid.', 'Loãng: xét tính acid và dãy hoạt động.', 'Đặc nóng: xét tính oxi hóa; đặc nguội: kiểm tra Al–Fe–Cr thụ động.'], check: 'Cu không cho H₂ với acid; Cu + H₂SO₄ đặc nóng thường tạo SO₂.', trap: 'Áp dụng dãy hoạt động kim loại cho acid đặc nóng.' },
      { cue: 'Nhận biết ion sulfate', title: 'Loại nhiễu rồi tạo BaSO₄', steps: ['Nếu có carbonate/sulfite, acid hóa mẫu.', 'Thêm dung dịch cung cấp Ba²⁺.', 'Kết tủa trắng bền trong acid gợi ý BaSO₄.'], check: 'Phương trình ion: Ba²⁺ + SO₄²⁻ → BaSO₄↓.', trap: 'Thêm BaCl₂ ngay khi mẫu có CO₃²⁻ gây kết tủa nhiễu.' },
      { cue: 'Quặng, độ tinh khiết, hiệu suất, nồng độ', title: 'Bài toán sản xuất H₂SO₄', steps: ['Tính lượng nguyên liệu tinh khiết.', 'Đổi theo tỉ lệ S→H₂SO₄ hoặc FeS₂→2H₂SO₄.', 'Nhân hiệu suất, rồi chia phần khối lượng để ra dung dịch.'], check: 'Khối lượng dung dịch phải lớn hơn khối lượng H₂SO₄ nguyên chất.', trap: 'Nhân 98% thay vì chia 0,98 ở bước đổi sang dung dịch.' }
    ],
    10: [
      { cue: 'Danh sách chất cần phân loại', title: 'Hydrocarbon hay dẫn xuất', steps: ['Loại các hợp chất carbon vô cơ ngoại lệ.', 'Chỉ C và H: hydrocarbon.', 'Có O, N, halogen…: dẫn xuất hydrocarbon.'], check: 'CH₃Cl là dẫn xuất; CO₂ không phải hợp chất hữu cơ.', trap: 'Coi mọi chất chứa carbon là hữu cơ.' },
      { cue: 'Công thức có nhóm nguyên tử đặc trưng', title: 'Nhận diện nhóm chức', steps: ['Tìm phần không thuộc khung C–H.', 'So với nhóm –OH, –CHO, >C=O, –COOH, –COO–, –NH₂.', 'Dự đoán loại hợp chất và phản ứng đặc trưng.'], check: '–COOH chứa cả O–H và C=O.', trap: 'Nhầm aldehyde –CHO với carboxyl –COOH.' },
      { cue: 'Đề cho peak hoặc vùng số sóng', title: 'Đọc nhanh phổ IR', steps: ['Tìm dải O–H/N–H rộng trước.', 'Tìm peak C=O mạnh gần vùng 1700 cm⁻¹.', 'Ghép dấu hiệu để phân biệt alcohol, acid, aldehyde, ketone.'], check: 'IR tìm liên kết/nhóm chức; MS tìm phân tử khối.', trap: 'Dùng peak IR để kết luận trực tiếp M.' }
    ],
    11: [
      { cue: 'Câu hỏi chọn phương pháp tách', title: 'Cây quyết định bốn phương pháp', steps: ['Khác nhiệt độ sôi: chưng cất.', 'Hai pha không trộn: chiết.', 'Độ tan đổi theo nhiệt: kết tinh; lượng nhỏ khó tách: sắc kí cột.'], check: 'Nêu được tính chất vật lí làm cơ sở trước khi chọn.', trap: 'Chọn theo tên dụng cụ thay vì tính chất hỗn hợp.' },
      { cue: 'Phễu chiết và hai lớp', title: 'Xác định lớp và thao tác chiết', steps: ['So khối lượng riêng để xác định lớp trên/dưới.', 'Lắc nhẹ và xả khí định kì.', 'Tách từng lớp, chiết lặp nếu cần.'], check: 'Lớp nhẹ hơn ở trên; lớp hữu cơ không phải lúc nào cũng ở trên.', trap: 'Không xả khí làm tăng áp trong phễu.' },
      { cue: 'Sắc tố hoặc hỗn hợp lượng nhỏ', title: 'Sắc kí cột', steps: ['Xác định pha tĩnh và pha động.', 'So mức hấp phụ/phân bố của các cấu tử.', 'Cấu tử tương tác yếu hơn với pha tĩnh đi nhanh hơn.'], check: 'Tách được các dải khác nhau trên cột.', trap: 'Nhầm pha tĩnh với dung môi đang chảy.' }
    ],
    12: [
      { cue: 'Cho % khối lượng và M', title: 'Từ phần trăm đến CTPT', steps: ['Chia % mỗi nguyên tố cho nguyên tử khối.', 'Rút tỉ lệ nguyên nhỏ nhất để có CTĐGN.', 'Tính n=M/M(CTĐGN), rồi nhân toàn bộ chỉ số.'], check: 'n phải là số nguyên dương và M tính lại phải khớp.', trap: 'Lấy phần trăm làm chỉ số hoặc làm tròn n tùy ý.' },
      { cue: 'Cho phổ MS', title: 'Phân biệt ion phân tử và base peak', steps: ['Tìm peak được gán [M]⁺ hoặc peak m/z lớn nhất phù hợp.', 'Dùng m/z của [M]⁺ để suy ra M khi z=1.', 'Không dùng cường độ lớn nhất nếu đó chỉ là base peak.'], check: 'Base peak nói về cường độ; ion phân tử nói về phân tử khối.', trap: 'Đồng nhất base peak với [M]⁺.' },
      { cue: 'Hỏi tổng nguyên tử hoặc hệ số n', title: 'Đọc và kiểm CTPT', steps: ['Tính n từ tỉ số phân tử khối nếu cần.', 'Viết đủ chỉ số sau khi nhân.', 'Cộng các chỉ số khi hỏi tổng số nguyên tử.'], check: 'C₄H₈O₂ có 14 nguyên tử.', trap: 'Quên nhân mọi chỉ số với n.' }
    ],
    13: [
      { cue: 'Hỏi đồng phân hay đồng đẳng', title: 'So quan hệ theo đúng thứ tự', steps: ['So CTPT trước.', 'Cùng CTPT, khác cấu tạo: đồng phân.', 'Khác CTPT, cùng họ và hơn kém CH₂: đồng đẳng.'], check: 'Cùng M chưa đủ; phải cùng CTPT mới là đồng phân.', trap: 'Chỉ thấy hơn kém CH₂ rồi kết luận đồng đẳng.' },
      { cue: 'Đếm đồng phân cấu tạo', title: 'Liệt kê có hệ thống', steps: ['Vẽ các khung carbon khác nhau.', 'Đặt nhóm chức hoặc liên kết bội vào các vị trí không tương đương.', 'Xét thêm đồng phân nhóm chức rồi loại cấu tạo trùng.'], check: 'C₃H₈O có 2 alcohol và 1 ether.', trap: 'Đếm lại cùng một cấu tạo do đánh số mạch từ hai đầu.' },
      { cue: 'Đọc công thức khung', title: 'Khôi phục nguyên tử bị lược', steps: ['Mỗi đầu mút và điểm gấp là một carbon.', 'Giữ nguyên liên kết đơn/đôi/ba đã vẽ.', 'Bổ sung H để mỗi carbon đủ hóa trị IV.'], check: 'Tính lại số liên kết quanh mỗi carbon.', trap: 'Bỏ sót carbon ở đầu đoạn thẳng.' }
    ]
  };

  Object.entries(additions).forEach(([number, extra]) => {
    const lesson = window.CHEM_LESSONS.lessons.find(item => item.number === Number(number));
    lesson.questions.push(...extra.questions);
    lesson.trueFalse = extra.trueFalse;
    lesson.shortAnswer = extra.shortAnswer;
    lesson.methods = methods[number];
  });

  const lesson11 = window.CHEM_LESSONS.lessons.find(item => item.number === 11);
  lesson11.summary = 'Chọn đúng phương pháp dựa trên tính chất vật lí: nhiệt độ sôi cho chưng cất, sự phân bố giữa hai pha cho chiết, độ tan cho kết tinh và mức hấp phụ/phân bố cho sắc kí cột.';
  lesson11.concepts.push({ term: 'Sắc kí cột', definition: 'Tách lượng nhỏ hỗn hợp nhờ mức độ hấp phụ hoặc phân bố khác nhau giữa pha tĩnh và pha động.' });
  lesson11.theory.push({ title: 'Sắc kí cột', points: ['Pha tĩnh được giữ trong cột; pha động chảy qua cột.', 'Cấu tử tương tác yếu hơn với pha tĩnh thường di chuyển nhanh hơn.', 'Phù hợp tách lượng nhỏ hỗn hợp hữu cơ khó tách bằng phương pháp thông thường.'] });
  lesson11.tips.push('“Khó tách, lượng nhỏ → sắc kí cột.”');
  lesson11.pitfalls.push('Không nhầm pha động là chất được giữ cố định trong cột.');
  lesson11.sources.push({ title: 'Đề cương học kì I – Violet', url: 'https://dethi.violet.vn/present/de-thi-hoc-ki-1-14629965.html' });

  window.CHEM_STUDY_GUIDE = {
    principles: [
      { number: '01', title: 'Truy hồi trước, đọc lại sau', description: 'Tự nói hoặc viết điều nhớ được trước khi mở lý thuyết.', actions: ['Che phần đáp án trong 2–3 phút.', 'Viết phương trình hoặc quy trình từ trí nhớ.', 'Mở bài, sửa bằng màu khác và đọc lý do sai.'] },
      { number: '02', title: 'Xen kẽ dạng bài', description: 'Trộn ngắn các bài để luyện nhận dạng, thay vì làm một dạng quá lâu.', actions: ['Làm 3 câu Bài 7–8, rồi chuyển sang 2 câu Bài 12–13.', 'Trước khi giải, ghi tên dạng bài.', 'Nếu chọn sai phương pháp, ghi lỗi “nhận dạng” thay vì chỉ ghi đáp án.'] },
      { number: '03', title: 'Sổ lỗi 1–3–7', description: 'Mỗi lỗi phải có lịch làm lại, không chỉ đọc lời giải một lần.', actions: ['Ghi bốn cột: câu – lỗi – quy tắc đúng – ngày làm lại.', 'Làm lại sau 1 ngày, 3 ngày và 7 ngày.', 'Chỉ đánh dấu đã sửa khi giải được mà không nhìn gợi ý.'] },
      { number: '04', title: 'Nhớ phương trình hai chiều', description: 'Học theo chất đầu, điều kiện và dấu hiệu quan sát.', actions: ['Nhìn chất đầu và tự viết sản phẩm.', 'Nhìn sản phẩm và tự nêu điều kiện/chất phản ứng.', 'Gắn mỗi phương trình với số oxi hóa hoặc hiện tượng.'] }
    ],
    quickWins: [
      { lesson: 7, title: 'Đặt số oxi hóa lên S', method: 'Tăng số oxi hóa → chất khử; giảm → chất oxi hóa. SO₂ có S(+4) nên có thể đi cả hai chiều.' },
      { lesson: 8, title: 'Khoanh điều kiện acid', method: 'Loãng xét tính acid; đặc nóng xét oxi hóa; đặc nguội nhớ Al–Fe–Cr thụ động.' },
      { lesson: 10, title: 'IR tìm liên kết', method: 'Tìm dải O–H/N–H và peak C=O; không dùng IR để đọc trực tiếp phân tử khối.' },
      { lesson: 11, title: 'Sôi–pha–tan–hấp phụ', method: 'Khác sôi: chưng; hai pha: chiết; tan đổi theo nhiệt: kết tinh; lượng nhỏ khó tách: sắc kí.' },
      { lesson: 12, title: 'Chia A – rút gọn – nhân n', method: 'Tìm CTĐGN trước, rồi dùng M hoặc [M]⁺ để tìm n và kiểm tra n nguyên.' },
      { lesson: 13, title: 'So CTPT trước', method: 'Cùng CTPT khác nối là đồng phân; khác CTPT, cùng họ và hơn kém CH₂ mới là đồng đẳng.' }
    ],
    schedule: [
      { day: 'Ngày 1', focus: 'Bài 7–8', task: 'Trục số oxi hóa S; 12 câu; lập sổ lỗi.' },
      { day: 'Ngày 2', focus: 'Bài 10–11', task: 'Nhóm chức, IR, cây chọn 4 phương pháp tách.' },
      { day: 'Ngày 3', focus: 'Bài 12–13', task: 'Một bài CTPT; đọc công thức khung; phân loại quan hệ.' },
      { day: 'Ngày 4', focus: 'Làm lại lỗi 1', task: 'Truy hồi Bài 7–8; thêm một bài hiệu suất.' },
      { day: 'Ngày 5', focus: 'Làm lại lỗi 2–3', task: 'Trộn 18 câu không báo trước bài.' },
      { day: 'Ngày 6', focus: 'Đề đủ 50 phút', task: 'Phân lỗi: kiến thức, dạng, tính, đọc, thời gian.' },
      { day: 'Ngày 7', focus: 'Chốt ba ưu tiên', task: 'Không học mới; làm đề ngắn 12 câu cân bằng.' }
    ],
    examChecklist: [
      'Đã trả lời mọi câu chưa?',
      'Câu H₂SO₄ đã đọc đúng loãng/đặc/nóng/nguội chưa?',
      'Câu SO₂ đã xác định chiều đổi số oxi hóa chưa?',
      'Có nhầm IR với MS không?',
      'Bài CTPT đã chia phần trăm cho nguyên tử khối và kiểm tra n nguyên chưa?',
      'Đồng phân có cùng CTPT thật không; đồng đẳng có cùng loại cấu tạo thật không?',
      'Đơn vị, hiệu suất và nồng độ phần trăm đã xử lí đúng chưa?'
    ],
    sources: [
      { title: 'Dunlosky et al. — Effective learning techniques', url: 'https://doi.org/10.1177/1529100612453266' },
      { title: 'Karpicke & Roediger — Retrieval practice', url: 'https://doi.org/10.1126/science.1152408' },
      { title: 'Cepeda et al. — Distributed practice', url: 'https://doi.org/10.1037/0033-2909.132.3.354' },
      { title: 'Rohrer & Taylor — Interleaving', url: 'https://doi.org/10.1007/s11251-007-9015-8' }
    ]
  };
})();
