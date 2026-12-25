# 03 — Yêu cầu chức năng

Trạng thái: ✅ đã có · ⚠️ có nhưng lệch (xem KI ở [09](09-van-de-da-biet-va-lo-trinh.md)) · ⏳ chưa làm.

## AUTH — Đăng nhập và phiên

| Mã | Yêu cầu | TT |
|----|---------|----|
| FR-AUTH-01 | Khi chưa có phiên, app **PHẢI** hiện màn đăng nhập phủ toàn trang, gồm các ô Mã phòng, Vai trò/nhân vật và PIN. | ✅ |
| FR-AUTH-02 | Ô chọn vai trò **PHẢI** liệt kê 7 tài khoản: GM và 6 nhân vật. | ✅ |
| FR-AUTH-03 | Khi PIN sai, app **PHẢI** không cho vào và báo "PIN chưa đúng…". | ✅ |
| FR-AUTH-04 | Khi PIN đúng: lưu `roomCode` (chữ hoa, đã cắt khoảng trắng, để trống thì dùng `TRO-130409`), tạo `session = {id, role}`, ẩn màn đăng nhập, rồi khởi tạo đồng bộ. Lúc đăng nhập **KHÔNG ĐƯỢC** đẩy gì lên server. Nếu mã phòng khác mã đang lưu, dữ liệu phòng cũ trên máy **PHẢI** bị bỏ. | ✅ (đã sửa KI-01) |
| FR-AUTH-05 | Đăng nhập bằng GM thì bật Chế độ GM. Đăng nhập bằng nhân vật thì tắt Chế độ GM và đặt `viewer` là nhân vật đó. | ✅ |
| FR-AUTH-06 | Phiên **PHẢI** được giữ lại sau khi tải lại trang (lưu trong localStorage). | ✅ |
| FR-AUTH-07 | Thanh trên **PHẢI** hiện "Đang vào: <tên vai>". | ✅ |
| FR-AUTH-08 | Nút "Đăng xuất" xóa phiên và hiện lại màn đăng nhập (trên điện thoại nằm trong ngăn "Thêm"). | ⚠️ KI-19 |
| FR-AUTH-09 | Màn đăng nhập **KHÔNG ĐƯỢC** hiện danh sách PIN. Nhập sai PIN thì báo "PIN chưa đúng. Hỏi GM để lấy PIN của bạn." Đăng nhập thành công thì xóa trắng ô PIN. | ✅ (đã sửa KI-05) |

**Tiêu chí chấp nhận:**
- Chọn "Hạ Vũ" + PIN `1102` → vào app, thấy nhãn "Đang vào: Hạ Vũ" và công tắc GM đang tắt.
- Nhập PIN sai → vẫn ở màn đăng nhập và thấy thông báo lỗi.
- Tải lại trang sau khi đăng nhập → không phải đăng nhập lại.

## ROOM — Phòng chơi

| Mã | Yêu cầu | TT |
|----|---------|----|
| FR-ROOM-01 | Thanh bên **PHẢI** hiện mã phòng hiện tại. | ✅ |
| FR-ROOM-02 | Nút ⧉ sao chép mã phòng vào clipboard và hiện thông báo "Đã sao chép mã phòng". | ✅ |
| FR-ROOM-03 | Công tắc "Chế độ GM" chuyển giữa góc nhìn GM và góc nhìn người chơi. Công tắc **PHẢI** chỉ hiện và chỉ có tác dụng khi `session.role = 'gm'`. Quyền GM được tính bằng `gmView() = isGM() && gmMode`. | ✅ (đã sửa KI-02) |

## ROUND — Tiến trình

