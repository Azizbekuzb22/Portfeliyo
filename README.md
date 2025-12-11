# Portfolio (tayyor demo)

Bu loyiha — portfel sahifasining sodda, sahifa-shaklidagi demo versiyasi. Animatsiyalar GSAP yordamida qilingan.

Fayllar:
- `index.html` — asosiy sahifa
- `styles.css` — uslublar
- `script.js` — animatsiyalar uchun GSAP konfiguratsiyasi

Qanday ishga tushirish:

1. Fayllarni brauzerda ochish yetarli: `portfolio/index.html` faylini ikki marta bosib (yoki PowerShell orqali) oching.

PowerShell misol:
```powershell
Start-Process ./portfolio/index.html
```

Keyingi qadamlar (agar xohlasangiz):
- Ranglar va matnni o'zgartirish (o'z ismingizni kiriting)
- Lottie animatsiyalar yoki custom SVG animatsiyalar qo'shish
- GitHub Pages ga joylash

Shu versiyada quyidagi personalizatsiyalar qo'shildi:
- Ism: `Aziz Toraqulov` (hero boshida animatsion ta'kid)
- Telefon: `+998 99 060 55 93` (hero va contact bo'limlarida)
- Telegram: `@Azikbo` (about bo'limida typing effekt bilan chiqadi)
- Featured project: "Project Aurora" demo kartochkasi animatsiyalangan preview bilan

Sinash bo'yicha tez qadamlar:
```powershell
Start-Process .\portfolio\index.html
```

Muammolarni tekshirish:
- Agar animatsiyalar ishlamasa, internetga ulanib CDN-dan GSAP yuklanganligini tekshiring.
- Agar brauzer juda eski bo'lsa, ba'zi CSS/GSAP effektlar ko'rinmasligi mumkin.

GitHub va deploy:
- GitHub foydalanuvchi: `Azizbekuzb22` (repoingizni shu nom bilan bog'lang)
- GitHub Pages ga deploy qilish uchun quyidagilarni bajarish mumkin:

```powershell
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/Azizbekuzb22/your-repo-name.git
git push -u origin main
```

Keyin GitHub repo sozlamalaridan `Pages` qismida `main` branch va `/ (root)` papkani tanlab saytni yoqishingiz mumkin.
