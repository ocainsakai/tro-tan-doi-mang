# Từ điển bước kiểm thử

Mỗi câu dùng trong file `.feature` **phải** có trong file này. Đây là "hợp đồng" giữa kịch bản và code test:
- Cột **Câu**: viết đúng nguyên văn trong `.feature`. `{chuỗi}` là tham số đặt trong ngoặc kép; `{số}` là số nguyên.
- Cột **Cách làm / Cách kiểm**: mô tả cho người (hoặc AI) viết step definition. Selector dựa trên `index.html` và `app.js` hiện tại.

Từ khóa `And` và `But` dùng lại câu của bước đứng trước. Một câu không phụ thuộc vào việc nó đứng sau `Given`, `When` hay `Then`, trừ khi được ghi rõ.

## Quy ước chung cho code test

- **URL gốc:** `http://127.0.0.1:5180/` (server tĩnh phục vụ thư mục web).
- **Khóa localStorage:** `tro-tan-tra-mang-state-v1`. Gọi tắt là **LS**.
- **Thẻ trên lưới:** `#cardsGrid article.card`, lấy mã thẻ từ `.card-code`. **Nút của thẻ X:** `button.open-btn[data-card="X"]`.
- **Danh sách** trong tham số: tách theo dấu phẩy, bỏ khoảng trắng hai đầu.
- **Điện thoại dọc (≤760px):** trước khi bấm, điền hoặc kiểm hiển thị một phần tử, code test tự **mở đúng chỗ chứa nó** như người dùng thật. Phần tử trong ngăn "Thêm" (`#drawer`) thì bấm `#moreBtn`. Phần tử trong một mục đang ẩn (`[data-panel]`) thì bấm mục đó ở `#bottomNav`. Phần tử ngoài ngăn mà ngăn đang mở thì đóng ngăn trước. Trên desktop không làm gì. Vì vậy một kịch bản viết một lần chạy được ở cả hai khung.
- **Thao tác bấm trên trang** (W04, W05, W07, W11–W14, W17, W21–W24, W31) **đóng mọi `dialog` đang mở trước khi bấm**, vì cửa sổ chi tiết dạng modal chặn các nút phía sau. W08 và W30 thì không đóng.
- **Code hiện thực:** `tests/steps/steps.ts`. Mỗi bước có ghi chú mã G/W/T tương ứng.
- **Bộ giả lập mặc định:** mỗi kịch bản (nếu không có bước Supabase nào) chặn `cdn.jsdelivr.net/npm/@supabase/*` và trả về `supabase-config.js` rỗng, để app ở chế độ "Chưa nối mạng" và **không bao giờ** gọi Supabase thật.
- **Hàm tiện ích:**
  - `readLS()`: `JSON.parse(localStorage.getItem(LS) || '{}')`
  - `gridIds()`: mảng mã thẻ đang hiện trên lưới, theo thứ tự.
  - `pinOf(id)`: tra bảng tài khoản trong [du-lieu-mau.md §1](du-lieu-mau.md).

---

## 1. Chuẩn bị (thường dùng với Given)

