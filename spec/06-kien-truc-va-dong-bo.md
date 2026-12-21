# 06 — Kiến trúc và đồng bộ

## 1. Tổng quan kiến trúc

```
 Trình duyệt (×7 thiết bị)                         Supabase (tùy chọn)
┌─────────────────────────────┐                ┌──────────────────────────┐
│ index.html + styles.css     │                │ Postgres                 │
│ app.js  (dữ liệu + logic)   │── REST ───────▶│  room_states (RLS)       │
│ supabase-config.js (URL,key)│   select/upsert│                          │
│ supabase-js@2 (CDN)         │◀── Realtime ───│  publication             │
│ localStorage                │   WebSocket    │  supabase_realtime       │
└─────────────────────────────┘                └──────────────────────────┘
          ▲ tải file tĩnh
┌─────────────────────────────┐
│ Hosting tĩnh: GitHub Pages  │
│ hoặc server.mjs / .ps1 local│
└─────────────────────────────┘
```

- **Không có backend riêng.** Mọi logic phân quyền chạy ở phía trình duyệt.
- **Không có bước build.** Không bundler, không framework, không dùng module (các script chia sẻ biến toàn cục `window`).

## 2. Các file

| File | Vai trò |
|------|---------|
| `index.html` | Khung DOM tĩnh: màn đăng nhập, topbar, sidebar, content, 3 hộp thoại. Nạp script theo thứ tự: supabase-js (CDN) → `supabase-config.js` → `app.js` |
| `app.js` | Dữ liệu thẻ, người chơi, tài khoản; quản lý state; hàm render; gắn sự kiện; đồng bộ |
| `styles.css` | Giao diện, responsive, in ấn |
| `supabase-config.js` | Gán `window.SUPABASE_URL`, `window.SUPABASE_ANON_KEY` (chỉ dùng publishable/anon key) |
| `supabase-schema.sql` | Script tạo bảng, RLS, publication; chạy lại nhiều lần vẫn an toàn |
| `MomoTrustSans-VariableFont_wght.ttf` | Font |
| `server.mjs` | Server tĩnh Node.js, cổng 5173, nghe `0.0.0.0` để máy cùng Wi-Fi truy cập; in ra các IP LAN; chặn đi ra ngoài thư mục gốc (path traversal) |
| `start-web.cmd` | Windows: chạy `server.mjs` nếu có Node; không có thì gọi `start-web.ps1` |
| `start-web.ps1` | Server tĩnh bằng `HttpListener` của PowerShell; **chỉ nghe `localhost`**, máy khác không truy cập được |
| `README.md` | Hướng dẫn nhanh |

## 3. Luồng khởi động

```
tải trang
  └─ state = loadState()             // localStorage ⊕ mặc định
  └─ initAuth()                      // dựng select tài khoản, gắn nút đăng nhập
  └─ applySession()                  // có session → ẩn màn đăng nhập
  └─ render()                        // sidebar, stats, cards, forms
  └─ initRealtime()                  // chạy cả khi CHƯA đăng nhập (dùng roomCode cũ)
```

`render()` = `renderSidebar()` → `renderStats()` → `renderCards()` → `renderForms(activeForm)`. Mỗi lần gọi, các khối này dựng lại toàn bộ `innerHTML`, không so sánh thay đổi.

## 4. Đồng bộ

### 4.1 Kết nối — `initRealtime()`
1. Thiếu `window.supabase`, URL hoặc key → hiện "Chưa nối mạng" và dừng.
2. Nếu đang có kênh cũ thì gỡ kênh đó, rồi tạo client mới.
3. `select state from room_states where room_code = <phòng>`:
   - Có dữ liệu → trộn vào state (giữ `session`, `viewer`, `gmMode`), ghi localStorage, `render()`.
   - Không có dữ liệu và đang là GM → `pushRemote()` để tạo phòng.
