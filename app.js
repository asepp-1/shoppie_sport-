/* ============================================================
   STARK  — APPLICATION SCRIPT
   Daftar isi (cari komentar section untuk navigasi cepat):
   1.  Data Awal Produk (Seed Data)
   2.  Storage Module        -> baca/tulis localStorage
   3.  State                 -> state aplikasi di memori
   4.  Utility: Format & Helper
   5.  UI Utility Module      -> modal, toast, loader, back-to-top
   6.  View / Router Module   -> pindah antar landing/buyer/admin
   7.  Auth Module            -> login pembeli/admin, logout
   8.  Product Module         -> render katalog, filter, search, detail
   9.  Cart Module            -> keranjang belanja
   10. Checkout Module        -> form checkout & simulasi pembayaran
   11. Admin Module           -> dashboard & edit produk
   12. Event Bindings & Init  -> titik masuk aplikasi
   ============================================================ */

/* ============================================================
   1. DATA AWAL PRODUK (SEED DATA)
   Data ini hanya digunakan SEKALI saat localStorage masih kosong
   (misalnya pertama kali website dibuka). Setelah itu, seluruh
   data produk dibaca dan diubah dari localStorage.
   ============================================================ */
const SEED_PRODUCTS = [
  {
    id: 'p01',
    nama: 'Sepatu Futsal Ortuseight Blitz',
    kategori: 'Sepatu',
    harga: 459000,
    stok: 24,
    icon: 'fa-shoe-prints',
    image: 'image/image-1.jpeg',
    deskripsi:
      'Sepatu futsal Ortuseight Blitz dirancang khusus untuk permukaan lapangan indoor dengan outsole karet non-marking yang memberikan traksi maksimal saat berbelok cepat. Upper menggunakan bahan synthetic leather yang ringan namun tetap kokoh melindungi kaki dari benturan bola maupun pemain lawan. Bantalan sol dalam berteknologi Ortuseight FlexCushion mengurangi tekanan pada tumit selama pertandingan intens berlangsung. Desain low-cut memberikan kebebasan gerak pergelangan kaki sehingga pemain dapat melakukan akselerasi, dribbling, dan tembakan dengan lebih responsif. Cocok digunakan baik untuk latihan rutin maupun pertandingan resmi futsal.',
    ukuran: ['39', '40', '41', '42', '43', '44']
  },
  {
    id: 'p02',
    nama: 'Sepatu Running Ortuseight Velocity',
    kategori: 'Sepatu',
    harga: 529000,
    stok: 18,
    icon: 'fa-person-running',
    image: 'image/image-2.jpg',
    deskripsi:
      'Ortuseight Velocity adalah sepatu lari performa tinggi dengan midsole EVA responsif yang mengembalikan energi di setiap langkah, cocok untuk pelari jarak jauh maupun sprint interval. Bagian upper menggunakan mesh breathable yang menjaga sirkulasi udara tetap optimal sehingga kaki tidak mudah lembap selama lari di cuaca panas. Outsole dengan pola grip multi-arah memastikan cengkeraman stabil baik di aspal maupun trek lari sintetis. Heel counter yang diperkuat menjaga stabilitas tumit dan mengurangi risiko cedera akibat pronasi berlebih. Desain ringan hanya sekitar 240 gram per sepatu membuatnya nyaman dipakai untuk latihan harian maupun lomba lari 5K hingga half marathon.',
    ukuran: ['39', '40', '41', '42', '43']
  },
  {
    id: 'p03',
    nama: 'Sepatu Training Ortuseight Core',
    kategori: 'Sepatu',
    harga: 399000,
    stok: 30,
    icon: 'fa-dumbbell',
    image: 'image/image-3.jpg',
    deskripsi:
      'Sepatu training Ortuseight Core dibuat untuk menemani sesi latihan beban, HIIT, hingga functional training di gym. Basis sol yang lebih rata dan stabil memberikan pijakan kuat saat melakukan squat maupun deadlift, sementara upper knit fleksibel menyesuaikan bentuk kaki tanpa mengorbankan dukungan lateral saat bergerak menyamping. Lapisan toe cap tambahan melindungi ujung kaki dari gesekan alat olahraga. Insole dengan sistem antimicrobial membantu menjaga kesegaran sepatu meski digunakan untuk sesi latihan intensif berkeringat. Ortuseight Core adalah pilihan serbaguna bagi mereka yang menjalani rutinitas latihan campuran di dalam maupun luar ruangan.',
    ukuran: ['39', '40', '41', '42', '43', '44']
  },
  {
    id: 'p04',
    nama: 'Jersey Training Ortuseight Pro',
    kategori: 'Jersey',
    harga: 219000,
    stok: 40,
    icon: 'fa-shirt',
    image: 'image/image-4.jpg',
    deskripsi:
      'Jersey Training Ortuseight Pro terbuat dari bahan polyester dry-fit yang menyerap keringat dengan cepat dan menjaga tubuh tetap kering selama sesi latihan. Potongan regular fit memberikan kebebasan bergerak tanpa terasa ketat di area bahu dan dada. Detail lubang ventilasi di bagian punggung meningkatkan sirkulasi udara saat aktivitas fisik intens. Jahitan flatlock mengurangi gesekan pada kulit sehingga nyaman dipakai dalam durasi lama. Jersey ini ideal digunakan untuk sesi latihan tim, jogging santai, maupun kegiatan olahraga sehari-hari dengan tampilan yang tetap sporty dan modern.',
    ukuran: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'p05',
    nama: 'Jersey Match Ortuseight Elite',
    kategori: 'Jersey',
    harga: 289000,
    stok: 22,
    icon: 'fa-shirt',
    image: 'image/image-5.jpg',
    deskripsi:
      'Dirancang khusus untuk pertandingan resmi, Jersey Match Ortuseight Elite menggunakan teknologi kain AeroDry yang lebih ringan dan lebih cepat kering dibanding jersey training biasa. Potongan athletic fit mengikuti bentuk tubuh atlet untuk mengurangi hambatan angin saat berlari maupun menggiring bola. Kerah v-neck dengan trim kontras memberikan kesan premium khas jersey pertandingan profesional. Bagian dalam jersey dilengkapi lapisan mesh tambahan di area ketiak untuk ventilasi ekstra. Jersey ini merupakan pilihan utama tim-tim futsal maupun sepak bola amatir yang ingin tampil maksimal di setiap pertandingan.',
    ukuran: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'p06',
    nama: 'Celana Pendek Ortuseight Sprint',
    kategori: 'Celana',
    harga: 179000,
    stok: 35,
    icon: 'fa-vest',
    image: 'image/image-6.jpg',
    deskripsi:
      'Celana pendek Ortuseight Sprint menggunakan bahan stretch ringan yang memberikan kebebasan gerak maksimal untuk aktivitas lari, futsal, maupun latihan fisik lainnya. Pinggang menggunakan sistem elastis dengan tali serut internal sehingga ukuran dapat disesuaikan dengan nyaman di berbagai bentuk pinggang. Terdapat saku kecil tersembunyi di bagian dalam pinggang yang cukup untuk menyimpan kunci atau uang tunai saat berolahraga. Panjang celana didesain di atas lutut untuk memaksimalkan rentang gerak kaki tanpa mengurangi kesopanan. Material quick-dry membuat celana ini cepat kering meski terkena keringat berlebih selama sesi latihan panjang.',
    ukuran: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'p07',
    nama: 'Celana Panjang Ortuseight Track',
    kategori: 'Celana',
    harga: 259000,
    stok: 20,
    icon: 'fa-vest-patches',
    image: 'image/image-7.jpg',
    deskripsi:
      'Celana panjang Ortuseight Track cocok digunakan untuk pemanasan sebelum latihan maupun aktivitas santai sehari-hari dengan gaya athleisure. Bahan tricot ringan memberikan kehangatan secukupnya tanpa membuat gerah saat dipakai beraktivitas ringan hingga sedang. Bagian pergelangan kaki menggunakan rib elastis yang pas di kaki sehingga tidak mudah tersangkut saat berlari maupun bersepeda. Terdapat dua saku samping dengan ritsleting untuk keamanan barang bawaan saat bepergian. Garis aksen di sisi kaki menambah kesan sporty modern yang serasi dipadukan dengan jersey maupun kaos casual Ortuseight lainnya.',
    ukuran: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'p08',
    nama: 'Kaos Kaki Anti Slip Ortuseight',
    kategori: 'Kaos Kaki',
    harga: 59000,
    stok: 60,
    icon: 'fa-socks',
    image: 'image/image-8.jpg',
    deskripsi:
      'Kaos kaki Anti Slip Ortuseight dilengkapi dengan grip karet di area telapak yang mencegah kaki tergelincir di dalam sepatu maupun saat bermain di lapangan indoor seperti futsal dan bulu tangkis. Bahan katun kombinasi spandex membuat kaos kaki ini elastis mengikuti bentuk kaki namun tetap kokoh menahan posisinya sepanjang aktivitas. Bantalan ekstra di area tumit dan telapak depan memberikan kenyamanan tambahan saat melakukan gerakan lompat maupun sprint mendadak. Desain mid-cut menutupi mata kaki untuk perlindungan tambahan dari gesekan sepatu. Cocok digunakan oleh atlet maupun pemain rekreasional yang mengutamakan stabilitas kaki saat bergerak cepat.',
    ukuran: ['Free Size']
  },
  {
    id: 'p09',
    nama: 'Kaos Kaki Running Ortuseight',
    kategori: 'Kaos Kaki',
    harga: 49000,
    stok: 55,
    icon: 'fa-socks',
    image: 'image/image-9.jpg',
    deskripsi:
      'Diformulasikan khusus untuk pelari, Kaos Kaki Running Ortuseight menggunakan serat breathable mesh pada bagian punggung kaki untuk sirkulasi udara optimal selama lari jarak jauh. Sistem cushioning di area telapak mengurangi tekanan berulang saat kaki menapak tanah sehingga meminimalkan risiko lecet dan kelelahan otot kaki. Bagian lengkung kaki (arch support band) membantu menjaga posisi kaki tetap stabil selama berlari di berbagai medan. Bahan quick-dry menyerap dan menguapkan keringat dengan cepat sehingga kaki tetap kering meski dipakai berlari dalam waktu lama. Ideal digunakan untuk latihan lari harian, race day, maupun aktivitas outdoor lainnya.',
    ukuran: ['Free Size']
  },
  {
    id: 'p10',
    nama: 'Kaos Kaki Premium Ortuseight',
    kategori: 'Kaos Kaki',
    harga: 69000,
    stok: 45,
    icon: 'fa-socks',
    image: 'image/image-10.jpg',
    deskripsi:
      'Kaos Kaki Premium Ortuseight dibuat dari campuran katun combed berkualitas tinggi yang lembut di kulit namun tetap tahan lama meski dicuci berulang kali. Cocok dipakai sehari-hari maupun untuk berolahraga ringan berkat teksturnya yang nyaman dan tidak menimbulkan gatal. Bagian karet pinggang dirancang pas tanpa menekan terlalu kencang sehingga tidak meninggalkan bekas di kulit setelah dipakai seharian. Penguatan jahitan di area jari kaki mencegah kaos kaki cepat berlubang meski sering digunakan. Tersedia dalam desain minimalis dengan logo Ortuseight kecil di bagian samping sebagai sentuhan premium yang elegan.',
    ukuran: ['Free Size']
  }
];

