    // =========================================================
    // [1] STATE & PERSISTENCE
    // =========================================================
    const PROCESS_COLORS = ['#0071e3', '#34c759', '#ff9500', '#af52de', '#ff2d55', '#5856d6', '#00c7be'];

    const state = {
      learning: {
        currentModule: 1,
        completedModules: [],
        microCheckAnswers: {},
        guidedMode: true
      },
      nextProcessSeq: 4,
      processes: [
        { id: 'P1', at: 0, bt: 6 },
        { id: 'P2', at: 2, bt: 2 },
        { id: 'P3', at: 4, bt: 4 }
      ],
      simulation: {
        schedule: [],
        metrics: [],
        summary: { avgTAT: 0, avgWT: 0, avgRT: 0, cpuUtil: 0, totalTime: 0 },
        stepLogs: []
      },
      live: {
        isPlaying: false,
        timerId: null,
        currentTime: 0,
        stepIndex: 0,
        predictMode: false,
        awaitingPrediction: false,
        predictScore: { correct: 0, total: 0 }
      }
    };

    // =========================================================
    // [2] PURE SJF NON-PREEMPTIVE ENGINE
    // =========================================================
    function runSJF(processes) {
      if (!processes || processes.length === 0) {
        return {
          schedule: [],
          metrics: [],
          summary: { avgTAT: 0, avgWT: 0, avgRT: 0, cpuUtil: 0, totalTime: 0 },
          stepLogs: []
        };
      }

      const remaining = processes.map(p => ({ ...p }));
      const schedule = [];
      const metrics = [];
      const stepLogs = [];
      let currentTime = 0;
      let totalBusyTime = 0;

      while (remaining.length > 0) {
        const available = remaining.filter(p => p.at <= currentTime);

        if (available.length === 0) {
          const nextAT = Math.min(...remaining.map(p => p.at));
          schedule.push({
            type: 'IDLE',
            id: 'IDLE',
            start: currentTime,
            end: nextAT,
            duration: nextAT - currentTime
          });
          currentTime = nextAT;
          continue;
        }

        // Tie-breaker: Shortest BT -> Earliest AT -> Lowest ID
        available.sort((a, b) => {
          if (a.bt !== b.bt) return a.bt - b.bt;
          if (a.at !== b.at) return a.at - b.at;
          return a.id.localeCompare(b.id, undefined, { numeric: true });
        });

        const chosen = available[0];
        const readyQueueSnapshot = available.map(p => ({ id: p.id, at: p.at, bt: p.bt }));
        const start = currentTime;
        const end = start + chosen.bt;
        const ct = end;
        const tat = ct - chosen.at;
        const wt = tat - chosen.bt;
        const rt = start - chosen.at;
        const reason = `${chosen.id} dipilih pada T=${start} karena memiliki Burst Time terkecil (${chosen.bt}) di Ready Queue [${readyQueueSnapshot.map(p => p.id).join(', ')}].`;

        const block = {
          type: 'PROCESS',
          id: chosen.id,
          at: chosen.at,
          bt: chosen.bt,
          start,
          end,
          ct,
          tat,
          wt,
          rt,
          readyQueueSnapshot,
          reason
        };

        schedule.push(block);
        metrics.push({ id: chosen.id, at: chosen.at, bt: chosen.bt, ct, tat, wt, rt });
        stepLogs.push({ time: start, chosen: chosen.id, reason, readyQueueSnapshot });

        totalBusyTime += chosen.bt;
        currentTime = end;

        const idx = remaining.findIndex(p => p.id === chosen.id);
        remaining.splice(idx, 1);
      }

      const n = metrics.length;
      const totalTime = schedule.length > 0 ? schedule[schedule.length - 1].end : 0;
      const sumTAT = metrics.reduce((acc, m) => acc + m.tat, 0);
      const sumWT = metrics.reduce((acc, m) => acc + m.wt, 0);
      const sumRT = metrics.reduce((acc, m) => acc + m.rt, 0);

      return {
        schedule,
        metrics: metrics.sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true })),
        summary: {
          avgTAT: n ? sumTAT / n : 0,
          avgWT: n ? sumWT / n : 0,
          avgRT: n ? sumRT / n : 0,
          cpuUtil: totalTime ? (totalBusyTime / totalTime) * 100 : 0,
          totalTime
        },
        stepLogs
      };
    }


    // =========================================================
    // [6] NAVIGATION & INIT
    // =========================================================
    function navigateTo(pageId, updateUrl = true) {
      const targetPage = document.getElementById('page-' + pageId);
      if (!targetPage) pageId = 'dashboard';

      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

      document.getElementById('page-' + pageId).classList.add('active');
      document.querySelectorAll(`.nav-btn[data-page="${pageId}"]`).forEach(btn => btn.classList.add('active'));

      const mainNav = document.getElementById('sidebar-main-nav');
      const learningNav = document.getElementById('sidebar-learning-nav');
      if (mainNav && learningNav) {
        const isLearning = pageId === 'learning';
        mainNav.style.display = isLearning ? 'none' : '';
        learningNav.style.display = isLearning ? 'flex' : 'none';
      }

      if (updateUrl) {
        const url = new URL(window.location);
        url.searchParams.set('page', pageId);
        if (updateUrl === 'replace') {
          history.replaceState({ page: pageId }, '', url);
        } else {
          history.pushState({ page: pageId }, '', url);
        }
      }
    }

    window.addEventListener('popstate', () => {
      const page = new URLSearchParams(window.location.search).get('page') || 'dashboard';
      navigateTo(page, false);
    });

    // Multi-page navigation helper (compat for inline onclick="navigateTo('...')")
    function navigateTo(pageId) {
      const map = {
        dashboard: 'index.html',
        learning: 'learning.html',
        lab: 'lab.html',
        challenge: 'challenge.html'
      };
      const target = map[pageId];
      if (target) window.location.href = target;
    }

