(function () {
  "use strict";

  const store = window.DEMO_STORE || { products: [], categories: ["الكل"], promoCodes: {} };
  const currency = store.currency || "$";
  const hasRealWhatsApp =
    typeof store.whatsappNumber === "string" &&
    /^\d{8,15}$/.test(store.whatsappNumber.trim());

  const state = {
    category: "الكل",
    query: "",
    cart: new Map(),
    promoCode: null,
    discountRate: 0
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  function renderHeader() {
    document.getElementById("storeName").textContent = store.storeName;
    document.getElementById("storeHeroTitle").textContent = `متجر ${store.storeName}`;
    document.getElementById("storeSubtitle").textContent = store.storeSubtitle;
  }

  function renderFilters() {
    const row = document.getElementById("categoryFilters");
    row.textContent = "";
    (store.categories || ["الكل"]).forEach((cat) => {
      const btn = el("button", cat === state.category ? "filter-btn active" : "filter-btn", cat);
      btn.type = "button";
      btn.addEventListener("click", () => {
        state.category = cat;
        renderFilters();
        renderProducts();
      });
      row.appendChild(btn);
    });
  }

  function renderProducts() {
    const grid = document.getElementById("productsGrid");
    grid.textContent = "";
    const q = state.query.trim().toLowerCase();

    const filtered = (store.products || []).filter((p) => {
      const catOk = state.category === "الكل" || p.category === state.category;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (filtered.length === 0) {
      grid.appendChild(el("div", "empty-state", "لا توجد منتجات مطابقة لبحثك حالياً."));
      return;
    }

    filtered.forEach((p) => {
      const card = el("article", "product-card");

      const imgWrap = el("div", "product-img");
      const img = document.createElement("img");
      img.src = p.image;
      img.alt = p.name;
      img.loading = "lazy";
      imgWrap.appendChild(img);
      card.appendChild(imgWrap);

      const body = el("div", "product-body");
      body.appendChild(el("span", "product-cat", p.category));
      body.appendChild(el("h2", "", p.name));
      body.appendChild(el("p", "product-desc", p.description));

      const foot = el("div", "product-foot");
      const priceBox = el("div");
      priceBox.appendChild(el("span", "product-price", `${p.price}${currency}`));
      priceBox.appendChild(el("span", "product-unit", p.unit));

      const addBtn = el("button", "btn btn-primary btn-sm", "أضف للسلة");
      addBtn.type = "button";
      addBtn.addEventListener("click", () => {
        state.cart.set(p.id, (state.cart.get(p.id) || 0) + 1);
        updateCartBadge();
        renderCart();
        showToast(`تمت إضافة «${p.name}» إلى السلة`);
      });

      foot.appendChild(priceBox);
      foot.appendChild(addBtn);
      body.appendChild(foot);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  function updateCartBadge() {
    let totalQty = 0;
    state.cart.forEach((qty) => {
      totalQty += qty;
    });
    document.getElementById("cartCount").textContent = String(totalQty);
  }

  function getTotals() {
    let subtotal = 0;
    state.cart.forEach((qty, id) => {
      const prod = (store.products || []).find((p) => p.id === id);
      if (prod) subtotal += prod.price * qty;
    });
    const discount = Number((subtotal * state.discountRate).toFixed(2));
    const total = Number((subtotal - discount).toFixed(2));
    return { subtotal, discount, total };
  }

  function renderCart() {
    const itemsBox = document.getElementById("cartItems");
    const summaryBox = document.getElementById("cartSummary");
    itemsBox.textContent = "";
    summaryBox.textContent = "";

    if (state.cart.size === 0) {
      itemsBox.appendChild(el("div", "empty-state", "السلة فارغة — أضف منتجاً لتجربة إرسال الطلب."));
    } else {
      state.cart.forEach((qty, id) => {
        const prod = (store.products || []).find((p) => p.id === id);
        if (!prod) return;

        const row = el("div", "cart-item");
        const top = el("div", "cart-item-top");
        top.appendChild(el("span", "", prod.name));
        top.appendChild(el("span", "", `${prod.price * qty}${currency}`));

        const controls = el("div", "cart-item-controls");
        const qtyBox = el("div", "qty-box");
        const minus = el("button", "qty-btn", "−");
        minus.type = "button";
        minus.addEventListener("click", () => {
          if (qty <= 1) state.cart.delete(id);
          else state.cart.set(id, qty - 1);
          updateCartBadge();
          renderCart();
        });
        const count = el("span", "", String(qty));
        const plus = el("button", "qty-btn", "+");
        plus.type = "button";
        plus.addEventListener("click", () => {
          state.cart.set(id, qty + 1);
          updateCartBadge();
          renderCart();
        });
        qtyBox.appendChild(minus);
        qtyBox.appendChild(count);
        qtyBox.appendChild(plus);

        const removeBtn = el("button", "btn btn-secondary btn-sm", "حذف");
        removeBtn.type = "button";
        removeBtn.addEventListener("click", () => {
          state.cart.delete(id);
          updateCartBadge();
          renderCart();
        });

        controls.appendChild(qtyBox);
        controls.appendChild(removeBtn);
        row.appendChild(top);
        row.appendChild(controls);
        itemsBox.appendChild(row);
      });
    }

    const { subtotal, discount, total } = getTotals();
    const r1 = el("div", "summary-row");
    r1.appendChild(el("span", "", "المجموع الفرعي"));
    r1.appendChild(el("span", "", `${subtotal}${currency}`));
    summaryBox.appendChild(r1);

    if (discount > 0 && state.promoCode) {
      const r2 = el("div", "summary-row");
      r2.appendChild(el("span", "", `الخصم (${state.promoCode})`));
      r2.appendChild(el("span", "", `−${discount}${currency}`));
      summaryBox.appendChild(r2);
    }

    const r3 = el("div", "summary-row total");
    r3.appendChild(el("span", "", "الإجمالي التقديري"));
    r3.appendChild(el("span", "", `${total}${currency}`));
    summaryBox.appendChild(r3);
  }

  function setupEvents() {
    document.getElementById("searchInput").addEventListener("input", (e) => {
      state.query = e.target.value;
      renderProducts();
    });

    const drawer = document.getElementById("cartDrawer");
    const feedback = document.getElementById("cartFeedback");
    document.getElementById("openCartBtn").addEventListener("click", () => {
      feedback.hidden = true;
      renderCart();
      drawer.hidden = false;
    });
    document.getElementById("closeCartBtn").addEventListener("click", () => {
      drawer.hidden = true;
    });
    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) drawer.hidden = true;
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !drawer.hidden) drawer.hidden = true;
    });

    document.getElementById("applyPromoBtn").addEventListener("click", () => {
      const code = (document.getElementById("promoInput").value || "").trim().toUpperCase();
      const rate = store.promoCodes?.[code];
      if (rate) {
        state.promoCode = code;
        state.discountRate = rate;
        renderCart();
        showToast(`تم تطبيق خصم ${Math.round(rate * 100)}%`);
      } else {
        state.promoCode = null;
        state.discountRate = 0;
        renderCart();
        showToast("كود الخصم غير صالح — جرّب WASL10");
      }
    });

    document.getElementById("checkoutBtn").addEventListener("click", async () => {
      if (state.cart.size === 0) {
        showToast("أضف منتجاً واحداً على الأقل أولاً");
        return;
      }

      const buyer = (document.getElementById("buyerName").value || "").trim() || "عميل جديد";
      const city = (document.getElementById("buyerCity").value || "").trim() || "غير محدد";
      const { subtotal, discount, total } = getTotals();

      const lines = [`طلب جديد من متجر ${store.storeName}:`, `الاسم: ${buyer}`, `المدينة: ${city}`, ""];
      state.cart.forEach((qty, id) => {
        const prod = (store.products || []).find((p) => p.id === id);
        if (prod) lines.push(`• ${prod.name} × ${qty} = ${prod.price * qty}${currency}`);
      });
      lines.push("", `المجموع الفرعي: ${subtotal}${currency}`);
      if (discount > 0 && state.promoCode) {
        lines.push(`الخصم (${state.promoCode}): −${discount}${currency}`);
      }
      lines.push(`الإجمالي: ${total}${currency}`);
      const message = lines.join("\n");

      if (hasRealWhatsApp) {
        window.open(
          `https://wa.me/${store.whatsappNumber.trim()}?text=${encodeURIComponent(message)}`,
          "_blank",
          "noopener,noreferrer"
        );
        feedback.textContent = "تم فتح واتساب بملخص طلبك الجاهز.";
        feedback.hidden = false;
        return;
      }

      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(message);
          copied = true;
        }
      } catch {
        copied = false;
      }

      feedback.textContent = copied
        ? `تم نسخ ملخص الطلب! (نسخة معاينة — عند التسليم يُوضع رقم واتساب التاجر):\n\n${message}`
        : `ملخص الطلب جاهز (نسخة معاينة):\n\n${message}`;
      feedback.hidden = false;
    });
  }

  renderHeader();
  renderFilters();
  renderProducts();
  updateCartBadge();
  setupEvents();
})();
