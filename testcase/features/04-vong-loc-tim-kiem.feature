# Spec: 03 — ROUND, FILTER, CARD-07
Feature: Chọn vòng, lọc theo loại thẻ và tìm kiếm

  Background:
    Given trình duyệt mới
    And tôi đã đăng nhập là "gm"

  @smoke @FR-ROUND-02
  Scenario Outline: Chọn vòng thì chỉ hiện thẻ của vòng đó
    When tôi bấm vòng <vong>
    Then lưới thẻ có đúng <so> thẻ
    And vòng <vong> đang được chọn
    And tiêu đề bảng là "<tieude>"

    Examples:
      | vong | so | tieude                          |
      | 0    | 40 | Tất cả manh mối                 |
      | 1    | 8  | Vòng 1 · Tro còn ấm             |
      | 2    | 9  | Vòng 2 · Chuông thiếu một tiếng |
      | 3    | 8  | Hòm phụ 3B & Vòng 3             |
      | 4    | 14 | Vòng 4 · Đường tro              |
      | 5    | 1  | Vòng 5 · Lời đáp cuối           |

  @FR-ROUND-02
  Scenario: Vòng 2 gồm đúng các thẻ V2 và bản đồ
    When tôi bấm vòng 2
    Then lưới thẻ chỉ gồm các thẻ "V2-01, V2-02, V2-03, V2-04, V2-05, V2-06, V2-07, V2-08, SĐ-2"

  @FR-ROUND-05
  Scenario: Phụ đề cho biết số thẻ của vòng
    When tôi bấm vòng 4
    Then phụ đề bảng là "Đang điều phối 14 thẻ của tiến trình này."
    And số liệu "Đang ở" là "Vòng 4 · Đường tro"

  @FR-ROUND-05
  Scenario: Phụ đề ở Tổng quan
    When tôi bấm vòng 0
    Then phụ đề bảng là "Mở thẻ công khai theo tiến trình; thẻ kín chỉ hiện khi GM trao."

  @FR-ROUND-04
  Scenario: Vòng đang chọn được lưu lại
    When tôi bấm vòng 3
    Then máy này lưu trường "round" bằng:
      """
      3
      """

  @smoke @FR-FILTER-01
  Scenario Outline: Lọc theo loại thẻ
    When tôi bấm tab lọc "<tab>"
    Then lưới thẻ có đúng <so> thẻ
    And tab lọc "<tab>" đang được chọn

    Examples:
      | tab       | so |
      | Tất cả    | 40 |
      | Công khai | 28 |
      | Trao kín  | 2  |
      | GM giữ    | 3  |
      | Đạo cụ    | 7  |

  @FR-FILTER-01
  Scenario: Lọc kết hợp vòng và loại
    When tôi bấm vòng 1
    And tôi bấm tab lọc "Đạo cụ"
    Then lưới thẻ chỉ gồm các thẻ "V1-07, V1-08"

  @FR-FILTER-01 @FR-CARD-07
  Scenario: Kết hợp không có thẻ nào thì báo trống
    When tôi bấm vòng 2
    And tôi bấm tab lọc "GM giữ"
    Then lưới thẻ trống với thông báo "Không có thẻ nào khớp bộ lọc hiện tại."

  @smoke @FR-FILTER-03
  Scenario Outline: Tìm kiếm theo mã, tên, nội dung, mẫu, không phân biệt hoa thường
    When tôi gõ "<tu>" vào ô tìm kiếm
    Then lưới thẻ chỉ gồm các thẻ "<ket_qua>"

    Examples:
      | tu         | ket_qua                                    |
      | V2-0       | V2-01, V2-02, V2-03, V2-04, V2-05, V2-06, V2-07, V2-08   |
      | nhựa thông | V2-03                                      |
      | NHỰA THÔNG | V2-03                                      |
      | MẪU C      | V4-07                                      |

  @FR-FILTER-03 @FR-CARD-07
  Scenario: Tìm không thấy thì báo trống
    When tôi gõ "zzzz" vào ô tìm kiếm
    Then lưới thẻ trống với thông báo "Không có thẻ nào khớp bộ lọc hiện tại."

  @FR-FILTER-03
  Scenario: Người chơi tìm kiếm không lộ thẻ GM giữ
    Given tôi đã đăng nhập là "havu"
    When tôi gõ "V5-01" vào ô tìm kiếm
    Then lưới thẻ trống với thông báo "Không có thẻ nào khớp bộ lọc hiện tại."

  @known-bug @KI-20 @FR-FILTER-02
  Scenario: Tab lọc đang chọn khớp lại sau khi tải trang
    When tôi bấm tab lọc "Đạo cụ"
    And tôi bấm vòng 1
    And tôi tải lại trang
    Then tab lọc "Đạo cụ" đang được chọn
    And lưới thẻ chỉ gồm các thẻ "V1-07, V1-08"

  @KI-15 @FR-ROUND-01
  Scenario: Số thẻ trên nút vòng khớp với dữ liệu
    Then nút vòng 0 ghi số "40"
    And nút vòng 3 ghi số "8"
    And nút vòng 4 ghi số "14"
    And nút vòng 2 ghi số "9"
