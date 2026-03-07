document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu
  const btn = document.getElementById("menu-btn");
  const nav = document.getElementById("navbar");

  if (btn && nav) {
    btn.addEventListener("click", () => {
      nav.classList.toggle("active");
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
    });

    // Close menu when clicking links
    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("active");
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Scroll-to-top button
  const scrollTopBtn = document.getElementById("scroll-top");
  window.addEventListener("scroll", () => {
    if (!scrollTopBtn) return;
    if (window.scrollY > 300) scrollTopBtn.classList.add("active");
    else scrollTopBtn.classList.remove("active");
  });

  // Loader hide (optional)
  const loader = document.getElementById("loader");
  if (loader) {
    window.addEventListener("load", () => {
      loader.style.display = "none";
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  // Tap-to-reveal for Speciality cards (touch-friendly)
  const specialityBoxes = document.querySelectorAll(".speciality .box");

  specialityBoxes.forEach((box) => {
    box.addEventListener("click", (e) => {
      // Prevent link clicks inside from toggling if you add links later
      const isLink = e.target.closest("a, button");
      if (isLink) return;

      // Close others, open this one
      specialityBoxes.forEach(b => {
        if (b !== box) b.classList.remove("active");
      });

      box.classList.toggle("active");
    });
  });

  // Tap outside to close any open speciality box
  document.addEventListener("click", (e) => {
    const insideSpeciality = e.target.closest(".speciality .box");
    if (!insideSpeciality) {
      specialityBoxes.forEach(b => b.classList.remove("active"));
    }
  });

  // Optional: ESC key closes open card (desktop users)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      specialityBoxes.forEach(b => b.classList.remove("active"));
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  // ===== CART STATE (localStorage) =====
  const STORAGE_KEY = "fastfood_cart_v1";

  const cartBtn = document.getElementById("cart-btn");
  const cartCount = document.getElementById("cart-count");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartBackdrop = document.getElementById("cart-backdrop");
  const cartClose = document.getElementById("cart-close");
  const cartItemsEl = document.getElementById("cart-items");
  const cartTotalItems = document.getElementById("cart-total-items");
  const cartClear = document.getElementById("cart-clear");

  function readCart() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function writeCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }

  function getTotalQty(cart) {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function setBadge(cart) {
    const total = getTotalQty(cart);
    if (cartCount) cartCount.textContent = String(total);
    if (cartTotalItems) cartTotalItems.textContent = String(total);
  }

  function renderCart() {
    if (!cartItemsEl) return;
    const cart = readCart();
    setBadge(cart);

    if (cart.length === 0) {
      cartItemsEl.innerHTML = `<p style="font-size:1.5rem;color:#64748b;">Your cart is empty.</p>`;
      return;
    }

    cartItemsEl.innerHTML = cart.map(item => `
  <div class="cart-item" data-id="${item.id}">
    <img src="${item.img}" alt="${item.name}">

    <div>
      <h4>${item.name}</h4>

      <div class="qty-controls">
        <button class="qty-minus" aria-label="Decrease quantity">−</button>
        <span class="qty-number">${item.qty}</span>
        <button class="qty-plus" aria-label="Increase quantity">+</button>
      </div>
    </div>

    <button class="remove" aria-label="Remove ${item.name}">
      <i class="fas fa-trash"></i>
    </button>
  </div>
`).join("");

  }

  function addToCart({ id, name, img }) {
    const cart = readCart();
    const existing = cart.find(i => i.id === id);

    if (existing) existing.qty += 1;
    else cart.push({ id, name, img, qty: 1 });

    writeCart(cart);
    renderCart();
  }

  function removeFromCart(id) {
    const cart = readCart().filter(i => i.id !== id);
    writeCart(cart);
    renderCart();
  }

  function clearCart() {
    writeCart([]);
    renderCart();
  }

  // ===== CART UI open/close =====
  function openCart() {
    cartDrawer?.classList.add("open");
    cartBackdrop?.classList.add("open");
  }

  function closeCart() {
    cartDrawer?.classList.remove("open");
    cartBackdrop?.classList.remove("open");
  }

  cartBtn?.addEventListener("click", () => {
    renderCart();
    openCart();
  });

  cartClose?.addEventListener("click", closeCart);
  cartBackdrop?.addEventListener("click", closeCart);

  cartClear?.addEventListener("click", clearCart);

  // Remove item (event delegation)
  cartItemsEl?.addEventListener("click", (e) => {
    const removeBtn = e.target.closest(".remove");
    if (!removeBtn) return;
    const item = e.target.closest(".cart-item");
    if (!item) return;
    removeFromCart(item.dataset.id);
  });

  // ===== Hook all "Add to cart" buttons =====
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".add-to-cart");
    if (!btn) return;

    e.preventDefault();

    const id = btn.dataset.id;
    const name = btn.dataset.name;
    const img = btn.dataset.img;

    if (!id || !name || !img) {
      console.warn("Add-to-cart button missing data-id/data-name/data-img", btn);
      return;
    }

    addToCart({ id, name, img });
    openCart();
  });

  // Initial render badge on load
  renderCart();
});



