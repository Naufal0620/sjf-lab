# Planning Revisi UI/UX — SJF LAB (v1.2)

**Referensi UI:** `Reference/belajardev_lms_minimal_light_mode.html`  
**Target File:** `index.html` (single-file, zero-build)

---

## 1. Tujuan Revisi
1. **Menghapus format teks simbolik (`→`, `·`, `—`)** dan menggantinya dengan elemen HTML/CSS yang terstruktur (badge, pill, divider, flex/grid gap, ikon SVG inline, dan stepper).
2. **Menciptakan UI yang tenang (*calm UI*)**:
   - Card pada **Micro-Learning (`#page-learning`)** memiliki tinggi tetap (*fixed height*, misalnya `calc(100vh - 220px)` / `min-height: 460px; max-height: 580px`) dengan area konten internal yang dapat di-scroll (`overflow-y: auto`), sementara header modul dan tombol navigasi (*Sebelumnya / Selanjutnya*) tetap diam di tempat.
   - Mengurangi kepadatan visual dengan *whitespace* yang lega, hierarki tipografi yang jelas, dan transisi halus.
3. **Merombak UI keseluruhan mengacu pada `Reference/belajardev_lms_minimal_light_mode.html`**:
   - **Top Sticky Navigation Bar** (`#FAFAFA/90` + `backdrop-filter: blur(12px)`, tinggi `56px`, `border-bottom: 1px solid #e4e4e7`) berisi:
     - Kiri: Logo monogram SJF LAB + breadcrumb ringkas.
     - Tengah: *Segmented Pill Switcher* (`.nav-pill`) untuk berpindah antar halaman utama (*Dashboard*, *Belajar*, *Live*, *Lab*, *Analytics*, *Challenge*).
     - Kanan: *Compact Linear Progress Indicator* (`X/5 selesai`).
   - **Palet Warna Minimal Light Mode**:
     - Background utama `#FAFAFA`, permukaan card `#FFFFFF`, border `#E4E4E7` (`zinc-200`), teks utama `#18181B` (`zinc-900`), teks sekunder `#71717A` (`zinc-500`), aksen `#2563EB` (`brand-600`).
   - **Tipografi & Scrollbar**:
     - Font `Inter` untuk UI dan `JetBrains Mono` untuk nilai metrik/waktu (`tabular-nums`), serta scrollbar tipis `6px`.

---

## 2. Rincian Perubahan per Komponen

### A. Penggantian Simbol Teks (`→`, `·`, `—`) dengan HTML & CSS
- **Dashboard Alur Belajar**: Mengganti teks `1. Pahami Konsep → 2. Coba Prediksi → ...` menjadi komponen **Horizontal Stepper** HTML/CSS dengan nomor langkah bulat, label, dan konektor garis/ikon SVG panah.
- **Live Simulation (`#live-proc-meta`, `#live-time-badge`)**: Mengganti `AT=0 · BT=6` dan `T = 0 → 6` menjadi **Badge Pair** terpisah (`<span class="meta-badge">AT <b>0</b></span>` dan `<span class="meta-badge">BT <b>6</b></span>`) serta rentang waktu dengan ikon panah SVG kecil.
- **Simulation Lab (`#lab-why-list`) & Modul 5**: Mengganti `→` dan `—` pada keterangan rentang waktu serta judul modul dengan elemen `<span class="time-range">` dan `<span class="module-sep">` berbasis CSS.
- **Tombol Navigasi (`Selanjutnya →`)**: Mengganti karakter `→` dengan ikon SVG panah kanan (`14x14px`) di dalam flex button.

### B. Calm UI & Fixed-Height Learning Card (`#page-learning`)
- Membungkus `#page-learning` dalam layout **2 kolom** (seperti referensi LMS):
  - **Sidebar Kiri (Desktop) / Drawer (Mobile)**: Daftar 5 Modul dengan indikator status selesai (centang hijau / nomor modul).
  - **Card Utama Kanan**: Menggunakan `display: flex; flex-direction: column; height: calc(100vh - 180px); min-height: 440px; max-height: 620px;`.
    - **Header Card** (tetap): Nomor modul + judul modul.
    - **Body Card** (`flex: 1; overflow-y: auto;`): Konten materi + *micro-check* interaktif.
    - **Footer Card** (tetap): Tombol *Sebelumnya* dan *Selanjutnya*.

### C. Perombakan Global CSS & Layout (`index.html`)
- Mengganti sidebar kiri permanen dengan **Sticky Top Bar** + **Segmented Pill Switcher** agar area konten lebih luas, bersih, dan fokus.
- Menyeragamkan seluruh card di *Dashboard*, *Live Simulation*, *Simulation Lab*, *Analytics*, dan *Challenge* menggunakan gaya kartu putih `border: 1px solid #e4e4e7; border-radius: 12px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);`.
- Mempertahankan seluruh fungsi JS SJF engine, *Interactive Prediction Mode*, *Why This Process?*, *Analytics Auto-Interpretation*, dan persistensi `localStorage` (`sjf_lab_v2_*`).

---

## 3. Rencana Verifikasi
1. Ekstrak blok `<script>` dari `index.html` dan jalankan `node --check` (memastikan 0 error sintaks JS).
2. Verifikasi tidak ada lagi simbol `→`, `·`, atau `—` yang dipakai sebagai pemisah UI pada teks tampilan.
3. Uji responsivitas, *fixed-height* scroll pada card `#page-learning`, serta seluruh fitur v1.0 dan v1.1.
