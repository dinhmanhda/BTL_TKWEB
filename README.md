# Đà Wear – Website bán quần áo (Bài tập lớn A3)

> Học phần **FIT4014 – Thiết kế web và triển khai hệ thống phần mềm** · Trường Đại học Đại Nam · Khoa Công nghệ Thông tin

| Hạng mục | Nội dung |
| :--- | :--- |
| Sinh viên | Đinh Mạnh Đà |
| Mã sinh viên | `1771020119` |
| Lớp / Ngành | CNTT 17-10 – Công nghệ Thông tin |
| Giảng viên | ThS. Lê Thái Bảo |
| Học kỳ / Năm học | Học kỳ 1 – Năm học 2026–2027 |

## Liên kết nhanh

- **Website (GitHub Pages):** https://dinhmanhda.github.io/BTL_TKWEB/
- **Repository:** https://github.com/dinhmanhda/BTL_TKWEB
- **Phiên bản bàn giao:** tag `v8` (xem [CHANGELOG.md](CHANGELOG.md))
- **Bảng minh chứng:** [docs/evidence-index.md](docs/evidence-index.md)
- **Khai báo AI:** [docs/AI_LOG.md](docs/AI_LOG.md)

---

## 1. Sản phẩm này là gì?

**Đà Wear** là website tĩnh của một cửa hàng quần áo mặc hằng ngày (áo thun, sơ mi, áo khoác, quần và váy) cho bạn trẻ.
Người xem có thể xem sản phẩm theo danh mục, tìm và sắp xếp theo giá, xem chi tiết kèm bảng size, thêm vào giỏ hàng và điền thông tin đặt hàng thử.

- **Người xem chính:** sinh viên và người đi làm trẻ (18–30 tuổi) mua quần áo cơ bản, chủ yếu xem bằng điện thoại.
- **Công nghệ:** HTML5 ngữ nghĩa, CSS3 (biến CSS, Grid, Flexbox, media query), JavaScript thuần (không thư viện, không framework). Không có máy chủ: dữ liệu sản phẩm nằm trong `js/products.js`, giỏ hàng lưu bằng `localStorage` của trình duyệt.
- **Cửa hàng, sản phẩm, giá và nhận xét khách hàng là nội dung minh họa cho bài tập**, không phải cửa hàng thật.

## 2. Demo

Mở https://dinhmanhda.github.io/BTL_TKWEB/ rồi thử theo thứ tự:

1. Trang chủ → bấm ô **Áo khoác** trong "Mua theo danh mục" (mở trang Sản phẩm đã lọc sẵn).
2. Trang Sản phẩm → bấm chip **Áo thun**, gõ "sơ mi" vào ô tìm, chọn **Giá thấp đến cao**.
3. Bấm một sản phẩm → chọn màu, size, số lượng → **Thêm vào giỏ hàng** (số trên biểu tượng giỏ tăng).
4. Mở **Giỏ hàng** → bấm `+`/`-`, xem phí vận chuyển đổi khi đơn dưới 500.000đ → bấm **Đặt hàng** khi để trống để xem báo lỗi.
5. Thu nhỏ cửa sổ dưới 860px (hoặc mở trên điện thoại) → bấm nút **Menu**.

![Trang chủ trên máy tính](docs/images/01-home-desktop.png)

| Điện thoại 375px – menu mở | Lọc Áo khoác |
| :---: | :---: |
| <img src="docs/images/02b-menu-mobile-mo.png" width="260" alt="Menu mở trên điện thoại"> | <img src="docs/images/03-loc-ao-khoac.png" width="420" alt="Trang sản phẩm lọc áo khoác"> |

## 3. Tính năng hiện có

| Mã | Người xem cần làm gì | Trang | Trạng thái |
| :--- | :--- | :--- | :--- |
| R1 | Đi qua lại giữa các trang trên máy tính và điện thoại | Tất cả (header, footer) | Đã kiểm tra |
| R2 | Xem nhanh danh mục và sản phẩm nổi bật, bố cục không vỡ ở 375–1366px | `index.html` | Đã kiểm tra |
| R3 | Lọc theo danh mục, tìm theo tên, sắp xếp theo giá | `san-pham.html` | Đã kiểm tra |
| R4 | Xem chi tiết, chọn màu/size/số lượng, xem bảng size, thêm vào giỏ | `chi-tiet-san-pham.html?id=...` | Đã kiểm tra |
| R5 | Sửa số lượng, xóa, xem tạm tính + phí ship, điền form đặt hàng có báo lỗi | `gio-hang.html` | Đã kiểm tra |
| R6 | Đọc chính sách, gửi form liên hệ có báo lỗi | `lien-he.html` | Đã kiểm tra |

Ngoài ra: trang `gioi-thieu.html`, liên kết "Bỏ qua điều hướng" cho bàn phím, ảnh có `width/height` để không giật trang, `loading="lazy"` cho ảnh dưới màn hình đầu.

## 4. Cách mở hoặc chạy thử

**Cách 1 – xem trực tuyến:** mở https://dinhmanhda.github.io/BTL_TKWEB/

**Cách 2 – chạy trên máy:**

```bash
git clone https://github.com/dinhmanhda/BTL_TKWEB.git
cd BTL_TKWEB
python -m http.server 8000      # hoặc dùng Live Server trong VS Code
# mở http://localhost:8000
```

Có thể mở thẳng `index.html` bằng trình duyệt, nhưng nên dùng máy chủ cục bộ như trên để `localStorage` và tham số `?id=`, `?cat=` hoạt động giống trên GitHub Pages.
Cần bật JavaScript; nếu tắt, các trang có danh sách sản phẩm sẽ hiện thông báo `<noscript>`.

