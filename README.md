# UYBOZOR — Uyingiz uchun barcha kerakli narsalar!

O'zbekistondagi premium maishiy texnika, oshxona jihozlari, idish-tovoqlar, uy-ro'zg'or buyumlari va uy dekorlari uchun to'liq ishlaydigan **Full-Stack E-Commerce + PWA** web-ilovasi.

## Texnologiyalar

- **Framework:** Next.js 15 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4, Manrope & Inter shriftlari, Lucide ikonkalari
- **Backend & Database:** Supabase (PostgreSQL — 21 ta jadval, Foreign Keys, Indekslar, Triggerlar, RLS, Storage)
- **Mavsumiy tizim:** `Asia/Tashkent` vaqti asosida avtomatik 4 fasl (Qish, Bahor, Yoz, Kuz) dizayni + Admin paneldan boshqarish
- **Eksport:** Excel (`.xlsx` — SheetJS) va PDF (`jsPDF` + `jspdf-autotable`)
- **PWA:** `manifest.json` + Service Worker (`sw.js`)

## Ishga tushirish

1. Paketlarni o'rnating:
   ```bash
   npm install
   ```
2. `.env.example` faylidan `.env.local` yarating va Supabase kalitlarini kiriting:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```
3. Supabase SQL Editor'da quyidagi fayllarni ketma-ket ishga tushiring:
   - `supabase/migrations/001_uybozor_schema.sql`
   - `supabase/seed.sql`
4. Loyihani ishga tushiring:
   ```bash
   npm run dev
   ```

## Sahifalar

- `/` — Bosh sahifa (4 faslli dinamik hero, kategoriyalar, tavsiyalar, bannerlar)
- `/catalog` — Mahsulotlar katalogi, qidiruv va ko'p mezonli filtrlar
- `/categories` — Barcha kategoriyalar
- `/products/[slug]` — Mahsulot tafsilotlari, muddatli to'lov kalkulyatori, sharhlar
- `/cart` — Savatcha
- `/checkout` — Buyurtma rasmiylashtirish va promokodlar
- `/favorites` — Sevimlilar
- `/account` — Mijozlar kabineti (Kirish/Ro'yxatdan o'tish/Profil/Manzillar)
- `/orders` — Buyurtmalar tarixi va holat kuzatuvi
- `/stores` — Filiallar va interaktiv xarita
- `/about`, `/contact`, `/delivery`, `/warranty` — Ma'lumot sahifalari
- `/admin` — To'liq Administrator boshqaruv paneli (Mahsulot, Ombor, Buyurtma, Mijoz, Xodim, Banner, Fasllar, Filial, Moliya, Excel & PDF)