| Mã | Yêu cầu | TT |
|----|---------|----|
| FR-ROUND-01 | Thanh bên có 6 mục: Tổng quan và Vòng 1–5, mỗi mục kèm số thẻ. | ⚠️ KI-15 |
| FR-ROUND-02 | Chọn một vòng thì lưới thẻ chỉ còn thẻ của vòng đó; "Tổng quan" hiện tất cả. | ✅ |
| FR-ROUND-03 | Mục vòng đang chọn được tô sáng. | ✅ |
| FR-ROUND-04 | Vòng hiện tại là trạng thái chung của phòng và được đồng bộ. Chỉ GM **NÊN** được đổi vòng. | ⚠️ KI-14 |
| FR-ROUND-05 | Tiêu đề trang hiện tên vòng; phụ đề hiện "Đang điều phối N thẻ của tiến trình này." | ✅ |

## CARD — Bàn thẻ

| Mã | Yêu cầu | TT |
|----|---------|----|
| FR-CARD-01 | Lưới thẻ hiện các thẻ thỏa đồng thời: đúng vòng, đúng loại (tab), được phép xem (FR-CARD-02) và khớp từ khóa tìm kiếm. | ✅ |
| FR-CARD-02 | **Được phép xem:** GM thấy mọi thẻ. Người chơi không thấy thẻ `gm` và không thấy thẻ `secret` có `assignedTo` khác mình. Với người chơi, "mình" luôn là `session.id`. Khi chưa đăng nhập, mọi thẻ đều ở trạng thái khóa. | ✅ (đã sửa KI-03) |
| FR-CARD-03 | Mỗi thẻ hiện mã, nhãn loại, tiêu đề, nội dung và chân thẻ. Chân thẻ ghi người được trao, hoặc `sample`, hoặc `trigger`, hoặc tên vòng (lấy giá trị đầu tiên có). | ✅ |
| FR-CARD-04 | Với người chơi, thẻ chưa mở **PHẢI** hiện mờ (khóa), nội dung thay bằng "Thẻ đang đóng — GM chưa mở hoặc chưa trao kín." | ✅ |
| FR-CARD-05 | GM luôn thấy nội dung mọi thẻ, kể cả thẻ chưa mở. | ✅ |
| FR-CARD-06 | Viền và nhãn thẻ có màu theo loại thẻ. | ✅ |
| FR-CARD-07 | Không có thẻ nào khớp bộ lọc thì hiện "Không có thẻ nào khớp bộ lọc hiện tại." | ✅ |
| FR-CARD-08 | Nút trên thẻ ghi "Mở thẻ" khi thẻ chưa mở và "Xem thẻ" khi đã mở. | ✅ |

### Mở thẻ / trao thẻ

| Mã | Yêu cầu | TT |
|----|---------|----|
| FR-CARD-10 | Ở Chế độ GM, bấm nút trên thẻ chưa mở thì thẻ được đánh dấu đã mở ngay (`opened[id] = true`), lưu lại, đồng bộ, rồi mở cửa sổ chi tiết. | ✅ |
| FR-CARD-11 | Mở một thẻ `secret` chính là trao nó: sau đó chỉ người trong `assignedTo` đọc được. | ✅ |
| FR-CARD-12 | Người chơi **KHÔNG ĐƯỢC** mở thẻ. Với thẻ chưa mở, cửa sổ chi tiết của người chơi **PHẢI** hiện "Thẻ này đang đóng…". Thẻ không được phép xem thì không mở được cửa sổ chi tiết. | ✅ (đã sửa KI-04) |
| FR-CARD-13 | GM úp lại được một thẻ đã mở (khi mở nhầm) bằng nút "Úp thẻ lại" trong cửa sổ chi tiết. Người chơi không có nút này. | ✅ (đã sửa KI-09) |
| FR-CARD-14 | Thẻ người xem chưa được đọc (chưa mở, với người chơi hoặc GM xem thử) **KHÔNG ĐƯỢC** lộ tiêu đề: lưới và cửa sổ chi tiết hiện "Thẻ chưa mở", không có nhãn mẫu tro, điều kiện phát thẻ hay ảnh; ô tìm kiếm chỉ khớp theo mã thẻ. Điều kiện phát thẻ (`trigger`) chỉ GM thấy. | ✅ |

