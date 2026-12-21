# UI graph — Tro tàn trả mạng

Bản đồ giao diện của app: **màn hình → phần tử → chuyển tiếp → trạng thái mạng**, vẽ theo **điện thoại dọc 390×844** (ưu tiên số 1).

| File | Dùng để |
|------|---------|
| [`ui-graph.json`](ui-graph.json) | **Nguồn gốc duy nhất**, dạng máy đọc được. AI và script đọc file này. |
| `README.md` (file này) | Sơ đồ cho người đọc, cách dùng |
| [`coverage.md`](coverage.md) | Độ phủ chuyển tiếp bởi kịch bản. **Sinh tự động**, không sửa tay. |
| `../tests/uigraph-check.mjs` | Kiểm graph với code, từ điển bước, spec, kịch bản |

```powershell
npm run uigraph
```
Lệnh này kiểm toàn bộ tham chiếu (selector có thật trong `index.html`/`app.js`, mã bước có trong từ điển, FR/KI có trong spec) và ghi lại `coverage.md`. Nếu có tham chiếu gãy, lệnh thoát với mã lỗi 1.

## Cách đọc `ui-graph.json`

| Khối | Nội dung |
|------|----------|
| `meta.primaryViewport` | Khung chuẩn 390×844 |
| `roles` | `guest`, `player`, `gm`, `gm-preview` |
| `stateVars` | Biến trạng thái và phạm vi của nó: `device` (riêng máy) hoặc `room` (đồng bộ) |
| `screens[]` | `S-*` màn hình, `P-*` ngăn kéo, `D-*` hộp thoại, `O-*` lớp nổi, `X-*` hệ thống. Mỗi mục có `root`, `visibleWhen`, `variants`, `portrait` (bố cục dọc đo thật) và `elements[]` |
| `elements[]` | `E.*`: `selector` (`{n}`/`{id}` là tham số), `kind`, `roles`, `steps` (W*), `asserts` (T*), `portrait: hidden`, `tapSize` |
| `transitions[]` | `TR-*`: `from` → `to`, `trigger` (phần tử + sự kiện), `guard`, `effects`, `sync` (`push` / `pull` / `local` / `none`), `steps`, `asserts`, `spec`, `ki`, `portrait` |
| `syncMachine` | Máy trạng thái nhãn mạng `N-*` |
| `globals` | Bước kiểm không gắn với phần tử cụ thể |
| `portraitFindings` | `MP-*`: vấn đề bố cục dọc đã đo, trỏ sang KI |

## Sơ đồ màn hình

```mermaid
stateDiagram-v2
  [*] --> S_BOOT
  S_BOOT --> S_LOGIN: TR-01 · chưa có phiên
  S_BOOT --> S_BOARD: TR-02 · có phiên
  S_LOGIN --> S_LOGIN: TR-03 · sai PIN
  S_LOGIN --> S_BOARD: TR-04 GM / TR-05 người chơi · pull
  S_BOARD --> S_LOGIN: TR-06 · Đăng xuất (điện thoại: trong ngăn Thêm)
  S_BOARD --> S_BOARD: TR-29 · chuyển mục Thẻ/Phiếu/Ghi chú
  S_BOARD --> P_MORE: TR-30 · mở ngăn Thêm
  P_MORE --> S_BOARD: TR-31 · × / nền mờ / Esc
  S_BOARD --> D_NOTE: TR-32 · ＋ Thêm ghi chú (khu Ghi chú)
  S_BOARD --> S_BOARD: TR-07 vòng (push) · TR-08 tab · TR-09 tìm · TR-10 công tắc GM · TR-11 xem thử
  S_BOARD --> D_CARD: TR-12 GM mở thẻ (push) / TR-13 xem thẻ
  D_CARD --> S_BOARD: TR-14 · Đóng / × / Esc
  S_BOARD --> D_PLAYERS: TR-15
  D_PLAYERS --> S_BOARD: TR-16 · lưu tên (push)
  S_BOARD --> D_NOTE: TR-17
  D_NOTE --> S_BOARD: TR-18 · lưu ghi chú (push)
  S_BOARD --> S_BOARD: TR-19..23 phiếu A/B/PNL (push) · TR-27 nhận từ server
  S_BOARD --> X_DOWNLOAD: TR-24 (điện thoại: trong ngăn Thêm)
  S_BOARD --> X_PRINT: TR-25 (điện thoại: trong ngăn Thêm)
  S_BOARD --> X_CLIPBOARD: TR-26
  S_BOARD --> S_BOOT: TR-28 · tải lại
```

