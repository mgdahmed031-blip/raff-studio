/**
 * بيانات متجر النموذج الحيّ — لإعداد متجر عميل جديد، عدّل هذا الملف والصور فقط.
 */
window.DEMO_STORE = {
  storeName: "أصالة اليمن",
  storeSubtitle: "منتجات يمنية طبيعية منتقاة · نموذج حيّ من وَصل ستوديو",
  // ضع رقم واتساب التاجر بصيغة دولية بدون + (مثال: 9677XXXXXXXX)
  whatsappNumber: "9677XXXXXXXX",
  currency: "$",
  promoCodes: {
    WASL10: 0.1
  },
  categories: ["الكل", "عسل طبيعي", "بن يمني", "عطور وبخور"],
  products: [
    {
      id: "sidr-1kg",
      name: "عسل سدر يمني فاخر — 1 كجم",
      category: "عسل طبيعي",
      price: 55,
      unit: "عبوة زجاجية 1 كجم",
      image: "../assets/images/honey.jpg",
      description: "عسل سدر نقي مقطوف يدوياً، معبأ في عبوة زجاجية محكمة الإغلاق."
    },
    {
      id: "sidr-500g",
      name: "عسل سدر يمني — 500 جم",
      category: "عسل طبيعي",
      price: 30,
      unit: "عبوة 500 جم",
      image: "../assets/images/honey.jpg",
      description: "حجم عملي للتجربة أو الهدايا مع ملعقة عسل خشبية."
    },
    {
      id: "mocha-beans",
      name: "بن يمني محمّص (مخا) — حبوب كاملة",
      category: "بن يمني",
      price: 18,
      unit: "كيس 500 جم",
      image: "../assets/images/coffee.jpg",
      description: "تحميص متوسط متوازن بنكهات الشوكولاتة الداكنة والمكسرات."
    },
    {
      id: "mocha-ground",
      name: "قهوة يمنية مطحونة طازجة",
      category: "بن يمني",
      price: 12,
      unit: "كيس 250 جم",
      image: "../assets/images/coffee.jpg",
      description: "مطحونة للتحضير المنزلي والقهوة العربية اليومية."
    },
    {
      id: "royal-oud",
      name: "عطر عود خشبي فاخر — 100 مل",
      category: "عطور وبخور",
      price: 42,
      unit: "زجاجة 100 مل",
      image: "../assets/images/oud.jpg",
      description: "ثبات طويل بتركيبة عود دافئة وغطاء خشب جوز طبيعي."
    },
    {
      id: "gift-box",
      name: "مجموعة الضيافة اليمنية",
      category: "عطور وبخور",
      price: 68,
      unit: "علبة هدايا متكاملة",
      image: "../assets/images/oud.jpg",
      description: "تجميعة أنيقة للإهداء تجمع بين العود الطبيعي والبن الفاخر."
    }
  ]
};
