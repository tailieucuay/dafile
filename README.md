# ĐaFile v26

Đọc, chuyển đổi và in tài liệu ngay trên thiết bị. ĐaFile xử lý tệp ngoại tuyến. Bản web cần tải xong lần đầu để dùng khi mất mạng.

[Mở ĐaFile trên web](https://tailieucuay.github.io/dafile/)

![Mã QR mở ĐaFile](qr.png)

## Cài đặt

| Thiết bị | Cách cài |
|---|---|
| Android 8 trở lên | [Tải APK 26.0.3 · 16,84 MB](https://tailieucuay.github.io/dafile/DaFile.apk?v=26003). Nếu đã cài ĐaFile, mở APK và chọn **Cập nhật** để giữ dữ liệu. |
| Web trên Android | Mở liên kết bằng Chrome, bấm **⋮ → Thêm vào màn hình chính → Cài đặt** |
| iPhone | Mở liên kết bằng Safari, bấm **Chia sẻ → Thêm vào Màn hình chính** |
| Windows 10, 11 | Đóng ĐaFile rồi chạy [DaFile_Setup.exe v26 · 13,45 MB](https://tailieucuay.github.io/dafile/DaFile_Setup.exe?v=26). |

Bộ cài Windows chưa có chứng thư ký số nên Windows có thể hiện cảnh báo. Mã SHA-256 để đối chiếu nằm ở mục **Cài app → Thông tin xác minh** trên trang. Máy cần Microsoft Edge WebView2 Runtime, thường có sẵn trên Windows 10 và 11 đã cập nhật.

## Điểm mới trong v26 · 02/01/2027

### Điện tử ngoại tuyến

- Mở **Điện tử → Linh kiện** để tìm 582 mã, họ và biến thể theo tên, mã, thông số hoặc tên chân. Catalog phân biệt kiểu vỏ và liệt kê nguồn. Ngoài ra còn có 95 trị số thông dụng.
- Lọc **Có sơ đồ khối** để xem 298 mục có sơ đồ chức năng. Lọc **Mạch theo hãng** để xem 70 mục có mạch vẽ lại theo tài liệu hãng. Các sơ đồ còn lại là ví dụ theo chức năng chân. Có thể phóng to và chạm vào ký hiệu để xem cách nối.
- Mở **Điện tử → Tính toán** để dùng 24 công cụ, gồm lọc nguồn, tụ chống nhiễu, bootstrap, Buck, Boost, Buck-Boost đảo cực, RC, LC, RLC, trở cổng MOSFET và IGBT, ổn áp và tổn hao. Mỗi phép tính có công thức, ký hiệu, bước thay số và kết quả. Sơ đồ thay đổi theo số liệu.
- Lưu ảnh, xuất PDF A4 hoặc in cả công thức và sơ đồ. Sơ đồ và dữ liệu có sẵn trên máy. Mở liên kết đến tài liệu gốc cần Internet.

Giá trị đề xuất dùng để chọn sơ bộ. Hãy đối chiếu đúng mã, kiểu vỏ, điều kiện đo và giới hạn nhiệt trong tài liệu của nhà sản xuất trước khi lắp mạch.

### Các tính năng từ bản thử v25

- **PDF ra tệp** chuyển những trang bạn chọn sang Word, Excel, PowerPoint, JPG, PNG hoặc TXT. Hỗ trợ OCR tiếng Việt. Kiểm tra lại chữ và bảng trên bản quét trước khi dùng.
- **Mã QR → Từ Excel** cho xem trước trang tính, phạm vi dòng và từng mã. Bạn có thể ghép nhiều cột, chọn cột tiêu đề và tên tệp.
- **Word, Excel, PowerPoint** hỗ trợ phím Enter, nút **↵ Xuống dòng** và tự ngắt theo chiều rộng khi soạn thảo.
- **Android** hiển thị tiến trình tải bản mới, kiểm tra tệp rồi mở trình cài đặt để bạn xác nhận.

## Tính năng từ v24 · 01/01/2027

Mở thẻ **Mã QR** (hiển thị **QR** trên điện thoại) để quét hoặc tạo mã ngay trên thiết bị. Bạn có thể bấm **Quét thử mã ĐaFile** để kiểm tra mà không cần cấp quyền camera.

- **Quét mã** bằng camera, từ ảnh, ảnh chụp màn hình hoặc PDF nhiều trang. Có thể đọc nhiều mã trong một ảnh. Đổi camera hoặc bật đèn nếu thiết bị hỗ trợ. Bạn có thể xem, sao chép và chia sẻ kết quả. ĐaFile chỉ mở liên kết khi bạn xác nhận.
- **Tạo mã** cho văn bản, website, Wi-Fi, điện thoại, email, SMS, vị trí, danh thiếp và VietQR. Chỉnh màu, kiểu, kích thước, logo và tiêu đề. Ứng dụng quét lại để đối chiếu nội dung trước khi cho lưu PNG, JPG, SVG, PDF, chia sẻ hoặc in.
- **Từ Excel** → **Lưu bảng mẫu** để xem tên các cột. Điền dữ liệu, mở lại bảng, chọn trang tính, kiểm tra các dòng và bấm **Lưu ZIP**. Đặt cột số tài khoản ở dạng văn bản để giữ các số 0 đầu dãy.
- **Lịch sử** cho phép tìm, đổi tên, đánh dấu yêu thích, sửa mã đã tạo và xóa. Có thể tắt lưu lịch sử. Mã Wi-Fi được loại khỏi lịch sử QR. Tệp Wi-Fi bạn chủ động lưu hoặc chia sẻ vẫn có thể chứa mật khẩu.

**Lưu ý với VietQR** · ĐaFile kiểm tra dữ liệu mã trên máy và yêu cầu bạn đối chiếu ngân hàng, số tài khoản, số tiền và nội dung. ĐaFile không xác minh chủ tài khoản và không thực hiện giao dịch. Hãy kiểm tra người nhận trong ứng dụng ngân hàng trước khi xác nhận chuyển tiền.

## Tính năng từ v23 · 01/01/2027

- **KiCad** trong thẻ **Đọc file**. Mở `.kicad_sch` để xem sơ đồ, `.kicad_pcb` để xem bo và `.kicad_pro` để đọc thông tin dự án. Với dự án có nhiều tệp, chọn thêm sơ đồ và bo cần xem. ĐaFile không tự tải tệp liên kết.
- **PCB 2D và 3D** hỗ trợ bật tắt lớp, đo, tra linh kiện, lưu ảnh, xuất PDF và in. Bo cần đường bao kín để xem 3D. Mô hình linh kiện KiCad được dựng gần đúng theo mẫu chân và thư viện ngoại tuyến.
- **File đã lưu** nằm ở biểu tượng thư mục trên đầu trang. ĐaFile mặc định dùng `Download/ĐaFile` trên Android và `Downloads\ĐaFile` trên Windows. Bạn có thể đổi thư mục, tìm tệp, mở, chia sẻ hoặc xóa. Khi trùng tên, chọn đổi tên, ghi đè hoặc tự đánh số. Giải nén hàng loạt tự đánh số.
- **Trên web**, bạn có thể chọn thư mục nếu trình duyệt hỗ trợ. Khi trình duyệt quản lý tải xuống, hãy kiểm tra kết quả trong danh sách tải của trình duyệt. Chọn **Giữ bản sao** để mở lại từ ĐaFile.
- **RAM** có ba chế độ gồm Tiết kiệm RAM, Cân bằng và Chất lượng cao. Khi chuyển thẻ, ĐaFile chỉ hỏi đóng tệp cũ nếu vượt ngưỡng. Nếu giữ tệp, ứng dụng giảm tải thẻ ẩn. Khi thiết bị báo thiếu bộ nhớ, PCB 3D có thể tự chuyển về 2D.
- Cải thiện bắt điểm khi đo, bổ sung dữ liệu linh kiện, sửa lỗi dấu tiếng Việt và bảng khi chuyển PDF sang Word. ĐaFile nhận dạng thêm tệp khi ứng dụng gửi không cung cấp đuôi tệp.
- Sửa trường hợp trình duyệt dừng giữa chừng khi tải bản ngoại tuyến. ĐaFile chỉ kích hoạt bản mới sau khi kiểm tra đủ các tệp cần thiết.

## Tính năng từ v22

- **Đo bản vẽ 2D** trong thẻ **Đọc file**. Mở AutoCAD, Altium, Proteus hoặc bản vẽ SolidWorks và chọn **Đo**. Dùng **Bắt điểm** khi chọn đầu mút, tâm hoặc giao điểm. Đo đoạn thẳng, đường nhiều đoạn, góc, bán kính, đường kính, chu vi và diện tích.
- **Đo mô hình 3D** trên SketchUp, SolidWorks, STEP, STL và PCB. Chọn **Kích thước bao → Đo bao** để xem ba kích thước theo trục. Chạm lỗ khoan trên PCB hoặc chọn ba điểm trên vành lỗ. Trong **Kết quả** có thể ẩn, xóa và xuất ảnh PNG hay PDF kèm đường đo.
- **Hiệu chuẩn** với một đoạn đã biết nếu tệp thiếu đơn vị. Có thể chọn mm, cm, m, inch hoặc mil. Dấu ≈ chỉ số đo gần đúng. Nếu bản vẽ thiếu tỉ lệ hình chiếu, số đo có thể là kích thước trên giấy. PDF kèm đường đo vừa trang A4. Khi cần in đúng tỉ lệ, dùng chức năng in bản vẽ gốc.
- **Điện tử** có 105 mục tra cứu ngoại tuyến và 12 công cụ tính. Tìm theo mã, thông số hoặc tên chân. Khi tắt chế độ đo, chạm linh kiện trên PCB để xem phần nhận dạng được. Kiểm tra đúng mã và kiểu vỏ trước khi sử dụng sơ đồ chân.
- **Gần đây** lưu thông tin tệp trên thiết bị. Chọn ★ để đánh dấu yêu thích. Bấm **Giữ bản sao** để mở lại mà không phải chọn tệp gốc. Bản sao không tự cập nhật. Bạn có thể xóa bản sao hoặc tắt lịch sử. Nút **Tìm** hỗ trợ từ khóa không dấu.
- Cải thiện OCR tiếng Việt, bảng và ô gộp khi chuyển PDF sang Word. Giảm tải bộ nhớ khi mở nhiều tệp.
- Bấm số phiên bản rồi chọn **Lịch sử phiên bản** để mở chi tiết từng bản và xem bản đang dùng. Những bản thiếu dữ liệu phát hành được ghi chú riêng.

## Tính năng từ v21

- Mở **Đọc file**, chọn mạch Altium (.PcbDoc) hoặc Proteus (.pdsprj, .lyt) rồi bấm **PCB 3D**. Nút **2D** đưa bạn về bản vẽ. Mạch cần có dữ liệu PCB và đường bao bo.
- Xoay, phóng to, di chuyển và xem mặt trên, mặt dưới hoặc mặt bên. Dùng **Lớp** để xem đường đồng, lỗ khoan, chân hàn và chữ in. Bạn có thể đổi màu bo, ẩn hiện linh kiện, lưu ảnh, xuất PDF và in.
- ĐaFile ưu tiên mô hình nhúng. Bấm dòng dưới hình để biết linh kiện nào dùng mô hình gốc và linh kiện nào được dựng gần đúng theo mẫu chân. Thư viện có sẵn trên thiết bị. Kích thước thân và màu của vỏ gần đúng có thể khác thực tế.
- Mở tệp STL nhị phân và ASCII, kể cả tệp xuất từ SolidWorks. ĐaFile quy ước đơn vị là mm vì STL không ghi đơn vị.
- Trình xem nạp linh kiện khi cần và giảm chi tiết trong lúc xoay. Khi phát hiện mạch quá nặng hoặc thiết bị báo thiếu RAM, ĐaFile cảnh báo và chuyển về 2D.

## Tính năng từ v20

- Trên Android, chọn **Mở bằng** hoặc **Chia sẻ → ĐaFile** để đưa tệp trực tiếp vào thẻ **Đọc file**, kể cả ZIP và RAR. Nếu ứng dụng gửi chỉ có trình xem riêng, hãy lưu tệp trước rồi mở từ trình quản lý tệp.
- Chuyển PDF sang Word với chữ và bảng chỉnh sửa được. Đã cải thiện vị trí dòng, ô gộp, đường kẻ, dấu tiếng Việt và OCR. Hãy soát lại chữ nhỏ và phần tô vàng khi dùng bản quét.
- Thu phóng Excel bằng hai ngón tay, Ctrl và con lăn hoặc nút − và +. Chọn **100%** hoặc **Vừa chiều rộng** để đặt lại cách hiển thị.
- Xem sơ đồ và bật tắt lớp PCB của Altium (SchDoc, PcbDoc) và Proteus (PDSPrj, DSN, LYT).
- Xoay, phóng và di chuyển mô hình STEP, STP và SolidWorks (SLDPRT, SLDASM). Xem bản vẽ SLDDRW. Tệp SolidWorks cần có dữ liệu hiển thị lưu sẵn. Một số tệp chỉ có ảnh xem trước.

Khi in bản vẽ theo tỉ lệ, chọn đúng khổ giấy, đặt tỉ lệ trong ĐaFile và giữ kích thước thực 100% ở hộp in. Đối chiếu ký hiệu, kích thước và lớp mạch với phần mềm gốc trước khi chế tạo.

## Các công cụ khác

- Gộp PDF, sắp xếp và xoay trang
- Scan ảnh chụp thành PDF A4, nhận dạng chữ tiếng Việt (OCR) rồi xuất Word
- Điền chữ, số liệu, hình lên PDF
- Đọc, sửa Word, Excel, PowerPoint và xuất PDF
- Xem SketchUp, lưu góc nhìn và in tài liệu
- Xem DWG, DXF và xuất PDF theo khung hoặc theo vùng chọn
- Mở ZIP, RAR, hình ảnh, video

## Cập nhật

ĐaFile kiểm tra phiên bản khi có mạng. Tài liệu được xử lý trên thiết bị.

- **Web** · Mở lại trang khi có mạng, chọn **Xem → Cập nhật ngay** khi được thông báo. Trong **Cài app**, kiểm tra trạng thái ngoại tuyến trước khi ngắt mạng.
- **Android** · ĐaFile xác minh chữ ký thông báo cập nhật. Nếu bạn đang dùng v24 hoặc bản thử v25, 26.0.1, 26.0.2, hãy mở APK 26.0.3 và chọn **Cập nhật** để giữ dữ liệu. Từ v25, bạn có thể tải APK ngay trong ứng dụng.
- **Windows** · ĐaFile tự kiểm tra chữ ký gói dữ liệu. Nếu muốn cập nhật cả phần tích hợp với Windows hoặc thay bản thử v26, hãy đóng ứng dụng và chạy bộ cài v26.

## Giấy phép của các thư viện

ĐaFile dùng các thư viện mã nguồn mở, trong đó có [LibreDWG bản WebAssembly](https://github.com/mlightcad/libredwg-web) (GPL-3.0-or-later), Tesseract và mô hình tiếng Việt (Apache-2.0), PDF.js (Apache-2.0) và [occt-import-js](https://github.com/kovacsv/occt-import-js). Xem giấy phép trong phần Hướng dẫn và tệp `index.html`.

Thẻ Mã QR dùng ZXing-C++ (Apache-2.0), zxing-wasm và QR Code generator của Project Nayuki (MIT). Bản sao giấy phép nằm trong `qrlicense24` của `index.html`. Danh mục ngân hàng ngoại tuyến lấy từ [VietQR.io](https://www.vietqr.io/api-bank).
