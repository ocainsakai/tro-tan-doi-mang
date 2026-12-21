# 10 — Thuật ngữ

| Thuật ngữ | Nghĩa |
|-----------|-------|
| **Kịch bản sát** | Thể loại nhập vai phá án: mỗi người nhận một nhân vật, cùng tìm ra sự thật qua nhiều vòng manh mối. |
| **GM / Quản trò** | Người điều khiển buổi chơi: mở thẻ, trao thẻ kín, trả lời câu hỏi. Không đóng vai nhân vật. |
| **Phòng / Mã phòng** | Một buổi chơi. Các thiết bị nhập cùng mã phòng thì dùng chung trạng thái. |
| **Vòng** | Một giai đoạn của kịch bản (1–5). "Tổng quan" (vòng 0) là chế độ xem tất cả. |
| **Thẻ / Manh mối** | Một đơn vị thông tin, có mã (V1-01…), loại, tiêu đề, nội dung. |
| **Mở thẻ** | GM công bố thẻ; sau đó người chơi đọc được nội dung. Lưu trong `opened`. |
| **Trao kín** | Mở một thẻ `secret`. Chỉ người trong `assignedTo` thấy thẻ. |
| **Thẻ công khai** (`public`) | Thẻ mọi người đều thấy sau khi mở. |
| **Thẻ kín** (`secret`) | Thẻ chỉ dành cho một người. |
| **Thẻ GM giữ** (`gm`) | Thẻ người chơi không bao giờ thấy trên app; GM đọc hoặc đưa đạo cụ vật lý. |
| **Đạo cụ** (`prop`) | Thẻ gắn với vật thật: mẫu tro, tờ sớ. |
| **Mẫu tro (A–D)** | Bốn mẫu vật để so sánh; trường `sample`. |
| **Hòm phụ 3B** | Hòm khóa bằng ổ 6 số; mở được khi giải tờ SỚ-3B. |
| **Trigger** | Điều kiện để GM phát thẻ. |
| **Phiếu A** | Phiếu cả nhóm khôi phục vụ án (5 câu). |
| **Phiếu B** | Phiếu cả bàn chọn một hướng kết thúc (Giao nộp / Che giấu / Phán xét). |
| **PNL — Phiếu năng lực** | Phiếu riêng của từng nhân vật: mục tiêu, câu hỏi, và kết quả GM trả lời kín. |
| **Chế độ GM** | Góc nhìn thấy mọi thẻ và mở được thẻ. |
| **Viewer** | Nhân vật đang dùng làm góc nhìn khi ở chế độ người chơi. |
| **State** | Toàn bộ dữ liệu động của app (xem [05](05-du-lieu-va-trang-thai.md)). |
| **Shared state** | Phần state được đồng bộ giữa các thiết bị. |
| **Supabase** | Dịch vụ Postgres và Realtime dùng để đồng bộ. |
| **RLS** | Row Level Security: quy tắc phân quyền theo dòng trong Postgres. |
| **Upsert** | Ghi đè nếu dòng đã có, tạo mới nếu chưa có. |
| **MVP** | Bản tối thiểu dùng được; chấp nhận một số giới hạn về bảo mật và tính năng. |
