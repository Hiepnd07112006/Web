const searchBtn = document.getElementById("searchBtn");
const searchBox = document.getElementById("searchBox");
const closeSearch = document.getElementById("closeSearch");
const newsletterBtn = document.getElementById("newsletterBtn");

document.querySelectorAll(".filter").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentCategory = btn.dataset.filter;
        renderProducts();
    });
});

document.querySelectorAll(".brand-item").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".brand-item").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentBrand = btn.dataset.brand;
        renderProducts();
        const shopSec = document.getElementById("shop");
        if (shopSec) shopSec.scrollIntoView({ behavior: "smooth" });
    });
});

document.querySelectorAll(".category-card").forEach(catCard => {
    catCard.addEventListener("click", () => {
        const targetCat = catCard.dataset.catLink;
        document.querySelectorAll(".filter").forEach(btn => btn.classList.toggle("active", btn.dataset.filter === targetCat));
        currentCategory = targetCat;
        renderProducts();
    });
});

if (sortSelect) sortSelect.addEventListener("change", renderProducts);
if (searchInput) searchInput.addEventListener("input", renderProducts);

if (searchBtn && searchBox && searchInput) {
    searchBtn.addEventListener("click", () => {
        searchBox.classList.toggle("active");
        if (searchBox.classList.contains("active")) searchInput.focus();
    });
}

if (closeSearch && searchBox && searchInput) {
    closeSearch.addEventListener("click", () => {
        searchBox.classList.remove("active");
        searchInput.value = "";
        renderProducts();
    });
}

if (newsletterBtn) {
    newsletterBtn.addEventListener("click", () => {
        const input = document.getElementById("newsletterInput");
        if (input && input.value.trim() === "") showToast("Please enter a valid email.", "fa-circle-exclamation");
        else {
            showToast("Subscribed successfully!", "fa-envelope-circle-check");
            if (input) input.value = "";
        }
    });
}

renderProducts();
updateBadges();
updateWishlistUI();