## 5. Cấu trúc thư mục

```text
BTL_TKWEB/
├── index.html                 # Trang chủ
├── san-pham.html              # Danh sách sản phẩm: lọc, tìm, sắp xếp
├── chi-tiet-san-pham.html     # Chi tiết sản phẩm (?id=...)
├── gio-hang.html              # Giỏ hàng + form đặt hàng
├── gioi-thieu.html            # Giới thiệu cửa hàng
├── lien-he.html               # Liên hệ, chính sách, form liên hệ
├── css/
│   ├── reset.css              # Reset + biến thiết kế (:root: màu, font, bo góc)
│   ├── style.css              # Thành phần chung: header, footer, nút, thẻ sản phẩm
│   ├── pages.css              # Bố cục riêng từng trang
│   └── responsive.css         # Media query: 1000px, 860px, 560px
├── js/
│   ├── products.js            # Dữ liệu 12 sản phẩm, danh mục, size
│   └── main.js                # Menu, lọc/tìm/sắp xếp, chi tiết, giỏ hàng, kiểm tra form
├── assets/images/
│   ├── products/              # 12 ảnh sản phẩm 800x1000 (tên tệp = mã sản phẩm)
│   └── icons/                 # favicon.svg, avatar.png
├── docs/
│   ├── evidence-index.md      # Bảng minh chứng: yêu cầu → phép thử → kết quả → ảnh
│   ├── AI_LOG.md              # Khai báo sử dụng AI
│   └── images/                # Wireframe và ảnh chụp minh chứng
├── CHANGELOG.md               # Lịch sử phiên bản, mục v8 là release note
└── README.md
```

Tên tệp và thư mục đều viết thường, không dấu, không khoảng trắng, vì GitHub Pages phân biệt chữ hoa/thường (`Images/` khác `images/`).

**Hệ thống thiết kế** (`css/reset.css`): xanh denim đậm `#14213D` cho chữ và footer, xanh denim `#2F4B7C` cho liên kết, vàng "đường chỉ may" `#E0A526` là điểm nhấn duy nhất (nút chính, viền đứt nét); font Archivo cho tiêu đề và Be Vietnam Pro cho nội dung (Google Fonts, có font dự phòng).

## 6. Đã kiểm tra

Chạy thật 21 phép thử trên Google Chrome ở 3 kích thước (1366px, 768px, 375px), ngày 21/12/2026, kết quả **21/21 đạt** (sau khi sửa 3 lỗi giao diện tìm thấy trong lúc thử). Chi tiết từng bước, kết quả và ảnh: [docs/evidence-index.md](docs/evidence-index.md). Tóm tắt:

- Menu ngang ở màn rộng; nút **Menu** mở/đóng menu dọc ở 375px, `aria-expanded` đổi đúng.
- 34 liên kết nội bộ và ảnh trên 6 trang đều trả về 200, không có 404.
- Không trang nào bị cuộn ngang ở 375px; lưới sản phẩm còn 2 cột.
- Lọc, tìm, sắp xếp, trạng thái "không có kết quả" và nút "Xóa bộ lọc" chạy đúng.
- Giỏ hàng còn nguyên sau khi tải lại trang; phí vận chuyển 30.000đ khi đơn dưới 500.000đ, miễn phí từ 500.000đ.
- Form đặt hàng và form liên hệ báo lỗi dưới từng ô; số điện thoại phải đủ 10 số bắt đầu bằng 0; trên điện thoại, ô lỗi đầu tiên hiện rõ dưới header.
- Không có lỗi JavaScript trên console.

## 7. Giới hạn / Chưa kiểm tra

- **Không có máy chủ:** đơn hàng và tin nhắn liên hệ chỉ được kiểm tra hợp lệ rồi hiện thông báo, không gửi đi đâu.
- **Mỗi sản phẩm chỉ có 1 ảnh:** khi chọn màu khác (ví dụ áo thun màu Đen), ảnh vẫn là ảnh màu đầu tiên, kể cả trong giỏ hàng.
- **Giỏ hàng lưu theo trình duyệt** (`localStorage`): đổi máy hoặc xóa dữ liệu trình duyệt thì giỏ trống.
- **Cần JavaScript** để hiện danh sách sản phẩm, chi tiết và giỏ hàng.
- **Chưa kiểm tra:** Safari/iPhone thật, Firefox, trình đọc màn hình; chưa đo điểm Lighthouse.
- Nhận xét khách hàng ở trang chủ là nội dung minh họa (đã ghi rõ trên trang).

## 8. Nguồn và khai báo AI

- Font: [Archivo](https://fonts.google.com/specimen/Archivo) và [Be Vietnam Pro](https://fonts.google.com/specimen/Be+Vietnam+Pro) – Google Fonts, giấy phép SIL Open Font License.
- Biểu tượng (giỏ hàng, xe giao hàng, khiên...) vẽ bằng SVG trực tiếp trong HTML; `favicon.svg` tự vẽ.
- Ảnh sản phẩm trong `assets/images/products/`: ảnh minh họa dùng cho bài tập, không dùng vào mục đích thương mại.
- Có sử dụng AI (Claude) để viết tài liệu bàn giao, viết kịch bản kiểm thử tự động, vẽ wireframe và gợi ý 3 chỗ sửa giao diện. Chi tiết và phần sinh viên tự làm: [docs/AI_LOG.md](docs/AI_LOG.md).
- Repository không chứa mật khẩu, token, email hay thông tin cá nhân ngoài họ tên, mã sinh viên và lớp.
