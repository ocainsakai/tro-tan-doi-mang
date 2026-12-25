# 02 — Nội dung trò chơi

> ⚠️ Spoiler. File này mô tả dữ liệu trò chơi mà app hiển thị. Toàn văn nội dung thẻ là nguồn gốc duy nhất, nằm trong mảng `cards` của `app.js`; file này chỉ liệt kê metadata và quy tắc.

## 1. Nhân vật (người chơi)

| `id` | Tên mặc định | Viết tắt | Màu avatar | PIN bản thử |
|------|--------------|----------|------------|-------------|
| `kieunhien` | Kiều Nhiên | KN | `#d9a75d` | 1101 |
| `havu` | Hạ Vũ | HV | `#a76a61` | 1102 |
| `lamtich` | Lâm Tích | LT | `#8ea9a0` | 1103 |
| `bachsa` | Bạch Sa | BS | `#ad91b5` | 1104 |
| `ninan` | Ninh An | NA | `#c38b63` | 1105 |
| `thamdo` | Thẩm Độ | TĐ | `#8da0bd` | 1106 |
| `gm` | GM / Quản trò | — | — | 130409 |

- GM có thể đổi tên hiển thị của nhân vật. `id`, viết tắt và màu luôn giữ nguyên.
- Nếu ô tên để trống, app dùng lại tên mặc định.

## 2. Vòng chơi

| `round` | Tên hiển thị | Số thẻ |
|---------|--------------|--------|
| 0 | Tổng quan (xem tất cả, không phải một vòng) | 37 |
| 1 | Vòng 1 · Tro còn ấm | 8 |
| 2 | Vòng 2 · Chuông thiếu một tiếng | 7 |
| 3 | Hòm phụ 3B & Vòng 3 | 8 |
| 4 | Vòng 4 · Đường tro | 13 |
| 5 | Vòng 5 · Lời đáp cuối | 1 |

## 3. Loại thẻ (`kind`)

| `kind` | Nhãn | Màu (biến CSS) | Ai thấy | Ý nghĩa |
|--------|------|----------------|---------|---------|
| `public` | CÔNG KHAI | `--public` #8daba0 | Mọi người (nội dung chỉ hiện sau khi mở) | Manh mối chung của cả bàn |
| `secret` | THẺ KÍN | `--secret` #d1a55c | GM và đúng người trong `assignedTo` | Trao tận tay một người |
| `gm` | GM GIỮ | `--gm` #b45c57 | Chỉ GM | GM rút ra hoặc đọc vào đúng lúc |
| `prop` | ĐẠO CỤ | `--prop` #8b8cae | Mọi người | Mẫu tro hoặc giấy tờ vật lý đi kèm |

Thống kê: 28 thẻ công khai, 7 đạo cụ (gồm 2 bản đồ), 3 thẻ GM giữ, 2 thẻ kín, tổng 40. File Manh mối kiểm kê 38 thẻ/tờ; 2 bản đồ A4 là đạo cụ đi kèm phong bì Vòng 2 và Vòng 4.

## 4. Danh mục thẻ

Cột: **ID** · **Vòng** · **Loại** · **Tiêu đề** · **Trường phụ** (`sample` = nhãn mẫu tro, `trigger` = điều kiện phát, `assignedTo` = người nhận, `back` = mặt sau, `note` = ghi chú đạo cụ).

### Vòng 1 — Tro còn ấm

| ID | Loại | Tiêu đề | Trường phụ |
|----|------|---------|-----------|
| V1-01 | public | Biên bản khám nông thi thể | |
| V1-02 | public | Lễ phục nhà họ Hạc | |
| V1-03 | public | Nhẫn lễ bằng bạc | |
| V1-04 | public | Đôi hài nghi lễ | |
| V1-05 | public | Khu lửa nông sau bàn thờ | |
| V1-06 | public | Cửa chính Miếu Tro | |
| V1-07 | prop | Mẫu A — Tro khu lễ | sample: MẪU A |
| V1-08 | prop | Mẫu B — Tro công nghiệp chuẩn | sample: MẪU B |

### Vòng 2 — Chuông thiếu một tiếng

