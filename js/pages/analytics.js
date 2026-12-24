function renderAnalytics() {
      const wtChart = document.getElementById('analytics-wt-chart');
      const wtInterpret = document.getElementById('analytics-wt-interpret');
      const cpuChart = document.getElementById('analytics-cpu-chart');
      const cpuInterpret = document.getElementById('analytics-cpu-interpret');
      if (!wtChart || !cpuChart) return;

      const { schedule, metrics, summary } = state.simulation;
      if (!metrics || metrics.length === 0 || summary.totalTime === 0) {
        wtChart.innerHTML = '<p style="font-size:13px;color:var(--text-secondary);">Belum ada data simulasi.</p>';
        wtInterpret.textContent = 'Tambahkan proses di Simulation Lab untuk melihat interpretasi otomatis.';
        cpuChart.innerHTML = '<p style="font-size:13px;color:var(--text-secondary);">Belum ada data simulasi.</p>';
        cpuInterpret.textContent = 'Tambahkan proses di Simulation Lab untuk melihat analisis efisiensi CPU.';
        return;
      }

      const maxVal = Math.max(...metrics.map(m => m.tat), 1);
      wtChart.innerHTML = metrics.map((m, idx) => {
        const wtPct = (m.wt / maxVal) * 100;
        const tatPct = (m.tat / maxVal) * 100;
        const color = PROCESS_COLORS[idx % PROCESS_COLORS.length];
        return `
          <div class="chart-bar-row">
            <strong class="mono">${m.id}</strong>
            <div>
              <div class="chart-bar-track" title="WT=${m.wt}">
                <div class="chart-bar-fill" style="width:${wtPct}%;background:${color};"></div>
              </div>
              <div class="chart-bar-track" style="margin-top:4px;height:8px;opacity:0.55;" title="TAT=${m.tat}">
                <div class="chart-bar-fill" style="width:${tatPct}%;background:${color};"></div>
              </div>
            </div>
            <span class="mono" style="font-size:12px;text-align:right;">WT ${m.wt} / TAT ${m.tat}</span>
          </div>
        `;
      }).join('');

      const highestWT = [...metrics].sort((a, b) => b.wt - a.wt)[0];
      const lowestWT = [...metrics].sort((a, b) => a.wt - b.wt)[0];
      wtInterpret.textContent = `Rata-rata Waiting Time adalah ${summary.avgWT.toFixed(2)} dan Turnaround Time ${summary.avgTAT.toFixed(2)}. Proses ${highestWT.id} menunggu paling lama (WT=${highestWT.wt}, BT=${highestWT.bt}), sedangkan ${lowestWT.id} memiliki waktu tunggu terendah (WT=${lowestWT.wt}).`;

      const idleTime = schedule.filter(b => b.type === 'IDLE').reduce((acc, b) => acc + b.duration, 0);
      const busyTime = summary.totalTime - idleTime;
      const busyPct = summary.cpuUtil;
      const idlePct = 100 - busyPct;

      cpuChart.innerHTML = `
        <div class="chart-bar-row">
          <strong class="mono">Busy</strong>
          <div class="chart-bar-track">
            <div class="chart-bar-fill" style="width:${busyPct}%;background:#34c759;"></div>
          </div>
          <span class="mono" style="font-size:12px;text-align:right;">${busyTime} (${busyPct.toFixed(1)}%)</span>
        </div>
        <div class="chart-bar-row">
          <strong class="mono">Idle</strong>
          <div class="chart-bar-track">
            <div class="chart-bar-fill" style="width:${idlePct}%;background:#8e8e93;"></div>
          </div>
          <span class="mono" style="font-size:12px;text-align:right;">${idleTime} (${idlePct.toFixed(1)}%)</span>
        </div>
      `;

      if (idleTime === 0) {
        cpuInterpret.textContent = `CPU bekerja optimal dengan utilisasi 100% tanpa waktu idle selama total ${summary.totalTime} satuan waktu. Tidak ada celah kedatangan yang membuat CPU menganggur.`;
      } else {
        cpuInterpret.textContent = `Utilisasi CPU sebesar ${busyPct.toFixed(1)}% dengan total waktu idle ${idleTime} dari ${summary.totalTime} satuan waktu. Idle terjadi karena ada jeda kedatangan proses di Ready Queue.`;
      }
    }

