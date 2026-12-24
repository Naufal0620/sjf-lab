# Analisis Lengkap: PROJECT MEDIA PEMBELAJARAN (SJF LAB — Interactive CPU Scheduler)

Dokumen ini berisi hasil analisis menyeluruh terhadap file [`PROJECT MEDIA PEMBELAJARAN.txt`](file:///C:/Users/Nexust/Documents/Kuliah/Semester%203/Blok%202/3KOM40111%20-%20SISTEM%20OPERASI/Projek/PROJECT%20MEDIA%20PEMBELAJARAN.txt), mencakup arsitektur, struktur antarmuka, logika algoritma, fitur-fitur utama, manajemen state & penyimpanan, hingga temuan bug/kelemahan serta rekomendasi pengembangan.

---

## 1. Ringkasan Umum

- **Nama Aplikasi:** SJF LAB — Interactive CPU Scheduler (`v1.0 · CPU Scheduler`)
- **Pembuat/Identitas:** Kelompok 4 (Media Pembelajaran Mata Kuliah Sistem Operasi)
- **Format File:** Single-file Web Application (HTML5 + CSS3 + Vanilla JavaScript dalam satu file `.txt` berisi kode HTML utuh, total **1.155 baris**)
- **Bahasa Antarmuka:** Bahasa Indonesia (dengan beberapa istilah teknis dalam Bahasa Inggris)
- **Dependensi Eksternal:**
  - **Google Fonts:** `Inter` (UI) dan `JetBrains Mono` (angka, metrik, kode, badge)
  - **Chart.js (`v4.4.0`):** Digunakan pada halaman *Analytics* untuk merender grafik batang (*bar chart*) dan grafik garis (*line chart*).
- **Fokus Materi:** Algoritma penjadwalan CPU **Shortest Job First (SJF) Non-Preemptive**.

---

## 2. Arsitektur & Struktur Kode

Aplikasi ini dibangun sebagai **Single-Page Application (SPA)** berbasis klien (*client-side*) tanpa backend:

| Bagian | Rentang Baris | Deskripsi |
| :--- | :--- | :--- |
| **HTML Head & Dependencies** | `1–8` | Meta viewport, judul, Google Fonts, dan CDN Chart.js. |
| **CSS Styling** | `9–582` | Design system berbasis CSS Variables (`:root`), tema *dark mode* futuristik (violet/cyan), layout sidebar + main, komponen kartu, tabel, Gantt chart, animasi, dan media query responsif (`@media (max-width: 1024px)`). |
| **HTML Body & Navigasi** | `584–805` | Tombol toggle mobile, Sidebar navigasi (8 halaman), container `<main>` untuk seluruh halaman, dan container *toast notification*. |
| **JavaScript Logic** | `806–1153` | Manajemen `state`, fungsi navigasi, algoritma `runSJF()`, simulasi live, integrasi Chart.js, Challenge Mode, Compare Mode, dan `localStorage` history. |

---

## 3. Sistem Desain & Antarmuka (UI/UX)

- **Palet Warna (`:root`):**
  - Background utama: `#0a0e1a` (`--bg-primary`), sekunder `#111827`, tersier `#1a2236`.
  - Aksen utama: Violet (`#8b5cf6`), Cyan (`#06b6d4`), Blue (`#3b82f6`), Green (`#10b981`), Amber (`#f59e0b`), Rose (`#f43f5e`).
- **Efek Visual:**
  - *Glassmorphism* pada sidebar (`backdrop-filter: blur(20px)`) dan kartu.
  - Efek *radial-gradient* di latar belakang `body::before`.
  - Animasi CSS: `shimmer` pada logo brand, `pulse-glow` pada visualisasi CPU di Dashboard, `gradient-flow` pada border atas panel Live Simulation, `blink` pada status dot, serta `fadeIn` dan `slideIn`.
- **Responsivitas:**
  - Pada layar `<= 1024px`, sidebar disembunyikan ke kiri (`translateX(-100%)`) dan dapat dibuka melalui tombol `.mobile-toggle`. Grid multi-kolom (`grid-2`, `grid-3`, `grid-4`, `compare-grid`) berubah menjadi 1 kolom.

---

## 4. Analisis Fitur per Halaman

Aplikasi memiliki **8 halaman** yang dapat diakses melalui sidebar:

### 4.1. Dashboard (`#page-dashboard`)
- **Hero Section:** Pengenalan SJF LAB dengan tombol aksi cepat (*Start Learning* dan *Run Simulation*) serta ilustrasi chip CPU animasi.
- **Stat Cards (4 kartu):** Menampilkan jenis algoritma (`SJF Non-Preemptive`), simulasi terakhir, jumlah proses terakhir, dan *Average Waiting Time* terakhir (diambil dari `localStorage` via `updateDashboardStats()`).
- **Quick Start:** Tombol untuk langsung memuat skenario contoh (`Same AT` dan `Different AT`) dan otomatis menjalankan simulasi.

### 4.2. Learning Center (`#page-learning`)
Berisi materi pembelajaran terstruktur tentang SJF Non-Preemptive:
1. **Pengertian SJF:** Definisi dasar pemilihan proses berdasarkan *Burst Time* terkecil.
2. **Cara Kerja SJF:** 8 langkah berurutan (`.step-list`) mulai dari kedatangan proses hingga kondisi *CPU Idle*.
3. **Karakteristik, Kelebihan, dan Kekurangan:** Termasuk pembahasan potensi *starvation* pada proses dengan *Burst Time* panjang.
4. **Rumus Perhitungan:**
   - `Completion Time (CT) = Start Time + Burst Time`
   - `Turnaround Time (TAT) = CT - Arrival Time`
   - `Waiting Time (WT) = TAT - Burst Time`
   - `Response Time (RT) = Start Time - Arrival Time`

### 4.3. Simulation Lab (`#page-simulation`)
Terdiri dari 3 tab (`Input Data`, `Hasil`, `Penjelasan`):
- **Input Data:**
  - Pengguna dapat menambah proses (`+ Add Process`, maksimal **10 proses**), menghapus proses (minimal **2 proses**), atau mereset ke default (`P1(AT=0, BT=7)`, `P2(AT=0, BT=3)`).
  - Validasi input: `AT >= 0`, `BT >= 1`, dan tidak boleh ada Process ID duplikat.
  - Preset skenario: `Same AT` dan `Different AT`.
- **Hasil:**
  - **Gantt Chart:** Visualisasi proporsional lebar blok berdasarkan durasi proses (`(s.duration / totalDuration) * 100%`) dengan warna berbeda dari array `COLORS`.
  - **Tabel Perhitungan:** Menampilkan `Process`, `AT`, `BT`, `Start`, `CT`, `TAT`, `WT`, `RT`.
  - **Metrik Ringkasan:** `Avg Waiting Time`, `Avg Turnaround`, `Avg Response`, dan `CPU Utilization (%)`.
- **Penjelasan (*Why This Process?*):**
  - Menampilkan log keputusan CPU pada setiap titik waktu `T`, termasuk kapan CPU mengalami *Idle* dan alasan pemilihan proses berdasarkan perbandingan *Burst Time* di *Ready Queue*.

### 4.4. Live Simulation (`#page-live`)
Simulasi eksekusi CPU secara *real-time* / bertahap:
- **CPU Status Panel:** Menampilkan status (`IDLE` / `RUNNING`), ikon proses aktif, informasi proses, progress bar, dan waktu saat ini (`T`).
- **Ready Queue & Completed:** Menampilkan daftar proses yang siap dieksekusi dan yang sudah selesai.
- **Kontrol Simulasi:** Tombol `Play`, `Pause`, `Step`, `Restart`, serta pengaturan kecepatan (`1x`, `2x`, `4x`).
- **Decision Explanation & Live Gantt Chart:** Memperbarui penjelasan keputusan dan Gantt Chart secara bertahap seiring berjalannya simulasi.

### 4.5. Analytics (`#page-analytics`)
Menggunakan **Chart.js** untuk memvisualisasikan hasil simulasi terakhir:
1. **Stat Cards:** Total Execution Time, CPU Utilization, Jumlah Proses, Avg Waiting Time.
2. **Bar Chart — Burst Time vs Waiting Time** (`#chart-bt-wt`).
3. **Bar Chart — Turnaround Time** (`#chart-tat`).
4. **Line Chart (Area) — Distribusi Waktu** (`#chart-distribution`) yang membandingkan kurva BT, WT, dan TAT.

### 4.6. Challenge Mode (`#page-challenge`)
Mode kuis interaktif dengan **6 soal** bertingkat kesulitan (`easy`, `medium`, `hard`):
- **Scoreboard:** Menampilkan `Score` (+10 per jawaban benar), `Benar`, `Salah`, `Progress` (`0/6`), dan tombol `Reset`.
- **Feedback Langsung:** Setelah memilih opsi, opsi lain dikunci, warna hijau/merah ditampilkan, dan kotak penjelasan muncul di bawah soal.

### 4.7. Compare Mode (`#page-compare`)
Memungkinkan pengguna membandingkan **2 skenario** (`Skenario A` dan `Skenario B`) yang diambil dari riwayat simulasi (`localStorage`):
- Menampilkan tabel perbandingan metrik (`Jumlah Proses`, `Avg WT`, `Avg TAT`, `Avg RT`, `CPU Utilization`, `Total Time`) beserta **Selisih**nya.
- Memberikan kesimpulan analisis otomatis mengenai skenario mana yang memiliki rata-rata *Waiting Time* lebih rendah.

### 4.8. History (`#page-history`)
- Menyimpan hingga **20 riwayat simulasi terakhir** di `localStorage` dengan key `sjf_lab_history`.
- Setiap item riwayat menampilkan daftar ID proses, tanggal/waktu (`id-ID`), jumlah proses, metrik utama, serta tombol **Muat** (mengembalikan data proses ke Simulation Lab) dan **Hapus**.

---

## 5. Analisis Logika Algoritma (`runSJF`)

Fungsi `runSJF(processes)` (baris `879–926`) mengimplementasikan **SJF Non-Preemptive** dengan mekanisme sebagai berikut:
1. **Inisialisasi:** Setiap proses disalin dengan properti tambahan `completed: false`, `ct`, `tat`, `wt`, `rt`, `st: -1`.
2. **Loop Utama (`while (completed < n)`):**
   - Mencari proses yang belum selesai dan sudah tiba (`!p.completed && p.at <= currentTime`).
   - Memilih proses dengan `bt` terkecil.
   - **Tie-breaker:** Jika `bt` sama, dipilih proses dengan `at` lebih kecil; jika `at` juga sama, dipilih berdasarkan indeks array lebih kecil (`i < idx`).
3. **Penanganan CPU Idle (`idx === -1`):**
   - Jika tidak ada proses yang tersedia pada `currentTime`, algoritma mencari `nextAT` terdekat dari proses yang belum selesai, mencatat log `idle`, lalu melompatkan `currentTime = nextAT`.
4. **Eksekusi Proses:**
   - Karena bersifat *Non-Preemptive*, proses dijalankan penuh dari `startTime = currentTime` hingga `ct = currentTime + proc.bt`.
   - Menghitung `rt`, `tat`, dan `wt`, lalu mencatatnya ke `schedule` dan `explanations`.
5. **Perhitungan Metrik Global:**
   - `avgWT`, `avgTAT`, `avgRT`, `totalTime`, `busyTime`, dan `cpuUtil` (`(busyTime / totalTime) * 100`).

---

## 6. Temuan Bug, Kelemahan, & Catatan Teknis

Berdasarkan pembacaan kode secara menyeluruh, berikut beberapa hal yang perlu diperhatikan:

1. **Bug pada `liveStep()` & `updateLiveUI()` (Baris `992–1038`):**
   - Di `runSJF()`, objek yang dimasukkan ke `schedule` hanya memiliki properti `{ id, start, end, duration }` (tidak memiliki `at` dan `bt`).
   - Namun pada `updateLiveUI()` baris `1021`, kode mengakses `state.live.currentProcess.at` dan `state.live.currentProcess.bt`, yang akan menghasilkan **`AT=undefined · BT=undefined`** saat Live Simulation berjalan.
2. **Potensi Race Condition pada `liveStep()` (Baris `998–1004`):**
   - `liveStep()` menggunakan `setInterval` lokal (`animInterval`) untuk animasi progress bar, sementara `livePlay()` juga menjalankan `setInterval` dengan `delay = 1000 / speed`. Jika `duration` proses besar atau user menekan `Step` berkali-kali dengan cepat, beberapa `animInterval` dapat berjalan bersamaan dan saling menimpa `state.live.stepIndex`.
3. **Penamaan Process ID saat Hapus & Tambah (`addProcess` & `removeProcess`):**
   - `addProcess()` membuat ID dengan `'P' + (state.processes.length + 1)`. Jika pengguna memiliki `P1, P2, P3`, lalu menghapus `P2` (tersisa `P1, P3`), kemudian menekan `+ Add Process`, maka akan terbentuk `P3` lagi sehingga terjadi **Process ID duplikat** yang memicu error validasi saat `runSimulation()`.
4. **Render Gantt Chart saat Terdapat CPU Idle:**
   - Di `renderResult()` (baris `946–953`), lebar blok Gantt dihitung dari `s.duration / totalDuration`, tetapi blok *Idle* tidak dirender sebagai elemen visual di Gantt Chart. Akibatnya, jika ada jeda waktu *idle* (misal `T=0` ke `T=2` kosong), total persentase lebar blok proses tidak mencapai 100% dan label timeline `s.start` bisa tampak tidak sejajar dengan ujung blok sebelumnya.
5. **Format File `.txt`:**
   - File disimpan dengan ekstensi `.txt` (`PROJECT MEDIA PEMBELAJARAN.txt`). Agar dapat langsung dijalankan di browser, file ini perlu diubah ekstensinya menjadi `.html` (misalnya `index.html`).

---

## 7. Kesimpulan & Rekomendasi

Secara keseluruhan, **SJF LAB** adalah media pembelajaran interaktif yang **sangat baik, lengkap, dan terstruktur** untuk memahami algoritma *Shortest Job First (Non-Preemptive)*. Aplikasi ini menggabungkan teori (*Learning Center*), praktik (*Simulation Lab* & *Live Simulation*), evaluasi (*Challenge Mode*), analisis visual (*Analytics* dengan Chart.js), serta fitur komparasi (*Compare Mode* & *History*).

**Rekomendasi Perbaikan Prioritas:**
1. Ubah ekstensi file menjadi `.html` agar siap digunakan langsung di browser.
2. Perbaiki tampilan `AT` dan `BT` pada `updateLiveUI()` dengan mengambil data dari `state.lastResult.processes` berdasarkan `id`, atau menyertakan `at` dan `bt` di objek `schedule`.
3. Perbaiki generator ID pada `addProcess()` agar selalu menghasilkan ID unik (misalnya mencari angka tertinggi dari ID yang ada + 1).
4. Tambahkan blok visual **IDLE** pada Gantt Chart jika terdapat celah waktu antara `prev.end` dan `curr.start`.
