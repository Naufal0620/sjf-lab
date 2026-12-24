# Implementation Log — SJF LAB v1.3

## Ringkasan Perubahan
Pembaruan **SJF LAB v1.3** pada `index.html` dengan tetap mempertahankan seluruh fungsionalitas v1.0–v1.2:

1. **Warna Primer Hitam (`#18181B` / `#09090B`)**
   - Mengubah `--accent` menjadi `#18181B`, `--accent-hover` menjadi `#09090B`, dan `--accent-soft` menjadi `rgba(24, 24, 27, 0.08)`.
   - Menyesuaikan `.predict-box` dan `.auto-interpret` agar selaras dengan palet netral/hitam.

2. **Tabel Rumus pada Modul Belajar 5**
   - Mengubah daftar rumus `CT`, `TAT`, `WT`, dan `RT` di Modul 5 menjadi tabel HTML terstruktur (`Metrik`, `Rumus`, `Keterangan`).

3. **Simulation Lab Fleksibel & Modal Detail**
   - Menambahkan input inline `AT` dan `BT` pada tabel proses (`updateProcessField`), serta tombol cepat **Acak** (`randomizeProcesses`), **Reset Default** (`resetProcesses`), dan **Hapus Semua** (`clearProcesses`).
   - Memindahkan panel **Why This Process?** dan **Tabel Hasil Perhitungan** ke dalam modal `#lab-detail-modal` yang dibuka melalui tombol **Detail** (`openLabDetailModal` / `closeLabDetailModal`).

4. **Integrasi Lucide Icons**
   - Menambahkan `https://unpkg.com/lucide@latest` dan memanggil `lucide.createIcons()` pada inisialisasi dan render dinamis, serta menambahkan ikon `data-lucide` pada tab navigasi dan tombol aksi.

## Verifikasi Awal
- `node --check` pada blok `<script>` yang diekstrak dari `index.html`: **PASS** (exit code 0).
