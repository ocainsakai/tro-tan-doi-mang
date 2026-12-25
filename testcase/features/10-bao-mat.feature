# Spec: 07 — Phân quyền và bảo mật · NFR-05
# Các kịch bản chống xem trộm (KI-02/03/04/05) nằm ở 01–03, gắn tag @p0.
Feature: Chống chèn mã và rò rỉ thông tin

  Background:
    Given trình duyệt mới

  @p0 @KI-21 @NFR-05
  Scenario Outline: Tên người chơi chứa HTML không chạy được
    Given tôi đã đăng nhập là "gm"
    When tôi đổi tên người chơi "havu" thành "<payload>" và lưu
    Then không có đoạn mã lạ nào được chạy
    And thanh bên hiện tên người chơi "havu" là "<payload>"

    Examples:
      | payload                               |
      | <img src=x onerror=window.__xss=1>  |
      | <svg onload=window.__xss=1>   |

  @p0 @KI-21 @NFR-05
  Scenario: Tên chứa HTML hiển thị an toàn ở mọi nơi
    Given tôi đã đăng nhập là "gm"
    When tôi đổi tên người chơi "bachsa" thành "<img src=x onerror=window.__xss=1>" và lưu
    And tôi bấm nút trên thẻ "KÍN-BS"
    And tôi mở tab phiếu "PNL"
    Then không có đoạn mã lạ nào được chạy

  @p0 @KI-21 @sync
  Scenario: Tên chứa HTML nhận từ server không chạy được
    Given Supabase giả lập đang bật
    And tôi đã đăng nhập là "havu" vào phòng "XSS-1"
    When server phát cập nhật cho phòng "XSS-1":
      """
      {"playerNames":{"lamtich":"<img src=x onerror=window.__xss=1>"}}
      """
    Then không có đoạn mã lạ nào được chạy

  @NFR-05
  Scenario: Ghi chú và phiếu chứa HTML không chạy được, kể cả khi GM xem lại
    Given GM đã phát Phiếu A và Phiếu B
    And tôi đã đăng nhập là "havu"
    When tôi thêm ghi chú tiêu đề "<svg onload=window.__xss=1>" nội dung "x"
    And tôi điền Phiếu A câu 1 là "</textarea><img src=x onerror=window.__xss=1>"
    And tôi bấm nút lưu phiếu
    And tôi tải lại trang
    Then không có đoạn mã lạ nào được chạy
    When tôi bấm Đăng xuất
    And tôi đăng nhập là "gm"
    And tôi mở tab phiếu "A"
    And tôi chọn xem phiếu của người chơi "havu"
    Then không có đoạn mã lạ nào được chạy
    And Phiếu A câu 1 đang có chữ "</textarea><img src=x onerror=window.__xss=1>"

  @p0 @KI-05
  Scenario: Mã nguồn trang đăng nhập không hiện PIN
    Given tôi đang mở trang
    Then chữ hiển thị trên màn đăng nhập không chứa "130409"
    And chữ hiển thị trên màn đăng nhập không chứa "1101"

  @known-bug @KI-06
  Scenario: Nội dung thẻ GM giữ không nằm trong mã nguồn tải về máy người chơi
    Given tôi đã đăng nhập là "havu"
    Then các file script mà trang đã tải không chứa chuỗi "Lời đáp cuối của chiếc đèn đen"

  @known-bug @KI-06
  Scenario: PIN không nằm trong mã nguồn phía trình duyệt
    Given tôi đang mở trang
    Then các file script mà trang đã tải không chứa chuỗi "130409"

  @manual @KI-17
  Scenario: Người lạ có key không đọc được phòng khác
    Given một client Supabase dùng publishable key nhưng không phải thành viên phòng "TRO-130409"
    When client đó đọc bảng room_states
    Then không nhận được dòng nào
