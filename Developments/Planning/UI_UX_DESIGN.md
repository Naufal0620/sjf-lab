# UI/UX Design Specification — SJF LAB (Interactive CPU Scheduler)

**Role:** UI/UX Designer (`ui-ux-planner`)  
**Source of Truth:** [`HASIL_ANALISA_REVISI.md`](../HASIL_ANALISA_REVISI.md)  
**Design Frameworks:** `apple-design` (Fluid Interfaces, Springs, Spatial Consistency, Restraint) + `bmad-agent-ux-designer` (UX-First Trigger Mapping, Design Tokens, Edge States, Accessibility)

---

## 1. UX-First Strategy & User Psychology

### 1.1. Target Audience & Core Shift
- **Pengguna:** Mahasiswa Sistem Operasi (semester 3+) yang baru mengenal algoritma penjadwalan CPU *Shortest Job First (SJF) Non-Preemptive*.
- **Masalah Lama:** Aplikasi terasa seperti **kalkulator angka** dengan 8 menu setara di sidebar dan 1 halaman teori monolitik. Mahasiswa bisa menghitung `CT/TAT/WT` tanpa memahami *mengapa* SJF bekerja demikian.
- **Paradigma Baru:** **Scaffolded Micro-Learning + Fluid Direct Manipulation**. Mengubah alur dari *"semua fitur bebas"* menjadi jalur belajar terarah:
  > **Pahami Konsep (5 Modul Mikro)** → **Prediksi Interaktif (Live Simulation)** → **Eksperimen (Simulation Lab)** → **Evaluasi (Challenge Mode)**

### 1.2. Psychological Triggers
1. **Safety & Predictability:** Progress tracker yang jelas (`3/5 Modul Selesai`) dan navigasi bertahap mengurangi *cognitive overload*.
2. **Understanding (Active Recall):** Fitur *"Tebak Proses Berikutnya"* di Live Simulation memaksa otak memprediksi sebelum melihat jawaban, jauh lebih efektif daripada menonton animasi pasif.
3. **Achievement:** *Micro-check* di akhir tiap modul memberikan umpan balik instan (centang hijau + animasi spring halus) tanpa menunggu kuis besar di akhir.
4. **Joy:** Interaksi fisik yang responsif (tombol bereaksi saat `pointerdown`, Gantt Chart dan kartu proses terasa hidup, bukan kaku).

---

## 2. Information Architecture & Navigation Overhaul

### 2.1. Penyederhanaan Sidebar (Dari 8 Menu Setara → 3 Fase Terstruktur)
Alih-alih 8 menu datar, sidebar dikelompokkan berdasarkan **alur belajar**:

1. **Belajar (Guided Path)**
   - **Dashboard & Peta Belajar** — Progress bar keseluruhan, status 5 modul, dan tombol *Lanjutkan Belajar*.
   - **Modul Pembelajaran (1–5)** — 5 unit mikro terpisah (1 konsep per layar + 1 *micro-check*).
2. **Praktik & Simulasi**
   - **Live Simulation (Interactive)** — Mode *Tebak Proses Berikutnya* + animasi CPU & Ready Queue.
   - **Simulation Lab** — Eksperimen bebas dengan penjelasan keputusan (*Why This Process?*) berdampingan dengan Gantt Chart.
   - **Analytics** — Grafik metrik + **Interpretasi Otomatis** (1–2 kalimat kesimpulan konseptual).
3. **Evaluasi & Eksplorasi**
   - **Challenge Mode** — Kuis akhir (6 soal) dengan pembahasan.
   - **Compare & History** — Perbandingan skenario lanjutan (dibuka/disarankan setelah modul dasar selesai).

### 2.2. Guided Learning Path Banner
- Di **Dashboard** dan **Sidebar**, tampilkan **Learning Progress Bar** (`X/5 Modul Selesai`).
- Setiap modul memiliki status: `Terkunci / Disarankan` (opsional soft-lock agar tetap bisa dieksplorasi jika perlu, namun dengan indikator visual jelas mana langkah berikutnya).

---

## 3. Design System & Visual Language (`apple-design`)

