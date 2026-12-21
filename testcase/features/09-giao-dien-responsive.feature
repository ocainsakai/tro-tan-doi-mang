# Spec: 04 — Giao diện · NFR-03, NFR-06
Feature: Giao diện trên các kích thước màn hình

  Background:
    Given trình duyệt mới

  @smoke @NFR-06
  Scenario: Trang tải không lỗi và dùng tiếng Việt
    Given tôi đang mở trang
    Then trang có thuộc tính ngôn ngữ "vi"
    And tiêu đề tab là "Tro tàn trả mạng — Bàn thẻ manh mối"
    And không có lỗi trong console

  @NFR-03
  Scenario Outline: Không bị tràn ngang ở các kích thước phổ biến
    Given kích thước màn hình là <rong>x<cao>
    And tôi đã đăng nhập là "gm"
    Then trang không bị tràn ngang

    Examples:
      | rong | cao  |
      | 1440 | 900  |
      | 1024 | 768  |
      | 768  | 1024 |

  @p0 @mobile @KI-22 @NFR-03
  Scenario Outline: Điện thoại không bị tràn ngang
    Given kích thước màn hình là <rong>x<cao>
    And tôi đã đăng nhập là "gm"
    Then trang không bị tràn ngang

    Examples:
      | rong | cao |
      | 390  | 844 |
      | 360  | 740 |

  @mobile @NFR-03
  Scenario: Trên điện thoại lưới thẻ còn 1 cột
    Given kích thước màn hình là 390x844
    And tôi đã đăng nhập là "havu"
    Then lưới thẻ hiển thị 1 cột

  @NFR-03
  Scenario: Trên máy tính có đủ các nút ở thanh trên
    Given kích thước màn hình là 1440x900
    And tôi đã đăng nhập là "gm"
    Then nút "Đăng xuất" trên thanh trên đang hiện
    And nút "Xuất trạng thái" trên thanh trên đang hiện
    And nút "In thẻ" trên thanh trên đang hiện

  @mobile @KI-12 @NFR-03
  Scenario: Trên điện thoại vẫn đăng xuất, xuất, in được qua ngăn Thêm
    Given kích thước màn hình là 390x844
    And tôi đã đăng nhập là "havu"
    When tôi mở mục "Thêm" ở thanh dưới
    Then nút "Đăng xuất" đang hiển thị
    And nút "Xuất trạng thái" đang hiển thị
    And nút "In thẻ" đang hiển thị

  @p0 @mobile @KI-23 @NFR-08
  Scenario Outline: Điện thoại dọc thấy thẻ ngay trong màn hình đầu
    Given kích thước màn hình là 390x844
    And tôi đã đăng nhập là "<id>"
    Then thẻ đầu tiên nằm trong màn hình đầu

    Examples:
      | id   |
      | havu |
      | gm   |

  @p0 @mobile @KI-24 @NFR-08
  Scenario: Điện thoại dọc có vùng bấm đủ lớn
    Given kích thước màn hình là 390x844
    And tôi đã đăng nhập là "havu"
    Then mọi nút đang hiển thị có vùng bấm ít nhất 44x44

  @FR-CARD-06
  Scenario Outline: Màu viền thẻ theo loại
    Given tôi đã đăng nhập là "gm"
    Then thẻ "<the>" có màu loại "<bien>"

    Examples:
      | the    | bien       |
      | V1-01  | --public   |
      | KÍN-BS | --secret   |
      | V5-01  | --gm       |
      | V1-07  | --prop     |

  @manual
  Scenario: Kiểm tra cảm quan trước buổi chơi
    Given tôi đã đăng nhập là "gm" trên laptop và "havu" trên điện thoại
    Then chữ dễ đọc, thẻ khoá trông mờ rõ ràng, màu bốn loại thẻ phân biệt được
    And cửa sổ chi tiết cuộn được khi nội dung dài (ví dụ thẻ SỚ-3B)
