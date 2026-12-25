# Spec: 02 §6 · 03 — FORM · 07 — Phân quyền
Feature: Phiếu A, Phiếu B và Phiếu năng lực — phiếu kín của từng người chơi
  Mỗi người chơi có Phiếu A, Phiếu B và PNL riêng; chỉ chính người đó và GM xem được.
  Phiếu A và B chỉ hiện với người chơi sau khi GM phát (nội dung hai phiếu làm lộ đáp án).
  GM xem phiếu của từng người (chỉ đọc) và trả kết quả kín cho PNL.
  Các kịch bản đồng bộ nhiều máy của phiếu nằm ở 07-dong-bo.feature.

  Background:
    Given trình duyệt mới
    And GM đã phát Phiếu A và Phiếu B

  # ---------- Người chơi điền phiếu của mình ----------

  @FR-FORM-01
  Scenario: Mặc định mở Phiếu A của chính mình
    Given tôi đã đăng nhập là "havu"
    Then nút "Lưu Phiếu A" đang hiển thị
    And khu phiếu đang hiện phiếu của "havu"
    And khu phiếu không có nút chọn người chơi

  @smoke @FR-FORM-02 @FR-FORM-06
  Scenario: Người chơi lưu Phiếu A của mình
    Given tôi đã đăng nhập là "havu"
    When tôi mở tab phiếu "A"
    And tôi điền Phiếu A câu 1 là "Hạc Văn Thanh, bị đổ xút"
    And tôi điền Phiếu A câu 5 là "Hạ Miên"
    And tôi bấm nút lưu phiếu
    Then thông báo nhanh "Đã lưu Phiếu A" hiện ra
    And máy này lưu trường "forms.havu.a" bằng:
      """
      {"0":"Hạc Văn Thanh, bị đổ xút","1":"","2":"","3":"","4":"Hạ Miên"}
      """

  @FR-FORM-02
  Scenario: Phiếu A giữ nội dung sau khi tải lại trang
    Given tôi đã đăng nhập là "lamtich"
    When tôi điền Phiếu A câu 2 là "Đường tro, ngộ độc CO"
    And tôi bấm nút lưu phiếu
    And tôi tải lại trang
    Then Phiếu A câu 2 đang có chữ "Đường tro, ngộ độc CO"

  @FR-FORM-02
  Scenario: Chưa bấm lưu thì nội dung Phiếu A không được lưu
    Given tôi đã đăng nhập là "lamtich"
    When tôi điền Phiếu A câu 3 là "Nháp"
    And tôi tải lại trang
    Then Phiếu A câu 3 đang có chữ ""

  @smoke @FR-FORM-03
  Scenario Outline: Người chơi lưu Phiếu B của mình
    Given tôi đã đăng nhập là "bachsa"
    When tôi mở tab phiếu "B"
    And tôi chọn hướng <huong> ở Phiếu B
    And tôi bấm nút lưu phiếu
    Then thông báo nhanh "Đã lưu Phiếu B" hiện ra
    And máy này lưu trường "forms.bachsa.b" bằng:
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
    Given tôi đã đăng nhập là "bachsa"
    When tôi mở tab phiếu "B"
    And tôi bấm nút lưu phiếu
    Then máy này lưu trường "forms.bachsa.b" bằng:
      """
      ""
      """

  @smoke @FR-FORM-04
  Scenario: Người chơi lưu Phiếu năng lực của mình
    Given tôi đã đăng nhập là "ninan"
    When tôi mở tab phiếu "PNL"
    And tôi điền PNL ô "round" là "Vòng 4"
    And tôi điền PNL ô "goal" là "Mẫu B"
    And tôi điền PNL ô "question" là "Sổ cháy dở ghi hoá chất gì?"
    And tôi bấm nút lưu phiếu
    Then thông báo nhanh "Đã lưu PNL" hiện ra
    And máy này lưu trường "forms.ninan.pnl" bằng:
      """
      {"round":"Vòng 4","goal":"Mẫu B","question":"Sổ cháy dở ghi hoá chất gì?"}
      """

  @FR-FORM-04
  Scenario: Lưu PNL lần sau ghi đè lần trước
    Given tôi đã đăng nhập là "havu"
    When tôi mở tab phiếu "PNL"
    And tôi điền PNL ô "goal" là "Lần 1"
    And tôi bấm nút lưu phiếu
    And tôi điền PNL ô "goal" là "Lần 2"
    And tôi bấm nút lưu phiếu
    Then máy này lưu trường "forms.havu.pnl.goal" bằng:
      """
      "Lần 2"
      """

  @p0 @KI-13 @FR-FORM-05
  Scenario: Người chơi không tự điền được ô kết quả của GM
    Given tôi đã đăng nhập là "havu"
    When tôi mở tab phiếu "PNL"
    Then ô PNL "answer" không sửa được

  # ---------- GM giữ phiếu tới Vòng 5 ----------

  @smoke @p0 @FR-FORM-09
  Scenario Outline: GM thu lại phiếu thì người chơi không đọc được nội dung
    Given tôi đã đăng nhập là "gm"
    When tôi mở tab phiếu "<phieu>"
    And tôi bấm nút phát hoặc thu Phiếu "<phieu>"
    Then thông báo nhanh "Đã thu lại Phiếu <phieu>" hiện ra
    When tôi bấm Đăng xuất
    And tôi đăng nhập là "bachsa"
    And tôi mở tab phiếu "<phieu>"
    Then khu phiếu báo Phiếu "<phieu>" chưa được phát

    Examples:
      | phieu |
      | A     |
      | B     |

  @FR-FORM-10
  Scenario: Hạ Vũ không bỏ Phiếu B
    Given tôi đã đăng nhập là "havu"
    When tôi mở tab phiếu "B"
    Then khu phiếu báo Hạ Vũ không bỏ phiếu

  # ---------- Kín giữa các người chơi ----------

  @smoke @p0 @KI-13 @FR-FORM-05
  Scenario: Người chơi khác đăng nhập cùng máy không thấy phiếu của người trước
    Given tôi đã đăng nhập là "havu"
    When tôi điền Phiếu A câu 1 là "Bí mật của Hạ Vũ"
    And tôi bấm nút lưu phiếu
    And tôi bấm Đăng xuất
    And tôi đăng nhập là "bachsa"
    Then khu phiếu đang hiện phiếu của "bachsa"
    And Phiếu A câu 1 đang có chữ ""
    And máy này không lưu phiếu của "havu"

  @p0 @KI-13 @FR-FORM-05
  Scenario: Phiếu B và PNL của người trước cũng không lộ
    Given tôi đã đăng nhập là "ninan"
    When tôi mở tab phiếu "B"
    And tôi chọn hướng 2 ở Phiếu B
    And tôi bấm nút lưu phiếu
    And tôi mở tab phiếu "PNL"
    And tôi điền PNL ô "question" là "Câu hỏi kín"
    And tôi bấm nút lưu phiếu
    And tôi bấm Đăng xuất
    And tôi đăng nhập là "thamdo"
    And tôi mở tab phiếu "PNL"
    Then ô PNL "question" có chữ ""
    And máy này không lưu phiếu của "ninan"

  # ---------- GM xem phiếu và trả kết quả ----------

  @smoke @FR-FORM-08
  Scenario: GM xem Phiếu A của một người chơi, chỉ đọc
    Given tôi đã đăng nhập là "havu"
    And tôi điền Phiếu A câu 1 là "Hạc Văn Thanh"
    And tôi bấm nút lưu phiếu
    When tôi bấm Đăng xuất
    And tôi đăng nhập là "gm"
    And tôi mở tab phiếu "A"
    And tôi chọn xem phiếu của người chơi "havu"
    Then khu phiếu đang hiện phiếu của "havu"
    And Phiếu A câu 1 đang có chữ "Hạc Văn Thanh"
    And Phiếu A câu 1 không sửa được
    And không có nút lưu phiếu

  @FR-FORM-08
  Scenario: GM chuyển giữa phiếu của các người chơi
    Given tôi đã đăng nhập là "gm"
    When tôi mở tab phiếu "B"
    And tôi chọn xem phiếu của người chơi "lamtich"
    Then khu phiếu đang hiện phiếu của "lamtich"
    When tôi chọn xem phiếu của người chơi "thamdo"
    Then khu phiếu đang hiện phiếu của "thamdo"

  @smoke @FR-FORM-05 @FR-FORM-08
  Scenario: GM trả kết quả PNL và đúng người chơi đó đọc được
    Given tôi đã đăng nhập là "gm"
    When tôi mở tab phiếu "PNL"
    And tôi chọn xem phiếu của người chơi "ninan"
    And tôi điền PNL ô "answer" là "Xút công nghiệp, trùng Mẫu B"
    And tôi bấm nút lưu phiếu
    Then thông báo nhanh "Đã gửi kết quả cho Ninh An" hiện ra
    And máy này lưu trường "answers.ninan" bằng:
      """
      "Xút công nghiệp, trùng Mẫu B"
      """
    When tôi bấm Đăng xuất
    And tôi đăng nhập là "ninan"
    And tôi mở tab phiếu "PNL"
    Then ô PNL "answer" có chữ "Xút công nghiệp, trùng Mẫu B"
    And ô PNL "answer" không sửa được

  @FR-FORM-08
  Scenario: GM không sửa được câu hỏi PNL của người chơi
    Given tôi đã đăng nhập là "gm"
    When tôi mở tab phiếu "PNL"
    And tôi chọn xem phiếu của người chơi "havu"
    Then ô PNL "question" không sửa được
    And ô PNL "answer" đang hiện

  @FR-FORM-01
  Scenario: Chưa đăng nhập thì khu phiếu không cho điền
    Given tôi đang mở trang
    Then không có nút lưu phiếu
