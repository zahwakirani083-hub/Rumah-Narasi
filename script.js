// ================================================
// script.js - Shared application logic
// ================================================

// ---- Product data used across search, products, cart, and checkout ----
const products = [
  {
    id: 1,
    name: "Bandung After Rain",
    price: 89000,
    image: "img/fict/bandung.jpg",
    category: "fiksi",
    author: "Clara Ng",
    genre: "Romance, Drama",
    published: "2019",
    synopsis:
      "Mengisahkan tentang pertemuan dua orang dengan luka masa lalu yang belum sembuh di kota Bandung. Hujan menjadi simbol kenangan, kehilangan, dan harapan baru.",
  },
  {
    id: 2,
    name: "3726 MDPL",
    price: 95000,
    image: "img/fict/3726.jpg",
    category: "fiksi",
    author: "J.S. Khairen",
    genre: "Adventure, Drama, Friendship",
    published: "2020",
    synopsis:
      "Berkisah tentang perjalanan sekelompok anak muda mendaki gunung 3726 mdpl. Di balik perjalanan fisik, mereka menghadapi konflik batin, persahabatan, dan pencarian jati diri.",
  },
  {
    id: 3,
    name: "Laut Bercerita",
    price: 98000,
    image: "img/fict/lautbercerita.jpg",
    category: "fiksi",
    author: "Leila S. Chudori",
    genre: "Historical Fiction, Drama",
    published: "2017",
    synopsis:
      "Novel ini mengangkat kisah aktivis mahasiswa yang hilang pada masa Orde Baru. Diceritakan dari sudut pandang korban dan keluarga yang ditinggalkan.",
  },
  {
    id: 4,
    name: "Rumah untuk Alie",
    price: 85000,
    image: "img/fict/alie.jpg",
    category: "fiksi",
    author: "Lenn Liu",
    genre: "Drama, Romance, Slice of Life",
    published: "2022",
    synopsis:
      "Alie, seorang perempuan yang berusaha menemukan arti rumah dalam hidupnya. Cerita ini menggambarkan proses healing dan menerima diri sendiri.",
  },
  {
    id: 5,
    name: "Malioboro at Midnight",
    price: 87000,
    image: "img/fict/malioboro.jpeg",
    category: "fiksi",
    author: "Skysphire",
    genre: "Romance, Drama, Youth",
    published: "2022",
    synopsis:
      "Menggambarkan pertemuan dua orang asing di Malioboro pada tengah malam. Momen kecil yang berubah menjadi hubungan penuh makna.",
  },
  {
    id: 6,
    name: "Atomic Habits",
    price: 145000,
    image: "img/nonfict/atomic.jpg",
    category: "nonfiksi",
    author: "James Clear",
    genre: "Self-improvement, Productivity",
    published: "16 Oktober 2018",
    synopsis:
      "Buku ini membahas bagaimana perubahan kecil (atomic habits) bisa menghasilkan hasil besar dalam jangka panjang melalui sistem kebiasaan sehari-hari.",
  },
  {
    id: 7,
    name: "The Psychology of Money",
    price: 135000,
    image: "img/nonfict/money.jpg",
    category: "nonfiksi",
    author: "Morgan Housel",
    genre: "Finance, Psychology",
    published: "8 September 2020",
    synopsis:
      "Mengelola uang bukan soal seberapa pintar kamu, tapi bagaimana perilakumu. Kisah nyata tentang pentingnya mindset sabar dan konsisten.",
  },
  {
    id: 8,
    name: "Filosofi Teras",
    price: 110000,
    image: "img/nonfict/filosofi.jpg",
    category: "nonfiksi",
    author: "Henry Manampiring",
    genre: "Self-improvement, Philosophy",
    published: "2018",
    synopsis:
      "Memperkenalkan filsafat Stoisisme dengan ringan. Bagaimana mengelola emosi dan fokus pada hal yang bisa kita kendalikan.",
  },
  {
    id: 9,
    name: "Thinking, Fast and Slow",
    price: 175000,
    image: "img/nonfict/thingking.jpg",
    category: "nonfiksi",
    author: "Daniel Kahneman",
    genre: "Psychology, Behavioral Economics",
    published: "25 Oktober 2011",
    synopsis:
      "Menjelaskan dua sistem berpikir manusia. Sistem cepat yang intuitif dan sistem lambat yang logis dan bagaimana keduanya memengaruhi keputusan kita.",
  },
  {
    id: 10,
    name: "The Alchemist",
    price: 115000,
    image: "img/nonfict/alchemist.jpg",
    category: "nonfiksi",
    author: "Paulo Coelho",
    genre: "Filosofi, Self-discovery",
    published: "1988",
    synopsis:
      "Mengisahkan perjalanan Santiago dalam mencari harta karun yang sebenarnya adalah perjalanan menemukan makna hidup dan impian.",
  },
  {
    id: 11,
    name: "Harry Potter and the Philosopher's Stone",
    price: 155000,
    image: "img/harpot/philosophers2.jpg",
    category: "harry-potter",
    author: "J.K. Rowling",
    genre: "Fantasy, Adventure",
    published: "26 Juni 1997",
    synopsis:
      "Harry Potter menemukan bahwa ia adalah penyihir dan masuk ke Hogwarts. Petualangan ajaib dimulai.",
  },
  {
    id: 12,
    name: "Harry Potter and the Chamber of Secrets",
    price: 155000,
    image: "img/harpot/chamber1.jpg",
    category: "harry-potter",
    author: "J.K. Rowling",
    genre: "Fantasy, Mystery",
    published: "2 Juli 1998",
    synopsis:
      "Misteri Kamar Rahasia terbuka kembali. Murid-murid diserang makhluk misterius, dan Harry harus mengungkap dalangnya.",
  },
  {
    id: 13,
    name: "Harry Potter and the Prisoner of Azkaban",
    price: 160000,
    image: "img/harpot/prisoner3.jpg",
    category: "harry-potter",
    author: "J.K. Rowling",
    genre: "Fantasy, Thriller",
    published: "8 Juli 1999",
    synopsis:
      "Seorang tahanan berbahaya kabur dari Azkaban dan diyakini mengejar Harry. Kebenaran yang terungkap jauh lebih kompleks.",
  },
  {
    id: 14,
    name: "Harry Potter and the Goblet of Fire",
    price: 175000,
    image: "img/harpot/goblet4.jpg",
    category: "harry-potter",
    author: "J.K. Rowling",
    genre: "Fantasy, Adventure",
    published: "8 Juli 2000",
    synopsis:
      "Harry terpilih mengikuti Turnamen Triwizard. Kompetisi berbahaya yang membawanya semakin dekat dengan kembalinya Voldemort.",
  },
  {
    id: 15,
    name: "Harry Potter and the Order of the Phoenix",
    price: 185000,
    image: "img/harpot/order5.jpg",
    category: "harry-potter",
    author: "J.K. Rowling",
    genre: "Fantasy, Drama",
    published: "21 Juni 2003",
    synopsis:
      "Kementerian Sihir menolak kembalinya Voldemort. Harry dan teman-temannya membentuk kelompok rahasia untuk melawan kegelapan.",
  },
  {
    id: 16,
    name: "Harry Potter and the Half-Blood Prince",
    price: 170000,
    image: "img/harpot/halfblood6.jpg",
    category: "harry-potter",
    author: "J.K. Rowling",
    genre: "Fantasy, Dark Fantasy",
    published: "16 Juli 2005",
    synopsis:
      "Harry mempelajari masa lalu Voldemort bersama Dumbledore. Rahasia besar terungkap tentang cara mengalahkan musuh terbesarnya.",
  },
  {
    id: 17,
    name: "Harry Potter and the Deathly Hallows",
    price: 195000,
    image: "img/harpot/deathly7.jpg",
    category: "harry-potter",
    author: "J.K. Rowling",
    genre: "Fantasy, Adventure, Drama",
    published: "21 Juli 2007",
    synopsis:
      "Harry, Ron, dan Hermione meninggalkan Hogwarts untuk menghancurkan Horcrux. Pertempuran terakhir melawan Voldemort yang menentukan segalanya.",
  },
];