### Cửa sổ chi tiết thẻ

| Mã | Yêu cầu | TT |
|----|---------|----|
| FR-CARD-20 | Hiện: mã · loại, tiêu đề, các nhãn (vòng, người được trao, mẫu), nội dung (giữ xuống dòng) và ghi chú `trigger`. | ✅ |
| FR-CARD-21 | Nút "Mở thẻ" trong cửa sổ chỉ hiện với GM khi thẻ chưa mở. Nút "Đóng" và × đóng cửa sổ. | ✅ (do FR-CARD-10 đã mở thẻ ngay, nút này vẫn hiện ở lần xem đầu nhưng bấm vào không thay đổi gì thêm) |
| FR-CARD-22 | Người chơi **KHÔNG ĐƯỢC** thấy `trigger` của thẻ (lộ diễn biến kịch bản). | ✅ (đã sửa KI-04) |
| FR-CARD-23 | Trường `back` và `note` **NÊN** hiển thị cho GM. | ⏳ KI-08 |

## FILTER — Lọc và tìm kiếm

| Mã | Yêu cầu | TT |
|----|---------|----|
| FR-FILTER-01 | Có 5 tab lọc: Tất cả / Công khai / Trao kín / GM giữ / Đạo cụ, tương ứng `kind`. | ✅ |
| FR-FILTER-02 | Tab đang chọn chỉ áp dụng trên thiết bị đó, không đồng bộ. | ✅ (KI-20) |
| FR-FILTER-03 | Ô tìm kiếm lọc theo mã, tiêu đề, nội dung và `sample`, không phân biệt hoa thường, cập nhật ngay khi gõ. | ✅ |

## STAT — Thanh số liệu

| Mã | Yêu cầu | TT |
|----|---------|----|
| FR-STAT-01 | Hiện 4 ô: Đã mở (tổng số thẻ đã mở), Công khai (số thẻ `public` đã mở), Thẻ kín (số thẻ `secret` đã mở), Đang ở (tên vòng). | ⚠️ KI-16 |

## PLAYER — Người chơi

| Mã | Yêu cầu | TT |
|----|---------|----|
| FR-PLAYER-01 | Thanh bên liệt kê 6 người chơi với avatar màu, chữ viết tắt và tên hiện tại. | ✅ |
| FR-PLAYER-02 | GM bấm một người chơi rồi tắt Chế độ GM để xem thử góc nhìn của người đó. | ✅ (chỉ GM; với người chơi, bấm tên không có tác dụng) |
| FR-PLAYER-03 | Nút "Đổi tên người chơi" mở hộp thoại sửa 6 tên. Lưu thì cập nhật và đồng bộ; ô để trống thì dùng tên mặc định. Tên được escape ở mọi nơi hiển thị. | ✅ (đã sửa KI-21) |
| FR-PLAYER-04 | Chỉ GM **NÊN** được đổi tên. | ⏳ KI-14 |

## NOTE — Ghi chú bàn chơi

| Mã | Yêu cầu | TT |
|----|---------|----|
| FR-NOTE-01 | Nút "＋ Ghi chú bàn chơi" mở hộp thoại có ô Tiêu đề và Nội dung. | ✅ |
| FR-NOTE-02 | Lưu khi có ít nhất tiêu đề hoặc nội dung; ghi chú được thêm vào `notes` kèm thời gian (định dạng vi-VN), sau đó các ô được xóa trắng. | ✅ |
| FR-NOTE-03 | Danh sách ghi chú **PHẢI** được hiển thị (đã có: khu "Ghi chú", mới nhất trước). **NÊN** sửa và xóa được. | ⚠️ hiển thị ✅, sửa/xóa ⏳ |

## FORM — Phiếu chốt vụ án

