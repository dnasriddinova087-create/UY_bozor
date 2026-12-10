-- ============================================================================
-- UYBOZOR — INITIAL SEED DATA (UZBEK LATIN, UZS, 4 SEASONS)
-- ============================================================================

-- 1. CATEGORIES (6 core categories required)
INSERT INTO public.categories (name, slug, description, icon, image_url, sort_order, is_active) VALUES
  ('Katta maishiy texnika', 'katta-maishiy-texnika', 'Sovutgichlar, kir yuvish mashinalari, konditsionerlar va gaz plitalari', 'Refrigerator', '/images/products/refrigerator.jpg', 1, TRUE),
  ('Kichik maishiy texnika', 'kichik-maishiy-texnika', 'Qahva mashinalari, changyutgichlar, dazmollar va havo tozalagichlar', 'Coffee', '/images/products/espresso.jpg', 2, TRUE),
  ('Oshxona jihozlari', 'oshxona-jihozlari', 'Aerogril, blender, mikser, multivarka va zamonaviy oshxona yordamchilari', 'UtensilsCrossed', '/images/products/kitchen-appliance.jpg', 3, TRUE),
  ('Idish-tovoqlar', 'idish-tovoqlar', 'Premium chinni to''plamlar, qozonlar, tovalar va choy servislari', 'Soup', '/images/products/dinnerware.jpg', 4, TRUE),
  ('Uy-ro''zg''or buyumlari', 'uy-rozgor-buyumlari', 'Tartibga soluvchi organayzerlar, dazmol taxtalari va kundalik qulayliklar', 'Home', '/images/products/home-essentials.jpg', 5, TRUE),
  ('Uy dekorlari', 'uy-dekorlari', 'Zamonaviy chiroqlar, vazalar, gilamlar va interyer bezaklari', 'Lamp', '/images/products/home-decor.jpg', 6, TRUE)
ON CONFLICT (slug) DO NOTHING;

-- 2. BRANDS
INSERT INTO public.brands (name, slug, country, description, is_active) VALUES
  ('Artel', 'artel', 'O''zbekiston', 'O''zbekistonning yetakchi maishiy texnika ishlab chiqaruvchisi', TRUE),
  ('Samsung', 'samsung', 'Janubiy Koreya', 'Innovatsion aqlli uy va maishiy texnika brendi', TRUE),
  ('LG', 'lg', 'Janubiy Koreya', 'Inverter texnologiyali ishonchli maishiy texnika', TRUE),
  ('Bosch', 'bosch', 'Germaniya', 'Nemis sifati va uzoq muddatli kafolatli oshxona texnikasi', TRUE),
  ('DeLonghi', 'delonghi', 'Italiya', 'Premium italyan qahva mashinalari va iqlim texnikasi', TRUE),
  ('Dyson', 'dyson', 'Buyuk Britaniya', 'Yuqori texnologiyali simsiz changyutgichlar va havo tozalagichlar', TRUE),
  ('Tefal', 'tefal', 'Fransiya', 'Kuyishga qarshi qoplamali idishlar va oshxona jihozlari', TRUE),
  ('Villeroy & Home', 'villeroy-home', 'Germaniya', 'Zamonaviy chinni idish-tovoqlar va uy dekor kolleksiyasi', TRUE)
ON CONFLICT (slug) DO NOTHING;

-- 3. BRANCHES (Toshkent, Samarqand, Buxoro, Andijon)
INSERT INTO public.branches (name, code, city, region, address, phone, working_hours, lat, lng, is_pickup_point, is_active) VALUES
  ('UYBOZOR Chilonzor Flagship', 'TAS-01', 'Toshkent', 'Toshkent shahri', 'Chilonzor tumani, Bunyodkor shoh ko''chasi 15A', '+998 71 200 70 01', '09:00 - 22:00 (Har kuni)', 41.2858, 69.2036, TRUE, TRUE),
  ('UYBOZOR Yunusobod Showroom', 'TAS-02', 'Toshkent', 'Toshkent shahri', 'Yunusobod tumani, Amir Temur shoh ko''chasi 108', '+998 71 200 70 02', '09:00 - 21:00 (Har kuni)', 41.3645, 69.2869, TRUE, TRUE),
  ('UYBOZOR Samarqand Markaz', 'SAM-01', 'Samarqand', 'Samarqand viloyati', 'Mirzo Ulug''bek ko''chasi 42, Family Park yonida', '+998 66 230 70 03', '09:00 - 21:00 (Har kuni)', 39.6542, 66.9597, TRUE, TRUE),
  ('UYBOZOR Andijon Filiali', 'AND-01', 'Andijon', 'Andijon viloyati', 'Bobur shoh ko''chasi 74, Navro''z Mall ro''parasi', '+998 74 225 70 04', '09:00 - 20:30 (Har kuni)', 40.7821, 72.3442, TRUE, TRUE)