// ---- Core app constants and page flags ----
const APP_STATE_KEY = "rumahNarasiAppState";
const GUEST_USER_ID = "guest";
const MAX_QTY = 30;
const ONGKIR = 10000;
const ACCOUNT_VIEWS = {
  LOGIN: "login",
  REGISTER: "register",
  DASHBOARD: "dashboard",
  PROFILE: "profile",
};

const currentPage = window.location.pathname.split("/").pop() || "index.html";
const isProductsPage = currentPage === "products.html";
const isCheckoutPage = currentPage === "checkout.html";
const isContactPage = currentPage === "contactus.html";
const isStaticSearchPage = [
  "index.html",
  "aboutus.html",
  "contactus.html",
].includes(currentPage);

// ---- Shared DOM references ----
const loader = document.querySelector(".loader");
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const searchInput = document.getElementById("searchInput");
const searchIcon =
  document.getElementById("searchIcon") ||
  searchInput?.closest(".search-box")?.querySelector("i");
const autocompleteList = document.getElementById("autocompleteList");
const cartIcon = document.getElementById("cartIcon");
const cartCount = document.getElementById("cartCount");
const cartModal = document.getElementById("cartModal");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const closeCart = document.getElementById("closeCart");
const detailModal = document.getElementById("detailModal");
const closeDetail = document.getElementById("closeDetail");

const productMap = new Map(products.map((product) => [product.id, product]));

let appState = loadAppState();
let cart = loadCartForCurrentUser();
let currentFilter = "all";
let searchTerm = "";
let activeNotaData = null;
let contactSuccessTimer = null;
let activeAccountView = ACCOUNT_VIEWS.LOGIN;

// ---- Application bootstrap ----
document.addEventListener("DOMContentLoaded", () => {
  hideLoader();
  bindCommonEvents();
  updateCartUI();
  initCurrentPage();
});

// ================================================
// Persistent user state and login helpers
// ================================================

function createUserProfile(id, name, email) {
  return {
    id,
    name,
    email,
    password: "",
    phone: "",
    address: "",
    searches: [],
    cart: [],
    orders: [],
    messages: [],
  };
}

function ensureUserFields(user) {
  if (!user || typeof user !== "object")
    return createUserProfile(GUEST_USER_ID, "Pengunjung", "");

  return {
    ...createUserProfile(
      user.id || GUEST_USER_ID,
      user.name || "Pengunjung",
      user.email || "",
    ),
    ...user,
    searches: Array.isArray(user.searches) ? user.searches : [],
    cart: Array.isArray(user.cart) ? user.cart : [],
    orders: Array.isArray(user.orders) ? user.orders : [],
    messages: Array.isArray(user.messages) ? user.messages : [],
  };
}

function loadAppState() {
  const fallback = {
    currentUserId: GUEST_USER_ID,
    users: {
      [GUEST_USER_ID]: createUserProfile(GUEST_USER_ID, "Pengunjung", ""),
    },
  };

  try {
    const storedState = JSON.parse(localStorage.getItem(APP_STATE_KEY));
    if (!storedState || typeof storedState !== "object") return fallback;
    if (!storedState.users || typeof storedState.users !== "object")
      return fallback;
    Object.keys(storedState.users).forEach((userId) => {
      storedState.users[userId] = ensureUserFields(storedState.users[userId]);
    });
    if (!storedState.users[GUEST_USER_ID])
      storedState.users[GUEST_USER_ID] = createUserProfile(
        GUEST_USER_ID,
        "Pengunjung",
        "",
      );
    if (
      !storedState.currentUserId ||
      !storedState.users[storedState.currentUserId]
    ) {
      storedState.currentUserId = GUEST_USER_ID;
    }
    return storedState;
  } catch (error) {
    return fallback;
  }
}

function saveAppState() {
  localStorage.setItem(APP_STATE_KEY, JSON.stringify(appState));
}

function getCurrentUser() {
  return (
    appState.users[appState.currentUserId] || appState.users[GUEST_USER_ID]
  );
}

function ensureUserProfile(userId, name, email) {
  if (!appState.users[userId]) {
    appState.users[userId] = createUserProfile(userId, name, email);
  }
  appState.users[userId] = ensureUserFields(appState.users[userId]);
  return appState.users[userId];
}

function normalizeCartItems(items) {
  return (Array.isArray(items) ? items : [])
    .map((item) => {
      const baseProduct = productMap.get(Number(item.id));
      const quantity = Math.max(
        1,
        Math.min(Number(item.quantity) || 1, MAX_QTY),
      );
      if (!baseProduct) return null;
      return { ...baseProduct, quantity };
    })
    .filter(Boolean);
}

function loadCartForCurrentUser() {
  const currentUser = getCurrentUser();
  const userCart = normalizeCartItems(currentUser.cart);
  if (userCart.length) return userCart;

  try {
    const legacyCart = normalizeCartItems(
      JSON.parse(localStorage.getItem("cart")) || [],
    );
    if (legacyCart.length && currentUser.id === GUEST_USER_ID) {
      currentUser.cart = legacyCart.map((item) => ({
        id: item.id,
        quantity: item.quantity,
      }));
      saveAppState();
    }
    return legacyCart;
  } catch (error) {
    return [];
  }
}

function setCartForCurrentUser() {
  const currentUser = getCurrentUser();
  currentUser.cart = cart.map((item) => ({
    id: item.id,
    quantity: item.quantity,
  }));
  saveAppState();
  localStorage.setItem("cart", JSON.stringify(currentUser.cart));
  updateCartUI();
  renderAccountPanel();
}

function mergeGuestActivityIntoUser(targetUser) {
  const guestUser = appState.users[GUEST_USER_ID];
  if (!guestUser || targetUser.id === GUEST_USER_ID) return;

  targetUser.searches = [...guestUser.searches, ...targetUser.searches].slice(
    0,
    20,
  );
  if (!targetUser.orders.length && guestUser.orders.length)
    targetUser.orders = [...guestUser.orders];
  if (!targetUser.messages.length && guestUser.messages.length)
    targetUser.messages = [...guestUser.messages];
  if (!targetUser.cart.length && guestUser.cart.length)
    targetUser.cart = [...guestUser.cart];

  guestUser.searches = [];
  guestUser.orders = [];
  guestUser.messages = [];
  guestUser.cart = [];
}

function registerUser(name, email, password) {
  const userId = email.trim().toLowerCase();
  const currentUser = getCurrentUser();
  if (appState.users[userId] && userId !== GUEST_USER_ID) {
    return {
      ok: false,
      message:
        "Email ini sudah terdaftar. Silakan masuk ke akun yang sudah ada.",
    };
  }

  const nextUser = ensureUserProfile(userId, name.trim(), email.trim());

  if (currentUser.id === GUEST_USER_ID) mergeGuestActivityIntoUser(nextUser);

  nextUser.name = name.trim();
  nextUser.email = email.trim();
  nextUser.password = password;
  appState.currentUserId = userId;
  activeAccountView = ACCOUNT_VIEWS.DASHBOARD;
  saveAppState();
  cart = loadCartForCurrentUser();
  updateCartUI();
  renderAccountPanel();
  closeAccountPanel();
  refreshActivePage();
  return { ok: true };
}

function loginUser(email, password) {
  const userId = email.trim().toLowerCase();
  const nextUser = appState.users[userId];
  if (!nextUser || userId === GUEST_USER_ID) {
    return {
      ok: false,
      message: "Akun belum terdaftar. Silakan daftar terlebih dahulu.",
    };
  }
  if ((nextUser.password || "") !== password) {
    return { ok: false, message: "Email atau kata sandi tidak sesuai." };
  }

  appState.currentUserId = userId;
  activeAccountView = ACCOUNT_VIEWS.DASHBOARD;
  saveAppState();
  cart = loadCartForCurrentUser();
  updateCartUI();
  renderAccountPanel();
  closeAccountPanel();
  refreshActivePage();
  return { ok: true };
}

