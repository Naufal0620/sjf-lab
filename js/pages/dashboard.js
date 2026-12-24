// Dashboard: sinkronisasi progres belajar & daftar modul dari localStorage (sjf_lab_v2_learning)
(function () {
  const LEARNING_KEY = 'sjf_lab_v2_learning';
  const MODULES = [
    { id: 1, title: 'Konsep Dasar & Analogi' },
    { id: 2, title: 'Parameter Proses (AT vs BT) & Ready Queue' },
    { id: 3, title: 'Mekanisme Non-Preemptive & Tie-Breaker' },
    { id: 4, title: 'Dampak & Risiko (Starvation & CPU Idle)' },
    { id: 5, title: 'Perhitungan (CT, TAT, WT, RT)' }
  ];

  function loadCompleted() {
    try {
      const raw = localStorage.getItem(LEARNING_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.completedModules)) {
          return parsed.completedModules;
        }
      }
    } catch (e) {
      // Abaikan error storage
    }
    return [];
  }

  function hydrateDashboard() {
    const completed = loadCompleted();
    const total = MODULES.length;
    const doneCount = Math.min(completed.length, total);
    const pct = Math.round((doneCount / total) * 100);

    const sideLabel = document.getElementById('progress-label');
    const sideFill = document.getElementById('progress-fill');
    const dashBadge = document.getElementById('dash-progress-badge');
    const dashFill = document.getElementById('dash-progress-fill');
    const dashNext = document.getElementById('dash-next-step');
    const modList = document.getElementById('dash-module-list');

    if (sideLabel) sideLabel.textContent = `${doneCount}/${total}`;
    if (sideFill) sideFill.style.width = `${pct}%`;
    if (dashBadge) dashBadge.textContent = `${doneCount}/${total} selesai`;
    if (dashFill) dashFill.style.width = `${pct}%`;

    const nextMod = MODULES.find(m => !completed.includes(m.id)) || null;

    if (dashNext) {
      if (!nextMod) {
        dashNext.textContent = 'Semua modul selesai. Lanjutkan ke Simulation Lab.';
      } else {
        dashNext.innerHTML = `Berikutnya: <strong>Modul ${nextMod.id} · ${nextMod.title}</strong>`;
      }
    }

    if (modList) {
      modList.innerHTML = MODULES.map(m => {
        const done = completed.includes(m.id);
        const unlocked = m.id === 1 || completed.includes(m.id - 1);
        const statusText = done ? 'Selesai' : (unlocked ? 'Lanjut' : 'Terkunci');
        const cls = `dash-mod-row${done ? ' is-done' : ''}${!unlocked ? ' is-locked' : ''}`;
        const num = done ? '✓' : String(m.id);
        if (unlocked) {
          return `<a class="${cls}" href="learning.html" onclick="try{const s=JSON.parse(localStorage.getItem('${LEARNING_KEY}')||'{}');s.currentModule=${m.id};localStorage.setItem('${LEARNING_KEY}',JSON.stringify(s));}catch(e){}"><span class="dash-mod-num">${num}</span><span class="dash-mod-title">${m.title}</span><span class="dash-mod-status">${statusText}</span></a>`;
        }
        return `<div class="${cls}" aria-disabled="true"><span class="dash-mod-num">${num}</span><span class="dash-mod-title">${m.title}</span><span class="dash-mod-status">${statusText}</span></div>`;
      }).join('');
    }

    if (window.lucide && typeof lucide.createIcons === 'function') {
      lucide.createIcons();
    }
  }

  window.updateProgressUI = hydrateDashboard;
  hydrateDashboard();
})();
