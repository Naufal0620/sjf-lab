# Product Requirements Document (PRD): SJF LAB — Interactive CPU Scheduler

## 1. Executive Summary

- **Problem Statement**: The current SJF LAB application (`PROJECT MEDIA PEMBELAJARAN.txt`) functions primarily as a calculation and visualization tool rather than a structured learning platform. It lacks a guided learning path, overwhelms students with a monolithic theory page (`#page-learning`), and contains 5 technical bugs (including `AT/BT undefined` in `updateLiveUI()`, `liveStep()` race conditions, duplicate process IDs, missing *CPU Idle* blocks in the Gantt Chart, and a `.txt` file extension).
- **Proposed Solution**: Transform SJF LAB into a scaffolded, micro-learning web application (`index.html`) featuring a 5-module interactive curriculum, a linear Guided Learning Path with progress tracking, an interactive *"Tebak Proses Berikutnya"* prediction mode in Live Simulation, side-by-side decision explanations in Simulation Lab, automated takeaway summaries in Analytics, and full resolution of all 5 identified technical bugs.
- **Success Criteria**:
  1. **Curriculum Completion**: 100% of `#page-learning` monolithic content is refactored into 5 distinct micro-learning modules, each paired with an interactive micro-check.
  2. **Guided Flow**: Users can view and track their progress (`X/5 Modul Selesai`) in both the Dashboard and Sidebar, following the linear path: `Konsep (Modul 1–5) → Prediksi (Live Simulation) → Eksperimen (Simulation Lab) → Evaluasi (Challenge Mode)`.
  3. **Interactive Prediction**: `Live Simulation` pauses before CPU process selection in prediction mode and validates the user's choice against the SJF non-preemptive algorithm.
  4. **Zero Known Bugs**: All 5 technical bugs listed in `HASIL_ANALISA_REVISI.md` are resolved, and the application runs directly in any modern browser as `index.html`.

---

## 2. User Experience & Functionality

### User Personas
- **Mahasiswa Sistem Operasi (Primary)**: Undergraduate Computer Science / Informatics students learning CPU Scheduling (specifically Non-Preemptive Shortest Job First) who need conceptual clarity before diving into `CT`, `TAT`, `WT`, and `RT` formulas.
- **Dosen / Asisten Praktikum (Secondary)**: Instructors demonstrating SJF mechanics, *Ready Queue* transitions, *CPU Idle* gaps, and *starvation* scenarios in class.

### User Stories & Acceptance Criteria

#### US-1: Micro-Learning Modules (`#page-learning`)
- **Story**: As a student, I want to learn SJF concepts in 5 bite-sized modules with a quick check after each, so that I don't experience cognitive overload.
- **Acceptance Criteria**:
  - Module 1 (Konsep Dasar & Analogi): Covers why CPU scheduling is needed using the cashier queue analogy + 1 conceptual micro-check (no formulas).
  - Module 2 (Parameter Proses `AT` vs `BT`): Differentiates Arrival Time and Burst Time and introduces *Ready Queue* + 1 interactive ordering micro-check at time `T`.
  - Module 3 (Non-Preemptive & Tie-Breaker): Explains non-preemptive execution and tie-breaking when `BT` is equal + 1 mini-simulation (2–3 processes) where the user predicts the CPU's choice.
  - Module 4 (Dampak & Risiko: *Starvation* & *CPU Idle*): Explains when CPU is idle and why large `BT` processes starve + 1 short case-study micro-check.
  - Module 5 (Perhitungan `CT`, `TAT`, `WT`, `RT`): Introduces formulas only after Modules 1–4, each accompanied by 1 visual Gantt Chart example.
  - Completing a module's micro-check marks that module as complete and updates the global progress state.

#### US-2: Guided Learning Path & Progress Tracker
- **Story**: As a new user, I want to see a clear learning path and my completion progress on the Dashboard and Sidebar, so that I know what to study next.
- **Acceptance Criteria**:
  - Dashboard and Sidebar display a learning progress indicator (e.g., `3/5 Modul Selesai`).
  - Dashboard highlights the recommended linear flow: `Pahami Konsep (Modul 1–5) → Coba Prediksi (Live Simulation) → Eksperimen (Simulation Lab) → Evaluasi (Challenge Mode)`.

#### US-3: Interactive Prediction in Live Simulation
- **Story**: As a student, I want Live Simulation to ask me which process the CPU will pick next before executing it, so that I actively test my understanding of the *Ready Queue*.
- **Acceptance Criteria**:
  - Live Simulation includes a *"Tebak Proses Berikutnya"* (Interactive Prediction) toggle/mode.
  - When enabled, the simulation pauses before each CPU scheduling decision and prompts the user to select the next process from the current *Ready Queue*.
  - Immediate feedback is shown (correct/incorrect with a brief SJF rule explanation) before advancing.