/* ============================================================
   1B. SINKRONISASI GAMBAR PRODUK (URL) KE localStorage
   Properti "image" (berisi URL) sudah ditambahkan langsung pada
   setiap produk di SEED_PRODUCTS di atas. Untuk mengganti gambar,
   cukup ubah nilai "image" pada produk terkait di SEED_PRODUCTS —
   TIDAK perlu mengubah bagian lain dari kode.

   Karena data produk yang sudah tersimpan di localStorage (hasil
   penggunaan sebelumnya) tidak otomatis ikut berubah saat kode
   diubah, fungsi di bawah ini menyamakan (sync) nilai "image" dari
   SEED_PRODUCTS ke data yang sedang dipakai SETIAP kali aplikasi
   dimuat. Field lain (harga, stok, ukuran, dsb.) yang mungkin sudah
   diubah admin lewat CRUD tetap dipertahankan apa adanya. */
function syncProductImagesFromSeed(products) {
  const seedById = {};
  SEED_PRODUCTS.forEach((seedProduct) => {
    seedById[seedProduct.id] = seedProduct;
  });
  return products.map((product) => {
    const seedProduct = seedById[product.id];
    if (seedProduct && seedProduct.image) {
      return { ...product, image: seedProduct.image };
    }
    return product;
  });
}

