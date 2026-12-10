import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import './style.css';

const PRESETS = {
  ultra_cinematic: {
    label: 'ULTRA CINEMATIC',
    values: {
      structure: 68,
      sharpen: 28,
      clarity: 38,
      vibrance: 36,
      saturation: 58,
      contrast: 58,
      brightness: 52,
      temperature: 53,
      denoise: 18,
    },
  },
  natural: {
    label: 'Natural',
    values: {
      structure: 35,
      sharpen: 15,
      clarity: 15,
      vibrance: 12,
      saturation: 52,
      contrast: 52,
      brightness: 50,
      temperature: 50,
      denoise: 10,
    },
  },
  cinematic: {
    label: 'Cinematic',
    values: {
      structure: 50,
      sharpen: 20,
      clarity: 30,
      vibrance: 22,
      saturation: 54,
      contrast: 60,
      brightness: 49,
      temperature: 47,
      denoise: 15,
    },
  },
  ultra_color: {
    label: 'Ultra Color',
    values: {
      structure: 45,
      sharpen: 22,
      clarity: 28,
      vibrance: 60,
      saturation: 66,
      contrast: 55,
      brightness: 52,
      temperature: 52,
      denoise: 10,
    },
  },
  gaming_hdr: {
    label: 'Gaming HDR',
    values: {
      structure: 78,
      sharpen: 38,
      clarity: 48,
      vibrance: 46,
      saturation: 62,
      contrast: 62,
      brightness: 54,
      temperature: 51,
      denoise: 12,
    },
  },
  detalles_pro: {
    label: 'Detalles Pro',
    values: {
      structure: 85,
      sharpen: 42,
      clarity: 35,
      vibrance: 15,
      saturation: 50,
      contrast: 54,
      brightness: 50,
      temperature: 50,
      denoise: 22,
    },
  },
};

const CONTROL_DEFS = [
  { id: 'structure', label: 'ESTRUCTURA', default: 68, desc: 'Realce adaptativo de microtexturas y detalles finos.' },
  { id: 'sharpen', label: 'NITIDEZ', default: 28, desc: 'Definición de bordes sin generar halos artificiales.' },
  { id: 'clarity', label: 'CLARIDAD', default: 38, desc: 'Microcontraste local y profundidad de escena.' },
  { id: 'vibrance', label: 'INTENSIDAD COLOR', default: 36, desc: 'Aumenta colores apagados sin saturar en exceso.' },
  { id: 'saturation', label: 'SATURACIÓN', default: 58, desc: 'Riqueza cromática general (50 = neutro).' },
  { id: 'contrast', label: 'CONTRASTE', default: 58, desc: 'Contraste cinematográfico entre luces y sombras (50 = neutro).' },
  { id: 'brightness', label: 'BRILLO / EXPOSICIÓN', default: 52, desc: 'Recuperación de zonas oscuras e iluminación (50 = neutro).' },
  { id: 'temperature', label: 'TEMPERATURA', default: 53, desc: 'Balance frío/cálido de la imagen (50 = neutro).' },
  { id: 'denoise', label: 'REDUCCIÓN RUIDO', default: 18, desc: 'Limpieza de grano y artefactos de compresión.' },
];

