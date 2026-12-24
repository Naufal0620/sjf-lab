# Implementation Log — SJF LAB v1.4

## Ringkasan Perubahan
Peningkatan layout & responsivitas **SJF LAB v1.4** pada `index.html` dengan tetap mempertahankan seluruh fungsionalitas v1.0–v1.3:

1. **Generous Whitespace**
   - Menambah padding `.card` (`24px 28px`), margin antar-card (`24px`), dan padding `.main` (`36px 40px 64px`) pada desktop agar tampilan terasa lega dan tenang.

2. **Table Outer Borders**
   - Menambahkan border luar `1px solid var(--border)` (`#E4E4E7`), `border-radius: 10px`, dan `overflow: hidden` pada semua `<table>` beserta pemisah baris yang rapi.

3. **Responsive Navigation (Sidebar Desktop & Bottom Nav Mobile)**
   - Mengganti topbar dengan `.sidebar-nav` di sisi kiri (`width: 240px`) untuk layar laptop/desktop (`>= 768px`) dan `.bottom-nav` (*fixed bottom bar*) untuk layar mobile (`< 768px`).
   - Menyesuaikan margin/padding `.main` (`margin-left: 240px` di desktop, `padding-bottom: 84px` di mobile) agar konten tidak pernah tertutup navigasi.

4. **Mobile Responsiveness (`360px–430px`)**
   - Menumpuk `.grid-4`, `.analytics-grid`, `.stepper`, dan `.learning-layout` menjadi 1 kolom pada `@media (max-width: 767px)`, serta membuat `.learning-card-fixed` fleksibel (`height: auto`) dan tabel/Gantt Chart dapat di-scroll horizontal bila diperlukan.

## Verifikasi Awal
- `node --check` pada blok `<script>` yang diekstrak dari `index.html`: **PASS** (exit code 0).

## Perbaikan Layout Desktop (v1.4.1)
- Memperbaiki `.main` agar menggunakan `margin-left: 240px; width: calc(100% - 240px); max-width: none;` dan memusatkan `.main > .page` (`max-width: 1080px; margin: 0 auto;`) sehingga konten utama tidak pernah tumpang tindih dengan `.sidebar-nav` pada layar `>= 768px`.

## Refactor 2-Column Grid (v1.4.2)
- Mengubah layout desktop (`>= 768px`) menjadi true 2-column grid (`.app-shell` dengan `display: grid; grid-template-columns: 240px 1fr;`), `.sidebar-nav` menggunakan `position: sticky; top: 0; height: 100vh;`, dan `.main` menggunakan `min-width: 0; width: 100%;` tanpa `margin-left` atau `position: fixed`.
