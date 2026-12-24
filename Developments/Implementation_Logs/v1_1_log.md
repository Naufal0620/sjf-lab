# Implementation Log — SJF LAB v1.1

## Ringkasan Perubahan
Implementasi fitur **SJF LAB v1.1** (Phase 3 Tasks 6–7) pada `index.html` dengan tetap mempertahankan seluruh fungsionalitas v1.0, konvensi single-file zero-build, dan gaya `apple-design`:

1. **Interactive Prediction Mode ("Tebak Proses Berikutnya") di Live Simulation (`#page-live`)**
   - Menambahkan toggle `#live-predict-toggle` (`togglePredictMode`) di header Kontrol Simulasi.
   - Saat aktif, `advanceLiveStep()` menjeda simulasi sebelum setiap pemilihan proses CPU (`block.type === 'PROCESS'`), menampilkan `#live-predict-box` berisi daftar proses di Ready Queue (`readyQueueSnapshot`).
   - `submitPrediction(chosenId)` mengevaluasi tebakan pengguna, memperbarui skor prediksi, menampilkan umpan balik langsung beserta alasan keputusan SJF, dan melanjutkan step.

2. **Side-by-Side "Why This Process?" Panel di Simulation Lab (`#page-lab`)**
   - Membungkus Gantt Chart & Ringkasan Metrik bersama panel **Why This Process?** (`#lab-why-list`) dalam layout grid 2 kolom (`.lab-split`, responsif ke 1 kolom pada layar `< 900px`).
   - `renderWhyPanel()` menampilkan kronologi keputusan CPU (proses terpilih, `AT`, `BT`, rentang `T`, `Ready Queue`, serta blok `CPU IDLE`).

3. **Auto-Interpretation di Halaman Analytics (`#page-analytics`)**
   - Menambahkan visualisasi perbandingan `WT` & `TAT` per proses (`#analytics-wt-chart`) serta efisiensi CPU Busy vs Idle (`#analytics-cpu-chart`) menggunakan bar chart CSS/HTML zero-dependency.
   - `renderAnalytics()` menghasilkan 1–2 kalimat interpretasi otomatis berbahasa Indonesia di `#analytics-wt-interpret` dan `#analytics-cpu-interpret` berdasarkan metrik simulasi aktif.

## Verifikasi Awal
- `node --check` pada blok `<script>` yang diekstrak dari `index.html`: **PASS** (exit code 0).
