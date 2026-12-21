# Spec: 03 — PLAYER, NOTE
Feature: Danh sách người chơi, đổi tên và ghi chú bàn chơi

  Background:
    Given trình duyệt mới

  @FR-PLAYER-01
  Scenario: Thanh bên liệt kê 6 người chơi với tên mặc định
    Given tôi đã đăng nhập là "gm"
    Then thanh bên hiện tên người chơi "kieunhien" là "Kiều Nhiên"
    And thanh bên hiện tên người chơi "thamdo" là "Thẩm Độ"

  @smoke @FR-PLAYER-03
  Scenario: GM đổi tên hiển thị của người chơi
    Given tôi đã đăng nhập là "gm"
    When tôi đổi tên người chơi "havu" thành "Minh (Hạ Vũ)" và lưu
    Then thanh bên hiện tên người chơi "havu" là "Minh (Hạ Vũ)"
    And máy này lưu trường "playerNames.havu" bằng:
      """
      "Minh (Hạ Vũ)"
      """

  @FR-PLAYER-03
  Scenario: Tên mới được dùng ở chân thẻ kín
    Given tôi đã đăng nhập là "gm"
    When tôi đổi tên người chơi "bachsa" thành "Lan" và lưu
    Then chân thẻ "KÍN-BS" ghi "Trao: Lan"

  @FR-PLAYER-03
  Scenario: Để trống tên thì dùng lại tên mặc định
    Given tôi đã đăng nhập là "gm"
    When tôi đổi tên người chơi "ninan" thành "Hoa" và lưu
    And tôi đổi tên người chơi "ninan" thành "" và lưu
    Then thanh bên hiện tên người chơi "ninan" là "Ninh An"

  @FR-PLAYER-03
  Scenario: Người chơi đăng nhập thấy nhãn phiên theo tên mới
    Given tôi đã đăng nhập là "gm"
    When tôi đổi tên người chơi "lamtich" thành "Tuấn" và lưu
    And tôi bấm Đăng xuất
    And tôi đăng nhập là "lamtich"
    Then nhãn phiên là "Đang vào: Tuấn"

  @known-bug @KI-14 @FR-PLAYER-04
  Scenario: Người chơi không đổi được tên người khác
    Given tôi đã đăng nhập là "havu"
    Then nút "＋ Đổi tên người chơi" không hiển thị

  @smoke @FR-NOTE-02
  Scenario: Thêm ghi chú bàn chơi
    Given tôi đã đăng nhập là "gm"
    When tôi thêm ghi chú tiêu đề "Nghi Hạ Vũ" nội dung "Vết bùn ở gấu áo"
    Then thông báo nhanh "Đã lưu ghi chú" hiện ra
    And máy này lưu trường "notes.0.title" bằng:
      """
      "Nghi Hạ Vũ"
      """
    And máy này lưu trường "notes.0.body" bằng:
      """
      "Vết bùn ở gấu áo"
      """

  @FR-NOTE-02
  Scenario: Ghi chú trống thì không được lưu
    Given tôi đã đăng nhập là "gm"
    When tôi thêm ghi chú tiêu đề "" nội dung ""
    Then máy này lưu trường "notes" bằng:
      """
      []
      """

  @KI-07 @FR-NOTE-03
  Scenario: Ghi chú đã lưu được hiển thị trên trang
    Given tôi đã đăng nhập là "gm"
    When tôi thêm ghi chú tiêu đề "Mốc 21:48" nội dung "Thịnh tắt thở"
    Then danh sách ghi chú hiện ghi chú "Mốc 21:48"
