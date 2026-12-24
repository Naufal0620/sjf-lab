# AGENTS.md — SJF LAB

## Project Overview
**SJF LAB** adalah aplikasi web pembelajaran interaktif **Non-Preemptive Shortest Job First (SJF) CPU Scheduling** yang dirancang dengan pendekatan *guided micro-learning* dan gaya antarmuka `apple-design`.
- **Deliverable utama:** Single-file, zero-build [index.html](index.html) (HTML + CSS + Vanilla JS tanpa dependensi eksternal/build step).

## Repository Structure
- `index.html` — Aplikasi utama SJF LAB (saat ini pada versi **v1.0**).
- `Planning/` — Dokumen perencanaan yang sudah diselaraskan:
  - `PRD.md` — Product Requirements Document (kurikulum 5 modul, fitur v1.0 & v1.1, perbaikan bug).
  - `ARCHITECTURE.md` — Arsitektur client-side zero-build, skema state `sjf_lab_v2_*`, dan pure SJF engine.
  - `UI_UX_DESIGN.md` — Panduan perombakan UI/UX berbasis `apple-design` (sidebar 3 fase, *translucent surfaces*, *spring/pointer-down motion*, `prefers-reduced-motion`).
  - `TASK_BREAKDOWN.md` — Pemecahan implementasi menjadi 8 task dalam 3 fase (v1.0 dan v1.1).
- `Implementation_Logs/` — Log progres implementasi (`v1_log.md`).
- `WORKER.md` — Daftar worker swarm (`prd-architect`, `system-designer`, `ui-ux-planner`, `task-breakdown`, `implementer`, `verifier`, `monitor`) beserta skill dan tanggung jawabnya.
- `HASIL_ANALISA_REVISI.md` & `TODO.md` — Dokumen analisis awal dan arahan perancangan.

## Current Status
- **v1.0 (Selesai & Terverifikasi):**
  - Pure `runSJF()` engine dengan `at`/`bt` lengkap, blok `IDLE` eksplisit, dan tie-breaker `BT -> AT -> numeric ID`.
  - Perbaikan bug: `state.nextProcessSeq++` untuk ID unik, `clearLiveTimer()` untuk mencegah *race condition* `liveStep()`/`livePlay()`, dan rendering proporsional blok `IDLE` di Gantt Chart.
  - 5 modul *micro-learning* (Modul 1–4 konseptual, Modul 5 rumus `CT`/`TAT`/`WT`/`RT`) + *micro-checks* interaktif.
  - Guided Learning Path (`X/5 Modul Selesai`) di Dashboard & Sidebar, tersimpan di `localStorage` (`sjf_lab_v2_learning`).
  - UI/UX `apple-design` (sidebar 3 fase, `backdrop-filter: blur(20px)`, `.btn:active` scale, `prefers-reduced-motion`).
- **v1.1 (Belum Diimplementasikan):**
  - Interactive Prediction Mode (*"Tebak Proses Berikutnya"*) di Live Simulation.
  - Penjelasan *side-by-side* (*"Why This Process?"*) di Simulation Lab.
  - Auto-interpretasi 1–2 kalimat di halaman Analytics.

## Conventions & Verification
- **Prinsip UI (Wajib):** Realistis dan fungsional — jangan menambahkan elemen dekoratif, *preview* statis, atau *filler* hanya untuk gaya-gayaan. Setiap elemen di layar harus punya fungsi nyata bagi pengguna.
- **Single-file:** Semua perubahan kode aplikasi dilakukan di `index.html`.
- **State Persistence:** Gunakan prefix `sjf_lab_v2_*` di `localStorage`.
- **Verifikasi Cepat:** Ekstrak blok `<script>` dari `index.html` dan jalankan `node --check` untuk memastikan bebas error sintaks JS.
- **Log:** Catat setiap perubahan/fase implementasi baru di `Implementation_Logs/`.