| ID | Loại | Tiêu đề | Trường phụ |
|----|------|---------|-----------|
| V2-01 | public | Dây chuông & cụm ròng rọc | |
| V2-02 | public | Lời khai người coi lễ già | |
| V2-03 | public | Vết nhựa thông trên dây | |
| V2-04 | public | Sổ mượn chìa khóa khu lò | |
| V2-05 | public | Ghi chú khu lò & gian mẫu tro | |
| V2-06 | public | Cổng lối phía tây | |
| V2-07 | public | Tờ nhận diện viết sẵn | trigger: hỏi kín Lâm Tích cuối Vòng 1 |
| V2-08 | public | Kệ kho hóa chất khu lò | |
| SĐ-2 | prop | Bản đồ Miếu Tro (gốc A4) | map: `assets/maps/so-do-vong-2.svg`; note: bỏ chung phong bì Vòng 2 |

### Hòm phụ 3B & Vòng 3

| ID | Loại | Tiêu đề | Trường phụ |
|----|------|---------|-----------|
| SỚ-3B | prop | Tờ Sớ Niêm Hòm Phụ | note: dán cạnh ổ khóa 6 vòng (mã khóa trong code) |
| 3B-1 | public | Trích lục sổ hộ sinh cũ | |
| 3B-2 | public | Bệnh án nha khoa & chấn thương cũ | |
| 3B-3 | public | Tờ gạch tên hộ khẩu | |
| 3B-4 | public | Mẩu dặn của thủ kho cũ | |
| V3-01 | public | Kết quả khám lại xác trong miếu | trigger: phát khi nhóm đọc xong 3B và đòi khám lại xác |
| V3-02 | gm | Mẩu giấy từ cổ tay áo lễ phục | trigger: sau khi nhóm chốt danh tính xác; back: GM GIỮ RIÊNG • LỚP LÓT ÁO |
| V3-03 | public | Biến đổi của chiếc đèn đen | trigger: khi Kiều Nhiên đặt đèn cạnh hồ sơ |

### Vòng 4 — Đường tro

| ID | Loại | Tiêu đề | Trường phụ |
|----|------|---------|-----------|
| ĐÈN-01 | gm | Mảnh sổ cuối cùng của Hạ Miên | trigger: giấu trong đáy kép đèn đen; back: ĐÁY KÉP ĐÈN ĐEN |
| V4-01 | public | Thi thể thứ hai trong đường tro | |
| V4-02 | public | Dấu chân trần & vệt kéo hẹp | |
| V4-03 | public | Mảnh đá đen nhẫn ấn riêng | |
| V4-04 | public | Quyển sổ cháy dở mép | |
| V4-05 | public | Khe thông gió & vết cào trong khoang | |
| V4-06 | public | Hiện trạng cửa xả sườn núi | |
| V4-07 | prop | Mẫu C — Bụi đường tro | sample: MẪU C |
| V4-08 | prop | Mẫu D — Bùn tro ẩm cửa xả | sample: MẪU D |
| V4-09 | public | Vết bùn tro ẩm trên gấu áo Hạ Vũ | |
| V4-10 | public | Đồ trong túi sổ của Hạc Văn Thịnh | trigger: mở sau các thẻ V4 khác |
| SĐ-4 | prop | Giấy can — Lớp ngầm Vòng 4: Đường tro | map: `assets/maps/so-do-vong-4.svg`; note: bỏ chung phong bì Vòng 4 |
| KÍN-BS | secret | Ký ức khoảnh khắc chuông 12 | assignedTo: `bachsa`; trigger: trao khi cả bàn đọc Màn 4 |
| KÍN-NA | secret | Xác nhận hóa chất trên sổ cháy dở | assignedTo: `ninan`; trigger: chỉ trao khi Ninh An kiểm tra V4-04 |

### Vòng 5 — Lời đáp cuối

| ID | Loại | Tiêu đề | Trường phụ |
|----|------|---------|-----------|
| V5-01 | gm | Lời đáp cuối của chiếc đèn đen | trigger: đặt ngửa sau câu hỏi cuối của Kiều Nhiên; back: VÒNG 5 • BÌNH MINH |