| Mã | Câu | Cách làm |
|----|-----|----------|
| G01 | `trình duyệt mới` | Tạo browser context mới, localStorage trống. Áp dụng bộ giả lập mặc định. |
| G02 | `Supabase giả lập đang bật` | Thay CDN supabase-js bằng mock và `supabase-config.js` bằng URL/key giả (xem du-lieu-mau §4). Server giả lập bắt đầu rỗng. **Phải đứng trước mọi bước mở trang** của kịch bản. |
| G03 | `phòng {chuỗi} trên server có trạng thái:` + khối JSON | Ghi vào server giả lập: `rooms[room] = JSON`. Các trường không ghi thì lấy theo mặc định của phần chung (du-lieu-mau §3). |
| G04 | `phòng {chuỗi} chưa có trên server` | Bảo đảm server giả lập không có `rooms[room]`. |
| G05 | `máy này đang lưu trạng thái:` + khối JSON | Dùng `addInitScript` ghi LS = `{...mặc định, ...JSON}` **trước khi** trang tải. |
| G06 | `máy này đang lưu phòng {chuỗi} với các thẻ đã mở {chuỗi}` | Như G05, với `{roomCode, opened: {id: true …}}`. |
| G07 | `tôi đang mở trang` | `page.goto(URL gốc)` rồi đợi `#authScreen` có trong DOM. |
| G08 | `tôi đã đăng nhập là {chuỗi}` | Nếu trang chưa mở thì G07. Nếu đang đăng nhập thì bấm Đăng xuất (W21) trước. Sau đó chạy W02 với tài khoản đó và phòng mặc định `TRO-130409`. |
| G09 | `tôi đã đăng nhập là {chuỗi} vào phòng {chuỗi}` | Như G08 nhưng với phòng chỉ định. |
| G10 | `GM đã mở các thẻ {chuỗi}` | Đăng nhập GM trên cùng trang (nếu chưa), bấm nút của từng thẻ, đóng cửa sổ chi tiết, rồi **đăng xuất** (W21) nếu trước đó chưa đăng nhập. |
| G11 | `thiết bị {chuỗi} đã đăng nhập là {chuỗi} vào phòng {chuỗi}` | `@multi`: tạo một context/page mới mang tên đó, dùng **chung** server giả lập, rồi làm như G09. Các bước sau có tiền tố `trên thiết bị {chuỗi},` sẽ chạy trên page đó. |
| G12 | `kích thước màn hình là {số}x{số}` | `page.setViewportSize({width, height})`. |
| G14 | `server giả lập báo lỗi khi {chuỗi}` | Giá trị `đọc`, `ghi` hoặc `mở kênh`: bật cờ lỗi tương ứng trong server giả lập (du-lieu-mau §4.3). |
| G15 | `Supabase không được cấu hình` | Giống bộ giả lập mặc định: CDN bị chặn, config rỗng. **Ghi đè G02** nếu G02 đã chạy ở Background. Phải đứng trước mọi bước mở trang. |
| G16 | `server giả lập trì hoãn phát sự kiện {số} ms` | Server giả lập vẫn lưu upsert ngay, nhưng chờ đủ số ms rồi mới phát `postgres_changes` cho các kênh. Dùng để tái hiện ghi đè đồng thời. |
| G17 | `server giả lập hết lỗi` | Tắt mọi cờ lỗi của G14. |
| G18 | `máy này đang lưu chuỗi thô:` + khối văn bản | `addInitScript` ghi LS đúng bằng chuỗi đó (không parse, không trộn), để giả lập dữ liệu bị hỏng. |
| G19 | `trên server có bản ghi {chuỗi}:` + khối JSON | Server giả lập: `rooms[khoá] = JSON` đúng nguyên văn, không trộn mặc định. Dùng cho bản ghi phiếu riêng `<phòng>:p:<id>` và `<phòng>:gm:<id>`. |
| G20 | `GM đã phát Phiếu A và Phiếu B` | Đăng nhập GM trên cùng trang (nếu chưa), bấm `[data-issue="a"]` và `[data-issue="b"]` trong khu phiếu, rồi đăng xuất nếu trước đó chưa đăng nhập. |
| G13 | `hàm in và clipboard được theo dõi` | `addInitScript`: thay `window.print` bằng hàm đếm số lần gọi (`window.__printCalls`); thay `navigator.clipboard.writeText` bằng hàm lưu chuỗi vào `window.__clipboard`. |

## 2. Thao tác (thường dùng với When)