/* Markup gambar/ikon produk yang dipakai konsisten di seluruh halaman:
   kartu produk, detail produk, keranjang, dan tabel admin.
   - Jika product.image (URL) tersedia -> tampilkan <img>.
   - Jika URL gagal dimuat (rusak/tidak valid) ATAU tidak ada sama
     sekali -> otomatis tampilkan placeholder ikon bergaya sama
     seperti sebelumnya, sehingga layout TIDAK pernah rusak dan
     tidak pernah muncul ikon "gambar rusak" bawaan browser. */
function renderProductMedia(product) {
  if (product.image) {
    const iconFallback = `this.outerHTML='<i class=&quot;fa-solid ${product.icon}&quot;></i>'`;
    return `<img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.nama)}" loading="lazy" onerror="${iconFallback}">`;
  }
  return `<i class="fa-solid ${product.icon}"></i>`;
}

/* Referensi ukuran lengkap per kategori (dipakai admin untuk toggle ketersediaan) */
const SIZE_OPTIONS_BY_CATEGORY = {
  'Sepatu': ['39', '40', '41', '42', '43', '44'],
  'Jersey': ['S', 'M', 'L', 'XL'],
  'Celana': ['S', 'M', 'L', 'XL'],
  'Kaos Kaki': ['Free Size']
};

/* ============================================================
   2. STORAGE MODULE
   ============================================================ */
const STORAGE_KEYS = {
  PRODUCTS: 'stark_products',
  CART: 'stark_cart',
  SESSION: 'stark_session'
};

const StorageModule = {
  getProducts() {
    const raw = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    return raw ? JSON.parse(raw) : [];
  },
  saveProducts(products) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  },
  getCart() {
    const raw = localStorage.getItem(STORAGE_KEYS.CART);
    return raw ? JSON.parse(raw) : [];
  },
  saveCart(cart) {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  },
  getSession() {
    const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
    return raw ? JSON.parse(raw) : { role: null };
  },
  saveSession(session) {
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
  },
  /* Inisialisasi data produk hanya jika localStorage masih kosong */
  initProducts() {
    const existing = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (!existing) {
      this.saveProducts(SEED_PRODUCTS);
    }
  }
};

/* ============================================================
   3. STATE
   State di memori sebagai cache agar tidak berulang kali
   membaca/parse localStorage saat render.
   ============================================================ */
const appState = {
  products: [],
  cart: [],
  session: { role: null },
  selectedProductId: null,
  selectedSize: null,
  selectedQty: 1
};

/* ============================================================
   4. UTILITY: FORMAT & HELPER
   ============================================================ */
function formatRupiah(number) {
  return 'Rp' + Number(number).toLocaleString('id-ID');
}

function findProductById(id) {
  return appState.products.find((p) => p.id === id);
}

/* Escape sederhana untuk mencegah HTML injection dari input teks */
function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* ============================================================
   5. UI UTILITY MODULE
   ============================================================ */
