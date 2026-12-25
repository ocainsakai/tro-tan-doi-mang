# Dữ liệu mẫu (fixtures)

Số liệu trong file này được đếm từ `app.js`. Khi nội dung thẻ hoặc PIN thay đổi, **chỉ cần sửa file này và các giá trị trong `.feature`**.

> ⚠️ Spoiler nhẹ: có mã thẻ và tên thẻ.

## 1. Tài khoản

| id | Nhãn trong ô chọn | PIN | Vai | Thẻ kín được trao |
|----|-------------------|-----|-----|-------------------|
| `gm` | GM / Quản trò | `130409` | gm | — |
| `kieunhien` | Kiều Nhiên | `1101` | player | — |
| `havu` | Hạ Vũ | `1102` | player | — |
| `lamtich` | Lâm Tích | `1103` | player | — |
| `bachsa` | Bạch Sa | `1104` | player | `KÍN-BS` |
| `ninan` | Ninh An | `1105` | player | `KÍN-NA` |
| `thamdo` | Thẩm Độ | `1106` | player | — |

Mã phòng mặc định: `TRO-130409`.

## 2. Bộ thẻ

| Nhóm | Mã thẻ |
|------|--------|
| Vòng 1 (8) | V1-01, V1-02, V1-03, V1-04, V1-05, V1-06, V1-07, V1-08 |
| Vòng 2 (9) | V2-01, V2-02, V2-03, V2-04, V2-05, V2-06, V2-07, V2-08, SĐ-2 (bản đồ) |
| Vòng 3 (8) | SỚ-3B, 3B-1, 3B-2, 3B-3, 3B-4, V3-01, V3-02, V3-03 |
| Vòng 4 (14) | ĐÈN-01, V4-01, V4-02, V4-03, V4-04, V4-05, V4-06, V4-07, V4-08, V4-09, V4-10, SĐ-4 (giấy can), KÍN-BS, KÍN-NA |
| Vòng 5 (1) | V5-01 |
| `gm` (3) | V3-02, ĐÈN-01, V5-01 |
| `secret` (2) | KÍN-BS → bachsa, KÍN-NA → ninan |
| `prop` (7) | V1-07, V1-08, SỚ-3B, V4-07, V4-08, SĐ-2, SĐ-4 |
| Có bản đồ (`map`) | SĐ-2 → `assets/maps/so-do-vong-2.svg`, SĐ-4 → `assets/maps/so-do-vong-4.svg` |
| Có ảnh minh hoạ | 38 thẻ còn lại → `assets/cards/<mã không dấu>.svg` (ví dụ KÍN-BS → `kin-bs.svg`) |
| `public` (28) | các thẻ còn lại |
| Có `trigger` | V3-01, V3-02, V3-03, ĐÈN-01, KÍN-BS, KÍN-NA, V5-01 |
| Có `sample` | V1-07 (MẪU A), V1-08 (MẪU B), V4-07 (MẪU C), V4-08 (MẪU D) |

## 3. Số thẻ hiện trên lưới (bảng chuẩn)

Ô trống trong bảng nghĩa là lưới không có thẻ nào, và app hiện "Không có thẻ nào khớp bộ lọc hiện tại."

### Theo vòng (tab "Tất cả", không tìm kiếm)

| Người xem | Tổng quan | V1 | V2 | V3 | V4 | V5 |
|-----------|-----------|----|----|----|----|----|
| GM (Chế độ GM bật) | 40 | 8 | 9 | 8 | 14 | 1 |
| kieunhien / havu / lamtich / thamdo | 35 | 8 | 9 | 7 | 11 | 0 |
| bachsa / ninan | 36 | 8 | 9 | 7 | 12 | 0 |
| Chưa đăng nhập (sau lớp đăng nhập) | 35 | | | | | |

### Theo tab lọc (vòng Tổng quan)

| Người xem | Công khai | Trao kín | GM giữ | Đạo cụ |
|-----------|-----------|----------|--------|--------|
| GM | 28 | 2 | 3 | 7 |
| bachsa | 28 | 1 (KÍN-BS) | 0 | 7 |
| havu | 28 | 0 | 0 | 7 |

### Tìm kiếm (GM, Tổng quan, tab Tất cả)

| Từ khóa | Kết quả |
|---------|---------|
| `V2-0` | V2-01 … V2-08 (8 thẻ) |
| `nhựa thông` hoặc `NHỰA THÔNG` | V2-03 |
| `MẪU C` | V4-07 |
| `zzzz` | trống |

### Trạng thái mặc định của phần chung

```json
{"roomCode":"TRO-130409","opened":{},"round":0,"playerNames":{},"notes":[],"formA":{},"formB":"","pnl":{}}
```

## 4. Supabase giả lập

Mục đích: kiểm phần đồng bộ mà **không** chạm vào Supabase thật.

### 4.1 Cách gắn vào trang
1. Chặn request `https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2`, trả về một script định nghĩa `window.supabase` giả.
2. Chặn `supabase-config.js`, trả về:
   ```js
   window.SUPABASE_URL='https://mock.local'; window.SUPABASE_ANON_KEY='mock-key';
   ```
3. Phần "server" chạy trong tiến trình test (Node). Trang nói chuyện với server qua `page.exposeFunction('__mockCall', …)`. Server đẩy sự kiện về trang bằng `page.evaluate(p => window.__mockEmit(p), payload)`.
4. Mọi thiết bị (page) trong cùng một kịch bản dùng **chung** một server.

### 4.2 API giả lập (đúng phần mà `app.js` dùng)

```text
window.supabase.createClient(url, key) → client

client.from('room_states')
      .select('state').eq('room_code', R).maybeSingle()
        → { data: rooms[R] ? { state: rooms[R] } : null, error: null }

client.from('room_states')
      .upsert({ room_code, state, updated_at }, { onConflict: 'room_code' })
        → server: upserts.push(row); rooms[room_code] = state
                  phát cho MỌI kênh đang theo dõi room_code (kể cả kênh của chính máy ghi — echo như thật):
                     callback({ new: { room_code, state, updated_at } })
        → { error: null }

client.channel(name)
      .on('postgres_changes', { event:'*', schema:'public', table:'room_states', filter:'room_code=eq.R' }, callback)
      .subscribe(statusCallback)
        → đăng ký kênh cho phòng R; sau một nhịp (setTimeout 0) gọi statusCallback('SUBSCRIBED')

client.removeChannel(channel) → huỷ đăng ký; trả về Promise
```

### 4.3 Cờ lỗi (dùng với bước G14)

| Cờ | Hiệu ứng |
|----|----------|
| `đọc` | `maybeSingle()` trả về `{ data: null, error: { message: 'mock read error' } }`. App phải hiện "Lỗi cấu hình". |
| `ghi` | `upsert()` trả về `{ error: { message: 'mock write error' } }` và không lưu. App phải hiện "Lỗi đồng bộ". |
| `mở kênh` | `subscribe` gọi `statusCallback('CHANNEL_ERROR')`. App phải hiện "Lỗi kênh mạng". |

### 4.4 Dữ liệu server tiện dùng

**Phòng đang chơi dở** (dùng trong file 07):
```json
{"roomCode":"PHONG-DANG-CHOI","opened":{"V1-01":true,"V1-02":true,"V2-01":true},"round":2,
 "playerNames":{},"notes":[],"formA":{},"formB":"","pnl":{}}
```

## 5. Payload kiểm XSS

| Tên | Chuỗi |
|-----|-------|
| `XSS_IMG` | `<img src=x onerror=window.__xss=1>` |
| `XSS_SVG` | `<svg onload=window.__xss=1>` |