function logoutUser() {
  appState.currentUserId = GUEST_USER_ID;
  activeAccountView = ACCOUNT_VIEWS.LOGIN;
  saveAppState();
  cart = loadCartForCurrentUser();
  updateCartUI();
  renderAccountPanel();
  closeAccountPanel();
  refreshActivePage();
}

function recordSearch(query, source) {
  const value = query.trim();
  if (!value) return;

  const currentUser = getCurrentUser();
  const latestSearch = currentUser.searches[0];
  if (
    latestSearch &&
    latestSearch.query.toLowerCase() === value.toLowerCase() &&
    latestSearch.source === source
  )
    return;

  currentUser.searches.unshift({
    query: value,
    source,
    at: new Date().toISOString(),
  });
  currentUser.searches = currentUser.searches.slice(0, 20);
  saveAppState();
  renderAccountPanel();
}

function recordContactMessage(name, email, message) {
  const currentUser = getCurrentUser();
  currentUser.messages.unshift({
    name,
    email,
    message,
    at: new Date().toISOString(),
  });
  currentUser.messages = currentUser.messages.slice(0, 10);
  saveAppState();
  renderAccountPanel();
}

function recordOrder(orderData) {
  const currentUser = getCurrentUser();
  currentUser.orders.unshift(orderData);
  currentUser.orders = currentUser.orders.slice(0, 20);
  currentUser.cart = [];
  saveAppState();
  renderAccountPanel();
}

function requireLogin(actionLabel) {
  return false;
}

function setActiveAccountView(view) {
  activeAccountView = view;
  renderAccountPanel();
}

// ================================================
// Shared UI helpers
// ================================================

function hideLoader() {
  setTimeout(() => loader?.classList.add("hidden"), 700);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function highlightMatch(text, query) {
  const lowerText = text.toLowerCase();
  const lowerQuery = query.toLowerCase();
  const matchIndex = lowerText.indexOf(lowerQuery);
  if (matchIndex === -1) return escapeHtml(text);

  return (
    escapeHtml(text.slice(0, matchIndex)) +
    `<strong style="color:#1e40af;">${escapeHtml(text.slice(matchIndex, matchIndex + query.length))}</strong>` +
    escapeHtml(text.slice(matchIndex + query.length))
  );
}

function getCategoryLabel(category) {
  return (
    {
      fiksi: "Fiksi",
      nonfiksi: "Non-Fiksi",
      "harry-potter": "Special Series",
    }[category] || category
  );
}

function getCategoryIcon(category) {
  return category === "harry-potter"
    ? "⭐"
    : category === "nonfiksi"
      ? "🧠"
      : "📖";
}

function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);
}

function getSearchMatches(query) {
  const normalized = query.toLowerCase();
  return products.filter((product) => {
    return (
      product.name.toLowerCase().includes(normalized) ||
      product.author.toLowerCase().includes(normalized)
    );
  });
}

function submitSearchToProducts(query, source) {
  const value = query.trim();
  if (!value) return;
  recordSearch(value, source);
  window.location.href = `products.html?q=${encodeURIComponent(value)}`;
}

function renderAutocompleteResults(query, mode) {
  if (!autocompleteList) return;

  const value = query.trim();
  if (value.length < 1) {
    autocompleteList.classList.remove("show");
    autocompleteList.innerHTML = "";
    return;
  }

  const matches = getSearchMatches(value).slice(0, 7);
  if (!matches.length) {
    autocompleteList.innerHTML = `<div class="autocomplete-empty">Pencarian "${escapeHtml(value)}" terhadap buku di Rumah Narasi tidak tersedia.</div>`;
    autocompleteList.classList.add("show");
    return;
  }

  autocompleteList.innerHTML = matches
    .map((product) => {
      return `
        <button
          type="button"
          class="autocomplete-item"
          data-suggestion-name="${escapeHtml(product.name)}"
          data-suggestion-mode="${mode}"
        >
          <span>${getCategoryIcon(product.category)}</span>
          <div class="ac-info">
            <div class="ac-title">${highlightMatch(product.name, value)}</div>
            <div class="ac-sub">oleh ${escapeHtml(product.author)}</div>
          </div>
        </button>`;
    })
    .join("");

  autocompleteList.classList.add("show");
}

function updateCartUI() {
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  if (cartCount) cartCount.textContent = totalQuantity;
  if (cartTotal) cartTotal.textContent = formatRupiah(totalPrice);
}

// ================================================
// Login and user activity panel
// ================================================

function injectAccountUI() {
  const headerActions = document.querySelector(".header-actions");
  if (headerActions && !document.getElementById("accountTrigger")) {
    const accountButton = `
      <button class="account-trigger" id="accountTrigger" type="button" aria-label="Akun Pengguna">
        <i class="fas fa-user-circle"></i>
        <span id="accountTriggerText">Masuk</span>
      </button>`;

    if (cartIcon) {
      cartIcon.insertAdjacentHTML("beforebegin", accountButton);
    } else {
      headerActions.insertAdjacentHTML("beforeend", accountButton);
    }
  }

  if (!document.getElementById("accountOverlay")) {
    document.body.insertAdjacentHTML(
      "beforeend",
      `
        <div class="account-overlay" id="accountOverlay">
          <div class="account-modal">
            <button class="account-close" id="accountCloseBtn" type="button" aria-label="Tutup">&times;</button>
            <div class="account-modal-body" id="accountModalBody"></div>
          </div>
        </div>`,
    );
  }
}

