const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85";

const defaultProducts = [
    { id: "p1", name: "Nike Air Max Pulse", brand: "Nike", category: "running", price: 149.99, badge: "NEW", badgeType: "normal", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85", desc: "Point-loaded Air cushioning delivers bounce and comfort." },
    { id: "p2", name: "Adidas Campus 00s", brand: "Adidas", category: "sneakers", price: 119.99, badge: "-20%", badgeType: "sale", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=85", desc: "Skate-inspired proportions meet classic suede craftsmanship." },
    { id: "p3", name: "Air Jordan 1 Retro High", brand: "Jordan", category: "basketball", price: 189.99, badge: "HOT", badgeType: "normal", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=85", desc: "Iconic high-top silhouette crafted with premium full-grain leather." },
    { id: "p4", name: "New Balance 550 White", brand: "New Balance", category: "sneakers", price: 129.99, badge: "", badgeType: "", image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=85", desc: "A tribute to late-80s pro ballers with clean leather overlays." },
    { id: "p5", name: "Nike Zoom Fly 5", brand: "Nike", category: "running", price: 159.99, badge: "NEW", badgeType: "normal", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=85", desc: "Bridge training runs and race day with ZoomX foam responsiveness." },
    { id: "p6", name: "Nike Dunk High Panda", brand: "Nike", category: "basketball", price: 139.99, badge: "SALE", badgeType: "sale", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=85", desc: "Created for the hardwood and taken to the streets." },
    { id: "p7", name: "Nike Air Force 1 '07", brand: "Nike", category: "sneakers", price: 115.00, badge: "BESTSELLER", badgeType: "normal", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=85", desc: "Blending stitched overlays with legendary all-day comfort." },
    { id: "p8", name: "Adidas Ultraboost Light", brand: "Adidas", category: "running", price: 169.99, badge: "NEW", badgeType: "normal", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&w=800&q=85", desc: "Experience epic energy return with our lightest Boost midsole." },
    { id: "p9", name: "Converse Chuck 70 High", brand: "Converse", category: "sneakers", price: 95.00, badge: "", badgeType: "", image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=800&q=85", desc: "Heavyweight canvas and OrthoLite cushioning elevate an icon." },
    { id: "p10", name: "Puma RS-X Efekt", brand: "Puma", category: "sneakers", price: 110.00, badge: "-15%", badgeType: "sale", image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=800&q=85", desc: "Futuristic retro design combining angular overlays and plush cushioning." },
    { id: "p11", name: "Jordan Jumpman MVP", brand: "Jordan", category: "basketball", price: 175.00, badge: "HOT", badgeType: "normal", image: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=800&q=85", desc: "Remixed elements celebrate championship heritage." },
    { id: "p12", name: "New Balance Fresh Foam X", brand: "New Balance", category: "running", price: 154.99, badge: "", badgeType: "", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=800&q=85", desc: "Plush Fresh Foam X midsole paired with an engineered mesh upper." }
];

if (!localStorage.getItem("hiep_products")) {
    localStorage.setItem("hiep_products", JSON.stringify(defaultProducts));
}

let productsData = JSON.parse(localStorage.getItem("hiep_products")) || defaultProducts;
let wishlist = JSON.parse(localStorage.getItem("hiep_wishlist")) || [];
let currentUser = JSON.parse(localStorage.getItem("hiep_current_user")) || null;
let selectedProduct = null;
let selectedSize = "41";
let currentCategory = "all";
let currentBrand = "all";

const overlay = document.getElementById("overlay");
const wishlistBtn = document.getElementById("wishlistBtn");
const wishlistSidebar = document.getElementById("wishlistSidebar");
const closeWishlist = document.getElementById("closeWishlist");
const wishlistCountEl = document.getElementById("wishlistCount");
const darkModeBtn = document.getElementById("darkModeBtn");

function showToast(message, iconClass = "fa-circle-check") {
    let container = document.getElementById("toastContainer");
    if (!container) {
        container = document.createElement("div");
        container.id = "toastContainer";
        container.className = "toast-container";
        document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<i class="fa-solid ${iconClass}"></i> <span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(30px)";
        toast.style.transition = "0.3s";
        setTimeout(() => toast.remove(), 300);
    }, 2600);
}

function updateBadges() {
    const currentCart = JSON.parse(localStorage.getItem("hiep_cart")) || [];
    const totalQty = currentCart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll("#cartCount, .cart-count").forEach(el => {
        el.textContent = totalQty;
    });
    if (wishlistCountEl) wishlistCountEl.textContent = wishlist.length;
}

function applyTheme(isDark) {
    if (!darkModeBtn) return;
    const icon = darkModeBtn.querySelector("i");
    if (isDark) {
        document.body.classList.add("dark");
        if (icon) icon.classList.replace("fa-moon", "fa-sun");
    } else {
        document.body.classList.remove("dark");
        if (icon) icon.classList.replace("fa-sun", "fa-moon");
    }
}

applyTheme(localStorage.getItem("hiep_dark_mode") === "true");
if (darkModeBtn) {
    darkModeBtn.addEventListener("click", () => {
        const isDark = !document.body.classList.contains("dark");
        localStorage.setItem("hiep_dark_mode", isDark);
        applyTheme(isDark);
    });
}

function closeAllSidebars() {
    if (wishlistSidebar) wishlistSidebar.classList.remove("active");
    if (overlay) overlay.classList.remove("active");
    document.body.classList.remove("no-scroll");
}

if (wishlistBtn) {
    wishlistBtn.addEventListener("click", () => {
        closeAllSidebars();
        wishlistSidebar.classList.add("active");
        overlay.classList.add("active");
        document.body.classList.add("no-scroll");
    });
}
if (closeWishlist) closeWishlist.addEventListener("click", closeAllSidebars);
if (overlay) overlay.addEventListener("click", closeAllSidebars);