| Mã | Yêu cầu | TT |
|----|---------|----|
| FR-FORM-01 | Có 3 tab: Phiếu A, Phiếu B, Phiếu năng lực. Tab đang chọn được giữ khi giao diện vẽ lại, nhưng không được lưu. **Mỗi người chơi có bộ 3 phiếu riêng**; chưa đăng nhập thì không điền được. | ✅ |
| FR-FORM-02 | Phiếu A (của chính người chơi) có 5 ô văn bản theo câu hỏi trong [02 §6](02-noi-dung-tro-choi.md). Nút "Lưu Phiếu A" lưu vào `forms[<mình>].a`. | ✅ |
| FR-FORM-03 | Phiếu B (của chính người chơi) có 3 lựa chọn (chọn một). Nút "Lưu quyết định" lưu `forms[<mình>].b` = 1–3, hoặc chuỗi rỗng nếu chưa chọn. | ✅ |
| FR-FORM-04 | PNL của người chơi có 3 ô: Vòng hiện tại, Mục tiêu, Câu hỏi. Nút "Lưu Phiếu năng lực" ghi đè `forms[<mình>].pnl`. | ✅ |
| FR-FORM-05 | **Phiếu kín:** người chơi chỉ thấy và sửa phiếu của chính mình. Không thấy phiếu A, B, PNL hay kết quả GM của người khác, kể cả trên máy dùng chung (đăng nhập thì bỏ phiếu của người khác còn sót trên máy). Ô "GM trả kết quả kín" chỉ đọc với người chơi. | ✅ (đã sửa KI-13) |
| FR-FORM-06 | Lưu phiếu thì hiện thông báo ("Đã lưu Phiếu A", "Đã lưu Phiếu B", "Đã lưu PNL"). | ✅ |
| FR-FORM-08 | GM có dãy nút chọn người chơi để xem phiếu của từng người. Phiếu A, B và 3 ô đầu của PNL là chỉ đọc; GM chỉ điền ô "GM trả kết quả kín" rồi bấm "Gửi kết quả cho <tên>", lưu vào `answers[<id>]`. | ✅ |
| FR-FORM-09 | Phiếu A và B **PHẢI** bị khóa với người chơi cho tới khi GM bấm "Phát Phiếu A/B" (lưu `opened["PHIẾU-A"]`, `opened["PHIẾU-B"]`, đồng bộ cả phòng). GM thu lại được. Ván mới thu lại cả hai. | ✅ |
| FR-FORM-10 | Hạ Vũ không có lựa chọn ở Phiếu B, chỉ thấy câu báo. | ✅ |
| FR-FORM-07 | Nội dung đang gõ **KHÔNG ĐƯỢC** mất khi thiết bị khác cập nhật: khi con trỏ đang ở một ô nhập sửa được trong khu phiếu, app không vẽ lại khu phiếu (con trỏ ở nút thì vẫn vẽ lại). | ✅ (đã sửa KI-10) |

## IO — Xuất, in, lưu

| Mã | Yêu cầu | TT |
|----|---------|----|
| FR-IO-01 | "Xuất trạng thái" tải về file `tro-tan-tra-mang-trang-thai.json` chứa toàn bộ `state` (thụt lề 2 khoảng trắng). | ✅ |
| FR-IO-02 | "In thẻ" mở hộp thoại in của trình duyệt. Bản in chỉ có lưới thẻ, 2 cột, nền trắng (xem [04 §6](04-giao-dien.md)). | ✅ |
| FR-IO-03 | Mọi thay đổi trạng thái **PHẢI** được lưu vào localStorage ngay; nhãn "Đã lưu HH:MM" hiện khoảng 1,8 giây rồi trở về "Đã lưu cục bộ". | ✅ |
| FR-IO-04 | **NÊN** nhập lại được file JSON đã xuất, để khôi phục. | ⏳ |
| FR-IO-05 | GM có nút "Ván mới" (khối Phòng chơi; trên điện thoại ở ngăn "Thêm"), kèm hộp xác nhận. Xác nhận thì: úp lại mọi thẻ, vòng về Tổng quan, xoá ghi chú, phiếu và kết quả PNL của 6 người chơi (cả trên server), giữ tên người chơi. "Huỷ" thì không thay đổi gì. | ✅ (đã sửa KI-09) |

