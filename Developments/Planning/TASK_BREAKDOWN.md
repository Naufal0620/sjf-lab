# Task Breakdown: SJF LAB — Interactive CPU Scheduler (Revisi Pedagogis & Teknis)

Source spec: [`HASIL_ANALISA_REVISI.md`](../HASIL_ANALISA_REVISI.md)

## Overview
Transform **SJF LAB** from a calculation-heavy simulator into a guided **micro-learning website** with a structured learning path, 5 interactive micro-learning modules, an Apple-grade fluid UI/UX overhaul, interactive prediction in Live Simulation, side-by-side decision explanations in Simulation Lab, automatic chart interpretations in Analytics, and fixes for 5 identified technical bugs.

**Release Phasing (aligned with `Planning/PRD.md`):**
- **v1.0 (Phases 1–2 + Task 5 & Task 8):** Technical bug fixes, 5 micro-learning modules with micro-checks, Guided Learning Path & progress tracker, and `apple-design` UI/UX overhaul.
- **v1.1 (Phase 3 — Tasks 6–7):** Interactive Prediction Mode in Live Simulation, side-by-side Simulation Lab explanations, and Analytics auto-interpretation.

---

## Phase 1: Foundation & Technical Bug Fixes

### Task 1: Convert `PROJECT MEDIA PEMBELAJARAN.txt` to `index.html`
**Description:** Rename or copy [`PROJECT MEDIA PEMBELAJARAN.txt`](../PROJECT%20MEDIA%20PEMBELAJARAN.txt) to `index.html` in the workspace root so the application can be opened directly in any web browser without manual extension changes.

**Acceptance criteria:**
- [ ] `index.html` exists in the workspace root with identical initial content to `PROJECT MEDIA PEMBELAJARAN.txt`.
- [ ] Opening `index.html` in a browser renders the SJF LAB application without console errors.

**Verification:**
- [ ] Manual check: Open `index.html` in a browser and verify all existing tabs/pages load.

**Dependencies:** None

**Files likely touched:**
- `index.html`

**Estimated scope:** XS (1 file)

---

### Task 2: Fix Core Simulation & UI Bugs (`AT/BT undefined`, `addProcess()`, `liveStep()`, Gantt Idle)
**Description:** Resolve the 4 remaining technical bugs in `index.html`: (1) include `at` and `bt` in `runSJF()` schedule objects so `updateLiveUI()` does not display `AT=undefined · BT=undefined`; (2) generate unique Process IDs in `addProcess()` instead of `'P' + (state.processes.length + 1)`; (3) prevent `setInterval` race conditions in `liveStep()` when clicking Step rapidly; and (4) render CPU Idle gaps as visual blocks in `renderResult()` Gantt Chart so total width reaches 100% and time labels align.

**Acceptance criteria:**
- [ ] `updateLiveUI()` displays valid `AT` and `BT` values during Live Simulation.
- [ ] Deleting a middle process and adding a new one never produces duplicate Process IDs.
- [ ] Rapidly clicking `Step` in Live Simulation does not overlap `animInterval` with `livePlay()`.
- [ ] Gantt Chart renders explicit Idle blocks for CPU idle gaps, with total bar width equaling 100% and aligned time markers.

**Verification:**
- [ ] Manual check: Run a simulation with idle gaps (e.g., first process `AT > 0`), test `addProcess()` after deleting `P2`, and rapidly click `Step` in Live Simulation.

**Dependencies:** Task 1

**Files likely touched:**
- `index.html`

**Estimated scope:** S (1 file)

---

### Checkpoint: After Tasks 1–2
- [ ] `index.html` opens cleanly in browser
- [ ] All 4 runtime/UI bugs are resolved without regressions

---

## Phase 2: Micro-Learning Modules (`#page-learning` Refactor)

### Task 3: Split `#page-learning` into 5 Sequential Micro-Learning Modules
**Description:** Replace the monolithic `#page-learning` content with 5 focused micro-learning modules (1 concept per screen/step):
1. **Modul 1 — Konsep Dasar & Analogi:** Why CPU scheduling is needed + cashier queue analogy.
2. **Modul 2 — Parameter Proses (`AT` vs `BT`):** Difference between Arrival Time and Burst Time, plus Ready Queue concept.
3. **Modul 3 — Mekanisme Non-Preemptive & Tie-Breaker:** Meaning of Non-Preemptive and tie-breaking when `BT` is equal.
4. **Modul 4 — Dampak & Risiko (*Starvation* & *CPU Idle*):** When CPU is idle and why large `BT` processes can starve.
5. **Modul 5 — Perhitungan (`CT`, `TAT`, `WT`, `RT`):** Formulas introduced only after concepts, each with 1 visual Gantt Chart example.

**Acceptance criteria:**
- [ ] `#page-learning` displays one module at a time with Next/Previous navigation and module indicator (`Modul X dari 5`).
- [ ] All 5 modules cover the exact pedagogical scope defined in Section 3.1 of `HASIL_ANALISA_REVISI.md`.
- [ ] Formulas (`CT`, `TAT`, `WT`, `RT`) appear only in Modul 5 with visual Gantt Chart examples.

**Verification:**
- [ ] Manual check: Navigate through Modul 1 to Modul 5 in `#page-learning` and verify layout, readability, and module transitions.

**Dependencies:** Task 1

**Files likely touched:**
- `index.html`

**Estimated scope:** M (1 file, multi-section UI + JS state)

---