const SUPPORTED_EXTS = ['mp4', 'mov', 'mkv', 'avi', 'webm', 'm4v'];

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
      <div class="topbar-actions">
        <button id="installPwaBtn" class="btn-install-pwa hidden" type="button">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          INSTALAR STRUCTURE AI
        </button>
        <div class="status-pill">
          <span class="status-dot"></span>
          PROCESAMIENTO LOCAL
        </div>
      </div>
    </header>

    <div id="iosInstallBanner" class="ios-install-banner hidden">
      <span>En iPhone/iPad: pulsa el botón <strong>Compartir</strong> en Safari y selecciona <strong>«Añadir a pantalla de inicio»</strong> para instalar STRUCTURE AI.</span>
      <button id="closeIosBanner" class="btn-ghost" type="button">Cerrar</button>
    </div>

    <section class="workspace">
      <div class="stage-card">
        <div class="stage-header">
          <div class="stage-title">
            <span class="stage-badge">MONITOR DE PREVISUALIZACIÓN</span>
            <span id="fileMeta" class="file-meta">Sin archivo cargado</span>
          </div>
          <button id="changeBtn" class="btn-ghost hidden" type="button">Cambiar video</button>
        </div>

        <input id="fileInput" type="file" accept=".mp4,.mov,.mkv,.avi,.webm,.m4v,video/*" hidden />

        <div id="dropzone" class="dropzone" role="button" tabindex="0" aria-label="Seleccionar video">
          <div class="drop-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </div>
          <h2>Cargar video para mejorar</h2>
          <p>Compatible con MP4, MOV, MKV, AVI, WEBM y M4V. Procesamiento local en tu dispositivo.</p>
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
          <h3>Perfiles inteligentes</h3>
          <button id="resetBtn" class="btn-ghost" type="button">Restablecer</button>
        </div>

        <div id="presetsBar" class="presets-bar">
          ${Object.entries(PRESETS)
            .map(
              ([key, p], idx) =>
                `<button type="button" class="preset-btn ${idx === 0 ? 'active' : ''}" data-preset="${key}">${p.label}</button>`
            )
            .join('')}
        </div>

        <div class="controls-header" style="margin-top:4px">
          <h3>Sistema de color y detalle</h3>
        </div>

        <div class="sliders-grid">
          ${CONTROL_DEFS.map(
            (c) => `
            <div class="control-box">
              <div class="control-top">
                <label class="control-label" for="${c.id}">${c.label}</label>
                <output id="${c.id}Out" class="control-value">${c.default}</output>
              </div>
              <input id="${c.id}" class="range-slider" type="range" min="0" max="100" value="${c.default}" />
              <p class="control-desc">${c.desc}</p>
            </div>
          `
          ).join('')}
        </div>

        <div class="export-options">
          <div class="export-field">
            <label for="qualitySelect">Calidad de exportación</label>
            <select id="qualitySelect" class="export-select">
              <option value="22">Alta (CRF 22)</option>
              <option value="19" selected>Muy alta (CRF 19)</option>
              <option value="16">Máxima (CRF 16)</option>
            </select>
          </div>
          <div class="export-field">
            <label for="bitrateSelect">Bitrate de video</label>
            <select id="bitrateSelect" class="export-select">
              <option value="auto" selected>Automático (CRF)</option>
              <option value="4M">4 Mbps</option>
              <option value="8M">8 Mbps</option>
              <option value="12M">12 Mbps</option>
              <option value="20M">20 Mbps</option>
            </select>
          </div>
        </div>

        <div class="action-area">
          <div class="action-buttons">
            <button id="processBtn" class="btn-primary" type="button" disabled>
              Procesar y exportar MP4
            </button>
            <button id="cancelBtn" class="btn-cancel hidden" type="button">
              Cancelar
            </button>
          </div>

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
            FFmpeg WebAssembly · Procesamiento local en tu navegador (MP4 H.264 + AAC).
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
let cancelRequested = false;
let processStartTime = 0;
let lastFfmpegLog = '';
let splitPercent = 50;

function updateSliderFill(input) {
  const pct = ((input.value - input.min) / (input.max - input.min)) * 100;
  input.style.setProperty('--pct', `${pct}%`);
}

function getControlValues() {
  const vals = {};
  for (const c of CONTROL_DEFS) {
    vals[c.id] = Number($(c.id).value);
  }
  return vals;
}

