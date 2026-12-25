# Spec: 03 — SYNC · 06 — Kiến trúc và đồng bộ
# Mọi kịch bản dùng Supabase giả lập (du-lieu-mau §4); không bao giờ gọi Supabase thật.
@sync
Feature: Đồng bộ trạng thái phòng giữa nhiều thiết bị

  Background:
    Given trình duyệt mới
    And Supabase giả lập đang bật

  # ---------- Kết nối & nhãn trạng thái ----------

  @smoke @FR-SYNC-01 @FR-SYNC-06
  Scenario: Kết nối thành công thì hiện "Đã nối mạng"
    Given tôi đã đăng nhập là "gm" vào phòng "PHONG-A"
    Then nhãn mạng là "Đã nối mạng"

  @p0 @KI-25 @FR-SYNC-06 @NFR-03
  Scenario: Nhãn "Đã nối mạng" không bị bóp và không làm trang tràn ngang
    Given tôi đã đăng nhập là "havu" vào phòng "PHONG-A"
    Then nhãn mạng là "Đã nối mạng"
    And trang không bị tràn ngang

  @FR-SYNC-07 @FR-SYNC-06
  Scenario: Không cấu hình Supabase thì app vẫn chạy cục bộ
    Given Supabase không được cấu hình
    And tôi đã đăng nhập là "gm"
    Then nhãn mạng là "Chưa nối mạng"
    And lưới thẻ có đúng 40 thẻ

  @FR-SYNC-06
  Scenario Outline: Nhãn lỗi khi kết nối gặp sự cố
    Given server giả lập báo lỗi khi "<loi>"
    And tôi đã đăng nhập là "havu" vào phòng "PHONG-LOI"
    Then nhãn mạng là "<nhan>"

    Examples:
      | loi     | nhan          |
      | đọc     | Lỗi cấu hình  |
      | mở kênh | Lỗi kênh mạng |

  @FR-SYNC-06
  Scenario: Nhãn lỗi khi ghi lên server thất bại
    Given server giả lập báo lỗi khi "ghi"
    And tôi đã đăng nhập là "gm" vào phòng "PHONG-LOI"
    When tôi bấm vòng 1
    Then nhãn mạng là "Lỗi đồng bộ"

  # ---------- Tạo phòng & vào phòng (KI-01) ----------

  @smoke @FR-SYNC-03
  Scenario: GM vào phòng chưa có thì tạo phòng trống trên server
    Given phòng "PHONG-MOI" chưa có trên server
    When tôi đang mở trang
    And tôi đăng nhập là "gm" vào phòng "PHONG-MOI"
    And tôi đợi đồng bộ xong
    Then server nhận 1 lần ghi cho phòng "PHONG-MOI"
    And trên server, phòng "PHONG-MOI" có các thẻ đã mở là ""

  @FR-SYNC-03
  Scenario: Người chơi vào phòng chưa có thì không tạo phòng
    Given phòng "PHONG-MOI" chưa có trên server
    And tôi đã đăng nhập là "havu" vào phòng "PHONG-MOI"
    And tôi đợi đồng bộ xong
    Then server không nhận lần ghi nào

  @smoke @p0 @KI-01 @FR-SYNC-02 @FR-AUTH-04
  Scenario: Người chơi đăng nhập không đè mất tiến trình của phòng
    Given phòng "PHONG-DANG-CHOI" trên server có trạng thái:
      """
      {"opened":{"V1-01":true,"V1-02":true,"V2-01":true},"round":2}
      """
    And máy này đang lưu phòng "TRO-130409" với các thẻ đã mở "V4-01, V5-01"
    And tôi đang mở trang
    When tôi đăng nhập là "havu" vào phòng "PHONG-DANG-CHOI"
    And tôi đợi đồng bộ xong
    Then server không nhận lần ghi nào
    And trên server, phòng "PHONG-DANG-CHOI" có các thẻ đã mở là "V1-01, V1-02, V2-01"
    And các thẻ đã mở là "V1-01, V1-02, V2-01"
    And vòng 2 đang được chọn

  @p0 @KI-01
  Scenario: GM đăng nhập lại vào phòng đang chơi cũng không đè tiến trình
    Given phòng "PHONG-DANG-CHOI" trên server có trạng thái:
      """
      {"opened":{"V1-01":true,"V2-01":true},"round":2}
      """
    And máy này đang lưu phòng "PHONG-KHAC" với các thẻ đã mở "V5-01"
    And tôi đang mở trang
    When tôi đăng nhập là "gm" vào phòng "PHONG-DANG-CHOI"
    And tôi đợi đồng bộ xong
    Then server không nhận lần ghi nào
    And các thẻ đã mở là "V1-01, V2-01"

  @p0 @KI-01
  Scenario: Vào phòng khác thì không mang thẻ đã mở của phòng cũ sang
    Given phòng "PHONG-MOI" chưa có trên server
    And máy này đang lưu phòng "PHONG-CU" với các thẻ đã mở "V1-01, V1-02"
    And tôi đang mở trang
    When tôi đăng nhập là "gm" vào phòng "PHONG-MOI"
    And tôi đợi đồng bộ xong
    Then các thẻ đã mở là ""
    And trên server, phòng "PHONG-MOI" có các thẻ đã mở là ""

  @p0 @KI-01
  Scenario: Vào lại đúng phòng cũ thì giữ dữ liệu trên máy cho tới khi nhận từ server
    Given Supabase không được cấu hình
    And máy này đang lưu phòng "PHONG-CU" với các thẻ đã mở "V1-01"
    And tôi đang mở trang
    When tôi đăng nhập là "gm" vào phòng "PHONG-CU"
    Then các thẻ đã mở là "V1-01"

  @FR-SYNC-05
  Scenario: Dữ liệu server không ghi đè phiên và góc nhìn của máy này
    Given phòng "PHONG-A" trên server có trạng thái:
      """
      {"opened":{"V1-01":true},"round":1}
      """
    And tôi đã đăng nhập là "bachsa" vào phòng "PHONG-A"
    And tôi đợi đồng bộ xong
    When server phát cập nhật cho phòng "PHONG-A":
      """
      {"session":{"id":"gm","role":"gm"},"gmMode":true,"viewer":"ninan","round":4}
      """
    Then nhãn phiên là "Đang vào: Bạch Sa"
    And công tắc Chế độ GM bị ẩn
    And lưới thẻ có đúng 12 thẻ
    And lưới thẻ không có thẻ "KÍN-NA"

  # ---------- Đẩy và nhận thay đổi ----------

  @smoke @FR-SYNC-04
  Scenario: GM mở thẻ thì server nhận trạng thái mới
    Given tôi đã đăng nhập là "gm" vào phòng "PHONG-A"
    When tôi bấm nút trên thẻ "V2-01"
    And tôi đợi đồng bộ xong
    Then trên server, phòng "PHONG-A" có các thẻ đã mở là "V2-01"
    And nhãn mạng là "Đã đồng bộ"

  @FR-SYNC-04
  Scenario: Phần riêng của máy không được đẩy lên server
    Given tôi đã đăng nhập là "gm" vào phòng "PHONG-A"
    When tôi bấm tab lọc "Đạo cụ"
    And tôi bấm vòng 1
    And tôi đợi đồng bộ xong
    Then trên server, phòng "PHONG-A" không chứa trường "session"
    And trên server, phòng "PHONG-A" không chứa trường "gmMode"
    And trên server, phòng "PHONG-A" không chứa trường "viewer"
    And trên server, phòng "PHONG-A" không chứa trường "filter"

  @FR-SYNC-05
  Scenario: Nhận cập nhật từ server thì vẽ lại lưới thẻ
    Given phòng "PHONG-A" trên server có trạng thái:
      """
      {"opened":{}}
      """
    And tôi đã đăng nhập là "lamtich" vào phòng "PHONG-A"
    And tôi đợi đồng bộ xong
    When server phát cập nhật cho phòng "PHONG-A":
      """
      {"opened":{"V1-05":true}}
      """
    Then thẻ "V1-05" hiện nội dung

  @p0 @KI-01
  Scenario: Bỏ qua cập nhật realtime của phòng khác
    Given tôi đã đăng nhập là "gm" vào phòng "PHONG-A"
    When server phát cập nhật cho phòng "PHONG-B":
      """
      {"opened":{"V5-01":true}}
      """
    Then thẻ "V5-01" chưa mở
    And mã phòng hiển thị là "PHONG-A"

  @smoke @multi @FR-SYNC-04 @FR-SYNC-05
  Scenario: GM mở thẻ thì máy người chơi thấy ngay
    Given thiết bị "GM" đã đăng nhập là "gm" vào phòng "PHONG-B"
    And thiết bị "Ninh An" đã đăng nhập là "ninan" vào phòng "PHONG-B"
    And thiết bị "Hạ Vũ" đã đăng nhập là "havu" vào phòng "PHONG-B"
    When trên thiết bị "GM", tôi bấm nút trên thẻ "V4-04"
    And trên thiết bị "GM", tôi bấm nút trên thẻ "KÍN-NA"
    And tôi đợi đồng bộ xong
    Then trên thiết bị "Ninh An", thẻ "V4-04" hiện nội dung
    And trên thiết bị "Ninh An", thẻ "KÍN-NA" hiện nội dung
    And trên thiết bị "Hạ Vũ", thẻ "V4-04" hiện nội dung
    And trên thiết bị "Hạ Vũ", lưới thẻ không có thẻ "KÍN-NA"

  # ---------- Phiếu kín (bản ghi riêng từng người chơi) ----------

  @smoke @p0 @KI-13 @FR-FORM-05 @FR-SYNC-08
  Scenario: Phiếu của người chơi lưu vào bản ghi riêng, không vào phần chung của phòng
    Given phòng "PHONG-P" trên server có trạng thái:
      """
      {"opened":{"PHIẾU-A":true,"PHIẾU-B":true}}
      """
    And tôi đã đăng nhập là "thamdo" vào phòng "PHONG-P"
    When tôi mở tab phiếu "B"
    And tôi chọn hướng 2 ở Phiếu B
    And tôi bấm nút lưu phiếu
    And tôi đợi đồng bộ xong
    Then trên server, phòng "PHONG-P:p:thamdo" có trường "b" bằng:
      """
      "2"
      """
    And trên server, phòng "PHONG-P" không chứa trường "forms"
    And trên server, phòng "PHONG-P" không chứa trường "formB"

  @smoke @p0 @multi @KI-13 @FR-FORM-05 @FR-SYNC-08
  Scenario: Phiếu đến máy GM nhưng không đến máy người chơi khác
    Given thiết bị "GM" đã đăng nhập là "gm" vào phòng "PHONG-Q"
    And thiết bị "Hạ Vũ" đã đăng nhập là "havu" vào phòng "PHONG-Q"
    And thiết bị "Bạch Sa" đã đăng nhập là "bachsa" vào phòng "PHONG-Q"
    And trên thiết bị "GM", GM đã phát Phiếu A và Phiếu B
    And tôi đợi đồng bộ xong
    When trên thiết bị "Hạ Vũ", tôi điền Phiếu A câu 1 là "Hạc Văn Thanh"
    And trên thiết bị "Hạ Vũ", tôi bấm nút lưu phiếu
    And tôi đợi đồng bộ xong
    Then trên thiết bị "GM", máy này lưu trường "forms.havu.a.0" bằng:
      """
      "Hạc Văn Thanh"
      """
    And trên thiết bị "Bạch Sa", máy này không lưu phiếu của "havu"

  @smoke @p0 @multi @FR-FORM-09 @FR-SYNC-08
  Scenario: Phiếu chỉ hiện trên máy người chơi sau khi GM phát
    Given thiết bị "GM" đã đăng nhập là "gm" vào phòng "PHONG-PH"
    And thiết bị "Bạch Sa" đã đăng nhập là "bachsa" vào phòng "PHONG-PH"
    When trên thiết bị "Bạch Sa", tôi mở tab phiếu "B"
    Then trên thiết bị "Bạch Sa", khu phiếu báo Phiếu "B" chưa được phát
    When trên thiết bị "GM", GM đã phát Phiếu A và Phiếu B
    And tôi đợi đồng bộ xong
    Then trên thiết bị "Bạch Sa", nút "Lưu quyết định" đang hiển thị

  @p0 @multi @KI-13 @FR-FORM-05 @FR-SYNC-08
  Scenario: Kết quả GM trả chỉ đến đúng người chơi đó
    Given thiết bị "GM" đã đăng nhập là "gm" vào phòng "PHONG-R"
    And thiết bị "Ninh An" đã đăng nhập là "ninan" vào phòng "PHONG-R"
    And thiết bị "Hạ Vũ" đã đăng nhập là "havu" vào phòng "PHONG-R"
    When trên thiết bị "GM", tôi mở tab phiếu "PNL"
    And trên thiết bị "GM", tôi chọn xem phiếu của người chơi "ninan"
    And trên thiết bị "GM", tôi điền PNL ô "answer" là "Xút công nghiệp"
    And trên thiết bị "GM", tôi bấm nút lưu phiếu
    And tôi đợi đồng bộ xong
    And trên thiết bị "Ninh An", tôi mở tab phiếu "PNL"
    Then trên thiết bị "Ninh An", ô PNL "answer" có chữ "Xút công nghiệp"
    And trên thiết bị "Hạ Vũ", máy này không lưu phiếu của "ninan"

  @FR-SYNC-08
  Scenario: Người chơi vào phòng thì nhận lại phiếu của mình từ server
    Given phòng "PHONG-S" trên server có trạng thái:
      """
      {"opened":{"PHIẾU-A":true,"PHIẾU-B":true}}
      """
    And trên server có bản ghi "PHONG-S:p:lamtich":
      """
      {"a":{"0":"Viết từ máy khác"}}
      """
    And trên server có bản ghi "PHONG-S:p:havu":
      """
      {"a":{"0":"Của Hạ Vũ"}}
      """
    And tôi đã đăng nhập là "lamtich" vào phòng "PHONG-S"
    Then Phiếu A câu 1 đang có chữ "Viết từ máy khác"
    And máy này không lưu phiếu của "havu"

  @FR-SYNC-08
  Scenario: GM vào phòng thì nhận phiếu của mọi người chơi
    Given trên server có bản ghi "PHONG-T:p:havu":
      """
      {"b":"3"}
      """
    And trên server có bản ghi "PHONG-T:p:thamdo":
      """
      {"b":"1"}
      """
    And tôi đã đăng nhập là "gm" vào phòng "PHONG-T"
    Then máy này lưu trường "forms.havu.b" bằng:
      """
      "3"
      """
    And máy này lưu trường "forms.thamdo.b" bằng:
      """
      "1"
      """

  @multi @FR-SYNC-05
  Scenario: Thiết bị mới vào giữa chừng nhận đúng tiến trình
    Given thiết bị "GM" đã đăng nhập là "gm" vào phòng "PHONG-D"
    When trên thiết bị "GM", tôi bấm vòng 3
    And trên thiết bị "GM", tôi bấm nút trên thẻ "3B-1"
    And tôi đợi đồng bộ xong
    And thiết bị "Thẩm Độ" đã đăng nhập là "thamdo" vào phòng "PHONG-D"
    Then trên thiết bị "Thẩm Độ", vòng 3 đang được chọn
    And trên thiết bị "Thẩm Độ", thẻ "3B-1" hiện nội dung

  # ---------- Lỗi đã biết ----------

  @known-bug @KI-14 @multi
  Scenario: Người chơi bấm vòng không làm đổi vòng của cả phòng
    Given thiết bị "GM" đã đăng nhập là "gm" vào phòng "PHONG-E"
    And thiết bị "Hạ Vũ" đã đăng nhập là "havu" vào phòng "PHONG-E"
    When trên thiết bị "GM", tôi bấm vòng 2
    And trên thiết bị "Hạ Vũ", tôi bấm vòng 5
    And tôi đợi đồng bộ xong
    Then trên thiết bị "GM", vòng 2 đang được chọn

  @known-bug @KI-11 @multi
  Scenario: Hai máy lưu gần như cùng lúc thì không mất thay đổi nào
    Given thiết bị "GM" đã đăng nhập là "gm" vào phòng "PHONG-F"
    And thiết bị "Bạch Sa" đã đăng nhập là "bachsa" vào phòng "PHONG-F"
    And server giả lập trì hoãn phát sự kiện 3000 ms
    When trên thiết bị "GM", tôi bấm nút trên thẻ "V1-01"
    And trên thiết bị "Bạch Sa", tôi thêm ghi chú tiêu đề "Nghi Hạ Vũ" nội dung "x"
    And tôi đợi đồng bộ xong
    Then trên server, phòng "PHONG-F" có các thẻ đã mở là "V1-01"
    And trên server, phòng "PHONG-F" có trường "notes.0.title" bằng:
      """
      "Nghi Hạ Vũ"
      """

  @p0 @KI-10 @FR-FORM-07
  Scenario: Đang gõ dở thì cập nhật từ máy khác không xoá chữ
    Given phòng "PHIEU-1" trên server có trạng thái:
      """
      {"opened":{"PHIẾU-A":true,"PHIẾU-B":true}}
      """
    And tôi đã đăng nhập là "havu" vào phòng "PHIEU-1"
    When tôi gõ "Đang viết dở" vào Phiếu A câu 4 nhưng chưa lưu
    And server phát cập nhật cho phòng "PHIEU-1":
      """
      {"round":2}
      """
    Then Phiếu A câu 4 đang có chữ "Đang viết dở"

  @known-bug @KI-19
  Scenario: Đăng xuất thì ngừng nhận cập nhật của phòng
    Given tôi đã đăng nhập là "gm" vào phòng "PHONG-G"
    When tôi bấm Đăng xuất
    And server phát cập nhật cho phòng "PHONG-G":
      """
      {"opened":{"V1-01":true}}
      """
    Then thẻ "V1-01" chưa mở

  @known-bug @KI-18
  Scenario: Ghi lỗi thì tự thử lại
    Given server giả lập báo lỗi khi "ghi"
    And tôi đã đăng nhập là "gm" vào phòng "PHONG-H"
    When tôi bấm nút trên thẻ "V1-01"
    And server giả lập hết lỗi
    And tôi đợi đồng bộ xong
    Then trên server, phòng "PHONG-H" có các thẻ đã mở là "V1-01"
