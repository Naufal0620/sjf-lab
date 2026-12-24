// =========================================================
    // [5] MICRO-LEARNING MODULES & GUIDED PATH (localStorage)
    // =========================================================
    const LEARNING_STORAGE_KEY = 'sjf_lab_v2_learning';

    const MODULES = [
      {
        id: 1,
        title: 'Konsep Dasar & Analogi',
        body: `
          <p>Pada sistem dengan satu inti CPU (<em>single core</em>), CPU hanya dapat mengeksekusi satu proses pada satu waktu. Ketika banyak proses siap berjalan secara bersamaan, sistem operasi harus memutuskan urutan eksekusinya. Keputusan inilah yang disebut <strong>Penjadwalan CPU</strong>.</p>
          <p style="margin-top: 10px;">Tujuan utama <strong>Shortest Job First (SJF)</strong> adalah meminimalkan rata-rata waktu tunggu (<em>Average Waiting Time</em>) semua proses dengan selalu mendahulukan pekerjaan yang memiliki durasi eksekusi paling singkat.</p>

          <div class="analogy-box">
            <strong>Analogi Antrean Kasir Minimarket</strong><br />
            Bayangkan ada satu kasir dengan dua pelanggan di antrean:<br />
            • Pelanggan A membawa 2 troli penuh (waktu layanan 10 menit).<br />
            • Pelanggan B hanya membeli 1 botol air (waktu layanan 1 menit).<br /><br />
            Jika Pelanggan B dilayani lebih dulu, Pelanggan B menunggu 0 menit dan Pelanggan A menunggu 1 menit. Rata-rata tunggu menjadi <strong>0,5 menit</strong>.<br />
            Sebaliknya, jika Pelanggan A dilayani lebih dulu, Pelanggan B harus menunggu 10 menit. Rata-rata tunggu membengkak menjadi <strong>5 menit</strong>.
          </div>

          <p style="margin-top: 14px;"><strong>Perbandingan dengan FCFS (First-Come, First-Served)</strong></p>
          <p style="margin-top: 4px; font-size: 14px; color: var(--text-secondary);">Pada FCFS, proses dieksekusi murni berdasarkan urutan datang. Hal ini dapat menimbulkan <em>Convoy Effect</em> saat proses panjang menahan proses pendek di belakangnya. Perhatikan tabel berikut:</p>
          <table style="margin: 10px 0;">
            <thead>
              <tr>
                <th>Aspek</th>
                <th>FCFS</th>
                <th>SJF Non-Preemptive</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Kriteria pilih</strong></td>
                <td>Waktu datang paling awal (AT)</td>
                <td>Durasi CPU paling singkat (BT)</td>
              </tr>
              <tr>
                <td><strong>Convoy Effect</strong></td>
                <td>Sangat rentan terjadi</td>
                <td>Dihindari untuk proses pendek</td>
              </tr>
              <tr>
                <td><strong>Rata-rata Waktu Tunggu</strong></td>
                <td>Bisa tinggi jika proses besar datang dulu</td>
                <td>Optimal (paling rendah)</td>
              </tr>
              <tr>
                <td><strong>Risiko Starvation</strong></td>
                <td>Tidak ada</td>
                <td>Ada untuk proses ber-BT besar</td>
              </tr>
            </tbody>
          </table>

          <p style="margin-top: 14px;"><strong>Contoh Visual Gantt Chart (Semua Proses Tiba di T = 0)</strong></p>
          <p style="font-size: 13.5px; color: var(--text-secondary); margin-bottom: 6px;">
            Daftar proses:<br />
            • P1: AT = 0, BT = 8<br />
            • P2: AT = 0, BT = 2<br />
            • P3: AT = 0, BT = 4
          </p>
          <div class="gantt-wrap">
            <div class="gantt-bar">
              <div class="gantt-block" style="width: 14.3%; background: #34c759;">P2</div>
              <div class="gantt-block" style="width: 28.6%; background: #ff9500;">P3</div>
              <div class="gantt-block" style="width: 57.1%; background: #0071e3;">P1</div>
            </div>
            <div class="gantt-times">
              <span class="gantt-time-mark start" style="left: 0%;">0</span>
              <span class="gantt-time-mark" style="left: 14.3%;">2</span>
              <span class="gantt-time-mark" style="left: 42.9%;">6</span>
              <span class="gantt-time-mark end" style="left: 100%;">14</span>
            </div>
          </div>

          <p style="margin-top: 14px;"><strong>Kelebihan dan Keterbatasan SJF</strong></p>
          <ul style="margin: 6px 0 0 20px; font-size: 14px;">
            <li><strong>Kelebihan:</strong> Menghasilkan waktu tunggu rata-rata minimum di antara algoritma non-preemptive.</li>
            <li><strong>Keterbatasan:</strong> Pada sistem operasi nyata, nilai <em>Burst Time</em> sulit diketahui secara pasti sebelum proses dijalankan.</li>
            <li><strong>Varian lain:</strong> Versi preemptive dari SJF disebut <em>Shortest Remaining Time First (SRTF)</em>.</li>
          </ul>
        `,
        question: 'Mengapa SJF mendahulukan pekerjaan yang paling singkat?',
        options: [
          'Agar proses yang datang terakhir selalu menang',
          'Untuk meminimalkan rata-rata waktu tunggu semua proses',
          'Karena CPU tidak bisa memproses pekerjaan yang lama'
        ],
        correctIdx: 1,
        explanation: 'Benar! Mendahulukan pekerjaan singkat mengurangi waktu tunggu kumulatif bagi proses lain di antrean.'
      },
      {
        id: 2,
        title: 'Parameter Proses (AT vs BT) & Ready Queue',
        body: `
          <p>Untuk menjadwalkan proses secara akurat, setiap proses memiliki dua parameter dasar yang wajib diperhatikan oleh scheduler.</p>

          <table style="margin: 12px 0;">
            <thead>
              <tr>
                <th>Parameter</th>
                <th>Nama Lengkap</th>
                <th>Arti</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="mono"><strong>AT</strong></td>
                <td>Arrival Time</td>
                <td>Waktu saat proses tiba dan resmi masuk ke <em>Ready Queue</em></td>
              </tr>
              <tr>
                <td class="mono"><strong>BT</strong></td>
                <td>Burst Time</td>
                <td>Lama waktu CPU yang dibutuhkan proses hingga selesai</td>
              </tr>
            </tbody>
          </table>

          <p style="margin-top: 12px;"><strong>Apa itu Ready Queue?</strong></p>
          <p style="margin-top: 4px;"><em>Ready Queue</em> adalah daftar antrean proses yang sudah tiba di sistem (<code>AT ≤ T</code>), siap dijalankan, dan sedang menunggu giliran CPU.</p>
          <p style="margin-top: 6px;">CPU <strong>tidak boleh</strong> memilih proses yang belum tiba, meskipun nilai <code>BT</code> proses tersebut paling kecil di seluruh daftar.</p>

          <div class="analogy-box">
            <strong>Ilustrasi Seleksi Ready Queue</strong><br />
            Misalkan waktu saat ini adalah <strong>T = 3</strong> dengan daftar proses berikut:<br />
            • P1: AT = 0, BT = 6<br />
            • P2: AT = 2, BT = 2<br />
            • P3: AT = 5, BT = 1<br /><br />
            Kandidat yang ada di Ready Queue pada T = 3 hanyalah <strong>P1 dan P2</strong>.<br />
            P3 belum boleh dipilih karena baru tiba di T = 5.
          </div>

          <p style="margin-top: 14px;"><strong>Tabel Simulasi Kondisi Ready Queue per Waktu Keputusan</strong></p>
          <table style="margin: 10px 0;">
            <thead>
              <tr>
                <th>Waktu (T)</th>
                <th>Isi Ready Queue</th>
                <th>Proses Dipilih</th>
                <th>Alasan</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="mono">0</td>
                <td>P1 (BT = 6)</td>
                <td class="mono">P1</td>
                <td>Hanya P1 yang sudah tiba pada T = 0</td>
              </tr>
              <tr>
                <td class="mono">6</td>
                <td>P2 (BT = 2)<br />P3 (BT = 1)</td>
                <td class="mono">P3</td>
                <td>Keduanya sudah tiba dan BT P3 paling kecil</td>
              </tr>
              <tr>
                <td class="mono">7</td>
                <td>P2 (BT = 2)</td>
                <td class="mono">P2</td>
                <td>Satu-satunya proses tersisa</td>
              </tr>
            </tbody>
          </table>

          <p style="margin-top: 14px;"><strong>Gantt Chart Hasil Simulasi</strong></p>
          <div class="gantt-wrap">
            <div class="gantt-bar">
              <div class="gantt-block" style="width: 66.7%; background: #0071e3;">P1</div>
              <div class="gantt-block" style="width: 11.1%; background: #ff9500;">P3</div>
              <div class="gantt-block" style="width: 22.2%; background: #34c759;">P2</div>
            </div>
            <div class="gantt-times">
              <span class="gantt-time-mark start" style="left: 0%;">0</span>
              <span class="gantt-time-mark" style="left: 66.7%;">6</span>
              <span class="gantt-time-mark" style="left: 77.8%;">7</span>
              <span class="gantt-time-mark end" style="left: 100%;">9</span>
            </div>
          </div>
        `,
        question: 'Pada T = 4 terdapat daftar proses berikut:<br />• P1 (AT = 0, BT = 8)<br />• P2 (AT = 3, BT = 2)<br />• P3 (AT = 6, BT = 1)<br />Proses mana yang sudah ada di Ready Queue pada T = 4?',
        options: [
          'P1, P2, dan P3',
          'Hanya P1 dan P2',
          'Hanya P3 karena BT-nya paling kecil'
        ],
        correctIdx: 1,
        explanation: 'Tepat! Pada T = 4, P3 belum tiba (AT = 6 lebih besar dari 4), sehingga Ready Queue hanya berisi P1 dan P2.'
      },
      {
        id: 3,
        title: 'Mekanisme Non-Preemptive & Tie-Breaker',
        body: `
          <p><strong>Non-Preemptive</strong> berarti sekali CPU mulai mengeksekusi suatu proses, proses tersebut akan berjalan penuh hingga tuntas sepanjang nilai <code>BT</code>-nya. Proses baru yang tiba di tengah jalan <strong>tidak dapat menyela</strong> eksekusi yang sedang berlangsung.</p>
          <p style="margin-top: 8px;">Meskipun proses baru memiliki <code>BT</code> jauh lebih kecil, ia tetap harus menunggu di Ready Queue sampai proses aktif selesai.</p>

          <p style="margin-top: 14px;"><strong>Aturan Tie-Breaker (Saat Nilai BT Sama)</strong></p>
          <p style="font-size: 14px; color: var(--text-secondary);">Agar keputusan scheduler selalu pasti dan konsisten, SJF Lab menerapkan tiga tingkat aturan pemecah seri:</p>
          <table style="margin: 10px 0;">
            <thead>
              <tr>
                <th>Prioritas</th>
                <th>Aturan</th>
                <th>Keterangan</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="mono"><strong>1</strong></td>
                <td>Burst Time (BT) terkecil</td>
                <td>Utamakan pekerjaan yang paling cepat selesai</td>
              </tr>
              <tr>
                <td class="mono"><strong>2</strong></td>
                <td>Arrival Time (AT) paling awal</td>
                <td>Jika BT sama, dahulukan yang tiba lebih dulu</td>
              </tr>
              <tr>
                <td class="mono"><strong>3</strong></td>
                <td>ID numerik terkecil</td>
                <td>Jika BT dan AT sama, dahulukan P1 dibanding P2</td>
              </tr>
            </tbody>
          </table>

          <div class="analogy-box">
            <strong>Contoh Kasus Non-Preemptive</strong><br />
            Daftar proses:<br />
            • P1: AT = 0, BT = 6<br />
            • P2: AT = 2, BT = 2<br />
            • P3: AT = 4, BT = 4<br /><br />
            P1 mulai berjalan pada T = 0. Pada T = 2, P2 tiba dengan BT yang lebih kecil (2 dibanding sisa P1). Namun karena bersifat <strong>Non-Preemptive</strong>, P1 tidak dihentikan dan tetap selesai pada T = 6. Setelah itu baru P2 (BT = 2) dipilih lebih dulu daripada P3 (BT = 4).
          </div>

          <p style="margin-top: 14px;"><strong>Gantt Chart Contoh Kasus</strong></p>
          <div class="gantt-wrap">
            <div class="gantt-bar">
              <div class="gantt-block" style="width: 50%; background: #0071e3;">P1</div>
              <div class="gantt-block" style="width: 16.7%; background: #34c759;">P2</div>
              <div class="gantt-block" style="width: 33.3%; background: #ff9500;">P3</div>
            </div>
            <div class="gantt-times">
              <span class="gantt-time-mark start" style="left: 0%;">0</span>
              <span class="gantt-time-mark" style="left: 50%;">6</span>
              <span class="gantt-time-mark" style="left: 66.7%;">8</span>
              <span class="gantt-time-mark end" style="left: 100%;">12</span>
            </div>
          </div>

          <p style="margin-top: 14px;"><strong>Contoh Tie-Breaker pada Ready Queue</strong></p>
          <p style="font-size: 13.5px; color: var(--text-secondary);">
            Jika pada T = 5 tersedia dua proses berikut:<br />
            • P2: AT = 1, BT = 4<br />
            • P3: AT = 3, BT = 4<br />
            Keduanya memiliki BT sama (4). Sesuai prioritas ke-2, <strong>P2 dipilih lebih dulu</strong> karena tiba lebih awal (AT = 1 dibanding AT = 3).
          </p>
        `,
        question: 'P1 (AT = 0, BT = 6) sedang berjalan sejak T = 0.<br />Pada T = 2, P2 (AT = 2, BT = 2) tiba.<br />Apa yang dilakukan SJF Non-Preemptive?',
        options: [
          'Menghentikan P1 di T = 2 dan langsung menjalankan P2',
          'Membiarkan P1 selesai di T = 6, baru kemudian memilih P2',
          'Menjalankan P1 dan P2 secara bersamaan'
        ],
        correctIdx: 1,
        explanation: 'Benar! Karena Non-Preemptive, P1 tidak bisa disela dan harus selesai dulu hingga T = 6.'
      },
      {
        id: 4,
        title: 'Dampak & Risiko (Starvation & CPU Idle)',
        body: `
          <p>Walaupun SJF sangat efisien dalam menekan waktu tunggu rata-rata, algoritma ini memiliki dua kondisi khusus yang penting dikenali saat menganalisis performa sistem.</p>

          <table style="margin: 12px 0;">
            <thead>
              <tr>
                <th>Kondisi</th>
                <th>Penyebab</th>
                <th>Dampak</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Starvation</strong></td>
                <td>Proses ber-BT besar terus kalah oleh proses ber-BT kecil yang datang terus menerus</td>
                <td>Proses panjang bisa menunggu sangat lama tanpa kepastian selesai</td>
              </tr>
              <tr>
                <td><strong>CPU Idle</strong></td>
                <td>Ready Queue kosong karena tidak ada proses dengan AT ≤ T</td>
                <td>CPU menganggur sementara sehingga utilisasi CPU menurun</td>
              </tr>
            </tbody>
          </table>

          <p style="margin-top: 12px;"><strong>Solusi Mengatasi Starvation: Aging</strong></p>
          <p style="margin-top: 4px;">Pada sistem operasi nyata, risiko starvation dapat dikurangi dengan teknik <strong>Aging</strong>, yaitu menaikkan prioritas sebuah proses secara bertahap semakin lama ia menunggu di Ready Queue.</p>

          <div class="analogy-box">
            <strong>Contoh Kasus CPU Idle</strong><br />
            Daftar proses:<br />
            • P1: AT = 0, BT = 3<br />
            • P2: AT = 6, BT = 4<br /><br />
            P1 selesai pada T = 3. Pada rentang T = 3 hingga T = 6, belum ada proses lain yang tiba sehingga CPU berada dalam kondisi <strong>IDLE selama 3 satuan waktu</strong>. Baru pada T = 6, CPU mengeksekusi P2 hingga selesai di T = 10.
          </div>

          <p style="margin-top: 14px;"><strong>Gantt Chart dengan Blok IDLE</strong></p>
          <div class="gantt-wrap">
            <div class="gantt-bar">
              <div class="gantt-block" style="width: 30%; background: #0071e3;">P1</div>
              <div class="gantt-block idle" style="width: 30%;">IDLE</div>
              <div class="gantt-block" style="width: 40%; background: #34c759;">P2</div>
            </div>
            <div class="gantt-times">
              <span class="gantt-time-mark start" style="left: 0%;">0</span>
              <span class="gantt-time-mark" style="left: 30%;">3</span>
              <span class="gantt-time-mark" style="left: 60%;">6</span>
              <span class="gantt-time-mark end" style="left: 100%;">10</span>
            </div>
          </div>

          <p style="margin-top: 14px;"><strong>Perhitungan CPU Utilization dari Contoh di Atas</strong></p>
          <ul style="margin: 6px 0 0 20px; font-size: 14px;">
            <li>Total waktu sibuk CPU = 3 + 4 = <strong>7</strong></li>
            <li>Total waktu sistem (makespan) = <strong>10</strong></li>
            <li>CPU Utilization = (7 / 10) × 100% = <strong>70%</strong></li>
          </ul>
        `,
        question: 'Skenario mana yang paling berisiko menyebabkan Starvation pada proses P1 (BT = 25)?',
        options: [
          'P1 datang sendirian dan tidak ada proses lain',
          'Proses-proses baru dengan BT = 1 sampai 3 terus berdatangan setiap 2 detik',
          'Semua proses memiliki AT = 0 dan hanya ada 2 proses'
        ],
        correctIdx: 1,
        explanation: 'Tepat! Arus proses ber-BT kecil yang terus datang membuat P1 (BT = 25) selalu kalah prioritas.'
      },
      {
        id: 5,
        title: 'Perhitungan (CT, TAT, WT, RT)',
        body: `
          <p>Untuk mengevaluasi hasil penjadwalan SJF secara kuantitatif, digunakan empat metrik utama. Setiap metrik dapat dihitung langsung dari Gantt Chart dan parameter awal proses.</p>

          <table style="margin: 12px 0;">
            <thead>
              <tr>
                <th>Metrik</th>
                <th>Rumus</th>
                <th>Keterangan</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="mono"><strong>CT</strong></td>
                <td class="mono">Waktu Selesai</td>
                <td>Completion Time (waktu saat proses selesai dieksekusi CPU)</td>
              </tr>
              <tr>
                <td class="mono"><strong>TAT</strong></td>
                <td class="mono">CT - AT</td>
                <td>Turnaround Time (total waktu proses berada di dalam sistem)</td>
              </tr>
              <tr>
                <td class="mono"><strong>WT</strong></td>
                <td class="mono">TAT - BT</td>
                <td>Waiting Time (total waktu menunggu di Ready Queue)</td>
              </tr>
              <tr>
                <td class="mono"><strong>RT</strong></td>
                <td class="mono">Start - AT</td>
                <td>Response Time (waktu dari tiba hingga pertama dilayani CPU)</td>
              </tr>
            </tbody>
          </table>

          <p style="margin-top: 10px; font-size: 13.5px; color: var(--text-secondary);"><strong>Catatan penting:</strong> Pada algoritma <em>Non-Preemptive</em>, nilai <strong>RT selalu sama dengan WT</strong> karena setiap proses langsung berjalan sampai selesai tanpa jeda.</p>

          <p style="margin-top: 14px;"><strong>Contoh Lengkap (Sama seperti Default Simulation Lab)</strong></p>
          <p style="font-size: 13.5px; color: var(--text-secondary); margin-bottom: 6px;">
            Daftar proses:<br />
            • P1: AT = 0, BT = 6<br />
            • P2: AT = 2, BT = 2<br />
            • P3: AT = 4, BT = 4
          </p>
          <div class="gantt-wrap">
            <div class="gantt-bar">
              <div class="gantt-block" style="width: 50%; background: #0071e3;">P1</div>
              <div class="gantt-block" style="width: 16.7%; background: #34c759;">P2</div>
              <div class="gantt-block" style="width: 33.3%; background: #ff9500;">P3</div>
            </div>
            <div class="gantt-times">
              <span class="gantt-time-mark start" style="left: 0%;">0</span>
              <span class="gantt-time-mark" style="left: 50%;">6</span>
              <span class="gantt-time-mark" style="left: 66.7%;">8</span>
              <span class="gantt-time-mark end" style="left: 100%;">12</span>
            </div>
          </div>

          <table style="margin: 14px 0;">
            <thead>
              <tr>
                <th>Proses</th>
                <th>AT</th>
                <th>BT</th>
                <th>Start</th>
                <th>CT</th>
                <th>TAT (CT-AT)</th>
                <th>WT (TAT-BT)</th>
                <th>RT (Start-AT)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="mono"><strong>P1</strong></td>
                <td class="mono">0</td>
                <td class="mono">6</td>
                <td class="mono">0</td>
                <td class="mono">6</td>
                <td class="mono">6</td>
                <td class="mono">0</td>
                <td class="mono">0</td>
              </tr>
              <tr>
                <td class="mono"><strong>P2</strong></td>
                <td class="mono">2</td>
                <td class="mono">2</td>
                <td class="mono">6</td>
                <td class="mono">8</td>
                <td class="mono">6</td>
                <td class="mono">4</td>
                <td class="mono">4</td>
              </tr>
              <tr>
                <td class="mono"><strong>P3</strong></td>
                <td class="mono">4</td>
                <td class="mono">4</td>
                <td class="mono">8</td>
                <td class="mono">12</td>
                <td class="mono">8</td>
                <td class="mono">4</td>
                <td class="mono">4</td>
              </tr>
            </tbody>
          </table>

          <div class="analogy-box">
            <strong>Rata-rata Metrik Keseluruhan</strong><br />
            • Average TAT = (6 + 6 + 8) / 3 = <strong>6,67</strong><br />
            • Average WT = (0 + 4 + 4) / 3 = <strong>2,67</strong><br />
            • Average RT = (0 + 4 + 4) / 3 = <strong>2,67</strong>
          </div>
        `,
        question: 'Dari tabel di atas:<br />• P2 memiliki AT = 2, BT = 2<br />• Mulai berjalan di T = 6 dan selesai di T = 8<br />Berapakah Waiting Time (WT) untuk P2?',
        options: [
          'WT = 4',
          'WT = 6',
          'WT = 2'
        ],
        correctIdx: 0,
        explanation: 'Benar! CT = 8, TAT = 8 - 2 = 6, sehingga WT = TAT - BT = 6 - 2 = 4.'
      }
    ];

    function loadLearningState() {
      try {
        const raw = localStorage.getItem(LEARNING_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          state.learning = { ...state.learning, ...parsed };
          if (!Array.isArray(state.learning.completedModules)) state.learning.completedModules = [];
          if (!state.learning.microCheckAnswers || typeof state.learning.microCheckAnswers !== 'object') state.learning.microCheckAnswers = {};
        }
      } catch (e) {
        // Ignore storage errors
      }
    }
    loadLearningState();

    function isModuleUnlocked(moduleId) {
      if (moduleId <= 1) return true;
      return state.learning.completedModules.includes(moduleId - 1);
    }

    function saveLearningState() {
      try {
        localStorage.setItem(LEARNING_STORAGE_KEY, JSON.stringify(state.learning));
      } catch (e) {
        // Ignore storage errors
      }
    }

    function renderLearningModule() {
      const container = document.getElementById('learning-module-container');
      if (!container) return;
      const mod = MODULES.find(m => m.id === state.learning.currentModule) || MODULES[0];
      const savedAns = state.learning.microCheckAnswers[mod.id];
      const isDone = state.learning.completedModules.includes(mod.id);

      const dotsHtml = MODULES.map(m => {
        const doneCls = state.learning.completedModules.includes(m.id) ? 'done' : '';
        const actCls = m.id === mod.id ? 'active' : '';
        return `<span class="module-dot ${doneCls} ${actCls}" title="Modul ${m.id}"></span>`;
      }).join('');

      const optionsHtml = mod.options.map((opt, idx) => {
        let cls = 'quiz-opt';
        if (savedAns && savedAns.selected === idx) {
          cls += savedAns.isCorrect ? ' correct' : ' wrong';
        }
        return `<button class="${cls}" onclick="submitMicroCheck(${mod.id}, ${idx})">${opt}</button>`;
      }).join('');

      let feedbackHtml = '';
      if (savedAns) {
        feedbackHtml = `<div class="quiz-feedback show ${savedAns.isCorrect ? 'ok' : 'err'}">${savedAns.isCorrect ? mod.explanation : 'Belum tepat. Coba periksa kembali konsep di atas.'}</div>`;
      }

      const shortTitles = { 1: 'Konsep Dasar', 2: 'Ready Queue', 3: 'Tie-Breaker', 4: 'CPU Idle', 5: 'Metrik & Rumus' };
      const sidebarList = document.getElementById('learning-sidebar-list');
      if (sidebarList) {
        sidebarList.innerHTML = MODULES.map(m => {
          const done = state.learning.completedModules.includes(m.id);
          const active = m.id === mod.id;
          const unlocked = isModuleUnlocked(m.id);
          return `
            <button class="learning-mod-btn ${active ? 'active' : ''} ${done ? 'done' : ''}" ${unlocked ? `onclick="goToModule(${m.id})"` : 'disabled style="opacity:0.45;cursor:not-allowed;"'} title="${unlocked ? m.title : 'Selesaikan modul sebelumnya terlebih dahulu'}">
              <span class="learning-mod-num">${done ? '✓' : m.id}</span>
              <span>${shortTitles[m.id] || m.title}</span>
            </button>
          `;
        }).join('');
      }

      const arrowLeft = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 12H5M11 19l-7-7 7-7"/></svg>';
      const arrowRight = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>';

      const pageTitleEl = document.getElementById('learning-page-title');
      if (pageTitleEl) pageTitleEl.textContent = mod.title;
      const dotsEl = document.getElementById('learning-module-dots');
      if (dotsEl) dotsEl.innerHTML = dotsHtml;

      container.innerHTML = `
        <div class="learning-card-body">
          <div style="font-size:14px;">${mod.body}</div>
          <div class="micro-check">
            <h4>Micro-Check: ${mod.question}</h4>
            <div class="quiz-options">${optionsHtml}</div>
            ${feedbackHtml}
          </div>
        </div>
        <div class="learning-card-footer">
          <button class="btn btn-secondary btn-icon" ${mod.id === 1 ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : `onclick="goToModule(${mod.id - 1})"`}>${arrowLeft}<span>Sebelumnya</span></button>
          ${mod.id < MODULES.length
            ? `<button class="btn btn-primary btn-icon" ${!isDone ? 'disabled style="opacity:0.45;cursor:not-allowed;" title="Jawab micro-check dengan benar untuk lanjut"' : `onclick="goToModule(${mod.id + 1})"`}><span>Selanjutnya</span>${arrowRight}</button>`
            : `<button class="btn btn-primary btn-icon" ${!isDone ? 'disabled style="opacity:0.45;cursor:not-allowed;" title="Jawab micro-check dengan benar untuk lanjut"' : `onclick="navigateTo('lab')"`}><span>Lanjut ke Simulation Lab</span>${arrowRight}</button>`
          }
        </div>
      `;
    }

    function submitMicroCheck(moduleId, selectedIdx) {
      const mod = MODULES.find(m => m.id === moduleId);
      if (!mod) return;
      const isCorrect = selectedIdx === mod.correctIdx;
      state.learning.microCheckAnswers[moduleId] = { selected: selectedIdx, isCorrect };
      if (isCorrect && !state.learning.completedModules.includes(moduleId)) {
        state.learning.completedModules.push(moduleId);
      }
      saveLearningState();
      renderLearningModule();
      updateProgressUI();
      if (window.lucide) lucide.createIcons();
    }

    function goToModule(moduleId) {
      const target = Math.max(1, Math.min(MODULES.length, moduleId));
      if (!isModuleUnlocked(target)) return;
      state.learning.currentModule = target;
      saveLearningState();
      renderLearningModule();
      const container = document.getElementById('learning-module-container');
      if (container) {
        container.classList.remove('module-enter');
        void container.offsetWidth;
        container.classList.add('module-enter');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function updateProgressUI() {
      const doneCount = state.learning.completedModules.length;
      const pct = (doneCount / MODULES.length) * 100;

      const progLabel = document.getElementById('progress-label');
      const progFill = document.getElementById('progress-fill');
      const sideText = document.getElementById('sidebar-progress-text');
      const sideFill = document.getElementById('sidebar-progress-fill');
      const dashBadge = document.getElementById('dash-progress-badge');
      const dashFill = document.getElementById('dash-progress-fill');
      const dashNext = document.getElementById('dash-next-step');

      if (progLabel) progLabel.textContent = `${doneCount}/${MODULES.length}`;
      if (progFill) progFill.style.width = `${pct}%`;
      if (sideText) sideText.textContent = `${doneCount}/${MODULES.length} Modul`;
      if (sideFill) sideFill.style.width = `${pct}%`;
      if (dashBadge) dashBadge.textContent = `${doneCount}/${MODULES.length} Modul Selesai`;
      if (dashFill) dashFill.style.width = `${pct}%`;

      if (dashNext) {
        if (doneCount >= MODULES.length) {
          dashNext.innerHTML = 'Semua modul konsep selesai! Lanjutkan ke <strong>Live Simulation</strong> atau <strong>Simulation Lab</strong>.';
        } else {
          const nextMod = MODULES.find(m => !state.learning.completedModules.includes(m.id)) || MODULES[0];
          dashNext.innerHTML = `Langkah berikutnya: <span class="badge">Modul ${nextMod.id}</span> <strong>${nextMod.title}</strong>`;
        }
      }
    }


