/**
 * Suite uji otomatis non-destruktif untuk https://www.saintpjkt.com
 * Gaya keyword-driven (ISO/IEC/IEEE 29119-5:2024).
 *
 * CARA MENJALANKAN: buka https://www.saintpjkt.com/products di Chrome/Edge,
 * buka DevTools → Console, tempel isi file ini, tekan Enter. Hasil tampil
 * sebagai tabel dan tersimpan di window.__QA_RESULT__ (bisa di-copy sebagai JSON).
 *
 * Etika: hanya request GET dengan jeda 800 ms antar-request, tanpa login,
 * tanpa checkout, tanpa payload berbahaya ke server. Total ±30 request.
 */
(async () => {
  // ---------------- keyword teknis ----------------
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const DELAY = 800;
  async function openPage(path) {
    await sleep(DELAY);
    const t0 = performance.now();
    const res = await fetch(path, { credentials: 'same-origin', cache: 'no-store' });
    const html = await res.text();
    const ms = Math.round(performance.now() - t0);
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const headers = {};
    res.headers.forEach((v, k) => (headers[k] = v));
    return { status: res.status, html, doc, ms, headers, url: res.url };
  }
  const text = (doc) => (doc.querySelector('main') || doc.body).innerText ?? (doc.querySelector('main') || doc.body).textContent;
  const productNames = (doc) => {
    const main = doc.querySelector('main') || doc.body;
    return [...main.querySelectorAll('a[href*="/products/"]')]
      .map((a) => a.textContent.replace(/\s+/g, ' ').trim())
      .filter(Boolean);
  };

  // ---------------- runner ----------------
  const results = [];
  async function tc(id, teknik, deskripsi, fn, expectFail = null) {
    let status, aktual;
    try {
      aktual = await fn();
      status = 'LULUS';
    } catch (e) {
      aktual = e.message;
      status = 'GAGAL';
    }
    if (expectFail && status === 'GAGAL') status = `GAGAL (defect ${expectFail})`;
    results.push({ id, teknik, deskripsi, status, aktual: String(aktual).slice(0, 160) });
  }
  const assert = (cond, msg) => { if (!cond) throw new Error(msg); };

  // ---------------- keyword bisnis ----------------
  const searchProducts = (kw) => openPage('/products?search=' + encodeURIComponent(kw));

  // ===== F01 Beranda & katalog =====
  await tc('AT-01', 'EP valid', 'Beranda dapat diakses (HTTP 200) dan berjudul SAINTP', async () => {
    const p = await openPage('/');
    assert(p.status === 200, 'status ' + p.status);
    assert(/SAINTP/i.test(p.doc.title), 'judul: ' + p.doc.title);
    return `200, "${p.doc.title}", ${p.ms} ms`;
  });

  let ALL = [];
  await tc('AT-02', 'EP valid', 'Halaman /products menampilkan daftar produk', async () => {
    const p = await openPage('/products');
    ALL = productNames(p.doc);
    assert(ALL.length > 0, 'tidak ada produk');
    return `${ALL.length} tautan produk`;
  });

  // ===== F02 Pencarian (EP + BVA) =====
  await tc('AT-03', 'EP valid', 'Cari "suede" → semua hasil mengandung "Suede"', async () => {
    const names = productNames((await searchProducts('suede')).doc);
    assert(names.length > 0, '0 hasil');
    const bad = names.filter((n) => !/suede/i.test(n));
    assert(bad.length === 0, 'hasil tidak relevan: ' + bad.join('; '));
    return `${names.length} hasil, semua relevan`;
  });

  await tc('AT-04', 'EP tidak cocok', 'Cari "zzqxnotfound123" → 0 produk', async () => {
    const names = productNames((await searchProducts('zzqxnotfound123')).doc);
    assert(names.length === 0, `${names.length} hasil: ${names.slice(0, 3).join('; ')}`);
    return '0 hasil';
  });

  await tc('AT-05', 'EP huruf besar/kecil', 'Cari "SUEDE" = cari "suede"', async () => {
    const a = productNames((await searchProducts('SUEDE')).doc).sort().join('|');
    const b = productNames((await searchProducts('suede')).doc).sort().join('|');
    assert(a === b, 'hasil berbeda');
    return 'identik';
  });

  for (const len of [1, 100, 255, 1000]) {
    await tc(`AT-06.${len}`, 'BVA panjang', `Kata kunci ${len} karakter tidak menyebabkan error server (5xx)`, async () => {
      const p = await searchProducts('a'.repeat(len));
      assert(p.status < 500, 'status ' + p.status);
      return `status ${p.status}, ${p.ms} ms`;
    });
  }

  await tc('AT-07', 'EP karakter khusus', 'Kata kunci <script> tidak dipantulkan mentah ke HTML (anti reflected-XSS)', async () => {
    const payload = '<script>alert(1)</script>';
    const p = await searchProducts(payload);
    assert(!p.html.includes(payload), 'payload dipantulkan mentah');
    return `status ${p.status}, payload ter-encode/tidak dipantulkan`;
  });

  // ===== F03 Kategori =====
  await tc('AT-08', 'EP valid', 'Kategori Outerwear hanya berisi jaket/outerwear', async () => {
    const names = productNames((await openPage('/categories/30640/outerwear')).doc);
    assert(names.length > 0, '0 produk');
    const bad = names.filter((n) => /tee|t-shirt|jeans|pants|trouser/i.test(n));
    assert(bad.length === 0, 'produk salah kategori: ' + bad.join('; '));
    return `${names.length} produk, kategori konsisten`;
  });

  await tc('AT-09', 'EP invalid', 'ID produk tidak ada (/products/999999999/x) → 404 atau pesan tidak ditemukan', async () => {
    const p = await openPage('/products/999999999/tidak-ada');
    const nf = p.status === 404 || /tidak ditemukan|not found|404/i.test(text(p.doc));
    assert(nf, `status ${p.status}, tanpa pesan "tidak ditemukan"`);
    return `status ${p.status}`;
  });

  await tc('AT-10', 'EP invalid', 'ID kategori tidak ada (/categories/999999999/x) → HTTP 404 (bukan soft-404)', async () => {
    const p = await openPage('/categories/999999999/tidak-ada');
    assert(p.status === 404, `status ${p.status} (halaman hanya menampilkan "Produk tidak ditemukan" lewat JavaScript)`);
    return `status ${p.status}`;
  }, 'INC-09');

  // ===== F04 Detail produk =====
  await tc('AT-11', 'EP valid', 'Detail produk memuat nama, harga, pilihan ukuran, tombol keranjang', async () => {
    const p = await openPage('/products/917997/black-suede-jacket-');
    const t = text(p.doc);
    assert(/Black Suede Jacket/.test(t), 'nama tidak ada');
    assert(/(Rp|\$)\s?[\d.,]+/.test(t), 'harga tidak ada');
    assert(/Ukuran/i.test(t), 'pilihan ukuran tidak ada');
    return 'lengkap';
  });

  // (AT-12 "Diskontersedia" dipindah ke uji manual MT-BB-07: teks hanya cacat setelah dirender.)

  // ===== F05 Grey-box: header keamanan (ISO/IEC 25010:2023 Security) =====
  const H = (await openPage('/')).headers;
  await tc('AT-13', 'Grey-box', 'Strict-Transport-Security max-age ≥ 31536000 (1 tahun)', async () => {
    const m = /max-age=(\d+)/.exec(H['strict-transport-security'] || '');
    assert(m && +m[1] >= 31536000, 'HSTS: ' + (H['strict-transport-security'] || 'tidak ada'));
    return H['strict-transport-security'];
  }, 'INC-03');
  await tc('AT-14', 'Grey-box', 'Perlindungan clickjacking (X-Frame-Options atau CSP frame-ancestors)', async () => {
    const ok = H['x-frame-options'] || /frame-ancestors/.test(H['content-security-policy'] || '');
    assert(ok, 'CSP: ' + (H['content-security-policy'] || '-') + '; XFO: tidak ada');
    return 'ada';
  }, 'INC-04');
  await tc('AT-15', 'Grey-box', 'X-Content-Type-Options: nosniff', async () => {
    assert(H['x-content-type-options'] === 'nosniff', H['x-content-type-options']);
    return 'nosniff';
  });
  await tc('AT-16', 'Grey-box', 'Referrer-Policy & Permissions-Policy terpasang', async () => {
    assert(H['referrer-policy'] && H['permissions-policy'], 'tidak lengkap');
    return `${H['referrer-policy']} | ${H['permissions-policy']}`;
  });
  await tc('AT-17', 'Grey-box', 'Tidak membocorkan teknologi server (X-Powered-By)', async () => {
    assert(!H['x-powered-by'], 'X-Powered-By: ' + H['x-powered-by']);
    return 'tidak ada';
  }, 'INC-05');

  // ===== F06 SEO & aksesibilitas dasar (ISO/IEC 25010:2023 Interaction capability) =====
  const home = await openPage('/');
  await tc('AT-18', 'Statik', 'Atribut lang pada <html>', async () => {
    const l = home.doc.documentElement.getAttribute('lang');
    assert(l, 'tidak ada'); return l;
  });
  await tc('AT-19', 'Statik', 'Meta description ada', async () => {
    const d = home.doc.querySelector('meta[name=description]')?.content;
    assert(d, 'tidak ada'); return d;
  });
  await tc('AT-20', 'Statik', 'Beranda memiliki tepat satu <h1>', async () => {
    const n = home.doc.querySelectorAll('h1').length;
    assert(n === 1, `${n} h1`); return '1 h1';
  }, 'INC-07');
  await tc('AT-21', 'Statik', 'Semua <img> memiliki atribut alt', async () => {
    const imgs = [...home.doc.querySelectorAll('img')];
    const noAlt = imgs.filter((i) => !i.hasAttribute('alt') || i.getAttribute('alt').trim() === '');
    assert(noAlt.length === 0, `${noAlt.length}/${imgs.length} gambar tanpa alt`);
    return `${imgs.length} gambar ber-alt`;
  }, 'INC-07');
  await tc('AT-22', 'EP valid', 'robots.txt tersedia', async () => {
    const p = await openPage('/robots.txt'); assert(p.status === 200, 'status ' + p.status); return 'status 200';
  });
  await tc('AT-23', 'EP valid', 'sitemap.xml tersedia', async () => {
    const p = await openPage('/sitemap.xml'); assert(p.status === 200, 'status ' + p.status); return 'status 200';
  });

  // ===== F07 Performa ringan (ISO/IEC 25010:2023 Performance efficiency) =====
  const pages = ['/', '/products', '/products?search=suede', '/categories/30640/outerwear', '/products/917997/black-suede-jacket-'];
  const times = [];
  for (const pg of pages) for (let i = 0; i < 3; i++) times.push((await openPage(pg)).ms);
  times.sort((x, y) => x - y);
  const p95 = times[Math.ceil(0.95 * times.length) - 1];
  await tc('AT-24', 'Performa', 'p95 waktu respons HTML ≤ 2000 ms (5 halaman × 3 sampel)', async () => {
    assert(p95 <= 2000, `p50 ${times[Math.ceil(0.5 * times.length) - 1]} ms, p95 ${p95} ms`);
    return `p50 ${times[Math.ceil(0.5 * times.length) - 1]} ms, p95 ${p95} ms`;
  });

  // ---------------- ringkasan ----------------
  const ringkas = {
    waktu: new Date().toISOString(),
    total: results.length,
    lulus: results.filter((r) => r.status === 'LULUS').length,
    gagal_defect: results.filter((r) => r.status.startsWith('GAGAL (defect')).length,
    gagal_lain: results.filter((r) => r.status === 'GAGAL').length,
  };
  window.__QA_RESULT__ = { ringkas, results };
  console.table(results);
  console.log(ringkas);
  return window.__QA_RESULT__;
})();
