const modal = document.getElementById("productModal");
const closeModal = document.getElementById("closeModal");
const modalImage = document.getElementById("modalImage");
const modalName = document.getElementById("modalName");
const modalPrice = document.getElementById("modalPrice");
const modalCategory = document.getElementById("modalCategory");
const modalDesc = document.getElementById("modalDesc");
const modalAddCart = document.getElementById("modalAddCart");

window.openQuickView = function(id) {
    const p = productsData.find(item => item.id === id);
    if (!p || !modal) return;
    selectedProduct = p;
    selectedSize = "41";
    document.querySelectorAll("#modalSizes button").forEach(btn => btn.classList.toggle("selected", btn.dataset.size === "41"));
    if (modalName) modalName.textContent = p.name;
    if (modalPrice) modalPrice.textContent = "$" + Number(p.price).toFixed(2);
    if (modalCategory) modalCategory.textContent = `${p.brand} • ${p.category}`;
    if (modalDesc) modalDesc.textContent = p.desc;
    if (modalImage) {
        modalImage.src = p.image;
        modalImage.onerror = () => { modalImage.src = FALLBACK_IMAGE; };
    }
    renderProductReviews(p.id);
    modal.classList.add("active");
    document.body.classList.add("no-scroll");
};

function renderProductReviews(productId) {
    const allReviews = JSON.parse(localStorage.getItem("hiep_reviews")) || {};
    const productReviews = allReviews[productId] || [
        { name: "Minh Quan", rating: 5, comment: "Great sneakers, extremely comfortable!", date: "2026-03-01" },
        { name: "Hai Nam", rating: 5, comment: "Fast shipping and perfect size advice.", date: "2026-03-02" }
    ];
    let reviewContainer = document.getElementById("modalReviewSection");
    if (!reviewContainer) {
        const modalInfo = document.querySelector(".modal-info");
        if (!modalInfo) return;
        const reviewDiv = document.createElement("div");
        reviewDiv.id = "modalReviewSection";
        reviewDiv.style.cssText = "margin-top: 20px; border-top: 1px solid var(--border-color); padding-top: 15px;";
        modalInfo.appendChild(reviewDiv);
        reviewContainer = reviewDiv;
    }
    reviewContainer.innerHTML = `
        <h4 style="font-size: 14px; font-weight: 800; margin-bottom: 10px;"><i class="fa-solid fa-comments"></i> Customer Reviews (${productReviews.length})</h4>
        <div style="max-height: 140px; overflow-y: auto; margin-bottom: 12px; display: flex; flex-direction: column; gap: 8px;">
            ${productReviews.map(r => `
                <div style="background: var(--secondary-bg); padding: 8px 12px; border-radius: 8px; font-size: 12px;">
                    <div style="display: flex; justify-content: space-between; font-weight: 700; margin-bottom: 2px;">
                        <span>${r.name}</span>
                        <span style="color: #f5a623;">${"★".repeat(r.rating)}</span>
                    </div>
                    <p style="color: var(--text-muted);">${r.comment}</p>
                </div>
            `).join("")}
        </div>
        <div style="display: flex; gap: 6px;">
            <input type="text" id="reviewInput" placeholder="Write a review..." style="flex: 1; padding: 8px 12px; border-radius: 8px; border: 1px solid var(--border-color); background: var(--secondary-bg); color: var(--text-color); font-size: 12px; outline: none;">
            <button onclick="submitReview('${productId}')" style="padding: 8px 14px; background: var(--btn-primary-bg); color: var(--btn-primary-text); border-radius: 8px; font-size: 12px; font-weight: 700;">Post</button>
        </div>
    `;
}

window.submitReview = function(productId) {
    const input = document.getElementById("reviewInput");
    if (!input) return;
    const commentText = input.value.trim();
    if (!commentText) return;
    const allReviews = JSON.parse(localStorage.getItem("hiep_reviews")) || {};
    if (!allReviews[productId]) allReviews[productId] = [];
    const authorName = currentUser ? currentUser.fullname : "Guest Customer";
    allReviews[productId].push({ name: authorName, rating: 5, comment: commentText, date: new Date().toISOString().split("T")[0] });
    localStorage.setItem("hiep_reviews", JSON.stringify(allReviews));
    input.value = "";
    renderProductReviews(productId);
    showToast("Review submitted successfully!", "fa-star");
};

if (closeModal && modal) {
    closeModal.addEventListener("click", () => {
        modal.classList.remove("active");
        document.body.classList.remove("no-scroll");
    });
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.remove("active");
            document.body.classList.remove("no-scroll");
        }
    });
}

document.querySelectorAll("#modalSizes button").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll("#modalSizes button").forEach(btn => btn.classList.remove("selected"));
        button.classList.add("selected");
        selectedSize = button.dataset.size;
    });
});

if (modalAddCart) {
    modalAddCart.addEventListener("click", () => {
        if (!selectedProduct) return;
        addToCart(selectedProduct.name, selectedProduct.price, selectedProduct.image, selectedSize);
        modal.classList.remove("active");
        document.body.classList.remove("no-scroll");
    });
}