function renderAccountPanel() {
  const accountTriggerText = document.getElementById("accountTriggerText");
  const accountModalBody = document.getElementById("accountModalBody");
  const currentUser = getCurrentUser();
  if (!accountModalBody) return;

  if (accountTriggerText) {
    accountTriggerText.textContent =
      currentUser.id === GUEST_USER_ID
        ? "Login"
        : currentUser.name.split(" ")[0];
  }

  if (currentUser.id === GUEST_USER_ID) {
    const isLoginView = activeAccountView !== ACCOUNT_VIEWS.REGISTER;
    accountModalBody.innerHTML = `
      <div class="account-section">
        <h3>Akun Rumah Narasi</h3>
      </div>
      <div class="account-switcher">
        <button class="account-switch-btn ${isLoginView ? "active" : ""}" type="button" data-account-view="${ACCOUNT_VIEWS.LOGIN}">Login</button>
        <button class="account-switch-btn ${!isLoginView ? "active" : ""}" type="button" data-account-view="${ACCOUNT_VIEWS.REGISTER}">Daftar</button>
      </div>
      <form class="account-form ${isLoginView ? "" : "hidden"}" id="accountLoginForm">
        <label class="account-label" for="loginEmail">Email</label>
        <input class="account-input" id="loginEmail" type="email" placeholder="email@contoh.com" required />
        <label class="account-label" for="loginPassword">Kata Sandi</label>
        <input class="account-input" id="loginPassword" type="password" placeholder="Masukkan kata sandi" required />
        <p class="account-error" id="accountLoginError"></p>
        <button class="account-submit" id="accountLoginBtn" type="submit">Masuk ke Akun</button>
      </form>
      <form class="account-form ${isLoginView ? "hidden" : ""}" id="accountRegisterForm">
        <label class="account-label" for="registerName">Nama Lengkap</label>
        <input class="account-input" id="registerName" type="text" placeholder="Nama lengkap" required />
        <label class="account-label" for="registerEmail">Email</label>
        <input class="account-input" id="registerEmail" type="email" placeholder="email@contoh.com" required />
        <label class="account-label" for="registerPassword">Kata Sandi</label>
        <input class="account-input" id="registerPassword" type="password" placeholder="Buat kata sandi" required />
        <label class="account-label" for="registerConfirmPassword">Konfirmasi Kata Sandi</label>
        <input class="account-input" id="registerConfirmPassword" type="password" placeholder="Ulangi kata sandi" required />
        <p class="account-error" id="accountRegisterError"></p>
        <button class="account-submit" id="accountRegisterBtn" type="submit">Daftar Akun Baru</button>
      </form>`;
    return;
  }

  const cartSummary = currentUser.cart.length
    ? currentUser.cart
        .map(
          (item) =>
            `<li>${escapeHtml(productMap.get(item.id)?.name || "Produk")} <strong>${item.quantity}x</strong></li>`,
        )
        .join("")
    : "<li>Keranjang masih kosong.</li>";

  const searchSummary = currentUser.searches.length
    ? currentUser.searches
        .slice(0, 6)
        .map((item) => `<li>${escapeHtml(item.query)}</li>`)
        .join("")
    : "<li>Belum ada pencarian.</li>";

  const orderSummary = currentUser.orders.length
    ? currentUser.orders
        .slice(0, 6)
        .map(
          (order) =>
            `<li><strong>${escapeHtml(order.orderId)}</strong><span>${escapeHtml(order.dateLabel)}</span><span>${formatRupiah(order.total)}</span></li>`,
        )
        .join("")
    : "<li>Belum ada riwayat pesanan.</li>";

  const messageSummary = currentUser.messages.length
    ? currentUser.messages
        .slice(0, 4)
        .map(
          (item) =>
            `<li>${escapeHtml(item.message.slice(0, 60))}${item.message.length > 60 ? "..." : ""}</li>`,
        )
        .join("")
    : "<li>Belum ada pesan yang tersimpan.</li>";

  const orderStatus = currentUser.orders.length
    ? currentUser.orders
        .slice(0, 4)
        .map(
          (order) =>
            `<li><strong>${escapeHtml(order.orderId)}</strong><span>${escapeHtml(order.status || "Pesanan diterima")}</span></li>`,
        )
        .join("")
    : "<li>Belum ada status pesanan.</li>";

  const isDashboardView = activeAccountView !== ACCOUNT_VIEWS.PROFILE;

  accountModalBody.innerHTML = `
    <div class="account-section">
      <h3>${escapeHtml(currentUser.name)}</h3>
      <p class="account-lead">${escapeHtml(currentUser.email)}</p>
    </div>
    <div class="account-switcher">
      <button class="account-switch-btn ${isDashboardView ? "active" : ""}" type="button" data-account-view="${ACCOUNT_VIEWS.DASHBOARD}">Ringkasan</button>
      <button class="account-switch-btn ${!isDashboardView ? "active" : ""}" type="button" data-account-view="${ACCOUNT_VIEWS.PROFILE}">Setelan Akun</button>
    </div>
    <div class="account-view ${isDashboardView ? "" : "hidden"}" id="accountDashboardView">
      <div class="account-summary-grid">
        <div class="account-card">
          <h4>Pencarian Terakhir</h4>
          <ul>${searchSummary}</ul>
        </div>
        <div class="account-card">
          <h4>Keranjang Aktif</h4>
          <ul>${cartSummary}</ul>
        </div>
        <div class="account-card">
          <h4>Riwayat Pembelian</h4>
          <ul>${orderSummary}</ul>
        </div>
        <div class="account-card">
          <h4>Status Pesanan</h4>
          <ul>${orderStatus}</ul>
        </div>
        <div class="account-card">
          <h4>Pesan Tersimpan</h4>
          <ul>${messageSummary}</ul>
        </div>
      </div>
    </div>
    <div class="account-view ${isDashboardView ? "hidden" : ""}" id="accountProfileView">
      <div class="account-summary-grid">
        <div class="account-card">
          <h4>Profil Akun</h4>
          <ul>
            <li><strong>Nama:</strong><span>${escapeHtml(currentUser.name)}</span></li>
            <li><strong>Email:</strong><span>${escapeHtml(currentUser.email)}</span></li>
            <li><strong>Total Pesanan:</strong><span>${currentUser.orders.length} transaksi</span></li>
          </ul>
        </div>
        <div class="account-card">
          <h4>Aktivitas Akun</h4>
          <ul>
            <li><strong>Keranjang:</strong><span>${currentUser.cart.length} item aktif</span></li>
            <li><strong>Pesan:</strong><span>${currentUser.messages.length} pesan tersimpan</span></li>
            <li><strong>Pencarian:</strong><span>${currentUser.searches.length} riwayat</span></li>
          </ul>
        </div>
      </div>
    </div>
    <button class="account-logout" id="accountLogoutBtn" type="button">Keluar dari Akun</button>`;
}

function openAccountPanel() {
  document.getElementById("accountOverlay")?.classList.add("active");
}

function closeAccountPanel() {
  document.getElementById("accountOverlay")?.classList.remove("active");
}

function bindAccountEvents() {
  document.addEventListener("click", (event) => {
    if (event.target.closest("#accountTrigger")) openAccountPanel();
    if (event.target.closest("#accountCloseBtn")) closeAccountPanel();
    if (event.target === document.getElementById("accountOverlay"))
      closeAccountPanel();
    if (event.target.closest("#accountLogoutBtn")) logoutUser();
    const switchButton = event.target.closest("[data-account-view]");
    if (switchButton)
      setActiveAccountView(
        switchButton.dataset.accountView || ACCOUNT_VIEWS.LOGIN,
      );
  });

  document.addEventListener("submit", (event) => {
    if (event.target.matches("#accountLoginForm")) {
      event.preventDefault();

      const loginEmail = document.getElementById("loginEmail");
      const loginPassword = document.getElementById("loginPassword");
      const accountLoginError = document.getElementById("accountLoginError");
      const email = loginEmail?.value?.trim() || "";
      const password = loginPassword?.value || "";

      if (!email || !password || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (accountLoginError)
          accountLoginError.textContent =
            "Email dan kata sandi harus diisi dengan benar.";
        return;
      }

      const loginResult = loginUser(email, password);
      if (!loginResult.ok) {
        if (accountLoginError)
          accountLoginError.textContent = loginResult.message;
        return;
      }

      if (accountLoginError) accountLoginError.textContent = "";
    }

    if (event.target.matches("#accountRegisterForm")) {
      event.preventDefault();

      const registerName = document.getElementById("registerName");
      const registerEmail = document.getElementById("registerEmail");
      const registerPassword = document.getElementById("registerPassword");
      const registerConfirmPassword = document.getElementById(
        "registerConfirmPassword",
      );
      const accountRegisterError = document.getElementById(
        "accountRegisterError",
      );
      const name = registerName?.value?.trim() || "";
      const email = registerEmail?.value?.trim() || "";
      const password = registerPassword?.value || "";
      const confirmPassword = registerConfirmPassword?.value || "";

      if (
        !name ||
        !email ||
        !password ||
        !confirmPassword ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ) {
        if (accountRegisterError)
          accountRegisterError.textContent =
            "Semua data pendaftaran harus diisi dengan benar.";
        return;
      }

      if (password.length < 6) {
        if (accountRegisterError)
          accountRegisterError.textContent = "Kata sandi minimal 6 karakter.";
        return;
      }

      if (password !== confirmPassword) {
        if (accountRegisterError)
          accountRegisterError.textContent =
            "Konfirmasi kata sandi tidak cocok.";
        return;
      }

      const registerResult = registerUser(name, email, password);
      if (!registerResult.ok) {
        if (accountRegisterError)
          accountRegisterError.textContent = registerResult.message;
        return;
      }

      if (accountRegisterError) accountRegisterError.textContent = "";
    }
  });
}

// ================================================
// Shared events
// ================================================

function bindCommonEvents() {
  hamburger?.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu?.classList.toggle("active");
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".search-box"))
      autocompleteList?.classList.remove("show");
    if (event.target === cartModal) cartModal?.classList.remove("active");
    if (event.target === detailModal) detailModal?.classList.remove("active");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    cartModal?.classList.remove("active");
    detailModal?.classList.remove("active");
    autocompleteList?.classList.remove("show");
    closeAccountPanel();
    closeContactSuccess();
  });

  closeCart?.addEventListener("click", () =>
    cartModal?.classList.remove("active"),
  );
  closeDetail?.addEventListener("click", (event) => {
    event.preventDefault();
    detailModal?.classList.remove("active");
  });

  if (cartIcon && !isCheckoutPage) {
    cartIcon.addEventListener("click", () => {
      if (!cartModal) {
        window.location.href = "products.html";
        return;
      }
      cartModal.classList.add("active");
      renderCartItems();
    });
  }

  if (isCheckoutPage && cartIcon) {
    cartIcon.addEventListener("click", () => {
      window.location.href = "products.html";
    });
  }

  document.querySelector(".checkout-btn")?.addEventListener("click", () => {
    if (!cart.length) {
      alert("Keranjang kosong!");
      return;
    }
    window.location.href = "checkout.html";
  });

  document
    .getElementById("contactForm")
    ?.addEventListener("submit", (event) => {
      event.preventDefault();
    });

  bindImageFallbacks();
}

