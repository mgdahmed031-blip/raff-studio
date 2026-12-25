# وَصل ستوديو | Wasl Studio

مشروع رقمي جاهز للانطلاق **برأس مال $0** — يقدم خدمة بناء متاجر عربية سريعة بطلب مباشر عبر واتساب، ومعه:

1. **صفحة هبوط كاملة للبيع** (`index.html`) مع باقات، حاسبة توفير الوقت، أسئلة شائعة، ونموذج طلب يجهّز رسالة واتساب.
2. **نموذج متجر تفاعلي حيّ وقابل لإعادة الاستخدام** (`demo/index.html`) مع تصنيفات، بحث، سلة شراء، كود خصم (`WASL10`)، وإرسال الطلب إلى واتساب.
3. **إعداد مركزي في ملف واحد** (`config.js`) لتعديل الاسم والأسعار ورقم واتساب خلال دقيقة.
4. **حقيبة إطلاق المشروع كاملة** داخل `docs/`:
   - [خطة العمل (`docs/business-plan.md`)](docs/business-plan.md)
   - [حقيبة التسويق والرسائل الجاهزة (`docs/marketing-kit.md`)](docs/marketing-kit.md)
   - [دليل التسليم للعملاء (`docs/sop-delivery.md`)](docs/sop-delivery.md)
   - [قائمة قرارات المالك المالية والقانونية (`docs/legal-financial-checklist.md`)](docs/legal-financial-checklist.md)
5. **نشر تلقائي مجاني** عبر GitHub Actions إلى **GitHub Pages** (`.github/workflows/deploy.yml`).

## التفعيل السريع (دقيقتان)
1. افتح `config.js` واستبدل `whatsappNumber: "9677XXXXXXXX"` برقم واتسابك الدولي بدون `+` أو مسافات.
2. عدّل الأسعار المقترحة (`49` / `99` / `29`) إذا رغبت.
3. اعمل `commit` و`push` إلى فرع `main` — سيتولى GitHub Actions التحقق ونشر التحديث تلقائياً على رابط GitHub Pages.

## المعاينة المحلية
```bash
python3 -m http.server 8080
```
ثم افتح `http://localhost:8080` في المتصفح.
