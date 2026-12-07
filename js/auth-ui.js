const userBtn = document.getElementById("userBtn");
const userDropdown = document.getElementById("userDropdown");
const logoutBtn = document.getElementById("logoutBtn");

if (userBtn && userDropdown) {
    userBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (currentUser) userDropdown.classList.toggle("active");
        else window.location.href = "login.html";
    });
    document.addEventListener("click", () => userDropdown.classList.remove("active"));
}

function updateAuthUI(user) {
    currentUser = user;
    if (!userBtn) return;
    if (user) {
        const firstName = user.fullname.split(" ").pop();
        userBtn.className = "user-logged-pill";
        userBtn.innerHTML = `<i class="fa-solid fa-user-check"></i> <span>${firstName}</span>`;
        const dropName = document.getElementById("dropdownUserName");
        const dropEmail = document.getElementById("dropdownUserEmail");
        if (dropName) dropName.textContent = user.fullname;
        if (dropEmail) dropEmail.textContent = user.email;

        if (userDropdown && !document.getElementById("adminPanelLink") && user.role === "admin") {
            const adminLink = document.createElement("a");
            adminLink.id = "adminPanelLink";
            adminLink.href = "admin.html";
            adminLink.className = "logout-item";
            adminLink.style.cssText = "color: #f97316; margin-bottom: 4px;";
            adminLink.innerHTML = `<i class="fa-solid fa-shield-halved"></i> Admin Panel`;
            userDropdown.insertBefore(adminLink, logoutBtn);
        }
    } else {
        userBtn.className = "icon-btn";
        userBtn.innerHTML = `<i class="fa-regular fa-user"></i>`;
        if (userDropdown) userDropdown.classList.remove("active");
    }
}

if (currentUser) updateAuthUI(currentUser);

if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("hiep_current_user");
        updateAuthUI(null);
        showToast("Logged out successfully.", "fa-right-from-bracket");
    });
}