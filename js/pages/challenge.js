// Challenge Mode: 5 soal interaktif SJF Non-Preemptive dengan gaya tab seperti halaman Belajar
const CHALLENGE_STORAGE_KEY = 'sjf_lab_v2_challenge';

const CHALLENGES = [
  {
    id: 1,
    shortTitle: 'Kasus Dasar',
    title: 'Susun Urutan Eksekusi Dasar',
    prompt: 'Klik proses sesuai urutan eksekusi SJF Non-Preemptive dari awal hingga selesai.',
    type: 'sequence',
    processes: [
      { id: 'P1', at: 0, bt: 6 },
      { id: 'P2', at: 2, bt: 2 },
      { id: 'P3', at: 4, bt: 4 }
    ]
  },
  {
    id: 2,
    shortTitle: 'Tie-Breaker',
    title: 'Urutan dengan Nilai BT Sama',
    prompt: 'Jika nilai BT sama, gunakan aturan tie-breaker (AT paling awal, lalu ID terkecil).',
    type: 'sequence',
    processes: [
      { id: 'P1', at: 0, bt: 5 },
      { id: 'P2', at: 1, bt: 3 },
      { id: 'P3', at: 2, bt: 3 },
      { id: 'P4', at: 2, bt: 3 }
    ]
  },
  {
    id: 3,
    shortTitle: 'CPU Idle',
    title: 'Kasus dengan Jeda CPU Idle',
    prompt: 'Susun urutan proses berikut (abaikan blok IDLE, cukup pilih urutan prosesnya saja).',
    type: 'sequence',
    processes: [
      { id: 'P1', at: 0, bt: 3 },
      { id: 'P2', at: 6, bt: 4 },
      { id: 'P3', at: 7, bt: 2 }
    ]
  },
  {
    id: 4,
    shortTitle: 'Hitung WT',
    title: 'Hitung Waiting Time (WT)',
    prompt: 'Masukkan nilai Waiting Time (WT) untuk proses yang diminta berdasarkan jadwal SJF.',
    type: 'metrics',
    targetId: 'P2',
    processes: [
      { id: 'P1', at: 0, bt: 6 },
      { id: 'P2', at: 2, bt: 2 },
      { id: 'P3', at: 4, bt: 4 }
    ]
  },
  {
    id: 5,
    shortTitle: 'Avg WT',
    title: 'Hitung Rata-Rata Waiting Time',
    prompt: 'Hitung rata-rata Waiting Time (Avg WT) dari seluruh proses berikut (gunakan titik desimal jika perlu, mis. 2.67).',
    type: 'avg_wt',
    processes: [
      { id: 'P1', at: 0, bt: 7 },
      { id: 'P2', at: 2, bt: 4 },
      { id: 'P3', at: 4, bt: 1 },
      { id: 'P4', at: 5, bt: 4 }
    ]
  }
];

const challengeState = {
  currentId: 1,
  completed: [],
  sequencePick: [],
  feedback: null
};

let challengeConfettiTimer = null;

function loadChallengeState() {
  try {
    const raw = localStorage.getItem(CHALLENGE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.completed)) challengeState.completed = parsed.completed;
      if (typeof parsed.currentId === 'number') challengeState.currentId = parsed.currentId;
    }
  } catch (e) {
    // Abaikan error storage
  }
}

function saveChallengeState() {
  try {
    localStorage.setItem(CHALLENGE_STORAGE_KEY, JSON.stringify({
      completed: challengeState.completed,
      currentId: challengeState.currentId
    }));
  } catch (e) {
    // Abaikan error storage
  }
}

function updateChallengeProgressUI() {
  const doneCount = challengeState.completed.length;
  const pct = (doneCount / CHALLENGES.length) * 100;
  const lbl = document.getElementById('challenge-progress-label');
  const fill = document.getElementById('challenge-progress-fill');
  if (lbl) lbl.textContent = `${doneCount}/${CHALLENGES.length}`;
  if (fill) fill.style.width = `${pct}%`;
}

function isChallengeUnlocked(id) {
  if (id <= 1) return true;
  return challengeState.completed.includes(id - 1);
}

