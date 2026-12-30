# ĐaFile

Bộ công cụ PDF, Scan A4, Office và bản vẽ CAD chạy ngay trên máy. Tệp của bạn không được tải lên mạng. Dùng được khi không có mạng.

**Mở ứng dụng:** https://tailieucuay.github.io/dafile/

![Mã QR mở ĐaFile](qr.png)

## Cài đặt

| Thiết bị | Cách cài |
|---|---|
| Android | Mở liên kết bằng Chrome, bấm **⋮ → Thêm vào màn hình chính → Cài đặt** |
| iPhone | Mở liên kết bằng Safari, bấm **Chia sẻ → Thêm vào Màn hình chính** |
| Windows 10, 11 | Tải [DaFile_Setup.exe](https://tailieucuay.github.io/dafile/DaFile_Setup.exe) rồi bấm đúp để cài |

Bộ cài Windows chưa có chứng thư ký số nên Windows có thể hiện cảnh báo. Mã SHA-256 để đối chiếu nằm ở mục **Cài app → Thông tin xác minh** trên trang. Máy cần Microsoft Edge WebView2 Runtime, thường có sẵn trên Windows 10 và 11 đã cập nhật.

## Tính năng

- Gộp PDF, sắp xếp và xoay trang
- Scan ảnh chụp thành PDF A4, nhận dạng chữ tiếng Việt (OCR) rồi xuất Word
- Điền chữ, số liệu, hình lên PDF
- Đọc và sửa Word, Excel, PowerPoint; xuất PDF
- Xem DWG, DXF và xuất PDF theo khung hoặc theo vùng chọn
- Mở ZIP, RAR, hình ảnh, video

## Cập nhật

Ứng dụng tự kiểm tra bản mới khi có mạng và hỏi trước khi cập nhật. Bản Windows chỉ nhận gói có chữ ký hợp lệ.

## Giấy phép của các thư viện

ĐaFile dùng các thư viện mã nguồn mở, trong đó có LibreDWG bản WebAssembly (GPL-3.0-or-later, mã nguồn: https://github.com/mlightcad/libredwg-web), Tesseract và mô hình tiếng Việt (Apache-2.0), PDF.js (Apache-2.0). Toàn văn giấy phép nằm ở cuối tệp `index.html`.
