# WORKER.md — SJF LAB Swarm Roster

Daftar worker yang dibutuhkan dalam orkestrasi `/swarm` untuk proyek **SJF LAB**, dibagi berdasarkan fase perencanaan (*Planning*) dan fase implementasi (*Implementation & Verification*).

---

## 1. Fase Perencanaan (Planning)
Digunakan saat merancang dan menyelaraskan dokumen di folder `Planning/`:

| Nama Worker | Skill | Tanggung Jawab | Output |
| :--- | :--- | :--- | :--- |
| `prd-architect` | `prd` | Menyusun Product Requirements Document (kurikulum 5 modul, fitur v1.0 & v1.1, daftar bug). | `Planning/PRD.md` |
| `system-designer` | `bmad-agent-architect` | Merancang arsitektur teknis client-side zero-build, skema state `sjf_lab_v2_*`, dan pure SJF engine. | `Planning/ARCHITECTURE.md` |
| `ui-ux-planner` | `bmad-agent-ux-designer`, `apple-design` | Merombak UI/UX dengan gaya `apple-design` (sidebar 3 fase, *translucent surfaces*, *spring/pointer-down motion*). | `Planning/UI_UX_DESIGN.md` |
| `task-breakdown` | `planning-and-task-breakdown` | Memecah implementasi menjadi task terurut beserta *acceptance criteria* dan *release phasing*. | `Planning/TASK_BREAKDOWN.md` |

---

## 2. Fase Implementasi & Verifikasi
Digunakan saat mengeksekusi kode di `index.html` dan mencatat progres di `Implementation_Logs/`:

| Nama Worker | Skill | Tanggung Jawab | Output |
| :--- | :--- | :--- | :--- |
| `implementer` | *(sesuai kebutuhan, mis. `apple-design`)* | Mengimplementasikan fitur & perbaikan bug di `index.html` sesuai `Planning/` serta memperbarui log progres. | `index.html`, `Implementation_Logs/` |
| `verifier` | — | Memeriksa konsistensi dokumen `Planning/`, memvalidasi sintaks JS (`node --check`), dan memverifikasi kesesuaian implementasi terhadap PRD & Architecture. | Laporan verifikasi di board |
| `qa-reviewer` | `agent-browser`, `web-design-guidelines` | Menguji fungsionalitas website secara menyeluruh di browser (interaksi, simulasi, navigasi, state, error console) serta mengaudit standar UI/UX, aksesibilitas, dan style sampai ke detail terkecil. | Laporan QA & audit style (`file:line`) |

---

## 3. Worker Pendukung Swarm (Opsional / Bawaan)
- `monitor` (`swarm_monitor`) — Memantau aktivitas board dan membangunkan agent jika terjadi *stall*.
