# CHANGELOG – Đà Wear

## v8 – Bản bàn giao (21/12/2026)

Release note của phiên bản bàn giao bài tập lớn A3.

**Thay đổi**
- Thêm bộ tài liệu bàn giao: `README.md` (8 mục), `CHANGELOG.md`, `docs/evidence-index.md`, `docs/AI_LOG.md`.
- Thêm wireframe màn hình rộng/hẹp và 16 ảnh chụp minh chứng trong `docs/images/`.
- Thêm kịch bản kiểm thử `tests/run_tests.py`.
- Sửa L1: khoảng cách giữa tiêu đề "Thông tin nhận hàng" và form ở giỏ hàng (`js/main.js`, `css/pages.css`).
- Sửa L2: nhãn ẩn ở trang Sản phẩm dùng lớp `.sr-only` thay cho style viết thẳng (`san-pham.html`, `css/style.css`).
- Sửa L3: trên điện thoại, ô lỗi đầu tiên của form không còn bị header dính che khi trang cuộn tới (`css/reset.css`, `scroll-padding-top`).
- Bỏ thư mục rỗng `docs/screenshots/`, ảnh minh chứng đặt ở `docs/images/` (viết thường).

**Đã kiểm tra**
- 21 phép thử ở 1366px, 768px, 375px trên Chrome: 21/21 đạt (xem `docs/evidence-index.md`).
- 34 liên kết nội bộ và ảnh không có lỗi 404; không có lỗi JavaScript trên console.

**Chưa kiểm tra**
- Safari trên iPhone thật, Firefox, trình đọc màn hình.
- Điểm Lighthouse.

**Giới hạn đã biết**
- Đơn hàng và tin nhắn không gửi đi đâu (website tĩnh, không có máy chủ).
- Mỗi sản phẩm có 1 ảnh, đổi màu không đổi ảnh.

## v7 – Website hoàn chỉnh trước bàn giao

- 6 trang: Trang chủ, Sản phẩm, Chi tiết sản phẩm, Giỏ hàng, Giới thiệu, Liên hệ.
- Dữ liệu 12 sản phẩm trong `js/products.js`, 4 danh mục, bảng size áo và quần.
- Lọc theo danh mục, tìm theo tên, sắp xếp theo giá; đọc `?cat=` từ liên kết danh mục.
- Giỏ hàng lưu bằng `localStorage`, phí vận chuyển 30.000đ cho đơn dưới 500.000đ.
- Kiểm tra form đặt hàng và form liên hệ bằng JavaScript, báo lỗi dưới từng ô.
- Bố cục responsive với 3 mốc 1000px, 860px, 560px; menu thu gọn ở màn hẹp.
