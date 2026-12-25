# Độ phủ UI graph

> File sinh tự động bởi `node tests/uigraph-check.mjs --write`. Không sửa tay.

Chuyển tiếp có kịch bản: **41/41**.

| Chuyển tiếp | Từ → Đến | Bước | Kịch bản (file) | Điện thoại dọc |
|---|---|---|---|---|
| ✅ TR-01 | S-BOOT → S-LOGIN | W25 | 01-dang-nhap.feature, 04-vong-loc-tim-kiem.feature, 06-phieu.feature, 08-luu-xuat-in.feature, 10-bao-mat.feature | được |
| ✅ TR-02 | S-BOOT → S-BOARD | W25 | 01-dang-nhap.feature, 04-vong-loc-tim-kiem.feature, 06-phieu.feature, 08-luu-xuat-in.feature, 10-bao-mat.feature | được |
| ✅ TR-03 | S-LOGIN → S-LOGIN | W01 | 01-dang-nhap.feature | được |
| ✅ TR-04 | S-LOGIN → S-BOARD | W01, W02, W03 | 01-dang-nhap.feature, 03-mo-the-va-chi-tiet.feature, 05-nguoi-choi-va-ghi-chu.feature, 06-phieu.feature, 07-dong-bo.feature, 10-bao-mat.feature, 13-van-moi.feature | được |
| ✅ TR-05 | S-LOGIN → S-BOARD | W01, W02, W03 | 01-dang-nhap.feature, 03-mo-the-va-chi-tiet.feature, 05-nguoi-choi-va-ghi-chu.feature, 06-phieu.feature, 07-dong-bo.feature, 10-bao-mat.feature, 13-van-moi.feature | được |
| ✅ TR-06 | S-BOARD → S-LOGIN | W21 | 01-dang-nhap.feature, 03-mo-the-va-chi-tiet.feature, 05-nguoi-choi-va-ghi-chu.feature, 06-phieu.feature, 07-dong-bo.feature, 10-bao-mat.feature, 11-dieu-huong-dien-thoai.feature, 13-van-moi.feature | qua ngăn Thêm |
| ✅ TR-07 | S-BOARD → S-BOARD | W04 | 02-quyen-xem-the.feature, 04-vong-loc-tim-kiem.feature, 07-dong-bo.feature, 08-luu-xuat-in.feature, 12-anh-va-ban-do.feature, 13-van-moi.feature | được |
| ✅ TR-08 | S-BOARD → S-BOARD | W05 | 02-quyen-xem-the.feature, 04-vong-loc-tim-kiem.feature, 07-dong-bo.feature | được |
| ✅ TR-09 | S-BOARD → S-BOARD | W06 | 02-quyen-xem-the.feature, 04-vong-loc-tim-kiem.feature | được |
| ✅ TR-10 | S-BOARD → S-BOARD | W09, W10 | 02-quyen-xem-the.feature | qua ngăn Thêm |
| ✅ TR-11 | S-BOARD → S-BOARD | W11 | 02-quyen-xem-the.feature | qua ngăn Thêm |
| ✅ TR-12 | S-BOARD → D-CARD | W07 | 02-quyen-xem-the.feature, 03-mo-the-va-chi-tiet.feature, 07-dong-bo.feature, 08-luu-xuat-in.feature, 10-bao-mat.feature, 11-dieu-huong-dien-thoai.feature, 12-anh-va-ban-do.feature, 13-van-moi.feature | được |
| ✅ TR-13 | S-BOARD → D-CARD | W07 | 02-quyen-xem-the.feature, 03-mo-the-va-chi-tiet.feature, 07-dong-bo.feature, 08-luu-xuat-in.feature, 10-bao-mat.feature, 11-dieu-huong-dien-thoai.feature, 12-anh-va-ban-do.feature, 13-van-moi.feature | được |
| ✅ TR-14 | D-CARD → S-BOARD | W08 | 03-mo-the-va-chi-tiet.feature, 08-luu-xuat-in.feature | được |
| ✅ TR-15 | S-BOARD → D-PLAYERS | W12 | 05-nguoi-choi-va-ghi-chu.feature, 10-bao-mat.feature, 13-van-moi.feature | qua ngăn Thêm |
| ✅ TR-16 | D-PLAYERS → S-BOARD | W12 | 05-nguoi-choi-va-ghi-chu.feature, 10-bao-mat.feature, 13-van-moi.feature | được |
| ✅ TR-17 | S-BOARD → D-NOTE | W13 | 05-nguoi-choi-va-ghi-chu.feature, 07-dong-bo.feature, 10-bao-mat.feature, 11-dieu-huong-dien-thoai.feature, 13-van-moi.feature | được |
| ✅ TR-18 | D-NOTE → S-BOARD | W13 | 05-nguoi-choi-va-ghi-chu.feature, 07-dong-bo.feature, 10-bao-mat.feature, 11-dieu-huong-dien-thoai.feature, 13-van-moi.feature | được |
| ✅ TR-19 | S-BOARD → S-BOARD | W14 | 06-phieu.feature, 07-dong-bo.feature, 10-bao-mat.feature | được |
| ✅ TR-20 | S-BOARD → S-BOARD | W15, W17 | 06-phieu.feature, 07-dong-bo.feature, 10-bao-mat.feature, 13-van-moi.feature | được |
| ✅ TR-21 | S-BOARD → S-BOARD | W18, W17 | 06-phieu.feature, 07-dong-bo.feature, 10-bao-mat.feature, 13-van-moi.feature | được |
| ✅ TR-41 | S-BOARD → S-BOARD | W40 | 06-phieu.feature | được |
| ✅ TR-22 | S-BOARD → S-BOARD | W19 | 06-phieu.feature, 07-dong-bo.feature, 10-bao-mat.feature | được |
| ✅ TR-23 | S-BOARD → S-BOARD | W20, W17 | 06-phieu.feature, 07-dong-bo.feature, 10-bao-mat.feature, 13-van-moi.feature | được |
| ✅ TR-24 | S-BOARD → X-DOWNLOAD | W22 | 08-luu-xuat-in.feature | qua ngăn Thêm |
| ✅ TR-25 | S-BOARD → X-PRINT | W23 | 08-luu-xuat-in.feature | qua ngăn Thêm |
| ✅ TR-26 | S-BOARD → X-CLIPBOARD | W24 | 01-dang-nhap.feature | qua ngăn Thêm |
| ✅ TR-27 | S-BOARD → S-BOARD | W26 | 07-dong-bo.feature, 10-bao-mat.feature | được |
| ✅ TR-28 | S-BOARD → S-BOOT | W25 | 01-dang-nhap.feature, 04-vong-loc-tim-kiem.feature, 06-phieu.feature, 08-luu-xuat-in.feature, 10-bao-mat.feature | được |
| ✅ TR-29 | S-BOARD → S-BOARD | W32 | 09-giao-dien-responsive.feature, 11-dieu-huong-dien-thoai.feature | được |
| ✅ TR-30 | S-BOARD → P-MORE | W32 | 09-giao-dien-responsive.feature, 11-dieu-huong-dien-thoai.feature | được |
| ✅ TR-31 | P-MORE → S-BOARD | W33, W34 | 11-dieu-huong-dien-thoai.feature | được |
| ✅ TR-32 | S-BOARD → D-NOTE | W31 | 11-dieu-huong-dien-thoai.feature, 13-van-moi.feature | được |
| ✅ TR-33 | S-BOARD → S-BOARD | W20, W17 | 06-phieu.feature, 07-dong-bo.feature, 10-bao-mat.feature, 13-van-moi.feature | được |
| ✅ TR-34 | D-CARD → D-VIEWER | W35 | 12-anh-va-ban-do.feature | được |
| ✅ TR-35 | D-VIEWER → D-VIEWER | W36, W37 | 12-anh-va-ban-do.feature | được |
| ✅ TR-36 | D-VIEWER → D-CARD | W38 | 12-anh-va-ban-do.feature | được |
| ✅ TR-37 | S-BOARD → D-CONFIRM | W31 | 11-dieu-huong-dien-thoai.feature, 13-van-moi.feature | qua ngăn Thêm |
| ✅ TR-38 | D-CONFIRM → S-BOARD | W39 | 13-van-moi.feature | được |
| ✅ TR-39 | D-CONFIRM → S-BOARD | W39 | 13-van-moi.feature | được |
| ✅ TR-40 | D-CARD → S-BOARD | W30 | 03-mo-the-va-chi-tiet.feature | được |

Mọi bước W/T đều gắn vào graph.
