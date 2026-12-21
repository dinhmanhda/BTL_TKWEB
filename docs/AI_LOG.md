# AI_LOG – Khai báo sử dụng AI

- **Học phần:** FIT4014 – Thiết kế web và triển khai hệ thống phần mềm
- **Bài:** Bài tập lớn A3 – Website bán quần áo Đà Wear
- **Sinh viên:** Đinh Mạnh Đà – Mã SV `1771020119` – Lớp CNTT 17-10
- **Công cụ AI:** Claude (Anthropic)

## 1. Dùng AI để làm gì?

| # | Việc | AI hỗ trợ phần nào | Em giữ hoặc sửa gì | Em tự kiểm tra thế nào |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Tài liệu bàn giao | Soạn khung và nội dung `README.md`, `CHANGELOG.md`, `docs/evidence-index.md` từ mã nguồn website | Đối chiếu từng tính năng trong README với website thật; giữ đúng thông tin cá nhân, lớp | Mở từng liên kết trong README trên GitHub |
| 2 | Kiểm thử | Viết kịch bản `tests/run_tests.py` (Playwright) để bấm, gõ, đo và chụp 21 phép thử ở 3 kích thước màn hình | Xem từng ảnh chụp, đối chiếu kết quả với thao tác bằng tay trên trình duyệt | Tự thử lại các bước chính (lọc, thêm giỏ, đặt hàng) trên máy mình |
| 3 | Wireframe | Vẽ wireframe màn hình rộng/hẹp từ bố cục đã có (`docs/images/00-wireframe.png`) | So với giao diện thật, kiểm tra vùng và mã R1–R6 đúng chỗ | So wireframe với ảnh chụp 1366px và 375px |
| 4 | Sửa giao diện | Phát hiện và gợi ý sửa 3 lỗi nhỏ (L1 khoảng cách tiêu đề giỏ hàng, L2 nhãn ẩn trang Sản phẩm, L3 ô lỗi bị header che trên điện thoại) | Chấp nhận cách sửa bằng lớp CSS thay cho style viết thẳng | Xem ảnh trước/sau, chạy lại toàn bộ phép thử |
| 5 | Báo cáo | Soạn bản nháp báo cáo Word theo mẫu FIT4014_A3 | Đọc lại, sửa câu chữ, chèn ảnh triển khai GitHub Pages do em tự chụp | Đối chiếu số liệu trong báo cáo với evidence-index |

## 2. Phần em tự làm

- Chọn đề tài cửa hàng quần áo "Đà Wear", nội dung sản phẩm, giá, chính sách.
- Viết mã 6 trang HTML, 4 tệp CSS và 2 tệp JavaScript của website (phiên bản v7).
- Đưa mã lên GitHub, bật GitHub Pages, gắn tag và chụp ảnh triển khai.
- Đọc hiểu toàn bộ mã nguồn và tài liệu trước khi nộp; chịu trách nhiệm về nội dung bàn giao.

> Ghi chú cho sinh viên trước khi nộp: nếu khi viết mã website (v7) em có dùng AI, hãy thêm một dòng vào bảng trên ghi rõ công cụ và phần được hỗ trợ.

## 3. Cam kết

Các phép thử và ảnh minh chứng là kết quả chạy thật trên website. Những gì chưa thử được ghi "Chưa kiểm tra" trong README và evidence-index.
