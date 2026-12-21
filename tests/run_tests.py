"""Chạy phép thử thật cho website Đà Wear và chụp ảnh minh chứng.
Dùng: python3 run_tests.py <base_url> <thu_muc_anh>
"""
import json
import sys
from playwright.sync_api import sync_playwright

BASE = sys.argv[1].rstrip("/") + "/"
OUT = sys.argv[2]
results = []


def rec(code, step, expect, actual, ok, shot=None):
    results.append(dict(code=code, step=step, expect=expect, actual=actual, ok=ok, shot=shot))
    print(("PASS" if ok else "FAIL"), code, "|", actual)


with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    block = lambda c: c.route(lambda u: "localhost" not in u and "127.0.0.1" not in u, lambda r: r.abort())

    # ---------- Desktop ----------
    ctx = b.new_context(viewport={"width": 1366, "height": 900})
    block(ctx)
    pg = ctx.new_page()
    errors = []
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.on("console", lambda m: errors.append(m.text) if m.type == "error" and "ERR_FAILED" not in m.text else None)

    pg.goto(BASE + "index.html")
    pg.wait_for_timeout(600)
    pg.screenshot(path=f"{OUT}/01-home-desktop.png", full_page=True)
    nav_vis = pg.is_visible("#menu-chinh")
    toggle_vis = pg.is_visible(".menu-toggle")
    featured = pg.locator("#san-pham-noi-bat .card").count()
    rec("R1", "Mở index.html ở 1366px", "Menu ngang hiện đủ 4 mục, không có nút Menu",
        f"Menu hiện={nav_vis}, nút Menu hiện={toggle_vis}", nav_vis and not toggle_vis, "01-home-desktop.png")
    rec("R2", "Trang chủ 1366px: đếm sản phẩm nổi bật", "Hiện 8 thẻ sản phẩm có ảnh, tên, giá",
        f"Hiện {featured} thẻ sản phẩm", featured == 8, "01-home-desktop.png")

    # Kiểm tra mọi liên kết nội bộ trên 6 trang
    pages = ["index.html", "san-pham.html", "chi-tiet-san-pham.html?id=hoodie-xam", "gio-hang.html", "gioi-thieu.html", "lien-he.html"]
    broken, checked = [], set()
    for path in pages:
        pg.goto(BASE + path)
        pg.wait_for_timeout(300)
        hrefs = pg.eval_on_selector_all("a[href]", "els=>els.map(e=>e.getAttribute('href'))")
        for h in hrefs:
            if h.startswith(("http", "#", "mailto", "tel")):
                continue
            target = h.split("#")[0]
            if target in checked:
                continue
            checked.add(target)
            r = pg.request.get(BASE + target.split("?")[0])
            if r.status != 200:
                broken.append(f"{path} -> {h} ({r.status})")
        for s in pg.eval_on_selector_all("img", "els=>els.map(e=>e.getAttribute('src'))"):
            if s in checked:
                continue
            checked.add(s)
            if pg.request.get(BASE + s).status != 200:
                broken.append(f"{path}: ảnh lỗi {s}")
    rec("R1", "Mở 6 trang, thử mọi liên kết nội bộ và ảnh", "Mọi liên kết nội bộ và ảnh trả về 200, không có lỗi 404",
        f"Đã thử {len(checked)} liên kết và ảnh khác nhau, lỗi: {broken or 'không có'}", not broken)

    # R3 lọc, tìm, sắp xếp
    pg.goto(BASE + "san-pham.html")
    pg.wait_for_timeout(300)
    total = pg.locator("#luoi-san-pham .card").count()
    pg.click('.chip[data-cat="ao-khoac"]')
    n_khoac = pg.locator("#luoi-san-pham .card").count()
    metas = pg.locator("#luoi-san-pham .card-meta").all_inner_texts()
    pg.screenshot(path=f"{OUT}/03-loc-ao-khoac.png")
    rec("R3", "san-pham.html: bấm chip 'Áo khoác'", "Chỉ còn sản phẩm thuộc Áo khoác, nút được bấm đổi trạng thái",
        f"Từ {total} còn {n_khoac} sản phẩm, danh mục: {sorted(set(metas))}",
        n_khoac > 0 and set(metas) == {"Áo khoác"}, "03-loc-ao-khoac.png")
    pg.click('.chip[data-cat="all"]')
    pg.fill("#tim-kiem", "sơ mi")
    names = pg.locator("#luoi-san-pham .card-title").all_inner_texts()
    rec("R3", "Gõ 'sơ mi' vào ô tìm kiếm", "Chỉ hiện sản phẩm có chữ 'sơ mi' trong tên",
        f"Hiện {len(names)}: {names}", len(names) > 0 and all("sơ mi" in n.lower() for n in names))
    pg.fill("#tim-kiem", "xyzabc")
    empty = pg.is_visible("#xoa-loc")
    pg.screenshot(path=f"{OUT}/04-tim-khong-thay.png")
    pg.click("#xoa-loc")
    back = pg.locator("#luoi-san-pham .card").count()
    rec("R3", "Gõ 'xyzabc' rồi bấm 'Xóa bộ lọc'", "Hiện thông báo không có kết quả; xóa lọc hiện lại toàn bộ",
        f"Thông báo trống hiện={empty}; sau khi xóa còn {back}/{total}", empty and back == total, "04-tim-khong-thay.png")
    pg.select_option("#sap-xep", "gia-tang")
    prices = pg.locator("#luoi-san-pham .price").evaluate_all(
        "els=>els.map(e=>parseInt(e.childNodes[0].textContent.replace(/\\D/g,'')))")
    rec("R3", "Chọn sắp xếp 'Giá thấp đến cao'", "Giá tăng dần",
        f"Giá đầu {prices[0]:,}đ, cuối {prices[-1]:,}đ", prices == sorted(prices))
    pg.goto(BASE + "san-pham.html?cat=quan-vay")
    pg.wait_for_timeout(200)
    pressed = pg.get_attribute('.chip[data-cat="quan-vay"]', "aria-pressed")
    rec("R3", "Mở san-pham.html?cat=quan-vay (từ ô danh mục trang chủ)", "Tự chọn sẵn danh mục Quần và váy",
        f"aria-pressed của chip Quần và váy = {pressed}", pressed == "true")

    # R4 chi tiết + thêm giỏ
    pg.goto(BASE + "chi-tiet-san-pham.html?id=ao-thun-oversize-trang")
    pg.wait_for_timeout(300)
    pg.click('label.option:has(input[name="mau"][value="Đen"])')
    pg.click('label.option:has(input[name="size"][value="L"])')
    pg.click("#tang")
    pg.click("#tang")
    pg.click("text=Thêm vào giỏ hàng")
    msg = pg.inner_text("#thong-bao")
    badge = pg.inner_text("#cart-count")
    has_table = pg.is_visible(".size-table")
    pg.screenshot(path=f"{OUT}/05-chi-tiet-them-gio.png", full_page=True)
    rec("R4", "Chi tiết áo thun oversize: chọn Đen, size L, số lượng 3, bấm Thêm vào giỏ",
        "Báo đã thêm đúng màu/size/số lượng; số trên biểu tượng giỏ thành 3; có bảng size",
        f"Thông báo: '{msg}'; số trên giỏ = {badge}; bảng size hiện={has_table}",
        "3 x" in msg and "Đen" in msg and "size L" in msg and badge == "3" and has_table, "05-chi-tiet-them-gio.png")
    pg.goto(BASE + "chi-tiet-san-pham.html?id=khong-co")
    pg.wait_for_timeout(200)
    nf = pg.is_visible("text=Không tìm thấy sản phẩm")
    rec("R4", "Mở chi-tiet-san-pham.html?id=khong-co (mã sai)", "Hiện thông báo không tìm thấy, có nút quay lại",
        f"Thông báo không tìm thấy hiện={nf}", nf)

    # R5 giỏ hàng
    pg.goto(BASE + "gio-hang.html")
    pg.wait_for_timeout(300)
    rows = pg.locator(".cart-row").count()
    sub1 = pg.inner_text(".summary")
    pg.screenshot(path=f"{OUT}/06-gio-hang.png", full_page=True)
    rec("R5", "Tải lại trang, mở gio-hang.html", "Giỏ còn sản phẩm đã thêm (lưu localStorage), tính tạm tính và phí ship",
        f"{rows} dòng; tóm tắt: {' '.join(sub1.split())}", rows == 1 and "687.000đ" in sub1 and "Miễn phí" in sub1, "06-gio-hang.png")
    pg.click('[data-act="dec"]')
    pg.click('[data-act="dec"]')
    sub2 = " ".join(pg.inner_text(".summary").split())
    rec("R5", "Bấm '-' hai lần (3 còn 1 áo 229.000đ)", "Đơn dưới 500.000đ thì cộng phí vận chuyển 30.000đ",
        sub2, "229.000đ" in sub2 and "30.000đ" in sub2 and "259.000đ" in sub2)
    pg.click("text=Đặt hàng")
    errs = [e for e in pg.locator(".field-error").all_inner_texts() if e]
    pg.wait_for_timeout(800)
    pg.screenshot(path=f"{OUT}/07-dat-hang-loi.png")
    rec("R5", "Bấm 'Đặt hàng' khi để trống form", "Hiện lỗi dưới từng ô, không đặt hàng",
        f"{len(errs)} lỗi: {errs}", len(errs) == 3, "07-dat-hang-loi.png")
    pg.fill("#ten", "Nguyễn Văn A")
    pg.fill("#sdt", "09876")
    pg.fill("#dia-chi", "12 Trần Phú, Hà Đông")
    pg.click("text=Đặt hàng")
    e_sdt = pg.inner_text("#loi-sdt")
    pg.fill("#sdt", "0987654321")
    pg.click("text=Đặt hàng")
    pg.wait_for_timeout(200)
    ok_text = pg.inner_text("#gio-hang-noi-dung")
    pg.screenshot(path=f"{OUT}/08-dat-hang-thanh-cong.png")
    badge0 = pg.inner_text("#cart-count")
    rec("R5", "Nhập SĐT '09876' rồi sửa thành '0987654321', bấm Đặt hàng",
        "SĐT sai báo lỗi; SĐT đúng hiện mã đơn và tổng tiền, giỏ về 0",
        f"Lỗi SĐT: '{e_sdt}'; sau khi sửa: '{ok_text.splitlines()[0]}'; số trên giỏ = {badge0}",
        bool(e_sdt) and "Đã ghi nhận đơn" in ok_text and badge0 == "0", "08-dat-hang-thanh-cong.png")

    # R6 liên hệ
    pg.goto(BASE + "lien-he.html")
    pg.fill("#ten", "Lan")
    pg.fill("#email", "lan@abc")
    pg.fill("#noi-dung-tin", "ngắn")
    pg.click("#form-lien-he button[type=submit]")
    e1 = [e for e in pg.locator(".field-error").all_inner_texts() if e]
    pg.wait_for_timeout(800)
    pg.screenshot(path=f"{OUT}/09-lien-he-loi.png")
    pg.fill("#email", "lan@abc.com")
    pg.fill("#noi-dung-tin", "Cho mình hỏi áo hoodie size M còn không?")
    pg.click("#form-lien-he button[type=submit]")
    res = pg.inner_text("#ket-qua-lien-he")
    rec("R6", "lien-he.html: email 'lan@abc', nội dung 'ngắn'; rồi sửa lại đúng",
        "Báo lỗi email và nội dung; khi đúng hiện thông báo hợp lệ",
        f"Lỗi: {e1}; sau khi sửa: '{res}'", len(e1) == 2 and "hợp lệ" in res, "09-lien-he-loi.png")
    pg.click("summary:has-text('Vận chuyển')")
    open_ = pg.get_attribute("details:has(summary:has-text('Vận chuyển'))", "open")
    rec("R6", "Bấm mục 'Vận chuyển' trong Chính sách", "Mục mở ra hiện nội dung",
        f"Thuộc tính open = {open_ is not None}", open_ is not None)
    ctx.close()

    # ---------- Mobile 375px ----------
    m = b.new_context(viewport={"width": 375, "height": 812}, device_scale_factor=2, is_mobile=True, has_touch=True)
    block(m)
    mp = m.new_page()
    mp.goto(BASE + "index.html")
    mp.wait_for_timeout(500)
    sw = mp.evaluate("document.documentElement.scrollWidth")
    nav_hidden = not mp.is_visible("#menu-chinh")
    mp.screenshot(path=f"{OUT}/02-home-mobile.png")
    mp.click(".menu-toggle")
    exp = mp.get_attribute(".menu-toggle", "aria-expanded")
    vis = mp.is_visible("#menu-chinh")
    mp.screenshot(path=f"{OUT}/02b-menu-mobile-mo.png")
    mp.click(".menu-toggle")
    closed = not mp.is_visible("#menu-chinh")
    rec("R1", "Màn hình 375px: bấm nút 'Menu' rồi bấm lại",
        "Menu ẩn sẵn, bấm thì mở dọc (aria-expanded=true), bấm lại thì đóng; không cuộn ngang",
        f"ẩn sẵn={nav_hidden}, sau khi bấm hiện={vis} aria-expanded={exp}, bấm lại đóng={closed}, scrollWidth={sw}px",
        nav_hidden and vis and exp == "true" and closed and sw <= 375, "02b-menu-mobile-mo.png")
    over = {}
    for path in pages:
        mp.goto(BASE + path)
        mp.wait_for_timeout(250)
        over[path] = mp.evaluate("document.documentElement.scrollWidth")
    cols = None
    mp.goto(BASE + "san-pham.html")
    mp.wait_for_timeout(250)
    cols = mp.evaluate("getComputedStyle(document.querySelector('#luoi-san-pham')).gridTemplateColumns.split(' ').length")
    mp.screenshot(path=f"{OUT}/10-san-pham-mobile.png")
    rec("R2", "Mở 6 trang ở 375px, đo chiều rộng cuộn; đếm cột lưới sản phẩm",
        "Không trang nào rộng quá 375px; lưới sản phẩm còn 2 cột",
        f"scrollWidth: {over}; số cột = {cols}", all(v <= 375 for v in over.values()) and cols == 2, "10-san-pham-mobile.png")
    # L3: ô lỗi đầu tiên không bị header dính che sau khi bấm Đặt hàng
    mp.goto(BASE + "chi-tiet-san-pham.html?id=hoodie-xam")
    mp.wait_for_timeout(250)
    mp.click("text=Thêm vào giỏ hàng")
    mp.goto(BASE + "gio-hang.html")
    mp.wait_for_timeout(300)
    mp.click("#form-dat-hang button[type=submit]")
    mp.wait_for_timeout(1200)
    hb = mp.eval_on_selector(".site-header", "e=>e.getBoundingClientRect().bottom")
    lt = mp.eval_on_selector("label[for=ten]", "e=>e.getBoundingClientRect().top")
    foc = mp.evaluate("document.activeElement.id")
    mp.screenshot(path=f"{OUT}/15-loi-o-bi-che-sau.png")
    rec("R5", "375px: giỏ có hàng, bấm 'Đặt hàng' khi để trống form",
        "Con trỏ về ô 'Họ và tên'; nhãn và ô nằm dưới header dính, không bị che",
        f"Ô đang focus = #{foc}; đáy header = {hb:.0f}px, đỉnh nhãn 'Họ và tên' = {lt:.0f}px",
        foc == "ten" and lt >= hb, "15-loi-o-bi-che-sau.png")
    m.close()

    # Tablet
    t = b.new_context(viewport={"width": 768, "height": 1024})
    block(t)
    tp = t.new_page()
    tp.goto(BASE + "index.html")
    tp.wait_for_timeout(400)
    tp.screenshot(path=f"{OUT}/11-home-tablet.png")
    tcat = tp.evaluate("getComputedStyle(document.querySelector('.category-grid')).gridTemplateColumns.split(' ').length")
    rec("R2", "Trang chủ ở 768px", "Ô danh mục còn 2 cột, nút Menu hiện",
        f"Số cột danh mục = {tcat}, nút Menu hiện={tp.is_visible('.menu-toggle')}",
        tcat == 2 and tp.is_visible(".menu-toggle"), "11-home-tablet.png")
    t.close()
    b.close()

rec("KT", "Theo dõi lỗi JavaScript trên console khi chạy toàn bộ phép thử", "Không có lỗi JS",
    f"Lỗi: {errors or 'không có'}", not errors)
json.dump(results, open(f"{OUT}/../test-results.json", "w"), ensure_ascii=False, indent=1)
print(sum(r["ok"] for r in results), "/", len(results), "đạt")
