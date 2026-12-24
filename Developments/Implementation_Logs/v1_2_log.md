# Implementation Log — SJF LAB v1.2

## Ringkasan Perubahan
Perombakan UI/UX **SJF LAB v1.2** pada `index.html` mengacu pada `Updates/v1_2_ui_revision_plan.md` dan `Reference/belajardev_lms_minimal_light_mode.html`, dengan tetap mempertahankan seluruh fungsionalitas v1.0 dan v1.1:

1. **Minimal Light Mode & Sticky Top Navigation Bar**
   - Mengganti palet warna `:root` ke Minimal Light Mode (`--bg-app: #FAFAFA`, `--bg-surface-solid: #FFFFFF`, `--border: #E4E4E7`, `--text-primary: #18181B`, `--text-secondary: #71717A`, `--accent: #2563EB`) serta scrollbar tipis `6px`.
   - Mengganti `<aside class="sidebar">` permanen dengan `<header class="topbar">` (*sticky*, `backdrop-filter: blur(12px)`) berisi monogram `SJF`, *segmented pill switcher* (`.nav-pill`), dan indikator progres linear ringkas (`X/5 selesai`).

2. **Penggantian Simbol Teks (`→`, `·`, `—`) dengan HTML & CSS**
   - **Dashboard**: Mengganti teks alur belajar dengan komponen **Horizontal Stepper** (`.stepper`, `.step-item`, `.step-num`).
   - **Live Simulation & Simulation Lab**: Mengganti `AT=.. · BT=..` dan `T = .. → ..` dengan **Badge Pair** (`.meta-badge`) dan `.time-range` menggunakan ikon panah SVG inline.
   - **Tombol Navigasi Modul**: Mengganti `←` / `→` dengan ikon panah SVG inline di dalam `.btn-icon`.

3. **Calm UI & Fixed-Height Learning Card (`#page-learning`)**
   - Menggunakan layout 2 kolom (`.learning-layout`): daftar 5 modul di sebelah kiri (`.learning-sidebar`) dan card utama ber-tinggi tetap (`.learning-card-fixed`) di sebelah kanan, di mana header dan footer tetap diam sementara bagian konten tengah (`.learning-card-body`) dapat di-scroll.

## Verifikasi Awal
- `node --check` pada blok `<script>` yang diekstrak dari `index.html`: **PASS** (exit code 0).
