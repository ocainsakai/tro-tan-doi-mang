# Spec: 03 — CARD-03…CARD-23, STAT-01
Feature: Mở thẻ, trao thẻ kín và cửa sổ chi tiết

  Background:
    Given trình duyệt mới

  @smoke @FR-CARD-10
  Scenario: GM bấm thẻ chưa mở thì thẻ được mở ngay và hiện chi tiết
    Given tôi đã đăng nhập là "gm"
    When tôi bấm nút trên thẻ "V1-01"
    Then thẻ "V1-01" đã mở
    And cửa sổ chi tiết đang mở
    And cửa sổ chi tiết hiện nội dung thẻ "V1-01"

  @FR-CARD-08
  Scenario: Nút trên thẻ đổi từ "Mở thẻ" sang "Xem thẻ"
    Given tôi đã đăng nhập là "gm"
    Then nút trên thẻ "V1-02" ghi "Mở thẻ"
    When tôi bấm nút trên thẻ "V1-02"
    And tôi đóng cửa sổ chi tiết
    Then nút trên thẻ "V1-02" ghi "Xem thẻ"

  @FR-CARD-10
  Scenario: Xem lại thẻ đã mở không làm thay đổi trạng thái
    Given tôi đã đăng nhập là "gm"
    And GM đã mở các thẻ "V1-03"
    When tôi bấm nút trên thẻ "V1-03"
    Then các thẻ đã mở là "V1-03"

  @smoke @FR-CARD-04
  Scenario: Người chơi thấy thẻ chưa mở ở dạng khoá
    Given tôi đã đăng nhập là "lamtich"
    Then thẻ "V1-01" đang khóa

  @smoke @FR-CARD-04
  Scenario: Người chơi đọc được thẻ công khai sau khi GM mở
    Given GM đã mở các thẻ "V1-01"
    And tôi đã đăng nhập là "lamtich"
    Then thẻ "V1-01" hiện nội dung
    And thẻ "V1-02" đang khóa

  @p0 @KI-04 @FR-CARD-12
  Scenario: Người chơi mở cửa sổ chi tiết của thẻ chưa mở thì vẫn thấy "đang đóng"
    Given tôi đã đăng nhập là "lamtich"
    When tôi bấm nút trên thẻ "V1-02"
    Then cửa sổ chi tiết báo thẻ đang đóng
    And thẻ "V1-02" chưa mở

  @p0 @KI-04 @FR-CARD-11
  Scenario: Thẻ kín chưa trao thì chính người nhận cũng chưa đọc được
    Given tôi đã đăng nhập là "ninan"
    When tôi bấm nút trên thẻ "KÍN-NA"
    Then cửa sổ chi tiết báo thẻ đang đóng

  @smoke @FR-CARD-11
  Scenario: GM trao thẻ kín thì người nhận đọc được
    Given GM đã mở các thẻ "KÍN-NA"
    And tôi đã đăng nhập là "ninan"
    When tôi bấm nút trên thẻ "KÍN-NA"
    Then cửa sổ chi tiết hiện nội dung thẻ "KÍN-NA"

  @p0 @KI-04 @FR-CARD-22
  Scenario: Người chơi không thấy điều kiện phát thẻ
    Given GM đã mở các thẻ "V3-01"
    And tôi đã đăng nhập là "havu"
    When tôi bấm nút trên thẻ "V3-01"
    Then cửa sổ chi tiết hiện nội dung thẻ "V3-01"
    And cửa sổ chi tiết không có ghi chú điều kiện phát

  @FR-CARD-20
  Scenario: GM thấy điều kiện phát thẻ và các nhãn
    Given tôi đã đăng nhập là "gm"
    When tôi bấm nút trên thẻ "KÍN-BS"
    Then cửa sổ chi tiết có ghi chú điều kiện phát
    And cửa sổ chi tiết có nhãn "Vòng 4 · Đường tro"
    And cửa sổ chi tiết có nhãn "Trao cho Bạch Sa"

  @FR-CARD-20
  Scenario: Thẻ đạo cụ có nhãn mẫu tro
    Given tôi đã đăng nhập là "gm"
    When tôi bấm nút trên thẻ "V1-07"
    Then cửa sổ chi tiết có nhãn "MẪU A"

  @FR-CARD-03
  Scenario Outline: Chân thẻ ưu tiên người được trao, rồi mẫu, rồi điều kiện, rồi tên vòng
    Given tôi đã đăng nhập là "gm"
    Then chân thẻ "<the>" ghi "<chan>"

    Examples:
      | the    | chan                                           |
      | KÍN-BS | Trao: Bạch Sa                                  |
      | V1-07  | MẪU A                                          |
      | V3-01  | Chỉ phát khi nhóm đọc xong 3B và đòi khám lại xác. Quá 3 phút chưa ai đòi: dùng dự phòng trong bản GM. |
      | V1-01  | Vòng 1 · Tro còn ấm                            |

  @FR-CARD-21
  Scenario: Đóng cửa sổ chi tiết
    Given tôi đã đăng nhập là "gm"
    When tôi bấm nút trên thẻ "V1-01"
    And tôi đóng cửa sổ chi tiết
    Then cửa sổ chi tiết không mở

  @FR-STAT-01
  Scenario: Thanh số liệu đếm thẻ đã mở theo loại
    Given tôi đã đăng nhập là "gm"
    When tôi bấm nút trên thẻ "V1-01"
    And tôi đóng cửa sổ chi tiết
    And tôi bấm nút trên thẻ "KÍN-BS"
    And tôi đóng cửa sổ chi tiết
    And tôi bấm nút trên thẻ "V5-01"
    And tôi đóng cửa sổ chi tiết
    Then số liệu "Đã mở" là "3"
    And số liệu "Công khai" là "1"
    And số liệu "Thẻ kín" là "1"

  @known-bug @KI-16 @FR-STAT-01
  Scenario: Người chơi không biết số thẻ kín đã trao cho người khác
    Given GM đã mở các thẻ "KÍN-BS"
    And tôi đã đăng nhập là "havu"
    Then số liệu "Thẻ kín" là "0"

  @KI-09 @FR-CARD-13
  Scenario: GM úp lại được thẻ mở nhầm
    Given tôi đã đăng nhập là "gm"
    And GM đã mở các thẻ "V4-01"
    When tôi bấm nút trên thẻ "V4-01"
    And tôi bấm nút "Úp thẻ lại" trong cửa sổ chi tiết
    Then thẻ "V4-01" chưa mở
    And thông báo nhanh "Đã úp lại thẻ V4-01" hiện ra
    And nút trên thẻ "V4-01" ghi "Mở thẻ"

  @KI-09 @FR-CARD-13
  Scenario: Thẻ đã úp lại thì người chơi không đọc được nữa
    Given GM đã mở các thẻ "V2-04"
    And tôi đã đăng nhập là "gm"
    And tôi bấm nút trên thẻ "V2-04"
    And tôi bấm nút "Úp thẻ lại" trong cửa sổ chi tiết
    When tôi bấm Đăng xuất
    And tôi đăng nhập là "havu"
    Then thẻ "V2-04" đang khóa

  @FR-CARD-13
  Scenario: Người chơi không có nút úp thẻ
    Given GM đã mở các thẻ "V1-01"
    And tôi đã đăng nhập là "havu"
    When tôi bấm nút trên thẻ "V1-01"
    Then nút "Úp thẻ lại" không hiển thị

  @known-bug @KI-08 @FR-CARD-23
  Scenario: GM thấy mặt sau của thẻ GM giữ
    Given tôi đã đăng nhập là "gm"
    When tôi bấm nút trên thẻ "V5-01"
    Then cửa sổ chi tiết có nhãn "VÒNG 5 • BÌNH MINH"
