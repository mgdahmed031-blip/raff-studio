/**
 * بيانات المتجر الافتراضية (تعمل فوراً بدون انتظار الشبكة).
 * لربط متجر عميل بجدول Google Sheet، ضع رابط الجدول في googleSheetUrl
 * (منشورة بصيغة CSV أو رابط مشاركة عام) وسيتحدث المتجر تلقائياً!
 */
window.DEMO_STORE = {
  storeName: "دار الأصالة",
  storeSubtitle: "منتجات طبيعية وهدايا منتقاة · نموذج حيّ من رَفّ ستوديو",
  // ضع رقم واتساب التاجر بصيغة دولية بدون + أو مسافات (مثال: XXXXXXXXXXX)
  whatsappNumber: "XXXXXXXXXXX",
  currency: "$",
  // رابط جدول Google Sheet العام — اتركه فارغاً لاستخدام البيانات التجريبية المحلية
  googleSheetUrl: "",
  promoCodes: {
    RAFF10: 0.1
  },
  categories: ["الكل", "عسل طبيعي", "القهوة", "عطور وهدايا"],
  products: [
    {
      id: "sidr-1kg",
      name: "عسل سدر طبيعي فاخر — 1 كجم",
      category: "عسل طبيعي",
      price: 55,
      unit: "عبوة زجاجية 1 كجم",
      image: "../assets/images/honey.jpg",
      description: "عسل سدر نقي مقطوف بعناية، معبأ في عبوة زجاجية محكمة الإغلاق."
    },
    {
      id: "sidr-500g",
      name: "عسل سدر طبيعي — 500 جم",
      category: "عسل طبيعي",
      price: 30,
      unit: "عبوة 500 جم",
      image: "../assets/images/honey.jpg",
      description: "حجم عملي للتجربة أو الإهداء مع ملعقة عسل خشبية."
    },
    {
      id: "arab-coffee-500",
      name: "قهوة عربية مختصة — حبوب كاملة",
      category: "القهوة",
      price: 18,
      unit: "كيس 500 جم",
      image: "../assets/images/coffee.jpg",
      description: "تحميص متوسط متوازن بنكهات الشوكولاتة الداكنة والمكسرات."
    },
    {
      id: "arab-coffee-250",
      name: "قهوة مختصة مطحونة طازجة",
      category: "القهوة",
      price: 12,
      unit: "كيس 250 جم",
      image: "../assets/images/coffee.jpg",
      description: "مطحونة وجاهزة للتحضير المنزلي والضيافة اليومية."
    },
    {
      id: "royal-oud",
      name: "عطر عود خشبي فاخر — 100 مل",
      category: "عطور وهدايا",
      price: 42,
      unit: "زجاجة 100 مل",
      image: "../assets/images/oud.jpg",
      description: "ثبات طويل بتركيبة عود دافئة وغطاء خشب جوز طبيعي."
    },
    {
      id: "gift-box",
      name: "مجموعة الضيافة الفاخرة",
      category: "عطور وهدايا",
      price: 68,
      unit: "علبة هدايا متكاملة",
      image: "../assets/images/oud.jpg",
      description: "تجميعة أنيقة للإهداء تجمع بين العود الطبيعي والقهوة المختصة."
    }
  ]
};
