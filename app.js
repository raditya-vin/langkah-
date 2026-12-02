const ADMIN_WHATSAPP = "6285608049932";
const CART_STORAGE_KEY = "langkah-cart-v1";

const products = [
  {
    id: "terra-runner",
    name: "Terra Runner",
    category: "Lari",
    price: 489000,
    rating: "4.9",
    badge: "BEST SELLER",
    sizes: [39, 40, 41, 42, 43],
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=750&q=82",
    alt: "Sneakers lari merah dengan sol tebal"
  },
  {
    id: "cloud-step",
    name: "Cloud Step",
    category: "Sneakers",
    price: 559000,
    rating: "4.8",
    badge: "NEW",
    sizes: [38, 39, 40, 41, 42],
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=750&q=82",
    alt: "Sneakers putih dengan siluet klasik"
  },
  {
    id: "daily-form",
    name: "Daily Form",
    category: "Kasual",
    price: 425000,
    rating: "4.9",
    badge: "",
    sizes: [39, 40, 41, 42, 43, 44],
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=750&q=82",
    alt: "Sepatu kasual berwarna hangat untuk sehari-hari"
  },
  {
    id: "pace-one",
    name: "Pace One",
    category: "Lari",
    price: 625000,
    rating: "4.7",
    badge: "LIMITED",
    sizes: [40, 41, 42, 43, 44],
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=750&q=82",
    alt: "Sepatu olahraga berwarna gelap dengan bantalan nyaman"
  },
  {
    id: "street-low",
    name: "Street Low",
    category: "Sneakers",
    price: 515000,
    rating: "4.8",
    badge: "",
    sizes: [38, 39, 40, 41, 42, 43],
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=750&q=82",
    alt: "Sneakers kasual klasik warna krem"
  },
  {
    id: "urban-canvas",
    name: "Urban Canvas",
    category: "Kasual",
    price: 379000,
    rating: "4.6",
    badge: "",
    sizes: [38, 39, 40, 41, 42, 43],
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=750&q=82",
    alt: "Sepatu kanvas kasual untuk gaya sehari-hari"
  },
  {
    id: "motion-knit",
    name: "Motion Knit",
    category: "Lari",
    price: 589000,
    rating: "4.9",
    badge: "FAVORIT",
    sizes: [39, 40, 41, 42, 43, 44],
    image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=750&q=82",
    alt: "Sneakers knit dengan detail warna kontras"
  },
  {
    id: "mono-classic",
    name: "Mono Classic",
    category: "Sneakers",
    price: 459000,
    rating: "4.8",
    badge: "",
    sizes: [38, 39, 40, 41, 42],
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=750&q=82",
    alt: "Sneakers monokrom dengan desain minimalis"
  }
];

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0
});

const productGrid = document.querySelector("#product-grid");
const cartItems = document.querySelector("#cart-items");
const cartCount = document.querySelector("#cart-count");
const cartItemLabel = document.querySelector("#cart-item-label");
const cartSubtotal = document.querySelector("#cart-subtotal");
const cartTotal = document.querySelector("#cart-total");
const orderButton = document.querySelector("#open-checkout");
const checkoutDialog = document.querySelector("#checkout-dialog");
const checkoutForm = document.querySelector("#checkout-form");
const searchInput = document.querySelector("#product-search");
let activeCategory = "Semua";
let cart = loadCart();

function loadCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    if (!Array.isArray(stored)) return [];
    return stored.filter((item) =>
      item &&
      products.some((product) => product.id === item.productId && product.sizes.includes(Number(item.size))) &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0 &&
      item.quantity <= 99
    ).map((item) => ({
      productId: item.productId,
      size: Number(item.size),
      quantity: item.quantity
    }));
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function renderProducts() {
  const searchTerm = searchInput.value.trim().toLocaleLowerCase("id");
  const filtered = products.filter((product) => {
    const matchesCategory = activeCategory === "Semua" || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.category}`.toLocaleLowerCase("id").includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  document.querySelector("#product-total").textContent = `${filtered.length} produk`;
  if (filtered.length === 0) {
    productGrid.innerHTML = '<p class="empty-products">Sepatu yang kamu cari belum ditemukan. Coba kata kunci lain.</p>';
    return;
  }

  productGrid.innerHTML = filtered.map((product) => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.alt}" loading="lazy">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
      </div>
      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <div class="product-title-row">
          <h3 class="product-title">${product.name}</h3>
          <p class="product-price">${rupiah.format(product.price)}</p>
        </div>
        <div class="product-meta"><span>Ukuran tersedia: ${product.sizes[0]}–${product.sizes[product.sizes.length - 1]}</span><span class="product-rating">★ ${product.rating}</span></div>
        <div class="product-actions">
          <label class="visually-hidden" for="size-${product.id}">Pilih ukuran ${product.name}</label>
          <select class="size-select" id="size-${product.id}" aria-label="Pilih ukuran ${product.name}">
            ${product.sizes.map((size) => `<option value="${size}">Ukuran ${size}</option>`).join("")}
          </select>
          <button class="add-button" type="button" data-add-product="${product.id}" aria-label="Tambah ${product.name} ke keranjang">+</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => {
    const product = products.find((entry) => entry.id === item.productId);
    return total + product.price * item.quantity;
  }, 0);

  cartCount.textContent = String(count);
  cartItemLabel.textContent = `${count} produk`;
  cartSubtotal.textContent = rupiah.format(subtotal);
  cartTotal.textContent = rupiah.format(subtotal);
  orderButton.disabled = cart.length === 0;

  if (cart.length === 0) {
    cartItems.innerHTML = '<div class="empty-cart"><span class="empty-cart-icon" aria-hidden="true">＋</span><p>Keranjangmu masih kosong</p><span>Yuk, temukan sepatu yang cocok untukmu.</span></div>';
    return;
  }

  cartItems.innerHTML = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.productId);
    return `
      <article class="cart-row">
        <div class="cart-thumb"><img src="${product.image}" alt="" loading="lazy"></div>
        <div>
          <h3 class="cart-product-name">${product.name}</h3>
          <p class="cart-product-size">Ukuran ${item.size}</p>
          <p class="cart-product-price">${rupiah.format(product.price * item.quantity)}</p>
        </div>
        <div class="cart-controls">
          <div class="quantity-control" aria-label="Jumlah ${product.name} ukuran ${item.size}">
            <button type="button" data-cart-action="decrease" data-product-id="${item.productId}" data-size="${item.size}" aria-label="Kurangi jumlah">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-cart-action="increase" data-product-id="${item.productId}" data-size="${item.size}" aria-label="Tambah jumlah">+</button>
          </div>
          <button class="remove-item" type="button" data-cart-action="remove" data-product-id="${item.productId}" data-size="${item.size}">Hapus</button>
        </div>
      </article>
    `;
  }).join("");
}

function updateCart() {
  saveCart();
  renderCart();
}

function addToCart(productId, size) {
  const existing = cart.find((item) => item.productId === productId && item.size === size);
  if (existing) {
    if (existing.quantity >= 99) {
      window.alert("Jumlah maksimal untuk satu ukuran adalah 99.");
      return;
    }
    existing.quantity += 1;
  } else {
    cart.push({ productId, size, quantity: 1 });
  }
  updateCart();
  const button = document.querySelector(`[data-add-product="${productId}"]`);
  button.textContent = "✓";
  window.setTimeout(() => { button.textContent = "+"; }, 900);
}

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add-product]");
  if (!button) return;
  const select = document.querySelector(`#size-${button.dataset.addProduct}`);
  addToCart(button.dataset.addProduct, Number(select.value));
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-cart-action]");
  if (!button) return;
  const itemIndex = cart.findIndex((item) =>
    item.productId === button.dataset.productId && item.size === Number(button.dataset.size)
  );
  if (itemIndex < 0) return;

  if (button.dataset.cartAction === "remove") {
    cart.splice(itemIndex, 1);
  } else if (button.dataset.cartAction === "increase") {
    if (cart[itemIndex].quantity >= 99) {
      window.alert("Jumlah maksimal untuk satu ukuran adalah 99.");
      return;
    }
    cart[itemIndex].quantity += 1;
  } else if (button.dataset.cartAction === "decrease") {
    cart[itemIndex].quantity -= 1;
    if (cart[itemIndex].quantity === 0) cart.splice(itemIndex, 1);
  }
  updateCart();
});

document.querySelectorAll(".category-chip").forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    document.querySelectorAll(".category-chip").forEach((chip) => {
      const selected = chip === button;
      chip.classList.toggle("active", selected);
      chip.setAttribute("aria-pressed", String(selected));
    });
    renderProducts();
  });
});

searchInput.addEventListener("input", renderProducts);

orderButton.addEventListener("click", () => {
  if (cart.length > 0) checkoutDialog.showModal();
});

document.querySelector("#close-checkout").addEventListener("click", () => checkoutDialog.close());
checkoutDialog.addEventListener("click", (event) => {
  if (event.target === checkoutDialog) checkoutDialog.close();
});

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!checkoutForm.reportValidity() || cart.length === 0) return;

  const formData = new FormData(checkoutForm);
  const lines = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.productId);
    return `- ${product.name} | Ukuran ${item.size} | ${item.quantity} pasang | ${rupiah.format(product.price * item.quantity)}`;
  });
  const subtotal = cart.reduce((total, item) => {
    const product = products.find((entry) => entry.id === item.productId);
    return total + product.price * item.quantity;
  }, 0);
  const message = [
    "Halo admin Langkah, saya ingin memesan sepatu:",
    "",
    ...lines,
    "",
    `Total sementara: ${rupiah.format(subtotal)}`,
    "Mohon konfirmasi ketersediaan, ongkir, dan metode pembayaran.",
    "",
    `Nama: ${formData.get("name")}`,
    `WhatsApp: ${formData.get("phone")}`,
    `Alamat: ${formData.get("address")}`
  ].join("\n");
  const encodedMessage = encodeURIComponent(message);
  const whatsappAppUrl = `whatsapp://send?phone=${ADMIN_WHATSAPP}&text=${encodedMessage}`;
  const whatsappWebUrl = `https://wa.me/${ADMIN_WHATSAPP}?text=${encodedMessage}`;
  document.querySelector("#whatsapp-web-link").href = whatsappWebUrl;
  document.querySelector("#whatsapp-fallback").hidden = false;
  window.location.assign(whatsappAppUrl);
});

renderProducts();
renderCart();
