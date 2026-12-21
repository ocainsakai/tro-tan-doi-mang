# 08 — Triển khai và vận hành

## 1. Môi trường

| Môi trường | Cách chạy | Ai truy cập được | Đồng bộ |
|------------|-----------|------------------|---------|
| Mở file trực tiếp | Bấm đúp `index.html` (`file://`) | Máy đó | Có thể chạy, nhưng không đảm bảo |
| Local (Node) | Bấm đúp `start-web.cmd` (cần Node.js) → `http://localhost:5173` | Máy đó và các máy cùng Wi-Fi qua `http://<IP LAN>:5173` | ✔ |
| Local (PowerShell) | `start-web.cmd` tự chuyển sang khi không có Node | Chỉ máy đó (`localhost`) | ✔ |
| **Production** | GitHub Pages từ nhánh `main`, thư mục `/ (root)` | Internet: https://ocainsakai.github.io/tro-tan-doi-mang/ | ✔ |

Với server local, phải để cửa sổ `start-web.cmd` mở suốt buổi chơi.

## 2. Triển khai lên GitHub Pages

1. Push code lên nhánh `main` của `ocainsakai/tro-tan-doi-mang`.
2. Cài đặt một lần: Settings → Pages → Source: *Deploy from a branch* → Branch: `main` / `/ (root)` → Save.
3. Mỗi lần push, GitHub tự build lại (1–2 phút) và giữ HTTPS.
4. Vì không có bước build, trong repo **PHẢI** có `index.html` ở thư mục gốc.

Lựa chọn khác, cũng miễn phí và không cần lệnh build: Netlify, Vercel, Cloudflare Pages (thư mục xuất bản là thư mục gốc).

## 3. Cấu hình Supabase

1. Tạo project trên supabase.com (gói Free).
2. Mở SQL Editor, dán toàn bộ `supabase-schema.sql` rồi Run. Chạy lại nhiều lần vẫn an toàn.
3. Vào Project Settings → API, lấy **Project URL** và **publishable/anon key**, điền vào `supabase-config.js`.
4. Commit và push. Mở web, thanh trên cùng phải hiện "Đã nối mạng".

Lưu ý gói Free: project bị tạm dừng sau một thời gian không hoạt động. Trước buổi chơi nên mở dashboard để kiểm tra project còn đang chạy.

### Xử lý sự cố đồng bộ

| Nhãn hiện ra | Nguyên nhân thường gặp | Cách xử lý |
|--------------|------------------------|-----------|
| Chưa nối mạng | Không tải được CDN supabase-js, hoặc config trống | Kiểm tra mạng và `supabase-config.js` |
| Lỗi cấu hình | Sai URL/key, chưa tạo bảng, hoặc project đang tạm dừng | Chạy lại schema; khôi phục project |
| Lỗi kênh mạng | Bảng chưa nằm trong publication realtime | Chạy lại đoạn `alter publication` trong schema |
| Lỗi đồng bộ | Upsert bị từ chối (RLS hoặc mạng) | Xem Console; kiểm tra policy |

## 4. Checklist trước buổi chơi (GM)

- [ ] Mở link production, thấy "Đã nối mạng".
- [ ] Đổi PIN trong `app.js` nếu người chơi đã từng thấy PIN cũ (KI-06); push lại và đợi Pages build xong.
- [ ] Thống nhất mã phòng (xem [07 §5](07-phan-quyen-va-bao-mat.md)).
- [ ] GM đăng nhập, để vòng "Tổng quan", kiểm tra chưa có thẻ nào bị mở từ buổi trước. Nếu còn, tạm thời xóa dòng của phòng trong bảng `room_states` trên Supabase (cho tới khi có FR-IO-05).
- [ ] Gửi link và mã phòng cho 6 người chơi; từng người đăng nhập bằng PIN của mình.
- [ ] Kiểm tra trên một máy người chơi: thẻ chưa mở đang bị khóa.
- [ ] Chuẩn bị đạo cụ vật lý: 4 mẫu tro, SỚ-3B và ổ khóa 6 vòng, chiếc đèn đen (đáy kép ĐÈN-01), thẻ V3-02 và V5-01.

## 5. Trong và sau buổi chơi

- Xuất trạng thái JSON sau mỗi vòng để có bản dự phòng.
- Một máy mất kết nối: tải lại trang thì máy đó lấy lại trạng thái từ server.
- Kết thúc buổi: xuất JSON lần cuối để lưu kết quả Phiếu A, B và PNL.

## 5b. Hình ảnh

- Bản đồ và ảnh minh hoạ là SVG trong `assets/`, sinh bằng `node tools/gen-art.mjs`.
- Muốn chỉnh bản đồ: sửa `tools/art/maps.mjs` (toạ độ theo khung 1134×756 của ảnh gốc trong `Sơ đồ/`). Muốn chỉnh minh hoạ: sửa hàm của thẻ trong `tools/art/cards.mjs`. Sau đó chạy lại lệnh trên.
- Muốn dùng ảnh khác (ví dụ ảnh chụp đạo cụ thật): đặt file vào `assets/` và gán `map:` (bản đồ) hoặc đổi file `assets/cards/<mã>.svg`.

## 6. Quản lý phiên bản

- Mã nguồn quản lý bằng git trên GitHub, nhánh chính là `main`, và nhánh này chính là bản production.
- Khi đổi nội dung thẻ: sửa `app.js`, cập nhật [02](02-noi-dung-tro-choi.md) và số thẻ trên các nút vòng trong `index.html` (KI-15).
- Khi đổi cấu trúc state: tăng phiên bản khóa localStorage (xem [05 §3](05-du-lieu-va-trang-thai.md)).
