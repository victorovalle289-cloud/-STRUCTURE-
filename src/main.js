import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import './style.css';

const app = document.querySelector('#app');

app.innerHTML = `
  <svg width="0" height="0" style="position:absolute;pointer-events:none" aria-hidden="true">
    <defs>
      <filter id="previewFilter" color-interpolation-filters="sRGB">
        <feConvolveMatrix
          id="convMatrix"
          order="3"
          kernelMatrix="0 0 0 0 1 0 0 0 0"
          preserveAlpha="true"
        />
        <feComponentTransfer id="clarityTransfer">
          <feFuncR type="linear" slope="1" intercept="0" />
          <feFuncG type="linear" slope="1" intercept="0" />
          <feFuncB type="linear" slope="1" intercept="0" />
        </feComponentTransfer>
      </filter>
    </defs>
  </svg>

  <main class="app-shell">
    <header class="topbar">
      <div class="brand">
        <div class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="url(#logoGrad)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <defs>
              <linearGradient id="logoGrad" x1="0" y1="0" x2="24" y2="24">
                <stop offset="0%" stop-color="#e2e8f0" />
                <stop offset="100%" stop-color="#56a8ff" />
              </linearGradient>
            </defs>
            <polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2" />
            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
            <line x1="12" y1="22.08" x2="12" y2="12" />
          </svg>
        </div>
        <div class="brand-text">
          <div class="brand-name">STRUCTURE <span>AI</span></div>
          <div class="brand-subtitle">VIDEO ENHANCEMENT ENGINE</div>
        </div>
      </div>
      <div class="status-pill">
        <span class="status-dot"></span>
        PROCESAMIENTO LOCAL
      </div>
    </header>

    <section class="workspace">
      <div class="stage-card">
        <div class="stage-header">
          <div class="stage-title">
            <span class="stage-badge">MONITOR DE PREVISUALIZACIÓN</span>
            <span id="fileMeta" class="file-meta">Sin archivo cargado</span>
          </div>
          <button id="changeBtn" class="btn-ghost hidden" type="button">Cambiar video</button>
        </div>

        <input id="fileInput" type="file" accept="video/*" hidden />

        <div id="dropzone" class="dropzone" role="button" tabindex="0" aria-label="Seleccionar video">
          <div class="drop-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </div>
          <h2>Cargar video para mejorar</h2>
          <p>Compatible con MP4, MOV y WebM. Procesamiento 100% privado en tu dispositivo.</p>
          <button id="chooseBtn" class="btn-select" type="button">Seleccionar video</button>
        </div>

        <div id="playerWrapper" class="player-wrapper hidden">
          <div id="viewport" class="viewport">
            <video id="videoOriginal" playsinline muted preload="auto"></video>
            <video id="videoEnhanced" class="video-enhanced" playsinline preload="auto"></video>

            <span class="compare-tag before">ANTES · ORIGINAL</span>
            <span class="compare-tag after">DESPUÉS · MEJORADO</span>

            <div id="splitLine" class="split-line"></div>
            <div id="splitHandle" class="split-handle" role="slider" aria-label="Comparar antes y después" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" tabindex="0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="margin-left:-8px">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </div>
          </div>

          <div class="transport">
            <button id="playBtn" class="transport-btn" type="button" aria-label="Reproducir o pausar">
              <svg id="playIcon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="6 4 20 12 6 20 6 4" />
              </svg>
              <svg id="pauseIcon" class="hidden" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            </button>
            <input id="seekBar" class="seek-bar" type="range" min="0" max="100" step="0.1" value="0" aria-label="Progreso del video" />
            <span id="timecode" class="timecode">00:00 / 00:00</span>
          </div>
        </div>
      </div>

      <div class="controls-card">
        <div class="controls-header">
          <h3>Ajustes de motor</h3>
        </div>

        <div class="sliders-grid">
          <div class="control-box">
            <div class="control-top">
              <label class="control-label" for="structure">ESTRUCTURA</label>
              <output id="structureOut" class="control-value">65</output>
            </div>
            <input id="structure" class="range-slider" type="range" min="0" max="100" value="65" />
            <p class="control-desc">Realza detalles finos y microtexturas preservando bordes limpios.</p>
          </div>

          <div class="control-box">
            <div class="control-top">
              <label class="control-label" for="sharpen">AFILAR</label>
              <output id="sharpenOut" class="control-value">20</output>
            </div>
            <input id="sharpen" class="range-slider" type="range" min="0" max="100" value="20" />
            <p class="control-desc">Incrementa la nitidez general sin generar halos artificiales.</p>
          </div>

          <div class="control-box">
            <div class="control-top">
              <label class="control-label" for="clarity">CLARIDAD</label>
              <output id="clarityOut" class="control-value">25</output>
            </div>
            <input id="clarity" class="range-slider" type="range" min="0" max="100" value="25" />
            <p class="control-desc">Mejora la definición local y el microcontraste de la escena.</p>
          </div>
        </div>

        <div class="action-area">
          <button id="processBtn" class="btn-primary" type="button" disabled>
            Procesar y exportar MP4
          </button>

          <div id="progressBox" class="progress-box hidden">
            <div class="progress-meta">
              <span id="statusText">Preparando motor...</span>
              <span id="pctText">0%</span>
            </div>
            <div class="progress-track">
              <div id="progressFill" class="progress-fill"></div>
            </div>
          </div>

          <a id="downloadBtn" class="btn-download hidden" download="structure-ai-enhanced.mp4">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Descargar video MP4
          </a>

          <p id="noticeText" class="notice">
            FFmpeg WebAssembly · El procesamiento se ejecuta localmente en tu navegador.
          </p>
        </div>
      </div>
    </section>

    <footer class="footer">
      <span>STRUCTURE AI · VIDEO ENHANCEMENT ENGINE</span>
      <span>Procesamiento local en dispositivo · MP4 H.264</span>
    </footer>
  </main>
`;

