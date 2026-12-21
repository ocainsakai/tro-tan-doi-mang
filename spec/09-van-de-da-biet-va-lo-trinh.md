# 09 — Vấn đề đã biết và lộ trình

Mức độ: 🔴 Cao (lộ kịch bản hoặc mất dữ liệu) · 🟠 Trung bình (ảnh hưởng trải nghiệm) · 🟢 Thấp.
Vị trí: dòng trong `app.js` ở bản `main` hiện tại.

## 1. Danh sách vấn đề

| Mã | Mức | Vấn đề | Vị trí | Hướng sửa |
|----|-----|--------|--------|-----------|
| KI-01 | ✅ Đã sửa (trước đó 🔴) | **Đăng nhập có thể đè mất tiến trình của phòng.** Khi tải trang, `initRealtime()` đã tạo client theo `roomCode` đang lưu. Lúc đăng nhập, `saveState()` gọi `pushRemote()` **trước khi** lấy trạng thái phòng mới, nên upsert trạng thái cũ của máy lên phòng vừa nhập. Xảy ra khi mã phòng nhập vào khác mã đang lưu trên máy. | `initAuth` (dòng 131), `saveState`, `pushRemote` | Lúc đăng nhập chỉ ghi localStorage, không đẩy lên. Trong `initRealtime`, lấy dữ liệu server trước, và chỉ đẩy khi phòng chưa tồn tại và người đăng nhập là GM. |
| KI-02 | ✅ Đã sửa (trước đó 🔴) | Công tắc "Chế độ GM" không kiểm tra `session.role`. Người chơi bật lên là thấy mọi thẻ và mở được thẻ. | dòng 47 `index.html`, dòng 203 | Ẩn hoặc vô hiệu công tắc khi `session.role !== 'gm'`. `isVisible` và `openCard` phải dựa trên `session.role`, không chỉ `gmMode`. |
| KI-03 | ✅ Đã sửa (trước đó 🔴) | Người chơi bấm tên người khác ở sidebar thì `viewer` đổi theo, nên đọc được thẻ kín của người đó. | dòng 106 | Với người chơi, cố định `viewer = session.id` và bỏ sự kiện bấm. |
| KI-04 | ✅ Đã sửa (trước đó 🔴) | Cửa sổ chi tiết lộ nội dung thẻ chưa mở: `revealed = isOpen \|\| (canOpen && !gmMode)` cho người chơi đọc mọi thẻ công khai, đạo cụ và thẻ kín của mình khi GM chưa mở. `trigger` cũng luôn hiện với người chơi. | dòng 170–173 | `revealed = gmMode \|\| isOpen`. Chỉ hiện `trigger` khi đang là GM. |
| KI-05 | ✅ Đã sửa (trước đó 🔴) | Nút "Hiện tài khoản bản thử" hiện PIN của cả 7 tài khoản, kể cả GM. | dòng 133 | Bỏ nút ở bản dùng thật. |
| KI-06 | 🔴 | Nội dung thẻ, PIN và mã khóa nằm trong JS phía client, trên repo công khai. | `app.js` | Lộ trình P3 (mục 2). |
| KI-07 | ✅ Đã sửa 2026-12-22 (trước đó 🟠) | Ghi chú bàn chơi được lưu nhưng không hiển thị ở đâu; không sửa hay xóa được. | dòng 207 | Thêm khối danh sách ghi chú. |
| KI-08 | 🟢 | Trường `back` và `note` của thẻ không hiển thị. | `openCard` | Hiện trong cửa sổ chi tiết (chỉ GM). |
| KI-09 | ✅ Đã sửa 2026-12-22 (trước đó 🟠) | Không đóng lại được thẻ đã mở; không có nút làm lại ván mới. | — | Thêm "Đóng thẻ" (GM) và "Ván mới" có hộp xác nhận. |
| KI-10 | ✅ Đã sửa 2026-12-22 (trước đó 🟠) | Mỗi lần nhận cập nhật từ máy khác, `render()` dựng lại khu phiếu nên **mất chữ đang gõ** chưa lưu. | `render` → `renderForms` | Không vẽ lại khu phiếu khi đang focus; hoặc chỉ cập nhật giá trị các ô. |
| KI-11 | 🟠 | Upsert cả state, ai ghi sau thắng: thay đổi gần như đồng thời của hai máy sẽ đè nhau. Từ 2026-12-22 phiếu đã tách ra bản ghi riêng nên không còn bị ảnh hưởng; vẫn còn với thẻ đã mở, vòng, tên, ghi chú. | `pushRemote` | Ghi theo phần nhỏ (06 §5) hoặc dùng phiên bản và trộn khi xung đột. |
| KI-12 | ✅ Đã sửa 2026-12-22 (trước đó 🟠) | Màn hình ≤ 600px ẩn mọi nút ghost, nên trên điện thoại không có nút Đăng xuất, Xuất, In. | `styles.css` | Gom các nút vào menu ⋯ trên di động. |
| KI-13 | ✅ Đã sửa 2026-12-22 (trước đó 🟠) | PNL: mọi người xem và sửa được phiếu của mọi nhân vật, kể cả ô "GM trả kết quả kín". `pnl.player` là trạng thái chung nên một máy chọn nhân vật khác thì mọi máy chuyển theo. | `renderForms`/`renderPnlBox` | Người chơi chỉ thấy PNL của mình; ô kết quả chỉ GM sửa được; chuyển `pnl.player` sang trạng thái riêng của thiết bị. |
| KI-14 | 🟠 | Người chơi đổi được vòng, tên người chơi, và những thay đổi này đồng bộ cho cả phòng. | dòng 199, 205 | Chỉ GM mới thấy và dùng được các điều khiển này. |
| KI-15 | 🟢 | Số thẻ trên các nút vòng (35, 8, 6, 8, 12, 1) được viết cứng trong HTML. | `index.html` dòng 53–58 | Tính từ `cards` khi render. |
| KI-16 | 🟢 | Thanh số liệu đếm cả thẻ mà người đang xem không được thấy (ví dụ người chơi thấy số thẻ kín đã trao cho người khác). | `renderStats` | Chỉ đếm trong các thẻ `isVisible`. |
| KI-17 | 🔴 | RLS `using (true)`: ai có key cũng đọc, ghi, liệt kê được mọi phòng. | `supabase-schema.sql` | Lộ trình P3. |
| KI-18 | 🟢 | Đồng bộ lỗi thì không thử lại và không có hàng đợi; thay đổi trong lúc mất mạng chỉ được đẩy ở lần lưu kế tiếp. | `pushRemote` | Thử lại với backoff; đẩy lại khi sự kiện `online` xảy ra. |
| KI-19 | 🟢 | Đăng xuất không gỡ kênh realtime; máy vẫn nhận cập nhật của phòng cũ. | dòng 210 | Gỡ kênh khi đăng xuất. |
| KI-20 | 🟢 | `filter` được lưu vào localStorage nhưng tab đang sáng không khớp lại sau khi tải trang (HTML luôn tô sáng "Tất cả"). | `renderSidebar`/`index.html` | Đặt class `active` theo `state.filter` khi render. |
| KI-21 | ✅ Đã sửa (trước đó 🟠) | **XSS lưu trữ:** `renderSidebar` chèn `p.name` vào HTML mà không escape. Tên do người dùng đổi được đồng bộ đến mọi máy. | dòng 105 | Bọc bằng `escapeHtml(p.name)`. |
| KI-22 | ✅ Đã sửa 2026-12-22 (trước đó 🟢) | Màn hình ≤ 600px: cụm `.top-actions` (nhãn lưu, nhãn mạng, "Đang vào: …") rộng hơn màn hình khoảng 13px ở 390px, nên trang cuộn ngang được. Phát hiện khi chạy test tự động (2026-12-21). | `styles.css` | Cho `.top-actions` xuống dòng hoặc rút gọn nhãn trên di động. Xử lý cùng KI-12. |
| KI-23 | ✅ Đã sửa 2026-12-22 (trước đó 🟠) | **Điện thoại dọc:** thanh bên (phòng, 6 vòng, 6 người chơi, lưu ý) đứng trước lưới thẻ, nên thẻ đầu tiên ở y≈1500px (gần 2 màn hình). Khu phiếu ở cuối trang (y≈7650 với người chơi, ≈9435 với GM). | `styles.css` @media ≤950px, thứ tự DOM | Trên di động: đưa lưới thẻ lên đầu; chuyển vòng thành thanh chip cuộn ngang; gom Người chơi, Phiếu, Ghi chú vào thanh điều hướng dưới (bottom nav) hoặc ngăn kéo. Xem `uigraph/ui-graph.json` → MP-01, MP-04. |
| KI-24 | ✅ Đã sửa 2026-12-22 (trước đó 🟢) | **Điện thoại dọc:** vùng bấm nhỏ hơn 44×44px: nút Mở/Xem thẻ 57×28, tab lọc cao 38, nút ⧉ 38×39, nút Đổi tên cao 33. | `styles.css` | Đặt `min-height: 44px` cho các nút trên di động. |
| KI-25 | ✅ Đã sửa 2026-12-22 (trước đó 🔴) | Rule `.online` (chấm trạng thái người chơi, rộng 7px) trùng với class `online` của nhãn "Đã nối mạng". Khi nối Supabase, nhãn bị bóp còn 16px và chữ tràn ra, làm trang rộng 437px; điện thoại tự thu nhỏ trang và nút thanh dưới bị thẻ che. Lỗi có cả trên desktop ở bản trước. Phát hiện khi chạy test ở khung điện thoại. | `styles.css` | Đổi thành `.player-row .online`. |

