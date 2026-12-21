# Spec: 03 — IO · 05 — Lưu cục bộ
Feature: Lưu trên máy, xuất trạng thái và in thẻ

  Background:
    Given trình duyệt mới

  @smoke @FR-IO-03
  Scenario: Mở thẻ thì lưu ngay vào máy và hiện giờ lưu
    Given tôi đã đăng nhập là "gm"
    When tôi bấm nút trên thẻ "V1-01"
    Then thẻ "V1-01" đã mở
    And nhãn lưu bắt đầu bằng "Đã lưu "

  @FR-IO-03
  Scenario: Trạng thái còn nguyên sau khi tải lại trang
    Given tôi đã đăng nhập là "gm"
    When tôi bấm nút trên thẻ "V2-02"
    And tôi đóng cửa sổ chi tiết
    And tôi bấm vòng 2
    And tôi tải lại trang
    Then vòng 2 đang được chọn
    And nút trên thẻ "V2-02" ghi "Xem thẻ"

  @FR-IO-03
  Scenario: Dữ liệu lưu bị hỏng thì app dùng trạng thái mặc định
    Given máy này đang lưu chuỗi thô:
      """
      không phải JSON hợp lệ {
      """
    When tôi đang mở trang
    Then tôi thấy màn đăng nhập
    And không có lỗi trong console

  @smoke @FR-IO-01
  Scenario: Xuất trạng thái ra file JSON
    Given tôi đã đăng nhập là "gm" vào phòng "XUAT-1"
    When tôi bấm nút trên thẻ "V1-01"
    And tôi đóng cửa sổ chi tiết
    And tôi bấm Xuất trạng thái
    Then một file được tải về tên "tro-tan-tra-mang-trang-thai.json"
    And file tải về là JSON có trường "roomCode" bằng:
      """
      "XUAT-1"
      """
    And file tải về là JSON có trường "opened" bằng:
      """
      {"V1-01":true}
      """

  @FR-IO-02
  Scenario: Bấm In thẻ thì mở hộp thoại in
    Given hàm in và clipboard được theo dõi
    And tôi đã đăng nhập là "gm"
    When tôi bấm In thẻ
    Then hộp thoại in được gọi 1 lần

  @manual @FR-IO-02
  Scenario: Bản in chỉ có lưới thẻ, 2 cột, nền trắng
    Given tôi đã đăng nhập là "gm"
    When tôi bấm In thẻ
    Then bản xem trước khi in không có thanh trên, thanh bên, tab lọc và khu phiếu
    And các thẻ được xếp 2 cột trên nền trắng, không thẻ nào bị cắt ngang trang

  @known-bug @FR-IO-04
  Scenario: Có nút nhập lại file trạng thái đã xuất
    Given tôi đã đăng nhập là "gm"
    Then nút "Nhập trạng thái" đang hiển thị

  @known-bug @KI-09 @FR-IO-05
  Scenario: GM bắt đầu ván mới thì mọi thẻ đóng lại
    Given tôi đã đăng nhập là "gm"
    And GM đã mở các thẻ "V1-01, V1-02"
    When tôi bấm nút "Ván mới"
    Then các thẻ đã mở là ""