const UIModule = {
  openModal(modalEl) {
    modalEl.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  },
  closeModal(modalEl) {
    modalEl.classList.add('hidden');
    document.body.style.overflow = '';
  },
  closeAllModals() {
    document.querySelectorAll('.modal-overlay').forEach((el) => el.classList.add('hidden'));
    document.body.style.overflow = '';
  },
  /* Toast elegan sebagai pengganti alert() native */
  showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;

    let icon = 'fa-circle-info';
    if (type === 'success') icon = 'fa-circle-check';
    if (type === 'error') icon = 'fa-circle-exclamation';

    toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${escapeHTML(message)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('toast--hide');
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  },
  initBackToTop() {
    const btn = document.getElementById('backToTopBtn');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    });
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  },
  initPageLoader() {
    const loader = document.getElementById('pageLoader');
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('loaded'), 350);
    });
    /* fallback jika event load sudah lewat saat script dijalankan */
    setTimeout(() => loader.classList.add('loaded'), 1200);
  },
  /* Menutup modal saat klik area gelap di luar kotak modal */
  initOverlayDismiss() {
    document.querySelectorAll('.modal-overlay').forEach((overlay) => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          UIModule.closeModal(overlay);
        }
      });
    });
  },

  /* Animasi fade-in ringan (reveal) saat elemen ".reveal" muncul di viewport.
     Fitur tambahan murni presentasional, tidak memengaruhi modul lain. */
  initRevealAnimations() {
    const revealElements = document.querySelectorAll('.reveal');
    if (!revealElements.length) return;

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealElements.forEach((el) => observer.observe(el));
  }
};

/* ============================================================
   6. VIEW / ROUTER MODULE
   ============================================================ */
const ViewModule = {
  views: {
    landing: document.getElementById('landingView'),
    buyer: document.getElementById('buyerView'),
    admin: document.getElementById('adminView')
  },
  switchTo(viewName) {
    Object.values(this.views).forEach((el) => el.classList.add('hidden'));
    this.views[viewName].classList.remove('hidden');
    window.scrollTo(0, 0);

    if (viewName === 'buyer') {
      ProductModule.renderCatalog();
      CartModule.updateCartBadge();
    }
    if (viewName === 'admin') {
      AdminModule.renderTable();
    }
  }
};

/* ============================================================
   7. AUTH MODULE
   ============================================================ */
const ADMIN_PASSWORD = 'admin123';

const AuthModule = {
  loginAsBuyer() {
    appState.session = { role: 'buyer' };
    StorageModule.saveSession(appState.session);
    UIModule.closeAllModals();
    ViewModule.switchTo('buyer');
    UIModule.showToast('Berhasil masuk sebagai Pembeli.', 'success');
  },
  loginAsAdmin(password) {
    if (password === ADMIN_PASSWORD) {
      appState.session = { role: 'admin' };
      StorageModule.saveSession(appState.session);
      UIModule.closeAllModals();
      ViewModule.switchTo('admin');
      UIModule.showToast('Berhasil masuk sebagai Admin.', 'success');
      return true;
    }
    return false;
  },
  logout() {
    appState.session = { role: null };
    StorageModule.saveSession(appState.session);
    ViewModule.switchTo('landing');
    UIModule.showToast('Anda telah logout.', 'info');
  }
};

/* ============================================================
   8. PRODUCT MODULE
   ============================================================ */
