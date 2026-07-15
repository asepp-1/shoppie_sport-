# Stark — Official B2C Store Ortuseight

Stark adalah proyek tugas akhir mata kuliah Web Programming berupa website
e-commerce B2C (business-to-consumer) yang menjual produk resmi brand
olahraga lokal **Ortuseight**. Dibangun murni menggunakan HTML5, CSS3, dan
JavaScript ES6 tanpa framework maupun backend, dengan seluruh data disimpan
di `localStorage` browser.

---

## Daftar Isi

1. [Business Overview](#business-overview)
2. [Target Market](#target-market)
3. [Analisis Pasar](#analisis-pasar)
4. [Strategi Produk](#strategi-produk)
5. [Business Model](#business-model)
6. [Strategi Harga](#strategi-harga)
7. [Checkout Flow](#checkout-flow)
8. [SEO](#seo)
9. [Security](#security)
10. [Maintenance](#maintenance)
11. [Analytics](#analytics)
12. [Struktur Folder](#struktur-folder)
13. [Cara Menjalankan Website](#cara-menjalankan-website)

---

## Business Overview

### Mengapa Stark?

Industri olahraga dan gaya hidup aktif di Indonesia berkembang sangat pesat
dalam satu dekade terakhir. Semakin banyak masyarakat, terutama generasi
muda urban, yang menjadikan olahraga sebagai bagian dari gaya hidup —
mulai dari futsal, lari komunitas (running club), gym, hingga olahraga
raket. Fenomena ini menciptakan permintaan besar terhadap perlengkapan
olahraga yang tidak hanya fungsional, tetapi juga terjangkau dan mudah
diakses secara daring.

Stark hadir sebagai jawaban atas kebutuhan tersebut: sebuah platform B2C
yang berfokus penuh mendistribusikan produk dari satu brand lokal,
**Ortuseight**, secara digital. Model single-brand store ini sengaja
dipilih agar pengalaman belanja lebih terkurasi, konsisten dari sisi
kualitas, dan lebih mudah dipercaya dibanding marketplace umum yang
menjual berbagai brand dan seringkali rawan produk tiruan.

### Mengapa Memilih Ortuseight?

Ortuseight dipilih sebagai brand mitra karena beberapa alasan strategis:

- **Brand lokal dengan kualitas kompetitif** — Ortuseight telah dikenal di
  kalangan pemain futsal dan sepak bola amatir Indonesia sebagai
  alternatif brand global dengan kualitas yang tidak kalah bersaing.
- **Harga yang jauh lebih terjangkau** dibanding brand global sekelas,
  sehingga menyasar segmen konsumen yang sensitif terhadap harga namun
  tetap mengutamakan performa.
- **Dukungan terhadap produk dalam negeri**, sejalan dengan tren
  peningkatan preferensi konsumen Indonesia terhadap brand lokal
  ("bangga buatan Indonesia").
- **Kategori produk lengkap** — mulai dari sepatu, jersey, celana, hingga
  aksesoris seperti kaos kaki, sehingga memungkinkan strategi cross-selling
  dalam satu ekosistem toko.

### Potensi Industri Olahraga Indonesia

Beberapa faktor makro yang mendukung potensi bisnis ini:

- Populasi Indonesia yang besar dan didominasi usia produktif (15–35
  tahun) yang aktif secara digital dan gemar berolahraga sosial (futsal,
  lari, badminton).
- Pertumbuhan komunitas olahraga akar rumput (grassroots) seperti
  komunitas lari dan liga futsal amatir di berbagai kota.
- Peningkatan penetrasi belanja daring dan kepercayaan terhadap
  pembayaran digital, mempermudah adopsi platform seperti Stark.
- Tren "athleisure" — pakaian olahraga yang juga dipakai untuk aktivitas
  kasual sehari-hari — memperluas target pasar di luar atlet aktif.

### Value Proposition

> **"Performa Tanpa Kompromi"** — Stark memungkinkan siapa pun mendapatkan
> perlengkapan olahraga berkualitas tinggi dari brand lokal terpercaya,
> dengan harga yang wajar, proses belanja yang cepat, dan pengalaman
> digital yang modern dan nyaman digunakan di perangkat apa pun.

---

## Target Market

### Geografis
Fokus awal pada kota-kota besar dan menengah di Indonesia dengan aktivitas
olahraga komunitas yang tinggi, seperti Jabodetabek, Bandung, Surabaya,
Yogyakarta, dan Medan, dengan potensi ekspansi ke kota-kota tier dua
seiring pertumbuhan logistik e-commerce nasional.

### Demografis
- Usia 16–35 tahun (pelajar, mahasiswa, pekerja muda)
- Kelas ekonomi menengah ke menengah-atas
- Mayoritas pengguna aktif smartphone dan media sosial

### Psikografis
- Menganggap olahraga sebagai bagian dari identitas dan gaya hidup
- Menghargai produk lokal namun tetap kritis terhadap kualitas
- Peka terhadap harga (value-conscious), bukan sekadar pencari harga
  termurah, melainkan mencari rasio kualitas-harga terbaik

### Behavior
- Terbiasa membandingkan produk melalui fitur pencarian dan filter
  sebelum membeli
- Sering membeli berdasarkan kebutuhan tim/komunitas (misalnya membeli
  jersey untuk satu tim futsal sekaligus)
- Mengandalkan deskripsi produk yang detail karena tidak bisa mencoba
  langsung secara fisik

---

## Analisis Pasar

### Kompetitor
Kompetitor utama Stark adalah marketplace besar (Tokopedia, Shopee,
Blibli) yang juga menjual produk Ortuseight maupun brand olahraga lokal
lain seperti Specs, League, dan Calci Sport.

### Kelebihan Stark
- Pengalaman belanja yang fokus dan tidak "ramai" oleh penjual lain,
  sehingga membangun kepercayaan terhadap keaslian produk.
- Kecepatan akses karena tidak dibebani fitur marketplace yang kompleks.
- Kontrol penuh atas presentasi brand Ortuseight (branding konsisten).

### Kekurangan Stark
- Tidak memiliki basis pengguna sebesar marketplace besar yang sudah
  memiliki jutaan pengguna aktif.
- Belum memiliki sistem pembayaran maupun logistik sungguhan (pada versi
  tugas ini seluruh transaksi bersifat simulasi/dummy).
- Ketergantungan penuh pada satu brand membuat variasi produk terbatas
  dibanding marketplace multi-brand.

### Peluang
- Potensi kerja sama eksklusif dengan Ortuseight sebagai official
  authorized store, memberi keunggulan kepercayaan dibanding penjual
  pihak ketiga di marketplace.
- Peluang membangun komunitas pelanggan (misalnya program loyalitas
  komunitas futsal/lari) yang sulit ditiru marketplace umum.

### Ancaman
- Persaingan harga dari penjual tidak resmi di marketplace yang menjual
  produk serupa dengan harga lebih murah (berisiko produk tiruan).
- Perubahan tren olahraga atau preferensi brand yang dapat menggeser
  minat konsumen ke brand lain.

---

## Strategi Produk

### Kategori
Produk dikelompokkan ke dalam empat kategori utama agar navigasi
sederhana dan mudah dipahami: **Sepatu, Jersey, Celana, dan Kaos Kaki**.
Pengelompokan ini mencerminkan kebutuhan belanja umum konsumen olahraga
dari ujung kaki hingga pakaian tanding.

### Visual
Identitas visual Stark mengusung tema *dark, sporty, dan premium* dengan
warna dasar hitam pekat dipadukan aksen hijau lime (volt) sebagai warna
energi khas dunia olahraga performa, memberi kesan modern dan berbeda
dari tampilan e-commerce pada umumnya yang didominasi warna terang.

### Branding
Branding Stark diposisikan sebagai *authorized digital store* Ortuseight,
bukan sekadar reseller — pendekatan ini penting untuk membangun
kepercayaan terhadap keaslian produk di tengah maraknya barang tiruan
di pasar olahraga lokal.

### Deskripsi
Setiap produk dilengkapi deskripsi panjang dan mendetail (material,
teknologi, kegunaan spesifik) untuk mengurangi keraguan konsumen saat
belanja daring tanpa bisa mencoba produk secara langsung.

---

## Business Model

### Revenue Stream
Pendapatan utama berasal dari margin penjualan langsung produk Ortuseight
(model retail konvensional secara digital).

### Value Proposition
Kepastian keaslian produk, harga kompetitif, dan pengalaman belanja
digital yang cepat dan nyaman di semua perangkat.

### Customer Relationship
Dibangun melalui kualitas konten produk (deskripsi jujur dan detail),
respons cepat melalui kanal media sosial, dan potensi program loyalitas
di masa depan.

### Channels
Website Stark sebagai kanal penjualan utama, didukung media sosial
(Instagram, Facebook, TikTok, WhatsApp) sebagai kanal promosi dan layanan
pelanggan.

---

## Strategi Harga

- **Diskon musiman** — potongan harga pada momen tertentu seperti awal
  tahun ajaran olahraga sekolah/kampus atau musim liga futsal amatir.
- **Promosi bundling** — paket hemat seperti pembelian jersey + celana
  sepasang dengan harga lebih murah dibanding dibeli terpisah.
- **Bundling tim** — penawaran khusus untuk pembelian jersey dalam jumlah
  besar (kebutuhan satu tim).
- **Voucher/kode promo** — potongan harga khusus untuk pengguna baru atau
  sebagai bagian dari kampanye media sosial.

*(Catatan: pada versi tugas ini, mekanisme diskon/voucher belum
diimplementasikan secara teknis dan hanya dijelaskan sebagai strategi
bisnis konseptual.)*

---

## Checkout Flow

Alur pembelian di Stark dirancang sesederhana mungkin untuk meminimalkan
cart abandonment:

1. Pembeli menelusuri katalog, menggunakan pencarian/filter untuk
   menemukan produk yang diinginkan.
2. Pembeli membuka detail produk, memilih ukuran (wajib), menentukan
   jumlah, lalu menambahkan ke keranjang.
3. Pembeli membuka keranjang untuk meninjau ulang produk, mengubah
   jumlah, atau menghapus item.
4. Pembeli melanjutkan ke halaman checkout dan mengisi data pengiriman
   (nama, email, nomor HP, alamat lengkap, provinsi, kota, kode pos).
5. Pembeli memilih metode pembayaran dari tiga opsi simulasi yang
   tersedia: **Midtrans (Dummy)**, **Xendit (Dummy)**, atau
   **PayPal (Dummy)**.
6. Sistem melakukan validasi seluruh input form sebelum transaksi
   diproses.
7. Setelah submit berhasil, muncul popup konfirmasi sukses, stok produk
   otomatis berkurang sesuai jumlah pembelian, dan keranjang otomatis
   dikosongkan.

### Simulasi Payment Gateway
Karena proyek ini tidak menggunakan backend sungguhan, seluruh metode
pembayaran bersifat **dummy/simulasi** — tidak ada koneksi API nyata ke
Midtrans, Xendit, maupun PayPal. Pemilihan metode pembayaran hanya
disimpan sebagai bagian dari data pesanan untuk keperluan alur checkout
yang realistis dari sisi pengalaman pengguna (UX).

---

## SEO

Optimasi SEO on-page yang diterapkan pada `index.html`:

- **Meta Tag** — `title`, `description`, dan `keywords` yang relevan
  dengan brand Stark dan Ortuseight.
- **Keyword** — penempatan kata kunci alami seperti "sepatu olahraga",
  "jersey", "Ortuseight" pada judul dan deskripsi konten.
- **Alt Image** — karena proyek ini tidak menggunakan file gambar asli
  (ikon Font Awesome digunakan sebagai representasi visual produk),
  atribut `aria-label`/teks alternatif diterapkan pada elemen ikon
  dekoratif untuk menjaga aksesibilitas.
- **Semantic HTML** — penggunaan elemen semantik seperti `<nav>`,
  `<header>`, `<section>`, `<main>`, `<footer>`, dan `<article>` agar
  struktur halaman mudah dipahami mesin pencari maupun pembaca layar.
- **Open Graph** — tag `og:title`, `og:description`, `og:type`, dan
  `og:locale` agar tampilan pratinjau tautan di media sosial lebih
  informatif dan menarik.

---

## Security

Karena proyek ini berjalan sepenuhnya di sisi klien (tanpa backend/
database), penerapan keamanan difokuskan pada praktik front-end yang
baik:

- **HTTPS** — pada deployment produksi sungguhan, website wajib diakses
  melalui HTTPS untuk mengenkripsi data yang dikirim, terutama data
  checkout seperti nomor HP dan alamat.
- **Validasi Form** — seluruh input pada form checkout (nama, email,
  nomor HP, alamat, kode pos) divalidasi menggunakan JavaScript sebelum
  data diproses, mencegah data kosong atau tidak sesuai format tersimpan.
- **XSS Prevention** — setiap data dinamis yang berasal dari input
  pengguna (misalnya kata kunci pencarian) dirender menggunakan proses
  escaping sederhana (`escapeHTML`) sebelum dimasukkan ke dalam DOM,
  untuk mencegah injeksi HTML/script berbahaya.
- **Input Validation** — validasi tipe data juga diterapkan di sisi
  admin (misalnya harga dan stok wajib berupa angka non-negatif) untuk
  menjaga integritas data produk yang tersimpan di `localStorage`.

---

## Maintenance

- **Backup** — karena seluruh data disimpan di `localStorage` browser
  pengguna (bukan server terpusat), data tidak memiliki backup otomatis.
  Untuk kebutuhan produksi sungguhan, data katalog produk sebaiknya
  dipindahkan ke database terpusat dengan mekanisme backup berkala.
- **Update Produk** — admin dapat memperbarui harga, stok, ukuran, dan
  deskripsi produk kapan saja melalui Dashboard Admin tanpa perlu
  mengedit kode sumber.
- **Performa** — website dirancang ringan (tanpa framework/library besar)
  sehingga waktu muat halaman tetap cepat; gambar produk digantikan ikon
  vektor Font Awesome agar tidak membebani ukuran halaman.
- **Optimasi** — struktur CSS dan JavaScript dipisah per modul/fungsi
  untuk memudahkan pemeliharaan dan pengembangan fitur baru di masa
  depan tanpa mengganggu bagian lain dari kode.

---

## Analytics

Untuk mengevaluasi performa bisnis Stark, beberapa metrik kunci yang
relevan untuk dipantau (disimulasikan melalui Google Analytics Dummy
pada proyek ini):

- **Bounce Rate** — persentase pengunjung yang meninggalkan halaman
  landing tanpa melakukan interaksi lebih lanjut (misalnya tidak
  menekan tombol Login). Nilai tinggi dapat mengindikasikan hero section
  atau value proposition kurang menarik perhatian pengunjung baru.
- **Conversion Rate** — persentase pengunjung yang berhasil
  menyelesaikan proses checkout dibanding total pengunjung. Metrik ini
  digunakan untuk mengukur efektivitas keseluruhan funnel belanja.
- **Cart Abandonment** — persentase pembeli yang menambahkan produk ke
  keranjang namun tidak menyelesaikan checkout. Metrik ini membantu
  mengidentifikasi hambatan dalam proses checkout, misalnya form yang
  terlalu panjang atau metode pembayaran yang kurang variatif.
- **Average Order Value (AOV)** — rata-rata nilai transaksi per
  pesanan, digunakan untuk mengevaluasi efektivitas strategi bundling
  dan cross-selling antar kategori produk.
- **Customer Retention** — tingkat pelanggan yang kembali berbelanja,
  yang dapat didorong melalui program loyalitas maupun komunikasi
  pemasaran berkelanjutan melalui kanal media sosial.

Data-data ini secara bisnis akan digunakan untuk pengambilan keputusan
seperti: menentukan produk mana yang perlu dipromosikan lebih agresif,
mengidentifikasi titik hambatan dalam alur checkout yang perlu
disederhanakan, serta mengevaluasi efektivitas strategi harga dan
bundling yang diterapkan.

---

## Struktur Folder

```
Stark/
│
├── index.html          → Halaman utama berisi seluruh struktur (landing, buyer, admin, modal)
│
├── css/
│   └── style.css        → Seluruh styling, desain responsif, dan animasi
│
├── js/
│   └── app.js            → Seluruh logika aplikasi (state, render, localStorage, validasi)
│
├── images/               → Folder cadangan untuk aset gambar (kosong; visual produk memakai ikon Font Awesome & CSS)
│
└── README.md             → Dokumentasi proyek (file ini)
```

---

## Cara Menjalankan Website

Karena proyek ini murni HTML/CSS/JavaScript tanpa backend maupun proses
build, menjalankannya sangat sederhana:

1. Unduh/ekstrak seluruh folder `Stark/` ke komputer.
2. Buka folder tersebut, lalu klik dua kali file `index.html` untuk
   membukanya langsung di browser (disarankan browser modern seperti
   Google Chrome, Microsoft Edge, atau Firefox versi terbaru).
3. *(Opsional, direkomendasikan)* Jalankan melalui local server
   sederhana agar seluruh fitur (termasuk `localStorage`) bekerja secara
   konsisten, misalnya menggunakan ekstensi **Live Server** di VS Code,
   atau menjalankan perintah berikut di terminal dari dalam folder
   proyek (membutuhkan Python terpasang):

   ```
   python -m http.server 5500
   ```

   lalu buka `http://localhost:5500` di browser.

4. Saat pertama kali dibuka, website akan menampilkan **Landing Page**.
   Klik tombol **Login** untuk memilih masuk sebagai **Pembeli** atau
   **Admin** (password admin: `admin123`, juga ditampilkan langsung
   pada form login untuk keperluan demo tugas).
5. Untuk berpindah role, gunakan tombol **Logout** terlebih dahulu —
   sistem akan kembali ke Landing Page sebelum login ulang dengan role
   yang berbeda.

---

© 2026 Stark x Ortuseight — Proyek Tugas Akhir Web Programming.