function initCurrentPage() {
  if (isProductsPage) {
    initProductsPage();
    return;
  }

  if (isCheckoutPage) {
    initCheckoutPage();
    return;
  }

  if (isContactPage) initContactPage();
  if (isStaticSearchPage) initStaticSearchPage();
}

// ================================================
// Shared search logic for index/about/contact
// ================================================

function initStaticSearchPage() {
  if (!searchInput) return;

  const submitSearch = () =>
    submitSearchToProducts(searchInput.value, `${currentPage}-search`);

  searchInput.addEventListener("input", (event) => {
    renderAutocompleteResults(event.target.value, "redirect");
  });

  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      submitSearch();
    }
  });

  searchIcon?.addEventListener("click", submitSearch);

  autocompleteList?.addEventListener("click", (event) => {
    const suggestion = event.target.closest("[data-suggestion-name]");
    if (!suggestion) return;
    submitSearchToProducts(
      suggestion.dataset.suggestionName || "",
      `${currentPage}-autocomplete`,
    );
  });
}

// ================================================
// Products page logic
// ================================================

function initProductsPage() {
  const params = new URLSearchParams(window.location.search);
  const query = params.get("q");
  if (query && searchInput) {
    searchInput.value = query;
    searchTerm = query;
    recordSearch(query, "products-query");
  }

  bindProductsEvents();
  renderProducts();
}

function bindProductsEvents() {
  const productsGrid = document.getElementById("productsGrid");

  searchInput?.addEventListener("input", (event) => {
    searchTerm = event.target.value.trim();
    renderProducts();
    renderAutocompleteResults(searchTerm, "filter");
  });

  searchInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      searchTerm = searchInput.value.trim();
      recordSearch(searchTerm, "products-search");
      autocompleteList?.classList.remove("show");
      renderProducts();
    }
  });

  searchIcon?.addEventListener("click", () => {
    searchTerm = searchInput?.value?.trim() || "";
    recordSearch(searchTerm, "products-search");
    autocompleteList?.classList.remove("show");
    renderProducts();
  });

  autocompleteList?.addEventListener("click", (event) => {
    const suggestion = event.target.closest("[data-suggestion-name]");
    if (!suggestion || !searchInput) return;
    searchInput.value = suggestion.dataset.suggestionName || "";
    searchTerm = searchInput.value.trim();
    recordSearch(searchTerm, "products-autocomplete");
    autocompleteList.classList.remove("show");
    renderProducts();
  });

  document.querySelectorAll(".tab-btn").forEach((button) => {
    button.addEventListener("click", (event) => {
      document
        .querySelectorAll(".tab-btn")
        .forEach((tab) => tab.classList.remove("active"));
      event.currentTarget.classList.add("active");
      currentFilter = event.currentTarget.dataset.category || "all";
      renderProducts();
    });
  });

  productsGrid?.addEventListener("click", (event) => {
    const actionTarget = event.target.closest("[data-action]");
    if (!actionTarget) return;

    const action = actionTarget.dataset.action;
    const productId = Number(actionTarget.dataset.productId);

    if (action === "show-detail") showDetail(productId);
    if (action === "qty-minus") changeProductQty(productId, -1);
    if (action === "qty-plus") changeProductQty(productId, 1);
    if (action === "add-to-cart") addSelectedProductToCart(productId);
  });

  cartItems?.addEventListener("click", (event) => {
    const control = event.target.closest("[data-cart-action]");
    if (!control) return;

    const itemIndex = Number(control.dataset.cartIndex);
    const cartAction = control.dataset.cartAction;

    if (cartAction === "decrease") updateCartQuantity(itemIndex, -1);
    if (cartAction === "increase") updateCartQuantity(itemIndex, 1);
    if (cartAction === "remove") removeCartItem(itemIndex);
  });
}

