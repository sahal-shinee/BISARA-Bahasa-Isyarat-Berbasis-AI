  src="https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@3.21.0/dist/tf.min.js"
  src="https://cdn.jsdelivr.net/npm/@teachablemachine/image@0.8.5/dist/teachablemachine-image.min.js"

  // ── State ──────────────────────────────────────────────
  let model = null;
  let webcam = null;
  let isRunning = false;
  let animId = null;

  let currentLetter = '';
  let currentConf = 0;
  let word = '';
  let wordHistory = [];

  // Hold-to-add
  let holdTimer = null;
  let holdStart = null;
  const HOLD_DURATION = 1000; // ms
  let lastAddedLetter = '';
  let holdInterval = null;

  // Confidence threshold
  const CONF_THRESHOLD = 0.70;

  // ── Alphabet grid ──────────────────────────────────────
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const alphaGrid = document.getElementById('alpha-grid');
  letters.forEach(l => {
    const chip = document.createElement('div');
    chip.className = 'alpha-chip';
    chip.id = 'chip-' + l;
    chip.textContent = l;
    alphaGrid.appendChild(chip);
  });

  // ── Load model ─────────────────────────────────────────
  async function loadModel() {
    const urlInput = document.getElementById('model-url');
    let url = urlInput.value.trim();
    if (!url) { alert('Masukkan URL model terlebih dahulu.'); return; }
    if (!url.endsWith('/')) url += '/';

    document.getElementById('loading-bar-wrap').style.display = 'block';
    document.getElementById('load-status').textContent = 'Memuat model AI...';
    document.getElementById('btn-load').disabled = true;

    try {
      const modelURL = url + 'model.json';
      const metadataURL = url + 'metadata.json';
      model = await tmImage.load(modelURL, metadataURL);
      document.getElementById('load-status').textContent = '✅ Model berhasil dimuat!';
      setTimeout(() => {
        document.getElementById('loader-section').style.display = 'none';
        document.getElementById('main-interface').style.display = 'block';
        updateStatus('Model AI siap — tekan Mulai Kamera', false);
      }, 800);
    } catch (err) {
      document.getElementById('load-status').textContent = '❌ Gagal memuat. Periksa URL model kamu.';
      document.getElementById('btn-load').disabled = false;
      console.error(err);
    }
  }

  // Allow Enter key on input
  document.getElementById('model-url').addEventListener('keydown', e => {
    if (e.key === 'Enter') loadModel();
  });

  // ── Camera ─────────────────────────────────────────────
  async function startCamera() {
    if (!model) return;
    try {
      document.getElementById('btn-start').disabled = true;
      updateStatus('Menyalakan kamera...', false);

      const flip = true;
      webcam = new tmImage.Webcam(640, 480, flip);
      await webcam.setup();
      await webcam.play();

      const container = document.getElementById('webcam-container');
      document.getElementById('cam-placeholder').style.display = 'none';
      container.appendChild(webcam.canvas);

      document.getElementById('detect-overlay').style.display = 'flex';
      document.getElementById('btn-stop').disabled = false;
      document.getElementById('cam-dot').style.cssText = 'background:var(--success);box-shadow:0 0 8px var(--success);';
      document.getElementById('cam-label').textContent = 'KAMERA — AKTIF';
      updateStatus('Kamera aktif — peragakan isyarat tangan', true);

      isRunning = true;
      loop();
    } catch (err) {
      updateStatus('❌ Tidak dapat mengakses kamera', false);
      document.getElementById('btn-start').disabled = false;
      console.error(err);
    }
  }

  function stopCamera() {
    isRunning = false;
    if (animId) cancelAnimationFrame(animId);
    if (webcam) { webcam.stop(); webcam = null; }
    clearHold();

    const container = document.getElementById('webcam-container');
    const canvas = container.querySelector('canvas');
    if (canvas) canvas.remove();

    document.getElementById('cam-placeholder').style.display = 'flex';
    document.getElementById('detect-overlay').style.display = 'none';
    document.getElementById('btn-start').disabled = false;
    document.getElementById('btn-stop').disabled = true;
    document.getElementById('cam-dot').style.cssText = 'background:var(--muted);box-shadow:none;animation:none;';
    document.getElementById('cam-label').textContent = 'KAMERA — BERHENTI';
    updateStatus('Kamera berhenti', false);
    resetDetect();
  }

  async function loop() {
    if (!isRunning) return;
    webcam.update();
    await predict();
    animId = requestAnimationFrame(loop);
  }

  // ── Predict ────────────────────────────────────────────
  async function predict() {
    if (!model || !webcam) return;
    const prediction = await model.predict(webcam.canvas);

    // Find highest confidence
    let best = prediction.reduce((a, b) => a.probability > b.probability ? a : b);
    const letter = best.className.toUpperCase().trim();
    const conf = best.probability;

    // Update overlay
    document.getElementById('detect-letter').textContent = conf > CONF_THRESHOLD ? letter : '—';
    document.getElementById('detect-conf').textContent = (conf * 100).toFixed(0) + '%';

    // Update big display
    const bigEl = document.getElementById('big-letter');
    const confFill = document.getElementById('conf-fill');
    const confPct = document.getElementById('conf-pct');

    if (conf > CONF_THRESHOLD) {
      if (letter !== currentLetter) {
        bigEl.classList.remove('pop');
        void bigEl.offsetWidth;
        bigEl.classList.add('pop');
        setTimeout(() => bigEl.classList.remove('pop'), 300);

        // Highlight alpha chip
        if (currentLetter && currentLetter.length === 1) {
          const prev = document.getElementById('chip-' + currentLetter);
          if (prev) prev.classList.remove('active');
        }
        const chip = document.getElementById('chip-' + letter);
        if (chip) chip.classList.add('active');
      }
      currentLetter = letter;
      currentConf = conf;
      bigEl.textContent = letter;
      bigEl.className = 'result-letter-big';
      bigEl.style.color = 'var(--accent)';
      document.getElementById('no-detect-hint').style.display = 'none';
    } else {
      currentLetter = '';
      currentConf = 0;
      bigEl.textContent = '—';
      bigEl.className = 'result-letter-big no-detect';
      document.getElementById('no-detect-hint').style.display = 'block';
      // Remove active chips
      document.querySelectorAll('.alpha-chip.active').forEach(c => c.classList.remove('active'));
      clearHold();
    }

    confFill.style.width = (conf * 100) + '%';
    confPct.textContent = (conf * 100).toFixed(0) + '%';

    // Handle hold-to-add
    if (conf > CONF_THRESHOLD && currentLetter) {
      handleHold(currentLetter);
    } else {
      clearHold();
    }
  }

  // ── Hold-to-add logic ──────────────────────────────────
  function handleHold(letter) {
    if (!holdStart || lastAddedLetter !== letter) {
      holdStart = Date.now();
      lastAddedLetter = letter;
      if (holdInterval) clearInterval(holdInterval);
      holdInterval = setInterval(updateHoldBar, 50);
    }
    const elapsed = Date.now() - holdStart;
    if (elapsed >= HOLD_DURATION) {
      addLetter(letter);
      holdStart = Date.now(); // reset for next
    }
  }

  function updateHoldBar() {
    if (!holdStart) { document.getElementById('hold-fill').style.width = '0%'; return; }
    const elapsed = Date.now() - holdStart;
    const pct = Math.min((elapsed / HOLD_DURATION) * 100, 100);
    document.getElementById('hold-fill').style.width = pct + '%';
  }

  function clearHold() {
    holdStart = null;
    lastAddedLetter = '';
    if (holdInterval) clearInterval(holdInterval);
    holdInterval = null;
    document.getElementById('hold-fill').style.width = '0%';
  }

  // ── Word builder ───────────────────────────────────────
  function addLetter(letter) {
    word += letter;
    renderWord();
  }

  function addSpace() {
    if (word.length > 0 && word[word.length - 1] !== ' ') {
      saveToHistory(word.trim());
      word += ' ';
      renderWord();
    }
  }

  function deleteLast() {
    word = word.slice(0, -1);
    renderWord();
  }

  function clearWord() {
    if (word.trim()) saveToHistory(word.trim());
    word = '';
    renderWord();
  }

  function renderWord() {
    const el = document.getElementById('word-display');
    el.innerHTML = word + '<span class="cursor"></span>';
  }

  // ── History ────────────────────────────────────────────
  function saveToHistory(w) {
    if (!w || w.length < 2) return;
    if (wordHistory.includes(w)) return;
    wordHistory.unshift(w);
    if (wordHistory.length > 10) wordHistory.pop();
    renderHistory();
  }

  function renderHistory() {
    const list = document.getElementById('history-list');
    if (wordHistory.length === 0) {
      list.innerHTML = '<div class="history-empty">Belum ada kata tersimpan</div>';
      return;
    }
    list.innerHTML = wordHistory.map(w =>
      `<div class="history-chip" title="Klik untuk pakai lagi" onclick="useHistory('${w}')">${w}</div>`
    ).join('');
  }

  function useHistory(w) {
    word = w;
    renderWord();
  }

  // ── Helpers ────────────────────────────────────────────
  function resetDetect() {
    const bigEl = document.getElementById('big-letter');
    bigEl.textContent = '—';
    bigEl.className = 'result-letter-big no-detect';
    document.getElementById('conf-fill').style.width = '0%';
    document.getElementById('conf-pct').textContent = '0%';
    document.getElementById('detect-letter').textContent = '—';
    document.getElementById('detect-conf').textContent = '0%';
    document.getElementById('no-detect-hint').style.display = 'none';
    document.querySelectorAll('.alpha-chip.active').forEach(c => c.classList.remove('active'));
  }

  function updateStatus(msg, active) {
    document.getElementById('status-text').textContent = msg;
    const dot = document.getElementById('status-dot');
    if (active) {
      dot.className = 'status-dot active';
    } else {
      dot.className = 'status-dot';
    }
  }