function goToChallenge(id) {
  const target = Math.max(1, Math.min(CHALLENGES.length, id));
  if (!isChallengeUnlocked(target)) return;
  challengeState.currentId = target;
  challengeState.sequencePick = [];
  challengeState.feedback = null;
  saveChallengeState();
  renderChallenge();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function pickSequenceProcess(procId) {
  if (challengeState.sequencePick.includes(procId)) return;
  challengeState.sequencePick.push(procId);
  challengeState.feedback = null;
  renderChallenge();
}

function resetSequencePick() {
  challengeState.sequencePick = [];
  challengeState.feedback = null;
  renderChallenge();
}

function checkChallengeAnswer() {
  const ch = CHALLENGES.find(c => c.id === challengeState.currentId) || CHALLENGES[0];
  const sim = runSJF(ch.processes);
  const expectedOrder = sim.schedule.filter(b => b.type === 'PROCESS').map(b => b.id);

  let isCorrect = false;
  let detailMsg = '';

  if (ch.type === 'sequence') {
    if (challengeState.sequencePick.length !== ch.processes.length) {
      challengeState.feedback = { ok: false, msg: 'Pilih semua proses terlebih dahulu sebelum mengecek jawaban.' };
      renderChallenge();
      return;
    }
    isCorrect = expectedOrder.every((id, idx) => id === challengeState.sequencePick[idx]);
    detailMsg = isCorrect
      ? `Benar! Urutan eksekusi SJF yang tepat adalah ${expectedOrder.join(', ')}.`
      : `Belum tepat. Urutan yang benar adalah ${expectedOrder.join(', ')}.`;
  } else if (ch.type === 'metrics') {
    const wtInput = document.getElementById('ch-wt-input');
    const tatInput = document.getElementById('ch-tat-input');
    const userWt = parseFloat(wtInput ? wtInput.value : '');
    const userTat = parseFloat(tatInput ? tatInput.value : '');
    const target = sim.metrics.find(m => m.id === ch.targetId);
    if (Number.isNaN(userWt) || Number.isNaN(userTat)) {
      challengeState.feedback = { ok: false, msg: 'Isi nilai WT dan TAT terlebih dahulu.' };
      renderChallenge();
      return;
    }
    isCorrect = Math.abs(userWt - target.wt) < 0.01 && Math.abs(userTat - target.tat) < 0.01;
    detailMsg = isCorrect
      ? `Benar! Untuk ${target.id}, CT = ${target.ct}, TAT = ${target.tat}, dan WT = ${target.wt}.`
      : `Belum tepat. Untuk ${target.id}: CT = ${target.ct}, TAT = CT - AT = ${target.tat}, WT = TAT - BT = ${target.wt}.`;
  } else if (ch.type === 'avg_wt') {
    const avgInput = document.getElementById('ch-avgwt-input');
    const userAvg = parseFloat(avgInput ? avgInput.value : '');
    if (Number.isNaN(userAvg)) {
      challengeState.feedback = { ok: false, msg: 'Isi nilai rata-rata WT terlebih dahulu.' };
      renderChallenge();
      return;
    }
    isCorrect = Math.abs(userAvg - sim.summary.avgWT) <= 0.05;
    detailMsg = isCorrect
      ? `Benar! Urutan ${expectedOrder.join(', ')} menghasilkan Avg WT = ${sim.summary.avgWT.toFixed(2)}.`
      : `Belum tepat. Urutan yang benar: ${expectedOrder.join(', ')} dengan Avg WT = ${sim.summary.avgWT.toFixed(2)}.`;
  }

  challengeState.feedback = { ok: isCorrect, msg: detailMsg };
  if (isCorrect && !challengeState.completed.includes(ch.id)) {
    challengeState.completed.push(ch.id);
    saveChallengeState();
  }
  renderChallenge();
}

function fireChallengeConfetti() {
  if (typeof confetti !== 'function') return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const colors = ['#18181B', '#3F3F46', '#71717A', '#A1A1AA', '#F4F4F5'];
  const defaults = { spread: 70, ticks: 180, gravity: 0.95, zIndex: 220, colors };

  confetti({ ...defaults, particleCount: 90, origin: { x: 0.5, y: 0.62 }, scalar: 1.0 });
  confetti({ ...defaults, particleCount: 45, angle: 60, origin: { x: 0.15, y: 0.72 }, scalar: 0.9 });
  confetti({ ...defaults, particleCount: 45, angle: 120, origin: { x: 0.85, y: 0.72 }, scalar: 0.9 });

  let bursts = 0;
  clearInterval(challengeConfettiTimer);
  challengeConfettiTimer = setInterval(() => {
    bursts += 1;
    confetti({ ...defaults, particleCount: 28, spread: 90, startVelocity: 28, origin: { x: 0.2 + Math.random() * 0.6, y: 0.25 + Math.random() * 0.2 }, scalar: 0.8 });
    if (bursts >= 3) {
      clearInterval(challengeConfettiTimer);
      challengeConfettiTimer = null;
    }
  }, 420);
}

function showChallengeCompletion() {
  const modal = document.getElementById('challenge-complete-modal');
  if (!modal) return;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  if (window.lucide && typeof lucide.createIcons === 'function') lucide.createIcons();
  fireChallengeConfetti();
}

function closeChallengeCompleteModal() {
  const modal = document.getElementById('challenge-complete-modal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  clearInterval(challengeConfettiTimer);
  challengeConfettiTimer = null;
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeChallengeCompleteModal();
});

function renderChallenge() {
  const ch = CHALLENGES.find(c => c.id === challengeState.currentId) || CHALLENGES[0];
  const isDone = challengeState.completed.includes(ch.id);

  const sidebarList = document.getElementById('challenge-sidebar-list');
  if (sidebarList) {
    sidebarList.innerHTML = CHALLENGES.map(c => {
      const done = challengeState.completed.includes(c.id);
      const active = c.id === ch.id;
      const unlocked = isChallengeUnlocked(c.id);
      return `
        <button class="learning-mod-btn ${active ? 'active' : ''} ${done ? 'done' : ''}" ${unlocked ? `onclick="goToChallenge(${c.id})"` : 'disabled style="opacity:0.45;cursor:not-allowed;"'} title="${unlocked ? c.shortTitle : 'Selesaikan soal sebelumnya terlebih dahulu'}">
          <span class="learning-mod-num">${done ? '✓' : c.id}</span>
          <span>${c.shortTitle}</span>
        </button>
      `;
    }).join('');
  }

  const titleEl = document.getElementById('challenge-page-title');
  if (titleEl) titleEl.textContent = ch.title;

  const dotsEl = document.getElementById('challenge-dots');
  if (dotsEl) {
    dotsEl.innerHTML = CHALLENGES.map(c => {
      const doneCls = challengeState.completed.includes(c.id) ? 'done' : '';
      const actCls = c.id === ch.id ? 'active' : '';
      return `<span class="module-dot ${doneCls} ${actCls}" title="Soal ${c.id}"></span>`;
    }).join('');
  }

  const tableRows = ch.processes.map(p => `
    <tr>
      <td class="mono"><strong>${p.id}</strong></td>
      <td class="mono">${p.at}</td>
      <td class="mono">${p.bt}</td>
    </tr>
  `).join('');

  let interactiveHtml = '';
  if (ch.type === 'sequence') {
    const slotsHtml = ch.processes.map((_, idx) => {
      const pickedId = challengeState.sequencePick[idx];
      return `
        <span class="challenge-slot ${pickedId ? 'filled' : ''}">
          <span class="challenge-slot-index">${idx + 1}</span>
          <span class="challenge-slot-value">${pickedId || '—'}</span>
        </span>`;
    }).join('');
    interactiveHtml = `
      <div class="challenge-answer-card">
        <div class="challenge-answer-head">
          <div class="challenge-answer-title">
            <span class="challenge-answer-icon" aria-hidden="true"><i data-lucide="list-ordered" style="width:16px;height:16px;"></i></span>
            <div>
              <p class="challenge-answer-eyebrow">Jawaban Kamu</p>
              <h4>Susun Urutan Eksekusi</h4>
            </div>
          </div>
          <span class="badge challenge-progress-badge">${challengeState.sequencePick.length}/${ch.processes.length} dipilih</span>
        </div>
        <div class="challenge-answer-body">
          <div class="challenge-field-block">
            <div class="challenge-field-label">
              <span>Urutan eksekusi</span>
              <span class="challenge-field-hint">Klik proses di bawah untuk mengisi slot</span>
            </div>
            <div class="challenge-slots" aria-label="Slot urutan eksekusi">${slotsHtml}</div>
          </div>
          <div class="challenge-field-block">
            <div class="challenge-field-label">
              <span>Pilih proses</span>
            </div>
            <div class="predict-options challenge-pick-options">
              ${ch.processes.map(p => {
                const picked = challengeState.sequencePick.includes(p.id);
                return `
                  <button class="predict-chip challenge-pick-chip ${picked ? 'is-picked' : ''}" ${picked ? 'disabled aria-disabled="true"' : `onclick="pickSequenceProcess('${p.id}')"`}>
                    <span class="challenge-pick-id">${p.id}</span>
                    <span class="challenge-pick-meta">AT ${p.at} · BT ${p.bt}</span>
                  </button>`;
              }).join('')}
            </div>
          </div>
        </div>
        <div class="challenge-answer-actions">
          <button class="btn btn-primary" onclick="checkChallengeAnswer()">Cek Jawaban</button>
          <button class="btn btn-secondary" onclick="resetSequencePick()">Ulangi Pilihan</button>
        </div>
      </div>
    `;
  } else if (ch.type === 'metrics') {
    interactiveHtml = `
      <div class="challenge-answer-card">
        <div class="challenge-answer-head">
          <div class="challenge-answer-title">
            <span class="challenge-answer-icon" aria-hidden="true"><i data-lucide="calculator" style="width:16px;height:16px;"></i></span>
            <div>
              <p class="challenge-answer-eyebrow">Jawaban Kamu</p>
              <h4>Hitung Nilai untuk ${ch.targetId}</h4>
            </div>
          </div>
          <span class="badge challenge-progress-badge">Isi Angka</span>
        </div>
        <div class="challenge-answer-body">
          <p class="challenge-field-hint" style="margin:0;">Gunakan hasil penjadwalan SJF untuk menentukan nilai proses target.</p>
          <div class="challenge-metric-grid">
            <div class="field challenge-metric-field">
              <label for="ch-tat-input">Turnaround Time (TAT)</label>
              <div class="challenge-input-wrap">
                <input type="number" id="ch-tat-input" step="1" placeholder="0" />
                <span class="challenge-input-unit">ms</span>
              </div>
            </div>
            <div class="field challenge-metric-field">
              <label for="ch-wt-input">Waiting Time (WT)</label>
              <div class="challenge-input-wrap">
                <input type="number" id="ch-wt-input" step="1" placeholder="0" />
                <span class="challenge-input-unit">ms</span>
              </div>
            </div>
          </div>
        </div>
        <div class="challenge-answer-actions">
          <button class="btn btn-primary" onclick="checkChallengeAnswer()">Cek Jawaban</button>
        </div>
      </div>
    `;
  } else if (ch.type === 'avg_wt') {
    interactiveHtml = `
      <div class="challenge-answer-card">
        <div class="challenge-answer-head">
          <div class="challenge-answer-title">
            <span class="challenge-answer-icon" aria-hidden="true"><i data-lucide="sigma" style="width:16px;height:16px;"></i></span>
            <div>
              <p class="challenge-answer-eyebrow">Jawaban Kamu</p>
              <h4>Hitung Average Waiting Time</h4>
            </div>
          </div>
          <span class="badge challenge-progress-badge">Isi Angka</span>
        </div>
        <div class="challenge-answer-body">
          <p class="challenge-field-hint" style="margin:0;">Masukkan rata-rata WT dari seluruh proses. Desimal diperbolehkan.</p>
          <div class="challenge-metric-grid challenge-metric-grid-single">
            <div class="field challenge-metric-field">
              <label for="ch-avgwt-input">Average Waiting Time (Avg WT)</label>
              <div class="challenge-input-wrap">
                <input type="number" id="ch-avgwt-input" step="0.01" placeholder="0.00" />
                <span class="challenge-input-unit">ms</span>
              </div>
            </div>
          </div>
        </div>
        <div class="challenge-answer-actions">
          <button class="btn btn-primary" onclick="checkChallengeAnswer()">Cek Jawaban</button>
        </div>
      </div>
    `;
  }

  const fbHtml = challengeState.feedback
    ? `<div class="quiz-feedback show ${challengeState.feedback.ok ? 'ok' : 'err'}" style="margin-top:14px;">${challengeState.feedback.msg}</div>`
    : '';

  const arrowLeft = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 12H5M11 19l-7-7 7-7"/></svg>';
  const arrowRight = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>';

  const container = document.getElementById('challenge-container');
  if (container) {
    container.innerHTML = `
      <div class="learning-card-body">
        <p style="font-size:14.5px;margin-bottom:14px;">${ch.prompt}</p>
        <table>
          <thead>
            <tr>
              <th>Proses</th>
              <th>Arrival Time (AT)</th>
              <th>Burst Time (BT)</th>
            </tr>
          </thead>
          <tbody>${tableRows}</tbody>
        </table>
        ${interactiveHtml}
        ${fbHtml}
      </div>
      <div class="learning-card-footer">
        <button class="btn btn-secondary btn-icon" ${ch.id === 1 ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : `onclick="goToChallenge(${ch.id - 1})"`}>${arrowLeft}<span>Sebelumnya</span></button>
        ${ch.id < CHALLENGES.length
          ? `<button class="btn btn-primary btn-icon" ${!isDone ? 'disabled style="opacity:0.45;cursor:not-allowed;" title="Jawab dengan benar untuk lanjut"' : `onclick="goToChallenge(${ch.id + 1})"`}><span>Selanjutnya</span>${arrowRight}</button>`
          : `<button class="btn btn-primary btn-icon" ${!isDone ? 'disabled style="opacity:0.45;cursor:not-allowed;" title="Jawab dengan benar untuk menyelesaikan pembelajaran"' : `onclick="showChallengeCompletion()"`}><span>Selesai</span>${arrowRight}</button>`
        }
      </div>
    `;
  }

  if (window.lucide && typeof lucide.createIcons === 'function') lucide.createIcons();
  updateChallengeProgressUI();
}

loadChallengeState();
