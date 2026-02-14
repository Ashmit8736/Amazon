/* ===============================
   AMAZON CLONE – MAIN JS FILE
   =============================== */

/* 1️⃣ Mobile Menu Toggle */
const menuToggle = document.getElementById("menuToggle");
const panelOps = document.querySelector(".panel-ops");

if (menuToggle && panelOps) {
  menuToggle.addEventListener("click", () => {
    panelOps.classList.toggle("show");
  });
}

/* 2️⃣ Back To Top Button */
const backToTop = document.querySelector(".foot-panel1");

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

/* 3️⃣ Search Focus Border Effect */
const searchInput = document.querySelector(".search-input");
const navSearch = document.querySelector(".nav-search");

if (searchInput && navSearch) {
  searchInput.addEventListener("focus", () => {
    navSearch.classList.add("active");
  });

  searchInput.addEventListener("blur", () => {
    navSearch.classList.remove("active");
  });
}

/* 4️⃣ Box Click (Demo Interaction) */
const boxes = document.querySelectorAll(".box");

boxes.forEach(box => {
  box.addEventListener("click", () => {
    alert("This section will open product listings");
  });
});

/* 5️⃣ Cart Click (Demo) */
const cart = document.querySelector(".nav-cart");

if (cart) {
  cart.addEventListener("click", () => {
    alert("Cart page coming soon!");
  });
}

/* 6️⃣ Sign-in Click (Demo) */
const signIn = document.querySelector(".nav-signin");

if (signIn) {
  signIn.addEventListener("click", () => {
    alert("Login / Signup coming soon!");
  });
}

/* 7️⃣ Smooth Hover Class (Optional Enhancement) */
document.querySelectorAll(".border").forEach(item => {
  item.addEventListener("mouseenter", () => {
    item.classList.add("hovered");
  });

  item.addEventListener("mouseleave", () => {
    item.classList.remove("hovered");
  });
});
