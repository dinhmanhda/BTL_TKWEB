# Bảng minh chứng (evidence index) – Đà Wear

Mỗi dòng: **tuyên bố → phép thử → kết quả thật → minh chứng mở được**.
Phiên bản được kiểm tra: tag `v8` · Website: https://dinhmanhda.github.io/BTL_TKWEB/

## 1. Cách đã thử

- **Ngày thử:** 21/12/2026.
- **Môi trường:** Google Chrome (chế độ không giao diện, điều khiển bằng Playwright), máy chủ cục bộ `python -m http.server`, 3 kích thước: 1366×900 (máy tính), 768×1024 (máy tính bảng), 375×812 (điện thoại).
- **Kịch bản:** [`tests/run_tests.py`](../tests/run_tests.py). Chạy lại: `python tests/run_tests.py http://localhost:8000 docs/images` (cần `pip install playwright`). Kịch bản tự bấm, gõ, đo và chụp ảnh; kết quả cột "Thực tế" là giá trị đọc được từ trang, không phải ghi tay.
- Font Google Fonts bị chặn trong môi trường thử nên ảnh chụp dùng font dự phòng; bố cục và chức năng không đổi.

## 2. Phép thử chức năng và responsive

| Mã | Yêu cầu | Bước thử / điều kiện | Mong đợi | Thực tế | Kết luận | Minh chứng |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| T01 | R1 | Mở index.html ở 1366px | Menu ngang hiện đủ 4 mục, không có nút Menu | Menu hiện=True, nút Menu hiện=False | Đạt | [01-home-desktop.png](images/01-home-desktop.png) |
| T02 | R2 | Trang chủ 1366px: đếm sản phẩm nổi bật | Hiện 8 thẻ sản phẩm có ảnh, tên, giá | Hiện 8 thẻ sản phẩm | Đạt | [01-home-desktop.png](images/01-home-desktop.png) |
| T03 | R1 | Mở 6 trang, thử mọi liên kết nội bộ và ảnh | Mọi liên kết nội bộ và ảnh trả về 200, không có lỗi 404 | Đã thử 34 liên kết và ảnh khác nhau, lỗi: không có | Đạt | Ghi kết quả (không cần ảnh) |
| T04 | R3 | san-pham.html: bấm chip 'Áo khoác' | Chỉ còn sản phẩm thuộc Áo khoác, nút được bấm đổi trạng thái | Từ 12 còn 3 sản phẩm, danh mục: ['Áo khoác'] | Đạt | [03-loc-ao-khoac.png](images/03-loc-ao-khoac.png) |
| T05 | R3 | Gõ 'sơ mi' vào ô tìm kiếm | Chỉ hiện sản phẩm có chữ 'sơ mi' trong tên | Hiện 2: ['Sơ mi Oxford dài tay', 'Sơ mi dài tay màu be'] | Đạt | Ghi kết quả (không cần ảnh) |
| T06 | R3 | Gõ 'xyzabc' rồi bấm 'Xóa bộ lọc' | Hiện thông báo không có kết quả; xóa lọc hiện lại toàn bộ | Thông báo trống hiện=True; sau khi xóa còn 12/12 | Đạt | [04-tim-khong-thay.png](images/04-tim-khong-thay.png) |
| T07 | R3 | Chọn sắp xếp 'Giá thấp đến cao' | Giá tăng dần | Giá đầu 189,000đ, cuối 599,000đ | Đạt | Ghi kết quả (không cần ảnh) |
| T08 | R3 | Mở san-pham.html?cat=quan-vay (từ ô danh mục trang chủ) | Tự chọn sẵn danh mục Quần và váy | aria-pressed của chip Quần và váy = true | Đạt | Ghi kết quả (không cần ảnh) |
| T09 | R4 | Chi tiết áo thun oversize: chọn Đen, size L, số lượng 3, bấm Thêm vào giỏ | Báo đã thêm đúng màu/size/số lượng; số trên biểu tượng giỏ thành 3; có bảng size | Thông báo: 'Đã thêm 3 x Áo thun oversize cổ tròn (Đen, size L) vào giỏ hàng.'; số trên giỏ = 3; bảng size hiện=True | Đạt | [05-chi-tiet-them-gio.png](images/05-chi-tiet-them-gio.png) |
| T10 | R4 | Mở chi-tiet-san-pham.html?id=khong-co (mã sai) | Hiện thông báo không tìm thấy, có nút quay lại | Thông báo không tìm thấy hiện=True | Đạt | Ghi kết quả (không cần ảnh) |
| T11 | R5 | Tải lại trang, mở gio-hang.html | Giỏ còn sản phẩm đã thêm (lưu localStorage), tính tạm tính và phí ship | 1 dòng; tóm tắt: Đơn hàng Tạm tính 687.000đ Vận chuyển Miễn phí Tổng cộng 687.000đ Miễn phí vận chuyển cho đơn từ 500.000đ. | Đạt | [06-gio-hang.png](images/06-gio-hang.png) |
| T12 | R5 | Bấm '-' hai lần (3 còn 1 áo 229.000đ) | Đơn dưới 500.000đ thì cộng phí vận chuyển 30.000đ | Đơn hàng Tạm tính 229.000đ Vận chuyển 30.000đ Tổng cộng 259.000đ Miễn phí vận chuyển cho đơn từ 500.000đ. | Đạt | Ghi kết quả (không cần ảnh) |
| T13 | R5 | Bấm 'Đặt hàng' khi để trống form | Hiện lỗi dưới từng ô, không đặt hàng | 3 lỗi: ['Nhập họ và tên (ít nhất 2 ký tự).', 'Nhập số điện thoại gồm 10 chữ số, bắt đầu bằng 0.', 'Nhập địa chỉ đầy đủ (số nhà, đường, quận/huyện).'] | Đạt | [07-dat-hang-loi.png](images/07-dat-hang-loi.png) |
| T14 | R5 | Nhập SĐT '09876' rồi sửa thành '0987654321', bấm Đặt hàng | SĐT sai báo lỗi; SĐT đúng hiện mã đơn và tổng tiền, giỏ về 0 | Lỗi SĐT: 'Nhập số điện thoại gồm 10 chữ số, bắt đầu bằng 0.'; sau khi sửa: 'Đã ghi nhận đơn DWMXXIM9BL'; số trên giỏ = 0 | Đạt | [08-dat-hang-thanh-cong.png](images/08-dat-hang-thanh-cong.png) |
| T15 | R6 | lien-he.html: email 'lan@abc', nội dung 'ngắn'; rồi sửa lại đúng | Báo lỗi email và nội dung; khi đúng hiện thông báo hợp lệ | Lỗi: ['Nhập email đúng dạng ten@vidu.com.', 'Nhập nội dung ít nhất 10 ký tự.']; sau khi sửa: 'Đã kiểm tra hợp lệ. Biểu mẫu demo nên nội dung chưa được gửi đi.' | Đạt | [09-lien-he-loi.png](images/09-lien-he-loi.png) |
| T16 | R6 | Bấm mục 'Vận chuyển' trong Chính sách | Mục mở ra hiện nội dung | Thuộc tính open = True | Đạt | Ghi kết quả (không cần ảnh) |
| T17 | R1 | Màn hình 375px: bấm nút 'Menu' rồi bấm lại | Menu ẩn sẵn, bấm thì mở dọc (aria-expanded=true), bấm lại thì đóng; không cuộn ngang | ẩn sẵn=True, sau khi bấm hiện=True aria-expanded=true, bấm lại đóng=True, scrollWidth=375px | Đạt | [02b-menu-mobile-mo.png](images/02b-menu-mobile-mo.png) |
| T18 | R2 | Mở 6 trang ở 375px, đo chiều rộng cuộn; đếm cột lưới sản phẩm | Không trang nào rộng quá 375px; lưới sản phẩm còn 2 cột | scrollWidth: {'index.html': 375, 'san-pham.html': 375, 'chi-tiet-san-pham.html?id=hoodie-xam': 375, 'gio-hang.html': 375, 'gioi-thieu.html': 375, 'lien-he.html': 375}; số cột = 2 | Đạt | [10-san-pham-mobile.png](images/10-san-pham-mobile.png) |
| T19 | R5 | 375px: giỏ có hàng, bấm 'Đặt hàng' khi để trống form | Con trỏ về ô 'Họ và tên'; nhãn và ô nằm dưới header dính, không bị che | Ô đang focus = #ten; đáy header = 73px, đỉnh nhãn 'Họ và tên' = 402px | Đạt | [15-loi-o-bi-che-sau.png](images/15-loi-o-bi-che-sau.png) |
| T20 | R2 | Trang chủ ở 768px | Ô danh mục còn 2 cột, nút Menu hiện | Số cột danh mục = 2, nút Menu hiện=True | Đạt | [11-home-tablet.png](images/11-home-tablet.png) |
| T21 | KT | Theo dõi lỗi JavaScript trên console khi chạy toàn bộ phép thử | Không có lỗi JS | Lỗi: không có | Đạt | Ghi kết quả (không cần ảnh) |

