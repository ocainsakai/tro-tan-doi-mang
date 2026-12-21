# Spec: 02 §6 · 03 — FORM
Feature: Phiếu A, Phiếu B và Phiếu năng lực

  Background:
    Given trình duyệt mới
    And tôi đã đăng nhập là "gm"

  @FR-FORM-01
  Scenario: Mặc định mở Phiếu A
    Then nút "Lưu Phiếu A" đang hiển thị

  @smoke @FR-FORM-02 @FR-FORM-06
  Scenario: Lưu Phiếu A
    When tôi mở tab phiếu "A"
    And tôi điền Phiếu A câu 1 là "Hạc Văn Thanh, bị đổ xút"
    And tôi điền Phiếu A câu 5 là "Hạ Miên"
    And tôi đánh dấu gọi tên thật Hạ Miên
    And tôi bấm nút lưu phiếu
    Then thông báo nhanh "Đã lưu Phiếu A" hiện ra
    And máy này lưu trường "formA" bằng:
      """
      {"0":"Hạc Văn Thanh, bị đổ xút","1":"","2":"","3":"","4":"Hạ Miên","callHami":true}
      """

  @FR-FORM-02
  Scenario: Phiếu A giữ nội dung sau khi tải lại trang
    When tôi điền Phiếu A câu 2 là "Đường tro, ngộ độc CO"
    And tôi bấm nút lưu phiếu
    And tôi tải lại trang
    Then Phiếu A câu 2 đang có chữ "Đường tro, ngộ độc CO"

  @FR-FORM-02
  Scenario: Chưa bấm lưu thì nội dung Phiếu A không được lưu
    When tôi điền Phiếu A câu 3 là "Nháp"
    And tôi tải lại trang
    Then Phiếu A câu 3 đang có chữ ""

  @smoke @FR-FORM-03
  Scenario Outline: Lưu Phiếu B
    When tôi mở tab phiếu "B"
    And tôi chọn hướng <huong> ở Phiếu B
    And tôi bấm nút lưu phiếu
    Then thông báo nhanh "Đã lưu Phiếu B" hiện ra
    And máy này lưu trường "formB" bằng:
      """
      "<huong>"
      """

    Examples:
      | huong |
      | 1     |
      | 2     |
      | 3     |

  @FR-FORM-03
  Scenario: Lưu Phiếu B khi chưa chọn hướng nào
    When tôi mở tab phiếu "B"
    And tôi bấm nút lưu phiếu
    Then máy này lưu trường "formB" bằng:
      """
      ""
      """

  @smoke @FR-FORM-04
  Scenario: Lưu Phiếu năng lực của một nhân vật
    When tôi mở tab phiếu "PNL"
    And tôi chọn nhân vật PNL "ninan"
    And tôi điền PNL ô "round" là "Vòng 4"
    And tôi điền PNL ô "goal" là "Mẫu B"
    And tôi điền PNL ô "question" là "Sổ cháy dở ghi hoá chất gì?"
    And tôi điền PNL ô "answer" là "Xút công nghiệp"
    And tôi bấm nút lưu phiếu
    Then thông báo nhanh "Đã lưu PNL" hiện ra
    And máy này lưu trường "pnl.ninan" bằng:
      """
      {"round":"Vòng 4","goal":"Mẫu B","question":"Sổ cháy dở ghi hoá chất gì?","answer":"Xút công nghiệp"}
      """

  @FR-FORM-04
  Scenario: Lưu PNL lần sau ghi đè lần trước
    When tôi mở tab phiếu "PNL"
    And tôi chọn nhân vật PNL "havu"
    And tôi điền PNL ô "goal" là "Lần 1"
    And tôi bấm nút lưu phiếu
    And tôi điền PNL ô "goal" là "Lần 2"
    And tôi bấm nút lưu phiếu
    Then máy này lưu trường "pnl.havu.goal" bằng:
      """
      "Lần 2"
      """

  @known-bug @KI-13 @FR-FORM-05
  Scenario: Người chơi không thấy hay sửa ô kết quả của GM trên phiếu người khác
    Given tôi đã đăng nhập là "havu"
    When tôi mở tab phiếu "PNL"
    And tôi chọn nhân vật PNL "ninan"
    Then ô PNL "answer" bị ẩn

  @known-bug @KI-13 @FR-FORM-05
  Scenario: Người chơi không tự điền được kết quả GM trên phiếu của mình
    Given tôi đã đăng nhập là "havu"
    When tôi mở tab phiếu "PNL"
    And tôi chọn nhân vật PNL "havu"
    Then ô PNL "answer" không sửa được

  # Kịch bản "đang gõ dở không bị mất chữ" (KI-10) nằm ở 07-dong-bo.feature vì cần Supabase giả lập.