ON CONFLICT (code) DO NOTHING;

-- 4. SEASONAL SETTINGS (4 Seasons — Automatic by Asia/Tashkent or Admin Override)
INSERT INTO public.seasonal_settings (season, is_auto_mode, active_override_season, title, subtitle, promo_badge, primary_color, accent_color, surface_tint, hero_image_url, banner_cta_text, banner_cta_link, promo_code) VALUES
  ('winter', TRUE, NULL, 'Qishki Shinamlik Kolleksiyasi', 'Uyingizni iliq va qulay qiluvchi qahva mashinalari, isitgichlar va premium texnikaga 25% gacha chegirma.', 'QISHGI AKSIYA • -25%', '#1E3A5F', '#0EA5E9', '#F0F6FC', '/images/hero/hero-winter.jpg', 'Qishki to''plamni ko''rish', '/catalog?season=winter', 'QISH2026'),
  ('spring', TRUE, NULL, 'Bahorgi Yangilanish Mavsumi', 'Navro''z va bahoriy tozalash uchun zamonaviy changyutgichlar, oshxona jihozlari va yangi idish-tovoqlar.', 'BAHORGI YANGILANISH • -20%', '#14532D', '#10B981', '#F2FAF5', '/images/hero/hero-spring-summer.jpg', 'Bahorgi takliflar', '/catalog?season=spring', 'BAHOR20'),
  ('summer', TRUE, NULL, 'Yozgi Salqinlik va Qulaylik', 'Inverter konditsionerlar, No-Frost sovutgichlar va yozgi ichimlik blenderlariga tezkor yetkazib berish.', 'YOZGI SALQINLIK • 0% MUDDATLI', '#9A3412', '#F59E0B', '#FFFBF2', '/images/hero/hero-summer.jpg', 'Salqin texnikalar', '/catalog?season=summer', 'YOZ2026'),
  ('autumn', TRUE, NULL, 'Kuzgi Issiq Uy Atmosferasi', 'Oila davrasida mazali taomlar tayyorlash uchun premium oshxona texnikasi va dekor buyumlari.', 'KUZGI CHEGIRMA • -18%', '#7C2D12', '#D97706', '#FDF7F2', '/images/hero/hero-autumn.jpg', 'Kuzgi kolleksiya', '/catalog?season=autumn', 'KUZ18')
ON CONFLICT (season) DO NOTHING;

-- 5. BANNERS
INSERT INTO public.banners (title, subtitle, badge_text, image_url, link_url, cta_text, season, placement, sort_order, is_active) VALUES
  ('Inverter Texnologiyali Sovutgichlar', 'Elektr energiyasini 45% gacha tejaydigan yangi avlod smart sovutgichlar', 'HIT MAHSULOT', '/images/products/refrigerator.jpg', '/catalog?category=katta-maishiy-texnika', 'Batafsil', 'all', 'promo_grid', 1, TRUE),
  ('Premium Chinni va Oshxona Servislari', 'Mehmondo''st o''zbek dasturxoni uchun maxsus dizayndagi chinni to''plamlar', 'YANGI KELGAN', '/images/products/dinnerware.jpg', '/catalog?category=idish-tovoqlar', 'Tanlash', 'all', 'promo_grid', 2, TRUE),
  ('Qishki Qahva va Iliqlik Mavsumi', 'Har tong uyda professional barista sifatidagi espresso ta''mi', 'MAVSUMIY', '/images/products/espresso.jpg', '/catalog?category=kichik-maishiy-texnika', 'Buyurtma berish', 'winter', 'strip', 3, TRUE);

