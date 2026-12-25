# Spec — Tro tàn trả mạng · Bàn thẻ manh mối

Bộ tài liệu đặc tả cho web app điều phối thẻ manh mối của kịch bản sát (murder mystery) **"Tro tàn trả mạng"**, chơi 6 người kèm 1 GM.

- Mã nguồn: các file ở thư mục cha (`index.html`, `app.js`, `styles.css`, `supabase-config.js`, `supabase-schema.sql`, `server.mjs`, `start-web.*`).
- Repo: https://github.com/ocainsakai/tro-tan-doi-mang
- Bản đang chạy: https://ocainsakai.github.io/tro-tan-doi-mang/
- Phiên bản được đặc tả: bản MVP đang có trên nhánh `main` (ngày viết: 2026-12-21).

## Cách đọc

Spec mô tả **hành vi hiện tại** của app. Chỗ nào code làm khác với ý định thiết kế, spec ghi ý định ở phần yêu cầu và ghi lệch ở [09 — Vấn đề đã biết](09-van-de-da-biet-va-lo-trinh.md) bằng mã `KI-xx`.

| # | File | Nội dung | Người đọc chính |
|---|------|----------|-----------------|
| 01 | [Tổng quan sản phẩm](01-tong-quan.md) | Mục đích, người dùng, phạm vi, giả định | Mọi người |
| 02 | [Nội dung trò chơi](02-noi-dung-tro-choi.md) | Nhân vật, vòng chơi, loại thẻ, danh mục 38 thẻ, các phiếu | GM, người viết kịch bản |
| 03 | [Yêu cầu chức năng](03-yeu-cau-chuc-nang.md) | Tính năng theo mô-đun, tiêu chí chấp nhận | Dev, tester |
| 04 | [Giao diện](04-giao-dien.md) | Màn hình, bố cục, thành phần, responsive, in ấn | Dev, designer |
| 05 | [Dữ liệu và trạng thái](05-du-lieu-va-trang-thai.md) | Mô hình thẻ, state, localStorage, bảng Supabase | Dev |
| 06 | [Kiến trúc và đồng bộ](06-kien-truc-va-dong-bo.md) | Thành phần, luồng khởi động, luồng đồng bộ realtime | Dev |
| 07 | [Phân quyền và bảo mật](07-phan-quyen-va-bao-mat.md) | Ma trận quyền, mô hình đe dọa | Dev, GM |
| 08 | [Triển khai và vận hành](08-trien-khai-va-van-hanh.md) | Chạy local, GitHub Pages, Supabase, checklist buổi chơi | GM, người vận hành |
| 09 | [Vấn đề đã biết và lộ trình](09-van-de-da-biet-va-lo-trinh.md) | Lỗi, lệch spec, hướng phát triển | Dev, chủ sản phẩm |
| 10 | [Thuật ngữ](10-thuat-ngu.md) | Từ vựng dùng trong spec và trong app | Mọi người |

Kịch bản kiểm thử (Gherkin, viết trước dạng mã giả) nằm ở [`../testcase`](../testcase/README.md). Mỗi kịch bản gắn tag trỏ về mã `FR-…` hoặc `KI-…` trong spec này.

## Quy ước

- **Mã yêu cầu:** `FR-<mô-đun>-<số>` cho yêu cầu chức năng, `NFR-<số>` cho yêu cầu phi chức năng, `KI-<số>` cho vấn đề đã biết.
- **Mức bắt buộc:** **PHẢI** (bắt buộc), **NÊN** (khuyến nghị), **CÓ THỂ** (tùy chọn).
- **Trạng thái** của từng yêu cầu: ✅ đã có · ⚠️ có nhưng lệch (xem KI) · ⏳ chưa làm.
- Tên trường dữ liệu và ID trong code được viết trong `backtick`.

> ⚠️ **Cảnh báo spoiler:** file 02 chứa lời giải và nội dung thẻ. Người chơi không nên đọc thư mục này.
