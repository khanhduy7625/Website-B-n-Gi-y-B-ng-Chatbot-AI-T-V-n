// ==================== CẤU HÌNH ====================
// Lưu ý: Không hardcode API Key thật khi đẩy code lên GitHub công khai
const CONFIG = {
  GEMINI_API_KEY: "YOUR_GEMINI_API_KEY",
  GOOGLE_SHEET_CSV:
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vTeZOwguRIsFImQU0VP7_A8jLxxzv9mi1TNZ7lJMFx8lnZRMsZ5paa2zJCWzHnWeYwC6gkxQ5Jac9u6/pub?output=csv",
  ORDER_WEBHOOK_URL:
    "https://script.google.com/macros/s/AKfycbwCmB1Vht6szDCOkAneFiyYqSuzUhxNaVf5Ze-eB26HhVIVlxKvtGqfA-SKHkbQyHSg3g/exec",
};

// Danh sách sản phẩm hiển thị trên web (12 mẫu đa dạng hãng & mặt sân)
const PRODUCTS = [
  {
    id: 1,
    brand: "nike",
    name: "Nike Mercurial Vapor 16 Elite FG",
    soleType: "FG",
    sole: "Đế FG - Cỏ tự nhiên",
    price: 2850000,
    oldPrice: 3500000,
    badge: "Bán chạy",
    highlight: "Siêu nhẹ • Bứt tốc cánh",
    fit: "Chân thon đến trung bình",
    rating: 4.9,
    sold: 342,
    sizes: [38, 39, 40, 41, 42, 43, 44],
    description:
      "Upper Gripknit ôm sát mu bàn chân, kết hợp đệm Air Zoom giúp tăng tốc đột phá trên sân cỏ tự nhiên 11 người.",
    image:
      "https://tse4.mm.bing.net/th/id/OIP.SH6ARPcVk-ed0fuwsc45dQHaEo?w=205&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    id: 2,
    brand: "adidas",
    name: "Adidas Predator Elite FG",
    soleType: "FG",
    sole: "Đế FG - Cỏ tự nhiên",
    price: 2990000,
    oldPrice: null,
    badge: "Mới 2026",
    highlight: "Strikeskin • Sút xoáy",
    fit: "Chân trung bình đến hơi bè",
    rating: 4.9,
    sold: 215,
    sizes: [39, 40, 41, 42, 43, 44],
    description:
      "Các vây cao su Strikeskin nổi tăng độ ma sát khi cứa lòng và chuyền dài, mang lại cảm giác kiểm soát bóng tối đa.",
    image:
      "https://th.bing.com/th/id/R.1abc9ea757d911cb56518f0529d76522?rik=ml%2fFuYeYVSD%2f1w&pid=ImgRaw&r=0",
  },
  {
    id: 3,
    brand: "puma",
    name: "Puma Future 7 Ultimate FG",
    soleType: "FG",
    sole: "Đế FG - Cỏ tự nhiên",
    price: 2450000,
    oldPrice: 3200000,
    badge: "Hot",
    highlight: "PWRTAPE • Co giãn ôm chân",
    fit: "Hợp chân bè ngang",
    rating: 4.8,
    sold: 189,
    sizes: [38, 39, 40, 41, 42, 43],
    description:
      "Công nghệ dệt FUZIONFIT360 co giãn thích ứng linh hoạt với mọi dáng bàn chân, cực kỳ thoải mái cho tiền vệ sáng tạo.",
    image:
      "https://th.bing.com/th/id/R.eb789c22bd03034990fe608fc7944ba4?rik=wbjNXnLjXREAvA&pid=ImgRaw&r=0",
  },
  {
    id: 4,
    brand: "adidas",
    name: "Adidas Predator Accuracy.3 TF",
    soleType: "TF",
    sole: "Đế TF - Cỏ nhân tạo",
    price: 2450000,
    oldPrice: 3200000,
    badge: "Phủi ưa chuộng",
    highlight: "Đinh dăm bám sân • Bền bỉ",
    fit: "Chân trung bình đến bè",
    rating: 4.8,
    sold: 420,
    sizes: [38, 39, 40, 41, 42, 43, 44],
    description:
      "Mẫu giày sân cỏ nhân tạo 5–7 người quốc dân với bộ đế EVA êm ái, giảm chấn tốt và vân nổi hỗ trợ đỡ bước một.",
    image:
      "https://product.hstatic.net/1000061481/product/anh_sp_add_web_3puma-02-02-02-01_f2737239f73e41bc8d6329a781516657_1024x1024.jpg",
  },
  {
    id: 5,
    brand: "nike",
    name: "Nike Mercurial Superfly CR7",
    soleType: "FG",
    sole: "Đế FG - Phiên bản giới hạn",
    price: 2990000,
    oldPrice: null,
    badge: "Giới hạn",
    highlight: "Cổ cao Dynamic Fit",
    fit: "Chân thon gọn",
    rating: 5.0,
    sold: 164,
    sizes: [39, 40, 41, 42, 43],
    description:
      "Phiên bản kỷ niệm Cristiano Ronaldo với cổ thun ôm cổ chân chắc chắn, form khí động học tối ưu tốc độ.",
    image:
      "https://images.stockx.com/images/Nike-Mercurial-Superfly-CR7-Cristiano-Ronaldo-Quinto-Triunfo-Product.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color&updated_at=1738193358",
  },
  {
    id: 6,
    brand: "puma",
    name: "Puma Future Ultimate FG",
    soleType: "FG",
    sole: "Đế FG - Cỏ tự nhiên",
    price: 2450000,
    oldPrice: 3200000,
    badge: "Giảm sâu",
    highlight: "Đế Dual-Density linh hoạt",
    fit: "Hợp chân bè",
    rating: 4.8,
    sold: 150,
    sizes: [38, 39, 40, 41, 42, 43],
    description:
      "Hệ thống đế mật độ kép giúp xoay trở mượt mà ở cường độ cao, rất dễ làm quen ngay từ trận đầu tiên.",
    image:
      "https://product.hstatic.net/200000601263/product/107355-01_d2e333c3a6664861a28806414611e847.jpg",
  },
  {
    id: 7,
    brand: "nike",
    name: "Nike Mercurial Vapor 15 Pro TF",
    soleType: "TF",
    sole: "Đế TF - Cỏ nhân tạo",
    price: 2150000,
    oldPrice: 2650000,
    badge: "Top sân phủi",
    highlight: "Đệm Air Zoom • Phản hồi nhanh",
    fit: "Chân thon đến trung bình",
    rating: 4.9,
    sold: 512,
    sizes: [38, 39, 40, 41, 42, 43, 44],
    description:
      "Đôi giày TF được anh em sân 7 yêu thích nhất nhờ đệm Zoom Air ở gót, trọng lượng nhẹ và độ bám sân ướt vượt trội.",
    image:
      "https://product.hstatic.net/1000061481/product/giay-da-bong-nike-zoom-mercurial-vapor-15-pro-tf-dj5605-605-hong-1_73f739a8eb0b4c47a3f5732b8d5630f7_1024x1024.jpg",
  },
  {
    id: 8,
    brand: "nike",
    name: "Nike Phantom GX 2 Elite AG",
    soleType: "AG",
    sole: "Đế AG - Cỏ nhân tạo cao",
    price: 3190000,
    oldPrice: 3790000,
    badge: "Chuyên nghiệp",
    highlight: "Đế Cyclone 360 • Xoay trụ mượt",
    fit: "Chân trung bình đến hơi bè",
    rating: 4.9,
    sold: 128,
    sizes: [39, 40, 41, 42, 43],
    description:
      "Thiết kế chuyên biệt cho sân cỏ nhân tạo đạt chuẩn, đinh tròn AG giảm áp lực đầu gối và cổ chân khi xoay người.",
    image:
      "https://product.hstatic.net/1000061481/product/giay-da-bong-nike-phantom-gx-2-elite-ag-pro-fj2554-100-trang-den-1_3ccfa1ef8b16405ca8c9c6b03d9c30a1_1024x1024.jpg",
  },
  {
    id: 9,
    brand: "adidas",
    name: "Adidas F50 League TF",
    soleType: "TF",
    sole: "Đế TF - Cỏ nhân tạo",
    price: 2290000,
    oldPrice: 2790000,
    badge: "Mới 2026",
    highlight: "Fiberskin siêu mỏng • Tốc độ",
    fit: "Chân thon đến trung bình",
    rating: 4.8,
    sold: 230,
    sizes: [38, 39, 40, 41, 42, 43, 44],
    description:
      "Sự trở lại của huyền thoại tốc độ F50 trên mặt sân cỏ nhân tạo với lưỡi gà Tunnel Fit cố định chắc chắn khi chạy.",
    image:
      "https://product.hstatic.net/1000061481/product/giay-da-bong-adidas-f50-league-tf-if1339-trang-xanh-1_3aa2dd26b8c44890b6a6a0ed84ccfa80_1024x1024.jpg",
  },
  {
    id: 10,
    brand: "puma",
    name: "Puma Ultra 5 Match TF",
    soleType: "TF",
    sole: "Đế TF - Cỏ nhân tạo",
    price: 1890000,
    oldPrice: 2350000,
    badge: "Giá tốt",
    highlight: "Nhẹ 225g • Thoáng khí",
    fit: "Chân trung bình",
    rating: 4.7,
    sold: 276,
    sizes: [38, 39, 40, 41, 42, 43],
    description:
      "Mức giá dễ tiếp cận với upper lưới tổng hợp nhẹ, hỗ trợ bứt tốc và dứt điểm mu chính diện cực đầm chân.",
    image:
      "https://product.hstatic.net/1000061481/product/giay-da-bong-puma-ultra-match-tt-107757-01-cam-1_6a02145b7d26425fb1e672eb80f5d4b2_1024x1024.jpg",
  },
  {
    id: 11,
    brand: "mizuno",
    name: "Mizuno Morelia Neo IV Pro AS TF",
    soleType: "TF",
    sole: "Đế TF - Cỏ nhân tạo",
    price: 2650000,
    oldPrice: 3150000,
    badge: "Vua chân bè",
    highlight: "Da Kangaroo thật • Êm như tất",
    fit: "Rất hợp chân bè Việt Nam",
    rating: 5.0,
    sold: 485,
    sizes: [38, 39, 40, 41, 42, 43, 44],
    description:
      "Mũi giày bằng da Kangaroo tự nhiên mềm mại, tự giãn theo form bàn chân chỉ sau 1-2 trận, giảm phồng rộp tối đa.",
    image:
      "https://product.hstatic.net/1000061481/product/giay-da-bong-mizuno-morelia-neo-iv-pro-as-p1gd243445-vang-den-1_4f7777e7121b4cf7a30306332f7d13bd_1024x1024.jpg",
  },
  {
    id: 12,
    brand: "mizuno",
    name: "Mizuno Alpha Elite FG",
    soleType: "FG",
    sole: "Đế FG - Cỏ tự nhiên",
    price: 3090000,
    oldPrice: 3600000,
    badge: "Nhẹ nhất",
    highlight: "Enerzy Foam • Tốc độ Nhật Bản",
    fit: "Chân trung bình đến hơi bè",
    rating: 4.9,
    sold: 98,
    sizes: [39, 40, 41, 42, 43],
    description:
      "Dòng giày tốc độ nhẹ nhất của Mizuno với lót ZEROGLIDE chống trượt bên trong giúp đổi hướng tức thì không bị xê dịch.",
    image:
      "https://product.hstatic.net/1000061481/product/giay-da-bong-mizuno-alpha-elite-p1ga246227-xanh-trang-1_c1b7e0e1d5c54f03a19539aa151c85a0_1024x1024.jpg",
  },
];

