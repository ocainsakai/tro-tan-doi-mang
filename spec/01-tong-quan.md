# 01 — Tổng quan sản phẩm

## 1. Bối cảnh

"Tro tàn trả mạng" là một kịch bản sát cho 6 người chơi và 1 GM (quản trò), chia thành 5 vòng. Trong mỗi vòng, GM lần lượt công bố manh mối, trao thẻ kín riêng cho từng người và giữ lại một số thẻ để rút ra đúng thời điểm. Cuối buổi, cả bàn điền phiếu để chốt vụ án.

Khi chơi bằng thẻ giấy, GM phải tự nhớ thẻ nào đã mở và thẻ kín nào đã trao cho ai, còn các phiếu thì dễ thất lạc. Web app này số hóa bàn thẻ để:

- GM điều phối việc mở thẻ theo từng vòng trên một màn hình.
- Mỗi người chơi xem trên thiết bị của mình đúng các thẻ công khai và thẻ kín được trao cho họ.
- Cả bàn cùng điền Phiếu A, Phiếu B và Phiếu năng lực ngay trên web.

## 2. Mục tiêu

| # | Mục tiêu | Đo bằng |
|---|----------|---------|
| G1 | GM nắm được toàn bộ 35 thẻ, vòng hiện tại và thẻ nào đã mở | Thanh số liệu và bộ lọc |
| G2 | Thẻ kín chỉ đến tay đúng người | Người chơi khác không thấy thẻ kín không phải của mình trên giao diện |
| G3 | 7 thiết bị (1 GM, 6 người chơi) thấy cùng một trạng thái | Dữ liệu đồng bộ qua Supabase Realtime trong vài giây |
| G4 | Không cần cài đặt | Chạy bằng trình duyệt; host tĩnh miễn phí |
| G5 | Có bản dự phòng khi mất mạng | Chạy offline trên một máy, lưu trong localStorage |

## 3. Người dùng

| Vai trò | Mô tả | Thiết bị điển hình |
|---------|-------|--------------------|
| **GM / Quản trò** | Điều khiển tiến trình, mở thẻ, trao thẻ kín, trả kết quả Phiếu năng lực | Laptop, có thể chiếu lên màn hình lớn |
| **Người chơi** (6 nhân vật) | Đọc thẻ đã mở, đọc thẻ kín của mình, điền phiếu | Điện thoại |
| **Màn hình chung** | Một máy ở chế độ người chơi, chiếu cho cả bàn | TV hoặc máy chiếu |

Sáu nhân vật: Kiều Nhiên, Hạ Vũ, Lâm Tích, Bạch Sa, Ninh An, Thẩm Độ (chi tiết trong [02](02-noi-dung-tro-choi.md)).

## 4. Phạm vi

### Trong phạm vi (MVP hiện tại)

- Đăng nhập theo mã phòng, vai trò và PIN.
- Bàn thẻ: 35 thẻ chia theo 5 vòng, lọc theo loại, tìm kiếm.
- GM mở thẻ; người chơi chỉ đọc được thẻ đã mở.
- Thẻ kín chỉ hiện với người được trao.
- Đổi tên hiển thị của người chơi.
- Ghi chú bàn chơi (hiện mới lưu, chưa hiển thị — xem KI-07).
- Phiếu A, Phiếu B, Phiếu năng lực.
- Xuất trạng thái ra file JSON; in thẻ.
- Đồng bộ nhiều thiết bị qua Supabase (tùy chọn).
- Chạy local bằng Node.js hoặc PowerShell; host tĩnh (GitHub Pages).

### Ngoài phạm vi (MVP)

- Tài khoản người dùng thật, đổi PIN, phân quyền phía server.
- Giấu nội dung thẻ khỏi mã nguồn phía trình duyệt.
- Quản lý nhiều kịch bản; trình soạn thẻ.
- Hẹn giờ vòng chơi, chat, gọi thoại.
- Nhập lại file JSON đã xuất.
- Đa ngôn ngữ (app chỉ có tiếng Việt).

## 5. Giả định và ràng buộc

- Mỗi buổi chơi dùng **một mã phòng**; mặc định là `TRO-130409`.
- Người chơi đều là người quen, nên bảo mật ở mức "không lộ khi dùng bình thường", không chống được người cố tình đọc source (xem [07](07-phan-quyen-va-bao-mat.md)).
- Phải có mạng thì mới đồng bộ được; khi không có mạng, mỗi thiết bị giữ trạng thái riêng.
- Trình duyệt hỗ trợ: Chrome, Edge, Firefox bản mới (cần thẻ `<dialog>` và `localStorage`).
- Nội dung thẻ được viết cứng trong `app.js` và chỉ áp dụng cho kịch bản này.