## SYNC — Đồng bộ nhiều thiết bị

| Mã | Yêu cầu | TT |
|----|---------|----|
| FR-SYNC-01 | Nếu `supabase-config.js` có URL và key, đồng thời thư viện Supabase tải được, thì app **PHẢI** kết nối và theo dõi bản ghi `room_states` của mã phòng hiện tại. | ✅ |
| FR-SYNC-02 | Khi kết nối, nếu phòng đã có trạng thái trên server, thiết bị **PHẢI** nhận trạng thái đó trước khi đẩy bất cứ thứ gì lên. Kết quả của một lần kết nối cũ đã bị thay bằng lần mới **PHẢI** bị bỏ qua; cập nhật realtime của phòng khác phòng hiện tại cũng **PHẢI** bị bỏ qua. | ✅ (đã sửa KI-01) |
| FR-SYNC-03 | Nếu phòng chưa có bản ghi và người đăng nhập là GM thì đẩy trạng thái hiện tại lên để tạo phòng. | ✅ |
| FR-SYNC-04 | Mọi thay đổi trạng thái chung đều đẩy lên server (upsert theo `room_code`). | ✅ |
| FR-SYNC-05 | Khi nhận thay đổi từ server, thiết bị cập nhật và vẽ lại giao diện, nhưng giữ nguyên `session`, `viewer`, `gmMode` của chính mình. | ✅ |
| FR-SYNC-06 | Nhãn trạng thái mạng hiện một trong các giá trị: Chưa nối mạng / Đang đồng bộ… / Đã đồng bộ / Đã nối mạng / Lỗi đồng bộ / Lỗi kênh mạng / Lỗi cấu hình (chi tiết ở [06 §4](06-kien-truc-va-dong-bo.md)). | ✅ |
| FR-SYNC-08 | Phiếu không nằm trong bản ghi chung của phòng. Mỗi người chơi có bản ghi `<phòng>:p:<id>` (phiếu, do người đó ghi) và `<phòng>:gm:<id>` (kết quả GM trả, do GM ghi). Máy người chơi chỉ tải và theo dõi 2 bản ghi của mình; máy GM tải và theo dõi cả 12. | ✅ |
| FR-SYNC-07 | Không có cấu hình hoặc không có mạng thì app vẫn chạy cục bộ đầy đủ. | ✅ |

## IMG — Ảnh thẻ và bản đồ

| Mã | Yêu cầu | TT |
|----|---------|----|
| FR-IMG-01 | Mỗi thẻ có một ảnh minh hoạ (SVG vẽ theo nội dung kịch bản, `assets/cards/<mã không dấu>.svg`), hiện ở đầu thẻ trên lưới và trong cửa sổ chi tiết. | ✅ |
| FR-IMG-02 | Ảnh **KHÔNG ĐƯỢC** hiện khi người xem chưa được đọc thẻ (thẻ khoá, thẻ GM giữ, thẻ kín của người khác). | ✅ |
| FR-IMG-03 | Hai bản đồ trong file Manh mối là 2 thẻ đạo cụ: **SĐ-2** "Bản đồ Miếu Tro (gốc A4)" ở Vòng 2 (bỏ chung phong bì Vòng 2), **SĐ-4** "Giấy can — Lớp ngầm Vòng 4" ở Vòng 4 (bỏ chung phong bì Vòng 4). Bản đồ là SVG vector vẽ lại từ `Sơ đồ/Vòng 2.png` và `Sơ đồ/vòng 4.png`. | ✅ |
| FR-IMG-04 | Bấm ảnh hoặc "⤢ Phóng to" thì mở khung xem toàn màn hình: phóng 100–800% bằng chụm/xoè 2 ngón, cuộn chuột, chạm đúp hoặc nút +/−; kéo để di chuyển; nút ⟲ vừa khung; × hoặc Esc để đóng. Ảnh phải nét ở mọi mức phóng. | ✅ |