function updateLivePreviewFilter() {
  const v = getControlValues();

  // Sharpness & Structure approximation via 3x3 convolution
  const sharpAmount = (v.structure / 100) * 0.35 + (v.sharpen / 100) * 0.45;
  const center = (1 + 4 * sharpAmount).toFixed(3);
  const edge = (-sharpAmount).toFixed(3);
  $('convMatrix').setAttribute('kernelMatrix', `0 ${edge} 0 ${edge} ${center} ${edge} 0 ${edge} 0`);

  // Clarity + Contrast + Brightness
  const contrastFactor = 1 + ((v.contrast - 50) / 50) * 0.25 + (v.clarity / 100) * 0.14;
  const brightnessOffset = ((v.brightness - 50) / 50) * 0.14;
  const slope = Math.max(0.5, contrastFactor).toFixed(3);
  const intercept = (-(contrastFactor - 1) * 0.5 + brightnessOffset).toFixed(3);

  const transfer = $('clarityTransfer');
  for (const fn of transfer.children) {
    fn.setAttribute('slope', slope);
    fn.setAttribute('intercept', intercept);
  }

  // Saturation + Vibrance + Temperature CSS approximation
  const sat = Math.max(0.2, 1 + ((v.saturation - 50) / 50) * 0.45 + (v.vibrance / 100) * 0.28).toFixed(3);
  const tempShift = ((v.temperature - 50) / 50) * 8; // subtle hue/sepia feel
  const sepia = tempShift > 0 ? (tempShift * 0.015).toFixed(3) : '0';
  const hue = tempShift < 0 ? `${(tempShift * 1.2).toFixed(1)}deg` : '0deg';

  $('videoEnhanced').style.filter = `url(#previewFilter) saturate(${sat}) sepia(${sepia}) hue-rotate(${hue})`;
}

for (const c of CONTROL_DEFS) {
  const input = $(c.id);
  const out = $(`${c.id}Out`);
  updateSliderFill(input);
  input.addEventListener('input', () => {
    out.textContent = input.value;
    updateSliderFill(input);
    updateLivePreviewFilter();
    document.querySelectorAll('.preset-btn').forEach((b) => b.classList.remove('active'));
  });
}

function applyPreset(key) {
  const preset = PRESETS[key];
  if (!preset) return;
  for (const [id, val] of Object.entries(preset.values)) {
    const input = $(id);
    const out = $(`${id}Out`);
    if (input && out) {
      input.value = String(val);
      out.textContent = String(val);
      updateSliderFill(input);
    }
  }
  updateLivePreviewFilter();
  document.querySelectorAll('.preset-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.preset === key);
  });
}

$('presetsBar').addEventListener('click', (e) => {
  const btn = e.target.closest('.preset-btn');
  if (!btn) return;
  applyPreset(btn.dataset.preset);
});

$('resetBtn').addEventListener('click', () => {
  applyPreset('natural');
});

updateLivePreviewFilter();

function setNotice(text, isError = false) {
  const el = $('noticeText');
  el.textContent = text;
  el.classList.toggle('error', isError);
}