**Tổng: 21/21 đạt.** Ảnh bổ sung: [02-home-mobile.png](images/02-home-mobile.png), [04-tim-khong-thay.png](images/04-tim-khong-thay.png), [07-dat-hang-loi.png](images/07-dat-hang-loi.png), [08-dat-hang-thanh-cong.png](images/08-dat-hang-thanh-cong.png), [10-san-pham-mobile.png](images/10-san-pham-mobile.png).

## 3. Lỗi tìm thấy → sửa → thử lại

| # | Lỗi thực tế | Tệp đã sửa | Thử lại | Kết quả | Minh chứng |
| :--- | :--- | :--- | :--- | :--- | :--- |
| L1 | Ở giỏ hàng, tiêu đề "Thông tin nhận hàng" dính sát nhãn "Họ và tên" (khoảng cách chỉ vài px), trông như cùng một khối. Tiêu đề dùng `style="margin-top:2rem"` viết thẳng trong JS. | `js/main.js`, `css/pages.css` (thêm lớp `.form-title{margin:2rem 0 1rem}`) | Mở giỏ hàng ở 375px, chụp lại cùng vùng | Có khoảng trống rõ giữa tiêu đề và ô đầu tiên | [Trước](images/12-loi-tieu-de-truoc.png) · [Sau](images/13-loi-tieu-de-sau.png) |
| L2 | Ở trang Sản phẩm, nhãn ẩn của ô tìm kiếm và ô sắp xếp dùng `style="position:absolute;left:-999px"` viết thẳng trong HTML và một lớp `visually-label` không có trong CSS. | `san-pham.html`, `css/style.css` (thêm lớp `.sr-only` chuẩn) | Chạy lại toàn bộ phép thử; kiểm tra nhãn vẫn gắn đúng `for=` | Nhãn không hiện ra giao diện nhưng vẫn gắn đúng ô; toàn bộ phép thử đạt | Commit "Sửa: dùng lớp .sr-only…" |
| L3 | Ở điện thoại 375px, khi bấm "Đặt hàng" với form trống, trang cuộn tới ô "Họ và tên" để focus nhưng ô này nằm dưới header dính (`position: sticky`) nên bị che hoàn toàn: đỉnh nhãn ở −45px, đáy header ở 73px. Phát hiện khi xem ảnh chụp 07. | `css/reset.css` (thêm `scroll-padding-top:6.5rem` cho `html`) | Cùng bước trên 375px, đo vị trí nhãn so với header (phép thử T19) | Nhãn ở 402px, dưới header 73px; ô đang focus là `#ten`; 21/21 đạt | [Trước](images/14-loi-o-bi-che-truoc.png) · [Sau](images/15-loi-o-bi-che-sau.png) |