## NAV — Điều hướng trên điện thoại dọc (≤760px)

| Mã | Yêu cầu | TT |
|----|---------|----|
| FR-NAV-01 | Thanh điều hướng dưới cố định có 4 mục: **Thẻ · Phiếu · Ghi chú · Thêm**. Mỗi lần chỉ hiện một khu nội dung (`[data-panel]`). Sau khi đăng nhập hoặc đăng xuất, mặc định là "Thẻ". Chuyển mục thì cuộn lên đầu trang. | ✅ |
| FR-NAV-02 | "Thêm" mở ngăn kéo trượt từ phải (`#drawer`), gồm: tên người đang dùng, Phòng (mã, sao chép, công tắc GM nếu là GM), 6 người chơi, Lưu ý đạo cụ, và các nút **Đăng xuất / Xuất trạng thái / In thẻ**. Đóng bằng nút ×, bấm ra nền mờ, hoặc phím Esc. Đăng xuất thì đóng ngăn. | ✅ |
| FR-NAV-03 | Mục "Ghi chú" hiện danh sách ghi chú (mới nhất trước) và nút "＋ Thêm ghi chú". | ✅ |
| FR-NAV-04 | Trên màn hình > 760px không có thanh dưới. Mọi khu hiện cùng lúc. Các nút Đăng xuất / Xuất / In nằm trên thanh trên. | ✅ |
| FR-NAV-05 | Mọi vùng bấm trên điện thoại ≥ 44×44px. Thẻ đầu tiên nằm trong màn hình đầu. Không tràn ngang ở 360–760px. | ✅ |

## Yêu cầu phi chức năng

| Mã | Yêu cầu | TT |
|----|---------|----|
| NFR-01 | Không có bước build. Chỉ gồm HTML, CSS, JS thuần và một thư viện lấy từ CDN. | ✅ |
| NFR-02 | Host được trên bất kỳ hosting tĩnh nào. Đường dẫn tài nguyên đều tương đối, nên chạy được dưới đường dẫn con (GitHub Pages). | ✅ |
| NFR-03 | **Ưu tiên điện thoại dọc.** Khung chuẩn là 390×844 (tối thiểu 360×740). Mọi tính năng **PHẢI** dùng được ở khung này mà không cần xoay ngang hay phóng to. Thiết kế và kiểm thử làm cho khung này trước, rồi mới tới tablet và desktop. | ✅ (đã sửa KI-12, KI-22, KI-23, KI-24, KI-25 — 2026-12-22) |
| NFR-08 | Trên điện thoại dọc, vùng bấm **NÊN** tối thiểu 44×44px, và nội dung chính (lưới thẻ) **NÊN** xuất hiện trong màn hình đầu tiên sau khi đăng nhập. | ✅ |
| NFR-09 | Bản đồ màn hình, phần tử và chuyển tiếp được mô tả trong `uigraph/ui-graph.json`. Khi đổi giao diện **PHẢI** cập nhật graph và chạy `npm run uigraph`. | ✅ |
| NFR-04 | Trạng thái sau khi đổi **NÊN** đến các thiết bị khác trong khoảng ≤ 2 giây khi mạng ổn định. | ✅ (phụ thuộc Supabase) |
| NFR-05 | Mọi dữ liệu do người dùng nhập **PHẢI** được escape trước khi đưa vào HTML. | ✅ (đã sửa KI-21) |
| NFR-06 | Toàn bộ giao diện bằng tiếng Việt, `lang="vi"`. | ✅ |
| NFR-07 | Font Momo Trust Sans đi kèm repo (variable, độ đậm 100–900), có font dự phòng của hệ thống. | ✅ |