### Task 4: Add Interactive Micro-Checks per Module
**Description:** Add a dedicated interactive micro-check at the end of each of the 5 modules so users actively verify understanding before advancing:
- Modul 1: 1 conceptual multiple-choice question (no formulas).
- Modul 2: Interactive Ready Queue ordering/selection at a given time `T`.
- Modul 3: Mini 2–3 process simulation where user predicts which process the CPU selects.
- Modul 4: Short case study choosing the scenario most likely to cause *starvation*.
- Modul 5: 1 guided calculation check using the visual Gantt Chart example.

**Acceptance criteria:**
- [ ] Each module (1–5) has an interactive micro-check with immediate feedback (correct/incorrect + brief explanation).
- [ ] Completing a micro-check marks that module as completed in application state.

**Verification:**
- [ ] Manual check: Complete all 5 micro-checks and verify feedback messages and completion state updates.

**Dependencies:** Task 3

**Files likely touched:**
- `index.html`

**Estimated scope:** M (1 file, interactive quiz logic + UI)

---

### Checkpoint: After Tasks 3–4
- [ ] All 5 micro-learning modules and their micro-checks work end-to-end
- [ ] No cognitive overload (1 concept per screen)

---

## Phase 3: Guided Learning Path & Interactive Simulation

### Task 5: Implement Guided Learning Path & Progress Tracker
**Description:** Add a linear Guided Learning Path (**Pahami Konsep (Modul 1–5) → Coba Prediksi (Live Simulation) → Eksperimen (Simulation Lab) → Evaluasi (Challenge Mode)**) and display a learning progress bar (e.g., `3/5 Modul Selesai`) in both the Dashboard and Sidebar, persisted in `localStorage`.

**Acceptance criteria:**
- [ ] Dashboard and Sidebar display a live learning progress bar (`X/5 Modul Selesai` + next recommended step).
- [ ] Progress persists across page reloads via `localStorage`.
- [ ] Clear visual guidance directs new users through the 4-stage learning path.

**Verification:**
- [ ] Manual check: Complete 2 modules, reload `index.html`, and verify Dashboard/Sidebar progress bar reflects `2/5 Modul Selesai`.

**Dependencies:** Task 4

**Files likely touched:**
- `index.html`

**Estimated scope:** S (1 file)

---

### Task 6: Add "Tebak Proses Berikutnya" (Interactive Prediction) to Live Simulation
**Description:** Add an Interactive Prediction mode in `Live Simulation` that pauses before the CPU selects the next process from the Ready Queue, prompting the user to predict which process will run next and giving immediate conceptual feedback.

**Acceptance criteria:**
- [ ] Toggle/mode for "Tebak Proses Berikutnya" is available in `Live Simulation`.
- [ ] Simulation pauses before each CPU selection step, highlights the Ready Queue, and lets the user pick the next process.
- [ ] Correct/incorrect feedback explains *why* SJF chose that process (shortest `BT`, tie-breaker, etc.) before resuming.

**Verification:**
- [ ] Manual check: Enable prediction mode in `Live Simulation`, run a multi-process scenario, and test both correct and incorrect predictions.

**Dependencies:** Task 2

**Files likely touched:**
- `index.html`

**Estimated scope:** M (1 file)

---

### Task 7: Enhance Simulation Lab Explanation & Analytics Auto-Interpretation
**Description:** (1) In `Simulation Lab`, display the decision explanation (*Why This Process?*) side-by-side with the Gantt Chart instead of hiding it in a separate tab. (2) In `Analytics`, add 1–2 sentences of automatic interpretation below each `Chart.js` visualization explaining what the numbers mean for CPU efficiency and waiting time.

**Acceptance criteria:**
- [ ] `Simulation Lab` shows Gantt Chart and *Why This Process?* explanation simultaneously without requiring a tab switch.
- [ ] Each chart in `Analytics` dynamically generates a 1–2 sentence interpretation based on the current simulation results (e.g., identifying the process with highest `WT` and why).

**Verification:**
- [ ] Manual check: Run a simulation in `Simulation Lab` and inspect both the side-by-side explanation and `Analytics` chart interpretations.

**Dependencies:** Task 2

**Files likely touched:**
- `index.html`

**Estimated scope:** S (1 file)

---

### Task 8: Apply `apple-design` UI/UX Overhaul (`Planning/UI_UX_DESIGN.md`)
**Description:** Overhaul the visual design system and interaction layer in `index.html` following `Planning/UI_UX_DESIGN.md`: group the sidebar into a 3-phase Guided Learning Path, apply translucent surfaces (`backdrop-filter`) and Apple-grade design tokens, implement responsive pointer-down feedback and spring-physics motion, and respect `prefers-reduced-motion`.

**Acceptance criteria:**
- [ ] Sidebar is restructured into the 3-phase Guided Learning Path layout with clear visual hierarchy.
- [ ] CSS design tokens and translucent surfaces (`backdrop-filter`) are applied consistently across cards, panels, and navigation.
- [ ] Interactive controls use pointer-down feedback and spring-physics transitions.
- [ ] `@media (prefers-reduced-motion: reduce)` disables or simplifies motion/animations.

**Verification:**
- [ ] Manual check: Inspect UI in browser, test pointer-down/hover/transition feel, and toggle `prefers-reduced-motion: reduce` in DevTools to verify animations respect the setting.

**Dependencies:** Task 1

**Files likely touched:**
- `index.html`

**Estimated scope:** M (1 file, CSS tokens + layout + motion)

---

### Checkpoint: Complete (After Tasks 5–8)
- [ ] All 8 tasks verified in browser
- [ ] Guided Learning Path, 5 Micro-Learning Modules, `apple-design` UI/UX Overhaul, Interactive Live Simulation, Side-by-Side Simulation Lab, Analytics Interpretations, and all 5 Bug Fixes work together without console errors
