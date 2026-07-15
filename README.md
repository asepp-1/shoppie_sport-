*link github:*https://github.com/asepp-1/shoppie_sport- *link repository:* https://asepp-1.github.io/shoppie_sport-/

**Shoppie Sport Official Store** adalah website e-commerce untuk toko perlengkapan olahraga lokal, menyediakan kategori produk sepatu, jersey, celana, dan kaos kaki. Website ini dibangun sebagai aplikasi *single page* menggunakan HTML, CSS, dan JavaScript murni (tanpa framework, tanpa proses build), dengan seluruh data produk, keranjang belanja, dan sesi login disimpan di `localStorage` browser.

## Daftar Isi

- [Latar Belakang Proyek](#latar-belakang-proyek)
- [Fitur Utama Website](#fitur-utama-website)
- [Teknologi yang Digunakan](#teknologi-yang-digunakan)
- [Struktur Folder Proyek](#struktur-folder-proyek)
- [Cara Menjalankan Proyek](#cara-menjalankan-proyek)
- [Implementasi Fitur](#implementasi-fitur)
- [Responsive Design](#responsive-design)
- [Simulasi Alur Pengguna](#simulasi-alur-pengguna)
- [Analisis Bisnis Singkat](#analisis-bisnis-singkat)
- [Kesimpulan](#kesimpulan)

## Latar Belakang Proyek

Proyek ini dibuat untuk mensimulasikan sebuah platform belanja daring (e-commerce) sederhana yang menjual produk olahraga lokal. Tujuannya adalah menghadirkan pengalaman belanja daring yang lengkap dalam satu halaman — mulai dari pengguna melihat katalog, mencari dan memfilter produk, hingga melakukan checkout — sekaligus menyediakan sisi pengelolaan (admin) untuk memperbarui data produk tanpa memerlukan server maupun basis data eksternal.

Permasalahan yang coba disederhanakan melalui proyek ini:

- Bagaimana menampilkan katalog produk yang dapat dicari dan difilter secara real-time di sisi klien (*client-side*).
- Bagaimana mengelola alur belanja (keranjang → checkout → konfirmasi pesanan) tanpa backend.
- Bagaimana memberi akses terbatas kepada admin untuk memperbarui informasi produk (harga, stok, ukuran, deskripsi) yang langsung terlihat oleh pembeli.

## Fitur Utama Website

Berdasarkan penelusuran kode pada `index.html` dan `app.js`, fitur yang tersedia pada proyek ini adalah:

- **Navbar** — Navbar berbeda untuk tiga kondisi: sebelum login (landing), setelah login sebagai Pembeli (dengan ikon keranjang dan jumlah item), dan setelah login sebagai Admin.
- **Hero Banner** — Bagian hero pada landing page berisi judul, deskripsi toko, tombol ajakan ("Mulai Belanja"), statistik singkat (jumlah produk, kategori, dsb.), serta ilustrasi sepatu yang dibuat murni dengan CSS.
- **Katalog Produk** — Menampilkan seluruh produk dalam bentuk grid kartu (`product-grid`), dirender secara dinamis oleh JavaScript dari data yang tersimpan di `localStorage`.
- **Pencarian Produk** — Input pencarian (`searchInput`) yang menyaring produk berdasarkan nama secara langsung (*real-time*) saat pengguna mengetik.
- **Filter Produk** — Dua filter tersedia: filter kategori (Sepatu, Jersey, Celana, Kaos Kaki) dan filter rentang harga (di bawah Rp300.000, Rp300.000–Rp600.000, di atas Rp600.000), keduanya dapat dikombinasikan dengan pencarian.
- **Detail Produk** — Modal detail produk menampilkan gambar, kategori, nama, harga, status stok, deskripsi, pilihan ukuran, serta kontrol jumlah sebelum ditambahkan ke keranjang.
- **Keranjang Belanja (Cart)** — Modal keranjang menampilkan daftar item beserta gambar, subtotal, dan total; pengguna dapat mengubah jumlah maupun menghapus item.
- **Checkout** — Form checkout dengan validasi input (nama, email, nomor HP, kode pos, alamat, provinsi, kota) serta pilihan metode pembayaran simulasi (Midtrans, Xendit, PayPal — seluruhnya bertanda "Dummy"/simulasi, bukan integrasi pembayaran nyata). Setelah submit, ditampilkan modal konfirmasi pesanan berhasil.
- **Login Pembeli** — Alur login sederhana untuk masuk sebagai Pembeli dan mengakses katalog beserta keranjang.
- **Login Admin** — Login admin menggunakan password statis yang divalidasi di sisi klien (lihat bagian [Implementasi Fitur](#implementasi-fitur)).
- **Dashboard Admin** — Halaman khusus admin berisi ringkasan statistik (total produk, total stok, jumlah produk dengan stok menipis, dan jumlah produk stok habis) serta tabel seluruh produk.
- **Pengelolaan Produk (Edit)** — Admin dapat mengedit harga, stok, ukuran yang tersedia, dan deskripsi tiap produk melalui modal edit; perubahan langsung tersimpan ke `localStorage` dan terlihat oleh Pembeli. *(Catatan: pada kode yang tersedia, fitur admin yang aktif adalah edit produk; tidak ditemukan fitur tambah produk baru maupun hapus produk dari katalog.)*
- **Footer** — Footer berisi identitas toko, tautan sosial media (Instagram, Facebook, TikTok, WhatsApp), dan hak cipta, tampil di setiap halaman/tampilan (landing, buyer, admin).
- **Animasi dan Interaksi** — Efek *fade-in* saat elemen bertanda kelas `.reveal` muncul di layar (menggunakan `IntersectionObserver`), efek hover pada kartu produk, transisi modal (`modalPop`, `fadeIn`), serta dukungan `prefers-reduced-motion` untuk menonaktifkan animasi bagi pengguna yang membutuhkannya.
- **Local Storage** — Seluruh data produk, isi keranjang, dan status sesi login disimpan pada `localStorage` browser sehingga tetap tersedia walau halaman dimuat ulang.
- **Notifikasi Toast & Loading** — Notifikasi ringan (toast) untuk aksi seperti menambah/menghapus item keranjang, serta overlay loading saat halaman pertama kali dibuka dan tombol *back to top*.

## Teknologi yang Digunakan

- **HTML5** — struktur halaman (`index.html`), termasuk metadata SEO dan Open Graph.
- **CSS3** — seluruh styling dan tata letak (`style.css`), termasuk CSS Grid, Flexbox, custom properties (CSS variables), serta `aspect-ratio` dan `object-fit` untuk pengelolaan gambar produk.
- **JavaScript (Vanilla, ES6+)** — seluruh logika aplikasi (`app.js`), tanpa framework maupun library JavaScript pihak ketiga.
- **Web Storage API (`localStorage`)** — penyimpanan data produk, keranjang, dan sesi di sisi klien.
- **Intersection Observer API** — animasi *scroll reveal*.
- **Google Fonts** — kombinasi font *Space Grotesk* (judul/display) dan *Inter* (teks body), dimuat via CDN Google Fonts.
- **Font Awesome 6.5.1** — ikon-ikon pada navbar, tombol, kartu fitur, dan lainnya, dimuat via CDN cdnjs.

## Struktur Folder Proyek

```
project/
│
├── index.html      # Struktur halaman utama (landing, buyer, admin) — single page
├── style.css       # Seluruh styling dan responsive design
├── app.js          # Seluruh logika aplikasi (state, render, modul fitur)
├── image/          # Folder gambar produk (image-1.jpeg, image-2.jpg, ... image-10.jpg)
└── README.md
```

Catatan: proyek ini tidak memisahkan folder `css/` dan `js/` — seluruh berkas CSS dan JavaScript berada langsung di root proyek, sesuai kondisi file yang tersedia.

## Cara Menjalankan Proyek

1. Download atau clone seluruh berkas proyek (`index.html`, `style.css`, `app.js`, dan folder `image/`) ke satu folder yang sama.
2. Buka folder proyek tersebut.
3. Jalankan `index.html` langsung dengan cara membuka/klik dua kali file tersebut di browser.
4. Atau, jika ingin memastikan pemuatan gambar dan resource berjalan optimal, jalankan lewat ekstensi **Live Server** (VS Code) atau server lokal, misalnya:

   ```bash
   python -m http.server 8000
   ```

   lalu buka `http://localhost:8000` di browser.

Tidak diperlukan instalasi dependency, package manager, maupun proses build apa pun — seluruh library eksternal (Google Fonts, Font Awesome) dimuat langsung dari CDN.

## Implementasi Fitur

**Pencarian & Filter Produk** — Input pencarian dan dua elemen `<select>` (kategori, harga) memicu fungsi render ulang katalog setiap kali nilainya berubah. Produk yang ditampilkan adalah hasil penyaringan data di `localStorage` berdasarkan kombinasi kata kunci nama, kategori, dan rentang harga yang dipilih, tanpa memuat ulang halaman.

**Detail Produk & Keranjang** — Saat kartu produk diklik, fungsi `openDetail()` merender modal `productDetailContent` dengan data produk terkait, termasuk daftar ukuran (berbeda tiap kategori: Sepatu 39–44, Jersey/Celana S–XL, Kaos Kaki *Free Size*). Produk yang ditambahkan disimpan ke array keranjang dan dipersist ke `localStorage` (key `stark_cart`).

**Checkout** — Form checkout memvalidasi tiap kolom (termasuk format email dengan regex) sebelum data diproses. Setelah validasi lolos dan tombol "Bayar Sekarang" ditekan, sistem menampilkan modal sukses sebagai simulasi pesanan berhasil diproses — tidak ada integrasi gerbang pembayaran (*payment gateway*) sungguhan; metode pembayaran (Midtrans, Xendit, PayPal) ditandai sebagai *dummy*.

**Login Admin** — Password admin (`admin123`) didefinisikan sebagai konstanta (`ADMIN_PASSWORD`) langsung di `app.js` dan dicocokkan di sisi klien saat form login admin disubmit. Pendekatan ini sesuai untuk kebutuhan simulasi/tugas, namun bukan mekanisme autentikasi yang aman untuk lingkungan produksi karena password dan logika pengecekannya dapat dilihat siapa pun lewat kode sumber.

**Dashboard & Edit Produk (Admin)** — Dashboard menghitung ringkasan (total produk, total stok, jumlah produk stok menipis/habis) dari data produk yang tersimpan di `localStorage`, lalu menampilkannya dalam kartu ringkasan dan tabel. Tombol "Edit" pada tiap baris tabel membuka modal `adminEditModal` untuk mengubah harga, stok, ukuran yang tersedia (via checkbox), dan deskripsi produk; perubahan disimpan kembali ke `localStorage` sehingga langsung terlihat oleh Pembeli tanpa perlu me-refresh data dari server.

**Local Storage** — Modul `StorageModule` pada `app.js` menjadi lapisan akses tunggal untuk membaca/menulis tiga key: `stark_products` (data produk), `stark_cart` (isi keranjang), dan `stark_session` (status login aktif). Data produk awal (*seed data*) hanya dimuat sekali ketika `stark_products` masih kosong.

**Gambar Produk** — Gambar dirender lewat fungsi `renderProductMedia()` dengan atribut `loading="lazy"` dan fallback otomatis ke ikon Font Awesome (`onerror`) apabila berkas gambar gagal dimuat. Kontainer gambar pada kartu katalog dan modal detail menggunakan `object-fit: contain` agar gambar selalu tampil utuh tanpa terpotong, dengan tinggi kontainer yang konsisten antar produk.

## Responsive Design

Tata letak diatur menggunakan CSS Grid dan Flexbox yang bersifat *fluid* (misalnya `grid-template-columns: repeat(auto-fill, minmax(220px, 1fr))` pada grid produk), dikombinasikan dengan beberapa breakpoint `@media` di `style.css`:

| Breakpoint                | Penerapan                                                                 |
|----------------------------|----------------------------------------------------------------------------|
| `max-width: 400px`         | Penyesuaian tampilan untuk layar mobile sangat kecil                      |
| `max-width: 480px`         | Penyesuaian tampilan untuk layar mobile                                   |
| `max-width: 640px`         | Penyesuaian komponen tertentu (mis. tabel/elemen admin) untuk layar sempit|
| `min-width: 768px`         | Penyesuaian tata letak untuk tablet ke atas (diterapkan dua kali untuk komponen berbeda) |
| `min-width: 1024px`        | Penyesuaian tata letak untuk desktop (grid produk, padding section, dsb.) |
| `prefers-reduced-motion`   | Menonaktifkan/meminimalkan animasi bagi pengguna yang mengaktifkan pengaturan tersebut di perangkatnya |

- **Tampilan Desktop (≥1024px):** grid katalog menggunakan kolom lebih lebar (`minmax(240px, 1fr)`), padding antar-section diperbesar, dan elemen navbar ditampilkan berjajar penuh.
- **Tampilan Tablet (≥768px):** penyesuaian padding dan susunan elemen navbar/section agar tetap proporsional pada layar menengah.
- **Tampilan Mobile (≤640px, ≤480px, ≤400px):** elemen-elemen disusun ulang secara vertikal (mis. form, tabel admin, navbar) dan ukuran komponen disesuaikan agar tetap nyaman digunakan pada layar sempit.

## Simulasi Alur Pengguna

**Alur Pembeli:**
1. Pengguna membuka website dan melihat landing page (hero, unggulan, tentang kami).
2. Menekan tombol Login dan memilih "Login sebagai Pembeli".
3. Melihat katalog produk pada `buyerView`.
4. Mencari produk lewat kolom pencarian dan/atau menerapkan filter kategori/harga.
5. Membuka detail produk, memilih ukuran dan jumlah, lalu menambahkannya ke keranjang.
6. Membuka keranjang belanja untuk meninjau atau mengubah item.
7. Melanjutkan ke checkout, mengisi data pengiriman, dan memilih metode pembayaran (simulasi).
8. Menekan "Bayar Sekarang" — muncul modal konfirmasi bahwa pesanan berhasil diproses.

**Alur Admin:**
1. Pengguna menekan tombol Login dan memilih "Login sebagai Admin".
2. Memasukkan password admin (`admin123`).
3. Masuk ke Dashboard Admin dan melihat ringkasan statistik produk.
4. Memilih salah satu produk pada tabel dan menekan "Edit".
5. Memperbarui harga, stok, ukuran yang tersedia, dan/atau deskripsi produk, lalu menyimpan perubahan.
6. Perubahan langsung tersimpan ke `localStorage` dan tampil pada katalog yang dilihat Pembeli.

## Analisis Bisnis Singkat

- **Target Pasar:** konsumen yang mencari produk olahraga lokal (sepatu, jersey, celana, kaos kaki) dengan harga terjangkau, khususnya pengguna yang terbiasa berbelanja daring dan mengutamakan kepraktisan.
- **Keunggulan Website:** tampilan katalog yang ringkas dengan pencarian dan filter langsung, proses belanja satu alur (katalog → keranjang → checkout) tanpa perlu berpindah halaman, serta desain responsif yang tetap nyaman diakses dari perangkat mobile.
- **Manfaat bagi Pelanggan:** kemudahan menemukan produk sesuai kategori dan rentang harga, informasi stok dan ukuran yang jelas sebelum membeli, serta proses checkout yang sederhana dan terstruktur.
- **Peluang Pengembangan di Masa Depan:** integrasi backend/database sungguhan agar data tidak hanya tersimpan lokal di satu browser, penambahan gerbang pembayaran nyata, fitur registrasi/login pengguna dengan autentikasi yang lebih aman, fitur tambah dan hapus produk pada sisi admin (saat ini admin hanya dapat mengedit produk yang sudah ada), riwayat pesanan pembeli, serta ulasan/rating produk.

## Kesimpulan

Proyek **Shoppie Sport Official Store** berhasil mengimplementasikan alur dasar sebuah website e-commerce — mulai dari penyajian katalog produk yang dapat dicari dan difilter, detail produk, keranjang belanja, proses checkout, hingga panel admin untuk memperbarui data produk — seluruhnya menggunakan HTML, CSS, dan JavaScript murni tanpa backend maupun framework. Pendekatan berbasis `localStorage` membuat proyek ini ringan dan mudah dijalankan untuk keperluan pembelajaran maupun demonstrasi, meskipun demikian, keterbatasan seperti penyimpanan yang tidak tersinkronisasi antar-perangkat dan mekanisme login yang belum aman perlu menjadi perhatian apabila proyek ini dikembangkan lebih lanjut ke tahap produksi.

