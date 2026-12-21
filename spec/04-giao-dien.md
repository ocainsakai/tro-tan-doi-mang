# 04 — Giao diện

## 1. Sơ đồ màn hình

App là một trang duy nhất, gồm một lớp đăng nhập và ba hộp thoại (`<dialog>`).

```
┌──────────────────────────────────────────────────────────────┐
│ Topbar: ✦ Tro tàn trả mạng   [Đã lưu][Nối mạng][Đang vào: X] │
│                              [Đăng xuất][Xuất trạng thái][In]│
├───────────────┬──────────────────────────────────────────────┤
│ Sidebar       │ Content                                      │
│ ─ Phòng chơi  │ ─ Hero: tiêu đề vòng · tìm kiếm · ＋Ghi chú   │
│   mã phòng ⧉  │ ─ Stat strip: Đã mở | Công khai | Kín | Vòng  │
│   ☐ Chế độ GM │ ─ Tabs: Tất cả | Công khai | Trao kín | GM |  │
│ ─ Tiến trình  │         Đạo cụ                               │
│   ⌂ I II … V  │ ─ Lưới thẻ                                   │
│ ─ 6 người chơi│ ─ Bàn chốt vụ án: Phiếu A | Phiếu B | PNL    │
│ ─ Lưu ý đạo cụ│                                              │
└───────────────┴──────────────────────────────────────────────┘
Lớp phủ: #authScreen (đăng nhập)
Hộp thoại: #cardDialog · #playersDialog · #noteDialog
```

## 2. Thành phần

### 2.1 Màn đăng nhập `#authScreen`
- Thẻ đăng nhập căn giữa, gồm: biểu tượng ✦, dòng nhỏ "PHÒNG CHƠI 6 NGƯỜI", tiêu đề, mô tả.
- Các ô: `#authRoom` (mặc định `TRO-130409`), `#authAccount` (select), `#authPin` (password, bàn phím số).
- Nút: "Vào phòng" (primary).
- `#pinHelp`: khung thông báo lỗi PIN, mặc định ẩn.
- Lớp này hiện (`display:grid`) khi `session = null`, ẩn (`display:none`) khi đã đăng nhập.

### 2.2 Topbar (sticky, nền mờ)
- `#saveState`: trạng thái lưu cục bộ.
- `#syncState`: trạng thái mạng. Có class `online` (màu xanh) hoặc `busy` theo trạng thái.
- `#sessionLabel`: "Đang vào: …".
- Nút ghost: Đăng xuất, Xuất trạng thái, In thẻ.

### 2.3 Sidebar (desktop) / Ngăn "Thêm" (điện thoại)
- **Phòng chơi:** mã phòng `#roomCode`, nút sao chép `#copyRoom`, công tắc `#gmMode` (cả dòng `.switch-row` bị ẩn khi không phải GM), dòng ghi chú MVP.
- Trên điện thoại, toàn bộ khối này là ngăn "Thêm" (`#drawer`), có thêm đầu ngăn (`#drawerWho`, nút × `#drawerClose`) và `#drawerActions` chứa các nút Đăng xuất / Xuất / In.
- **Tiến trình:** 6 chip `.round[data-round]` nằm ở đầu khu Thẻ (không còn trong sidebar). Mỗi chip có ký hiệu (⌂, I–V), tên (ẩn trên điện thoại) và số thẻ.
- **6 người chơi:** `#playerList`, mỗi dòng gồm avatar màu, tên và chấm online (chỉ để trang trí, không phản ánh kết nối thật). Nút "＋ Đổi tên người chơi".
- **Lưu ý đạo cụ:** "Thẻ kín chỉ trao tận tay. ĐÈN-01 và V5-01 do GM giữ riêng."

### 2.4 Content
- **Hero:** dòng nhỏ "BẢNG HIỆN TRƯỜNG", `#viewTitle`, `#viewSubtitle`, ô tìm kiếm `#searchInput`, nút `#newNoteBtn`.
- **Stat strip:** 4 ô (xem FR-STAT-01).
- **Tabs lọc:** `.tab[data-filter]`.
- **Lưới thẻ `#cardsGrid`:** gồm các thẻ `article.card` có biến CSS `--card-color` theo loại thẻ. Thẻ bị khóa có thêm class `locked`.
  - Cấu trúc thẻ: `.card-top` (mã + nhãn loại) → `h3` tiêu đề → `p` nội dung → `.card-footer` (chú thích + nút `.open-btn`).