-- 6. COUPONS
INSERT INTO public.coupons (code, title, discount_type, discount_value, min_order_amount, max_discount_amount, usage_limit, is_active) VALUES
  ('UYBOZOR10', 'Birinchi buyurtma uchun 10% chegirma', 'percent', 10, 500000, 1000000, 500, TRUE),
  ('QISH2026', 'Qishki mavsumiy promokod — 350 000 so''m chegirma', 'fixed', 350000, 2500000, NULL, 300, TRUE),
  ('BAHOR20', 'Bahorgi chegirma 15%', 'percent', 15, 1000000, 1500000, 300, TRUE),
  ('VIP500', 'VIP mijozlar uchun 500 000 so''m bonus', 'fixed', 500000, 4000000, NULL, 100, TRUE)
ON CONFLICT (code) DO NOTHING;

-- 7. PRODUCTS (12 flagship products across all 6 categories)
WITH cats AS (SELECT id, slug FROM public.categories),
     brs AS (SELECT id, slug FROM public.brands)
INSERT INTO public.products (name, slug, sku, category_id, brand_id, short_description, description, price, compare_at_price, cost_price, warranty_months, specs, tags, seasonal_tags, is_featured, is_seasonal, rating_avg, review_count) VALUES
(
  'Samsung Bespoke French-Door Smart Sovutgich 580L',
  'samsung-bespoke-french-door-580l',
  'UB-KMT-001',
  (SELECT id FROM cats WHERE slug='katta-maishiy-texnika'),
  (SELECT id FROM brs WHERE slug='samsung'),
  'No-Frost, Twin Cooling Plus va mat qora korpusli premium smart sovutgich.',
  'Katta oila uchun mo''ljallangan 580 litrli Samsung Bespoke sovutgichi oziq-ovqatlarni 2 barobar uzoqroq yangi saqlaydi. Digital Inverter kompressori shovqinsiz ishlaydi va 10 yillik kompressor kafolatiga ega.',
  14850000, 16900000, 11800000, 36,
  '{"Hajmi": "580 litr", "Energiya klassi": "A++", "Sovutish tizimi": "Total No-Frost", "Shovqin darajasi": "37 dB", "O''lchamlari": "185 x 91 x 72 sm"}'::JSONB,
  ARRAY['hit', 'inverter', 'smart'], ARRAY['summer', 'winter', 'spring', 'autumn'], TRUE, TRUE, 4.90, 28
),
(
  'LG AI Direct Drive 9 kg Kir Yuvish Mashinasi',
  'lg-ai-dd-9kg-washer',
  'UB-KMT-002',
  (SELECT id FROM cats WHERE slug='katta-maishiy-texnika'),
  (SELECT id FROM brs WHERE slug='lg'),
  'Bug'' bilan yuvish (Steam), 1400 ayl/daq va aqlli mato aniqlash tizimi.',
  'AI DD texnologiyasi mato turini avtomatik aniqlab, kiyimlarni 18% ko''proq asraydi. Allergenlarni 99.9% yo''q qiluvchi Steam rejimi bolali oilalar uchun ideal.',
  7490000, 8450000, 6100000, 36,
  '{"Yuklama": "9 kg", "Siqish tezligi": "1400 ayl/daq", "Motor": "Inverter Direct Drive", "Dasturlar soni": "14 ta", "Bug'' funksiyasi": "Bor (Steam)"}'::JSONB,
  ARRAY['hit', 'steam'], ARRAY['spring', 'winter'], TRUE, FALSE, 4.85, 42
),
(
  'Artel Shahrisabz 12 Inverter Konditsioner',
  'artel-shahrisabz-12-inverter',
  'UB-KMT-003',
  (SELECT id FROM cats WHERE slug='katta-maishiy-texnika'),
  (SELECT id FROM brs WHERE slug='artel'),
  '35 m² gacha maydon uchun issiq-sovuq inverter konditsioner, Wi-Fi boshqaruv.',
  'O''zbekistonning issiq yozi va salqin qishi uchun maxsus ishlab chiqilgan. Past kuchlanishda (135V) ham barqaror ishlaydi va energiyani 40% tejaydi.',
  5890000, 6500000, 4700000, 36,
  '{"Maydon": "35 m² gacha", "Kompressor": "Full DC Inverter", "Ishlash harorati": "-15°C dan +52°C gacha", "Wi-Fi": "Mavjud", "Freon": "R32 ekologik"}'::JSONB,
  ARRAY['inverter', 'wifi'], ARRAY['summer', 'winter'], TRUE, TRUE, 4.80, 61
),
(
  'DeLonghi Magnifica Evo Avtomatik Qahva Mashinasi',
  'delonghi-magnifica-evo-espresso',
  'UB-KM-004',
  (SELECT id FROM cats WHERE slug='kichik-maishiy-texnika'),
  (SELECT id FROM brs WHERE slug='delonghi'),
  '15 bar bosim, o''rnatilgan qahva tegirmoni va LatteCrema sut ko''pirtirgichi.',
  'Bir tugma bosish bilan yangi maydalangan qahva donalaridan espresso, kapuchino va latte tayyorlang. Italiyada ishlab chiqarilgan zanglamas korpusli premium model.',
  8290000, 9400000, 6600000, 24,
  '{"Bosim": "15 bar", "Quvvat": "1450 Vt", "Suv idishi": "1.8 litr", "Qahva donasi idishi": "250 g", "Ishlab chiqarilgan": "Italiya"}'::JSONB,
  ARRAY['premium', 'hit'], ARRAY['winter', 'autumn'], TRUE, TRUE, 4.95, 19
),
(
  'Dyson V15 Detect Absolute Simsiz Changyutgich',
  'dyson-v15-detect-absolute',
  'UB-KM-005',
  (SELECT id FROM cats WHERE slug='kichik-maishiy-texnika'),
  (SELECT id FROM brs WHERE slug='dyson'),
  'Lazerli chang aniqlagich, 60 daqiqa batareya va HEPA filtrlash tizimi.',
  'Ko''zga ko''rinmas mayda chang zarrachalarini yashil lazer nuri bilan aniqlaydi va LCD ekranda real vaqtda ko''rsatadi. Gilam va parket uchun 6 xil nasadka bilan.',
  9650000, 10800000, 7900000, 24,
  '{"So''rish quvvati": "240 AW", "Ishlash vaqti": "60 daqiqa", "Chang idishi": "0.76 litr", "Og''irligi": "3.1 kg", "Filtr": "HEPA 99.99%"}'::JSONB,
  ARRAY['premium', 'smart'], ARRAY['spring', 'all'], TRUE, TRUE, 4.92, 34
),
(
  'Bosch Series 6 Sensorli Induksion Plita va Aerogril To''plami',
  'bosch-series-6-oshxona-aerogril',
  'UB-OJ-006',
  (SELECT id FROM cats WHERE slug='oshxona-jihozlari'),
  (SELECT id FROM brs WHERE slug='bosch'),
  'Yog''siz qovuruvchi 7.2L raqamli aerogril, 12 ta avtomatik dastur.',
  'Sog''lom ovqatlanish tarafdorlari uchun Bosch muhandisligi: taomlarni 85% kamroq yog'' bilan qarsildoq va mazali pishiradi. Sensorli LED panel va oson yuviladigan idish.',
  2490000, 2950000, 1850000, 24,
  '{"Hajmi": "7.2 litr", "Quvvat": "2000 Vt", "Harorat": "40°C - 220°C", "Dasturlar": "12 ta avtomatik", "Qoplama": "Kuyishga qarshi"}'::JSONB,
  ARRAY['yangi', 'hit'], ARRAY['autumn', 'winter', 'spring'], TRUE, TRUE, 4.88, 25
),
(
  'Bosch MUM5 Pro Planetar Oshxona Kombayni',
  'bosch-mum5-pro-kombayn',
  'UB-OJ-007',
  (SELECT id FROM cats WHERE slug='oshxona-jihozlari'),
  (SELECT id FROM brs WHERE slug='bosch'),
  '1000 Vt quvvat, 3.9L po''lat kosa, go''sht qiymalagich va blender bilan.',
  'Xamir qorish, krem ko''pirtirish, sabzavot to''g''rash va smuzi tayyorlash uchun ko''p funksiyali professional oshxona yordamchisi.',
  4350000, 4900000, 3400000, 24,
  '{"Quvvat": "1000 Vt", "Kosa hajmi": "3.9 litr", "Tezlik rejimi": "7 ta + impuls", "Material": "Zanglamas po''lat"}'::JSONB,
  ARRAY['oshxona'], ARRAY['spring', 'autumn'], FALSE, FALSE, 4.84, 17
),
(
  'Villeroy & Home Terrakota 24 Qismli Chinni Idish To''plami',
  'villeroy-terrakota-24-chinni-toplam',
  'UB-IT-008',
  (SELECT id FROM cats WHERE slug='idish-tovoqlar'),
  (SELECT id FROM brs WHERE slug='villeroy-home'),
  '6 kishilik mat krem va terrakota rangli qo''lda ishlangan premium chinni servis.',
  'Zamonaviy minimalizm va sharqona iliqlik uyg''unligi. Idish yuvish mashinasi va mikroto''lqinli pech uchun to''liq mos, tirnalishga chidamli glazur qoplamali.',
  1890000, 2290000, 1250000, 12,
  '{"Qismlar soni": "24 dona (6 kishilik)", "Material": "Yuqori sifatli chinni", "Idish yuvish mashinasi": "Mos", "Rang": "Mat krem & Terrakota"}'::JSONB,
  ARRAY['hit', 'sovga'], ARRAY['spring', 'autumn', 'winter'], TRUE, TRUE, 4.96, 31
),
(
  'Tefal Ingenio Titanium 10 Qismli Qozon va Tova To''plami',
  'tefal-ingenio-titanium-10-toplam',
  'UB-IT-009',
  (SELECT id FROM cats WHERE slug='idish-tovoqlar'),
  (SELECT id FROM brs WHERE slug='tefal'),
  'Yechiladigan tutqichli, induksion plitalarga mos titan qoplamali to''plam.',
  'Oshxona shkaflarida 50% kamroq joy egallaydi. Thermo-Signal harorat indikatori qachon pishirishni boshlashni aniq ko''rsatadi.',
  2650000, 3150000, 1980000, 24,
  '{"Qismlar soni": "10 dona", "Qoplama": "Titanium 6X", "Plita turi": "Barcha (induksiya ham)", "Tutqich": "Yechiladigan (10 kg gacha)"}'::JSONB,
  ARRAY['oshxona', 'hit'], ARRAY['all'], FALSE, FALSE, 4.89, 22
),
(
  'Tefal Pro Style Care Vertikal Bug''li Dazmol',
  'tefal-pro-style-care-steamer',
  'UB-UR-010',
  (SELECT id FROM cats WHERE slug='uy-rozgor-buyumlari'),
  (SELECT id FROM brs WHERE slug='tefal'),
  '2000 Vt quvvat, 45 soniyada qizish, barcha matolar uchun xavfsiz parvarish.',
  'Pardalar, kostyumlar va nozik ipak matolarni kuydirmasdan tekislaydi va bakteriyalarni 99.9% zararsizlantiradi.',
  1750000, 2100000, 1320000, 24,
  '{"Quvvat": "2000 Vt", "Bug'' uzatish": "42 g/daq", "Suv idishi": "1.3 litr", "Qizish vaqti": "45 soniya"}'::JSONB,
  ARRAY['uy-rozgor'], ARRAY['spring', 'autumn'], FALSE, TRUE, 4.78, 15
),
(
  'UYBOZOR Nordic Zig''ir Organayzer va Saqlash To''plami (5 dona)',
  'uybozor-nordic-organayzer-5-dona',
  'UB-UR-011',
  (SELECT id FROM cats WHERE slug='uy-rozgor-buyumlari'),
  (SELECT id FROM brs WHERE slug='villeroy-home'),
  'Tabiiy zig''ir mato va bambuk ramkali garderob va xona organayzerlari.',
  'Uyingizdagi kiyim, choyshab va mayda buyumlarni estetik tartibda saqlash uchun buklanadigan mustahkam savatlar to''plami.',
  485000, 620000, 290000, 12,
  '{"To''plam": "5 xil o''lcham", "Material": "Tabiiy zig''ir + bambuk", "Rang": "Issiq bej", "Buklanishi": "Ha"}'::JSONB,
  ARRAY['tartib', 'eko'], ARRAY['spring', 'summer'], FALSE, FALSE, 4.82, 19
),
(
  'Nordic Glow Shishali Stol Chirog''i va Keramik Vaza Dueti',
  'nordic-glow-lamp-vase-duet',
  'UB-UD-012',
  (SELECT id FROM cats WHERE slug='uy-dekorlari'),
  (SELECT id FROM brs WHERE slug='villeroy-home'),
  'Iliq 2700K LED yoritishli qo''lbola shisha chiroq va skulptural vaza.',
  'Mehmonxona va yotoqxonaga shinam qishki va kuzgi kayfiyat baxsh etuvchi zamonaviy skandinaviya uslubidagi interyer dueti.',
  890000, 1150000, 560000, 12,
  '{"Yorug''lik": "2700K iliq LED (dimmerli)", "Material": "Buzlangan shisha + keramika", "Balandligi": "34 sm / 28 sm", "Kafolat": "12 oy"}'::JSONB,
  ARRAY['dekor', 'sovga'], ARRAY['winter', 'autumn'], TRUE, TRUE, 4.91, 14
)
ON CONFLICT (slug) DO NOTHING;