**Chưa sửa (ghi nhận là giới hạn):** khi chọn màu khác, ảnh sản phẩm và ảnh trong giỏ vẫn là ảnh màu đầu tiên, vì mỗi sản phẩm mới có 1 ảnh.

## 4. Triển khai trên GitHub Pages

| Hạng mục | Cách kiểm tra | Trạng thái |
| :--- | :--- | :--- |
| Repository công khai, có tag `v8` | Mở https://github.com/dinhmanhda/BTL_TKWEB/tags | Chưa kiểm tra – cập nhật sau khi đẩy |
| Pages bật từ nhánh `main`, thư mục gốc | Settings → Pages hiện "Your site is live at …" | Chưa kiểm tra – cập nhật sau khi đẩy |
| Lần triển khai khớp commit của tag `v8` | Tab Actions → "pages build and deployment" → so mã commit với `git rev-parse v8` | Chưa kiểm tra – cập nhật sau khi đẩy |
| Website chạy trên URL Pages | Mở URL ở cửa sổ ẩn danh, bấm qua 6 trang | Chưa kiểm tra – cập nhật sau khi đẩy |

## 5. Phiếu rà soát bàn giao

| Hạng mục | Đã có | Còn thiếu | Chưa kiểm tra |
| :--- | :--- | :--- | :--- |
| README | 8 mục theo hướng dẫn | – | – |
| Repository | Cấu trúc `css/`, `js/`, `assets/`, `docs/`, tên tệp viết thường | – | – |
| URL Pages | Link ghi trong README | – | Chạy trên Pages (mục 4) |
| CHANGELOG | v7, v8 (release note) | – | – |
| Evidence index | Tệp này, 21 phép thử + 3 lỗi đã sửa | – | Safari/iPhone thật, Firefox |
| AI_LOG | [AI_LOG.md](AI_LOG.md) | – | – |
| Quyền riêng tư | Không có mật khẩu, token, email cá nhân; số điện thoại cửa hàng là số giả `0900 000 000` | – | – |