function renderProducts() {
  const productsGrid = document.getElementById("productsGrid");
  const resultCount = document.getElementById("resultCount");
  if (!productsGrid) return;

  const filteredProducts = products.filter((product) => {
    const matchCategory =
      currentFilter === "all" || product.category === currentFilter;
    const matchSearch =
      !searchTerm ||
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.author.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  if (resultCount) {
    resultCount.innerHTML = `Menampilkan <strong>${filteredProducts.length}</strong> buku`;
  }

  if (!filteredProducts.length) {
    productsGrid.innerHTML = `
      <div class="no-results">
        <div class="no-results-icon"><i class="fas fa-search"></i></div>
        <h3>Buku tidak ditemukan</h3>
        <p>${searchTerm ? `Pencarian "${escapeHtml(searchTerm)}" terhadap buku di Rumah Narasi tidak tersedia.` : "Coba kata kunci lain atau pilih kategori berbeda."}</p>
      </div>`;
    return;
  }

  productsGrid.innerHTML = filteredProducts
    .map((product) => {
      const badgeClass =
        product.category === "harry-potter"
          ? "badge-special"
          : product.category === "nonfiksi"
            ? "badge-nonfiksi"
            : "badge-fiksi";

      return `
        <div class="product-card" data-product-id="${product.id}">
          <div class="product-image">
            <img src="${product.image}" alt="${escapeHtml(product.name)}" onerror="this.src='img/placeholder.jpg'">
            <div class="product-badge ${badgeClass}">${getCategoryIcon(product.category)} ${getCategoryLabel(product.category)}</div>
          </div>
          <div class="product-info">
            <h3 class="product-title" data-action="show-detail" data-product-id="${product.id}" title="Klik untuk lihat detail">${escapeHtml(product.name)}</h3>
            <div class="product-author">oleh ${escapeHtml(product.author)}</div>
            <div class="product-price">${formatRupiah(product.price)}</div>
            <div class="qty-wrapper">
              <div class="qty-selector" id="qtyBox-${product.id}">
                <button type="button" data-action="qty-minus" data-product-id="${product.id}" id="btnMinus-${product.id}">−</button>
                <span id="qty-${product.id}">0</span>
                <button type="button" data-action="qty-plus" data-product-id="${product.id}" id="btnPlus-${product.id}">+</button>
              </div>
              <div class="qty-error" id="qtyErr-${product.id}">Minimal pembelian adalah 1</div>
            </div>
            <button class="add-to-cart" id="addBtn-${product.id}" type="button" data-action="add-to-cart" data-product-id="${product.id}">
              Tambah ke Keranjang
            </button>
          </div>
        </div>`;
    })
    .join("");

  productsGrid.querySelectorAll(".product-card").forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(24px)";
    card.style.transition = "opacity 0.4s ease, transform 0.4s ease";
    setTimeout(() => {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, index * 55);
  });
}

function changeProductQty(productId, delta) {
  const quantityElement = document.getElementById(`qty-${productId}`);
  const plusButton = document.getElementById(`btnPlus-${productId}`);
  const errorElement = document.getElementById(`qtyErr-${productId}`);
  if (!quantityElement) return;

  let nextQuantity = Number(quantityElement.textContent) + delta;
  nextQuantity = Math.max(0, Math.min(MAX_QTY, nextQuantity));
  quantityElement.textContent = String(nextQuantity);
  if (plusButton) plusButton.disabled = nextQuantity >= MAX_QTY;
  if (nextQuantity > 0 && errorElement) errorElement.style.display = "none";
}

function addSelectedProductToCart(productId) {
  const quantityElement = document.getElementById(`qty-${productId}`);
  const errorElement = document.getElementById(`qtyErr-${productId}`);
  const addButton = document.getElementById(`addBtn-${productId}`);
  const requestedQuantity = Number(quantityElement?.textContent || 0);
  const product = productMap.get(productId);
  const existingCartItem = cart.find((item) => item.id === productId);

  if (!product) return;
  if (requestedQuantity < 1) {
    if (errorElement) errorElement.style.display = "block";
    if (addButton) {
      addButton.classList.add("error-shake");
      setTimeout(() => addButton.classList.remove("error-shake"), 400);
    }
    return;
  }

  if (existingCartItem) {
    if (existingCartItem.quantity + requestedQuantity > MAX_QTY) {
      alert(`Maksimal ${MAX_QTY} buku per judul!`);
      return;
    }
    existingCartItem.quantity += requestedQuantity;
  } else {
    cart.push({ ...product, quantity: requestedQuantity });
  }

  setCartForCurrentUser();
  renderCartItems();

  if (quantityElement) quantityElement.textContent = "0";
  if (errorElement) errorElement.style.display = "none";
  const plusButton = document.getElementById(`btnPlus-${productId}`);
  if (plusButton) plusButton.disabled = false;
  if (addButton) {
    const originalText = addButton.textContent;
    addButton.textContent = "Ditambahkan";
    addButton.style.background = "linear-gradient(135deg,#10b981,#059669)";
    setTimeout(() => {
      addButton.textContent = originalText;
      addButton.style.background = "";
    }, 1300);
  }
}

function renderCartItems() {
  if (!cartItems) return;

  if (!cart.length) {
    cartItems.innerHTML =
      '<p style="text-align:center;padding:2rem;color:#9ca3af;">Keranjang kosong</p>';
    return;
  }

  cartItems.innerHTML = cart
    .map((item, index) => {
      return `
        <div class="cart-item">
          <div class="cart-item-info" style="flex:1;">
            <h4>${escapeHtml(item.name)}</h4>
            <div class="item-price">${formatRupiah(item.price)} x ${item.quantity} = <strong>${formatRupiah(item.price * item.quantity)}</strong></div>
            <div class="quantity-controls">
              <button class="qty-btn" type="button" data-cart-action="decrease" data-cart-index="${index}">−</button>
              <span>${item.quantity}</span>
              <button class="qty-btn" type="button" data-cart-action="increase" data-cart-index="${index}">+</button>
              <button class="qty-btn" type="button" style="background:#ef4444;color:white;border-color:#ef4444;" data-cart-action="remove" data-cart-index="${index}">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
        </div>`;
    })
    .join("");
}

function updateCartQuantity(index, delta) {
  if (!cart[index]) return;
  const nextQuantity = cart[index].quantity + delta;
  if (nextQuantity < 1) {
    removeCartItem(index);
    return;
  }
  if (nextQuantity > MAX_QTY) {
    alert(`Maksimal ${MAX_QTY} buku per judul!`);
    return;
  }

  cart[index].quantity = nextQuantity;
  setCartForCurrentUser();
  renderCartItems();
}

function removeCartItem(index) {
  cart.splice(index, 1);
  setCartForCurrentUser();
  renderCartItems();
}

function showDetail(productId) {
  const product = productMap.get(productId);
  if (!product || !detailModal) return;

  document.getElementById("infoTitle").textContent = product.name;
  document.getElementById("infoPrice").textContent = formatRupiah(
    product.price,
  );
  document.getElementById("infoAuthor").textContent = product.author;
  document.getElementById("infoGenre").textContent = product.genre;
  document.getElementById("infoPublished").textContent = product.published;
  document.getElementById("infoSynopsis").textContent = product.synopsis;
  document.getElementById("detailImage").src = product.image;
  document.getElementById("detailAddToCart").onclick = () => {
    const existingCartItem = cart.find((item) => item.id === product.id);

    if (existingCartItem) {
      if (existingCartItem.quantity + 1 > MAX_QTY) {
        alert(`Maksimal ${MAX_QTY} buku per judul!`);
        return;
      }
      existingCartItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    setCartForCurrentUser();
    renderCartItems();
    detailModal.classList.remove("active");
  };
  detailModal.classList.add("active");
}

// ================================================
// Contact page logic
// ================================================

function initContactPage() {
  const contactSubmit = document.getElementById("contactSubmit");
  const successOverlay = document.getElementById("successOverlay");
  const successCloseBtn = document.getElementById("successCloseBtn");

  contactSubmit?.addEventListener("click", () => {
    const name = document.getElementById("contactName")?.value?.trim() || "";
    const phone = document.getElementById("contactPhone")?.value?.trim() || "";
    const email = document.getElementById("contactEmail")?.value?.trim() || "";
    const message =
      document.getElementById("contactMessage")?.value?.trim() || "";

    if (!name || !phone || !email || !message) {
      document
        .querySelectorAll(".contact-form input, .contact-form textarea")
        .forEach((field) => {
          if (!field.value.trim()) {
            field.style.borderColor = "#ef4444";
            setTimeout(() => {
              field.style.borderColor = "";
            }, 2000);
          }
        });
      return;
    }

    recordContactMessage(name, email, message);

    const sendingName = document.getElementById("sendingName");
    const successName = document.getElementById("sName");
    if (sendingName) sendingName.textContent = name;
    if (successName) successName.textContent = name;

    successOverlay?.classList.add("active", "is-loading");
    clearTimeout(contactSuccessTimer);
    contactSuccessTimer = setTimeout(() => {
      successOverlay?.classList.remove("is-loading");
    }, 700);
  });

  successCloseBtn?.addEventListener("click", closeContactSuccess);

  successOverlay?.addEventListener("click", (event) => {
    if (event.target === event.currentTarget) {
      closeContactSuccess();
    }
  });
}

function closeContactSuccess() {
  clearTimeout(contactSuccessTimer);
  const successOverlay = document.getElementById("successOverlay");
  successOverlay?.classList.remove("active", "is-loading");

  ["contactName", "contactPhone", "contactEmail", "contactMessage"].forEach(
    (fieldId) => {
      const field = document.getElementById(fieldId);
      if (!field) return;
      field.value = "";
    },
  );
}

// ================================================
// Checkout page logic
// ================================================

function initCheckoutPage() {
  bindCheckoutHeaderSearch();
  renderCheckoutPage();
  bindCheckoutStaticEvents();
}

function bindCheckoutHeaderSearch() {
  if (!searchInput) return;

  const runCheckoutSearch = () =>
    submitSearchToProducts(searchInput.value, "checkout-search");

  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      runCheckoutSearch();
    }
  });

  searchIcon?.addEventListener("click", runCheckoutSearch);
}

