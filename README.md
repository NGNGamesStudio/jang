# جنگ منطقه‌ای

بازی استراتژی نبرد روی نقشه، به‌صورت یک صفحهٔ وب (HTML/JS خالص، بدون نیاز به نصب یا بیلد).

## اجرا با GitHub Pages
1. همهٔ فایل‌های این پوشه را در ریشهٔ یک مخزن (Repository) آپلود کنید.
2. به **Settings → Pages** بروید.
3. در بخش **Build and deployment**، گزینهٔ **Deploy from a branch** را انتخاب کنید.
4. شاخهٔ `main` و پوشهٔ `/ (root)` را انتخاب و **Save** بزنید.
5. چند دقیقه بعد بازی در `https://USERNAME.github.io/REPO/` در دسترس است.

## فایل‌ها
- `index.html` — خود بازی
- `manifest.webmanifest`، `icon-192.png`، `icon-512.png`، `icon-maskable-512.png`، `apple-touch-icon.png`، `sw.js` — نصب به‌صورت اپلیکیشن (PWA) و اجرای آفلاین
- `.nojekyll` — جلوگیری از پردازش Jekyll در GitHub Pages

## نکته
فونت‌ها (Vazirmatn و Lalezar) از Google Fonts بارگذاری می‌شوند؛ بدون اینترنت، فونت جایگزین استفاده می‌شود.