const $ = (id) => document.getElementById(id);

let currentFile = null;
let videoUrl = null;
let outputUrl = null;
let ffmpeg = null;
let engineLoaded = false;
let isBusy = false;
let splitPercent = 50;

const sliders = [
  ['structure', 'structureOut'],
  ['sharpen', 'sharpenOut'],
  ['clarity', 'clarityOut'],
];

function updateSliderFill(input) {
  const pct = ((input.value - input.min) / (input.max - input.min)) * 100;
  input.style.setProperty('--pct', `${pct}%`);
}

function updateLivePreviewFilter() {
  const s = Number($('structure').value) / 100;
  const a = Number($('sharpen').value) / 100;
  const c = Number($('clarity').value) / 100;

  // Real-time visual approximation on the "DESPUÉS" layer
  const sharpAmount = s * 0.45 + a * 0.55;
  const center = (1 + 4 * sharpAmount).toFixed(3);
  const edge = (-sharpAmount).toFixed(3);

  $('convMatrix').setAttribute(
    'kernelMatrix',
    `0 ${edge} 0 ${edge} ${center} ${edge} 0 ${edge} 0`
  );

  const slope = (1 + c * 0.16 + s * 0.04).toFixed(3);
  const intercept = (-(c * 0.16 + s * 0.04) * 0.5).toFixed(3);

  const transfer = $('clarityTransfer');
  for (const fn of transfer.children) {
    fn.setAttribute('slope', slope);
    fn.setAttribute('intercept', intercept);
  }

  $('videoEnhanced').style.filter = 'url(#previewFilter)';
}

for (const [inputId, outId] of sliders) {
  const input = $(inputId);
  const out = $(outId);
  updateSliderFill(input);
  input.addEventListener('input', () => {
    out.textContent = input.value;
    updateSliderFill(input);
    updateLivePreviewFilter();
  });
}

updateLivePreviewFilter();

function setNotice(text, isError = false) {
  const el = $('noticeText');
  el.textContent = text;
  el.classList.toggle('error', isError);
}