function renderCheckoutPage() {
  const mainContent = document.getElementById("mainContent");
  if (!mainContent) return;

  if (!cart.length) {
    mainContent.innerHTML = `
      <div class="container empty-cart-msg">
        <i class="fas fa-shopping-cart"></i>
        <h2>Keranjang Kosong</h2>
        <p>Kamu belum menambahkan buku apapun ke keranjang.</p>
        <a href="products.html" class="btn btn-primary empty-cart-link">
          <i class="fas fa-arrow-left"></i>Kembali Belanja
        </a>
      </div>`;
    return;
  }

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const total = subtotal + ONGKIR;
  const totalItem = cart.reduce((sum, item) => sum + item.quantity, 0);
  mainContent.innerHTML = `
    <div class="checkout-layout">
      <div class="left-col">
        <div class="co-card">
          <div class="co-card-head">
            <div class="head-icon"><i class="fas fa-user"></i></div>
            <h3>Data Pelanggan</h3>
          </div>
          <div class="co-card-body">
            <div class="form-row">
              <div class="form-group">
                <label>Nama Lengkap *</label>
                <input type="text" id="coName" placeholder="Nama lengkap kamu" />
                <div class="field-error" id="errName">Nama wajib diisi</div>
              </div>
              <div class="form-group">
                <label>No. Telepon *</label>
                <input type="tel" id="coPhone" placeholder="08xx-xxxx-xxxx" />
                <div class="field-error" id="errPhone">Nomor telepon wajib diisi</div>
              </div>
            </div>
            <div class="form-group">
              <label>Email *</label>
              <input type="email" id="coEmail" placeholder="email@contoh.com" />
              <div class="field-error" id="errEmail">Email wajib diisi dengan format yang benar</div>
            </div>
            <div class="form-group">
              <label>Alamat Pengiriman *</label>
              <textarea id="coAddress" rows="3" placeholder="Jl. Nama Jalan No. XX, Kelurahan, Kecamatan, Kota, Provinsi, Kode Pos"></textarea>
              <div class="field-error" id="errAddress">Alamat wajib diisi</div>
            </div>
          </div>
        </div>
        <div class="co-card">
          <div class="co-card-head">
            <div class="head-icon"><i class="fas fa-credit-card"></i></div>
            <h3>Metode Pembayaran</h3>
          </div>
          <div class="co-card-body">
            <div class="pay-methods">
              <button class="pay-method-card" type="button" data-payment-method="tunai">
                <span class="pm-icon">COD</span>
                <div class="pm-label">Cash On Delivery</div>
              </button>
              <button class="pay-method-card" type="button" data-payment-method="transfer">
                <span class="pm-icon">TF</span>
                <div class="pm-label">Transfer</div>
              </button>
              <button class="pay-method-card" type="button" data-payment-method="qris">
                <span class="pm-icon">QR</span>
                <div class="pm-label">QRIS</div>
              </button>
            </div>
            <div class="field-error" id="errPayMethod">Pilih metode pembayaran</div>
            <div class="pay-info-box" id="transferInfoBox">
              <p><strong>Transfer ke rekening berikut:</strong></p>
              <div class="bank-detail">
                <div class="bnum">1234 5678 90</div>
                <div class="bname">Bank Mandiri A/N Rumah Narasi Toko Buku</div>
              </div>
              <p class="pay-info-note">Pastikan jumlah transfer sesuai total tagihan. Upload bukti transfer di bawah.</p>
            </div>
            <div class="pay-info-box" id="qrisInfoBox">
              <p><strong>Scan QR Code berikut:</strong></p>
              <div class="qris-preview">
                <img src="img/qris.jpeg" alt="QRIS" id="qrisPreviewImage" />
                <p class="qris-error" id="qrisPreviewError">Gambar QRIS tidak tersedia.</p>
              </div>
              <p class="pay-info-note">Pastikan jumlah sesuai total tagihan. Upload bukti di bawah.</p>
            </div>
            <button class="upload-trigger" id="uploadTrigger" type="button">
              <span class="upl-icon"><i class="fas fa-cloud-upload-alt"></i></span>
              <p>Klik untuk upload bukti pembayaran</p>
              <small>JPG, PNG, atau PDF maks. 5MB</small>
            </button>
            <input type="file" id="buktiFile" accept="image/*,application/pdf" />
            <img id="uploadPreview" src="" alt="Preview bukti pembayaran" />
            <p id="uploadFileName"></p>
            <div class="field-error" id="errBukti">Upload bukti pembayaran terlebih dahulu</div>
          </div>
        </div>
        <div class="co-card">
          <div class="co-card-head">
            <div class="head-icon"><i class="fas fa-sticky-note"></i></div>
            <h3>Catatan (Opsional)</h3>
          </div>
          <div class="co-card-body">
            <div class="form-group form-group-no-margin">
              <textarea id="coNote" rows="3" placeholder="Tambahkan catatan untuk penjual, misal: kondisi buku, wrapping, dll."></textarea>
            </div>
          </div>
        </div>
      </div>
      <div class="right-col">
        <div class="co-card summary-card">
          <div class="co-card-head">
            <div class="head-icon"><i class="fas fa-receipt"></i></div>
            <h3>Ringkasan Pesanan</h3>
          </div>
          <div class="co-card-body">
            <div id="summaryItems">
              ${cart
                .map(
                  (item) => `
                <div class="summary-item">
                  <div class="summary-item-info">
                    <h4>${escapeHtml(item.name)}</h4>
                    <span class="qty-tag">${item.quantity}x</span>
                  </div>
                  <div class="summary-item-price">${formatRupiah(item.price * item.quantity)}</div>
                </div>`,
                )
                .join("")}
            </div>
            <div class="summary-totals">
              <div class="sum-row"><span>Subtotal (${totalItem} item)</span><span>${formatRupiah(subtotal)}</span></div>
              <div class="sum-row ongkir"><span>Ongkos Kirim</span><span>${formatRupiah(ONGKIR)}</span></div>
              <div class="sum-row total"><span>Total Bayar</span><span>${formatRupiah(total)}</span></div>
            </div>
            <button class="btn-pesan" id="submitOrderBtn" type="button">
              <i class="fas fa-paper-plane"></i>Pesan Sekarang
            </button>
            <a href="products.html" class="checkout-back-link">
              <i class="fas fa-arrow-left"></i>Kembali belanja
            </a>
          </div>
        </div>
      </div>
    </div>`;

  bindCheckoutDynamicEvents();
}

function bindCheckoutDynamicEvents() {
  const mainContent = document.getElementById("mainContent");
  const uploadTrigger = document.getElementById("uploadTrigger");
  const buktiFile = document.getElementById("buktiFile");
  const submitOrderBtn = document.getElementById("submitOrderBtn");
  const qrisPreviewImage = document.getElementById("qrisPreviewImage");
  const qrisPreviewError = document.getElementById("qrisPreviewError");

  if (mainContent) {
    mainContent.onclick = (event) => {
      const paymentMethodButton = event.target.closest("[data-payment-method]");
      if (!paymentMethodButton) return;
      selectCheckoutPaymentMethod(
        paymentMethodButton.dataset.paymentMethod || "",
      );
    };
  }

  if (uploadTrigger) {
    uploadTrigger.onclick = () => buktiFile?.click();
  }

  if (buktiFile) {
    buktiFile.onchange = handleCheckoutUploadPreview;
  }

  if (submitOrderBtn) {
    submitOrderBtn.onclick = submitCheckoutOrder;
  }

  if (qrisPreviewImage) {
    qrisPreviewImage.onerror = () => {
      qrisPreviewImage.style.display = "none";
      if (qrisPreviewError) qrisPreviewError.style.display = "block";
    };
  }
}

function bindCheckoutStaticEvents() {
  const downloadNotaBtn = document.getElementById("downloadNotaBtn");
  const closeNotaBtn = document.getElementById("closeNotaBtn");

  if (downloadNotaBtn) downloadNotaBtn.onclick = downloadNotaFile;
  if (closeNotaBtn) closeNotaBtn.onclick = closeCheckoutNota;
}

function selectCheckoutPaymentMethod(method) {
  document.querySelectorAll("[data-payment-method]").forEach((button) => {
    button.classList.toggle(
      "selected",
      button.dataset.paymentMethod === method,
    );
  });

  const transferInfoBox = document.getElementById("transferInfoBox");
  const qrisInfoBox = document.getElementById("qrisInfoBox");
  const uploadTrigger = document.getElementById("uploadTrigger");
  const errPayMethod = document.getElementById("errPayMethod");
  const errBukti = document.getElementById("errBukti");
  const mainContent = document.getElementById("mainContent");

  if (transferInfoBox)
    transferInfoBox.style.display = method === "transfer" ? "block" : "none";
  if (qrisInfoBox)
    qrisInfoBox.style.display = method === "qris" ? "block" : "none";
  if (uploadTrigger)
    uploadTrigger.style.display =
      method === "transfer" || method === "qris" ? "block" : "none";
  if (errPayMethod) errPayMethod.style.display = "none";
  if (errBukti) errBukti.style.display = "none";
  if (mainContent) mainContent.dataset.selectedPayMethod = method;
}

