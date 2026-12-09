/* Sáu bài trọng tâm Hóa 11 Kết nối tri thức: kiến thức và ngân hàng câu hỏi theo bài. */
(function () {
  const q = (lesson, text, options, answer, explanation, topic) => ({ lesson, text, options, answer, explanation, topic });
  const vj = number => `https://vietjack.com/hoa-hoc-11-kn/ly-thuyet-bai-${number}`;

  const lessons = [
    {
      number: 7,
      title: 'Sulfur và sulfur dioxide',
      kicker: 'Đơn chất · oxide · oxi hóa – khử',
      summary: 'Nắm dạng tồn tại của sulfur, tính chất vật lí và hóa học của S; hiểu SO₂ vừa có tính oxi hóa vừa có tính khử, đồng thời liên hệ ô nhiễm không khí và mưa acid.',
      concepts: [
        { term: 'Dạng thù hình', definition: 'Những dạng đơn chất khác nhau của cùng một nguyên tố; sulfur thường gặp sulfur tà phương và sulfur đơn tà.' },
        { term: 'Sulfur dioxide', definition: 'Oxide acid SO₂, khí không màu, mùi hắc, tan trong nước và độc.' },
        { term: 'Tính oxi hóa của SO₂', definition: 'S(+4) nhận electron và giảm số oxi hóa, điển hình khi phản ứng với H₂S.' },
        { term: 'Tính khử của SO₂', definition: 'S(+4) nhường electron và tăng lên +6, làm mất màu nước bromine hoặc KMnO₄.' }
      ],
      theory: [
        { title: 'Sulfur trong tự nhiên', points: ['Tồn tại ở dạng đơn chất và hợp chất như sulfide, sulfate.', 'Phân tử sulfur ở điều kiện thường thường là vòng S₈.', 'Sulfur là chất rắn màu vàng, không tan trong nước, tan tốt hơn trong một số dung môi hữu cơ.'] },
        { title: 'Tính chất hóa học của sulfur', points: ['Tác dụng kim loại và H₂: sulfur thường nhận electron, thể hiện tính oxi hóa.', 'Tác dụng O₂ hoặc F₂: sulfur nhường electron, thể hiện tính khử.', 'Sulfur có nhiều số oxi hóa: −2, 0, +4, +6.'] },
        { title: 'Tính chất của SO₂', points: ['Là oxide acid: tác dụng với nước và base.', 'Vừa oxi hóa vừa khử do sulfur đang ở mức trung gian +4.', 'Có thể tẩy màu, sát khuẩn trong giới hạn cho phép nhưng là khí độc.'] },
        { title: 'Môi trường', points: ['SO₂ phát sinh từ đốt nhiên liệu chứa sulfur và hoạt động núi lửa.', 'Trong khí quyển, SO₂ bị oxi hóa và tạo acid, góp phần gây mưa acid.', 'Giảm phát thải bằng nhiên liệu sạch và xử lí khí thải bằng chất hấp thụ phù hợp.'] }
      ],
      equations: [
        { formula: 'Fe + S → FeS', note: 'S: 0 → −2, sulfur là chất oxi hóa.' },
        { formula: 'S + O₂ → SO₂', note: 'S: 0 → +4, sulfur là chất khử.' },
        { formula: 'SO₂ + 2H₂S → 3S + 2H₂O', note: 'SO₂ là chất oxi hóa.' },
        { formula: 'SO₂ + Br₂ + 2H₂O → H₂SO₄ + 2HBr', note: 'SO₂ là chất khử, làm mất màu nước bromine.' }
      ],
      tips: ['“Kim loại kéo S xuống −2; oxygen đẩy S lên +4.”', 'SO₂ có S(+4) ở giữa −2 và +6 nên có thể đi theo cả hai chiều oxi hóa – khử.', 'Nhớ ba dấu hiệu của SO₂: không màu – mùi hắc – làm mất màu nước bromine.'],
      pitfalls: ['Không gọi SO₂ là chất oxi hóa trong mọi phản ứng.', 'Không nhầm SO₂ không tan trong nước; khí này tan khá tốt.', 'Tẩy màu của SO₂ do phản ứng hóa học, không giống cơ chế hấp phụ của than hoạt tính.'],
      sources: [
        { title: 'Lý thuyết Bài 7 – VietJack', url: 'https://vietjack.com/hoa-hoc-11-kn/ly-thuyet-bai-7-sulfur-va-sulfur-dioxide.jsp' },
        { title: 'Bài 7 SGK – VietJack', url: 'https://vietjack.com/hoa-hoc-11-kn/bai-7-sulfur-va-sulfur-dioxide.jsp' }
      ],
      questions: [
        q(7, 'Ở điều kiện thường, phân tử sulfur bền phổ biến có công thức nào?', ['S₂', 'S₄', 'S₆', 'S₈'], 3, 'Sulfur thường tồn tại dưới dạng phân tử vòng S₈.', 'Sulfur'),
        q(7, 'Tính chất vật lí đúng của sulfur ở điều kiện thường là', ['Khí không màu', 'Chất rắn màu vàng, không tan trong nước', 'Chất lỏng màu nâu', 'Chất rắn tan tốt trong nước'], 1, 'Sulfur là chất rắn màu vàng và hầu như không tan trong nước.', 'Sulfur'),
        q(7, 'Trong phản ứng Fe + S → FeS, sulfur đóng vai trò', ['Chất khử', 'Chất oxi hóa', 'Acid', 'Base'], 1, 'S giảm số oxi hóa từ 0 xuống −2 nên nhận electron và là chất oxi hóa.', 'Oxi hóa – khử'),
        q(7, 'Trong phản ứng S + O₂ → SO₂, số oxi hóa của sulfur thay đổi từ', ['0 lên +4', '0 xuống −2', '+4 lên +6', '−2 lên 0'], 0, 'Trong SO₂, sulfur có số oxi hóa +4.', 'Số oxi hóa'),
        q(7, 'Để xử lí thủy ngân rơi vãi do vỡ nhiệt kế, chất bột phù hợp là', ['NaCl', 'CaCO₃', 'Sulfur', 'Đường'], 2, 'Sulfur phản ứng với Hg tạo HgS bền, ít bay hơi hơn.', 'An toàn hóa học'),
        q(7, 'Khí SO₂ có đặc điểm nào?', ['Không màu, mùi hắc', 'Màu vàng lục, không mùi', 'Không màu, mùi trứng thối', 'Màu nâu đỏ'], 0, 'SO₂ là khí không màu, mùi hắc và độc.', 'Sulfur dioxide'),
        q(7, 'Trong SO₂ + 2H₂S → 3S + 2H₂O, SO₂ là', ['Chất khử', 'Chất oxi hóa', 'Acid', 'Chất xúc tác'], 1, 'S trong SO₂ giảm từ +4 xuống 0 nên SO₂ là chất oxi hóa.', 'Oxi hóa – khử'),
        q(7, 'Phản ứng nào thể hiện tính khử của SO₂?', ['SO₂ + H₂O ⇌ H₂SO₃', 'SO₂ + 2NaOH → Na₂SO₃ + H₂O', 'SO₂ + Br₂ + 2H₂O → H₂SO₄ + 2HBr', 'SO₂ + 2H₂S → 3S + 2H₂O'], 2, 'S tăng từ +4 lên +6 nên SO₂ nhường electron.', 'Oxi hóa – khử'),
        q(7, 'Dẫn SO₂ vào nước bromine, hiện tượng chính là', ['Xuất hiện kết tủa xanh', 'Dung dịch nhạt màu', 'Có khí màu nâu', 'Không có hiện tượng'], 1, 'SO₂ khử Br₂ nên nước bromine mất màu.', 'Nhận biết'),
        q(7, 'SO₂ được xếp vào loại oxide nào?', ['Oxide base', 'Oxide lưỡng tính', 'Oxide acid', 'Oxide trung tính'], 2, 'SO₂ tác dụng với nước và base tạo acid hoặc muối sulfite.', 'Oxide acid'),
        q(7, 'Nguồn nhân tạo quan trọng phát thải SO₂ là', ['Đốt nhiên liệu chứa sulfur', 'Điện phân nước', 'Quang hợp', 'Hòa tan muối ăn'], 0, 'Đốt than hoặc dầu chứa sulfur tạo SO₂.', 'Môi trường'),
        q(7, 'Tác hại môi trường nổi bật của SO₂ là', ['Gây mưa acid', 'Làm tăng oxygen khí quyển', 'Tạo nước cứng', 'Làm giảm độ mặn biển'], 0, 'SO₂ bị oxi hóa và tạo acid trong khí quyển, góp phần gây mưa acid.', 'Môi trường')
      ]
    },
    {
      number: 8,
      title: 'Sulfuric acid và muối sulfate',
      kicker: 'Acid mạnh · chất oxi hóa · nhận biết sulfate',
      summary: 'Phân biệt H₂SO₄ loãng và đặc, nắm quy tắc pha loãng an toàn, chu trình sản xuất theo phương pháp tiếp xúc và phản ứng nhận biết ion sulfate.',
      concepts: [
        { term: 'Sulfuric acid loãng', definition: 'Acid mạnh hai nấc, thể hiện các tính chất chung của acid.' },
        { term: 'Sulfuric acid đặc', definition: 'Ngoài tính acid còn có tính oxi hóa mạnh và tính háo nước.' },
        { term: 'Oleum', definition: 'Dung dịch SO₃ trong H₂SO₄ đặc, công thức chung H₂SO₄·nSO₃.' },
        { term: 'Ion sulfate', definition: 'SO₄²⁻ được nhận biết bằng Ba²⁺ tạo kết tủa BaSO₄ trắng, không tan trong acid mạnh.' }
      ],
      theory: [
        { title: 'Tính chất và an toàn', points: ['H₂SO₄ tinh khiết là chất lỏng sánh, không màu, nặng hơn nước.', 'Hòa tan acid vào nước tỏa nhiệt rất mạnh.', 'Luôn rót từ từ acid vào nước, vừa rót vừa khuấy; không làm ngược lại.'] },
        { title: 'H₂SO₄ loãng', points: ['Làm đổi màu chỉ thị, tác dụng base và oxide base.', 'Tác dụng kim loại đứng trước H giải phóng H₂.', 'Tác dụng một số muối tạo kết tủa hoặc chất điện li yếu.'] },
        { title: 'H₂SO₄ đặc', points: ['Oxi hóa nhiều kim loại, phi kim và hợp chất; thường tạo SO₂.', 'Làm thụ động Fe, Al, Cr ở điều kiện nguội.', 'Háo nước mạnh, gây than hóa carbohydrate.'] },
        { title: 'Sản xuất và sulfate', points: ['Phương pháp tiếp xúc: tạo SO₂, oxi hóa thành SO₃, hấp thụ vào H₂SO₄ tạo oleum rồi pha loãng.', 'Xúc tác V₂O₅, khoảng 450 °C ở bước SO₂ → SO₃.', 'BaCl₂ hoặc Ba(NO₃)₂ cung cấp Ba²⁺ để nhận biết SO₄²⁻.'] }
      ],
      equations: [
        { formula: 'Cu + 2H₂SO₄(đặc) → CuSO₄ + SO₂ + 2H₂O', note: 'H₂SO₄ đặc là chất oxi hóa; không tạo H₂.' },
        { formula: '2SO₂ + O₂ ⇌ 2SO₃  (V₂O₅, 450 °C)', note: 'Bước oxi hóa trong phương pháp tiếp xúc.' },
        { formula: 'H₂SO₄ + nSO₃ → H₂SO₄·nSO₃', note: 'Tạo oleum trước khi pha thành acid theo nồng độ mong muốn.' },
        { formula: 'Ba²⁺ + SO₄²⁻ → BaSO₄↓', note: 'Kết tủa trắng dùng nhận biết sulfate.' }
      ],
      tips: ['“Acid vào nước” — luôn cho acid vào lượng nước lớn hơn.', 'Đặc nóng gặp Cu: nhớ SO₂, không phải H₂.', 'Chu trình tiếp xúc: SO₂ → SO₃ → oleum → H₂SO₄.'],
      pitfalls: ['Không rót nước vào H₂SO₄ đặc vì nước có thể sôi đột ngột và bắn acid.', 'Không áp dụng dãy hoạt động kim loại máy móc cho H₂SO₄ đặc.', 'Khi nhận biết sulfate, cần phân biệt kết tủa BaSO₄ với các kết tủa barium khác.'],
      sources: [
        { title: 'Lý thuyết Bài 8 – VietJack', url: 'https://vietjack.com/hoa-hoc-11-kn/ly-thuyet-bai-8-sulfuric-acid-va-muoi-sulfate.jsp' },
        { title: 'Bài 8 SGK – VietJack', url: 'https://vietjack.com/hoa-hoc-11-kn/bai-8-sulfuric-acid-va-muoi-sulfate.jsp' }
      ],
      questions: [
        q(8, 'Cách pha loãng H₂SO₄ đặc an toàn là', ['Rót nhanh nước vào acid', 'Rót từ từ acid vào nước và khuấy', 'Trộn đồng thời hai chất', 'Đun nóng nước rồi thêm acid'], 1, 'Luôn cho acid từ từ vào nước để nhiệt phân tán an toàn.', 'An toàn hóa học'),
        q(8, 'Kim loại nào bị thụ động trong H₂SO₄ đặc, nguội?', ['Cu', 'Ag', 'Fe', 'Mg'], 2, 'Fe cùng Al và Cr bị thụ động trong H₂SO₄ đặc, nguội.', 'Sulfuric acid'),
        q(8, 'Cho Cu tác dụng H₂SO₄ đặc, nóng, khí sinh ra chủ yếu là', ['H₂', 'O₂', 'SO₂', 'H₂S'], 2, 'H₂SO₄ đặc oxi hóa Cu và bị khử thành SO₂.', 'Oxi hóa – khử'),
        q(8, 'Tính chất làm đường saccharose hóa đen của H₂SO₄ đặc là', ['Tính base', 'Tính háo nước', 'Tính dễ bay hơi', 'Tính khử'], 1, 'H₂SO₄ đặc tách nước khỏi carbohydrate gây than hóa.', 'Sulfuric acid'),
        q(8, 'Chất nào tác dụng H₂SO₄ loãng giải phóng H₂?', ['Cu', 'Ag', 'Zn', 'Au'], 2, 'Zn đứng trước H nên đẩy H khỏi acid loãng.', 'Tính acid'),
        q(8, 'Thứ tự đúng trong phương pháp tiếp xúc là', ['SO₃ → SO₂ → oleum', 'SO₂ → SO₃ → oleum → H₂SO₄', 'H₂SO₄ → SO₂ → SO₃', 'SO₂ → H₂S → H₂SO₄'], 1, 'SO₂ được oxi hóa, SO₃ hấp thụ tạo oleum rồi oleum được pha loãng.', 'Sản xuất sulfuric acid'),
        q(8, 'Xúc tác dùng để oxi hóa SO₂ thành SO₃ trong công nghiệp là', ['Fe', 'Ni', 'V₂O₅', 'MnO₂'], 2, 'Phương pháp tiếp xúc dùng V₂O₅ ở khoảng 450 °C.', 'Sản xuất sulfuric acid'),
        q(8, 'Công thức chung của oleum là', ['H₂SO₃', 'H₂S₂O₇ duy nhất', 'H₂SO₄·nSO₃', 'SO₃·nH₂O'], 2, 'Oleum là dung dịch SO₃ trong H₂SO₄ đặc.', 'Oleum'),
        q(8, 'Thuốc thử phù hợp để nhận biết ion SO₄²⁻ là', ['NaCl', 'BaCl₂', 'KNO₃', 'HCl'], 1, 'Ba²⁺ tạo kết tủa trắng BaSO₄.', 'Nhận biết ion'),
        q(8, 'Kết tủa BaSO₄ có màu', ['Xanh', 'Nâu', 'Trắng', 'Đen'], 2, 'BaSO₄ là kết tủa trắng, rất ít tan.', 'Muối sulfate'),
        q(8, 'H₂SO₄ đặc có thể làm khô khí nào mà không phản ứng đáng kể?', ['NH₃', 'H₂S', 'CO₂', 'HI'], 2, 'CO₂ không bị trung hòa hay oxi hóa bởi H₂SO₄ đặc trong điều kiện dùng làm khô.', 'Tính háo nước'),
        q(8, 'Từ 1,6 tấn S, hiệu suất toàn quá trình 80%, thu dung dịch H₂SO₄ 98%. Khối lượng dung dịch là', ['3,2 tấn', '4,0 tấn', '4,9 tấn', '5,0 tấn'], 1, 'm(H₂SO₄)=1,6×98/32×0,80=3,92 tấn; m dung dịch=3,92/0,98=4,0 tấn.', 'Bài toán hiệu suất')
      ]
    },
    {
      number: 10,
      title: 'Hợp chất hữu cơ và hoá học hữu cơ',
      kicker: 'Phân loại · nhóm chức · phổ IR',
      summary: 'Nhận diện hợp chất hữu cơ, phân biệt hydrocarbon với dẫn xuất, hiểu vai trò của nhóm chức và dùng phổ hồng ngoại để dự đoán liên kết hoặc nhóm chức.',
      concepts: [
        { term: 'Hợp chất hữu cơ', definition: 'Phần lớn hợp chất của carbon, trừ một số hợp chất carbon vô cơ như CO, CO₂, carbonate, cyanide, carbide.' },
        { term: 'Hydrocarbon', definition: 'Hợp chất hữu cơ chỉ chứa hai nguyên tố carbon và hydrogen.' },
        { term: 'Dẫn xuất hydrocarbon', definition: 'Hợp chất ngoài C, H còn chứa nguyên tố hoặc nhóm nguyên tử khác.' },
        { term: 'Nhóm chức', definition: 'Nguyên tử hoặc nhóm nguyên tử gây nên tính chất hóa học đặc trưng của hợp chất hữu cơ.' }
      ],
      theory: [
        { title: 'Đặc điểm thành phần và liên kết', points: ['Bắt buộc có carbon; thường gặp H, O, N, halogen, S, P.', 'Liên kết chủ yếu là cộng hóa trị.', 'Carbon có khả năng liên kết với nhau tạo mạch.'] },
        { title: 'Xu hướng tính chất chung', points: ['Nhiều chất có nhiệt độ nóng chảy và sôi thấp.', 'Thường ít tan trong nước, tan trong dung môi hữu cơ.', 'Phản ứng hữu cơ thường chậm, theo nhiều hướng và cần điều kiện thích hợp.'] },
        { title: 'Phân loại và nhóm chức', points: ['Hydrocarbon chỉ có C và H; có O, N, halogen… là dẫn xuất.', 'Các nhóm thường gặp: –X, –OH, –O–, >C=O, –CHO, –COOH, –COO–, –NH₂.', 'Nhóm chức giúp dự đoán phản ứng đặc trưng.'] },
        { title: 'Phổ hồng ngoại IR', points: ['Liên kết hóa học hấp thụ bức xạ IR ở vùng đặc trưng.', 'Trên phổ độ truyền qua, đáy sâu tương ứng hấp thụ mạnh.', 'IR giúp dự đoán liên kết/nhóm chức; không dùng để đọc trực tiếp phân tử khối.'] }
      ],
      equations: [],
      tips: ['“HC = hai chữ C–H”: hydrocarbon chỉ có C và H.', '“Chức quyết định chất”: nhóm chức quyết định phản ứng đặc trưng.', '“IR tìm liên kết; MS tìm khối lượng.”'],
      pitfalls: ['Không coi mọi hợp chất chứa carbon đều là hữu cơ.', 'CH₃Cl là dẫn xuất halogen, không phải hydrocarbon.', '“Thường ít tan trong nước” là xu hướng, không phải quy tắc tuyệt đối.'],
      sources: [
        { title: 'Lý thuyết Bài 10 – VietJack', url: 'https://vietjack.com/hoa-hoc-11-kn/ly-thuyet-bai-10-hop-chat-huu-co-va-hoa-hoc-huu-co.jsp' },
        { title: 'Functional Groups – OpenStax', url: 'https://openstax.org/books/organic-chemistry/pages/3-1-functional-groups' },
        { title: 'Infrared Spectroscopy – OpenStax', url: 'https://openstax.org/books/organic-chemistry/pages/12-6-infrared-spectroscopy' }
      ],
      questions: [
        q(10, 'Chất nào sau đây là hợp chất hữu cơ?', ['CO₂', 'Na₂CO₃', 'CH₃OH', 'CaC₂'], 2, 'Methanol là hợp chất hữu cơ; ba chất còn lại thuộc nhóm carbon vô cơ.', 'Đại cương hữu cơ'),
        q(10, 'Ngành hóa học nghiên cứu các hợp chất hữu cơ gọi là', ['Hóa phân tích', 'Hóa hữu cơ', 'Hóa vô cơ', 'Hóa lí'], 1, 'Đó là định nghĩa của hóa học hữu cơ.', 'Khái niệm'),
        q(10, 'Nguyên tố bắt buộc có trong hợp chất hữu cơ là', ['H', 'O', 'N', 'C'], 3, 'Hợp chất hữu cơ nhất thiết chứa carbon.', 'Thành phần'),
        q(10, 'Loại liên kết chủ yếu trong phân tử hợp chất hữu cơ là', ['Ion', 'Cộng hóa trị', 'Kim loại', 'Hydrogen'], 1, 'Các nguyên tử trong phân tử hữu cơ chủ yếu liên kết cộng hóa trị.', 'Liên kết'),
        q(10, 'Xu hướng chung của phản ứng hữu cơ là', ['Luôn tức thời', 'Chỉ tạo một sản phẩm', 'Thường chậm và có thể theo nhiều hướng', 'Không cần điều kiện phản ứng'], 2, 'Phản ứng hữu cơ thường chậm, theo nhiều hướng và hay cần đun nóng hoặc xúc tác.', 'Đặc điểm phản ứng'),
        q(10, 'Chất nào là hydrocarbon?', ['C₂H₅Cl', 'C₂H₆', 'CH₃OH', 'CH₃NH₂'], 1, 'C₂H₆ chỉ chứa C và H.', 'Phân loại'),
        q(10, 'Dãy nào chỉ gồm dẫn xuất hydrocarbon?', ['CH₄, C₂H₄', 'C₂H₂, C₆H₆', 'CH₃Cl, C₂H₅OH', 'C₃H₈, C₄H₁₀'], 2, 'Cả CH₃Cl và C₂H₅OH đều chứa nguyên tố khác C, H.', 'Phân loại'),
        q(10, 'Nhóm chức là', ['Mọi nguyên tử C', 'Nguyên tử hoặc nhóm nguyên tử gây tính chất hóa học đặc trưng', 'Nhóm chỉ làm đổi khối lượng', 'Phần luôn chứa O'], 1, 'Nhóm chức quyết định phản ứng đặc trưng của hợp chất.', 'Nhóm chức'),
        q(10, 'Nhóm –COOH là nhóm chức của', ['Alcohol', 'Aldehyde', 'Carboxylic acid', 'Ether'], 2, '–COOH là nhóm carboxyl.', 'Nhóm chức'),
        q(10, 'Ethanol và dimethyl ether cùng CTPT C₂H₆O nhưng tính chất khác chủ yếu do', ['Số C khác nhau', 'Nhóm chức và cấu tạo khác nhau', 'Phân tử khối khác nhau', 'Đều là hydrocarbon'], 1, 'Ethanol có –OH còn ether có cầu –O–.', 'Nhóm chức'),
        q(10, 'Phổ IR được dùng chủ yếu để hỗ trợ', ['Cân mẫu', 'Dự đoán liên kết hoặc nhóm chức', 'Đo nhiệt độ sôi', 'Đếm trực tiếp số C'], 1, 'Liên kết hấp thụ IR ở vùng đặc trưng.', 'Phổ IR'),
        q(10, 'Trên phổ IR biểu diễn độ truyền qua, một cực tiểu sâu thường ứng với', ['Vùng hấp thụ mạnh', 'Không có hấp thụ', 'Phân tử khối', 'Nhiệt độ sôi'], 0, 'Độ truyền qua giảm mạnh nghĩa là bức xạ bị hấp thụ mạnh.', 'Phổ IR')
      ]
    },
    {
      number: 11,
      title: 'Phương pháp tách biệt và tinh chế hợp chất hữu cơ',
      kicker: 'Chưng cất · chiết · kết tinh',
      summary: 'Chọn đúng phương pháp dựa trên tính chất vật lí quyết định: nhiệt độ sôi cho chưng cất, sự phân bố giữa hai pha cho chiết và độ tan thay đổi theo nhiệt độ cho kết tinh.',
      concepts: [
        { term: 'Chưng cất', definition: 'Tách các chất lỏng dựa vào sự khác nhau về nhiệt độ sôi.' },
        { term: 'Chiết', definition: 'Chuyển chất sang dung môi thích hợp dựa vào độ tan khác nhau trong hai môi trường.' },
        { term: 'Kết tinh', definition: 'Tinh chế chất rắn dựa vào độ tan và sự thay đổi độ tan theo nhiệt độ.' },
        { term: 'Dung môi chiết', definition: 'Dung môi không trộn lẫn pha ban đầu, hòa tan tốt chất cần chiết và dễ loại bỏ.' }
      ],
      theory: [
        { title: 'Chưng cất', points: ['Dùng cho hỗn hợp lỏng có nhiệt độ sôi khác nhau.', 'Nhiệt độ sôi gần nhau: chưng cất phân đoạn.', 'Chất sôi cao, không tan trong nước: chưng cất lôi cuốn hơi nước.'] },
        { title: 'Chiết', points: ['Chiết lỏng–lỏng cần hai dung môi không trộn lẫn.', 'Lớp có khối lượng riêng nhỏ hơn nằm trên, không phải lúc nào cũng là lớp hữu cơ.', 'Chia dung môi và chiết nhiều lần thường hiệu quả hơn một lần.'] },
        { title: 'Chiết lỏng–rắn', points: ['Dung môi lỏng hòa tan hoạt chất khỏi hỗn hợp rắn.', 'Ví dụ: ngâm dược liệu trong ethanol.', 'Sau chiết có thể loại dung môi bằng chưng cất phù hợp.'] },
        { title: 'Kết tinh', points: ['Hòa tan chất rắn trong dung môi nóng thích hợp.', 'Làm nguội để chất cần tinh chế tạo tinh thể.', 'Lọc, rửa và làm khô tinh thể; có thể kết tinh lại để tăng độ tinh khiết.'] }
      ],
      equations: [],
      tips: ['“Sôi → chưng; hai pha → chiết; tan đổi theo nhiệt → kết tinh.”', '“Gần sôi thì phân đoạn; cao sôi, kị nước thì kéo hơi nước.”', 'Trong phễu chiết, xác định lớp trên bằng khối lượng riêng.'],
      pitfalls: ['Không dùng chưng cất để tách hai chất rắn.', 'Dung môi chiết không được trộn lẫn hoàn toàn với pha ban đầu.', 'Không khẳng định lớp hữu cơ luôn nằm trên lớp nước.'],
      sources: [
        { title: 'Lý thuyết Bài 11 – VietJack', url: 'https://vietjack.com/hoa-hoc-11-kn/ly-thuyet-bai-11-phuong-phap-tach-biet-va-tinh-che-hop-chat-huu-co.jsp' },
        { title: 'Extraction – Chemistry LibreTexts', url: 'https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_Lab_Techniques_(Nichols)/04%3A_Extraction' },
        { title: 'Crystallization – Chemistry LibreTexts', url: 'https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_Lab_Techniques_(Nichols)/03%3A_Crystallization' }
      ],
      questions: [
        q(11, 'Cơ sở của phương pháp chưng cất là sự khác nhau về', ['Khối lượng riêng', 'Nhiệt độ sôi', 'Màu sắc', 'Độ cứng'], 1, 'Chưng cất dựa vào nhiệt độ sôi khác nhau.', 'Chưng cất'),
        q(11, 'Hai chất lỏng tan lẫn và có nhiệt độ sôi gần nhau nên tách bằng', ['Chưng cất phân đoạn', 'Phễu chiết', 'Lọc', 'Kết tinh'], 0, 'Cột phân đoạn giúp tách các chất lỏng có nhiệt độ sôi gần nhau.', 'Chưng cất'),
        q(11, 'Để tách tinh dầu sôi cao, không tan trong nước, phương pháp phù hợp là', ['Chưng cất lôi cuốn hơi nước', 'Kết tinh', 'Lọc', 'Cô cạn bắt buộc'], 0, 'Đó là tình huống điển hình của chưng cất lôi cuốn hơi nước.', 'Chưng cất'),
        q(11, 'Chiết lỏng–lỏng dựa vào', ['Độ tan khác nhau trong hai dung môi không trộn lẫn', 'Nhiệt độ nóng chảy', 'Kích thước hạt', 'Từ tính'], 0, 'Chất phân bố khác nhau giữa hai pha lỏng.', 'Chiết'),
        q(11, 'Dung môi chiết chất hữu cơ khỏi nước cần', ['Trộn hoàn toàn với nước', 'Không hòa tan chất cần chiết', 'Không trộn nước và hòa tan tốt chất cần chiết', 'Luôn nặng hơn nước'], 2, 'Hai pha phải tách lớp và chất cần chiết ưu tiên vào dung môi chiết.', 'Chiết'),
        q(11, 'Trong phễu chiết, lớp nằm trên là lớp', ['Luôn hữu cơ', 'Luôn nước', 'Có khối lượng riêng nhỏ hơn', 'Có nhiệt độ sôi thấp hơn'], 2, 'Vị trí hai lớp do khối lượng riêng quyết định.', 'Chiết'),
        q(11, 'Để tăng hiệu quả với cùng tổng thể tích dung môi, nên', ['Chiết một lần', 'Chia dung môi và chiết lặp vài lần', 'Thêm nước cho hai pha trộn', 'Không lắc'], 1, 'Chiết lặp thường chuyển chất hiệu quả hơn.', 'Chiết'),
        q(11, 'Sau khi thu dịch chiết trong dung môi dễ bay hơi, có thể lấy chất bằng', ['Chưng cất dung môi', 'Thêm nhiều nước', 'Lọc giấy', 'Dùng nam châm'], 0, 'Loại dung môi bằng chưng cất hoặc cô phù hợp để thu chất.', 'Chiết'),
        q(11, 'Ngâm dược liệu rắn trong ethanol để lấy hoạt chất là', ['Chiết lỏng–rắn', 'Chưng cất phân đoạn', 'Kết tinh', 'Chiết khí–lỏng'], 0, 'Dung môi lỏng hòa tan hoạt chất khỏi chất rắn.', 'Chiết'),
        q(11, 'Kết tinh tinh chế chất rắn dựa chủ yếu vào', ['Độ tan và sự thay đổi độ tan theo nhiệt độ', 'Khối lượng riêng', 'Nhiệt độ sôi hai chất lỏng', 'Từ tính'], 0, 'Làm nguội dung dịch thích hợp khiến chất cần tinh chế kết tinh.', 'Kết tinh'),
        q(11, 'Trình tự hợp lí khi kết tinh lại là', ['Hòa tan nóng → để nguội → lọc tinh thể', 'Lọc → đun cạn → thêm tạp', 'Để nguội chất rắn → chưng cất', 'Chiết → đốt'], 0, 'Đó là quy trình cơ bản của kết tinh lại.', 'Kết tinh'),
        q(11, 'Muốn thu ethanol tinh khiết hơn từ hỗn hợp ethanol–nước, phương pháp phù hợp là', ['Chưng cất', 'Lọc', 'Kết tinh', 'Dùng nam châm'], 0, 'Hai cấu tử lỏng có nhiệt độ sôi khác nhau nên dùng chưng cất.', 'Chưng cất')
      ]
    },
    {
      number: 12,
      title: 'Công thức phân tử hợp chất hữu cơ',
      kicker: 'CTĐGN · CTPT · phổ khối lượng',
      summary: 'Đi theo một quy trình cố định: đổi phần trăm khối lượng thành tỉ lệ mol, rút công thức đơn giản nhất, lấy phân tử khối rồi tìm hệ số n để suy ra công thức phân tử.',
      concepts: [
        { term: 'Công thức đơn giản nhất', definition: 'Biểu diễn tỉ lệ số nguyên tử tối giản giữa các nguyên tố.' },
        { term: 'Công thức phân tử', definition: 'Cho biết thành phần nguyên tố và số nguyên tử mỗi nguyên tố trong phân tử.' },
        { term: 'Ion phân tử [M]⁺', definition: 'Ion giúp suy ra phân tử khối; trong bài toán đơn giản thường là peak có m/z lớn nhất.' },
        { term: 'Base peak', definition: 'Peak có cường độ tương đối lớn nhất; không bắt buộc là ion phân tử.' }
      ],
      theory: [
        { title: 'Bước 1 · Tỉ lệ mol', points: ['Với CₓHᵧO𝓏: x:y:z = %C/12 : %H/1 : %O/16.', 'Nếu biết khối lượng, dùng m/A theo cùng nguyên tắc.', 'Quy các tỉ lệ về số nguyên nhỏ nhất.'] },
        { title: 'Bước 2 · CTĐGN', points: ['Viết các chỉ số tối giản vừa tìm được.', 'CTĐGN chỉ là tỉ lệ, chưa chắc là CTPT.', 'Ví dụ C₂H₄O₂ có CTĐGN CH₂O.'] },
        { title: 'Bước 3 · Tìm n', points: ['CTPT = (CTĐGN)ₙ.', 'n = M chất / M(CTĐGN) và phải là số nguyên dương.', 'Nhân toàn bộ chỉ số trong CTĐGN với n.'] },
        { title: 'Dùng phổ MS', points: ['Trong bài toán đơn giản, m/z của [M]⁺ cho M.', 'Phân biệt m/z lớn nhất với peak có cường độ lớn nhất.', 'Nếu n không nguyên, phải kiểm tra lại dữ kiện và bước rút tỉ lệ.'] }
      ],
      equations: [
        { formula: 'x : y : z = %C/12 : %H/1 : %O/16', note: 'Tỉ lệ số mol nguyên tử để tìm chỉ số tối giản.' },
        { formula: 'CTPT = (CTĐGN)ₙ', note: 'Mọi chỉ số trong công thức đơn giản nhất được nhân cùng n.' },
        { formula: 'n = M(CTPT) / M(CTĐGN)', note: 'n phải là số nguyên dương.' }
      ],
      tips: ['“Chia A – Rút gọn – Nhân n.”', 'Không lấy phần trăm làm chỉ số trực tiếp.', 'MS: m/z lớn nhất tìm M; peak cao nhất chỉ là base peak.'],
      pitfalls: ['Quên chia phần trăm cho nguyên tử khối.', 'Không rút tỉ lệ về số nguyên tối giản.', 'Tính được n không nguyên nhưng vẫn tiếp tục nhân chỉ số.'],
      sources: [
        { title: 'Lý thuyết Bài 12 – VietJack', url: 'https://vietjack.com/hoa-hoc-11-kn/ly-thuyet-bai-12-cong-thuc-phan-tu-hop-chat-huu-co.jsp' },
        { title: 'Determining Molecular Formulas – LibreTexts', url: 'https://chem.libretexts.org/Bookshelves/Introductory_Chemistry/Introductory_Chemistry_(CK-12)/10%3A_The_Mole/10.13%3A_Determining_Molecular_Formulas' }
      ],
      questions: [
        q(12, 'Công thức đơn giản nhất cho biết', ['Trật tự liên kết', 'Tỉ lệ số nguyên tử tối giản', 'Phân tử khối', 'Số liên kết π'], 1, 'CTĐGN chỉ cho tỉ lệ nguyên tối giản giữa các nguyên tố.', 'Công thức đơn giản nhất'),
        q(12, 'CTĐGN của C₂H₄O₂ là', ['CH₂O', 'C₂H₄O₂', 'CHO', 'C₂H₂O'], 0, 'Chia đồng thời các chỉ số cho 2 được CH₂O.', 'Công thức đơn giản nhất'),
        q(12, 'Quan hệ đúng giữa CTPT và CTĐGN là', ['CTPT = CTĐGN/n', 'CTPT = CTĐGN + n', 'CTPT = (CTĐGN)ₙ', 'CTPT luôn bằng CTĐGN'], 2, 'Các chỉ số trong CTPT là bội nguyên dương của chỉ số tối giản.', 'Công thức phân tử'),
        q(12, 'Tỉ lệ tìm CTĐGN của CₓHᵧO𝓏 là', ['%C:%H:%O', '%C×12:%H×1:%O×16', '%C/12:%H/1:%O/16', '12/%C:1/%H:16/%O'], 2, 'Số mol tỉ lệ với khối lượng chia nguyên tử khối.', 'Tính thành phần'),
        q(12, 'Một chất có CTĐGN CH₂O, M = 60. Giá trị n là', ['1', '2', '3', '4'], 1, 'M(CH₂O)=30 nên n=60/30=2.', 'Công thức phân tử'),
        q(12, 'Một chất có CTĐGN CH₂O, M = 180. CTPT là', ['CH₂O', 'C₂H₄O₂', 'C₆H₁₂O₆', 'C₃H₆O₃'], 2, 'n=180/30=6 nên CTPT là C₆H₁₂O₆.', 'Công thức phân tử'),
        q(12, 'Chất chứa 40,00% C; 6,67% H; 53,33% O có CTĐGN là', ['CHO', 'CH₂O', 'C₂H₄O', 'CH₄O'], 1, '40/12 : 6,67 : 53,33/16 ≈ 1:2:1.', 'Tính thành phần'),
        q(12, 'Với hợp chất đơn giản, peak ion phân tử [M]⁺ thường được nhận biết bởi', ['m/z nhỏ nhất', 'Cường độ nhỏ nhất', 'm/z lớn nhất', 'Cường độ luôn 100%'], 2, 'Trong phạm vi bài, peak m/z lớn nhất thường ứng với ion phân tử.', 'Phổ khối lượng'),
        q(12, 'Peak có cường độ tương đối lớn nhất trên phổ MS gọi là', ['Base peak', 'Peak dung môi', 'Peak ion phân tử trong mọi trường hợp', 'Peak nhiệt độ'], 0, 'Base peak được định nghĩa theo cường độ, không phải theo m/z.', 'Phổ khối lượng'),
        q(12, 'CTĐGN của C₂H₄ là', ['C₂H₄', 'CH₂', 'CH', 'C₄H₈'], 1, 'Tỉ lệ 2:4 rút gọn thành 1:2.', 'Công thức đơn giản nhất'),
        q(12, 'Nếu M(CTĐGN)=44 và M chất=88 thì n bằng', ['1', '2', '3', '4'], 1, 'n=88/44=2.', 'Công thức phân tử'),
        q(12, 'Ethyl acetate có %C=54,55%; %H=9,09%; còn lại O và M=88. CTPT là', ['C₂H₄O', 'C₃H₄O₃', 'C₄H₈O₂', 'C₄H₈O'], 2, 'CTĐGN C₂H₄O có M=44; n=2 nên CTPT C₄H₈O₂.', 'Tính công thức phân tử')
      ]
    },
    {
      number: 13,
      title: 'Cấu tạo hoá học hợp chất hữu cơ',
      kicker: 'Thuyết cấu tạo · đồng phân · đồng đẳng',
      summary: 'Hiểu vì sao cùng công thức phân tử vẫn có thể là những chất khác nhau: cấu tạo quyết định tính chất, carbon hóa trị IV tạo nhiều dạng mạch, từ đó xuất hiện đồng phân và dãy đồng đẳng.',
      concepts: [
        { term: 'Cấu tạo hóa học', definition: 'Cách và thứ tự liên kết giữa các nguyên tử trong phân tử.' },
        { term: 'Đồng phân', definition: 'Các hợp chất khác nhau nhưng có cùng công thức phân tử.' },
        { term: 'Đồng đẳng', definition: 'Các chất có cấu tạo và tính chất hóa học tương tự, hơn kém nhau một hay nhiều nhóm CH₂.' },
        { term: 'Công thức khung', definition: 'Biểu diễn mạch bằng đoạn thẳng; đầu mút và điểm gấp là carbon, H gắn carbon được lược bỏ.' }
      ],
      theory: [
        { title: 'Ba luận điểm cốt lõi', points: ['Nguyên tử liên kết đúng hóa trị và theo thứ tự xác định.', 'Carbon hóa trị IV, liên kết với nhau tạo mạch.', 'Tính chất phụ thuộc thành phần và cấu tạo hóa học.'] },
        { title: 'Dạng mạch carbon', points: ['Mạch hở không nhánh.', 'Mạch hở phân nhánh.', 'Mạch vòng.'] },
        { title: 'Biểu diễn cấu tạo', points: ['Công thức cấu tạo đầy đủ cho mọi liên kết.', 'Công thức cấu tạo thu gọn gom nhóm nguyên tử.', 'Công thức khung lược C và H gắn C để nhìn mạch nhanh.'] },
        { title: 'Đồng phân và đồng đẳng', points: ['Đồng phân: cùng CTPT, khác cấu tạo.', 'Đồng phân cấu tạo có thể khác mạch, vị trí hoặc loại nhóm chức.', 'Đồng đẳng: cùng họ cấu tạo, tính chất tương tự và hơn kém CH₂.'] }
      ],
      equations: [],
      tips: ['“Đồng phân: cùng công thức, khác cách nối.”', '“Đồng đẳng: cùng họ, hơn kém CH₂.”', 'Thấy hơn kém CH₂ chưa đủ; phải kiểm tra cùng loại cấu tạo hoặc nhóm chức.'],
      pitfalls: ['Không kết luận hai chất là đồng phân chỉ vì cùng phân tử khối.', 'Không coi mọi cặp hơn kém CH₂ là đồng đẳng.', 'Trong công thức khung, đừng quên carbon tại đầu mút và điểm gấp.'],
      sources: [
        { title: 'Lý thuyết Bài 13 – VietJack', url: 'https://vietjack.com/hoa-hoc-11-kn/ly-thuyet-bai-13-cau-tao-hoa-hoc-hop-chat-huu-co.jsp' },
        { title: 'Drawing Chemical Structures – LibreTexts', url: 'https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_(OpenStax)/01%3A_Structure_and_Bonding/1.12%3A_Drawing_Chemical_Structures' }
      ],
      questions: [
        q(13, 'Theo thuyết cấu tạo, thay đổi thứ tự liên kết giữa các nguyên tử có thể', ['Không đổi chất', 'Tạo chất khác', 'Chỉ đổi trạng thái', 'Chỉ đổi khối lượng'], 1, 'Đổi thứ tự liên kết có thể tạo cấu tạo và chất khác.', 'Thuyết cấu tạo'),
        q(13, 'Trong hợp chất hữu cơ, carbon thường có hóa trị', ['I', 'II', 'III', 'IV'], 3, 'Carbon hóa trị IV là luận điểm cơ bản của thuyết cấu tạo.', 'Thuyết cấu tạo'),
        q(13, 'Loại nào không thuộc ba dạng mạch carbon?', ['Mạch hở không nhánh', 'Mạch hở phân nhánh', 'Mạch vòng', 'Mạch ion'], 3, '“Mạch ion” không phải cách phân loại mạch carbon.', 'Mạch carbon'),
        q(13, 'Công thức cấu tạo cho biết', ['Chỉ phân tử khối', 'Chỉ thành phần phần trăm', 'Cách và thứ tự liên kết', 'Chỉ số mol'], 2, 'Công thức cấu tạo biểu diễn cách và thứ tự liên kết.', 'Công thức cấu tạo'),
        q(13, 'Trong công thức khung, mỗi đầu đoạn thẳng hoặc điểm gấp thường biểu diễn', ['Một H', 'Một C', 'Một O', 'Một nhóm OH'], 1, 'Carbon được ngầm hiểu tại đầu mút và góc gấp.', 'Công thức khung'),
        q(13, 'Hai chất là đồng phân của nhau khi', ['Cùng CTPT, khác cấu tạo', 'Khác CTPT, cùng tính chất', 'Hơn kém CH₂', 'Cùng phân tử khối bất kỳ'], 0, 'Đồng phân là các chất khác nhau có cùng CTPT.', 'Đồng phân'),
        q(13, 'Ethanol CH₃CH₂OH và dimethyl ether CH₃OCH₃ là', ['Đồng đẳng', 'Đồng phân cấu tạo', 'Cùng một chất', 'Hai hydrocarbon'], 1, 'Hai chất cùng C₂H₆O nhưng khác thứ tự liên kết.', 'Đồng phân'),
        q(13, 'Dạng nào là một kiểu đồng phân cấu tạo?', ['Khác mạch carbon', 'Khác số neutron', 'Khác trạng thái vật lí', 'Khác khối lượng mẫu'], 0, 'Đồng phân mạch carbon là một loại đồng phân cấu tạo.', 'Đồng phân'),
        q(13, 'Hai chất đồng đẳng thường hơn kém nhau', ['CH', 'CH₂', 'C₂H₂', 'H₂O'], 1, 'Các chất trong cùng dãy đồng đẳng hơn kém một hay nhiều nhóm CH₂.', 'Đồng đẳng'),
        q(13, 'Cặp nào thuộc cùng dãy đồng đẳng alkane?', ['CH₄ và C₂H₆', 'CH₄ và C₂H₄', 'C₂H₄ và C₂H₂', 'C₂H₆ và C₂H₅OH'], 0, 'CH₄ và C₂H₆ đều là alkane và hơn kém CH₂.', 'Đồng đẳng'),
        q(13, 'Công thức cấu tạo thu gọn của buta-1,3-diene là', ['CH₃CH₂CH₂CH₃', 'CH₂=CH–CH=CH₂', 'CH≡C–CH₂CH₃', 'CH₂=C=CH₂'], 1, 'Mạch bốn carbon có hai liên kết đôi ở vị trí 1 và 3.', 'Công thức cấu tạo'),
        q(13, 'Phát biểu đúng là', ['Tính chất chỉ phụ thuộc CTPT', 'Mọi chất cùng M đều là đồng phân', 'Carbon không liên kết trực tiếp với carbon', 'Tính chất phụ thuộc thành phần và cấu tạo'], 3, 'Đây là luận điểm thứ ba của thuyết cấu tạo hóa học.', 'Thuyết cấu tạo')
      ]
    }
  ];

  window.CHEM_LESSONS = { lessons };
})();
