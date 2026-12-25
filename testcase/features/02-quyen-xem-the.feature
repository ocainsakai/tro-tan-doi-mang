# Spec: 03 — CARD-02, ROOM-03, PLAYER-02 · 07 — Ma trận quyền
Feature: Ai được thấy thẻ nào
  GM thấy mọi thẻ. Người chơi không thấy thẻ GM giữ, không thấy thẻ kín của người khác,
  và không tự nâng quyền lên GM được.

  Background:
    Given trình duyệt mới

  @smoke @FR-CARD-02 @FR-CARD-05
  Scenario: GM thấy đủ 40 thẻ và đọc được cả thẻ chưa mở
    Given tôi đã đăng nhập là "gm"
    Then lưới thẻ có đúng 40 thẻ
    And thẻ "V5-01" hiện nội dung
    And thẻ "KÍN-NA" hiện nội dung

  @smoke @FR-CARD-02
  Scenario Outline: Số thẻ người chơi thấy theo từng vòng
    Given tôi đã đăng nhập là "<id>"
    When tôi bấm vòng <vong>
    Then lưới thẻ có đúng <so> thẻ

    Examples:
      | id        | vong | so |
      | havu      | 0    | 35 |
      | havu      | 3    | 7  |
      | havu      | 4    | 11 |
      | bachsa    | 0    | 36 |
      | bachsa    | 4    | 12 |
      | ninan     | 4    | 12 |

  @FR-CARD-02
  Scenario: Vòng 5 của người chơi trống vì chỉ có thẻ GM giữ
    Given tôi đã đăng nhập là "kieunhien"
    When tôi bấm vòng 5
    Then lưới thẻ trống với thông báo "Không có thẻ nào khớp bộ lọc hiện tại."

  @FR-CARD-02
  Scenario: Người chơi không thấy thẻ GM giữ
    Given tôi đã đăng nhập là "thamdo"
    Then lưới thẻ không có thẻ "V3-02, ĐÈN-01, V5-01"

  @FR-CARD-02
  Scenario: Người chơi chỉ thấy thẻ kín của chính mình
    Given tôi đã đăng nhập là "bachsa"
    Then lưới thẻ có các thẻ "KÍN-BS"
    And lưới thẻ không có thẻ "KÍN-NA"

  @FR-CARD-02
  Scenario: Người chơi không được trao thẻ kín nào thì không thấy thẻ kín
    Given tôi đã đăng nhập là "havu"
    When tôi bấm tab lọc "Trao kín"
    Then lưới thẻ trống với thông báo "Không có thẻ nào khớp bộ lọc hiện tại."

  @FR-CARD-02
  Scenario: Chưa đăng nhập thì mọi thẻ sau lớp đăng nhập đều khoá
    Given tôi đang mở trang
    Then lưới thẻ có đúng 35 thẻ
    And thẻ "V1-01" đang khóa
    And lưới thẻ không có thẻ "V5-01"

  @p0 @KI-02 @FR-ROOM-03
  Scenario: Người chơi không thấy công tắc Chế độ GM
    Given tôi đã đăng nhập là "havu"
    Then công tắc Chế độ GM bị ẩn

  @p0 @KI-02 @FR-ROOM-03
  Scenario: Người chơi cố bật Chế độ GM bằng cách sửa DOM thì không có tác dụng
    Given tôi đã đăng nhập là "havu"
    When tôi bật công tắc Chế độ GM
    Then lưới thẻ có đúng 35 thẻ
    And lưới thẻ không có thẻ "V5-01"
    And thẻ "V1-01" đang khóa

  @p0 @KI-02
  Scenario: Người chơi cố bật Chế độ GM rồi bấm thẻ thì thẻ vẫn chưa mở
    Given tôi đã đăng nhập là "havu"
    When tôi bật công tắc Chế độ GM
    And tôi bấm nút trên thẻ "V1-01"
    Then thẻ "V1-01" chưa mở

  @p0 @KI-03 @FR-PLAYER-02
  Scenario: Người chơi bấm tên người khác không đọc được thẻ kín của họ
    Given tôi đã đăng nhập là "ninan"
    When tôi bấm tên người chơi "bachsa" ở thanh bên
    Then lưới thẻ không có thẻ "KÍN-BS"
    And lưới thẻ có các thẻ "KÍN-NA"

  @p0 @KI-03 @KI-04
  Scenario: Người chơi bấm tên người khác sau khi thẻ kín đã trao vẫn không đọc được
    Given GM đã mở các thẻ "KÍN-BS"
    And tôi đã đăng nhập là "havu"
    When tôi bấm tên người chơi "bachsa" ở thanh bên
    Then lưới thẻ không có thẻ "KÍN-BS"

  @FR-PLAYER-02
  Scenario: GM xem thử góc nhìn của một người chơi
    Given tôi đã đăng nhập là "gm"
    When tôi bấm tên người chơi "bachsa" ở thanh bên
    And tôi tắt công tắc Chế độ GM
    Then lưới thẻ có đúng 36 thẻ
    And lưới thẻ có các thẻ "KÍN-BS"
    And lưới thẻ không có thẻ "KÍN-NA, V5-01"

  @FR-PLAYER-02
  Scenario: GM bật lại Chế độ GM thì thấy lại đủ thẻ
    Given tôi đã đăng nhập là "gm"
    When tôi tắt công tắc Chế độ GM
    And tôi bật công tắc Chế độ GM
    Then lưới thẻ có đúng 40 thẻ

  # ---------- Thẻ chưa mở không lộ tiêu đề ----------

  @smoke @p0 @FR-CARD-14
  Scenario: Người chơi không thấy tiêu đề của thẻ chưa mở
    Given tôi đã đăng nhập là "havu"
    Then thẻ "V1-01" không lộ tiêu đề
    And thẻ "V4-04" không lộ tiêu đề
    When tôi bấm nút trên thẻ "V1-01"
    Then cửa sổ chi tiết không lộ tiêu đề của thẻ "V1-01"

  @p0 @FR-CARD-14
  Scenario: GM mở thẻ thì người chơi thấy tiêu đề
    Given GM đã mở các thẻ "V1-01"
    And tôi đã đăng nhập là "havu"
    Then thẻ "V1-01" hiện đúng tiêu đề
    And thẻ "V1-02" không lộ tiêu đề

  @FR-CARD-14
  Scenario: GM luôn thấy tiêu đề, kể cả thẻ chưa mở
    Given tôi đã đăng nhập là "gm"
    Then thẻ "V4-04" hiện đúng tiêu đề

  @FR-CARD-14
  Scenario: GM xem thử góc nhìn người chơi cũng không thấy tiêu đề thẻ chưa mở
    Given tôi đã đăng nhập là "gm"
    When tôi tắt công tắc Chế độ GM
    Then thẻ "V1-01" không lộ tiêu đề

  @p0 @FR-CARD-14 @FR-FILTER-03
  Scenario: Tìm theo tiêu đề không làm lộ thẻ chưa mở
    Given tôi đã đăng nhập là "havu"
    When tôi gõ "Biên bản khám nông" vào ô tìm kiếm
    Then lưới thẻ trống với thông báo "Không có thẻ nào khớp bộ lọc hiện tại."
    When tôi gõ "V1-01" vào ô tìm kiếm
    Then lưới thẻ chỉ gồm các thẻ "V1-01"

