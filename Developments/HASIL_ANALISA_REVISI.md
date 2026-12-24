# Analisis Revisi: PROJECT MEDIA PEMBELAJARAN (SJF LAB — Interactive CPU Scheduler)

Dokumen ini merupakan **revisi menyeluruh** terhadap [`HASIL_ANALISA.md`](file:///C:/Users/Nexust/Documents/Kuliah/Semester%203/Blok%202/3KOM40111%20-%20SISTEM%20OPERASI/Projek/HASIL_ANALISA.md) untuk file [`PROJECT MEDIA PEMBELAJARAN.txt`](file:///C:/Users/Nexust/Documents/Kuliah/Semester%203/Blok%202/3KOM40111%20-%20SISTEM%20OPERASI/Projek/PROJECT%20MEDIA%20PEMBELAJARAN.txt).

Jika analisis sebelumnya lebih berfokus pada kelengkapan fitur teknis, revisi ini menyoroti **aspek pedagogis (pembelajaran), alur pemahaman, dan struktur micro-learning**. Secara objektif, aplikasi saat ini **lebih tepat disebut sebagai "Kalkulator & Simulator SJF"** daripada sebuah **website pembelajaran yang terarah**.

---

## 1. Ringkasan Masalah Utama (Mengapa Belum Layak Disebut Website Pembelajaran?)

1. **Kurang Terarah (Tidak Ada *Guided Learning Path*):**
   - Sidebar langsung menyajikan 8 menu setara (`Dashboard`, `Learning Center`, `Simulation Lab`, `Live Simulation`, `Analytics`, `Challenge Mode`, `Compare Mode`, `History`).
   - Mahasiswa/pengguna baru tidak dipandu harus mulai dari mana, apa yang harus dipahami terlebih dahulu, dan kapan mereka siap mencoba simulasi atau kuis.
2. **Terlalu Fokus pada Perhitungan, Minim Pemahaman Konsep:**
   - Mayoritas fitur (`Simulation Lab`, `Analytics`, `Compare Mode`, `History`) berpusat pada **angka dan metrik** (`CT`, `TAT`, `WT`, `RT`, `CPU Utilization`).
   - Pengguna bisa saja memasukkan angka, melihat tabel dan grafik, tetapi **tidak benar-benar paham *mengapa* SJF bekerja demikian**, bagaimana konsep *Ready Queue* berubah seiring waktu, atau dampak nyata dari *convoy effect* dan *starvation*.
3. **Materi Monolitik (Semua Ditumpuk di 1 Halaman):**
   - Seluruh teori ditaruh sekaligus di `#page-learning` (Pengertian, 8 Langkah Cara Kerja, Karakteristik, Kelebihan/Kekurangan, hingga 4 Rumus Perhitungan).
   - Penyajian teks panjang dalam satu halaman membuat pengguna pasif (sekadar membaca/melewati) tanpa adanya *checkpoint* pemahaman di tiap bagian.

---

## 2. Evaluasi Fitur Saat Ini dari Sisi Pembelajaran

| Halaman | Kondisi Saat Ini | Kelemahan Pedagogis |
| :--- | :--- | :--- |
| **Dashboard** | Menampilkan statistik simulasi terakhir & tombol *Quick Start*. | Tidak ada indikator progres belajar (*learning progress*) atau peta materi. |
| **Learning Center** | 1 halaman panjang berisi semua teori & rumus sekaligus. | Terlalu padat (*cognitive overload*), pasif, tidak ada interaksi atau latihan kecil per sub-topik. |
| **Simulation Lab** | Input proses -> Tabel hasil -> Gantt Chart -> Log teks. | Langsung melempar pengguna ke perhitungan penuh; tab *Penjelasan* tersembunyi di tab ke-3 sehingga sering terlewat. |
| **Live Simulation** | Animasi CPU berjalan dengan *Play/Pause/Step*. | Potensial untuk pemahaman, tetapi belum ada narasi konseptual yang mengajak pengguna *memprediksi* proses berikutnya sebelum CPU memilih. |
| **Analytics** | Grafik batang & garis dari `Chart.js`. | Hanya menampilkan visualisasi angka; tidak ada interpretasi ("Apa arti grafik ini terhadap efisiensi CPU?"). |
| **Challenge Mode** | 6 soal pilihan ganda sekaligus. | Baru menguji ingatan/hitungan di akhir, bukan menguji pemahaman bertahap di setiap konsep kecil. |
| **Compare & History** | Membandingkan 2 skenario dari `localStorage`. | Berguna untuk eksplorasi lanjutan, tetapi membingungkan jika pengguna belum paham konsep dasarnya. |

---

## 3. Konsep Revisi: Terarah & Micro-Learning

Agar benar-benar berfungsi sebagai **website pembelajaran**, aplikasi perlu diubah dari pendekatan *"semua fitur tersedia bebas"* menjadi **alur belajar bertahap (*scaffolded learning*)** dengan **unit materi mikro (*micro-learning*)**.

### 3.1. Membagi Materi Menjadi Modul Mikro (Tidak di 1 Halaman)

Halaman `Learning Center` yang saat ini menumpuk semua materi harus dipecah menjadi **modul-modul kecil yang fokus pada 1 konsep per layar/langkah**, misalnya:

1. **Modul 1 — Konsep Dasar & Analogi:**
   - *Fokus:* Mengapa CPU butuh penjadwalan? Analogi antrean kasir (pelanggan dengan belanjaan paling sedikit dilayani duluan).
   - *Micro-check:* 1 pertanyaan pemahaman konseptual (tanpa rumus).
2. **Modul 2 — Mengenal Parameter Proses (`AT` vs `BT`):**
   - *Fokus:* Membedakan *Arrival Time* (kapan datang) dan *Burst Time* (lama pengerjaan), serta konsep *Ready Queue*.
   - *Micro-check:* Pengguna diminta mengurutkan proses mana yang sudah tiba pada waktu `T` tertentu.
3. **Modul 3 — Mekanisme Non-Preemptive & Tie-Breaker:**
   - *Fokus:* Apa arti *Non-Preemptive* (tidak bisa disela) dan bagaimana CPU memilih jika ada `BT` yang sama.
   - *Micro-check:* Simulasi mini 2–3 proses di mana pengguna menebak proses mana yang dipilih CPU.
4. **Modul 4 — Dampak & Risiko (*Starvation* & *CPU Idle*):**
   - *Fokus:* Kapan CPU menganggur (*Idle*) dan mengapa proses dengan `BT` besar bisa terus tertunda (*Starvation*).
   - *Micro-check:* Studi kasus singkat memilih skenario yang berpotensi menyebabkan *starvation*.
5. **Modul 5 — Baru Masuk ke Perhitungan (`CT`, `TAT`, `WT`, `RT`):**
   - *Fokus:* Rumus hanya diperkenalkan **setelah** konsep dipahami, masing-masing disertai 1 contoh visual di Gantt Chart.

### 3.2. Membuat Alur Belajar Lebih Terarah (*Guided Flow*)

1. **Mode Belajar Terpandu (*Learning Path*):**
   - Tambahkan alur linear: **Pahami Konsep (Modul 1–5) → Coba Prediksi (Live Simulation Interaktif) → Eksperimen (Simulation Lab) → Evaluasi (Challenge Mode)**.
   - Tampilkan *progress bar* pembelajaran di Dashboard dan Sidebar (misal: `3/5 Modul Selesai`), bukan hanya statistik perhitungan terakhir.
2. **Mengubah Simulasi Menjadi Alat Pemahaman, Bukan Sekadar Kalkulator:**
   - Pada **Live Simulation**, tambahkan mode *"Tebak Proses Berikutnya"* (*Interactive Prediction*): sebelum CPU mengeksekusi langkah berikutnya, simulasi berhenti sejenak dan bertanya ke pengguna proses mana di *Ready Queue* yang akan dipilih.
   - Pada **Simulation Lab**, tampilkan penjelasan keputusan (*Why This Process?*) berdampingan dengan Gantt Chart, bukan disembunyikan di tab terpisah.
3. **Interpretasi Otomatis pada Analytics:**
   - Setiap grafik di `Analytics` sebaiknya disertai 1–2 kalimat kesimpulan otomatis (misal: *"Proses P3 memiliki Waiting Time tertinggi karena terus didahului oleh proses dengan Burst Time lebih pendek"*), sehingga mahasiswa memahami makna di balik angka.

---

## 4. Ringkasan Temuan Teknis & Bug (Tetap Perlu Diperbaiki)

Selain perbaikan struktur pembelajaran di atas, bug teknis yang ditemukan pada kode saat ini tetap harus diperbaiki:

1. **Bug `AT=undefined · BT=undefined` di `updateLiveUI()` (Baris `1021`):**
   - Objek `schedule` di `runSJF()` tidak menyertakan properti `at` dan `bt`, namun `updateLiveUI()` mengakses `state.live.currentProcess.at` dan `.bt`.
2. **Potensi *Race Condition* pada `liveStep()` (Baris `998–1004`):**
   - `setInterval` lokal (`animInterval`) di `liveStep()` dapat bertabrakan dengan `setInterval` di `livePlay()` jika tombol `Step` ditekan cepat.
3. **Duplikasi Process ID saat Hapus & Tambah (`addProcess()`):**
   - Menggunakan `'P' + (state.processes.length + 1)` menyebabkan ID duplikat jika proses di tengah dihapus lalu ditambah lagi.
4. **Blok *CPU Idle* Tidak Dirender di Gantt Chart (`renderResult()`):**
   - Celah waktu *idle* tidak digambar sebagai blok visual, sehingga lebar total blok proses tidak mencapai `100%` dan label waktu bisa tidak sejajar.
5. **Ekstensi File `.txt`:**
   - File [`PROJECT MEDIA PEMBELAJARAN.txt`](file:///C:/Users/Nexust/Documents/Kuliah/Semester%203/Blok%202/3KOM40111%20-%20SISTEM%20OPERASI/Projek/PROJECT%20MEDIA%20PEMBELAJARAN.txt) perlu diubah menjadi `.html` (misal `index.html`) agar dapat langsung dibuka di browser.

---

## 5. Kesimpulan Revisi

Aplikasi **SJF LAB** sudah memiliki fondasi antarmuka dan algoritma perhitungan yang baik, tetapi **belum memenuhi kriteria website pembelajaran yang efektif** karena terlalu berorientasi pada perhitungan dan menumpuk seluruh materi dalam satu halaman tanpa arahan.

**Prioritas Pengembangan Selanjutnya:**
1. **Pecah `#page-learning`** menjadi 5 modul mikro (*micro-learning*) dengan 1 konsep per layar dan *micro-quiz* di setiap akhir modul.
2. **Tambahkan *Learning Path* & *Progress Tracker*** agar pengguna tahu urutan belajar yang benar.
3. **Ubah `Live Simulation` menjadi interaktif** (fitur tebak proses berikutnya) untuk melatih pemahaman, bukan hanya menonton animasi.
4. **Perbaiki 5 temuan bug teknis** (termasuk `AT/BT undefined`, duplikasi ID, blok *Idle* Gantt Chart, dan ekstensi `.html`).
