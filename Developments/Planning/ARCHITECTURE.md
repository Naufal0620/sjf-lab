# System & Technical Architecture — SJF LAB (Interactive CPU Scheduler)

**Role:** System Architect (Winston)  
**Source of Truth:** [`HASIL_ANALISA_REVISI.md`](file:///C:/Users/Nexust/Documents/Kuliah/Semester%203/Blok%202/3KOM40111%20-%20SISTEM%20OPERASI/Projek/HASIL_ANALISA_REVISI.md)  
**Target Deliverable:** Static, zero-build client-side web application (`index.html`)

---

## 1. Architectural Overview & Principles

SJF LAB is a **client-side, zero-backend educational web application** designed to teach Shortest Job First (SJF) Non-Preemptive CPU Scheduling through **scaffolded micro-learning** and **interactive prediction-based simulation**.

### Core Design Principles
1. **Zero-Build / Boring Technology:** Pure HTML5, CSS3, and Vanilla ES6+ JavaScript (plus `Chart.js` via CDN for analytics). Runs directly in any modern browser by opening `index.html`—no bundler, Node.js server, or database required.
2. **Pedagogy-First State Machine:** The application is structured around a **Guided Learning Path** (`Modules 1–5 → Interactive Live Simulation → Simulation Lab → Challenge Mode`), tracked persistently in `localStorage`.
3. **Deterministic Simulation Engine:** The SJF scheduling algorithm is a pure function that produces a complete, immutable execution trace (including `Idle` blocks, `AT`, `BT`, `Ready Queue` snapshots, and decision rationales) consumed uniformly by Simulation Lab, Live Simulation, and Analytics.

---

## 2. File & Module Organization

To match the zero-build, single-file portability target (`index.html`), the entire application is delivered as a **single self-contained `index.html`** with clearly separated internal `<style>` and `<script>` sections:

```text
Projek/
└── index.html                  # Single-file deliverable
    ├── <style>                 # Design tokens, layout, micro-learning & Gantt styles
    ├── <body>                  # App shell, semantic layout, 3-phase sidebar + main viewport
    └── <script>                # Modularized logical sections:
        ├── [1] state.js        # Centralized reactive state + localStorage persistence
        ├── [2] sjf-engine.js   # Pure SJF Non-Preemptive algorithm + trace & rationale generator
        ├── [3] learning-modules.js # 5 Micro-Learning modules + inline micro-checks
        ├── [4] live-sim.js     # Interactive Live Simulation (Play/Pause/Step + Prediction Mode)
        ├── [5] sim-lab.js      # Simulation Lab (Process CRUD, Gantt Chart with Idle, Side-by-Side Rationale)
        ├── [6] analytics.js    # Chart.js visualizations + automated textual interpretation
        └── [7] app.js          # Router/navigation, Learning Path progress bar, Challenge/Compare/History
```

---

## 3. Data & State Architecture (`state.js`)

All application state lives in a single structured `state` object, persisted selectively to `localStorage` under versioned keys (`sjf_lab_v2_*`).

### 3.1. State Schema
```javascript
const state = {
  // 1. Guided Learning Path & Progress
  learning: {
    currentModule: 1,              // 1..5
    completedModules: [],          // e.g. [1, 2]
    microCheckAnswers: {},         // { moduleId: { selected, isCorrect } }
    guidedMode: true               // Highlights recommended next step
  },

  // 2. Process Input List (Simulation Lab & Live Sim)
  nextProcessSeq: 4,               // Monotonic counter to prevent duplicate IDs
  processes: [
    { id: 'P1', at: 0, bt: 6 },
    { id: 'P2', at: 2, bt: 2 },
    { id: 'P3', at: 4, bt: 4 }
  ],

  // 3. Last Computed Simulation Result
  simulation: {
    schedule: [],                  // Timeline blocks (processes + CPU Idle)
    metrics: [],                   // Per-process CT, TAT, WT, RT
    summary: { avgTAT: 0, avgWT: 0, avgRT: 0, cpuUtil: 0, totalTime: 0 },
    stepLogs: []                   // Decision-point logs for "Why This Process?"
  },

  // 4. Live Simulation Controller State
  live: {
    isPlaying: false,
    timerId: null,                 // Single unified interval/timeout handle
    currentTime: 0,
    stepIndex: 0,
    predictionMode: true,          // "Tebak Proses Berikutnya"
    awaitingPrediction: false,     // Pauses execution until user picks a process
    predictionScore: { correct: 0, total: 0 }
  }
};
```

---

## 4. Core Component Design

### 4.1. Pure SJF Simulation Engine (`sjf-engine.js`)
**Responsibility:** Given `processes[]`, compute the exact Non-Preemptive SJF schedule, metrics, and human-readable decision rationales.

- **Tie-Breaker Rule:** Shortest `BT` → Earliest `AT` → Lowest Process ID.
- **Explicit `Idle` Block Generation:** Whenever `currentTime < nextAvailableAT` and the Ready Queue is empty, emit an explicit `{ type: 'IDLE', id: 'IDLE', start: currentTime, end: nextAT, duration: nextAT - currentTime }` block.
- **Complete Block Schema:** Every process block in `schedule[]` MUST include `{ type: 'PROCESS', id, at, bt, start, end, ct, tat, wt, rt, readyQueueSnapshot, reason }`.
  - `readyQueueSnapshot`: Array of `{ id, at, bt }` waiting at `start`.
  - `reason`: Auto-generated explanation (e.g., *"P2 dipilih karena memiliki Burst Time terkecil (2) di antara proses yang sudah tiba [P1, P2]."*).

### 4.2. Micro-Learning & Guided Path (`learning-modules.js`)
**Responsibility:** Replace the monolithic `#page-learning` with 5 focused, single-concept screens:
1. **Modul 1 — Konsep Dasar & Analogi:** Antrean kasir + 1 conceptual micro-check (no formulas).
2. **Modul 2 — Parameter Proses (`AT` vs `BT`):** Interactive Ready Queue sorting micro-check at time `T`.
3. **Modul 3 — Non-Preemptive & Tie-Breaker:** Mini 2–3 process prediction micro-check.
4. **Modul 4 — Dampak & Risiko (*Starvation* & *CPU Idle*):** Case-study micro-check identifying starvation risk.
5. **Modul 5 — Perhitungan (`CT`, `TAT`, `WT`, `RT`):** Formulas introduced *only after* concepts, each paired with a Gantt Chart visual example.

**Progress Indicator:** A persistent progress bar in the Sidebar and Dashboard (`X/5 Modul Selesai`) updates whenever a module's micro-check is completed.

### 4.3. Interactive Live Simulation (`live-sim.js`)
**Responsibility:** Transform passive animation into active learning via **Interactive Prediction Mode** (*"Tebak Proses Berikutnya"*).

- **Execution Loop:**
  1. Advance time `T` to the next decision point (when CPU becomes free and ≥1 process is in Ready Queue).
  2. If `predictionMode === true`, set `awaitingPrediction = true`, pause the timer, and prompt the user: *"Pada T = X, proses mana di Ready Queue yang akan dipilih CPU?"*
  3. On user selection: validate against `schedule[stepIndex].id`, show immediate feedback + `reason`, increment `predictionScore`, and resume.
- **Unified Timer Control:** Only **one** `timerId` exists in `state.live`. Both `livePlay()` and `liveStep()` clear any existing `timerId` before scheduling or advancing, eliminating race conditions.

### 4.4. Simulation Lab & Analytics (`sim-lab.js`, `analytics.js`)
- **Simulation Lab:** Displays the **Gantt Chart** (with proportional widths summing to `100%` including `IDLE` blocks) **side-by-side** with the **"Why This Process?"** decision rationale panel—no longer hidden in a 3rd tab.
- **Analytics:** Wraps `Chart.js` visualizations with an **Auto-Interpretation Engine** that generates 1–2 plain-language sentences explaining what the numbers mean (e.g., identifying which process suffered the highest `WT` due to longer `BT` or starvation).

---

## 5. Technical Bug Fixes (Mapped from `HASIL_ANALISA_REVISI.md`)

| # | Bug / Issue | Root Cause | Architectural Fix |
| :--- | :--- | :--- | :--- |
| 1 | `AT=undefined · BT=undefined` in `updateLiveUI()` | `schedule` objects omitted `at` and `bt` | `sjf-engine.js` includes `at` and `bt` on every `PROCESS` block in `schedule[]`. |
| 2 | Race condition in `liveStep()` | Local `animInterval` collided with `livePlay()` interval | Single `state.live.timerId` managed via `clearLiveTimer()` before every `Step` or `Play`. |
| 3 | Duplicate Process IDs on delete + add | Used `'P' + (state.processes.length + 1)` | Use monotonic `state.nextProcessSeq++` (`'P' + state.nextProcessSeq`). |
| 4 | `CPU Idle` blocks missing in Gantt Chart | `renderResult()` skipped idle gaps | `sjf-engine.js` emits explicit `IDLE` blocks; renderer draws them with distinct hatched/muted styling so total width = `100%`. |
| 5 | `.txt` file extension | Source saved as `PROJECT MEDIA PEMBELAJARAN.txt` | Rename/migrate entry point to `index.html` for direct browser execution. |

---

## 6. Verification & Acceptance Criteria

1. **Direct Execution:** Opening `index.html` in a browser loads without console errors.
2. **Guided Flow:** User can complete Modules 1–5 sequentially, see `5/5` progress in Dashboard/Sidebar, and transition to Live Simulation.
3. **Prediction Mode:** Live Simulation pauses at decision points, validates user's next-process guess, and displays `AT` and `BT` without `undefined`.
4. **Gantt & ID Integrity:** Deleting `P2` and adding a new process generates `P4` (no duplicate `P3`); idle gaps render visibly in the Gantt Chart with total width = `100%`.
