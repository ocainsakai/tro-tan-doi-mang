# 05 — Dữ liệu và trạng thái

## 1. Dữ liệu tĩnh (hằng số trong `app.js`)

### Card
```ts
type CardKind = 'public' | 'secret' | 'gm' | 'prop';

interface Card {
  id: string;          // Mã duy nhất, ví dụ "V1-01", "KÍN-BS" (có thể chứa dấu tiếng Việt)
  round: 1|2|3|4|5;
  kind: CardKind;
  title: string;
  body: string;        // Văn bản thuần; '\n' là xuống dòng
  sample?: string;     // Nhãn mẫu tro: "MẪU A".."MẪU D"
  trigger?: string;    // Điều kiện phát thẻ, dành cho GM
  assignedTo?: PlayerId; // Chỉ dùng cho kind = 'secret'
  back?: string;       // Chữ in mặt sau (hiện chưa hiển thị)
  note?: string;       // Ghi chú đạo cụ (GM thấy trong cửa sổ chi tiết khi thẻ có ảnh)
  map?: string;        // Đường dẫn bản đồ SVG (SĐ-2, SĐ-4)
  art?: false;         // Đặt false để tắt ảnh minh hoạ của thẻ
}
// Ảnh của thẻ = map ?? `assets/cards/${artSlug(id)}.svg` (artSlug bỏ dấu: "KÍN-BS" → "kin-bs").
```
Thẻ được tạo bằng hàm `card(id, round, kind, title, body, extra)`. Vì `extra` được trải sau cùng, nó **có thể ghi đè** `kind`. Ví dụ V1-07 khai báo `'public'` nhưng `extra.kind = 'prop'`, nên kết quả là thẻ đạo cụ.

### Player
```ts
type PlayerId = 'kieunhien'|'havu'|'lamtich'|'bachsa'|'ninan'|'thamdo';
interface Player { id: PlayerId; name: string; color: string; initials: string; }
```

### Account (bản thử)
```ts
interface Account { id: PlayerId | 'gm'; label: string; pin: string; }
```

### Bảng tra
- `roundNames: Record<0..5, string>`
- `kindNames: Record<CardKind, string>`, `kindColors: Record<CardKind, string>` (biến CSS)

## 2. Trạng thái động (`state`)

```ts
interface AppState {
  // ── Chung của phòng (được đồng bộ) ──
  roomCode: string;                       // "TRO-130409"
  opened: Record<CardId, true>;           // Thẻ đã mở/trao; thêm "PHIẾU-A", "PHIẾU-B" khi GM đã phát phiếu
  round: 0|1|2|3|4|5;                     // Vòng đang chọn (0 = Tổng quan)
  playerNames: Partial<Record<PlayerId, string>>;
  notes: { title: string; body: string; time: string }[];   // time: chuỗi toLocaleString('vi-VN')
  // ── Phiếu kín (không nằm trong phần chung; đồng bộ qua bản ghi riêng) ──
  forms: Partial<Record<PlayerId, {
    a?: { [i: '0'|'1'|'2'|'3'|'4']: string };
    b?: '' | '1' | '2' | '3';
    pnl?: { round: string; goal: string; question: string };
  }>>;                                    // máy người chơi chỉ giữ phiếu của chính mình
  answers: Partial<Record<PlayerId, string>>; // kết quả GM trả PNL
  formsViewing: PlayerId;                 // GM đang xem phiếu của ai (riêng máy)

  // ── Riêng từng thiết bị (KHÔNG đồng bộ) ──
  session: null | { id: PlayerId | 'gm'; role: 'gm' | 'player' };
  gmMode: boolean;
  viewer: PlayerId;                       // Góc nhìn khi ở chế độ người chơi
  filter: 'all' | CardKind;
}
```

Giá trị mặc định:
```js
{opened:{}, round:0, filter:'all', viewer:'kieunhien', gmMode:true,
 playerNames:{}, notes:[], forms:{}, answers:{}, formsViewing:'kieunhien', session:null, roomCode:'TRO-130409'}
```

Hàm `sharedState()` lấy đúng các trường trong `SHARED_KEYS` (danh sách cho phép), nên mọi trường khác (phiên, phiếu, góc nhìn…) không bao giờ bị đẩy vào bản ghi chung.

`freshState()` trả về một bản sao sâu của `defaultState`. Mọi chỗ cần trạng thái mặc định **PHẢI** gọi hàm này, không được trải trực tiếp `defaultState`, vì làm vậy sẽ dùng chung object `opened`/`notes` và vô tình sửa luôn giá trị mặc định.

