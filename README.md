# رَفّ ستوديو | RAFF STUDIO

منصة خدمة رقمية عربية جاهزة برأس مال **$0** لبناء متاجر إلكترونية سريعة **مرتبطة بجدول Google Sheet مجاني** (يعدّل التاجر أسعاره ومنتجاته من جواله بدون كود) مع سلة شراء وطلب مباشر عبر واتساب.

## المكونات
- **`index.html` / `styles.css` / `app.js` / `config.js`** — موقع بيع الخدمة بالهوية الجديدة (أخضر زمردي + عاجي + ذهبي)، مع الشعار، قسم Google Sheet، ومحوّل عملات عربي.
- **`demo/`** — نموذج متجر تفاعلي حيّ («دار الأصالة»):
  - `demo/sheets-sync.js` — مزامنة حية وآمنة مع Google Sheets CSV (يدعم العناوين العربية والإنجليزية).
  - `demo/template-products.csv` — قالب جدول جاهز للاستيراد في Google Sheets.
  - كود خصم تجريبي: `RAFF10`.
- **`assets/images/`** — الشعار (`logo.jpg`, `favicon.png`) وصور المنتجات المحايدة لجميع الدول العربية.
- **`docs/`** — خطة العمل، حقيبة التسويق، دليل Google Sheets، ودليل التسليم القياسي.

## النشر على منصة ثانية (بدل GitHub Pages)
هذا المستودع مجهّز بملفات إعداد رسمية للنشر الفوري المجاني خلال دقيقتين (ويفتح بسرعة عالية بدون VPN):

### 1. Cloudflare Pages (الأكثر سرعةً واستقراراً — موصى به)
1. افتح `https://dash.cloudflare.com` ← **Workers & Pages** ← **Create** ← **Pages** ← **Connect to Git**.
2. اختر مستودع `mgdahmed031-blip/raff-studio`.
3. اترك **Build command** فارغاً، وضع **Build output directory**: `/`.
4. اضغط **Save and Deploy** ← ستحصل على رابط سريع مثل `https://raff-studio.pages.dev`.

### 2. Netlify (جاهز بملف `netlify.toml`)
1. افتح `https://app.netlify.com` ← **Add new site** ← **Import an existing project**.
2. اختر `mgdahmed031-blip/raff-studio` ← اضغط **Deploy site**.

### 3. Vercel (جاهز بملف `vercel.json`)
1. افتح `https://vercel.com/new` ← استورد `mgdahmed031-blip/raff-studio` ← اضغط **Deploy**.
