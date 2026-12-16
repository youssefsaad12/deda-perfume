# DEDA Perfume — Website

## التشغيل
    npm install
    npm run dev

## تعديلات سريعة
- **الأسعار:** `src/data/products.js` ← غيّر `price: null` لرقم (لكل حجم 50ml و100ml).
- **البرفانات / الصور / النوتس:** نفس الملف. الصور في `public/images`.
- **رقم الواتساب، الإنستجرام، شريط العروض:** `src/config.js`.
- **الريفيوهات:** `src/data/reviews.js` والصور في `public/images/reviews`.

## الرفع على النت
    npm run build
ارفع فولدر `dist` على Netlify أو Vercel.