function handleCheckoutUploadPreview(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const uploadFileName = document.getElementById("uploadFileName");
  const uploadPreview = document.getElementById("uploadPreview");
  const errBukti = document.getElementById("errBukti");

  if (uploadFileName) {
    uploadFileName.textContent = `File: ${file.name}`;
    uploadFileName.style.display = "block";
  }

  if (errBukti) errBukti.style.display = "none";

  if (uploadPreview && file.type.startsWith("image/")) {
    const reader = new FileReader();
    reader.onload = (readerEvent) => {
      uploadPreview.src = readerEvent.target?.result || "";
      uploadPreview.style.display = "block";
    };
    reader.readAsDataURL(file);
  } else if (uploadPreview) {
    uploadPreview.style.display = "none";
  }
}

function submitCheckoutOrder() {
  const mainContent = document.getElementById("mainContent");
  const selectedPayMethod = mainContent?.dataset?.selectedPayMethod || "";
  const coName = document.getElementById("coName");
  const coPhone = document.getElementById("coPhone");
  const coEmail = document.getElementById("coEmail");
  const coAddress = document.getElementById("coAddress");
  const coNote = document.getElementById("coNote");
  const buktiFile = document.getElementById("buktiFile");

  let valid = true;
  const validations = [
    {
      element: coName,
      errorId: "errName",
      valid: Boolean(coName?.value?.trim()),
    },
    {
      element: coPhone,
      errorId: "errPhone",
      valid: Boolean(coPhone?.value?.trim()),
    },
    {
      element: coEmail,
      errorId: "errEmail",
      valid: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(coEmail?.value?.trim() || ""),
    },
    {
      element: coAddress,
      errorId: "errAddress",
      valid: Boolean(coAddress?.value?.trim()),
    },
  ];

  validations.forEach((item) => {
    if (!item.element) return;
    item.element.classList.toggle("invalid", !item.valid);
    const errorField = document.getElementById(item.errorId);
    if (errorField) errorField.style.display = item.valid ? "none" : "block";
    if (!item.valid) valid = false;
  });

  const errPayMethod = document.getElementById("errPayMethod");
  const errBukti = document.getElementById("errBukti");

  if (!selectedPayMethod) {
    if (errPayMethod) errPayMethod.style.display = "block";
    valid = false;
  }

  if (
    (selectedPayMethod === "transfer" || selectedPayMethod === "qris") &&
    !buktiFile?.files?.[0]
  ) {
    if (errBukti) errBukti.style.display = "block";
    valid = false;
  }

  if (!valid) return;

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const total = subtotal + ONGKIR;
  const orderId = `RN-${Date.now().toString().slice(-8)}`;
  const dateLabel = new Date().toLocaleString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const paymentLabels = {
    tunai: "Cash On Delivery",
    transfer: "Transfer Bank",
    qris: "QRIS",
  };

  activeNotaData = {
    orderId,
    dateLabel,
    status: "Pesanan diterima",
    name: coName?.value?.trim() || "",
    phone: coPhone?.value?.trim() || "",
    email: coEmail?.value?.trim() || "",
    address: coAddress?.value?.trim() || "",
    note: coNote?.value?.trim() || "",
    subtotal,
    total,
    paymentMethod: paymentLabels[selectedPayMethod],
    items: cart.map((item) => ({
      name: item.name,
      quantity: item.quantity,
      total: item.price * item.quantity,
    })),
  };

  recordOrder(activeNotaData);

  document.getElementById("notaNama").textContent = activeNotaData.name;
  document.getElementById("notaPhone").textContent = activeNotaData.phone;
  document.getElementById("notaEmail").textContent = activeNotaData.email;
  document.getElementById("notaAlamat").textContent = activeNotaData.address;
  document.getElementById("notaSubtotal").textContent = formatRupiah(
    activeNotaData.subtotal,
  );
  document.getElementById("notaTotal").textContent = formatRupiah(
    activeNotaData.total,
  );
  document.getElementById("notaMethod").textContent =
    activeNotaData.paymentMethod;
  document.getElementById("notaOrderId").textContent = activeNotaData.orderId;
  document.getElementById("notaDate").textContent = activeNotaData.dateLabel;
  document.getElementById("notaItems").innerHTML = activeNotaData.items
    .map(
      (item) =>
        `<div class="nota-row"><span class="nr-label">${escapeHtml(item.name)} ${item.quantity}x</span><span class="nr-val">${formatRupiah(item.total)}</span></div>`,
    )
    .join("");

  const notaNoteBox = document.getElementById("notaNoteBox");
  const notaNoteText = document.getElementById("notaNoteText");
  if (activeNotaData.note) {
    if (notaNoteBox) notaNoteBox.style.display = "block";
    if (notaNoteText) notaNoteText.textContent = activeNotaData.note;
  } else {
    if (notaNoteBox) notaNoteBox.style.display = "none";
    if (notaNoteText) notaNoteText.textContent = "";
  }

  cart = [];
  setCartForCurrentUser();
  document.getElementById("notaOverlay")?.classList.add("active");
}

function downloadNotaFile() {
  if (!activeNotaData) return;

  const notaHtml = `
    <!doctype html>
    <html lang="id">
      <head>
        <meta charset="UTF-8" />
        <title>Nota ${escapeHtml(activeNotaData.orderId)}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 24px; color: #1f2937; }
          h1 { color: #1d4ed8; margin-bottom: 4px; }
          p { margin: 4px 0; }
          .box { border: 1px solid #dbeafe; border-radius: 12px; padding: 16px; margin-top: 16px; }
          .row { display: flex; justify-content: space-between; gap: 16px; margin: 8px 0; }
          .total { font-weight: bold; color: #1d4ed8; }
        </style>
      </head>
      <body>
        <h1>Nota Rumah Narasi</h1>
        <p>Nomor Pesanan: <strong>${escapeHtml(activeNotaData.orderId)}</strong></p>
        <p>Tanggal: ${escapeHtml(activeNotaData.dateLabel)}</p>
        <div class="box">
          <p><strong>Nama:</strong> ${escapeHtml(activeNotaData.name)}</p>
          <p><strong>No. Telepon:</strong> ${escapeHtml(activeNotaData.phone)}</p>
          <p><strong>Email:</strong> ${escapeHtml(activeNotaData.email)}</p>
          <p><strong>Alamat:</strong> ${escapeHtml(activeNotaData.address)}</p>
        </div>
        <div class="box">
          ${activeNotaData.items.map((item) => `<div class="row"><span>${escapeHtml(item.name)} ${item.quantity}x</span><span>${formatRupiah(item.total)}</span></div>`).join("")}
          <div class="row"><span>Subtotal</span><span>${formatRupiah(activeNotaData.subtotal)}</span></div>
          <div class="row"><span>Ongkos Kirim</span><span>${formatRupiah(ONGKIR)}</span></div>
          <div class="row total"><span>Total Bayar</span><span>${formatRupiah(activeNotaData.total)}</span></div>
        </div>
        <div class="box">
          <p><strong>Metode Pembayaran:</strong> ${escapeHtml(activeNotaData.paymentMethod)}</p>
          <p><strong>Catatan:</strong> ${escapeHtml(activeNotaData.note || "-")}</p>
        </div>
      </body>
    </html>`;

  const blob = new Blob([notaHtml], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `Nota-RumahNarasi-${activeNotaData.orderId}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function closeCheckoutNota() {
  document.getElementById("notaOverlay")?.classList.remove("active");
  window.location.href = "products.html";
}

// ================================================
// Shared utility refresh and image fallback
// ================================================

function bindImageFallbacks() {
  document.querySelectorAll(".team-photo img").forEach((image) => {
    image.addEventListener("error", () => {
      image.style.display = "none";
      const fallback = image.nextElementSibling;
      if (fallback) fallback.style.display = "flex";
    });
  });
}

function refreshActivePage() {
  if (isProductsPage) {
    renderProducts();
    renderCartItems();
    return;
  }

  if (isCheckoutPage) {
    renderCheckoutPage();
    return;
  }

  if (isContactPage) {
    return;
  }
}

// ================================================
// checkout-page.js merged into script.js
// Seluruh fungsi checkout aktif sekarang berada pada blok "Checkout page logic"
// ================================================