const ProductModule = {
  getFilteredProducts() {
    const searchTerm = document.getElementById('searchInput').value.trim().toLowerCase();
    const category = document.getElementById('filterCategory').value;
    const priceRange = document.getElementById('filterPrice').value;

    return appState.products.filter((product) => {
      const matchSearch = product.nama.toLowerCase().includes(searchTerm);
      const matchCategory = category === 'all' || product.kategori === category;

      let matchPrice = true;
      if (priceRange === 'low') matchPrice = product.harga < 300000;
      if (priceRange === 'mid') matchPrice = product.harga >= 300000 && product.harga <= 600000;
      if (priceRange === 'high') matchPrice = product.harga > 600000;

      return matchSearch && matchCategory && matchPrice;
    });
  },

  renderCatalog() {
    const grid = document.getElementById('productGrid');
    const emptyState = document.getElementById('emptyState');
    const filtered = this.getFilteredProducts();

    if (filtered.length === 0) {
      grid.innerHTML = '';
      emptyState.classList.remove('hidden');
      return;
    }
    emptyState.classList.add('hidden');

    grid.innerHTML = filtered
      .map((product) => {
        const isLowStock = product.stok <= 5;
        return `
        <article class="product-card">
          <div class="product-card__image">${renderProductMedia(product)}</div>
          <div class="product-card__body">
            <span class="product-card__category">${escapeHTML(product.kategori)}</span>
            <h3 class="product-card__name">${escapeHTML(product.nama)}</h3>
            <span class="product-card__price">${formatRupiah(product.harga)}</span>
            <span class="product-card__stock ${isLowStock ? 'product-card__stock--low' : ''}">
              ${product.stok > 0 ? `Stok: ${product.stok}` : 'Stok Habis'}
            </span>
          </div>
          <div class="product-card__footer">
            <button class="btn btn--ghost" data-detail-id="${product.id}">Detail</button>
          </div>
        </article>`;
      })
      .join('');

    grid.querySelectorAll('[data-detail-id]').forEach((btn) => {
      btn.addEventListener('click', () => this.openDetail(btn.dataset.detailId));
    });
  },

  openDetail(productId) {
    const product = findProductById(productId);
    if (!product) return;

    appState.selectedProductId = productId;
    appState.selectedSize = null;
    appState.selectedQty = 1;

    const content = document.getElementById('productDetailContent');
    content.innerHTML = `
      <div class="product-detail__image">${renderProductMedia(product)}</div>
      <div>
        <span class="product-detail__category">${escapeHTML(product.kategori)}</span>
        <h2 class="product-detail__name">${escapeHTML(product.nama)}</h2>
      </div>
      <div class="product-detail__price">${formatRupiah(product.harga)}</div>
      <div class="product-detail__stock">${product.stok > 0 ? `Stok tersedia: ${product.stok}` : 'Stok habis'}</div>
      <p class="product-detail__desc">${escapeHTML(product.deskripsi)}</p>

      <div>
        <p class="field-label">Pilih Ukuran</p>
        <div class="product-detail__sizes" id="sizeOptionsContainer">
          ${product.ukuran
            .map((size) => `<button type="button" class="size-option" data-size="${escapeHTML(size)}">${escapeHTML(size)}</button>`)
            .join('')}
        </div>
      </div>

      <div class="product-detail__qty">
        <p class="field-label" style="margin:0;">Jumlah</p>
        <div class="qty-control">
          <button type="button" id="qtyMinusBtn">-</button>
          <span id="qtyDisplay">1</span>
          <button type="button" id="qtyPlusBtn">+</button>
        </div>
      </div>

      <button class="btn btn--primary btn--block btn--lg" id="btnAddToCart" ${product.stok <= 0 ? 'disabled' : ''}>
        ${product.stok <= 0 ? 'Stok Habis' : 'Tambah ke Keranjang'} <i class="fa-solid fa-cart-plus"></i>
      </button>
    `;

    /* Event: pilih ukuran */
    content.querySelectorAll('.size-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        content.querySelectorAll('.size-option').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        appState.selectedSize = btn.dataset.size;
      });
    });

    /* Event: kontrol jumlah */
    const qtyDisplay = content.querySelector('#qtyDisplay');
    content.querySelector('#qtyMinusBtn').addEventListener('click', () => {
      if (appState.selectedQty > 1) {
        appState.selectedQty -= 1;
        qtyDisplay.textContent = appState.selectedQty;
      }
    });
    content.querySelector('#qtyPlusBtn').addEventListener('click', () => {
      if (appState.selectedQty < product.stok) {
        appState.selectedQty += 1;
        qtyDisplay.textContent = appState.selectedQty;
      } else {
        UIModule.showToast('Jumlah melebihi stok yang tersedia.', 'error');
      }
    });

    /* Event: tambah ke keranjang */
    const addBtn = content.querySelector('#btnAddToCart');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        if (!appState.selectedSize) {
          UIModule.showToast('Silakan pilih ukuran terlebih dahulu.', 'error');
          return;
        }
        CartModule.addItem(product, appState.selectedSize, appState.selectedQty);
        UIModule.closeModal(document.getElementById('productDetailModal'));
        UIModule.showToast('Produk ditambahkan ke keranjang.', 'success');
      });
    }

    UIModule.openModal(document.getElementById('productDetailModal'));
  }
};

/* ============================================================
   9. CART MODULE
   ============================================================ */
