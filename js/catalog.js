const productGrid = document.getElementById("productGrid");
const productCountLabel = document.getElementById("productCountLabel");
const wishlistItemsEl = document.getElementById("wishlistItems");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

function renderProducts() {
    if (!productGrid) return;
    productsData = JSON.parse(localStorage.getItem("hiep_products")) || defaultProducts;
    const keyword = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const sortValue = sortSelect ? sortSelect.value : "default";

    const filtered = productsData.filter(p => {
        const matchCat = currentCategory === "all" || p.category === currentCategory;
        const matchBrand = currentBrand === "all" || p.brand.toLowerCase() === currentBrand.toLowerCase();
        const matchSearch = p.name.toLowerCase().includes(keyword) || p.brand.toLowerCase().includes(keyword);
        return matchCat && matchBrand && matchSearch;
    });

    if (sortValue === "low-high") filtered.sort((a, b) => a.price - b.price);
    else if (sortValue === "high-low") filtered.sort((a, b) => b.price - a.price);

    if (productCountLabel) productCountLabel.textContent = filtered.length;
    productGrid.innerHTML = "";

    if (filtered.length === 0) {
        productGrid.innerHTML = `<div class="no-results"><i class="fa-solid fa-shoe-prints" style="font-size: 40px; margin-bottom: 12px; opacity: 0.4;"></i><h3>No sneakers found</h3><p>Try clearing your search or filters.</p></div>`;
        return;
    }

    filtered.forEach(product => {
        const isWished = wishlist.some(item => item.id === product.id);
        const badgeHTML = product.badge ? `<span class="badge ${product.badgeType === "sale" ? "sale-badge" : ""}">${product.badge}</span>` : "";

        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <div class="product-image">
                ${badgeHTML}
                <button class="heart ${isWished ? "active" : ""}" onclick="toggleWishlist('${product.id}')"><i class="${isWished ? "fa-solid" : "fa-regular"} fa-heart"></i></button>
                <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null; this.src='${FALLBACK_IMAGE}';">
                <button class="quick-view" onclick="openQuickView('${product.id}')">Select Size</button>
            </div>
            <div class="product-info">
                <div class="product-meta-top">
                    <p class="product-category">${product.category}</p>
                    <span class="product-brand-tag">${product.brand}</span>
                </div>
                <h3>${product.name}</h3>
                <div class="product-bottom">
                    <strong>$${Number(product.price).toFixed(2)}</strong>
                    <button class="add-cart" onclick="openQuickView('${product.id}')" title="Choose size & Add"><i class="fa-solid fa-plus"></i></button>
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

window.addToCart = function(name, price, image, size = "41") {
    const currentCart = JSON.parse(localStorage.getItem("hiep_cart")) || [];
    const existing = currentCart.find(item => item.name === name && item.size === size);
    if (existing) existing.quantity++;
    else currentCart.push({ name, price, image, size, quantity: 1 });
    localStorage.setItem("hiep_cart", JSON.stringify(currentCart));
    updateBadges();
    showToast(`Added ${name} (Size ${size}) to cart!`);
};

function saveWishlist() {
    localStorage.setItem("hiep_wishlist", JSON.stringify(wishlist));
}

window.toggleWishlist = function(id) {
    const p = productsData.find(item => item.id === id);
    if (!p) return;
    const idx = wishlist.findIndex(item => item.id === id);
    if (idx > -1) {
        wishlist.splice(idx, 1);
        showToast("Removed from wishlist", "fa-heart-crack");
    } else {
        wishlist.push(p);
        showToast("Added to wishlist!", "fa-heart");
    }
    saveWishlist();
    updateBadges();
    renderProducts();
    updateWishlistUI();
};

function updateWishlistUI() {
    if (!wishlistItemsEl) return;
    wishlistItemsEl.innerHTML = "";
    if (wishlist.length === 0) {
        wishlistItemsEl.innerHTML = `<div class="empty-state"><i class="fa-regular fa-heart"></i><p>No favorite sneakers yet.</p></div>`;
        return;
    }
    wishlist.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}" onerror="this.onerror=null; this.src='${FALLBACK_IMAGE}';">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-meta">$${Number(item.price).toFixed(2)}</div>
                <button class="filter active" style="padding: 4px 12px; font-size: 11px;" onclick="moveWishlistToCart(${index})">Move to Cart</button>
            </div>
            <button class="remove-item" onclick="removeWishlist(${index})"><i class="fa-solid fa-trash"></i></button>
        `;
        wishlistItemsEl.appendChild(div);
    });
}

window.removeWishlist = function(index) {
    wishlist.splice(index, 1);
    saveWishlist();
    updateBadges();
    updateWishlistUI();
    renderProducts();
};

window.moveWishlistToCart = function(index) {
    const item = wishlist[index];
    addToCart(item.name, item.price, item.image, "41");
    removeWishlist(index);
};