function setProgress(pct, label) {
  $('progressBox').classList.remove('hidden');
  const clamped = Math.max(0, Math.min(100, pct));
  $('progressFill').style.width = `${clamped}%`;
  $('pctText').textContent = `${Math.round(clamped)}%`;
  $('statusText').textContent = label;
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function applySplit(pct) {
  splitPercent = Math.max(0, Math.min(100, pct));
  $('splitLine').style.left = `${splitPercent}%`;
  $('splitHandle').style.left = `${splitPercent}%`;
  $('splitHandle').setAttribute('aria-valuenow', String(Math.round(splitPercent)));
  $('videoEnhanced').style.clipPath = `inset(0 0 0 ${splitPercent}%)`;
}

applySplit(50);

// Split-screen pointer interaction (mouse + touch)
let draggingSplit = false;
function updateSplitFromClientX(clientX) {
  const rect = $('viewport').getBoundingClientRect();
  if (!rect.width) return;
  const pct = ((clientX - rect.left) / rect.width) * 100;
  applySplit(pct);
}

$('splitHandle').addEventListener('pointerdown', (e) => {
  draggingSplit = true;
  $('splitHandle').classList.add('active');
  $('splitHandle').setPointerCapture(e.pointerId);
  updateSplitFromClientX(e.clientX);
});

$('splitHandle').addEventListener('pointermove', (e) => {
  if (!draggingSplit) return;
  updateSplitFromClientX(e.clientX);
});

$('splitHandle').addEventListener('pointerup', () => {
  draggingSplit = false;
  $('splitHandle').classList.remove('active');
});

$('viewport').addEventListener('pointerdown', (e) => {
  if (e.target === $('splitHandle') || $('splitHandle').contains(e.target)) return;
  updateSplitFromClientX(e.clientX);
});

// File selection & drag-and-drop
$('chooseBtn').addEventListener('click', (e) => {
  e.stopPropagation();
  $('fileInput').click();
});

$('changeBtn').addEventListener('click', () => $('fileInput').click());

$('dropzone').addEventListener('click', () => $('fileInput').click());

$('dropzone').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    $('fileInput').click();
  }
});

$('dropzone').addEventListener('dragover', (e) => {
  e.preventDefault();
  $('dropzone').classList.add('drag');
});

$('dropzone').addEventListener('dragleave', () => {
  $('dropzone').classList.remove('drag');
});

$('dropzone').addEventListener('drop', (e) => {
  e.preventDefault();
  $('dropzone').classList.remove('drag');
  if (e.dataTransfer.files[0]) loadVideo(e.dataTransfer.files[0]);
});

$('fileInput').addEventListener('change', (e) => {
  if (e.target.files[0]) loadVideo(e.target.files[0]);
});

function syncVideos(source, target) {
  if (Math.abs(source.currentTime - target.currentTime) > 0.08) {
    target.currentTime = source.currentTime;
  }
}

function loadVideo(file) {
  if (!file.type.startsWith('video/')) {
    setNotice('Selecciona un archivo de video válido (MP4, MOV, WebM).', true);
    return;
  }
  if (file.size > 800 * 1024 * 1024) {
    setNotice('El archivo supera los 800 MB. Prueba con un video más corto.', true);
    return;
  }

  currentFile = file;
  if (videoUrl) URL.revokeObjectURL(videoUrl);
  if (outputUrl) {
    URL.revokeObjectURL(outputUrl);
    outputUrl = null;
  }

  videoUrl = URL.createObjectURL(file);

  const vOrig = $('videoOriginal');
  const vEnh = $('videoEnhanced');
  vOrig.src = videoUrl;
  vEnh.src = videoUrl;

  $('dropzone').classList.add('hidden');
  $('playerWrapper').classList.remove('hidden');
  $('changeBtn').classList.remove('hidden');
  $('downloadBtn').classList.add('hidden');
  $('progressBox').classList.add('hidden');
  $('processBtn').disabled = false;

  const sizeMb = (file.size / 1048576).toFixed(1);
  $('fileMeta').textContent = `${file.name} · ${sizeMb} MB`;
  setNotice('Video listo. Ajusta Estructura, Afilar y Claridad y pulsa Procesar.');

  vEnh.onloadedmetadata = () => {
    const res = `${vEnh.videoWidth}×${vEnh.videoHeight}`;
    $('fileMeta').textContent = `${res} · ${sizeMb} MB`;
    $('timecode').textContent = `00:00 / ${formatTime(vEnh.duration)}`;
    $('seekBar').value = '0';
  };
}

// Unified playback controls
const vOrig = $('videoOriginal');
const vEnh = $('videoEnhanced');

function updatePlayIcon(playing) {
  $('playIcon').classList.toggle('hidden', playing);
  $('pauseIcon').classList.toggle('hidden', !playing);
}

$('playBtn').addEventListener('click', async () => {
  if (!currentFile) return;
  if (vEnh.paused) {
    vOrig.currentTime = vEnh.currentTime;
    await Promise.all([vOrig.play().catch(() => {}), vEnh.play().catch(() => {})]);
    updatePlayIcon(true);
  } else {
    vOrig.pause();
    vEnh.pause();
    updatePlayIcon(false);
  }
});

vEnh.addEventListener('timeupdate', () => {
  if (!vEnh.duration) return;
  syncVideos(vEnh, vOrig);
  const pct = (vEnh.currentTime / vEnh.duration) * 100;
  $('seekBar').value = String(pct);
  $('timecode').textContent = `${formatTime(vEnh.currentTime)} / ${formatTime(vEnh.duration)}`;
});

