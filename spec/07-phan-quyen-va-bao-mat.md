# 07 — Phân quyền và bảo mật

## 1. Ma trận quyền (thiết kế mong muốn so với hiện trạng)

| Hành động | GM | Người chơi (mong muốn) | Người chơi (hiện trạng) |
|-----------|----|------------------------|-------------------------|
| Xem nội dung thẻ công khai đã mở | ✔ | ✔ | ✔ |
| Xem nội dung thẻ chưa mở | ✔ | ✘ | ✘ (đã sửa KI-04) |
| Xem `trigger` của thẻ | ✔ | ✘ | ✘ (đã sửa KI-04) |
| Xem thẻ kín của mình (đã trao) | ✔ | ✔ | ✔, chỉ sau khi trao |
| Xem thẻ kín của người khác | ✔ | ✘ | ✘ (đã sửa KI-03) |
| Xem thẻ GM giữ | ✔ | ✘ | ✘ trên giao diện (đã sửa KI-02); vẫn đọc được trong source (KI-06) |
| Mở hoặc trao thẻ | ✔ | ✘ | ✘ (đã sửa KI-02) |
| Đổi vòng chung | ✔ | ✘ | ⚠️ được (KI-14) |
| Đổi tên người chơi | ✔ | ✘ | ⚠️ được (KI-14) |
| Điền Phiếu A, Phiếu B của mình | — | ✔ | ✔ |
| Xem Phiếu A, B của người khác | ✔ (chỉ đọc) | ✘ | ✘ (đã sửa KI-13) |
| Điền PNL của mình (vòng, mục tiêu, câu hỏi) | — | ✔ | ✔ |
| Trả kết quả PNL | ✔ | ✘ | ✘ (ô chỉ đọc) |
| Xem hoặc sửa PNL của người khác, kể cả ô kết quả GM | ✔ (chỉ sửa ô kết quả) | ✘ | ✘ (đã sửa KI-13) |
| Thêm ghi chú | ✔ | ✔ | ✔ |

## 2. Dữ liệu nhạy cảm và nơi nằm

| Dữ liệu | Nằm ở | Ai đọc được |
|---------|-------|-------------|
| Toàn văn 35 thẻ, kể cả thẻ GM giữ và thẻ kín | `app.js` (repo GitHub công khai, web công khai) | **Bất kỳ ai** |
| PIN của 7 tài khoản | `app.js` (nút hiện PIN đã bị bỏ — KI-05) | **Bất kỳ ai đọc source** (KI-06) |
| Mã ổ khóa Hòm phụ 3B | `app.js` (`note` của SỚ-3B); trùng với PIN GM và mã phòng mặc định | **Bất kỳ ai** |
| Supabase publishable key | `supabase-config.js` | Bất kỳ ai. Không sao, vì key này được thiết kế để công khai; quyền thật nằm ở RLS |
| Phiếu của từng người chơi | Bản ghi `<phòng>:p:<id>`, `<phòng>:gm:<id>` | Trên app: chỉ chủ phiếu và GM. Ai có key vẫn truy vấn trực tiếp được (KI-17) |
| Trạng thái mọi phòng | Bảng `room_states` | Bất kỳ ai có key: đọc, ghi, liệt kê được mọi phòng (KI-17) |

## 3. Mô hình đe dọa

Bối cảnh: bạn bè chơi với nhau, mục tiêu là "không lộ khi dùng bình thường".

| # | Mối đe dọa | Khả năng | Ảnh hưởng | Hiện trạng | Giảm thiểu đề xuất |
|---|-----------|----------|-----------|-----------|--------------------|
| T1 | Người chơi tò mò bật công tắc GM hoặc bấm tên người khác | Cao (chỉ cần một cú bấm) | Lộ toàn bộ kịch bản | ✅ Đã chặn (KI-02, KI-03) | — |
| T2 | Người chơi bấm "Hiện tài khoản bản thử" rồi đăng nhập GM | Cao | Lộ toàn bộ, điều khiển được bàn | ✅ Đã bỏ nút (KI-05) | Đổi PIN GM nếu người chơi từng thấy PIN cũ |
| T3 | Người chơi xem source hoặc repo | Trung bình | Lộ toàn bộ | Không chặn | Tách nội dung khỏi client (06 §5) |
| T4 | Người lạ có key ghi đè hoặc xóa trạng thái phòng | Thấp | Mất tiến trình buổi chơi | Không chặn | RLS theo thành viên phòng; mã phòng ngẫu nhiên; GM xuất JSON dự phòng |
| T5 | Chèn HTML qua tên người chơi (XSS lưu trữ, đồng bộ đến mọi máy) | Thấp | Chạy script trên mọi thiết bị | ✅ Đã escape (KI-21) | — |
| T6 | Người chơi đăng nhập làm reset tiến trình phòng | Trung bình (vô tình) | Mất tiến trình | ✅ Đã sửa (KI-01) | — |

## 4. Quy tắc bắt buộc

- **KHÔNG ĐƯỢC** đưa `service_role` key vào bất kỳ file nào phía client.
- Mọi chuỗi do người dùng nhập **PHẢI** đi qua `escapeHtml()` trước khi gán vào `innerHTML`.
- Trước khi mở cho người ngoài nhóm bạn bè: **PHẢI** thay policy `using (true)` bằng RLS dựa trên tài khoản, và **PHẢI** tách nội dung thẻ khỏi client.

## 5. Khuyến nghị cho buổi chơi hiện tại (chưa sửa code)

1. Dùng mã phòng riêng cho từng buổi, ví dụ `TRO-` kèm 6 ký tự ngẫu nhiên. GM đăng nhập trước để tạo phòng, rồi mới gửi mã cho người chơi.
2. Đổi PIN trong `app.js` nếu người chơi từng thấy PIN cũ, vì trước đây nút "Hiện tài khoản bản thử" hiện công khai các PIN.
3. GM bấm "Xuất trạng thái" sau mỗi vòng để có bản dự phòng.
