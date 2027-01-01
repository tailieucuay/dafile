# ĐaFile v23

Đọc, chuyển đổi và in tài liệu ngay trên thiết bị. ĐaFile xử lý tệp ngoại tuyến. Bản web cần tải xong lần đầu để dùng khi mất mạng.

[Mở ĐaFile trên web](https://tailieucuay.github.io/dafile/)

![Mã QR mở ĐaFile](qr.png)

## Cài đặt

| Thiết bị | Cách cài |
|---|---|
| Android 8 trở lên | [Tải APK 23.0.2 · 16,23 MB](https://tailieucuay.github.io/dafile/DaFile.apk?v=23002). Nếu đã có v22 hoặc 23.0.1, chọn **Cập nhật** khi mở APK để giữ dữ liệu. |
| Web trên Android | Mở liên kết bằng Chrome, bấm **⋮ → Thêm vào màn hình chính → Cài đặt** |
| iPhone | Mở liên kết bằng Safari, bấm **Chia sẻ → Thêm vào Màn hình chính** |
| Windows 10, 11 | Đóng ĐaFile rồi chạy [DaFile_Setup.exe v23 · 12,86 MB](https://tailieucuay.github.io/dafile/DaFile_Setup.exe?v=23) để dùng thư mục lưu của Windows và thêm **Mở bằng** cho KiCad. |

Bộ cài Windows chưa có chứng thư ký số nên Windows có thể hiện cảnh báo. Mã SHA-256 để đối chiếu nằm ở mục **Cài app → Thông tin xác minh** trên trang. Máy cần Microsoft Edge WebView2 Runtime, thường có sẵn trên Windows 10 và 11 đã cập nhật.

## Điểm mới trong v23 · 01/01/2027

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
- **Android** · ĐaFile kiểm tra chữ ký thông báo trước khi mời tải APK. Bản 23.0.2 cập nhật ngày phát hành trong **Lịch sử phiên bản**.
- **Windows** · Ứng dụng tự kiểm tra chữ ký gói dữ liệu. Khi nâng từ v22, hãy chạy bộ cài v23 một lần để cập nhật cả các tính năng tích hợp với Windows. Nếu lịch sử v23 còn ghi **Bản thử**, đóng ứng dụng rồi chạy lại bộ cài mới để nhận ngày phát hành.

## Giấy phép của các thư viện

ĐaFile dùng các thư viện mã nguồn mở, trong đó có [LibreDWG bản WebAssembly](https://github.com/mlightcad/libredwg-web) (GPL-3.0-or-later), Tesseract và mô hình tiếng Việt (Apache-2.0), PDF.js (Apache-2.0) và [occt-import-js](https://github.com/kovacsv/occt-import-js). Xem giấy phép trong phần Hướng dẫn và tệp `index.html`.