> Lưu ý hiện trạng: app không hiển thị trường `back` và `note` ở bất kỳ đâu (KI-08). Thẻ đạo cụ hiển thị `sample` thay cho `trigger` ở chân thẻ.

## 5. Quy tắc điều phối

1. GM chọn vòng ở thanh bên để lọc thẻ của vòng đó.
2. **Thẻ công khai / đạo cụ:** GM bấm "Mở thẻ". Sau đó mọi người chơi đều đọc được nội dung.
3. **Thẻ kín:** GM "trao" bằng cách mở thẻ, và chỉ người trong `assignedTo` thấy thẻ. Ai được trao thẻ nào là cố định trong dữ liệu; GM không chọn người nhận trên giao diện.
4. **Thẻ GM giữ:** người chơi không bao giờ thấy trên app. GM đọc to hoặc đưa đạo cụ vật lý.
5. Đã mở thì thẻ ở trạng thái mở luôn; app không có thao tác đóng lại (KI-09).
6. GM đọc `trigger` trong cửa sổ chi tiết thẻ để biết khi nào được phát thẻ.

## 6. Các phiếu chốt vụ án

> **Phiếu kín (2026-12-22):** cả 3 phiếu đều là phiếu riêng của từng người chơi. Chỉ chính người đó và GM xem được. GM xem từng phiếu và trả kết quả PNL.

> **GM phát phiếu (2026-12-25):** người chơi chỉ thấy Phiếu A và B sau khi GM bấm phát ở Vòng 5. Phát Phiếu B sau khi đã nói tên người gài chốt. Hạ Vũ không bỏ Phiếu B; nếu hòa, Kiều Nhiên quyết định.

### Phiếu A — Khôi phục vụ án (mỗi người tự điền, 4 phút)

5 câu tự luận và 1 ô đánh dấu:

1. Người chết trong Miếu Tro là ai? Ai giết người đó, bằng cách nào và để làm gì?
2. Hạc Văn Thịnh chết ở đâu và bằng cơ chế nào?
3. Ai đã gài chốt hãm cửa xả ngoài? Chiếc chuông bị phá ra sao để tạo khoảng lặng?
4. Vai trò thật của Thẩm Độ trong đêm biến cố 13 năm trước là gì?
5. Lễ Trả Tro thật sự là gì? Bóng trong chiếc đèn đen là ai — và điều người đó thật sự muốn nhất là gì?

- (Ô tích "Chốt bắt buộc: gọi tên thật Hạ Miên" đã bỏ khỏi app ngày 2026-12-22; câu 5 vẫn hỏi về Hạ Miên.)

### Phiếu B — Quyết định của những người ở lại (mỗi người tự chọn 1 hướng, 3 phút)

| Giá trị | Hướng |
|---------|-------|
| 1 | **GIAO NỘP**: công khai tội của Hạc Văn Thịnh, đưa Hạ Vũ ra trước pháp luật |
| 2 | **CHE GIẤU**: công khai tội của Hạc Văn Thịnh, trả tên thật cho nạn nhân cũ, giữ kín hành động của Hạ Vũ |
| 3 | **PHÁN XÉT**: trải phẳng toàn bộ hồ sơ, cả 6 người cùng chịu trách nhiệm |

### Phiếu năng lực (PNL) — 6 người × 5 vòng

Mỗi nhân vật có một phiếu gồm 4 trường văn bản:

| Trường | Nhãn | Ai điền |
|--------|------|---------|
| `round` | Vòng hiện tại | Người chơi |
| `goal` | Mục tiêu / Cặp / Mẫu tro | Người chơi |
| `question` | Câu hỏi cụ thể | Người chơi |
| `answer` | GM trả kết quả kín | GM |

Ô `answer` lưu riêng ở `answers[id]`, do GM ghi. Mỗi nhân vật chỉ có một bản ghi PNL. App không lưu riêng từng vòng: phiếu bị ghi đè mỗi lần lưu.

## 7. Mã phòng

- Mặc định `TRO-130409`. Người dùng nhập tự do; app chuyển sang chữ hoa và cắt khoảng trắng hai đầu.
- Những thiết bị nhập cùng một mã phòng sẽ dùng chung một bản ghi trạng thái trên Supabase.