vEnh.addEventListener('ended', () => {
  vOrig.pause();
  updatePlayIcon(false);
});

$('seekBar').addEventListener('input', (e) => {
  if (!vEnh.duration) return;
  const targetTime = (Number(e.target.value) / 100) * vEnh.duration;
  vEnh.currentTime = targetTime;
  vOrig.currentTime = targetTime;
});

// FFmpeg WebAssembly Engine
async function ensureEngine() {
  if (engineLoaded) return;
  ffmpeg = new FFmpeg();
  ffmpeg.on('progress', ({ progress }) => {
    setProgress(8 + progress * 86, 'Procesando fotogramas...');
  });
  setProgress(2, 'Cargando motor FFmpeg WebAssembly...');
  const base = 'https://unpkg.com/@ffmpeg/core@0.12.10/dist/umd';
  await ffmpeg.load({
    coreURL: await toBlobURL(`${base}/ffmpeg-core.js`, 'text/javascript'),
    wasmURL: await toBlobURL(`${base}/ffmpeg-core.wasm`, 'application/wasm'),
  });
  engineLoaded = true;
}

$('processBtn').addEventListener('click', async () => {
  if (!currentFile || isBusy) return;
  isBusy = true;
  $('processBtn').disabled = true;
  $('downloadBtn').classList.add('hidden');

  try {
    await ensureEngine();

    const extMatch = currentFile.name.split('.').pop()?.toLowerCase().match(/^(mp4|mov|webm|m4v)$/);
    const ext = extMatch ? extMatch[0] : 'mp4';
    const inputName = `input.${ext}`;
    const outputName = 'structure-ai-enhanced.mp4';

    await ffmpeg.writeFile(inputName, await fetchFile(currentFile));

    const s = Number($('structure').value);
    const a = Number($('sharpen').value);
    const c = Number($('clarity').value);

    const filters = [];
    if (s > 0) {
      // Contrast Adaptive Sharpening: enhances microtextures while minimizing halos
      filters.push(`cas=strength=${(s / 100).toFixed(2)}`);
    }
    if (a > 0) {
      // Controlled unsharp mask for crispness without excessive noise
      filters.push(`unsharp=5:5:${((a / 100) * 1.1).toFixed(2)}:5:5:0`);
    }
    if (c > 0) {
      // Subtle local contrast & definition
      filters.push(`eq=contrast=${(1 + (c / 100) * 0.16).toFixed(3)}:saturation=${(1 + (c / 100) * 0.05).toFixed(3)}`);
    }

    const args = [
      '-i', inputName,
      '-map', '0:v:0',
      '-map', '0:a?',
      ...(filters.length ? ['-vf', filters.join(',')] : []),
      '-c:v', 'libx264',
      '-preset', 'ultrafast',
      '-crf', '19',
      '-pix_fmt', 'yuv420p',
      '-c:a', 'aac',
      '-b:a', '192k',
      '-movflags', '+faststart',
      outputName,
    ];

    setProgress(7, 'Iniciando procesamiento de video...');
    await ffmpeg.exec(args);

    setProgress(97, 'Generando archivo MP4...');
    const data = await ffmpeg.readFile(outputName);
    const blob = new Blob([data.buffer], { type: 'video/mp4' });

    if (outputUrl) URL.revokeObjectURL(outputUrl);
    outputUrl = URL.createObjectURL(blob);

    $('downloadBtn').href = outputUrl;
    $('downloadBtn').classList.remove('hidden');

    setProgress(100, '¡Video mejorado listo!');
    setNotice(`Listo: ${(blob.size / 1048576).toFixed(1)} MB. Pulsa "Descargar video MP4".`);

    try {
      await ffmpeg.deleteFile(inputName);
      await ffmpeg.deleteFile(outputName);
    } catch {
      // Ignore cleanup errors
    }
  } catch (err) {
    console.error(err);
    $('progressBox').classList.add('hidden');
    setNotice(`No se pudo procesar el video. Prueba con un MP4 más corto. ${err?.message || ''}`, true);
  } finally {
    isBusy = false;
    $('processBtn').disabled = !currentFile;
  }
});

window.addEventListener('beforeunload', () => {
  if (videoUrl) URL.revokeObjectURL(videoUrl);
  if (outputUrl) URL.revokeObjectURL(outputUrl);
});