## 2. Lộ trình đề xuất

### P0 — Trước buổi chơi kế tiếp — ✅ Đã xong (2026-12-21)
KI-01, KI-02, KI-03, KI-04, KI-05, KI-21. Người chơi bình thường giờ không thể vô tình xem trộm hay làm mất tiến trình của phòng. Khi làm P0, mình còn sửa thêm hai lỗi phát hiện trong lúc chạy thử:
- `defaultState` bị sửa nhầm vì dùng chung tham chiếu (giờ dùng `freshState()`).
- Kết quả của một lần kết nối cũ có thể ghi đè phòng mới khi đăng nhập ngay sau lúc tải trang (giờ có bộ đếm `realtimeGen`, và bỏ qua cập nhật realtime của phòng khác).

### P1 — Trải nghiệm GM
✅ KI-07, KI-12, KI-22, KI-23, KI-24, KI-25 (bố cục điện thoại dọc — xong 2026-12-22). ✅ KI-10, KI-13 (phiếu kín theo từng người — xong 2026-12-22). ✅ KI-09 (Úp thẻ lại, Ván mới — xong 2026-12-22). Còn lại: KI-14, FR-IO-04 (nhập JSON).

### P2 — Chất lượng
KI-08, KI-15, KI-16, KI-18, KI-19, KI-20. Thêm hẹn giờ vòng chơi (Phiếu A 4 phút, Phiếu B 3 phút).

### P3 — Bảo mật thật (trước khi cho người ngoài nhóm chơi)
KI-06, KI-17, KI-11: chuyển nội dung thẻ lên server, dùng Supabase Auth, RLS theo `room_members`, ghi theo phần nhỏ (xem [06 §5](06-kien-truc-va-dong-bo.md)).

### Ý tưởng mở rộng
- Tách dữ liệu kịch bản ra file JSON riêng, để dùng cùng một app cho kịch bản khác (ví dụ "Đèn tắt! Hạ màn!").
- Hiện trạng thái online thật của từng người chơi qua Supabase Presence (hiện chấm online chỉ để trang trí).
- Lưu lịch sử: thẻ nào mở lúc mấy giờ, do ai mở.
