/* main.js - menu di động, lọc sản phẩm, giỏ hàng (lưu bằng localStorage), kiểm tra form */
(function () {
  "use strict";
  var S = window.SHOP;
  var CART_KEY = "dawear_cart_v1";
  var FREE_SHIP = 500000, SHIP_FEE = 30000;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var named = function (f, n) { return f.querySelector('[name="' + n + '"]'); };
  var money = function (n) { return n.toLocaleString("vi-VN") + "đ"; };
  var byId = function (id) { return S.PRODUCTS.filter(function (p) { return p.id === id; })[0]; };
  var img = function (p) { return "assets/images/products/" + p.id + ".jpg"; };
  var sale = function (p) { return p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0; };
  var priceHtml = function (p) {
    return '<p class="price">' + money(p.price) + (p.oldPrice ? ' <s class="old-price">' + money(p.oldPrice) + '</s>' : '') + '</p>';
  };
  var link = function (p) { return "chi-tiet-san-pham.html?id=" + encodeURIComponent(p.id); };

  /* ---------- Giỏ hàng ---------- */
  function getCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { return []; }
  }
  function saveCart(c) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(c)); } catch (e) { /* trình duyệt chặn lưu trữ */ }
    updateBadge();
  }
  function updateBadge() {
    var n = getCart().reduce(function (s, i) { return s + i.qty; }, 0);
    var el = $("#cart-count");
    if (el) { el.textContent = n; el.setAttribute("aria-label", n + " sản phẩm trong giỏ"); }
  }
  function addToCart(item) {
    var c = getCart();
    var f = c.filter(function (i) { return i.id === item.id && i.size === item.size && i.color === item.color; })[0];
    if (f) { f.qty = Math.min(20, f.qty + item.qty); } else { c.push(item); }
    saveCart(c);
  }

  /* ---------- Thẻ sản phẩm ---------- */
  function card(p) {
    var dots = p.colors.map(function (c) {
      return '<i class="swatch" style="background:' + c.hex + '" title="' + c.name + '"></i>';
    }).join("");
    var tags = (p.badge ? '<span class="badge">' + p.badge + '</span>' : '') +
      (p.oldPrice ? '<span class="badge badge-sale">-' + sale(p) + '%</span>' : '');
    return '<article class="card">' +
      '<a class="card-media" href="' + link(p) + '" tabindex="-1" aria-hidden="true">' +
      '<img src="' + img(p) + '" alt="" width="800" height="1000" loading="lazy">' +
      '<span class="tags">' + tags + '</span></a>' +
      '<div class="card-body"><p class="card-meta">' + S.CATEGORIES[p.category] + '</p>' +
      '<h3 class="card-title"><a href="' + link(p) + '">' + p.name + '</a></h3>' +
      priceHtml(p) + '<p class="dots" aria-label="Có ' + p.colors.length + ' màu">' + dots + '</p></div></article>';
  }

  /* ---------- Menu di động ---------- */
  function initMenu() {
    var btn = $(".menu-toggle"), nav = $("#menu-chinh");
    if (!btn || !nav) return;
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- Trang chủ ---------- */
  function initHome() {
    var box = $("#san-pham-noi-bat");
    if (box) box.innerHTML = S.PRODUCTS.slice(0, 8).map(card).join("");
    var denim = $("#denim-grid");
    if (denim) denim.innerHTML = S.PRODUCTS.filter(function (p) { return p.collection === "denim"; }).map(card).join("");
    var hero = $("#hero-photos");
    if (hero) {
      hero.innerHTML = ["hoodie-xam", "so-mi-oxford-xanh", "ao-thun-xanh-reu"].map(function (id) {
        var p = byId(id);
        return '<a class="hero-photo" href="' + link(p) + '"><img src="' + img(p) + '" alt="' + p.name + '" width="800" height="1000">' +
          '<span class="hero-cap"><b>' + p.name + '</b>' + money(p.price) + '</span></a>';
      }).join("");
    }
  }

  /* ---------- Danh sách sản phẩm ---------- */
  function initShop() {
    var grid = $("#luoi-san-pham"); if (!grid) return;
    var count = $("#so-ket-qua"), search = $("#tim-kiem"), sort = $("#sap-xep");
    var params = new URLSearchParams(location.search);
    var state = { cat: S.CATEGORIES[params.get("cat")] ? params.get("cat") : "all", q: "", sort: "mac-dinh" };

    function render() {
      var q = state.q.trim().toLowerCase();
      var list = S.PRODUCTS.filter(function (p) {
        return (state.cat === "all" || p.category === state.cat) && (!q || p.name.toLowerCase().indexOf(q) > -1);
      });
      if (state.sort === "gia-tang") list.sort(function (a, b) { return a.price - b.price; });
      if (state.sort === "gia-giam") list.sort(function (a, b) { return b.price - a.price; });
      $$(".chip").forEach(function (c) { c.setAttribute("aria-pressed", c.dataset.cat === state.cat ? "true" : "false"); });
      count.textContent = list.length ? "Hiển thị " + list.length + " sản phẩm" : "";
      grid.innerHTML = list.length ? list.map(card).join("") :
        '<div class="empty"><h2>Không có sản phẩm phù hợp</h2><p>Thử bỏ bộ lọc hoặc tìm bằng từ khóa khác.</p>' +
        '<button type="button" class="btn btn-ghost" id="xoa-loc">Xóa bộ lọc</button></div>';
      var reset = $("#xoa-loc");
      if (reset) reset.addEventListener("click", function () {
        state.cat = "all"; state.q = ""; search.value = ""; render();
      });
    }
    $$(".chip").forEach(function (c) {
      c.addEventListener("click", function () { state.cat = c.dataset.cat; render(); });
    });
    search.addEventListener("input", function () { state.q = search.value; render(); });
    sort.addEventListener("change", function () { state.sort = sort.value; render(); });
    render();
  }

  /* ---------- Chi tiết sản phẩm ---------- */
  function initDetail() {
    var box = $("#chi-tiet"); if (!box) return;
    var p = byId(new URLSearchParams(location.search).get("id"));
    if (!p) {
      box.innerHTML = '<div class="empty"><h1>Không tìm thấy sản phẩm</h1><p>Đường dẫn có thể bị sai hoặc sản phẩm đã ngừng bán.</p>' +
        '<a class="btn" href="san-pham.html">Xem tất cả sản phẩm</a></div>';
      return;
    }
    document.title = p.name + " | Đà Wear";
    var sizes = p.bottom ? S.SIZES_BOTTOM : S.SIZES_TOP;
    var sizeRows = p.bottom
      ? [["28", "72 - 76", "98"], ["30", "77 - 81", "100"], ["32", "82 - 86", "102"], ["34", "87 - 91", "104"]]
      : [["S", "88 - 92", "66"], ["M", "93 - 97", "68"], ["L", "98 - 102", "70"], ["XL", "103 - 107", "72"]];
    var heads = p.bottom ? ["Size", "Vòng eo (cm)", "Dài quần (cm)"] : ["Size", "Vòng ngực (cm)", "Dài áo (cm)"];

    box.innerHTML =
      '<nav class="breadcrumb" aria-label="Đường dẫn"><a href="index.html">Trang chủ</a> / <a href="san-pham.html?cat=' + p.category + '">' + S.CATEGORIES[p.category] + '</a> / ' + p.name + '</nav>' +
      '<div class="detail-grid"><div class="detail-media"><img src="' + img(p) + '" alt="' + p.name + ', màu ' + p.colors[0].name.toLowerCase() + '" width="800" height="1000">' + (p.oldPrice ? '<span class="tags"><span class="badge badge-sale">-' + sale(p) + '%</span></span>' : '') + '</div>' +
      '<div class="detail-info"><h1>' + p.name + '</h1><p class="detail-price">' + money(p.price) + (p.oldPrice ? ' <s class="old-price">' + money(p.oldPrice) + '</s>' : '') + '</p><p>' + p.desc + '</p>' +
      '<form id="form-mua" novalidate>' +
      '<fieldset><legend>Màu sắc</legend><div class="option-row">' + p.colors.map(function (c, i) {
        return '<label class="option"><input type="radio" name="mau" value="' + c.name + '"' + (i === 0 ? ' checked' : '') + '><span><i class="swatch" style="background:' + c.hex + '"></i>' + c.name + '</span></label>';
      }).join("") + '</div></fieldset>' +
      '<fieldset><legend>Kích cỡ</legend><div class="option-row">' + sizes.map(function (s, i) {
        return '<label class="option"><input type="radio" name="size" value="' + s + '"' + (i === 1 ? ' checked' : '') + '><span>' + s + '</span></label>';
      }).join("") + '</div></fieldset>' +
      '<fieldset><legend>Số lượng</legend><div class="qty"><button type="button" id="giam" aria-label="Giảm số lượng">-</button><output id="so-luong" aria-live="polite">1</output><button type="button" id="tang" aria-label="Tăng số lượng">+</button></div></fieldset>' +
      '<div class="buy-row"><button type="submit" class="btn btn-stitch">Thêm vào giỏ hàng</button><a class="btn btn-ghost" href="gio-hang.html">Xem giỏ hàng</a></div>' +
      '<p class="notice" id="thong-bao" role="status"></p></form>' +
      '<dl class="spec-list"><div><dt>Chất liệu</dt><dd>' + p.material + '</dd></div><div><dt>Danh mục</dt><dd>' + S.CATEGORIES[p.category] + '</dd></div><div><dt>Đổi trả</dt><dd>Trong 7 ngày nếu còn nguyên tem mác</dd></div></dl>' +
      '<table class="size-table"><caption>Bảng size tham khảo</caption><thead><tr>' + heads.map(function (h) { return '<th scope="col">' + h + '</th>'; }).join("") + '</tr></thead><tbody>' +
      sizeRows.map(function (r) { return '<tr><th scope="row">' + r[0] + '</th><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join("") + '</tbody></table></div></div>';

    var qty = 1, out = $("#so-luong");
    $("#giam").addEventListener("click", function () { qty = Math.max(1, qty - 1); out.textContent = qty; });
    $("#tang").addEventListener("click", function () { qty = Math.min(20, qty + 1); out.textContent = qty; });
    $("#form-mua").addEventListener("submit", function (e) {
      e.preventDefault();
      var color = $('input[name="mau"]:checked', e.target).value;
      var size = $('input[name="size"]:checked', e.target).value;
      addToCart({ id: p.id, color: color, size: size, qty: qty });
      $("#thong-bao").textContent = "Đã thêm " + qty + " x " + p.name + " (" + color + ", size " + size + ") vào giỏ hàng.";
    });

    var rel = S.PRODUCTS.filter(function (x) { return x.category === p.category && x.id !== p.id; }).slice(0, 4);
    var relBox = $("#san-pham-lien-quan");
    if (relBox && rel.length) {
      relBox.hidden = false;
      $("#luoi-lien-quan").innerHTML = rel.map(card).join("");
    }
  }

  /* ---------- Giỏ hàng ---------- */
  function initCart() {
    var box = $("#gio-hang-noi-dung"); if (!box) return;

    function render() {
      var cart = getCart().filter(function (i) { return byId(i.id); });
      if (!cart.length) {
        box.innerHTML = '<div class="empty"><h2>Giỏ hàng đang trống</h2><p>Chọn vài sản phẩm để bắt đầu.</p><a class="btn" href="san-pham.html">Xem sản phẩm</a></div>';
        return;
      }
      var sub = cart.reduce(function (s, i) { return s + byId(i.id).price * i.qty; }, 0);
      var ship = sub >= FREE_SHIP ? 0 : SHIP_FEE;
      box.innerHTML = '<div class="cart-layout"><div id="dong-gio">' + cart.map(function (i) {
        var p = byId(i.id), key = [i.id, i.size, i.color].join("|");
        return '<div class="cart-row"><img src="' + img(p) + '" alt="" width="96" height="120">' +
          '<div><h3><a href="' + link(p) + '">' + p.name + '</a></h3><p class="variant">' + i.color + ', size ' + i.size + ' - ' + money(p.price) + '</p>' +
          '<div class="qty" role="group" aria-label="Số lượng ' + p.name + '"><button type="button" data-act="dec" data-key="' + key + '" aria-label="Giảm">-</button><output>' + i.qty + '</output><button type="button" data-act="inc" data-key="' + key + '" aria-label="Tăng">+</button></div>' +
          '<button type="button" class="link-btn" data-act="del" data-key="' + key + '">Xóa</button></div>' +
          '<p class="line-total">' + money(p.price * i.qty) + '</p></div>';
      }).join("") + '</div>' +
        '<aside><div class="summary"><h2>Đơn hàng</h2><dl><div><dt>Tạm tính</dt><dd>' + money(sub) + '</dd></div>' +
        '<div><dt>Vận chuyển</dt><dd>' + (ship ? money(ship) : "Miễn phí") + '</dd></div>' +
        '<div class="total"><dt>Tổng cộng</dt><dd>' + money(sub + ship) + '</dd></div></dl>' +
        '<p class="form-hint">Miễn phí vận chuyển cho đơn từ ' + money(FREE_SHIP) + '.</p></div>' +
        '<h2 style="margin-top:2rem">Thông tin nhận hàng</h2>' + orderForm() + '</aside></div>';
      bindOrderForm(sub + ship);
    }

    box.addEventListener("click", function (e) {
      var b = e.target.closest("[data-act]"); if (!b) return;
      var parts = b.dataset.key.split("|");
      var cart = getCart();
      var it = cart.filter(function (i) { return i.id === parts[0] && i.size === parts[1] && i.color === parts[2]; })[0];
      if (!it) return;
      if (b.dataset.act === "inc") it.qty = Math.min(20, it.qty + 1);
      if (b.dataset.act === "dec") it.qty = Math.max(1, it.qty - 1);
      if (b.dataset.act === "del") cart.splice(cart.indexOf(it), 1);
      saveCart(cart); render();
    });
    render();
  }

  function orderForm() {
    return '<form class="form" id="form-dat-hang" novalidate>' +
      field("ten", "Họ và tên", "text", "name") + field("sdt", "Số điện thoại", "tel", "tel") + field("dia-chi", "Địa chỉ nhận hàng", "text", "street-address") +
      '<div><label for="thanh-toan">Thanh toán</label><select id="thanh-toan"><option>Thanh toán khi nhận hàng</option><option>Chuyển khoản ngân hàng</option></select></div>' +
      '<button class="btn btn-stitch" type="submit">Đặt hàng</button><p class="form-hint">Đây là website demo: đơn hàng không được gửi đi đâu.</p></form>';
  }
  function field(id, label, type, ac) {
    return '<div><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + type + '" autocomplete="' + ac + '" aria-describedby="loi-' + id + '"><p class="field-error" id="loi-' + id + '"></p></div>';
  }
  function setError(input, msg) {
    var el = $("#loi-" + input.id);
    if (el) el.textContent = msg;
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  }
  function bindOrderForm(total) {
    var f = $("#form-dat-hang");
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      var ten = named(f, "ten"), sdt = named(f, "sdt"), dc = named(f, "dia-chi");
      ok = setError(ten, ten.value.trim().length < 2 ? "Nhập họ và tên (ít nhất 2 ký tự)." : "") && ok;
      ok = setError(sdt, /^0\d{9}$/.test(sdt.value.replace(/\s/g, "")) ? "" : "Nhập số điện thoại gồm 10 chữ số, bắt đầu bằng 0.") && ok;
      ok = setError(dc, dc.value.trim().length < 8 ? "Nhập địa chỉ đầy đủ (số nhà, đường, quận/huyện)." : "") && ok;
      if (!ok) { var first = $('[aria-invalid="true"]', f); if (first) first.focus(); return; }
      var code = "DW" + Date.now().toString(36).toUpperCase();
      saveCart([]);
      $("#gio-hang-noi-dung").innerHTML = '<div class="order-confirm" role="status"><h2>Đã ghi nhận đơn ' + code + '</h2>' +
        '<p>Tổng thanh toán: <strong>' + money(total) + '</strong>. Cảm ơn bạn đã dùng thử website.</p>' +
        '<p class="form-hint">Đây là bản demo tĩnh, không có máy chủ nhận đơn.</p><p><a class="btn" href="san-pham.html">Tiếp tục xem sản phẩm</a></p></div>';
    });
  }

  /* ---------- Liên hệ ---------- */
  function initContact() {
    var f = $("#form-lien-he"); if (!f) return;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      var ten = named(f, "ten"), em = named(f, "email"), nd = named(f, "noi-dung");
      ok = setError(ten, ten.value.trim().length < 2 ? "Nhập họ và tên." : "") && ok;
      ok = setError(em, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value) ? "" : "Nhập email đúng dạng ten@vidu.com.") && ok;
      ok = setError(nd, nd.value.trim().length < 10 ? "Nhập nội dung ít nhất 10 ký tự." : "") && ok;
      var out = $("#ket-qua-lien-he");
      if (!ok) { out.textContent = ""; var first = $('[aria-invalid="true"]', f); if (first) first.focus(); return; }
      out.textContent = "Đã kiểm tra hợp lệ. Biểu mẫu demo nên nội dung chưa được gửi đi.";
      f.reset();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMenu(); updateBadge();
    var page = document.body.dataset.page;
    if (page === "home") initHome();
    if (page === "shop") initShop();
    if (page === "detail") initDetail();
    if (page === "cart") initCart();
    if (page === "contact") initContact();
  });
})();