-- 8. PRODUCT IMAGES
INSERT INTO public.product_images (product_id, url, alt_text, is_primary, sort_order)
SELECT p.id,
  CASE p.slug
    WHEN 'samsung-bespoke-french-door-580l' THEN '/images/products/refrigerator.jpg'
    WHEN 'lg-ai-dd-9kg-washer' THEN '/images/products/washing-machine.jpg'
    WHEN 'artel-shahrisabz-12-inverter' THEN '/images/products/air-conditioner.jpg'
    WHEN 'delonghi-magnifica-evo-espresso' THEN '/images/products/espresso.jpg'
    WHEN 'dyson-v15-detect-absolute' THEN '/images/products/vacuum.jpg'
    WHEN 'bosch-series-6-oshxona-aerogril' THEN '/images/products/kitchen-appliance.jpg'
    WHEN 'bosch-mum5-pro-kombayn' THEN '/images/products/mixer.jpg'
    WHEN 'villeroy-terrakota-24-chinni-toplam' THEN '/images/products/dinnerware.jpg'
    WHEN 'tefal-ingenio-titanium-10-toplam' THEN '/images/products/cookware.jpg'
    WHEN 'tefal-pro-style-care-steamer' THEN '/images/products/home-essentials.jpg'
    WHEN 'uybozor-nordic-organayzer-5-dona' THEN '/images/products/organizer.jpg'
    ELSE '/images/products/home-decor.jpg'
  END,
  p.name,
  TRUE,
  1