const CartModule = {
  addItem(product, ukuran, qty) {
    const existing = appState.cart.find((item) => item.productId === product.id && item.ukuran === ukuran);
    if (existing) {
      existing.qty += qty;
    } else {
      appState.cart.push({
        productId: product.id,
        ukuran,
        qty
      });
    }
    StorageModule.saveCart(appState.cart);
    this.updateCartBadge();
  },

  updateQty(productId, ukuran, newQty) {
    const item = appState.cart.find((i) => i.productId === productId && i.ukuran === ukuran);
    if (!item) return;
    const product = findProductById(productId);
    if (newQty < 1) return;
    if (product && newQty > product.stok) {
      UIModule.showToast('Jumlah melebihi stok yang tersedia.', 'error');
      return;
    }
    item.qty = newQty;
    StorageModule.saveCart(appState.cart);
    this.renderCart();
    this.updateCartBadge();
  },

  removeItem(productId, ukuran) {
    appState.cart = appState.cart.filter((i) => !(i.productId === productId && i.ukuran === ukuran));
    StorageModule.saveCart(appState.cart);
    this.renderCart();
    this.updateCartBadge();
    UIModule.showToast('Produk dihapus dari keranjang.', 'info');
  },

  clearCart() {
    appState.cart = [];
    StorageModule.saveCart(appState.cart);
    this.updateCartBadge();
  },

  getEnrichedItems() {
    return appState.cart
      .map((item) => {
        const product = findProductById(item.productId);
        if (!product) return null;
        return { ...item, product };
      })
      .filter(Boolean);
  },

  getTotal() {
    return this.getEnrichedItems().reduce((sum, item) => sum + item.product.harga * item.qty, 0);
  },

  updateCartBadge() {
    const countEl = document.getElementById('cartCount');
    if (!countEl) return;
    const totalQty = appState.cart.reduce((sum, item) => sum + item.qty, 0);
    countEl.textContent = totalQty;
  },

  renderCart() {
    const list = document.getElementById('cartList');
    const items = this.getEnrichedItems();

    if (items.length === 0) {
      list.innerHTML = '<p class="cart-empty">Keranjang belanja kamu masih kosong.</p>';
    } else {
      list.innerHTML = items
        .map(
          (item) => `
        <div class="cart-item">
          <div class="cart-item__image">${renderProductMedia(item.product)}</div>
          <div class="cart-item__info">
            <p class="cart-item__name">${escapeHTML(item.product.nama)}</p>
            <p class="cart-item__meta">Ukuran: ${escapeHTML(item.ukuran)}</p>
            <p class="cart-item__price">${formatRupiah(item.product.harga * item.qty)}</p>
          </div>
          <div class="cart-item__actions">
            <button class="cart-item__remove" data-remove-id="${item.productId}" data-remove-size="${escapeHTML(item.ukuran)}" aria-label="Hapus produk">
              <i class="fa-solid fa-trash"></i>
            </button>
            <div class="qty-control">
              <button type="button" data-qty-minus="${item.productId}" data-size="${escapeHTML(item.ukuran)}">-</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-plus="${item.productId}" data-size="${escapeHTML(item.ukuran)}">+</button>
            </div>
          </div>
        </div>`
        )
        .join('');

      list.querySelectorAll('[data-remove-id]').forEach((btn) => {
        btn.addEventListener('click', () => this.removeItem(btn.dataset.removeId, btn.dataset.removeSize));
      });
      list.querySelectorAll('[data-qty-minus]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = appState.cart.find((i) => i.productId === btn.dataset.qtyMinus && i.ukuran === btn.dataset.size);
          if (item) this.updateQty(item.productId, item.ukuran, item.qty - 1);
        });
      });
      list.querySelectorAll('[data-qty-plus]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = appState.cart.find((i) => i.productId === btn.dataset.qtyPlus && i.ukuran === btn.dataset.size);
          if (item) this.updateQty(item.productId, item.ukuran, item.qty + 1);
        });
      });
    }

    const total = this.getTotal();
    document.getElementById('cartSubtotal').textContent = formatRupiah(total);
    document.getElementById('cartTotal').textContent = formatRupiah(total);

    const checkoutBtn = document.getElementById('btnGoCheckout');
    checkoutBtn.disabled = items.length === 0;
  },

  openCart() {
    this.renderCart();
    UIModule.openModal(document.getElementById('cartModal'));
  }
};

/* ============================================================
   10. CHECKOUT MODULE
   ============================================================ */
const CheckoutModule = {
  /* Menampilkan ringkasan produk (nama, ukuran, qty, harga, dan gambar) di halaman
     Checkout. Gambar diambil lewat renderProductMedia(item.product) — fungsi dan
     sumber data (product.image) yang SAMA PERSIS dipakai di Halaman Detail Produk
     dan Keranjang — sehingga gambar yang tampil di Checkout dijamin identik dan
     tidak pernah berganti selama proses pembelian. */
  renderItems() {
    const list = document.getElementById('checkoutItemsList');
    if (!list) return;

    list.innerHTML = CartModule.getEnrichedItems()
      .map(
        (item) => `
      <div class="cart-item">
        <div class="cart-item__image">${renderProductMedia(item.product)}</div>
        <div class="cart-item__info">
          <p class="cart-item__name">${escapeHTML(item.product.nama)}</p>
          <p class="cart-item__meta">Ukuran: ${escapeHTML(item.ukuran)} &times; ${item.qty}</p>
          <p class="cart-item__price">${formatRupiah(item.product.harga * item.qty)}</p>
        </div>
      </div>`
      )
      .join('');
  },

  openCheckout() {
    if (appState.cart.length === 0) {
      UIModule.showToast('Keranjang masih kosong.', 'error');
      return;
    }
    UIModule.closeModal(document.getElementById('cartModal'));
    this.renderItems();
    document.getElementById('checkoutTotalAmount').textContent = formatRupiah(CartModule.getTotal());
    UIModule.openModal(document.getElementById('checkoutModal'));
  },

  clearFieldErrors() {
    document.querySelectorAll('.field-error').forEach((el) => (el.textContent = ''));
  },

  validateForm(formData) {
    let isValid = true;
    this.clearFieldErrors();

    const setError = (id, message) => {
      const el = document.getElementById(id);
      if (el) el.textContent = message;
      isValid = false;
    };

    if (!formData.name.trim()) setError('errName', 'Nama lengkap wajib diisi.');

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      setError('errEmail', 'Email wajib diisi.');
    } else if (!emailPattern.test(formData.email.trim())) {
      setError('errEmail', 'Format email tidak valid.');
    }

    const phonePattern = /^[0-9+]{9,15}$/;
    if (!formData.phone.trim()) {
      setError('errPhone', 'Nomor HP wajib diisi.');
    } else if (!phonePattern.test(formData.phone.trim())) {
      setError('errPhone', 'Nomor HP tidak valid.');
    }

    if (!formData.address.trim()) setError('errAddress', 'Alamat wajib diisi.');
    if (!formData.province.trim()) setError('errProvince', 'Provinsi wajib diisi.');
    if (!formData.city.trim()) setError('errCity', 'Kota wajib diisi.');

    if (!formData.postal.trim()) {
      setError('errPostal', 'Kode pos wajib diisi.');
    } else if (!/^\d{4,6}$/.test(formData.postal.trim())) {
      setError('errPostal', 'Kode pos harus berupa angka.');
    }

    if (!formData.payment) setError('errPayment', 'Pilih salah satu metode pembayaran.');

    return isValid;
  },

  handleSubmit(e) {
    e.preventDefault();
    const formData = {
      name: document.getElementById('checkoutName').value,
      email: document.getElementById('checkoutEmail').value,
      phone: document.getElementById('checkoutPhone').value,
      address: document.getElementById('checkoutAddress').value,
      province: document.getElementById('checkoutProvince').value,
      city: document.getElementById('checkoutCity').value,
      postal: document.getElementById('checkoutPostal').value,
      payment: document.querySelector('input[name="payment"]:checked')?.value || ''
    };

    if (!this.validateForm(formData)) {
      UIModule.showToast('Periksa kembali data yang belum lengkap.', 'error');
      return;
    }

    /* Kurangi stok produk sesuai jumlah yang dibeli (simulasi transaksi) */
    CartModule.getEnrichedItems().forEach((item) => {
      const product = findProductById(item.productId);
      if (product) {
        product.stok = Math.max(0, product.stok - item.qty);
      }
    });
    StorageModule.saveProducts(appState.products);

    CartModule.clearCart();
    document.getElementById('checkoutForm').reset();
    this.clearFieldErrors();

    UIModule.closeModal(document.getElementById('checkoutModal'));
    UIModule.openModal(document.getElementById('successModal'));

    ProductModule.renderCatalog();
  }
};