### 3.1. Aesthetic Direction: Clean Translucent Academic Studio
- **Material & Depth:** Permukaan bersih dengan hierarki kedalaman halus (`background` → `surface` → `elevated card` → `translucent sticky header/inspector` menggunakan `backdrop-filter: blur(16px)`).
- **Color Palette (Light Mode Default + Dark Mode Support):**
  - `--bg-canvas`: `#F5F5F7` (Apple light gray canvas) / `#0B0D10` (Dark)
  - `--bg-surface`: `#FFFFFF` / `#16191E`
  - `--bg-glass`: `rgba(255, 255, 255, 0.78)` / `rgba(22, 25, 30, 0.78)`
  - `--text-primary`: `#1D1D1F` / `#F5F5F7`
  - `--text-secondary`: `#6E6E73` / `#A1A1A6`
  - `--accent-primary`: `#0071E3` (Action, Active Step, Primary CTA)
  - `--accent-success`: `#34C759` (Correct Prediction, Completed Module)
  - `--accent-warning`: `#FF9F0A` (Starvation Warning, Tie-Breaker)
  - `--accent-idle`: `#E5E5EA` (CPU Idle Block di Gantt Chart, dengan pola garis miring halus)
- **Typography:**
  - UI & Body: `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", system-ui, sans-serif`
  - Angka & Metrik (`AT`, `BT`, `CT`, `TAT`, `WT`, `T=0`): `font-variant-numeric: tabular-nums` dan monospace (`"SF Mono", "JetBrains Mono", monospace`) agar kolom tabel dan label waktu Gantt Chart sejajar sempurna.

### 3.2. Motion & Interaction Rules (`apple-design`)
1. **Kill Latency (Pointer-Down Feedback):**
   - Semua tombol interaktif, kartu proses, dan opsi kuis merespons pada `:active` / `pointerdown` (`transform: scale(0.97)`, `transition: transform 80ms ease-out`), bukan menunggu `click`.
2. **Behavior Over Animation (Springs):**
   - Gunakan kurva spring untuk transisi panel, modal, dan perpindahan blok proses:
     - **Default UI (Panel, Tab, Card):** Critically damped (`damping: 1.0`, `response: 0.35s` / CSS `cubic-bezier(0.22, 1, 0.36, 1)`).
     - **Momentum/Celebration (Micro-check benar, badge selesai):** Slight overshoot (`damping: 0.8`, `response: 0.4s`).
3. **Interruptibility:**
   - Pengguna dapat menekan `Pause`, `Step`, atau `Reset` kapan saja di tengah animasi Live Simulation tanpa menunggu animasi selesai. State animasi dibaca dari posisi/waktu saat ini, bukan mengunci tombol.
4. **Spatial Consistency:**
   - Drawer/sheet penjelasan atau detail proses muncul dan menghilang dari arah yang sama (`transform-origin` mengarah ke tombol pemicu).
5. **Reduced Motion:**
   - Wajib mendukung `@media (prefers-reduced-motion: reduce)`: menonaktifkan spring overshoot dan mengganti pergerakan spasial dengan *cross-fade* instan (`120ms`).

---

## 4. Screen-by-Screen UX Redesign

### 4.1. Dashboard (Peta Belajar)
- **Hero Progress Card:** Menampilkan progres `X/5 Modul Selesai`, estimasi waktu tersisa, dan 1 tombol CTA utama: **Lanjutkan Modul [N]**.
- **5-Step Learning Path Stepper:** Visualisasi horizontal/vertikal 5 modul mikro dengan status masing-masing.
- **Quick Stats (Sekunder):** Ringkasan simulasi terakhir diletakkan di bawah peta belajar, bukan sebagai fokus utama.

### 4.2. Learning Center → 5 Modul Mikro (`#page-learning`)
Memecah materi monolitik menjadi **5 layar terpisah** dengan navigasi `Sebelumnya` / `Berikutnya` dan *progress indicator*:

