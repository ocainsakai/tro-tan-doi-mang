# Spec: 03 — AUTH, ROOM
Feature: Đăng nhập và phiên làm việc
  Người dùng vào phòng bằng mã phòng, vai và PIN. Phiên được giữ khi tải lại trang.

  Background:
    Given trình duyệt mới
    And tôi đang mở trang

  @smoke @FR-AUTH-01
  Scenario: Chưa đăng nhập thì thấy màn đăng nhập
    Then tôi thấy màn đăng nhập
    And nhãn phiên là ""

  @FR-AUTH-02
  Scenario: Ô chọn vai có đủ GM và 6 nhân vật
    Then ô chọn vai có các lựa chọn "GM / Quản trò, Kiều Nhiên, Hạ Vũ, Lâm Tích, Bạch Sa, Ninh An, Thẩm Độ"

  @smoke @FR-AUTH-04 @FR-AUTH-05
  Scenario: GM đăng nhập đúng PIN
    When tôi nhập mã phòng "TRO-130409", chọn vai "gm", nhập PIN "130409" và bấm Vào phòng
    Then tôi không thấy màn đăng nhập
    And nhãn phiên là "Đang vào: GM / Quản trò"
    And công tắc Chế độ GM đang hiện
    And lưới thẻ có đúng 40 thẻ

  @smoke @FR-AUTH-04 @FR-AUTH-05
  Scenario Outline: Người chơi đăng nhập đúng PIN
    When tôi nhập mã phòng "TRO-130409", chọn vai "<id>", nhập PIN "<pin>" và bấm Vào phòng
    Then tôi không thấy màn đăng nhập
    And nhãn phiên là "Đang vào: <ten>"
    And công tắc Chế độ GM bị ẩn

    Examples:
      | id        | pin  | ten        |
      | kieunhien | 1101 | Kiều Nhiên |
      | havu      | 1102 | Hạ Vũ      |
      | lamtich   | 1103 | Lâm Tích   |
      | bachsa    | 1104 | Bạch Sa    |
      | ninan     | 1105 | Ninh An    |
      | thamdo    | 1106 | Thẩm Độ    |

  @FR-AUTH-03 @FR-AUTH-09
  Scenario Outline: Sai PIN thì không vào được
    When tôi nhập mã phòng "TRO-130409", chọn vai "<id>", nhập PIN "<pin>" và bấm Vào phòng
    Then tôi thấy màn đăng nhập
    And thông báo đăng nhập là "PIN chưa đúng. Hỏi GM để lấy PIN của bạn."

    Examples:
      | id   | pin    |
      | gm   | 0000   |
      | gm   |        |
      | havu | 1101   |
      | havu | 130409 |

  @FR-AUTH-09
  Scenario: Đăng nhập thành công thì xoá PIN và ẩn thông báo lỗi
    When tôi nhập mã phòng "TRO-130409", chọn vai "gm", nhập PIN "1" và bấm Vào phòng
    And tôi đăng nhập là "gm"
    Then ô PIN đang trống
    And tôi không thấy màn đăng nhập

  @p0 @KI-05 @FR-AUTH-09
  Scenario: Màn đăng nhập không lộ danh sách PIN
    Then không có nút "tài khoản bản thử" trên màn đăng nhập

  @FR-AUTH-04
  Scenario Outline: Mã phòng được chuẩn hoá
    When tôi nhập mã phòng "<nhap>", chọn vai "gm", nhập PIN "130409" và bấm Vào phòng
    Then mã phòng hiển thị là "<hien>"

    Examples:
      | nhap          | hien       |
      | tro-abc       | TRO-ABC    |
      | phong 1       | PHONG 1    |
      |               | TRO-130409 |

  @FR-AUTH-06
  Scenario: Phiên được giữ khi tải lại trang
    Given tôi đã đăng nhập là "havu"
    When tôi tải lại trang
    Then tôi không thấy màn đăng nhập
    And nhãn phiên là "Đang vào: Hạ Vũ"

  @FR-AUTH-08
  Scenario: Đăng xuất quay về màn đăng nhập và khoá lại thẻ
    Given tôi đã đăng nhập là "gm"
    When tôi bấm Đăng xuất
    Then tôi thấy màn đăng nhập
    And nhãn phiên là ""
    And lưới thẻ có đúng 35 thẻ

  @FR-ROOM-01 @FR-ROOM-02
  Scenario: Sao chép mã phòng
    Given hàm in và clipboard được theo dõi
    And tôi đã đăng nhập là "gm" vào phòng "PHONG-X"
    When tôi bấm sao chép mã phòng
    Then clipboard chứa "PHONG-X"
    And thông báo nhanh "Đã sao chép mã phòng" hiện ra
