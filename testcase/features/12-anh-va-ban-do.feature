# Spec: 03 — IMG · 04 §2.7 — Ảnh thẻ và khung xem phóng to
Feature: Ảnh minh hoạ, bản đồ và khung xem phóng to
  Mỗi thẻ có ảnh minh hoạ; Vòng 2 có Bản đồ Miếu Tro (SĐ-2), Vòng 4 có giấy can Lớp ngầm (SĐ-4).
  Ảnh chỉ hiện khi người xem được đọc nội dung thẻ. Bản đồ dạng vector, phóng to vẫn nét.

  Background:
    Given trình duyệt mới

  @smoke @FR-IMG-01
  Scenario: GM thấy ảnh minh hoạ trên thẻ
    Given tôi đã đăng nhập là "gm"
    Then thẻ "V1-07" có ảnh
    And thẻ "KÍN-BS" có ảnh

  @FR-IMG-01
  Scenario: Mọi ảnh thẻ đều tải được
    Given tôi đã đăng nhập là "gm"
    Then mọi ảnh thẻ trên lưới đều tải được

  @p0 @FR-IMG-02
  Scenario: Thẻ còn khoá thì người chơi không thấy ảnh
    Given tôi đã đăng nhập là "havu"
    Then thẻ "V1-07" không có ảnh
    When tôi bấm nút trên thẻ "V1-07"
    Then cửa sổ chi tiết không có ảnh

  @FR-IMG-02
  Scenario: GM mở thẻ thì người chơi thấy ảnh
    Given GM đã mở các thẻ "V1-07"
    And tôi đã đăng nhập là "havu"
    Then thẻ "V1-07" có ảnh

  @smoke @FR-IMG-03
  Scenario Outline: Bản đồ nằm đúng vòng theo file Manh mối
    Given tôi đã đăng nhập là "gm"
    When tôi bấm vòng <vong>
    And tôi bấm nút trên thẻ "<the>"
    Then cửa sổ chi tiết có ảnh "<file>"
    And cửa sổ chi tiết có nhãn "<ten_vong>"

    Examples:
      | vong | the  | file                           | ten_vong                        |
      | 2    | SĐ-2 | assets/maps/so-do-vong-2.svg   | Vòng 2 · Chuông thiếu một tiếng |
      | 4    | SĐ-4 | assets/maps/so-do-vong-4.svg   | Vòng 4 · Đường tro              |

  @FR-IMG-03
  Scenario: Người chơi xem được bản đồ sau khi GM mở
    Given GM đã mở các thẻ "SĐ-2"
    And tôi đã đăng nhập là "lamtich"
    When tôi bấm nút trên thẻ "SĐ-2"
    Then cửa sổ chi tiết có ảnh "assets/maps/so-do-vong-2.svg"

  @smoke @FR-IMG-04
  Scenario: Phóng to bản đồ trong khung xem ảnh
    Given tôi đã đăng nhập là "gm"
    When tôi bấm nút trên thẻ "SĐ-4"
    And tôi bấm phóng to ảnh trong cửa sổ chi tiết
    Then khung xem ảnh đang mở
    And mức phóng là "100%"
    When tôi bấm nút phóng to 2 lần
    Then mức phóng là "256%"
    And ảnh trong khung xem rộng gấp ít nhất 2 lần khung
    When tôi bấm vừa khung
    Then mức phóng là "100%"
    When tôi đóng khung xem ảnh
    Then khung xem ảnh đang đóng

  @FR-IMG-04
  Scenario: Phóng tối đa 800%
    Given tôi đã đăng nhập là "gm"
    When tôi bấm nút trên thẻ "SĐ-2"
    And tôi bấm phóng to ảnh trong cửa sổ chi tiết
    And tôi bấm nút phóng to 8 lần
    Then mức phóng là "800%"
