# Test case — Tro tàn trả mạng

Đây là các kịch bản kiểm thử **viết trước, dạng mã giả**, theo chuẩn [Gherkin](https://cucumber.io/docs/gherkin/reference/) (Given / When / Then):

- Người đọc được mà không cần biết lập trình.
- AI sinh được code test ổn định, vì mỗi câu trong kịch bản đều được định nghĩa sẵn trong [buoc-kiem-thu.md](buoc-kiem-thu.md).
- Muốn sửa một test, chỉ cần sửa câu chữ trong file `.feature`. Code test được sinh lại hoặc chạy trực tiếp từ các câu đó.

Đi kèm spec ở thư mục [`../spec`](../spec/README.md). Mỗi kịch bản được gắn tag trỏ về mã yêu cầu (`@FR-…`) hoặc mã vấn đề (`@KI-…`) trong spec.

## Cấu trúc thư mục

```
testcase/
├── README.md                 ← file này: quy ước, cách sinh code, cách sửa
├── buoc-kiem-thu.md          ← TỪ ĐIỂN BƯỚC: nghĩa chính xác của từng câu Given/When/Then
├── du-lieu-mau.md            ← tài khoản, bộ thẻ, số liệu chuẩn, Supabase giả lập
└── features/
    ├── 01-dang-nhap.feature
    ├── 02-quyen-xem-the.feature
    ├── 03-mo-the-va-chi-tiet.feature
    ├── 04-vong-loc-tim-kiem.feature
    ├── 05-nguoi-choi-va-ghi-chu.feature
    ├── 06-phieu.feature
    ├── 07-dong-bo.feature
    ├── 08-luu-xuat-in.feature
    ├── 09-giao-dien-responsive.feature
    └── 10-bao-mat.feature
```

## Quy ước viết

1. **Từ khóa Gherkin để tiếng Anh** (`Feature`, `Background`, `Scenario`, `Scenario Outline`, `Examples`, `Given`, `When`, `Then`, `And`, `But`), còn nội dung viết tiếng Việt. Công cụ và AI xử lý từ khóa tiếng Anh ổn định nhất.
2. **Chỉ dùng câu đã có trong từ điển bước.** Cần câu mới thì thêm vào `buoc-kiem-thu.md` trước, rồi mới dùng.
3. **Giá trị thay đổi được đặt trong ngoặc kép** (`"V1-01"`, `"gm"`). Danh sách cách nhau bằng dấu phẩy (`"V1-01, V1-02"`). Dữ liệu dài viết trong khối `"""`.
4. **Tài khoản gọi bằng `id`** (`gm`, `kieunhien`, `havu`, `lamtich`, `bachsa`, `ninan`, `thamdo`). PIN lấy tự động từ [du-lieu-mau.md](du-lieu-mau.md); chỉ test về PIN mới ghi PIN ra.
5. **Mỗi kịch bản chạy độc lập:** trình duyệt mới, localStorage trống, Supabase giả lập rỗng, trừ khi `Given` nói khác.
6. **Một kịch bản chỉ kiểm một ý.** Tiêu đề kịch bản là câu khẳng định hành vi.

## Tag

| Tag | Ý nghĩa | Khi chạy |
|-----|---------|----------|
| `@FR-XXX-nn`, `@NFR-nn` | Kiểm yêu cầu tương ứng trong spec 03 | — |
| `@KI-nn` | Kiểm hồi quy cho vấn đề tương ứng trong spec 09 | — |
| `@smoke` | Bộ chạy nhanh trước mỗi lần deploy | `--grep @smoke` |
| `@p0` | Các lỗi P0 đã sửa, không được tái phát | luôn chạy |
| `@sync` | Cần Supabase giả lập (xem du-lieu-mau §4) | — |
| `@multi` | Cần nhiều thiết bị (nhiều browser context) | — |
| `@mobile` | Chạy ở kích thước điện thoại | — |
| `@known-bug` | Mô tả hành vi **mong muốn** nhưng app **chưa đạt** (KI chưa sửa). Test được đánh dấu "dự kiến thất bại". Sửa xong lỗi thì gỡ tag này. | `test.fail()` |
| `@manual` | Khó tự động hóa, kiểm bằng tay | bỏ qua khi chạy tự động |

## Chạy test (đã dựng sẵn)

Cần Node.js. Lần đầu, mở PowerShell trong thư mục web và chạy:
```
npm install
npx playwright install chromium
```
Sau đó:
| Lệnh | Chạy |
|------|------|
| `npm test` | Toàn bộ (trừ `@manual`) |
| `npm run test:smoke` | Chỉ `@smoke` |
| `npm run test:p0` | Chỉ `@p0` |
| `npm run test:report` | Mở báo cáo HTML của lần chạy gần nhất |

Kết quả mong đợi (2026-12-22): **410/410 đạt**. Mỗi kịch bản chạy ở 2 khung: `phone-portrait` 390×844 (ưu tiên) và `desktop` 1280×800. Mỗi khung có 194 test chạy đúng và 11 test `@known-bug` thất bại đúng như dự kiến.

Mã nguồn test:
```
playwright.config.ts          ← cấu hình, đọc testcase/features/*.feature
tests/serve.mjs               ← server tĩnh cổng 5180 cho lúc chạy test
tests/support/mock-supabase.ts← Supabase giả lập (du-lieu-mau §4)
tests/steps/fixtures.ts       ← fixture ctx, hook @known-bug
tests/steps/steps.ts          ← step definitions, ánh xạ 1-1 với buoc-kiem-thu.md
```

## Cách sinh code và chạy (khi dựng lại từ đầu)

### Cách khuyến nghị: chạy thẳng file `.feature` bằng Playwright + playwright-bdd

```
package.json            → devDependencies: @playwright/test, playwright-bdd
playwright.config.ts    → defineBddConfig({ features: 'testcase/features/*.feature', steps: 'tests/steps/*.ts' })
                           webServer: phục vụ thư mục gốc của web ở http://127.0.0.1:5180
tests/steps/*.ts        → step definitions sinh từ buoc-kiem-thu.md
tests/support/mock-supabase.ts → Supabase giả lập theo du-lieu-mau §4
```

Với cách này, file `.feature` chính là test. Sửa câu chữ trong `.feature` là test đổi theo, không phải sinh lại code. Chỉ khi thêm câu mới vào từ điển bước mới phải viết thêm step definition.

### Prompt mẫu để AI sinh code

```text
Bạn là kỹ sư kiểm thử. Trong repo có:
- testcase/buoc-kiem-thu.md: từ điển bước, mỗi bước có cách làm và cách kiểm.
- testcase/du-lieu-mau.md: dữ liệu chuẩn và đặc tả Supabase giả lập.
- testcase/features/*.feature: kịch bản Gherkin.
- Web app tĩnh ở thư mục gốc (index.html, app.js).

Nhiệm vụ:
1. Tạo cấu hình Playwright + playwright-bdd như mô tả trong testcase/README.md.
2. Viết step definitions TypeScript cho MỌI bước trong buoc-kiem-thu.md. Đúng selector và
   cách kiểm đã ghi; không tự bịa bước mới.
3. Viết tests/support/mock-supabase.ts theo du-lieu-mau.md §4; chặn mọi request thật
   đến *.supabase.co và cdn.jsdelivr.net.
4. Kịch bản có tag @known-bug thì đánh dấu test.fail(); tag @manual thì bỏ qua.
5. Chạy toàn bộ, báo số đạt/trượt, và với mỗi test trượt thì nêu bước trượt kèm lý do.
Không sửa file .feature và không sửa code app.
```

### Cách khác
Nhờ AI chuyển từng `.feature` thành file `tests/*.spec.ts` thuần Playwright, dùng cùng prompt trên (bỏ playwright-bdd). Cách này dễ bắt đầu, nhưng mỗi lần sửa `.feature` phải sinh lại code.

## Cách sửa và thêm test

| Muốn | Làm |
|------|-----|
| Đổi dữ liệu, ví dụ PIN hay số thẻ | Sửa [du-lieu-mau.md](du-lieu-mau.md) và giá trị trong `.feature`. Không cần sửa code test. |
| Thêm kịch bản bằng các bước đã có | Thêm `Scenario` vào file `.feature` phù hợp và gắn tag yêu cầu |
| Cần một bước mới | 1) Thêm vào `buoc-kiem-thu.md` (câu, tham số, cách làm, cách kiểm). 2) Sinh step definition cho bước đó. 3) Dùng bước trong `.feature`. |
| Sửa xong một lỗi KI | Gỡ tag `@known-bug` ở kịch bản tương ứng, rồi chạy lại |
| App đổi selector (id, class) | Chỉ sửa cột "Cách làm / Cách kiểm" trong từ điển bước, rồi sinh lại step definitions |

## Độ phủ

| Mô-đun spec | File |
|-------------|------|
| AUTH, ROOM | 01, 02 |
| CARD, FILTER, STAT, ROUND | 02, 03, 04 |
| PLAYER, NOTE | 05 |
| FORM | 06 |
| SYNC | 07 |
| IO (lưu, xuất, in) | 08 |
| Giao diện, NFR | 09 |
| Bảo mật (07 của spec) | 10 (cộng với các test @p0 ở 01–03) |