/* ============================================================
   11. ADMIN MODULE
   ============================================================ */
const AdminModule = {
  /* Menghitung & menampilkan ringkasan statistik pada 4 kartu Dashboard Admin.
     Dipanggil otomatis setiap kali renderTable() dijalankan, sehingga data
     selalu ter-update saat produk ditambah, dihapus, atau diedit (stok/harga/dll). */
  renderSummary() {
    const totalProdukEl = document.getElementById('summaryTotalProduk');
    if (!totalProdukEl) return; // aman jika elemen belum ada di halaman ini

    const products = appState.products;
    const totalProduk = products.length;
    const totalStok = products.reduce((sum, p) => sum + Number(p.stok || 0), 0);
    const stokMenipis = products.filter((p) => p.stok > 0 && p.stok <= 10).length;
    const stokHabis = products.filter((p) => p.stok <= 0).length;

    totalProdukEl.textContent = `${totalProduk} Produk`;
    document.getElementById('summaryTotalStok').textContent = `${totalStok.toLocaleString('id-ID')} Item`;
    document.getElementById('summaryLowStock').textContent = `${stokMenipis} Produk`;
    document.getElementById('summaryOutOfStock').textContent = `${stokHabis} Produk`;
  },

  renderTable() {
    this.renderSummary();
    const tbody = document.getElementById('adminTableBody');
    tbody.innerHTML = appState.products
      .map((product) => {
        const isLowStock = product.stok <= 5;
        return `
        <tr>
          <td>
            <div class="admin-table__product">
              <div class="admin-table__thumb">${renderProductMedia(product)}</div>
              <span>${escapeHTML(product.nama)}</span>
            </div>
          </td>
          <td>${escapeHTML(product.kategori)}</td>
          <td>${formatRupiah(product.harga)}</td>
          <td><span class="stock-tag ${isLowStock ? 'stock-tag--low' : ''}">${product.stok}</span></td>
          <td class="admin-table__sizes">${product.ukuran.join(', ')}</td>
          <td><button class="btn btn--ghost" data-edit-id="${product.id}">Edit</button></td>
        </tr>`;
      })
      .join('');

    tbody.querySelectorAll('[data-edit-id]').forEach((btn) => {
      btn.addEventListener('click', () => this.openEdit(btn.dataset.editId));
    });
  },

  openEdit(productId) {
    const product = findProductById(productId);
    if (!product) return;

    document.getElementById('adminEditProductId').value = product.id;
    document.getElementById('adminEditProductName').textContent = product.nama;
    document.getElementById('adminEditPrice').value = product.harga;
    document.getElementById('adminEditStock').value = product.stok;
    document.getElementById('adminEditDesc').value = product.deskripsi;

    const allSizes = SIZE_OPTIONS_BY_CATEGORY[product.kategori] || [];
    const sizeContainer = document.getElementById('adminEditSizes');
    sizeContainer.innerHTML = allSizes
      .map(
        (size) => `
        <label class="size-checkbox">
          <input type="checkbox" value="${escapeHTML(size)}" ${product.ukuran.includes(size) ? 'checked' : ''}>
          <span>${escapeHTML(size)}</span>
        </label>`
      )
      .join('');

    UIModule.openModal(document.getElementById('adminEditModal'));
  },

  handleSave(e) {
    e.preventDefault();
    const id = document.getElementById('adminEditProductId').value;
    const product = findProductById(id);
    if (!product) return;

    const price = Number(document.getElementById('adminEditPrice').value);
    const stock = Number(document.getElementById('adminEditStock').value);
    const description = document.getElementById('adminEditDesc').value.trim();
    const checkedSizes = Array.from(
      document.querySelectorAll('#adminEditSizes input[type="checkbox"]:checked')
    ).map((cb) => cb.value);

    if (isNaN(price) || price < 0) {
      UIModule.showToast('Harga tidak valid.', 'error');
      return;
    }
    if (isNaN(stock) || stock < 0) {
      UIModule.showToast('Stok tidak valid.', 'error');
      return;
    }
    if (checkedSizes.length === 0) {
      UIModule.showToast('Pilih minimal satu ukuran yang tersedia.', 'error');
      return;
    }
    if (!description) {
      UIModule.showToast('Deskripsi tidak boleh kosong.', 'error');
      return;
    }

    product.harga = price;
    product.stok = stock;
    product.ukuran = checkedSizes;
    product.deskripsi = description;

    StorageModule.saveProducts(appState.products);
    UIModule.closeModal(document.getElementById('adminEditModal'));
    this.renderTable();
    UIModule.showToast('Perubahan produk berhasil disimpan.', 'success');
  }
};

