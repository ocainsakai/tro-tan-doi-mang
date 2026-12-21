# Tro tàn trả mạng — Bàn thẻ manh mối

Mở `index.html` bằng Chrome, Edge hoặc Firefox.

## Có sẵn

- 35 thẻ/tờ theo tài liệu kịch bản: Vòng 1–5, Hòm phụ 3B, thẻ kín, thẻ GM giữ và 4 mẫu tro.
- Chế độ GM để mở thẻ, trao thẻ kín, chuyển vòng và xuất trạng thái JSON.
- Chế độ người chơi để chọn nhân vật và chỉ xem thẻ kín được trao cho mình.
- Phiếu A, Phiếu B, Phiếu năng lực cho 6 người và ghi chú bàn chơi.
- In thẻ bằng nút “In thẻ”.

## Lưu ý

Đây là bản MVP không cần cài đặt. Trạng thái lưu trong `localStorage` của trình duyệt trên thiết bị đang mở. Vì vậy bản này phù hợp cho GM điều phối trên một máy hoặc trình chiếu chung; để sáu thiết bị đồng bộ thời gian thực cần nối thêm một backend như Firebase hoặc Supabase.

## Bật đồng bộ Supabase

1. Tạo một project Supabase.
2. Mở SQL Editor, dán toàn bộ nội dung `supabase-schema.sql` và chạy.
3. Mở `supabase-config.js`, điền Project URL và publishable/anon key trong phần API của project.
4. Đưa thư mục web lên hosting tĩnh hoặc chạy qua local web server. Nếu dùng trên Windows có Node.js, bấm đúp `start-web.cmd`; web sẽ mở ở `http://localhost:5173`.
5. Để người cùng Wi-Fi truy cập, lấy dòng `http://192.168...:5173` mà cửa sổ server in ra rồi gửi đúng địa chỉ đó cho 6 người chơi. Máy chủ phải giữ cửa sổ `start-web.cmd` mở trong suốt buổi chơi.

Khi cấu hình đúng, thanh trên cùng sẽ chuyển từ “Chưa nối mạng” sang “Đã nối mạng”. Trạng thái mở thẻ, chuyển vòng, ghi chú và phiếu sẽ được ghi vào bảng `room_states` và phát qua Realtime. Policy trong SQL là policy MVP theo mã phòng; trước khi dùng công khai cần thay bằng RLS dựa trên tài khoản thật.

Lưu ý bảo mật: bản MVP vẫn chứa nội dung thẻ trong JavaScript phía trình duyệt, nên người chơi rành kỹ thuật có thể xem source. Muốn khóa kín thật, cần chuyển nội dung thẻ và việc trao thẻ vào server/Edge Function ở bước hoàn thiện.
