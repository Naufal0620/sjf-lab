# Implementation Log — SJF LAB v1.0

**Tanggal Mulai:** 2026-12-17
**Referensi Planning:**
- `Planning/PRD.md`
- `Planning/ARCHITECTURE.md`
- `Planning/UI_UX_DESIGN.md`
- `Planning/TASK_BREAKDOWN.md`

---

## Ringkasan Progres
- [x] Phase 1: Fondasi & Perbaikan Bug Teknis
- [x] Phase 2: Konten Micro-Learning (Modul 1–5)
- [x] Phase 3: Guided Learning Path & UI/UX Overhaul (`apple-design`)

---

## Catatan Log
- **2026-12-17:** Folder `Implementation_Logs/` dibuat untuk mencatat progres implementasi v1.0.
- **2026-12-17 (Phase 1):** `index.html` dibuat dari awal sesuai `Planning/ARCHITECTURE.md`, `Planning/UI_UX_DESIGN.md`, dan `Planning/TASK_BREAKDOWN.md` (karena file `.txt` sumber tidak ada di workspace). Perbaikan teknis yang diterapkan:
  1. Engine `runSJF()` menyertakan `at` dan `bt` pada setiap blok `PROCESS` sehingga `updateLiveUI()` tidak menampilkan `undefined`.
  2. `addProcess()` menggunakan counter monotonik `state.nextProcessSeq++` untuk mencegah duplikasi Process ID saat menghapus proses di tengah.
  3. `liveStep()` dan `livePlay()` menggunakan satu `state.live.timerId` via `clearLiveTimer()` sehingga bebas race condition.
  4. `runSJF()` menghasilkan blok `IDLE` eksplisit dan `renderResult()` merendernya dengan proporsi lebar total 100% dan penanda waktu sejajar.
- **2026-12-17 (Phase 2 & Phase 3 v1.0):**
  1. Mengimplementasikan 5 modul micro-learning berurutan di `#page-learning` (Modul 1–4 konseptual, Modul 5 memperkenalkan rumus `CT`, `TAT`, `WT`, `RT` dengan contoh Gantt Chart) lengkap dengan *micro-check* interaktif dan umpan balik langsung.
  2. Menambahkan Guided Learning Path & progress tracker (`X/5 Modul Selesai`) pada Sidebar dan Dashboard dengan persistensi `localStorage` (`sjf_lab_v2_learning`).
  3. Menyempurnakan tata letak `apple-design` (sidebar 3 fase, permukaan translusen, animasi spring/pointer-down, dukungan `prefers-reduced-motion`).
