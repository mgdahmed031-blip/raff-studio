(function () {
  "use strict";

  const cfg = window.WASL_CONFIG || {};
  const hasRealWhatsApp =
    typeof cfg.whatsappNumber === "string" &&
    /^\d{8,15}$/.test(cfg.whatsappNumber.trim());

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function applyBrand() {
    const brandName = document.getElementById("brandName");
    const brandLatin = document.getElementById("brandLatin");
    const heroLocation = document.getElementById("heroLocation");
    const footerCopy = document.getElementById("footerCopy");
    if (brandName && cfg.brandName) brandName.textContent = cfg.brandName;
    if (brandLatin && cfg.brandLatin) brandLatin.textContent = cfg.brandLatin;
    if (heroLocation && cfg.location) heroLocation.textContent = cfg.location;
    if (footerCopy && cfg.brandName) {
      footerCopy.textContent = `© ${new Date().getFullYear()} ${cfg.brandName} — جميع الحقوق محفوظة`;
    }
  }

  function renderPricing() {
    const grid = document.getElementById("pricingGrid");
    const select = document.getElementById("clientPackage");
    const note = document.getElementById("pricingNote");
    if (!grid || !Array.isArray(cfg.packages)) return;

    if (note && cfg.demoNote) {
      note.textContent = `${cfg.demoNote} — عدّل الأسعار ورقم واتساب بسهولة من ملف config.js.`;
    }

    grid.textContent = "";
    if (select) select.textContent = "";

    cfg.packages.forEach((pkg) => {
      const card = el("article", pkg.highlighted ? "price-card featured" : "price-card");

      if (pkg.badge) card.appendChild(el("span", "price-badge", pkg.badge));
      card.appendChild(el("h3", "", pkg.name));
      card.appendChild(el("p", "price-desc", pkg.description));

      const amount = el("div", "price-amount");
      amount.appendChild(el("span", "num", pkg.price));
      amount.appendChild(el("span", "unit", cfg.currencyLabel || "$"));
      amount.appendChild(el("span", "period", pkg.period || ""));
      card.appendChild(amount);

      const list = el("ul", "price-features");
      (pkg.features || []).forEach((feat) => {
        list.appendChild(el("li", "", feat));
      });
      card.appendChild(list);

      const cta = el(
        "button",
        pkg.highlighted ? "btn btn-primary btn-full" : "btn btn-secondary btn-full",
        `اختر ${pkg.name}`
      );
      cta.type = "button";
      cta.addEventListener("click", () => openOrderModal(pkg.id));
      card.appendChild(cta);

      grid.appendChild(card);

      if (select) {
        const opt = document.createElement("option");
        opt.value = pkg.id;
        opt.textContent = `${pkg.name} (${pkg.price}${cfg.currencyLabel || "$"})`;
        select.appendChild(opt);
      }
    });
  }

  function setupEstimator() {
    const ordersInput = document.getElementById("dailyOrders");
    const minsInput = document.getElementById("avgMinutes");
    if (!ordersInput || !minsInput) return;

    function update() {
      const daily = Number(ordersInput.value);
      const mins = Number(minsInput.value);
      const savedPerOrder = Math.max(1, mins - 1);
      const monthlyOrders = daily * 30;
      const hoursSaved = Math.round((monthlyOrders * savedPerOrder) / 60);
      const daysSaved = (hoursSaved / 8).toFixed(1).replace(/\.0$/, "");

      document.getElementById("dailyOrdersVal").textContent = `${daily} طلباً`;
      document.getElementById("avgMinutesVal").textContent = `${mins} دقائق`;
      document.getElementById("hoursSaved").textContent = `${hoursSaved} ساعة`;
      document.getElementById("daysSaved").textContent = `${daysSaved} يوم`;
      document.getElementById("monthlyOrders").textContent = `${monthlyOrders} طلب`;
    }

    ordersInput.addEventListener("input", update);
    minsInput.addEventListener("input", update);
    update();
  }

  const modal = document.getElementById("orderModal");
  const feedback = document.getElementById("orderFeedback");

  function openOrderModal(packageId) {
    if (!modal) return;
    const select = document.getElementById("clientPackage");
    if (select && packageId) select.value = packageId;
    if (feedback) {
      feedback.hidden = true;
      feedback.textContent = "";
    }
    modal.hidden = false;
    document.getElementById("clientName")?.focus();
  }

  function closeOrderModal() {
    if (modal) modal.hidden = true;
  }

  function setupModal() {
    document.querySelectorAll("[data-open-order]").forEach((btn) => {
      btn.addEventListener("click", () => openOrderModal(btn.getAttribute("data-open-order")));
    });
    document.getElementById("closeModalBtn")?.addEventListener("click", closeOrderModal);
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closeOrderModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && !modal.hidden) closeOrderModal();
    });

    const form = document.getElementById("orderForm");
    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = (document.getElementById("clientName")?.value || "").trim();
      const pkgId = document.getElementById("clientPackage")?.value || "";
      const category = (document.getElementById("clientCategory")?.value || "").trim() || "غير محدد";
      const notes = (document.getElementById("clientNotes")?.value || "").trim() || "لا توجد ملاحظات إضافية";
      const pkg = (cfg.packages || []).find((p) => p.id === pkgId);
      const pkgLabel = pkg ? `${pkg.name} (${pkg.price}${cfg.currencyLabel || "$"})` : pkgId;

      const message = [
        `السلام عليكم، أرغب في طلب تجهيز متجر رقمي من ${cfg.brandName || "وَصل ستوديو"}:`,
        `- اسم المشروع: ${name}`,
        `- الباقة: ${pkgLabel}`,
        `- المجال: ${category}`,
        `- ملاحظات: ${notes}`
      ].join("\n");

      if (hasRealWhatsApp) {
        const url = `https://wa.me/${cfg.whatsappNumber.trim()}?text=${encodeURIComponent(message)}`;
        window.open(url, "_blank", "noopener,noreferrer");
        feedback.textContent = "تم فتح واتساب برسالة طلبك الجاهزة. يمكنك مراجعتها ثم الضغط على إرسال.";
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
        ? `تم نسخ رسالة الطلب! (هذه نسخة معاينة — ضع رقم واتسابك الحقيقي في ملف config.js لتفتح المحادثة مباشرة.)\n\n${message}`
        : `رسالة طلبك جاهزة للنسخ (ضع رقم واتسابك في config.js للتشغيل المباشر):\n\n${message}`;
      feedback.hidden = false;
    });
  }

  applyBrand();
  renderPricing();
  setupEstimator();
  setupModal();
})();