- **Bàn chốt vụ án:** `.form-tab[data-form=a|b|pnl]` và `#formArea`.

### 2.5 Hộp thoại
| ID | Nội dung |
|----|----------|
| `#cardDialog` | Chi tiết thẻ, nội dung tạo lại mỗi lần mở (xem FR-CARD-20) |
| `#playersDialog` | 6 dòng: avatar + ô sửa tên; nút "Lưu tên" |
| `#noteDialog` | Ô Tiêu đề, ô Nội dung (5 dòng); nút "Lưu ghi chú" |

Mọi hộp thoại đều đóng được bằng nút có `data-close="<id>"` hoặc phím Esc (hành vi mặc định của `<dialog>`).

### 2.5b Ảnh thẻ và khung xem phóng to
- Thẻ đã được xem nội dung có ảnh 16:9 ở đầu thẻ (`.card-img-wrap img.card-img`); bản đồ hiện nền trắng, tỉ lệ 3:2, không cắt.
- Cửa sổ chi tiết có `figure.detail-figure` (ảnh lớn) và nút "⤢ Phóng to".
- `#imageViewer`: toàn màn hình, `#viewerStage` nhận cử chỉ (`touch-action: none`), thanh điều khiển ở đáy: tên ảnh, −, mức phóng, +, ⟲, ×.

### 2.6 Toast
Một khung `.toast` duy nhất, tự biến mất sau 2,2 giây. Nếu có toast mới, toast cũ bị thay ngay.

## 3. Trạng thái hiển thị của thẻ

| Góc nhìn | Thẻ chưa mở | Thẻ đã mở |
|----------|-------------|-----------|
| GM | Nội dung đầy đủ, nút "Mở thẻ" | Nội dung đầy đủ, nút "Xem thẻ" |
| Người chơi | `.locked`, chữ "Thẻ đang đóng…", nút "Mở thẻ" (chỉ để xem, không mở được) | Nội dung đầy đủ, nút "Xem thẻ" |
| Người chơi, thẻ `gm` hoặc thẻ kín của người khác | Không hiện | Không hiện |

## 4. Hệ thống thiết kế

### Màu (biến CSS trong `:root`)
| Biến | Giá trị | Dùng cho |
|------|---------|----------|
| `--bg` | #171313 | Nền |
| `--panel` / `--panel2` | #211a19 / #2a211f | Thẻ, khối |
| `--line` | #493632 | Viền |
| `--ink` | #f2e6d3 | Chữ chính |
| `--muted` | #bba99a | Chữ phụ |
| `--gold` | #d8a85f | Nhấn, logo |
| `--red` / `--red2` | #a8473d / #d56a55 | Nút chính |
| `--smoke` | #92847a | Chữ mờ |
| `--public` `--secret` `--gm` `--prop` | xem [02 §3](02-noi-dung-tro-choi.md) | Màu loại thẻ |

- Nền: radial gradient #48302a → #171313, phủ thêm lớp nhiễu hạt `.grain` (SVG fractal noise, opacity .09).
- Font: Momo Trust Sans (file `.ttf` đi kèm), dự phòng: Inter, system-ui.
- Phong cách: tối, ấm, cảm giác tro và than, hợp không khí kịch bản.

## 5. Responsive

| Breakpoint | Thay đổi |
|------------|----------|
| > 950px | 2 cột: sidebar + content |
| ≤ 950px | 1 cột. Sidebar thành lưới 2 cột ở trên, phần Tiến trình, Người chơi, Lưu ý trải hết chiều ngang. Hero xếp dọc. PNL còn 1 cột. |
| ≤ 600px | Topbar cao 70px, **ẩn mọi nút ghost** trên topbar (KI-12). Stat còn 2 cột, lưới thẻ 1 cột, tabs cuộn ngang. |

### 5.1 Điện thoại dọc là ưu tiên số 1 (≤ 760px)