Hàm truy vấn quyền: `isGM()` (`session.role === 'gm'`), `gmView()` (`isGM() && gmMode`), `currentViewer()` (với người chơi là `session.id`, với GM là `viewer`).

Hàm lưu: `saveLocal()` chỉ ghi localStorage; `saveState()` ghi localStorage, hiện nhãn "Đã lưu" và đẩy lên server.

Phần chung chỉ gồm 5 trường (`SHARED_KEYS`): `roomCode`, `opened`, `round`, `playerNames`, `notes`. Các trường phiếu của bản cũ (`formA`, `formB`, `pnl`) bị bỏ khi đọc (`stripLegacy`).

Trạng thái giao diện tạm thời, không lưu: `window.activeForm` (tab phiếu đang chọn), giá trị ô tìm kiếm, `document.body.dataset.view` (mục đang mở trên điện thoại: `cards` | `forms` | `notes`), và class `drawer-open` trên `body` (ngăn "Thêm" đang mở).

## 3. Lưu cục bộ

| Mục | Giá trị |
|-----|---------|
| Nơi lưu | `localStorage` |
| Khóa | `tro-tan-tra-mang-state-v1` |
| Định dạng | JSON của toàn bộ `AppState` |
| Đọc | Khi tải trang: `{...defaultState, ...JSON.parse(...)}`. Nếu JSON lỗi thì dùng mặc định. |
| Ghi | Mỗi lần gọi `saveState()`, và mỗi khi nhận cập nhật từ server |

Khi đổi cấu trúc state theo hướng không tương thích, **PHẢI** đổi hậu tố `-v1` của khóa (hoặc viết bước chuyển đổi).

## 4. Lưu trên server (Supabase)

```sql
create table public.room_states (
  room_code  text primary key,
  state      jsonb not null default '{}'::jsonb,   -- = sharedState()
  updated_at timestamptz not null default now()
);
```
- Bật RLS. Policy MVP `room state demo access` cho `anon` và `authenticated` quyền `select/insert/update`, với `using (true) with check (true)`.
- Bảng nằm trong publication `supabase_realtime` để phát Postgres Changes.
- Mỗi phòng có 1 dòng chung (`room_code` = mã phòng) và tối đa 12 dòng phiếu kín: `<phòng>:p:<id>` (`state` = `{a, b, pnl}`) và `<phòng>:gm:<id>` (`state` = `{answer}`). Ghi bằng `upsert` theo `room_code`, ghi đè cả cột `state` của dòng đó.

## 5. Chuyển trạng thái chính

| Sự kiện | Thay đổi | Lưu | Đồng bộ |
|---------|----------|-----|---------|
| Đăng nhập | `roomCode`, `session`, `viewer`, `gmMode`. Nếu đổi phòng thì đặt lại phần chung về mặc định (`freshState()`) | ✔ (`saveLocal`) | ✘ — chỉ kết nối lại và lấy dữ liệu về |
| Đăng xuất | `session = null` | ✔ (`saveLocal`) | ✘ |
| Chọn vòng | `round` | ✔ | ✔ |
| Đổi tab lọc | `filter` | ✘ (chỉ đổi trong bộ nhớ; được ghi lần lưu kế tiếp) | ✘ |
| Bật/tắt Chế độ GM (chỉ GM) | `gmMode` | ✔ (`saveLocal`) | ✘ |
| Bấm người chơi ở sidebar (chỉ GM) | `viewer` | ✘ | ✘ |
| Mở thẻ (GM) | `opened[id] = true` | ✔ | ✔ |
| Đổi tên | `playerNames` | ✔ | ✔ |
| Thêm ghi chú | `notes.push` | ✔ | ✔ |
| Người chơi lưu Phiếu A, B, PNL | `forms[<mình>]` | ✔ | ✔ bản ghi riêng `<phòng>:p:<mình>` |
| GM gửi kết quả PNL | `answers[<id>]` | ✔ | ✔ bản ghi riêng `<phòng>:gm:<id>` |
| GM chọn xem phiếu của ai | `formsViewing` | ✔ | ✘ |
| Nhận cập nhật từ server | Trộn `{...state, ...remote}` nhưng giữ `session`, `viewer`, `gmMode`, `roomCode` | ✔ | ✘ |

## 6. File xuất

`tro-tan-tra-mang-trang-thai.json` là toàn bộ `AppState`, gồm cả `session`. Không có chức năng nhập lại.
