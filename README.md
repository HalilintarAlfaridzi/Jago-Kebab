# JagoKebab

JagoKebab adalah website promosi frontend-only untuk brand kebab lokal. Project ini dibuat untuk menampilkan brand makanan secara lebih profesional, memudahkan pelanggan melihat menu, dan mengarahkan order langsung ke WhatsApp tanpa backend, database, login, atau payment gateway.

Website ini cocok untuk portfolio frontend karena punya struktur aplikasi yang realistis: landing page, katalog produk, detail produk dinamis, promo, galeri, kontak, search/filter, responsive layout, dan integrasi WhatsApp order.

## Tujuan Project

- Membuat brand kebab lokal terlihat lebih profesional.
- Menampilkan menu, harga, badge, dan detail produk dengan jelas.
- Mempermudah pelanggan melakukan order lewat WhatsApp.
- Menjawab kebutuhan dasar user: lihat menu, cek harga, cek promo, lihat lokasi, dan kontak cepat.
- Menjadi studi kasus frontend yang fokus pada user flow dan conversion.

## Konsep

Alur utama website:

```text
Kenal brand -> lihat menu -> percaya -> klik order WhatsApp
```

JagoKebab bukan e-commerce penuh. Fokusnya adalah promosi, katalog menu, dan CTA order yang cepat.

## Fitur

- Responsive navbar dengan mobile menu.
- Hero section dengan CTA utama.
- Best seller menu.
- Promo highlight dan halaman promo.
- Katalog menu dengan search dan filter kategori.
- Detail menu dinamis menggunakan slug.
- Related menu di halaman detail.
- Badge menu seperti Best Seller, Spicy, New, dan Paket Hemat.
- Tombol order WhatsApp otomatis dengan template pesan.
- Floating WhatsApp button.
- Sticky WhatsApp CTA di mobile.
- Testimonial pelanggan.
- Gallery responsive.
- Contact page dengan WhatsApp, alamat, jam buka, sosial media, FAQ, dan Google Maps embed.
- Basic SEO melalui title dan meta description.
- Responsive mobile-first layout.

## Halaman

```text
/              Home
/menu          Daftar Menu
/menu/:slug    Detail Menu
/promo         Promo
/about         Tentang JagoKebab
/gallery       Galeri
/contact       Kontak & Lokasi
```

## Tech Stack

- React
- Vite
- Tailwind CSS
- React Router DOM
- Lucide React

## Struktur Folder

```text
public/
  images/
    gallery/
    hero/
    menu/
    promo/

src/
  components/
    common/
    home/
    menu/
    whatsapp/
  data/
    galleryData.js
    menuData.js
    promoData.js
    testimonialData.js
  pages/
    About.jsx
    Contact.jsx
    Gallery.jsx
    Home.jsx
    Menu.jsx
    MenuDetail.jsx
    Promo.jsx
  utils/
    cn.js
    formatCurrency.js
    pageTitle.js
    whatsappLink.js
  App.jsx
  index.css
  main.jsx
```

## Data Statis

Karena project ini frontend-only, data menu, promo, testimonial, dan galeri disimpan di file JavaScript.

Contoh data menu:

```js
{
  id: 1,
  slug: "kebab-jumbo-beef",
  name: "Kebab Jumbo Beef",
  category: "Kebab",
  price: 18000,
  image: "/images/menu/kebab-jumbo-beef.png",
  badge: "Best Seller",
  spicyLevel: "Medium"
}
```

## WhatsApp Order

Order diarahkan ke WhatsApp menggunakan link otomatis dari utility:

```text
src/utils/whatsappLink.js
```

Format pesan order:

```text
Halo JagoKebab, saya mau pesan:

Menu: Kebab Jumbo Beef
Jumlah: 1
Catatan:
Nama:
Alamat / Ambil di tempat:
```

Nomor WhatsApp masih placeholder dan bisa diganti di:

```js
const phoneNumber = "6281234567890";
```

## Cara Menjalankan

Install dependencies:

```bash
npm install
```

Jalankan development server:

```bash
npm run dev
```

Build production:

```bash
npm run build
```

Preview hasil build:

```bash
npm run preview
```

## Deployment

Rekomendasi deploy:

- Vercel
- Netlify

Untuk Vercel, cukup import repository lalu gunakan konfigurasi default Vite.

## Nilai Portfolio

Project ini menunjukkan kemampuan:

- Membuat React app dengan routing.
- Membuat reusable components.
- Mengelola static data untuk katalog produk.
- Membuat dynamic route berdasarkan slug.
- Menerapkan search dan category filter.
- Membuat UI responsive mobile-first.
- Membuat CTA dan user flow yang conversion-oriented.
- Mengintegrasikan WhatsApp order tanpa backend.
- Menyusun halaman promosi bisnis yang realistis.

## Batasan

Project ini tidak memiliki:

- Backend API.
- Database.
- Login atau register.
- Admin dashboard.
- Checkout system.
- Payment gateway.
- Order history.
- Tracking penjualan.

Semua konten dikelola dari file statis di dalam project.

## Future Improvement

- Integrasi Supabase untuk database menu dan promo.
- Admin dashboard untuk CRUD menu.
- Order management.
- Payment gateway.
- Loyalty system.
- Analytics untuk melihat performa CTA.

## Status

Project sudah memiliki struktur dasar lengkap untuk website promosi JagoKebab dan siap dikembangkan, dipoles, atau dideploy sebagai portfolio frontend.