Khung chuẩn: **390×844** (tối thiểu 360×740). Khung này được thiết kế và kiểm thử trước tiên (NFR-03). Toàn bộ kịch bản tự động chạy ở cả khung điện thoại lẫn desktop.

```
 ┌──────────────────────────────┐ y=0
 │ ✦ Tro tàn trả mạng  Đã nối mạng│ topbar 56px (sticky)
 │ ⌂35  I 8  II 6  III 8  IV12  V1│ chip vòng 61px (sticky dưới topbar)
 │ Tất cả manh mối               │ y=127 hero: tên vòng
 │ [⌕ Tìm…        ][＋ Ghi chú…]  │       tìm kiếm + ghi chú (cao 44)
 │ Đã mở │Công khai│Thẻ kín│Đang ở│ y=218 số liệu 4 ô một hàng
 │ Tất cả Công khai Trao kín …    │ y=277 tab lọc (cuộn ngang, cao 44)
 │ ▓ THẺ ĐẦU TIÊN ▓       [Mở thẻ]│ y=334 lưới thẻ 1 cột (nút 71×44)
 │ …                            │
 ├──────────────────────────────┤ y=779 (cố định)
 │  ▦ Thẻ │ ✎ Phiếu │ ☰ Ghi chú │ ⋯ Thêm │ thanh dưới 65px, nút cao 56
 └──────────────────────────────┘
 ⋯ Thêm → ngăn kéo từ phải (#drawer): tên người dùng · Phòng (mã ⧉, công tắc GM)
          · 6 người chơi · Lưu ý đạo cụ · Đăng xuất / Xuất trạng thái / In thẻ
```

| Thành phần | Cách làm |
|------------|----------|
| Thanh trên | Nhãn lưu và nhãn phiên ẩn; tiêu đề một dòng, cắt bằng "…" khi thiếu chỗ |
| Chip vòng | `.round-nav` nằm trong khu Thẻ (mọi kích thước). Trên điện thoại chỉ hiện ký hiệu + số thẻ; tên vòng hiện ở tiêu đề khu |
| Khu nội dung | `[data-panel=cards|forms|notes]`; `body[data-view]` quyết định khu nào hiện |
| Ngăn "Thêm" | Chính là `.sidebar` (`#drawer`), cố định bên phải, trượt vào khi `body.drawer-open`; nền mờ `#drawerBackdrop` |
| Nút Đăng xuất / Xuất / In | JS (`placeTopActions`) chuyển vào `#drawerActions` khi ≤760px, trả về `.top-actions` khi rộng hơn |
| Vùng bấm | Mọi nút ≥ 44×44 (`min-height:44px`) |

Số đo thực tế (2026-12-22, xem `uigraph/ui-graph.json` → `S-BOARD.portrait`): thẻ đầu tiên ở y=334; trang người chơi cao 5867px (trước đây 8626px); không có nút nào nhỏ hơn 44px; không tràn ngang.

Tablet 761–950px giữ bố cục một cột cũ: thanh bên ở trên, nội dung ở dưới.

## 6. In ấn (`@media print`)
- Ẩn: topbar, sidebar, phần điều khiển hero, tabs, khu phiếu, lớp nhiễu.
- Lưới thẻ 2 cột, nền trắng chữ đen, viền #aaa, không ngắt trang giữa một thẻ.
- Bản in gồm đúng những thẻ đang hiện theo bộ lọc hiện tại. Vì vậy, muốn in cả bộ thì GM để vòng "Tổng quan" và tab "Tất cả".

## 7. Văn bản cố định chính

| Vị trí | Văn bản |
|--------|---------|
| Tiêu đề trang | Tro tàn trả mạng — Bàn thẻ manh mối |
| Phụ đề ở Tổng quan | Mở thẻ công khai theo tiến trình; thẻ kín chỉ hiện khi GM trao. |
| Thẻ khóa (lưới) | Thẻ đang đóng — GM chưa mở hoặc chưa trao kín. |
| Thẻ khóa (cửa sổ) | Thẻ này đang đóng. GM hãy mở thẻ hoặc trao đúng người chơi. |
| Lưới rỗng | Không có thẻ nào khớp bộ lọc hiện tại. |
