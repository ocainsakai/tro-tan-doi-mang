# Spec: 03 — NAV · 04 §5.1 — Điện thoại dọc là ưu tiên số 1
@mobile
Feature: Điều hướng trên điện thoại dọc
  Trên điện thoại (≤760px) nội dung chia thành 3 mục trên thanh dưới: Thẻ, Phiếu, Ghi chú.
  Mục "Thêm" mở ngăn kéo chứa Phòng, Người chơi, Lưu ý và các nút Đăng xuất / Xuất / In.

  Background:
    Given trình duyệt mới
    And kích thước màn hình là 390x844

  @smoke @FR-NAV-01
  Scenario: Sau khi đăng nhập mở sẵn mục Thẻ
    Given tôi đã đăng nhập là "havu"
    Then thanh dưới đang hiện
    And mục "Thẻ" ở thanh dưới đang được chọn
    And khu "Thẻ" đang hiển thị
    And khu "Phiếu" bị ẩn
    And khu "Ghi chú" bị ẩn
    And ngăn Thêm đang đóng

  @smoke @FR-NAV-01
  Scenario Outline: Chuyển mục bằng thanh dưới
    Given tôi đã đăng nhập là "havu"
    When tôi mở mục "<muc>" ở thanh dưới
    Then mục "<muc>" ở thanh dưới đang được chọn
    And khu "<muc>" đang hiển thị
    And khu "<an>" bị ẩn

    Examples:
      | muc     | an      |
      | Phiếu   | Thẻ     |
      | Ghi chú | Thẻ     |
      | Thẻ     | Phiếu   |

  @FR-NAV-02
  Scenario: Ngăn Thêm hiện phòng, người chơi và tên người đang dùng
    Given tôi đã đăng nhập là "bachsa" vào phòng "PHONG-DT"
    When tôi mở mục "Thêm" ở thanh dưới
    Then ngăn Thêm đang mở
    And ngăn Thêm hiện tên "Bạch Sa"
    And mã phòng hiển thị là "PHONG-DT"
    And thanh bên hiện tên người chơi "havu" là "Hạ Vũ"

  @FR-NAV-02
  Scenario: Đóng ngăn Thêm bằng nút ×
    Given tôi đã đăng nhập là "havu"
    When tôi mở mục "Thêm" ở thanh dưới
    And tôi đóng ngăn Thêm
    Then ngăn Thêm đang đóng

  @FR-NAV-02
  Scenario: Đóng ngăn Thêm bằng cách bấm ra ngoài
    Given tôi đã đăng nhập là "havu"
    When tôi mở mục "Thêm" ở thanh dưới
    And tôi bấm ra ngoài ngăn Thêm
    Then ngăn Thêm đang đóng

  @FR-NAV-02 @FR-ROOM-03
  Scenario: Công tắc Chế độ GM nằm trong ngăn Thêm của GM
    Given tôi đã đăng nhập là "gm"
    When tôi mở mục "Thêm" ở thanh dưới
    Then công tắc Chế độ GM đang hiện

  @FR-NAV-02 @FR-AUTH-08
  Scenario: Đăng xuất từ ngăn Thêm thì về màn đăng nhập và đóng ngăn
    Given tôi đã đăng nhập là "havu"
    When tôi bấm Đăng xuất
    Then tôi thấy màn đăng nhập
    And ngăn Thêm đang đóng

  @FR-NAV-03 @FR-NOTE-03
  Scenario: Mục Ghi chú hiện danh sách ghi chú, mới nhất trước
    Given tôi đã đăng nhập là "gm"
    When tôi thêm ghi chú tiêu đề "Ghi chú 1" nội dung "a"
    And tôi thêm ghi chú tiêu đề "Ghi chú 2" nội dung "b"
    And tôi mở mục "Ghi chú" ở thanh dưới
    Then danh sách ghi chú hiện ghi chú "Ghi chú 2"
    And danh sách ghi chú hiện ghi chú "Ghi chú 1"

  @FR-NAV-03
  Scenario: Thêm ghi chú ngay trong mục Ghi chú
    Given tôi đã đăng nhập là "gm"
    When tôi mở mục "Ghi chú" ở thanh dưới
    And tôi bấm nút "＋ Thêm ghi chú"
    Then nút "Lưu ghi chú" đang hiển thị

  @FR-NAV-01
  Scenario: Thẻ vẫn mở được sau khi qua lại giữa các mục
    Given tôi đã đăng nhập là "gm"
    When tôi mở mục "Phiếu" ở thanh dưới
    And tôi bấm nút trên thẻ "V1-01"
    Then cửa sổ chi tiết đang mở
    And mục "Thẻ" ở thanh dưới đang được chọn

  @FR-NAV-04
  Scenario: Trên máy tính không có thanh dưới và hiện mọi khu
    Given kích thước màn hình là 1280x800
    And tôi đã đăng nhập là "gm"
    Then thanh dưới bị ẩn
    And khu "Thẻ" đang hiển thị
    And khu "Phiếu" đang hiển thị
    And khu "Ghi chú" đang hiển thị