| Modul | Judul | Fokus Konsep | Micro-Check (Interaktif) |
| :--- | :--- | :--- | :--- |
| **Modul 1** | Konsep Dasar & Analogi | Mengapa CPU butuh penjadwalan? Analogi antrean kasir (belanjaan paling sedikit dilayani duluan). | 1 soal konseptual tanpa rumus (memilih analogi yang tepat). |
| **Modul 2** | Parameter Proses (`AT` vs `BT`) | Membedakan *Arrival Time* (datang) dan *Burst Time* (lama kerja) + konsep *Ready Queue*. | Pengguna memilih proses mana yang sudah masuk *Ready Queue* pada waktu `T` tertentu. |
| **Modul 3** | Non-Preemptive & Tie-Breaker | Arti tidak bisa disela (*Non-Preemptive*) dan aturan jika `BT` sama (pilih `AT` lebih awal / ID lebih kecil). | Simulasi mini 3 proses: tebak proses yang dipilih CPU. |
| **Modul 4** | Dampak & Risiko (*Idle* & *Starvation*) | Kapan CPU menganggur (*Idle*) dan mengapa proses `BT` besar bisa terus tertunda (*Starvation*). | Studi kasus singkat: pilih skenario yang memicu *Starvation*. |
| **Modul 5** | Perhitungan (`CT`, `TAT`, `WT`, `RT`) | Rumus diperkenalkan **setelah** konsep paham, masing-masing dengan sorotan visual pada Gantt Chart. | 1 latihan hitung cepat berdasarkan Gantt Chart mini. |

### 4.3. Live Simulation (Interactive Prediction Mode)
- **Toggle Mode:** `Mode Belajar (Tebak Proses)` [Default] vs `Mode Tonton (Auto)`.
- **Alur Mode Belajar:**
  1. Animasi berjalan hingga CPU selesai mengeksekusi suatu proses (atau saat CPU mulai memilih dari *Ready Queue*).
  2. Simulasi **berhenti sejenak** dan memunculkan prompt di atas *Ready Queue*: *"Waktu T=[X]. Proses mana yang akan dipilih CPU berikutnya?"*
  3. Pengguna mengklik salah satu kartu proses di *Ready Queue*.
  4. **Feedback Instan:**
     - Jika benar: Kartu menyala hijau (`--accent-success`), muncul alasan singkat (*"Benar! P2 memiliki BT terkecil (3) di Ready Queue"*), lalu CPU lanjut.
     - Jika salah: Kartu bergetar halus, muncul petunjuk (*"Coba lagi: bandingkan Burst Time proses yang sudah tiba"*).
- **Perbaikan Tampilan:** Memastikan `AT` dan `BT` pada `currentProcess` tampil akurat (memperbaiki bug `AT=undefined · BT=undefined`).

### 4.4. Simulation Lab (Side-by-Side Explanation)
- **Layout 2 Kolom (Desktop):**
  - **Kiri (60%):** Input Proses + Gantt Chart (dengan blok **CPU Idle** yang dirender jelas berwarna `--accent-idle` agar total lebar selalu `100%` dan label waktu sejajar) + Tabel Hasil (`CT`, `TAT`, `WT`, `RT`).
  - **Kanan (40%, Sticky):** Panel **"Mengapa Proses Ini Dipilih?" (*Why This Process?*)** yang selalu terlihat berdampingan dengan Gantt Chart (tidak lagi tersembunyi di tab ke-3). Mengklik blok proses di Gantt Chart akan menyorot langkah keputusannya di panel kanan.

### 4.5. Analytics (Auto-Interpretation)
- Setiap grafik (`Chart.js`) dilengkapi **1–2 kalimat kesimpulan otomatis** di bawah/atas grafik:
  - *Contoh:* `"Proses P3 memiliki Waiting Time tertinggi (12 ms) karena terus didahului oleh proses dengan Burst Time lebih pendek (indikasi potensi starvation)."`

---

## 5. Edge States & Accessibility Checklist

- **Empty State:** Jika pengguna menghapus semua proses di Simulation Lab, tampilkan ilustrasi/pesan singkat + tombol *"Muat Contoh Kasus"*.
- **CPU Idle State:** Celah waktu sebelum proses pertama tiba atau antar-proses harus dirender sebagai blok `IDLE` di Gantt Chart dengan tooltip `"CPU Menganggur (T=X ke T=Y)"`.
- **Keyboard & Screen Reader:**
  - Semua kartu proses di *Ready Queue* dan opsi *Micro-Check* dapat diakses dengan `Tab` dan `Enter`/`Space`.
  - Kontras teks memenuhi standar WCAG AA (`>= 4.5:1`).
- **Responsiveness:** Di layar mobile (`< 768px`), panel *Why This Process?* di Simulation Lab berpindah ke bawah Gantt Chart, dan sidebar berubah menjadi *bottom/drawer navigation*.