4. Đăng ký kênh `room-state-<phòng>` theo dõi `postgres_changes` (mọi sự kiện) trên `room_states`, lọc `room_code=eq.<phòng>`.
5. Trạng thái kênh: `SUBSCRIBED` → "Đã nối mạng"; `CHANNEL_ERROR` → "Lỗi kênh mạng".
6. Có exception → hiện "Lỗi cấu hình", ghi `console.warn`.

### 4.1b Phiếu kín — bản ghi riêng
- Sau khi theo dõi bản ghi chung, `initRealtime()` tính `privateRowKeys(room)`: với người chơi là `<phòng>:p:<mình>` và `<phòng>:gm:<mình>`; với GM là 12 khoá của 6 người.
- Đọc một lần bằng `select('room_code,state').in('room_code', keys)`, rồi theo dõi bằng kênh `room-private-…` với filter `room_code=in.(…)`.
- `applyPrivateRow` chỉ nhận bản ghi mà người đang dùng được phép xem (GM: mọi người; người chơi: chính mình).
- Người chơi lưu phiếu → `pushPrivate('<phòng>:p:<mình>', forms[mình])`. GM gửi kết quả → `pushPrivate('<phòng>:gm:<id>', {answer})`. Hai loại ghi này không đụng vào bản ghi chung, nên không đè nhau với việc mở thẻ hay đổi vòng.

### 4.2 Đẩy lên — `pushRemote()`
- Gọi sau mỗi `saveState()`, trừ khi đang áp dụng dữ liệu từ server (cờ `applyingRemote`).
- Upsert `{room_code, state: sharedState(), updated_at: now}`.
- Nhãn chuyển "Đang đồng bộ…", rồi thành "Đã đồng bộ" hoặc "Lỗi đồng bộ". Không thử lại khi lỗi.

### 4.3 Nhận về
- Nhận payload `new.state` → bật `applyingRemote`, trộn state, ghi localStorage, `render()`, rồi tắt cờ.
- Thiết bị cũng nhận lại chính thay đổi mình vừa đẩy (echo) và vẽ lại một lần nữa. Việc này vô hại nhưng tốn công.

### 4.4 Mô hình nhất quán
- **Ghi đè toàn bộ, ai ghi sau thắng.** Mỗi lần đẩy là ghi lại cả object `state`. Hai thiết bị sửa gần như cùng lúc thì thay đổi của thiết bị đẩy trước bị mất (KI-11).
- Không có số phiên bản, không có khóa, không có hàng đợi khi mất mạng. Lúc mạng có lại, thay đổi chỉ được đẩy lên ở lần `saveState()` tiếp theo.

### 4.5 Sơ đồ tuần tự — GM mở thẻ

```
GM                       Supabase                  Người chơi
 │ bấm "Mở thẻ" V2-01       │                          │
 │ opened[V2-01]=true       │                          │
 │ saveState → upsert ─────▶│                          │
 │                          │── postgres_changes ─────▶│ trộn state, render()
 │◀── echo ─────────────────│                          │ thẻ V2-01 hiện nội dung
```

## 5. Hướng kiến trúc đề xuất (sau MVP)

1. **Tách nội dung khỏi client:** chuyển thẻ vào bảng `cards`. Người chơi chỉ đọc được thẻ đã mở và được phép xem, qua RLS hoặc Edge Function.
2. **Ghi theo phần nhỏ:** thay việc upsert cả state bằng bảng `card_reveals(room, card_id, revealed_by, at)`, `forms(room, kind, player, data)`, `notes(...)`, để tránh ghi đè lẫn nhau.
3. **Xác thực thật:** Supabase Auth (anonymous sign-in hoặc magic link) kèm bảng `room_members(room, user_id, role, player_id)` để làm cơ sở cho RLS.
4. **Cập nhật giao diện có chọn lọc:** chỉ vẽ lại khối bị đổi và giữ nguyên ô đang được gõ.