| Mã | Câu | Cách làm |
|----|-----|----------|
| W01 | `tôi nhập mã phòng {chuỗi}, chọn vai {chuỗi}, nhập PIN {chuỗi} và bấm Vào phòng` | Điền `#authRoom`, chọn `#authAccount` theo **value** = id, điền `#authPin`, bấm `#loginBtn`. |
| W02 | `tôi đăng nhập là {chuỗi}` | W01 với phòng `TRO-130409` và `pinOf(id)`. |
| W03 | `tôi đăng nhập là {chuỗi} vào phòng {chuỗi}` | W01 với `pinOf(id)`. |
| W04 | `tôi bấm vòng {số}` | Bấm `.round[data-round="n"]` (0 = Tổng quan). |
| W05 | `tôi bấm tab lọc {chuỗi}` | Bấm `.tab` có chữ hiển thị đúng bằng chuỗi (Tất cả / Công khai / Trao kín / GM giữ / Đạo cụ). |
| W06 | `tôi gõ {chuỗi} vào ô tìm kiếm` | `fill('#searchInput', …)`. Lưới cập nhật ngay khi gõ. |
| W07 | `tôi bấm nút trên thẻ {chuỗi}` | Bấm `button.open-btn[data-card="X"]`. |
| W08 | `tôi đóng cửa sổ chi tiết` | Bấm `#cardDialog button.ghost[data-close="cardDialog"]`. |
| W09 | `tôi bật công tắc Chế độ GM` | Nếu `#gmMode` đang hiện thì bấm vào nó. Nếu bị ẩn thì đặt `checked = true` và phát sự kiện `change` bằng JS, để mô phỏng người cố tình sửa DOM. |
| W10 | `tôi tắt công tắc Chế độ GM` | Như W09 nhưng `checked = false`. |
| W11 | `tôi bấm tên người chơi {chuỗi} ở thanh bên` | Bấm `#playerList [data-viewer="id"]`. |
| W12 | `tôi đổi tên người chơi {chuỗi} thành {chuỗi} và lưu` | Bấm `#editPlayers`, điền `[data-edit-player="id"]`, bấm `#savePlayers`. |
| W13 | `tôi thêm ghi chú tiêu đề {chuỗi} nội dung {chuỗi}` | Bấm `#newNoteBtn`, điền `#noteTitle` và `#noteBody`, bấm `#saveNote`. |
| W14 | `tôi mở tab phiếu {chuỗi}` | Giá trị `A`, `B` hoặc `PNL`: bấm `.form-tab[data-form="a|b|pnl"]`. |
| W15 | `tôi điền Phiếu A câu {số} là {chuỗi}` | Điền `textarea[data-a="n-1"]` (câu 1 tương ứng `data-a="0"`). |
| W17 | `tôi bấm nút lưu phiếu` | Bấm `#formArea .save-form`. |
| W18 | `tôi chọn hướng {số} ở Phiếu B` | Tích `input[name=choiceB][value="n"]`. |
| W19 | `tôi chọn xem phiếu của người chơi {chuỗi}` | GM: bấm `[data-form-player="id"]` trong khu phiếu. Người chơi không có các nút này. |
| W40 | `tôi bấm nút phát hoặc thu Phiếu {chuỗi}` | GM: bấm `[data-issue="a|b"]` (Phát ↔ Thu lại). |
| W20 | `tôi điền PNL ô {chuỗi} là {chuỗi}` | Ô `round` / `goal` / `question` / `answer` tương ứng `#pnlRound` / `#pnlGoal` / `#pnlQuestion` / `#pnlAnswer`. |
| W21 | `tôi bấm Đăng xuất` | Bấm `#logoutBtn`. |
| W22 | `tôi bấm Xuất trạng thái` | Chờ sự kiện `download`, bấm `#exportBtn`, rồi lưu file tải về để kiểm. |
| W23 | `tôi bấm In thẻ` | Bấm `#printBtn` (cần G13). |
| W24 | `tôi bấm sao chép mã phòng` | Bấm `#copyRoom` (cần G13). |
| W25 | `tôi tải lại trang` | `page.reload()`. |
| W26 | `server phát cập nhật cho phòng {chuỗi}:` + khối JSON | Server giả lập: `rooms[room] = {...rooms[room], ...JSON}` rồi phát `postgres_changes` đến mọi kênh đang theo dõi phòng đó. |
| W27 | `trên thiết bị {chuỗi}, {câu khác}` | Chạy câu khác trên page của thiết bị đó (G11). Ví dụ: `trên thiết bị "GM", tôi bấm nút trên thẻ "V2-01"`. |
| W28 | `tôi gõ {chuỗi} vào Phiếu A câu {số} nhưng chưa lưu` | Như W15, không bấm lưu, giữ focus trong ô đó. |
| W30 | `tôi bấm nút {chuỗi} trong cửa sổ chi tiết` | Bấm `#cardDialog button` có chữ đúng bằng chuỗi. Nếu không có nút đó thì bước **thất bại**. |
| W31 | `tôi bấm nút {chuỗi}` | Bấm `button` đang hiển thị có chữ đúng bằng chuỗi (dùng cho các nút chưa có trong app, ví dụ "Ván mới"). |
| W32 | `tôi mở mục {chuỗi} ở thanh dưới` | Điện thoại: bấm `#bottomNav [data-view]`, với `Thẻ`→`cards`, `Phiếu`→`forms`, `Ghi chú`→`notes`, `Thêm`→`more`. Mở mục khác "Thêm" thì đóng ngăn trước nếu đang mở. |
| W33 | `tôi đóng ngăn Thêm` | Bấm `#drawerClose`. |
| W34 | `tôi bấm ra ngoài ngăn Thêm` | Bấm vào nền mờ bên trái ngăn (toạ độ 20,400). |
| W35 | `tôi bấm phóng to ảnh trong cửa sổ chi tiết` | Bấm `#dialogContent .zoom-open` (nút "⤢ Phóng to"). Bấm vào ảnh trong cửa sổ cũng mở khung xem. |
| W36 | `tôi bấm nút phóng to {số} lần` | Bấm `#zoomIn` n lần (mỗi lần ×1,6, tối đa 800%). |
| W37 | `tôi bấm vừa khung` | Bấm `#zoomReset`. |
| W38 | `tôi đóng khung xem ảnh` | Bấm `#viewerClose`. |
| W39 | `tôi xác nhận {chuỗi}` | Bấm nút có chữ đúng bằng chuỗi trong `#confirmDialog` (`Bắt đầu ván mới` hoặc `Huỷ`). Không đóng hộp thoại trước khi bấm. |
| W29 | `tôi đợi đồng bộ xong` | Đợi tới khi server giả lập hết yêu cầu đang xử lý và mọi page đã nhận hết sự kiện (hoặc tối đa 2 giây). |

