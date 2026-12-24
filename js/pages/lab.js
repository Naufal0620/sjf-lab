// =========================================================
    // [3] PROCESS CRUD & SIMULATION LAB
    // =========================================================
    function addProcess() {
      const idEl = document.getElementById('input-id');
      const customId = idEl ? idEl.value.trim() : '';
      const at = Math.max(0, parseInt(document.getElementById('input-at').value, 10) || 0);
      const bt = Math.max(1, parseInt(document.getElementById('input-bt').value, 10) || 1);
      const id = customId || `P${state.nextProcessSeq++}`;
      if (state.processes.some(p => p.id === id)) {
        alert(`ID proses "${id}" sudah ada. Gunakan ID lain.`);
        return;
      }
      state.processes.push({ id, at, bt });
      if (idEl) idEl.value = '';
      recomputeAndRender();
    }

    function deleteProcess(id) {
      state.processes = state.processes.filter(p => p.id !== id);
      recomputeAndRender();
    }

    function resetProcesses() {
      state.nextProcessSeq = 4;
      state.processes = [
        { id: 'P1', at: 0, bt: 6 },
        { id: 'P2', at: 2, bt: 2 },
        { id: 'P3', at: 4, bt: 4 }
      ];
      recomputeAndRender();
    }

    function recomputeAndRender() {
      state.simulation = runSJF(state.processes);
      renderProcessTable();
      renderResult();
      if (typeof liveReset === 'function') liveReset();
    }

    function updateProcessField(id, field, rawVal) {
      const proc = state.processes.find(p => p.id === id);
      if (!proc) return;
      const val = parseInt(rawVal, 10);
      if (Number.isNaN(val)) return;
      proc[field] = field === 'bt' ? Math.max(1, val) : Math.max(0, val);
      recomputeAndRender();
    }

    function randomizeProcesses() {
      const count = 4;
      state.processes = [];
      state.nextProcessSeq = 1;
      for (let i = 0; i < count; i++) {
        state.processes.push({
          id: `P${state.nextProcessSeq++}`,
          at: Math.floor(Math.random() * 6),
          bt: Math.floor(Math.random() * 8) + 1
        });
      }
      recomputeAndRender();
    }

    function clearProcesses() {
      state.processes = [];
      state.nextProcessSeq = 1;
      recomputeAndRender();
    }

    function openLabDetailModal() {
      const m = document.getElementById('lab-detail-modal');
      if (m) m.classList.add('open');
    }

    function closeLabDetailModal() {
      const m = document.getElementById('lab-detail-modal');
      if (m) m.classList.remove('open');
    }

    function renderProcessTable() {
      const tbody = document.getElementById('process-table-body');
      tbody.innerHTML = state.processes.map(p => `
        <tr>
          <td class="mono"><strong>${p.id}</strong></td>
          <td><input type="number" class="inline-num" min="0" value="${p.at}" onchange="updateProcessField('${p.id}', 'at', this.value)" /></td>
          <td><input type="number" class="inline-num" min="1" value="${p.bt}" onchange="updateProcessField('${p.id}', 'bt', this.value)" /></td>
          <td><button class="btn btn-danger" onclick="deleteProcess('${p.id}')">Hapus</button></td>
        </tr>
      `).join('');
      if (window.lucide) lucide.createIcons();
    }

    function renderResult() {
      const { schedule, metrics, summary } = state.simulation;
      const ganttBar = document.getElementById('gantt-bar');
      const ganttTimes = document.getElementById('gantt-times');
      const metricsBody = document.getElementById('metrics-table-body');

      if (schedule.length === 0 || summary.totalTime === 0) {
        ganttBar.innerHTML = '<div style="padding:14px;color:var(--text-secondary);font-size:13px;">Tambahkan minimal 1 proses untuk melihat Gantt Chart.</div>';
        ganttTimes.innerHTML = '';
        metricsBody.innerHTML = '';
        return;
      }

      const total = summary.totalTime;
      ganttBar.innerHTML = schedule.map((block, idx) => {
        const duration = block.end - block.start;
        const widthPct = (duration / total) * 100;
        if (block.type === 'IDLE') {
          return `<div class="gantt-block idle" style="width:${widthPct}%;" title="CPU IDLE (${block.start}–${block.end})">IDLE</div>`;
        }
        const color = PROCESS_COLORS[idx % PROCESS_COLORS.length];
        return `<div class="gantt-block" style="width:${widthPct}%;background:${color};" title="${block.id} (${block.start}–${block.end})">${block.id}</div>`;
      }).join('');

      // Aligned time markers
      const marks = [0, ...schedule.map(b => b.end)];
      const uniqueMarks = [...new Set(marks)];
      ganttTimes.innerHTML = uniqueMarks.map((t, i) => {
        const leftPct = (t / total) * 100;
        const cls = i === 0 ? 'start' : (i === uniqueMarks.length - 1 ? 'end' : '');
        return `<span class="gantt-time-mark ${cls}" style="left:${leftPct}%;">${t}</span>`;
      }).join('');

      document.getElementById('stat-avg-tat').textContent = summary.avgTAT.toFixed(2);
      document.getElementById('stat-avg-wt').textContent = summary.avgWT.toFixed(2);
      document.getElementById('stat-avg-rt').textContent = summary.avgRT.toFixed(2);
      document.getElementById('stat-cpu-util').textContent = summary.cpuUtil.toFixed(1) + '%';

      metricsBody.innerHTML = metrics.map(m => `
        <tr>
          <td class="mono"><strong>${m.id}</strong></td>
          <td class="mono">${m.at}</td>
          <td class="mono">${m.bt}</td>
          <td class="mono">${m.ct}</td>
          <td class="mono">${m.tat}</td>
          <td class="mono">${m.wt}</td>
          <td class="mono">${m.rt}</td>
        </tr>
      `).join('');

      renderWhyPanel();
      if (typeof renderAnalytics === 'function') renderAnalytics();
    }

    function renderWhyPanel() {
      const container = document.getElementById('lab-why-list');
      if (!container) return;
      const { schedule } = state.simulation;
      if (!schedule || schedule.length === 0) {
        container.innerHTML = '<div style="font-size:13px;color:var(--text-secondary);">Belum ada langkah eksekusi.</div>';
        return;
      }
      container.innerHTML = schedule.map(block => {
        if (block.type === 'IDLE') {
          return `
            <div class="why-item">
              <div class="why-item-head">
                <span>CPU IDLE</span>
                <span class="time-range">T = ${block.start} <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 5l7 7-7 7"/></svg> ${block.end}</span>
              </div>
              <div style="color:var(--text-secondary);">Tidak ada proses yang tiba pada T=${block.start}. CPU menunggu ${block.duration} satuan waktu.</div>
            </div>
          `;
        }
        const rqText = block.readyQueueSnapshot.map(p => `${p.id}(BT=${p.bt}, AT=${p.at})`).join(', ');
        return `
          <div class="why-item">
            <div class="why-item-head">
              <span>${block.id} (AT=${block.at}, BT=${block.bt})</span>
              <span class="time-range">T = ${block.start} <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 5l7 7-7 7"/></svg> ${block.end}</span>
            </div>
            <div>${block.reason}</div>
            <div style="margin-top:4px;font-size:12px;color:var(--text-secondary);font-family:var(--font-mono);">Ready Queue: [${rqText}]</div>
          </div>
        `;
      }).join('');
    }


    function openLiveModal() {
      const m = document.getElementById('lab-live-modal');
      if (m) m.classList.add('open');
      if (typeof liveReset === 'function') liveReset();
      if (window.lucide) lucide.createIcons();
    }
    function closeLiveModal() {
      if (typeof livePause === 'function') livePause();
      const m = document.getElementById('lab-live-modal');
      if (m) m.classList.remove('open');
    }
    function openAnalyticsModal() {
      if (typeof renderAnalytics === 'function') renderAnalytics();
      const m = document.getElementById('lab-analytics-modal');
      if (m) m.classList.add('open');
      if (window.lucide) lucide.createIcons();
    }
    function closeAnalyticsModal() {
      const m = document.getElementById('lab-analytics-modal');
      if (m) m.classList.remove('open');
    }