FROM public.products p
WHERE NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = p.id);

-- 9. INVENTORY (Stock across flagship branch)
INSERT INTO public.inventory (product_id, branch_id, quantity, reserved_quantity, min_stock_level)
SELECT p.id, b.id, 18, 2, 5
FROM public.products p
CROSS JOIN public.branches b
WHERE b.code = 'TAS-01'
ON CONFLICT (product_id, branch_id) DO NOTHING;

-- 10. SAMPLE EMPLOYEES
INSERT INTO public.employees (branch_id, full_name, phone, email, role, position, salary, is_active) VALUES
  ((SELECT id FROM public.branches WHERE code='TAS-01'), 'Dilnoza Nasriddinova', '+998 90 123 45 01', 'admin@uybozor.uz', 'super_admin', 'Bosh direktor', 18000000, TRUE),
  ((SELECT id FROM public.branches WHERE code='TAS-01'), 'Sardorbek Karimov', '+998 90 123 45 02', 'sardor@uybozor.uz', 'manager', 'Sotuv bo''limi rahbari', 11500000, TRUE),
  ((SELECT id FROM public.branches WHERE code='TAS-02'), 'Madina Rustamova', '+998 90 123 45 03', 'madina@uybozor.uz', 'warehouse', 'Ombor mudiri', 8500000, TRUE),
  ((SELECT id FROM public.branches WHERE code='SAM-01'), 'Jasur Toshmatov', '+998 90 123 45 04', 'jasur@uybozor.uz', 'courier', 'Yetkazib berish koordinatori', 6800000, TRUE);

-- 11. SAMPLE EXPENSES
INSERT INTO public.expenses (branch_id, category, title, amount, expense_date, payment_method, notes) VALUES
  ((SELECT id FROM public.branches WHERE code='TAS-01'), 'rent', 'Chilonzor Flagship oylik ijara to''lovi', 24000000, CURRENT_DATE - 5, 'bank_transfer', 'Dekabr oyi ijarasi'),
  ((SELECT id FROM public.branches WHERE code='TAS-01'), 'marketing', 'Instagram va Telegram mavsumiy reklama', 8500000, CURRENT_DATE - 3, 'bank_transfer', 'Qishki aksiya kampaniyasi'),
  ((SELECT id FROM public.branches WHERE code='TAS-01'), 'logistics', 'Toshkent va viloyatlar kuryer logistikasi', 5200000, CURRENT_DATE - 1, 'cash', 'Haftalik yetkazib berish xarajatlari');