let TON_KHO = {};
let pendingOrder = null;
let currentBrandFilter = "all";
let currentSoleFilter = "all";
let wishlist = JSON.parse(localStorage.getItem("kf_wishlist") || "[]");
let cart = JSON.parse(localStorage.getItem("kf_cart") || "[]");
let modalSelectedSize = 41;

// ==================== TIỆN ÍCH CHUNG ====================
function formatCurrency(amount) {
  return amount.toLocaleString("vi-VN") + "đ";
}

function getDiscountPercent(p) {
  if (!p.oldPrice || p.oldPrice <= p.price) return 0;
  return Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
}

function handleImgError(imgEl, label = "King Football") {
  if (imgEl.dataset.fallbackApplied) return;
  imgEl.dataset.fallbackApplied = "1";
  const safeLabel = encodeURIComponent(label);
  imgEl.src = `data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%230b1120'/%3E%3Cstop offset='100%25' stop-color='%231e293b'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='600' height='400' fill='url(%23g)'/%3E%3Ccircle cx='300' cy='165' r='44' fill='%2310b981' fill-opacity='0.2' stroke='%2310b981' stroke-width='3'/%3E%3Ctext x='300' y='175' text-anchor='middle' fill='%2310b981' font-family='Arial' font-size='32'%3E%E2%9A%BD%3C/text%3E%3Ctext x='300' y='245' text-anchor='middle' fill='%23f8fafc' font-family='Arial' font-weight='bold' font-size='22'%3E${safeLabel}%3C/text%3E%3Ctext x='300' y='275' text-anchor='middle' fill='%2394a3b8' font-family='Arial' font-size='14'%3EKing Football Official%3C/text%3E%3C/svg%3E`;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

function toggleMobileMenu() {
  document.getElementById("mainNav")?.classList.toggle("open");
}

// ==================== HIỂN THỊ, TÌM KIẾM & LỌC SẢN PHẨM ====================
function getFilteredProducts() {
  const searchVal = (
    document.getElementById("productSearch")?.value || ""
  )
    .toLowerCase()
    .trim();
  const sortVal = document.getElementById("sortSelect")?.value || "featured";

  let list = PRODUCTS.filter((p) => {
    const matchBrand =
      currentBrandFilter === "all" || p.brand === currentBrandFilter;
    const matchSole =
      currentSoleFilter === "all" || p.soleType === currentSoleFilter;
    const matchSearch =
      !searchVal ||
      p.name.toLowerCase().includes(searchVal) ||
      p.brand.toLowerCase().includes(searchVal) ||
      p.sole.toLowerCase().includes(searchVal) ||
      p.highlight.toLowerCase().includes(searchVal);
    return matchBrand && matchSole && matchSearch;
  });

  if (sortVal === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (sortVal === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (sortVal === "discount") {
    list = [...list].sort(
      (a, b) => getDiscountPercent(b) - getDiscountPercent(a),
    );
  }

  return list;
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const countEl = document.getElementById("productCountText");
  const list = getFilteredProducts();

  if (countEl) {
    countEl.textContent = `Hiển thị ${list.length} / ${PRODUCTS.length} mẫu giày chính hãng`;
  }

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-magnifying-glass" style="font-size:32px;margin-bottom:10px;"></i>
        <h3>Không tìm thấy mẫu giày phù hợp</h3>
        <p style="margin:6px 0 14px;">Bạn thử đổi bộ lọc hãng, mặt sân hoặc từ khóa tìm kiếm nhé.</p>
        <button class="btn-card primary" style="padding:10px 20px;" onclick="resetAllFilters()">Xem tất cả sản phẩm</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = list
    .map((p) => {
      const discount = getDiscountPercent(p);
      const isLiked = wishlist.includes(p.id);
      const safeName = p.name.replace(/'/g, "\\'");

      return `
        <article class="product-card">
          <div class="product-thumb" onclick="openProductModal(${p.id})">
            <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="handleImgError(this, '${safeName}')" />
            <div class="card-badges">
              ${discount > 0 ? `<span class="badge-discount">-${discount}%</span>` : ""}
              ${p.badge ? `<span class="badge-hot">${p.badge}</span>` : ""}
            </div>
            <button
              class="wishlist-btn ${isLiked ? "liked" : ""}"
              onclick="event.stopPropagation(); toggleWishlist(${p.id}, this)"
              aria-label="Yêu thích"
              title="Lưu vào yêu thích"
            >
              <i class="${isLiked ? "fas" : "far"} fa-heart"></i>
            </button>
          </div>

          <div class="product-info">
            <div class="product-meta-row">
              <span class="sole-tag">${p.sole}</span>
              <span class="brand-label">${p.brand}</span>
            </div>
            <h3 onclick="openProductModal(${p.id})">${p.name}</h3>
            <p class="product-highlight">${p.highlight}</p>
            <div class="rating-row">
              <i class="fas fa-star"></i>
              <strong>${p.rating}</strong>
              <span>• Đã bán ${p.sold}</span>
            </div>
            <div class="price-row">
              <span class="price">${formatCurrency(p.price)}</span>
              ${p.oldPrice ? `<span class="old-price">${formatCurrency(p.oldPrice)}</span>` : ""}
            </div>
          </div>

          <div class="card-actions">
            <button class="btn-card outline" onclick="openProductModal(${p.id})">
              <i class="fas fa-eye"></i> Chi tiết
            </button>
            <button class="btn-card primary" onclick="addToCart(${p.id}, 41)">
              <i class="fas fa-cart-plus"></i> Thêm giỏ
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function setBrandFilter(brand, btnElement) {
  currentBrandFilter = brand;
  document
    .querySelectorAll("#brandFilters .filter-btn")
    .forEach((btn) => btn.classList.remove("active"));
  btnElement.classList.add("active");
  renderProducts();
}

function setSoleFilter(sole, btnElement) {
  currentSoleFilter = sole;
  document
    .querySelectorAll("#soleFilters .sole-pill")
    .forEach((btn) => btn.classList.remove("active"));
  btnElement.classList.add("active");
  renderProducts();
}

function applyFilters() {
  renderProducts();
}

function resetAllFilters() {
  currentBrandFilter = "all";
  currentSoleFilter = "all";
  const searchEl = document.getElementById("productSearch");
  const sortEl = document.getElementById("sortSelect");
  if (searchEl) searchEl.value = "";
  if (sortEl) sortEl.value = "featured";

  document
    .querySelectorAll("#brandFilters .filter-btn")
    .forEach((b, i) => b.classList.toggle("active", i === 0));
  document
    .querySelectorAll("#soleFilters .sole-pill")
    .forEach((b, i) => b.classList.toggle("active", i === 0));
  renderProducts();
}

function quickFilterLink(brand) {
  const buttons = document.querySelectorAll("#brandFilters .filter-btn");
  buttons.forEach((btn) => {
    const match = btn.getAttribute("onclick")?.includes(`'${brand}'`);
    if (match) setBrandFilter(brand, btn);
  });
}

function toggleWishlist(productId, btnEl) {
  if (wishlist.includes(productId)) {
    wishlist = wishlist.filter((id) => id !== productId);
    showToast("Đã bỏ khỏi danh sách yêu thích");
  } else {
    wishlist.push(productId);
    showToast("Đã thêm vào danh sách yêu thích ❤️");
  }
  localStorage.setItem("kf_wishlist", JSON.stringify(wishlist));
  if (btnEl) {
    const liked = wishlist.includes(productId);
    btnEl.classList.toggle("liked", liked);
    btnEl.innerHTML = `<i class="${liked ? "fas" : "far"} fa-heart"></i>`;
  }
}

// ==================== MODAL CHI TIẾT SẢN PHẨM ====================
function checkStockHint(productName, size) {
  if (!Object.keys(TON_KHO).length) {
    return "Đang đồng bộ tồn kho từ kho tổng — bạn có thể bấm Tư vấn AI để kiểm tra ngay.";
  }
  const matchKey = findBestProductMatch(productName, String(size));
  if (!matchKey) {
    return `Size <strong>${size}</strong>: Liên hệ AI hoặc đặt trước để kiểm tra chính xác theo màu.`;
  }
  const qty = TON_KHO[matchKey];
  return qty > 0
    ? `Kho hiện còn <strong>${qty} đôi</strong> size ${size} (sẵn sàng giao ngay).`
    : `Size ${size} hiện tạm hết trong kho tự động — hãy nhắn AI để kiểm tra đợt về tiếp theo.`;
}

function openProductModal(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;

  modalSelectedSize = p.sizes.includes(41) ? 41 : p.sizes[0];
  const discount = getDiscountPercent(p);
  const safeName = p.name.replace(/'/g, "\\'");

  const modalBody = document.getElementById("modalBody");
  modalBody.innerHTML = `
    <div>
      <img src="${p.image}" alt="${p.name}" onerror="handleImgError(this, '${safeName}')" />
    </div>
    <div>
      <div class="product-meta-row">
        <span class="sole-tag">${p.sole}</span>
        <span class="brand-label">${p.brand}</span>
      </div>
      <h2 style="font-size:22px;margin:6px 0 10px;">${p.name}</h2>
      <div class="price-row" style="margin-bottom:12px;">
        <span class="price" style="font-size:22px;">${formatCurrency(p.price)}</span>
        ${p.oldPrice ? `<span class="old-price">${formatCurrency(p.oldPrice)}</span>` : ""}
        ${discount > 0 ? `<span class="badge-discount">-${discount}%</span>` : ""}
      </div>
      <p style="font-size:14px;color:#475569;">${p.description}</p>
      <ul class="modal-specs">
        <li><i class="fas fa-check-circle" style="color:#10b981;"></i> <strong>Điểm nổi bật:</strong> ${p.highlight}</li>
        <li><i class="fas fa-shoe-prints" style="color:#10b981;"></i> <strong>Form chân:</strong> ${p.fit}</li>
        <li><i class="fas fa-shield-halved" style="color:#10b981;"></i> <strong>Bảo hành:</strong> Keo trọn đời, đổi size 7 ngày</li>
      </ul>

      <strong style="font-size:13.5px;">Chọn size (EU):</strong>
      <div class="size-picker" id="modalSizePicker">
        ${p.sizes
          .map(
            (s) => `
          <button
            class="size-chip ${s === modalSelectedSize ? "selected" : ""}"
            onclick="selectModalSize(${p.id}, ${s}, this)"
          >${s}</button>
        `,
          )
          .join("")}
      </div>

      <div class="stock-hint" id="modalStockHint">
        ${checkStockHint(p.name, modalSelectedSize)}
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <button class="btn-card primary" style="padding:12px;" onclick="addToCart(${p.id}, modalSelectedSize); closeProductModal();">
          <i class="fas fa-bag-shopping"></i> Thêm vào giỏ
        </button>
        <button class="btn-card outline" style="padding:12px;" onclick="closeProductModal(); quickBuy('${safeName} size ' + modalSelectedSize);">
          <i class="fas fa-robot"></i> Tư vấn AI
        </button>
      </div>
    </div>
  `;

  document.getElementById("productModal").classList.add("open");
}

function selectModalSize(productId, size, btnEl) {
  modalSelectedSize = size;
  document
    .querySelectorAll("#modalSizePicker .size-chip")
    .forEach((b) => b.classList.remove("selected"));
  btnEl.classList.add("selected");

  const p = PRODUCTS.find((item) => item.id === productId);
  const hint = document.getElementById("modalStockHint");
  if (p && hint) {
    hint.innerHTML = checkStockHint(p.name, size);
  }
}

function closeProductModal(event) {
  if (event && event.target !== event.currentTarget) return;
  document.getElementById("productModal").classList.remove("open");
}

// ==================== GIỎ HÀNG & ĐẶT HÀNG ====================
function saveCart() {
  localStorage.setItem("kf_cart", JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById("cartCount");
  if (badge) badge.textContent = totalQty;
}

function addToCart(productId, size = 41) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;

  const existing = cart.find((i) => i.id === productId && i.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: p.id,
      name: p.name,
      price: p.price,
      image: p.image,
      size,
      qty: 1,
    });
  }
  saveCart();
  showToast(`Đã thêm ${p.name} (Size ${size}) vào giỏ`);
}

function updateCartQty(index, delta) {
  if (!cart[index]) return;
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
  renderCartDrawer();
}

function removeCartItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCartDrawer();
}

function renderCartDrawer() {
  const container = document.getElementById("cartItems");
  const footer = document.getElementById("cartFooter");

  if (!cart.length) {
    container.innerHTML = `
      <div style="text-align:center;padding:48px 16px;color:#64748b;">
        <i class="fas fa-bag-shopping" style="font-size:36px;margin-bottom:12px;opacity:0.5;"></i>
        <p>Giỏ hàng của bạn đang trống.</p>
        <p style="font-size:13px;margin-top:6px;">Hãy chọn một đôi giày ưng ý hoặc nhờ AI tư vấn nhé!</p>
      </div>
    `;
    footer.innerHTML = "";
    return;
  }

  container.innerHTML = cart
    .map((item, idx) => {
      const safeName = item.name.replace(/'/g, "\\'");
      return `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" onerror="handleImgError(this, '${safeName}')" />
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <small>Size ${item.size} • ${formatCurrency(item.price)}</small>
            <div class="qty-controls">
              <button onclick="updateCartQty(${idx}, -1)">-</button>
              <strong>${item.qty}</strong>
              <button onclick="updateCartQty(${idx}, 1)">+</button>
              <button style="margin-left:auto;color:#ef4444;border:none;background:none;" onclick="removeCartItem(${idx})" title="Xóa">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  footer.innerHTML = `
    <div class="cart-total-row">
      <span>Tổng cộng (Freeship):</span>
      <span style="color:#ef4444;">${formatCurrency(total)}</span>
    </div>
    <div class="order-form" style="margin-top:0;">
      <input type="text" id="cartName" placeholder="Họ và tên người nhận" />
      <input type="tel" id="cartPhone" placeholder="Số điện thoại (bắt buộc)" />
      <input type="text" id="cartAddress" placeholder="Địa chỉ nhận hàng" />
      <button onclick="submitCartOrder()">ĐẶT HÀNG NGAY</button>
    </div>
  `;
}

function openCart() {
  renderCartDrawer();
  document.getElementById("cartDrawer").classList.add("open");
}

function closeCart(event) {
  if (event && event.target !== event.currentTarget) return;
  document.getElementById("cartDrawer").classList.remove("open");
}

function submitCartOrder() {
  const name = document.getElementById("cartName")?.value.trim() || "Khách lẻ";
  const phone = document.getElementById("cartPhone")?.value.trim();
  const address =
    document.getElementById("cartAddress")?.value.trim() || "Chưa cung cấp";

  if (!phone || phone.length < 9) {
    alert("Vui lòng nhập số điện thoại hợp lệ!");
    return;
  }

  const summary = cart
    .map((i) => `${i.name} (Size ${i.size} x${i.qty})`)
    .join(", ");
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  fetch(CONFIG.ORDER_WEBHOOK_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      phone,
      address,
      product: summary,
      size: cart.map((i) => i.size).join(","),
      price: formatCurrency(total),
    }),
  });

  cart = [];
  saveCart();
  document.getElementById("cartItems").innerHTML = `
    <div style="text-align:center;padding:48px 20px;">
      <i class="fas fa-circle-check" style="font-size:46px;color:#10b981;margin-bottom:12px;"></i>
      <h3>Đặt hàng thành công!</h3>
      <p style="font-size:14px;color:#475569;margin-top:8px;">
        Shop đã ghi nhận đơn của <strong>${name}</strong> và sẽ gọi xác nhận qua số <strong>${phone}</strong> sớm nhất.
      </p>
    </div>
  `;
  document.getElementById("cartFooter").innerHTML = "";
}

// ==================== TÍNH SIZE CHÂN CHUẨN ====================
function calculateSizeRecommendation() {
  const len = parseFloat(document.getElementById("footLength")?.value || "25.5");
  const shape = document.getElementById("footShape")?.value || "normal";
  const resultEl = document.getElementById("sizeResult");
  if (!resultEl) return;

  const sizeTable = [
    { max: 24.0, eu: 38 },
    { max: 24.5, eu: 39 },
    { max: 25.2, eu: 40 },
    { max: 26.0, eu: 41 },
    { max: 26.8, eu: 42 },
    { max: 27.5, eu: 43 },
    { max: 32.0, eu: 44 },
  ];

  let eu = (sizeTable.find((row) => len <= row.max) || { eu: 44 }).eu;
  if (shape === "wide" && eu < 44) {
    eu += 1;
  }

  const modelAdvice =
    shape === "wide"
      ? "Chân bè nên ưu tiên <strong>Mizuno Morelia Neo IV Pro TF</strong> hoặc <strong>Puma Future</strong> để không bị kích ngang."
      : "Form chân gọn phù hợp hầu hết các dòng như <strong>Nike Mercurial Vapor</strong>, <strong>Adidas F50</strong> hoặc <strong>Predator</strong>.";

  resultEl.innerHTML = `
    <div>Gợi ý size phù hợp: <strong>Size ${eu} EU</strong></div>
    <p style="font-size:13.5px;margin-top:6px;">${modelAdvice}</p>
    <button
      class="btn-card primary"
      style="margin-top:10px;padding:8px 14px;"
      onclick="quickBuy('Chân dài ${len}cm form ${shape === "wide" ? "bè" : "thon"}, tư vấn giúp mình mẫu size ${eu}')"
    >
      <i class="fas fa-robot"></i> Hỏi AI kiểm tra kho Size ${eu}
    </button>
  `;
}

// Bấm nút trên card -> mở chat và điền sẵn câu hỏi
function quickBuy(productName) {
  toggleChat(true);
  const input = document.getElementById("userInput");
  input.value = productName.includes("tư vấn")
    ? productName
    : `Mình muốn hỏi size mẫu ${productName}`;
  input.focus();
}

// ==================== ĐỒNG BỘ TỒN KHO GOOGLE SHEETS ====================
async function loadTonKho() {
  try {
    const res = await fetch(`${CONFIG.GOOGLE_SHEET_CSV}&t=${Date.now()}`);
    const text = await res.text();
    const lines = text.split("\n").slice(1);
    const updatedStock = {};

    lines.forEach((line) => {
      const cols = line.split(",");
      if (cols.length >= 3) {
        const key = `${cols[0].trim()} ${cols[1].trim()}`;
        updatedStock[key] = parseInt(cols[2]) || 0;
      }
    });

    TON_KHO = updatedStock;
    console.log("Đã cập nhật tồn kho:", Object.keys(TON_KHO).length, "mục");
  } catch (err) {
    console.error("Lỗi tải dữ liệu tồn kho:", err);
  }
}

// ==================== LOGIC CHATBOT & TÌM KIẾM SẢN PHẨM ====================
function findBestProductMatch(message, size) {
  const msgLower = message.toLowerCase();
  let bestMatch = "";
  let highestScore = -1;

  const keywords = [
    "mercurial",
    "vapor",
    "superfly",
    "phantom",
    "predator",
    "accuracy",
    "f50",
    "puma",
    "future",
    "ultra",
    "mizuno",
    "morelia",
    "alpha",
  ];

  Object.keys(TON_KHO).forEach((key) => {
    if (!key.endsWith(` ${size}`)) return;

    const keyLower = key.toLowerCase();
    let score = 0;

    keywords.forEach((keyword) => {
      if (msgLower.includes(keyword) && keyLower.includes(keyword)) {
        score += 200;
      }
    });

    ["tf", "ag", "fg"].forEach((sole) => {
      if (msgLower.includes(sole) && keyLower.includes(sole)) {
        score += 100;
      }
    });

    keyLower.split(" ").forEach((word) => {
      if (word.length > 2 && msgLower.includes(word)) score += word.length * 5;
    });

    if (score > highestScore) {
      highestScore = score;
      bestMatch = key;
    }
  });

  return bestMatch;
}

function getProductPrice(productName) {
  const words = productName
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 2);

  let bestProduct = null;
  let bestScore = 0;

  PRODUCTS.forEach((p) => {
    const pLower = p.name.toLowerCase();
    const score = words.reduce((acc, w) => (pLower.includes(w) ? acc + 1 : acc), 0);
    if (score > bestScore) {
      bestScore = score;
      bestProduct = p;
    }
  });

  return bestProduct ? formatCurrency(bestProduct.price) : "2.450.000đ";
}

function extractSizeFromContext(currentMessage) {
  const currentMatch = currentMessage.match(/\b(3[8-9]|4[0-4])\b/);
  if (currentMatch) return currentMatch[0];

  const userMessages = Array.from(document.querySelectorAll(".message.user"))
    .slice(-5)
    .reverse();

  for (const el of userMessages) {
    const match = el.textContent.match(/\b(3[8-9]|4[0-4])\b/);
    if (match) return match[0];
  }
  return "";
}

async function processUserMessage(message) {
  const msg = message.toLowerCase().trim();

  // 1. Trả lời nhanh các câu hỏi phổ biến (Rule-based để tiết kiệm API)
  if (msg.includes("ship") || msg.includes("giao hàng")) {
    return "Shop miễn phí vận chuyển toàn quốc, giao hàng COD được kiểm tra trước khi thanh toán ạ 🚚";
  }
  if (msg.includes("bảo hành")) {
    return "Giày bên mình bảo hành keo trọn đời, đổi size trong 7 ngày và cam kết chính hãng 100% đầy đủ hộp, tem ạ.";
  }

  // 2. Xử lý đặt hàng / chốt đơn
  const orderKeywords = ["chốt", "lên đơn", "mua", "đặt hàng", "lấy đôi"];
  if (orderKeywords.some((kw) => msg.includes(kw))) {
    const size = extractSizeFromContext(message);
    if (!size) {
      return "Bạn muốn chốt đôi nào và đi size bao nhiêu ạ? (Ví dụ: Chốt Mercurial size 41)";
    }

    const bestMatch = findBestProductMatch(message, size);
    if (!bestMatch || TON_KHO[bestMatch] <= 0) {
      return `Rất tiếc, size ${size} của mẫu bạn chọn hiện đang hết hàng trong kho tự động. Bạn thử tham khảo size khác hoặc đặt trực tiếp trong giỏ hàng nhé!`;
    }

    const productName = bestMatch.replace(` ${size}`, "").trim();
    const price = getProductPrice(productName);
    pendingOrder = { product: productName, size, price };

    return `
      <strong>XÁC NHẬN ĐƠN HÀNG</strong><br>
      • Mẫu: <strong>${productName}</strong><br>
      • Size: <strong>${size}</strong><br>
      • Giá: <strong style="color:#e74c3c">${price}</strong> (Freeship)
      <div class="order-form">
        <input type="text" id="orderName" placeholder="Họ và tên người nhận" />
        <input type="tel" id="orderPhone" placeholder="Số điện thoại (bắt buộc)" />
        <input type="text" id="orderAddress" placeholder="Địa chỉ nhận hàng" />
        <button onclick="submitOrder()">XÁC NHẬN ĐẶT HÀNG</button>
      </div>
    `;
  }

  // 3. Kiểm tra tồn kho theo size
  const sizeMatch = message.match(/\b(3[8-9]|4[0-4])\b/);
  if (
    sizeMatch &&
    (msg.includes("còn") || msg.includes("size") || msg.includes("hết"))
  ) {
    const size = sizeMatch[0];
    const bestMatch = findBestProductMatch(message, size);
    if (bestMatch) {
      const qty = TON_KHO[bestMatch];
      const productName = bestMatch.replace(` ${size}`, "");
      return qty > 0
        ? `Hiện shop còn <strong>${qty} đôi ${productName} size ${size}</strong>. Bạn nhắn "Chốt size ${size}" để mình giữ hàng nhé!`
        : `Mẫu <strong>${productName} size ${size}</strong> hiện vừa hết hàng rồi ạ.`;
    }
  }

  // 4. Gọi Gemini API cho các câu hỏi tư vấn tự nhiên
  if (
    !CONFIG.GEMINI_API_KEY ||
    CONFIG.GEMINI_API_KEY === "YOUR_GEMINI_API_KEY"
  ) {
    return "Bạn chưa cấu hình Gemini API Key trong file script.js. Hiện bạn vẫn có thể hỏi về tồn kho theo size (38-44) hoặc đặt hàng thử nhé!";
  }

  const catalogSummary = PRODUCTS.map(
    (p) => `${p.name} (${p.sole}, ${formatCurrency(p.price)}, ${p.fit})`,
  ).join("; ");

  const systemPrompt = `Bạn là nhân viên tư vấn của shop giày đá bóng King Football.
Danh sách sản phẩm hiện có: ${catalogSummary}.
Chính sách: Freeship toàn quốc, kiểm hàng COD trước thanh toán, bảo hành keo trọn đời, đổi size 7 ngày.
Trả lời ngắn gọn, thân thiện, tối đa 3-4 câu bằng tiếng Việt, gợi ý đúng mặt sân (TF cho cỏ nhân tạo 5-7 người, FG cho cỏ tự nhiên, AG cho cỏ nhân tạo cao).
Khách hỏi: ${message}`;

  try {
    const url = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${CONFIG.GEMINI_API_KEY}`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: systemPrompt }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 280 },
      }),
    });

    if (!response.ok) {
      return "Hệ thống AI đang bận, bạn vui lòng thử lại sau ít phút nhé!";
    }

    const data = await response.json();
    const text =
      data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      "Mình chưa rõ ý bạn lắm, bạn nói cụ thể hơn giúp mình nhé!";
    return text.replace(/\n/g, "<br>");
  } catch (error) {
    return "Kết nối mạng không ổn định, bạn thử gửi lại giúp mình nhé!";
  }
}

// ==================== GIAO DIỆN CHAT & GỬI ĐƠN ====================
function toggleChat(isOpen) {
  const container = document.getElementById("chatbot-container");
  const trigger = document.getElementById("chat-trigger");
  if (isOpen) {
    container.classList.add("chatbot-open");
    container.classList.remove("chatbot-closed");
    trigger.style.display = "none";
  } else {
    container.classList.remove("chatbot-open");
    container.classList.add("chatbot-closed");
    trigger.style.display = "flex";
  }
}

function addMessage(sender, htmlContent) {
  const chatBox = document.getElementById("chatBox");
  const div = document.createElement("div");
  div.className = `message ${sender}`;
  div.innerHTML = htmlContent;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
  return div;
}

async function sendMessage() {
  const input = document.getElementById("userInput");
  const text = input.value.trim();
  if (!text) return;

  addMessage("user", text);
  input.value = "";

  const loadingMsg = addMessage("bot", "Đang kiểm tra...");
  const reply = await processUserMessage(text);
  loadingMsg.innerHTML = reply;
}

function sendQuickPrompt(text) {
  const input = document.getElementById("userInput");
  if (!input) return;
  input.value = text;
  sendMessage();
}

function submitOrder() {
  const forms = document.querySelectorAll("#chatBox .order-form");
  const formEl = forms[forms.length - 1];
  const name =
    formEl?.querySelector("#orderName")?.value.trim() || "Khách lẻ";
  const phone = formEl?.querySelector("#orderPhone")?.value.trim();
  const address =
    formEl?.querySelector("#orderAddress")?.value.trim() || "Chưa cung cấp";

  if (!phone || phone.length < 9) {
    alert("Vui lòng nhập số điện thoại hợp lệ!");
    return;
  }

  fetch(CONFIG.ORDER_WEBHOOK_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      phone,
      address,
      ...pendingOrder,
    }),
  });

  if (formEl) {
    formEl.innerHTML =
      '<p style="color:#10b981;font-weight:bold;text-align:center;">✅ Đặt hàng thành công! Shop sẽ gọi xác nhận sớm nhất.</p>';
  }
}

// Khởi chạy khi tải trang
window.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  calculateSizeRecommendation();
  updateCartBadge();
  loadTonKho();
  setInterval(loadTonKho, 180000);

  setTimeout(() => {
    addMessage(
      "bot",
      "Chào bạn! Mình là trợ lý <strong>King Football</strong> ⚽<br>Bạn đang tìm giày sân cỏ nhân tạo (TF) hay cỏ tự nhiên (FG), đi size bao nhiêu để mình kiểm tra kho giúp nhé?",
    );
  }, 600);
});
