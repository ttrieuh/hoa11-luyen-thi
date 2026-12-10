# Hướng dẫn tạo Bot Telegram để nhận kết quả lớp học

Tài liệu này hướng dẫn từng bước (không cần biết lập trình, làm được ngay trên điện thoại hoặc máy tính) để kết nối **Trạm Hóa 11** với Telegram của bạn, giúp tự động nhận điểm thi, thời gian làm bài và số lần rời tab của từng học sinh.

---

## Bước 1: Tạo Bot Telegram với @BotFather

1. Mở ứng dụng **Telegram**, gõ vào ô tìm kiếm: `@BotFather` (chọn tài khoản có dấu tích xanh chính thức).
2. Bấm **Start** (hoặc gửi lệnh `/start`).
3. Gửi lệnh `/newbot`.
4. Nhập **tên hiển thị** cho bot (ví dụ: `Trạm Hóa 11 Lớp 11A1`).
5. Nhập **username** cho bot — bắt buộc phải kết thúc bằng chữ `bot` và viết liền không dấu (ví dụ: `tramhoa11_11a1_bot`).
6. BotFather sẽ gửi lại một đoạn thông báo chứa **HTTP API Token** dạng như:
   `1234567890:ABCDefGhIJKlmNoPQRsTUVwxyZ123456789`
   → Hãy **sao chép và lưu lại Token này**.

---

## Bước 2: Lấy Chat ID (nơi nhận tin nhắn báo cáo)

Bạn có thể nhận kết quả vào **tin nhắn riêng với bot** hoặc vào **một nhóm Telegram chung của lớp**.

### Cách A: Nhận riêng vào tài khoản Telegram của bạn
1. Bấm vào đường link bot bạn vừa tạo trong tin nhắn của BotFather (hoặc tìm username bot rồi bấm **Start**).
2. Nhắn một tin bất kỳ cho bot (ví dụ: `Xin chào`).
3. Mở trình duyệt web (Chrome/Safari) và truy cập địa chỉ (thay `<TOKEN>` bằng token ở Bước 1):
   `https://api.telegram.org/bot<TOKEN>/getUpdates`
4. Tìm đoạn `"chat":{"id":123456789,...}` — con số sau `"id":` chính là **Chat ID** của bạn.

### Cách B: Nhận vào một nhóm Telegram (tiện theo dõi đua top cả lớp)
1. Tạo một nhóm Telegram (hoặc dùng nhóm lớp có sẵn), sau đó **thêm bot vừa tạo vào nhóm**.
2. Gửi một tin nhắn bất kỳ vào nhóm đó (ví dụ: `/test`).
3. Mở lại trình duyệt với link:
   `https://api.telegram.org/bot<TOKEN>/getUpdates`
4. Tìm đoạn `"chat":{"id":-1001234567890,"title":"..."}` — **Chat ID của nhóm là số âm** (thường bắt đầu bằng `-100...`). Nhớ copy cả dấu `-`.

---

## Bước 3: Điền Token & Chat ID vào `js/config.js` trên GitHub

Bạn có thể sửa trực tiếp trên trình duyệt điện thoại (nên bật chế độ **Trang web cho máy tính** nếu màn hình nhỏ khó bấm):

1. Mở trang repo trên GitHub: <https://github.com/ttrieuh/hoa11-luyen-thi>
2. Bấm vào thư mục `js` → mở tệp `config.js`.
3. Bấm biểu tượng **hình cây bút (Edit this file)** ở góc trên bên phải.
4. Điền thông tin của bạn vào giữa cặp dấu nháy đơn `''`:
   ```js
   window.HOA11_CONFIG = {
     TELEGRAM_BOT_TOKEN: 'DAN_TOKEN_CUA_BAN_VAO_DAY',
     TELEGRAM_CHAT_ID: 'DAN_CHAT_ID_VAO_DAY',
     TEACHER_NAME: 'Thầy Triều',
     SEND_ALL_ATTEMPTS: true
   };
   ```
   - Nếu muốn chỉ nhận báo cáo khi làm phòng thi đấu, thử thách hằng ngày hoặc 9 đề chuẩn (bỏ qua các bài luyện nhanh/theo bài nhỏ lẻ), đổi `SEND_ALL_ATTEMPTS: false`.
5. Bấm **Commit changes…** để lưu lại lên nhánh `main`.

---

## Bước 4: Kiểm tra kết nối

1. Đợi khoảng **1–2 phút** để GitHub Pages cập nhật thay đổi mới.
2. Mở đường link kiểm tra trên trình duyệt:
   <https://ttrieuh.github.io/hoa11-luyen-thi/?tgtest=1>
3. Nếu cấu hình đúng, trang web hiện thông báo **"Đã gửi tin nhắn kiểm tra tới Telegram!"** và bot sẽ nhắn về Telegram của bạn: `✅ Trạm Hóa 11 đã kết nối Telegram thành công!`.

---

## Bước 5: Cách tổ chức thi đấu cho cả lớp

1. Đặt một **mã phòng thi** ngắn gọn (chỉ gồm chữ không dấu, số, dấu gạch ngang `-`, dài 3–20 ký tự), ví dụ: `11A1-TUAN1` hoặc `ONHK1-01`.
2. Gửi mã phòng thi này cho cả lớp qua Zalo/Telegram.
3. Học sinh mở trang web, nhập **Họ tên + Lớp**, gõ mã vào ô **🏁 Phòng thi đấu lớp** rồi bấm **Vào phòng**.
   - Tất cả học sinh dùng cùng mã sẽ nhận **cùng một đề 28 câu** với **cùng thứ tự câu hỏi và đáp án**, đảm bảo công bằng tuyệt đối.
4. Khi học sinh nộp bài, Telegram tự động nhận được: tên, lớp, điểm/10, số câu đúng, thời gian làm, **số lần rời tab**, **lượt làm thứ mấy** (`lượt #1`, `lượt #2`…) và bài học cần ôn.
5. Khi tổng hợp xếp hạng: ưu tiên lọc các bài nộp **`lượt #1`**, xếp theo **điểm cao hơn**, nếu bằng điểm xét **thời gian làm nhanh hơn** và kiểm tra **số lần rời tab**.
6. Ngoài ra, cả lớp có thể cùng tham gia **📅 Thử thách hằng ngày** (10 câu chung toàn lớp mỗi ngày, tự đổi đề lúc 0h).

---

## Lưu ý bảo mật quan trọng

- Vì đây là trang web tĩnh chạy hoàn toàn trên GitHub Pages (không có máy chủ trung gian), **Token và Chat ID nằm công khai trong mã nguồn `js/config.js`**.
- Do đó, **chỉ tạo một bot riêng dùng cho lớp học này**, tuyệt đối không dùng chung bot có quyền quản trị hệ thống hay chứa thông tin nhạy cảm khác.
- Nếu phát hiện có người lạ spam tin nhắn vào bot: vào lại `@BotFather` trên Telegram, gửi lệnh `/revoke`, chọn bot đó để hủy Token cũ và nhận Token mới, sau đó cập nhật lại vào `js/config.js`.
