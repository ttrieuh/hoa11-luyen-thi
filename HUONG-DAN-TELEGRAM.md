# Hướng dẫn tạo Bot Telegram và giấu kín Token bằng Cloudflare Worker

Hướng dẫn này giúp bạn nhận điểm thi, thời gian làm bài và số lần rời tab của học sinh về Telegram **mà không bị lộ Token Bot trên GitHub** (làm được hoàn toàn trên điện thoại, miễn phí).

---

## Bước 1: Tạo Bot Telegram và lấy Chat ID

### 1.1. Tạo bot với @BotFather
1. Mở **Telegram**, tìm `@BotFather` (có dấu tích xanh chính thức).
2. Bấm **Start** → gửi lệnh `/newbot`.
3. Đặt **tên hiển thị** cho bot (VD: `Trạm Hóa 11`).
4. Đặt **username** cho bot — bắt buộc kết thúc bằng `bot` (VD: `tramhoa11_lop_bot`).
5. Sao chép lại **Token** do BotFather gửi về (dạng `123456789:ABC...`).

### 1.2. Lấy Chat ID
- **Nhận riêng cho bạn:** Mở bot vừa tạo → bấm **Start** → nhắn 1 tin bất kỳ (VD: `hi`).
- **Hoặc nhận vào nhóm lớp:** Thêm bot vào nhóm Telegram của lớp → nhắn 1 tin trong nhóm.
- Mở trình duyệt điện thoại, vào địa chỉ (thay `<TOKEN>` bằng token vừa copy):
  `https://api.telegram.org/bot<TOKEN>/getUpdates`
- Tìm số sau `"chat":{"id":...}` — đó là **Chat ID** (nếu là nhóm thì là số âm, VD `-1001234567890`).

---

## Bước 2: Tạo cầu nối Cloudflare Worker (giữ kín 100% Token)

1. Trên trình duyệt điện thoại, vào <https://dash.cloudflare.com> và đăng ký/đăng nhập miễn phí bằng email (chọn gói Free, không cần thẻ ngân hàng).
2. Ở menu chính, vào **Compute (Workers)** → bấm **Create** → **Create Worker** (hoặc **Start with Hello World!**).
3. Đặt tên ngắn gọn (VD: `tramhoa11-tg`), bấm **Deploy** ở góc dưới/trên.
4. Sau khi Deploy xong, bấm **Edit code**:
   - Xóa hết đoạn code mẫu mặc định trong ô soạn thảo.
   - Mở tệp [`cloudflare-worker.js`](https://github.com/ttrieuh/hoa11-luyen-thi/blob/main/cloudflare-worker.js) trên GitHub, copy toàn bộ nội dung và dán vào ô code của Cloudflare.
   - Bấm **Deploy** để lưu code.

---

## Bước 3: Lưu Token và Chat ID vào mục Secret (bí mật)

1. Thoát khỏi màn hình Edit code về trang chi tiết của Worker vừa tạo.
2. Vào tab **Settings** → mục **Variables and Secrets** → bấm **+ Add**.
3. Thêm biến thứ nhất:
   - **Type:** chọn **`Secret`** (quan trọng để mã hóa kín).
   - **Variable name:** `TELEGRAM_BOT_TOKEN`
   - **Value:** dán **Token** lấy ở Bước 1 → bấm **Save**.
4. Bấm **+ Add** thêm biến thứ hai:
   - **Type:** chọn **`Secret`**.
   - **Variable name:** `TELEGRAM_CHAT_ID`
   - **Value:** dán **Chat ID** lấy ở Bước 1 → bấm **Save**.
5. Nếu Cloudflare hiện nút **Deploy** lại để áp dụng biến mới, hãy bấm xác nhận.
6. Sao chép đường link Worker ở ngay đầu trang (dạng `https://tramhoa11-tg.xxxx.workers.dev`).

---

## Bước 4: Gắn link Worker vào `js/config.js`

Bạn có thể gửi trực tiếp đường link `https://...workers.dev` (không chứa Token) cho trợ lý điền giúp, hoặc tự sửa trên GitHub:

1. Mở repo trên GitHub → thư mục `js` → tệp `config.js` → bấm biểu tượng cây bút ✏️.
2. Dán link Worker vào dòng `REPORT_ENDPOINT`:
   ```js
   window.HOA11_CONFIG = {
     REPORT_ENDPOINT: 'https://tramhoa11-tg.xxxx.workers.dev',
     TELEGRAM_BOT_TOKEN: '',
     TELEGRAM_CHAT_ID: '',
     TEACHER_NAME: 'Thầy Triều',
     SEND_ALL_ATTEMPTS: true
   };
   ```
   *(Để trống `TELEGRAM_BOT_TOKEN` và `TELEGRAM_CHAT_ID` vì đã cất kín trong Cloudflare).*
3. Bấm **Commit changes…** lên nhánh `main`.

---

## Bước 5: Kiểm tra & Tổ chức thi đấu

1. Đợi khoảng **1–2 phút** cho GitHub Pages cập nhật.
2. Mở link kiểm tra trên điện thoại:
   <https://ttrieuh.github.io/hoa11-luyen-thi/?tgtest=1>
3. Nếu thành công, web báo **"Đã gửi tin nhắn kiểm tra tới Telegram!"** và bot nhắn về Telegram: `✅ Trạm Hóa 11 đã kết nối Telegram thành công qua Cloudflare Worker!`.
4. **Tổ chức thi đấu lớp:** Đặt mã phòng (VD `11A1-TUAN1`) gửi cho lớp. Học sinh vào **🏁 Phòng thi đấu lớp**, nhập tên + mã để cả lớp làm chung 1 đề. Xếp hạng theo điểm cao nhất, bằng điểm xét thời gian nhanh hơn, ưu tiên `lượt #1` và kiểm tra số lần rời tab.

---

## Phụ lục: Cách điền trực tiếp (không qua Cloudflare)

Nếu chỉ dùng tạm nội bộ và không muốn tạo tài khoản Cloudflare, bạn có thể bỏ trống `REPORT_ENDPOINT` rồi điền trực tiếp `TELEGRAM_BOT_TOKEN` và `TELEGRAM_CHAT_ID` vào `js/config.js`.

> **Cảnh báo bảo mật cho cách trực tiếp:** Token sẽ hiển thị công khai trong mã nguồn trên GitHub. Chỉ dùng một bot phụ riêng cho việc này; nếu bị spam, hãy vào `@BotFather` gửi `/revoke` để đổi Token mới.