#### US-4: Side-by-Side Decision Explanation in Simulation Lab
- **Story**: As a student, I want to see *why* each process was chosen right next to the Gantt Chart, so that I don't miss the explanation hidden in a separate tab.
- **Acceptance Criteria**:
  - In `Simulation Lab`, the *"Why This Process?"* decision explanation is displayed side-by-side with the Gantt Chart rather than hidden in a 3rd tab.

#### US-5: Automated Analytics Interpretation
- **Story**: As a student, I want each Analytics chart to include a 1–2 sentence automated conclusion, so that I understand what the numbers mean for CPU efficiency.
- **Acceptance Criteria**:
  - Each `Chart.js` visualization in `Analytics` renders a dynamically generated 1–2 sentence takeaway (e.g., identifying which process has the highest Waiting Time and why).

#### US-6: Technical Bug Fixes
- **Story**: As a user, I want the simulator to run without undefined values, race conditions, duplicate IDs, or broken Gantt Chart widths.
- **Acceptance Criteria**:
  - `runSJF()` includes `at` and `bt` properties on `schedule` items so `updateLiveUI()` never displays `AT=undefined · BT=undefined`.
  - `liveStep()` and `livePlay()` share or properly clear interval timers so rapid `Step` clicks never cause a race condition.
  - `addProcess()` generates unique Process IDs (e.g., tracking a monotonic counter or max existing ID) so deleting and adding processes never creates duplicate IDs.
  - `renderResult()` renders *CPU Idle* gaps as visual blocks in the Gantt Chart so total width equals `100%` and time labels align accurately.
  - Application is saved and served as `index.html` (replacing `.txt` extension).

### Non-Goals
- Server-side backend, user authentication, or cloud database (all persistence remains client-side via `localStorage`).
- Preemptive SJF (SRTF) or other scheduling algorithms (scope is strictly Non-Preemptive SJF).
- Mobile native app packaging.

---

## 3. AI System Requirements
- **Not Applicable**: SJF LAB is a deterministic, rule-based educational simulator. Automated Analytics interpretations are generated via deterministic template logic over calculated metrics (`CT`, `TAT`, `WT`, `RT`), requiring no LLM or external AI APIs.

---

## 4. Technical Specifications

### Architecture Overview
- **Single-Page Client-Side Web Application**: Delivered as `index.html` (vanilla HTML5, CSS3, JavaScript ES6+) with `Chart.js` for Analytics visualizations.
- **State Management**: Centralized client-side `state` object persisted to `localStorage` under `sjf_lab_v2_*` keys (storing simulation history, compare scenarios, and `state.learning` for Modules 1–5).
- **Core Modules**:
  - `LearningEngine`: Manages the 5 micro-learning modules, micro-check validation, and progress persistence.
  - `SJFScheduler` (`runSJF()`): Computes non-preemptive SJF schedule including `at`, `bt`, `ct`, `tat`, `wt`, `rt`, and explicit `idle` blocks.
  - `LiveSimulator`: Manages step/play execution with a single unified timer/state machine and interactive prediction pause hooks.
  - `GanttRenderer` (`renderResult()`): Renders proportional process and *CPU Idle* blocks totaling `100%` width.

### Integration Points
- **Browser `localStorage`**: Persists `state.learning` (`sjf_lab_v2_*` keys) alongside existing simulation history.
- **Chart.js (CDN)**: Renders bar/line charts in `Analytics`.

### Security & Privacy
- All computation and storage occur locally in the user's browser; no PII or external network transmission is involved.

---

## 5. Risks & Roadmap

### Phased Rollout
- **MVP (v1.0)**:
  - Rename/convert `PROJECT MEDIA PEMBELAJARAN.txt` to `index.html` and fix all 5 technical bugs.
  - Refactor `#page-learning` into 5 micro-learning modules with micro-checks.
  - Add Learning Path & Progress Tracker to Dashboard and Sidebar.
- **v1.1**:
  - Add *"Tebak Proses Berikutnya"* interactive prediction mode to `Live Simulation`.
  - Move *"Why This Process?"* side-by-side with Gantt Chart in `Simulation Lab`.
  - Add automated 1–2 sentence interpretations to `Analytics` charts.

### Technical Risks
- **State Migration**: Existing `localStorage` data from older versions may lack `state.learning`; initialize default `state.learning` safely if missing.
- **Timer Synchronization**: Rapid user clicks on `Play`, `Pause`, and `Step` in `Live Simulation` require strict interval cleanup before starting any new animation tick.