## 3. Kiểm tra (thường dùng với Then)

| Mã | Câu | Cách kiểm |
|----|-----|-----------|
| T01 | `tôi thấy màn đăng nhập` | `#authScreen` hiển thị (style display khác `none`). |
| T02 | `tôi không thấy màn đăng nhập` | `#authScreen` có `display: none`. |
| T03 | `thông báo đăng nhập là {chuỗi}` | `#pinHelp` hiển thị và `textContent` đúng bằng chuỗi. |
| T04 | `nhãn phiên là {chuỗi}` | `#sessionLabel` `textContent` đúng bằng chuỗi (chuỗi rỗng nghĩa là trống). |
| T05 | `ô PIN đang trống` | `#authPin` có value bằng `''`. |
| T06 | `không có nút {chuỗi} trên màn đăng nhập` | Không có `button` nào trong `#authScreen` có chữ chứa chuỗi đó. |
| T07 | `ô chọn vai có các lựa chọn {chuỗi}` | Chữ của các `option` trong `#authAccount`, theo đúng thứ tự, bằng danh sách. |
| T10 | `lưới thẻ có đúng {số} thẻ` | `gridIds().length === n`. |
| T11 | `lưới thẻ có các thẻ {chuỗi}` | Mọi mã trong danh sách đều nằm trong `gridIds()`. |
| T12 | `lưới thẻ không có thẻ {chuỗi}` | Không mã nào trong danh sách nằm trong `gridIds()`. |
| T13 | `lưới thẻ chỉ gồm các thẻ {chuỗi}` | Tập `gridIds()` bằng đúng tập trong danh sách. |
| T14 | `lưới thẻ trống với thông báo {chuỗi}` | Có `#cardsGrid .empty` với chữ đúng bằng chuỗi. |
| T15 | `thẻ {chuỗi} đang khóa` | Article của thẻ có class `locked`, `h3` là `Thẻ chưa mở`, và `p` có chữ `Thẻ đang đóng — GM chưa mở hoặc chưa trao kín.` |
| T16 | `thẻ {chuỗi} hiện nội dung` | Article không có class `locked`, và `p` khác câu thẻ khóa. |
| T17 | `nút trên thẻ {chuỗi} ghi {chuỗi}` | Chữ của `button.open-btn[data-card=X]` đúng bằng chuỗi. |
| T18 | `chân thẻ {chuỗi} ghi {chuỗi}` | Chữ của `span` đầu tiên trong `.card-footer` đúng bằng chuỗi. |
| T19 | `nút vòng {số} ghi số {chuỗi}` | Chữ của `.round[data-round=n] b` bằng chuỗi, **và** bằng số thẻ thật của vòng đó trong dữ liệu app (vòng 0 thì là tổng). |
| T20 | `cửa sổ chi tiết đang mở` | `#cardDialog` có thuộc tính `open`. |
| T21 | `cửa sổ chi tiết không mở` | `#cardDialog` không có thuộc tính `open`. |
| T22 | `cửa sổ chi tiết hiện nội dung thẻ {chuỗi}` | `.detail-body` có chữ đúng bằng `body` của thẻ đó (lấy từ dữ liệu thẻ trong app, hoặc so phần đầu). |
| T23 | `cửa sổ chi tiết báo thẻ đang đóng` | `.detail-body` có chữ đúng bằng `Thẻ này đang đóng. GM hãy mở thẻ hoặc trao đúng người chơi.` |
| T24 | `cửa sổ chi tiết có ghi chú điều kiện phát` | Có `#cardDialog .detail-note`. |
| T25 | `cửa sổ chi tiết không có ghi chú điều kiện phát` | Không có `#cardDialog .detail-note`. |
| T26 | `cửa sổ chi tiết có nhãn {chuỗi}` | Một `span` trong `.detail-meta` có chữ đúng bằng chuỗi. |
| T30 | `các thẻ đã mở là {chuỗi}` | Tập khóa của `readLS().opened` bằng đúng danh sách. Chuỗi `""` nghĩa là không có thẻ nào. |
| T31 | `thẻ {chuỗi} đã mở` | `readLS().opened[X] === true`. |
| T32 | `thẻ {chuỗi} chưa mở` | `readLS().opened[X]` không có. |
| T33 | `máy này lưu trường {chuỗi} bằng:` + khối JSON | Lấy giá trị theo đường dẫn (ví dụ `forms.havu.a.0`, `answers.ninan`) trong `readLS()`, so khớp sâu với JSON; chờ tối đa 3 giây cho tới khi khớp. |
| T40 | `công tắc Chế độ GM đang hiện` | `.switch-row` hiển thị. |
| T41 | `công tắc Chế độ GM bị ẩn` | `.switch-row` có `display: none`. |
| T42 | `số liệu {chuỗi} là {chuỗi}` | Nhãn `Đã mở` / `Công khai` / `Thẻ kín` / `Đang ở` tương ứng `#openedCount` / `#publicCount` / `#secretCount` / `#currentRoundLabel`; so chữ. |
| T43 | `tiêu đề bảng là {chuỗi}` | `#viewTitle`. |
| T44 | `phụ đề bảng là {chuỗi}` | `#viewSubtitle`. |
| T45 | `vòng {số} đang được chọn` | `.round[data-round=n]` có class `active`, và các vòng khác không có. |
| T46 | `tab lọc {chuỗi} đang được chọn` | `.tab` có chữ đó mang class `active`. |
| T47 | `mã phòng hiển thị là {chuỗi}` | `#roomCode`. |
| T48 | `thanh bên hiện tên người chơi {chuỗi} là {chuỗi}` | Chữ của `#playerList [data-viewer=id]` có chứa tên. |
| T49 | `thông báo nhanh {chuỗi} hiện ra` | Có `.toast` với chữ đúng bằng chuỗi. |
| T50 | `nhãn mạng là {chuỗi}` | `#syncState` (đợi tối đa 2 giây). |
| T51 | `nhãn lưu bắt đầu bằng {chuỗi}` | `#saveState` bắt đầu bằng chuỗi. |
| T52 | `nút {chuỗi} trên thanh trên đang hiện` | Nút trong `.top-actions` có chữ đó: `isVisible()` là true. |
| T52b | `nút {chuỗi} trên thanh trên bị ẩn` | Như T52, nhưng `isVisible()` là false. |
| T53 | `danh sách ghi chú hiện ghi chú {chuỗi}` | Trang có phần tử hiển thị tiêu đề ghi chú đó. (Hiện app chưa có danh sách ghi chú — KI-07.) |
| T54 | `ô PNL {chuỗi} đang hiện` | Ô theo bảng ở W20 đang hiển thị. |
| T54b | `ô PNL {chuỗi} bị ẩn` | Ô theo bảng ở W20 không có trong DOM hoặc không hiển thị. |
| T55 | `ô PNL {chuỗi} không sửa được` | Ô đó bị `readonly` hoặc `disabled`, hoặc bị ẩn. |
| T56 | `Phiếu A câu {số} đang có chữ {chuỗi}` | Value của `textarea[data-a=n-1]`. |
| T57 | `nút {chuỗi} không hiển thị` | Không có `button` nào đang hiển thị mà chữ đúng bằng chuỗi. |
| T58 | `nút {chuỗi} đang hiển thị` | Có ít nhất một `button` đang hiển thị mà chữ đúng bằng chuỗi. |
| T60 | `server không nhận lần ghi nào` | Server giả lập: `upserts.length === 0` kể từ đầu kịch bản. |
| T61 | `server nhận {số} lần ghi cho phòng {chuỗi}` | Đếm số upsert có `room_code` đúng phòng đó. |
| T62 | `trên server, phòng {chuỗi} có các thẻ đã mở là {chuỗi}` | Tập khóa của `rooms[room].opened`. |
| T63 | `trên server, phòng {chuỗi} có trường {chuỗi} bằng:` + JSON | So khớp sâu theo đường dẫn. Trường không có được coi là `null`. |
| T64 | `trên server, phòng {chuỗi} không chứa trường {chuỗi}` | Trường đó không có trong `rooms[room]`. |
| T70 | `một file được tải về tên {chuỗi}` | Tên gợi ý của download đúng bằng chuỗi. |
| T71 | `file tải về là JSON có trường {chuỗi} bằng:` + JSON | Đọc file, parse, so khớp sâu. |
| T72 | `hộp thoại in được gọi {số} lần` | `window.__printCalls`. |
| T73 | `clipboard chứa {chuỗi}` | `window.__clipboard`. |
| T80 | `không có lỗi trong console` | Không có `console.error` hay `pageerror` từ lúc bắt đầu kịch bản. |
| T81 | `không có đoạn mã lạ nào được chạy` | `window.__xss === undefined` (các test XSS dùng payload gán `window.__xss = 1`). |
| T82 | `trang không bị tràn ngang` | `document.documentElement.scrollWidth <= window.innerWidth`. |
| T87 | `chữ hiển thị trên màn đăng nhập không chứa {chuỗi}` | `#authScreen.innerText` không chứa chuỗi đó. |
| T88 | `các file script mà trang đã tải không chứa chuỗi {chuỗi}` | Ghi lại phần thân của mọi response có kiểu JavaScript mà trang đã tải (trừ mock Supabase); không response nào chứa chuỗi đó. |
| T89 | `thẻ đầu tiên nằm trong màn hình đầu` | Không cuộn: cạnh trên của `#cardsGrid article.card` đầu tiên < `window.innerHeight`. |
| T90 | `mọi nút đang hiển thị có vùng bấm ít nhất {số}x{số}` | Mọi `button` và `.round`, `.tab` đang hiển thị (không tính nút trong `dialog` đóng) có `getBoundingClientRect()` rộng ≥ số thứ nhất và cao ≥ số thứ hai. Báo lỗi kèm danh sách nút vi phạm. |
| T91 | `thanh dưới đang hiện` | `#bottomNav` hiển thị. |
| T91b | `thanh dưới bị ẩn` | `#bottomNav` không hiển thị (desktop). |
| T92 | `mục {chuỗi} ở thanh dưới đang được chọn` | Nút tương ứng (bảng ở W32) có class `active`. |
| T93 | `ngăn Thêm đang mở` | `#drawer` hiển thị. |
| T93b | `ngăn Thêm đang đóng` | Cho hiệu ứng trượt chạy xong; `#drawer` không hiển thị. |
| T94 | `khu {chuỗi} đang hiển thị` | `.content [data-panel=…]` (bảng ở W32) hiển thị. |
| T94b | `khu {chuỗi} bị ẩn` | Như T94 nhưng không hiển thị. |
| T95 | `ngăn Thêm hiện tên {chuỗi}` | `#drawerWho` có chữ đúng bằng chuỗi. |
| T96 | `không có nút lưu phiếu` | Không có `#formArea .save-form` (GM xem phiếu A/B của người chơi). |
| T97 | `Phiếu A câu {số} không sửa được` | `textarea[data-a=n-1]` có thuộc tính `readonly`. |
| T98 | `khu phiếu đang hiện phiếu của {chuỗi}` | `#formArea [data-form-owner]` có giá trị bằng id. |
| T99 | `máy này không lưu phiếu của {chuỗi}` | Trong LS, `forms[id]` và `answers[id]` đều không có. |
| T100 | `ô PNL {chuỗi} có chữ {chuỗi}` | Ô theo bảng W20 có value bằng chuỗi. |
| T101 | `khu phiếu không có nút chọn người chơi` | Không có `#formArea [data-form-player]`. |
| T102 | `thẻ {chuỗi} có ảnh` | Article của thẻ có đúng 1 `img.card-img`, cuộn tới và ảnh tải xong (`naturalWidth > 0`). |
| T103 | `thẻ {chuỗi} không có ảnh` | Article của thẻ không có `img.card-img`. |
| T113 | `khu phiếu báo Phiếu {chuỗi} chưa được phát` | `.form-locked` có câu báo; khu phiếu không có ô nhập, nút lưu hay nút phát. |
| T114 | `khu phiếu báo Hạ Vũ không bỏ phiếu` | Có `.form-no-vote`, không có `input[name=choiceB]`. |
| T104 | `cửa sổ chi tiết có ảnh {chuỗi}` | `#cardDialog .detail-figure img` có `src` kết thúc bằng đường dẫn và tải xong. |
| T104b | `cửa sổ chi tiết không có ảnh` | Không có `#cardDialog .detail-figure`. |
| T105 | `khung xem ảnh đang mở` | `#imageViewer` có thuộc tính `open` và `#viewerImg` tải xong. |
| T105b | `khung xem ảnh đang đóng` | `#imageViewer` không có thuộc tính `open`. |
| T106 | `mức phóng là {chuỗi}` | `#zoomLevel` có chữ đúng bằng chuỗi (ví dụ `256%`). |
| T107 | `ảnh trong khung xem rộng gấp ít nhất {số} lần khung` | Chiều rộng `#viewerImg` / chiều rộng `#viewerStage` ≥ n. |
| T108 | `mọi ảnh thẻ trên lưới đều tải được` | Lấy `src` của mọi `img.card-img` trên lưới, `fetch` từng cái: phải trả 200 và kiểu `image/svg+xml`. |
| T109 | `hộp xác nhận ván mới đang mở` | `#confirmDialog` có thuộc tính `open`. |
| T110 | `thẻ {chuỗi} không lộ tiêu đề` | `h3` của article là `Thẻ chưa mở`, và toàn bộ chữ của article không chứa tiêu đề thật (đọc từ `cards`). |
| T111 | `thẻ {chuỗi} hiện đúng tiêu đề` | `h3` của article bằng tiêu đề thật. |
| T112 | `cửa sổ chi tiết không lộ tiêu đề của thẻ {chuỗi}` | `#cardDialog h3` là `Thẻ chưa mở` và chữ của cửa sổ không chứa tiêu đề thật. |
| T83 | `trang có thuộc tính ngôn ngữ {chuỗi}` | `document.documentElement.lang`. |
| T84 | `tiêu đề tab là {chuỗi}` | `document.title`. |
| T85 | `lưới thẻ hiển thị {số} cột` | Đếm số giá trị `offsetLeft` khác nhau của các thẻ trên lưới. |
| T86 | `thẻ {chuỗi} có màu loại {chuỗi}` | Thuộc tính `style` của article thẻ có chứa `--card-color:var(<biến>)`. |

## 4. Kịch bản `@manual`

Kịch bản có tag `@manual` được viết bằng câu tự do cho người kiểm bằng tay, **không** cần có trong từ điển này, và bị bỏ qua khi chạy tự động.
