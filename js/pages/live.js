// =========================================================
    // [4] LIVE SIMULATION CONTROLLER (RACE-CONDITION FREE)
    // =========================================================
    function ensureLiveSchedule() {
      if (!state.simulation || !Array.isArray(state.simulation.schedule) || state.simulation.schedule.length === 0) {
        if (typeof runSJF === 'function' && Array.isArray(state.processes) && state.processes.length > 0) {
          state.simulation = runSJF(state.processes);
        }
      }
      return state.simulation ? state.simulation.schedule : [];
    }

    function clearLiveTimer() {
      if (state.live.timerId !== null) {
        clearInterval(state.live.timerId);
        state.live.timerId = null;
      }
      state.live.isPlaying = false;
    }

    function livePlay() {
      if (state.live.awaitingPrediction) return;
      clearLiveTimer();
      if (state.live.stepIndex >= state.simulation.schedule.length) {
        state.live.stepIndex = 0;
      }
      state.live.isPlaying = true;
      state.live.timerId = setInterval(() => {
        if (state.live.stepIndex >= state.simulation.schedule.length || state.live.awaitingPrediction) {
          clearLiveTimer();
          return;
        }
        advanceLiveStep();
      }, 1100);
    }

    function livePause() {
      clearLiveTimer();
    }

    function liveStep() {
      if (state.live.awaitingPrediction) return;
      clearLiveTimer();
      advanceLiveStep();
    }

    function liveReset() {
      clearLiveTimer();
      state.live.stepIndex = 0;
      state.live.currentTime = 0;
      state.live.awaitingPrediction = false;
      state.live.predictScore = { correct: 0, total: 0 };
      const box = document.getElementById('live-predict-box');
      if (box) {
        box.style.display = 'none';
        box.innerHTML = '';
      }
      updateLiveUI(null);
    }

    function togglePredictMode(enabled) {
      state.live.predictMode = Boolean(enabled);
      if (!enabled && state.live.awaitingPrediction) {
        state.live.awaitingPrediction = false;
        const box = document.getElementById('live-predict-box');
        if (box) {
          box.style.display = 'none';
          box.innerHTML = '';
        }
      }
    }

    function advanceLiveStep() {
      const schedule = ensureLiveSchedule();
      if (state.live.stepIndex >= schedule.length) {
        clearLiveTimer();
        return;
      }
      const block = schedule[state.live.stepIndex];
      if (state.live.predictMode && block.type === 'PROCESS' && !state.live.awaitingPrediction) {
        clearLiveTimer();
        state.live.awaitingPrediction = true;
        renderPredictionPrompt(block);
        return;
      }
      state.live.currentTime = block.end;
      state.live.stepIndex += 1;
      updateLiveUI(block);
    }

    function renderPredictionPrompt(block) {
      const box = document.getElementById('live-predict-box');
      if (!box) return;
      box.style.display = 'block';
      box.innerHTML = `
        <div class="predict-box">
          <div style="font-size:13.5px;font-weight:700;">Tebak Proses Berikutnya pada T = ${block.start}</div>
          <div style="font-size:12.5px;color:var(--text-secondary);margin-top:2px;">
            Pilih proses dari Ready Queue yang akan dipilih CPU berdasarkan SJF (BT terkecil, lalu AT, lalu ID):
          </div>
          <div class="predict-options">
            ${block.readyQueueSnapshot.map(p => `
              <button class="predict-chip" onclick="submitPrediction('${p.id}')">${p.id} (AT=${p.at}, BT=${p.bt})</button>
            `).join('')}
          </div>
        </div>
      `;
    }

    function submitPrediction(chosenId) {
      const schedule = state.simulation.schedule;
      const block = schedule[state.live.stepIndex];
      if (!block || !state.live.awaitingPrediction) return;

      const isCorrect = chosenId === block.id;
      state.live.predictScore.total += 1;
      if (isCorrect) state.live.predictScore.correct += 1;

      state.live.awaitingPrediction = false;
      state.live.currentTime = block.end;
      state.live.stepIndex += 1;
      updateLiveUI(block);

      const box = document.getElementById('live-predict-box');
      if (box) {
        const cls = isCorrect ? 'ok' : 'err';
        const label = isCorrect ? 'Tepat!' : `Kurang tepat (kamu memilih ${chosenId}).`;
        box.innerHTML = `
          <div class="predict-feedback ${cls}">
            <strong>${label}</strong> ${block.reason}
            <div style="margin-top:6px;font-size:12px;opacity:0.85;">Skor Prediksi: ${state.live.predictScore.correct}/${state.live.predictScore.total}. Tekan <strong>Step</strong> atau <strong>Play</strong> untuk lanjut.</div>
          </div>
        `;
      }
    }

    function updateLiveUI(block) {
      const timeBadge = document.getElementById('live-time-badge');
      const procEl = document.getElementById('live-current-proc');
      const metaEl = document.getElementById('live-proc-meta');
      const reasonEl = document.getElementById('live-reason');

      if (!block) {
        timeBadge.textContent = 'T = 0';
        procEl.textContent = '-';
        metaEl.innerHTML = '<span class="meta-badge">AT <b>-</b></span><span class="meta-badge">BT <b>-</b></span>';
        reasonEl.innerHTML = 'Tekan <strong>Play</strong> atau <strong>Step</strong> untuk memulai simulasi.';
        return;
      }

      timeBadge.innerHTML = `<span class="time-range">T = ${block.start} <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 5l7 7-7 7"/></svg> ${block.end}</span>`;
      if (block.type === 'IDLE') {
        procEl.textContent = 'CPU IDLE';
        metaEl.innerHTML = `<span class="meta-badge">Durasi <b>${block.duration}</b></span>`;
        reasonEl.textContent = `Tidak ada proses di Ready Queue pada T=${block.start}. CPU menunggu hingga T=${block.end}.`;
      } else {
        procEl.textContent = block.id;
        metaEl.innerHTML = `<span class="meta-badge">AT <b>${block.at}</b></span><span class="meta-badge">BT <b>${block.bt}</b></span>`;
        reasonEl.textContent = block.reason;
      }
    }

