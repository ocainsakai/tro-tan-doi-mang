# Spec: 03 — FR-IO-05 · 09 — KI-09
Feature: Bắt đầu ván mới
  GM bấm "Ván mới" (trong khối Phòng chơi; trên điện thoại ở ngăn "Thêm") rồi xác nhận:
  mọi thẻ úp lại, vòng về Tổng quan, xoá ghi chú, phiếu và kết quả PNL của cả phòng. Tên người chơi giữ nguyên.

  Background:
    Given trình duyệt mới

  @smoke @p0 @KI-09 @FR-IO-05
  Scenario: GM bắt đầu ván mới thì phòng trở về như lúc đầu
    Given tôi đã đăng nhập là "gm"
    And GM đã mở các thẻ "V1-01, V1-02, KÍN-BS"
    When tôi bấm vòng 4
    And tôi thêm ghi chú tiêu đề "Ghi chú ván cũ" nội dung "x"
    And tôi đổi tên người chơi "havu" thành "Minh" và lưu
    And tôi bấm nút "Ván mới"
    Then hộp xác nhận ván mới đang mở
    When tôi xác nhận "Bắt đầu ván mới"
    Then các thẻ đã mở là ""
    And vòng 0 đang được chọn
    And máy này lưu trường "notes" bằng:
      """
      []
      """
    And thanh bên hiện tên người chơi "havu" là "Minh"
    And thông báo nhanh "Đã bắt đầu ván mới" hiện ra

  @KI-09 @FR-IO-05
  Scenario: Huỷ thì không mất gì
    Given tôi đã đăng nhập là "gm"
    And GM đã mở các thẻ "V1-01"
    When tôi bấm nút "Ván mới"
    And tôi xác nhận "Huỷ"
    Then các thẻ đã mở là "V1-01"

  @KI-09 @FR-IO-05
  Scenario: Ván mới xoá cả phiếu của người chơi
    Given GM đã phát Phiếu A và Phiếu B
    And tôi đã đăng nhập là "lamtich"
    And tôi điền Phiếu A câu 1 là "Phiếu ván cũ"
    And tôi bấm nút lưu phiếu
    And tôi bấm Đăng xuất
    And tôi đăng nhập là "gm"
    When tôi bấm nút "Ván mới"
    And tôi xác nhận "Bắt đầu ván mới"
    Then máy này lưu trường "forms" bằng:
      """
      {}
      """

  @p0 @FR-IO-05
  Scenario: Người chơi không có nút Ván mới
    Given tôi đã đăng nhập là "havu"
    Then nút "Ván mới" không hiển thị

  @smoke @multi @sync @KI-09 @FR-IO-05
  Scenario: Ván mới được đồng bộ tới máy người chơi, kể cả phiếu
    Given Supabase giả lập đang bật
    And thiết bị "GM" đã đăng nhập là "gm" vào phòng "PHONG-VM"
    And thiết bị "Hạ Vũ" đã đăng nhập là "havu" vào phòng "PHONG-VM"
    And trên thiết bị "GM", GM đã phát Phiếu A và Phiếu B
    And tôi đợi đồng bộ xong
    When trên thiết bị "Hạ Vũ", tôi điền Phiếu A câu 1 là "Phiếu ván cũ"
    And trên thiết bị "Hạ Vũ", tôi bấm nút lưu phiếu
    And trên thiết bị "GM", tôi bấm nút trên thẻ "V1-01"
    And tôi đợi đồng bộ xong
    And trên thiết bị "GM", tôi bấm nút "Ván mới"
    And trên thiết bị "GM", tôi xác nhận "Bắt đầu ván mới"
    And tôi đợi đồng bộ xong
    Then trên thiết bị "Hạ Vũ", thẻ "V1-01" đang khóa
    And trên thiết bị "Hạ Vũ", khu phiếu báo Phiếu "A" chưa được phát
    And trên server, phòng "PHONG-VM" có các thẻ đã mở là ""
    And trên server, phòng "PHONG-VM:p:havu" có trường "a" bằng:
      """
      null
      """