function formatEta(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return '';
  if (seconds < 60) return ` · ~${Math.ceil(seconds)}s restantes`;
  const m = Math.floor(seconds / 60);
  const s = Math.ceil(seconds % 60);
  return ` · ~${m}m ${s}s restantes`;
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

let draggingSplit = false;
function updateSplitFromClientX(clientX) {
  const rect = $('viewport').getBoundingClientRect();
  if (!rect.width) return;
  applySplit(((clientX - rect.left) / rect.width) * 100);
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
$('dropzone').addEventListener('dragleave', () => $('dropzone').classList.remove('drag'));
$('dropzone').addEventListener('drop', (e) => {
  e.preventDefault();
  $('dropzone').classList.remove('drag');
  if (e.dataTransfer.files[0]) loadVideo(e.dataTransfer.files[0]);
});
$('fileInput').addEventListener('change', (e) => {
  if (e.target.files[0]) loadVideo(e.target.files[0]);
});

function getFileExtension(name) {
  const ext = name.split('.').pop()?.toLowerCase() || '';
  return SUPPORTED_EXTS.includes(ext) ? ext : '';
}

function loadVideo(file) {
  const ext = getFileExtension(file.name);
  if (!file.type.startsWith('video/') && !ext) {
    setNotice('Formato no reconocido. Usa MP4, MOV, MKV, AVI, WEBM o M4V.', true);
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
  const formatLabel = (ext || 'video').toUpperCase();
  $('fileMeta').textContent = `${formatLabel} · ${sizeMb} MB`;

  const devMem = navigator.deviceMemory || 4;
  if (file.size > devMem * 180 * 1024 * 1024) {
    setNotice(`Archivo grande (${sizeMb} MB) para procesamiento en navegador. Si falta memoria, usa un archivo más ligero.`, false);
  } else {
    setNotice('Video cargado. Ajusta los controles o elige un perfil y pulsa Procesar.');
  }

  vEnh.onloadedmetadata = () => {
    const res = `${vEnh.videoWidth}×${vEnh.videoHeight}`;
    $('fileMeta').textContent = `${formatLabel} · ${res} · ${sizeMb} MB`;
    $('timecode').textContent = `00:00 / ${formatTime(vEnh.duration)}`;
    $('seekBar').value = '0';
  };
}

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
  if (Math.abs(vEnh.currentTime - vOrig.currentTime) > 0.08) {
    vOrig.currentTime = vEnh.currentTime;
  }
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

async function ensureEngine() {
  if (engineLoaded && ffmpeg) return;
  ffmpeg = new FFmpeg();
  ffmpeg.on('log', ({ message }) => {
    if (message && message.trim()) lastFfmpegLog = message.trim();
  });
  ffmpeg.on('progress', ({ progress }) => {
    if (cancelRequested) return;
    const p = Math.max(0, Math.min(1, progress));
    const elapsed = (Date.now() - processStartTime) / 1000;
    const eta = p > 0.03 ? (elapsed / p) * (1 - p) : 0;
    setProgress(8 + p * 86, `Procesando fotogramas...${formatEta(eta)}`);
  });
  setProgress(2, 'Cargando motor FFmpeg WebAssembly...');
  const base = 'https://unpkg.com/@ffmpeg/core@0.12.10/dist/umd';
  await ffmpeg.load({
    coreURL: await toBlobURL(`${base}/ffmpeg-core.js`, 'text/javascript'),
    wasmURL: await toBlobURL(`${base}/ffmpeg-core.wasm`, 'application/wasm'),
  });
  engineLoaded = true;
}

function buildFilterChain(v) {
  const filters = ['format=yuv420p'];

  if (v.denoise > 0) {
    const luma = ((v.denoise / 100) * 3.5).toFixed(2);
    const chroma = ((v.denoise / 100) * 2.5).toFixed(2);
    filters.push(`hqdn3d=${luma}:${chroma}:3:3`);
  }

  if (v.structure > 0) {
    const amt = ((v.structure / 100) * 0.95).toFixed(2);
    filters.push(`unsharp=5:5:${amt}:5:5:0`);
  }

  if (v.sharpen > 0) {
    const amt = ((v.sharpen / 100) * 0.85).toFixed(2);
    filters.push(`unsharp=3:3:${amt}:3:3:0`);
  }

  const contrast = (1 + ((v.contrast - 50) / 50) * 0.22 + (v.clarity / 100) * 0.12).toFixed(3);
  const brightness = (((v.brightness - 50) / 50) * 0.12).toFixed(3);
  const saturation = Math.max(0.1, 1 + ((v.saturation - 50) / 50) * 0.4 + (v.vibrance / 100) * 0.22).toFixed(3);
  filters.push(`eq=contrast=${contrast}:brightness=${brightness}:saturation=${saturation}`);

  if (v.temperature !== 50) {
    const shift = ((v.temperature - 50) / 50) * 0.14;
    const rs = shift.toFixed(3);
    const bs = (-shift).toFixed(3);
    filters.push(`colorbalance=rs=${rs}:bs=${bs}`);
  }

  return filters;
}

$('cancelBtn').addEventListener('click', () => {
  if (!isBusy) return;
  cancelRequested = true;
  if (ffmpeg) {
    try {
      ffmpeg.terminate();
    } catch {
      // Ignore termination errors
    }
    ffmpeg = null;
    engineLoaded = false;
  }
  isBusy = false;
  $('cancelBtn').classList.add('hidden');
  $('progressBox').classList.add('hidden');
  $('processBtn').disabled = !currentFile;
  setNotice('Procesamiento cancelado. Memoria liberada.');
});

$('processBtn').addEventListener('click', async () => {
  if (!currentFile || isBusy) return;
  isBusy = true;
  cancelRequested = false;
  lastFfmpegLog = '';
  processStartTime = Date.now();

  $('processBtn').disabled = true;
  $('cancelBtn').classList.remove('hidden');
  $('downloadBtn').classList.add('hidden');

  const ext = getFileExtension(currentFile.name) || 'mp4';
  const inputName = `input.${ext}`;
  const outputName = 'structure-ai-enhanced.mp4';

  try {
    await ensureEngine();
    if (cancelRequested) return;

    setProgress(5, 'Cargando video en memoria...');
    await ffmpeg.writeFile(inputName, await fetchFile(currentFile));
    if (cancelRequested) return;

    const filters = buildFilterChain(getControlValues());
    const crf = $('qualitySelect').value;
    const bitrate = $('bitrateSelect').value;

    const args = [
      '-i', inputName,
      '-map', '0:v:0',
      '-map', '0:a?',
      '-vf', filters.join(','),
      '-c:v', 'libx264',
      '-preset', 'ultrafast',
      ...(bitrate === 'auto' ? ['-crf', crf] : ['-b:v', bitrate, '-maxrate', bitrate, '-bufsize', bitrate]),
      '-pix_fmt', 'yuv420p',
      '-c:a', 'aac',
      '-b:a', '192k',
      '-movflags', '+faststart',
      outputName,
    ];

    setProgress(7, 'Iniciando procesamiento de video...');
    const exitCode = await ffmpeg.exec(args);
    if (cancelRequested) return;
    if (exitCode !== 0) {
      throw new Error(lastFfmpegLog || `FFmpeg finalizó con código ${exitCode}`);
    }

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
    if (cancelRequested) return;
    console.error(err);
    $('progressBox').classList.add('hidden');
    const detail = err?.message || lastFfmpegLog || 'Error desconocido';
    const isMem = /memory|oom|out of memory|allocation/i.test(detail);
    setNotice(
      isMem
        ? 'Memoria insuficiente en el navegador para este video. Prueba con un archivo más ligero o menor bitrate.'
        : `Error al procesar: ${detail}`,
      true
    );
  } finally {
    isBusy = false;
    $('cancelBtn').classList.add('hidden');
    $('processBtn').disabled = !currentFile;
  }
});

window.addEventListener('beforeunload', () => {
  if (videoUrl) URL.revokeObjectURL(videoUrl);
  if (outputUrl) URL.revokeObjectURL(outputUrl);
});

// PWA Service Worker & Installation
let deferredInstallPrompt = null;

function isStandaloneMode() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  );
}

function isIosDevice() {
  return /iphone|ipad|ipod/i.test(window.navigator.userAgent);
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch((err) => {
      console.warn('Service Worker registration failed:', err);
    });
  });
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  if (!isStandaloneMode()) {
    $('installPwaBtn').classList.remove('hidden');
  }
});

$('installPwaBtn').addEventListener('click', async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  const { outcome } = await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  if (outcome === 'accepted') {
    $('installPwaBtn').classList.add('hidden');
    setNotice('Instalando STRUCTURE AI en tu dispositivo...');
  }
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  $('installPwaBtn').classList.add('hidden');
  setNotice('STRUCTURE AI instalada correctamente. Ya puedes abrirla como aplicación.');
});

if (isIosDevice() && !isStandaloneMode()) {
  $('iosInstallBanner').classList.remove('hidden');
}

$('closeIosBanner').addEventListener('click', () => {
  $('iosInstallBanner').classList.add('hidden');
});