/* ============================================================
   12. EVENT BINDINGS & INIT
   ============================================================ */
function bindLoginModalEvents() {
  const loginModal = document.getElementById('loginModal');
  const choiceStep = document.getElementById('loginChoiceStep');
  const adminStep = document.getElementById('adminLoginStep');

  const openLogin = () => {
    choiceStep.classList.remove('hidden');
    adminStep.classList.add('hidden');
    document.getElementById('adminLoginError').classList.add('hidden');
    document.getElementById('adminPasswordInput').value = '';
    UIModule.openModal(loginModal);
  };

  document.getElementById('btnOpenLogin').addEventListener('click', openLogin);
  document.getElementById('btnHeroLogin').addEventListener('click', openLogin);
  document.getElementById('btnAboutLogin').addEventListener('click', openLogin);
  document.getElementById('closeLoginModal').addEventListener('click', () => UIModule.closeModal(loginModal));

  document.getElementById('btnChooseBuyer').addEventListener('click', () => AuthModule.loginAsBuyer());

  document.getElementById('btnChooseAdmin').addEventListener('click', () => {
    choiceStep.classList.add('hidden');
    adminStep.classList.remove('hidden');
    document.getElementById('adminPasswordInput').focus();
  });

  document.getElementById('btnBackToChoice').addEventListener('click', () => {
    adminStep.classList.add('hidden');
    choiceStep.classList.remove('hidden');
  });

  adminStep.addEventListener('submit', (e) => {
    e.preventDefault();
    const password = document.getElementById('adminPasswordInput').value;
    const success = AuthModule.loginAsAdmin(password);
    if (!success) {
      document.getElementById('adminLoginError').classList.remove('hidden');
    }
  });
}

function bindNavbarEvents() {
  document.getElementById('btnBuyerLogout').addEventListener('click', () => AuthModule.logout());
  document.getElementById('btnAdminLogout').addEventListener('click', () => AuthModule.logout());
  document.getElementById('btnOpenCart').addEventListener('click', () => CartModule.openCart());
}

function bindCatalogEvents() {
  document.getElementById('searchInput').addEventListener('input', () => ProductModule.renderCatalog());
  document.getElementById('filterCategory').addEventListener('change', () => ProductModule.renderCatalog());
  document.getElementById('filterPrice').addEventListener('change', () => ProductModule.renderCatalog());
  document.getElementById('closeProductDetailModal').addEventListener('click', () =>
    UIModule.closeModal(document.getElementById('productDetailModal'))
  );
}

function bindCartAndCheckoutEvents() {
  document.getElementById('closeCartModal').addEventListener('click', () =>
    UIModule.closeModal(document.getElementById('cartModal'))
  );
  document.getElementById('btnGoCheckout').addEventListener('click', () => CheckoutModule.openCheckout());
  document.getElementById('closeCheckoutModal').addEventListener('click', () =>
    UIModule.closeModal(document.getElementById('checkoutModal'))
  );
  document.getElementById('checkoutForm').addEventListener('submit', (e) => CheckoutModule.handleSubmit(e));

  document.getElementById('btnSuccessClose').addEventListener('click', () => {
    UIModule.closeModal(document.getElementById('successModal'));
  });
}

function bindAdminEvents() {
  document.getElementById('closeAdminEditModal').addEventListener('click', () =>
    UIModule.closeModal(document.getElementById('adminEditModal'))
  );
  document.getElementById('adminEditForm').addEventListener('submit', (e) => AdminModule.handleSave(e));
}

function restoreSession() {
  appState.session = StorageModule.getSession();
  if (appState.session.role === 'buyer') {
    ViewModule.switchTo('buyer');
  } else if (appState.session.role === 'admin') {
    ViewModule.switchTo('admin');
  } else {
    ViewModule.switchTo('landing');
  }
}

function initApp() {
  /* Inisialisasi data & state */
  StorageModule.initProducts();
  appState.products = syncProductImagesFromSeed(StorageModule.getProducts());
  appState.cart = StorageModule.getCart();

  /* Bind seluruh event */
  bindLoginModalEvents();
  bindNavbarEvents();
  bindCatalogEvents();
  bindCartAndCheckoutEvents();
  bindAdminEvents();
  UIModule.initOverlayDismiss();
  UIModule.initBackToTop();
  UIModule.initPageLoader();
  UIModule.initRevealAnimations();

  /* Pulihkan sesi role terakhir (tanpa tombol switch role manual) */
  restoreSession();
}

document.addEventListener('DOMContentLoaded', initApp);