## Máy trạng thái mạng (`#syncState`)

```mermaid
stateDiagram-v2
  [*] --> N_OFF: thiếu thư viện/URL/key
  [*] --> N_CONNECTED: SUBSCRIBED
  [*] --> N_ERR_CHANNEL: CHANNEL_ERROR
  [*] --> N_ERR_CONFIG: đọc phòng lỗi
  N_CONNECTED --> N_BUSY: pushRemote
  N_SYNCED --> N_BUSY: pushRemote
  N_ERR_WRITE --> N_BUSY: pushRemote
  N_BUSY --> N_SYNCED: upsert ok
  N_BUSY --> N_ERR_WRITE: upsert lỗi
```

## Bố cục điện thoại dọc (390×844, đo 2026-12-22)

```
 y=0    ┌──────────────────────────────┐
        │ ✦ Tro tàn trả mạng  Đã nối mạng│ topbar 56 (sticky)
 56     │ ⌂35  I 8  II 6  III 8  IV12  V1│ chip vòng 61 (sticky)
 127    │ Tên vòng · [⌕ Tìm…][＋ Ghi chú] │ hero 81
 218    │ Đã mở │Công khai│Thẻ kín│Đang ở│ số liệu 51
 277    │ Tất cả Công khai Trao kín …    │ tab lọc 45
 334    │ ▓ THẺ ĐẦU TIÊN ▓      [Mở thẻ] │ lưới thẻ 1 cột
        │ …                            │
 779    ├──────────────────────────────┤ cố định
        │  Thẻ │ Phiếu │ Ghi chú │ ⋯ Thêm │ thanh dưới 65
        └──────────────────────────────┘
 ⋯ Thêm (P-MORE): tên người dùng · Phòng ⧉ · công tắc GM · 6 người chơi · Lưu ý · Đăng xuất / Xuất / In
```

Trước khi làm lại (2026-12-21): thẻ đầu tiên ở y≈1500px, khu phiếu ở cuối trang (≈9400px), không có Đăng xuất / Xuất / In, nhiều nút cao dưới 44px. Chi tiết trong `portraitFindings` (MP-01 … MP-07), tất cả đã sửa.

## Dùng UI graph cho testcase

- **Viết kịch bản mới:** tìm chuyển tiếp `TR-*` cần kiểm. Lấy `steps` (W*) để viết `When`, lấy `asserts` (T*) để viết `Then`, gắn tag theo `spec`/`ki`.
- **Tìm lỗ hổng:** mở `coverage.md`. Dòng ❌ là chuyển tiếp chưa có kịch bản.
- **Kiểm theo vai:** `roles` và `guard` cho biết cần kịch bản dương (vai được phép) và kịch bản âm (vai bị chặn, ví dụ TR-10 với người chơi).
- **Kiểm điện thoại dọc:** chuyển tiếp có `portrait: "KHÔNG làm được"` cần kịch bản `@mobile`.

## Dùng UI graph khi viết code

- **Trước khi sửa giao diện:** tra `screens[].elements` để biết selector nào đang được test dùng. Đổi selector thì phải sửa graph và cột "Cách làm" trong `testcase/buoc-kiem-thu.md`.
- **Thêm tính năng:** thêm phần tử `E.*` và chuyển tiếp `TR-*` vào graph trước (kèm `steps`/`asserts`), rồi viết kịch bản, rồi mới code. Cuối cùng chạy `npm run uigraph` và `npm test`.
- **Đổi giao diện:** làm cho khung điện thoại dọc trước. Đo lại bố cục, cập nhật `S-BOARD.portrait`, chạy `npm test` (cả hai khung điện thoại và desktop).

### Prompt mẫu cho AI

```text
Đọc uigraph/ui-graph.json, spec/ và testcase/buoc-kiem-thu.md.
Nhiệm vụ: <mô tả thay đổi>. Ưu tiên điện thoại dọc 390×844.
1. Cập nhật ui-graph.json (phần tử, chuyển tiếp, portrait) cho thay đổi này.
2. Thêm hoặc sửa kịch bản trong testcase/features chỉ bằng các bước có trong từ điển;
   cần bước mới thì thêm vào từ điển và tests/steps/steps.ts.
3. Sửa code app.
4. Chạy `npm run uigraph` và `npm test`; mọi test phải đạt (known-bug được phép thất bại đúng dự kiến).
```
