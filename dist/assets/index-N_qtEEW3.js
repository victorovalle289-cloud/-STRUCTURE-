var de=Object.defineProperty;var Y=e=>{throw TypeError(e)};var ce=(e,t,i)=>t in e?de(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var u=(e,t,i)=>ce(e,typeof t!="symbol"?t+"":t,i),Z=(e,t,i)=>t.has(e)||Y("Cannot "+i);var o=(e,t,i)=>(Z(e,t,"read from private field"),i?i.call(e):t.get(e)),O=(e,t,i)=>t.has(e)?Y("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,i),F=(e,t,i,n)=>(Z(e,t,"write to private field"),n?n.call(e,i):t.set(e,i),i);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const c of r.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&n(c)}).observe(document,{childList:!0,subtree:!0});function i(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=i(s);fetch(s.href,r)}})();var l;(function(e){e.LOAD="LOAD",e.EXEC="EXEC",e.FFPROBE="FFPROBE",e.WRITE_FILE="WRITE_FILE",e.READ_FILE="READ_FILE",e.DELETE_FILE="DELETE_FILE",e.RENAME="RENAME",e.CREATE_DIR="CREATE_DIR",e.LIST_DIR="LIST_DIR",e.DELETE_DIR="DELETE_DIR",e.ERROR="ERROR",e.DOWNLOAD="DOWNLOAD",e.PROGRESS="PROGRESS",e.LOG="LOG",e.MOUNT="MOUNT",e.UNMOUNT="UNMOUNT"})(l||(l={}));const pe=(()=>{let e=0;return()=>e++})(),ue=new Error("ffmpeg is not loaded, call `await ffmpeg.load()` first"),fe=new Error("called FFmpeg.terminate()");var m,I,L,B,C,_,f;class ve{constructor(){O(this,m,null);O(this,I,{});O(this,L,{});O(this,B,[]);O(this,C,[]);u(this,"loaded",!1);O(this,_,()=>{o(this,m)&&(o(this,m).onmessage=({data:{id:t,type:i,data:n}})=>{switch(i){case l.LOAD:this.loaded=!0,o(this,I)[t](n);break;case l.MOUNT:case l.UNMOUNT:case l.EXEC:case l.FFPROBE:case l.WRITE_FILE:case l.READ_FILE:case l.DELETE_FILE:case l.RENAME:case l.CREATE_DIR:case l.LIST_DIR:case l.DELETE_DIR:o(this,I)[t](n);break;case l.LOG:o(this,B).forEach(s=>s(n));break;case l.PROGRESS:o(this,C).forEach(s=>s(n));break;case l.ERROR:o(this,L)[t](n);break}delete o(this,I)[t],delete o(this,L)[t]})});O(this,f,({type:t,data:i},n=[],s)=>o(this,m)?new Promise((r,c)=>{const h=pe();o(this,m)&&o(this,m).postMessage({id:h,type:t,data:i},n),o(this,I)[h]=r,o(this,L)[h]=c,s==null||s.addEventListener("abort",()=>{c(new DOMException(`Message # ${h} was aborted`,"AbortError"))},{once:!0})}):Promise.reject(ue));u(this,"load",({classWorkerURL:t,...i}={},{signal:n}={})=>(o(this,m)||(F(this,m,t?new Worker(new URL(t,import.meta.url),{type:"module"}):new Worker(new URL("/assets/worker-BAOIWoxA.js",import.meta.url),{type:"module"})),o(this,_).call(this)),o(this,f).call(this,{type:l.LOAD,data:i},void 0,n)));u(this,"exec",(t,i=-1,{signal:n}={})=>o(this,f).call(this,{type:l.EXEC,data:{args:t,timeout:i}},void 0,n));u(this,"ffprobe",(t,i=-1,{signal:n}={})=>o(this,f).call(this,{type:l.FFPROBE,data:{args:t,timeout:i}},void 0,n));u(this,"terminate",()=>{const t=Object.keys(o(this,L));for(const i of t)o(this,L)[i](fe),delete o(this,L)[i],delete o(this,I)[i];o(this,m)&&(o(this,m).terminate(),F(this,m,null),this.loaded=!1)});u(this,"writeFile",(t,i,{signal:n}={})=>{const s=[];return i instanceof Uint8Array&&s.push(i.buffer),o(this,f).call(this,{type:l.WRITE_FILE,data:{path:t,data:i}},s,n)});u(this,"mount",(t,i,n)=>{const s=[];return o(this,f).call(this,{type:l.MOUNT,data:{fsType:t,options:i,mountPoint:n}},s)});u(this,"unmount",t=>{const i=[];return o(this,f).call(this,{type:l.UNMOUNT,data:{mountPoint:t}},i)});u(this,"readFile",(t,i="binary",{signal:n}={})=>o(this,f).call(this,{type:l.READ_FILE,data:{path:t,encoding:i}},void 0,n));u(this,"deleteFile",(t,{signal:i}={})=>o(this,f).call(this,{type:l.DELETE_FILE,data:{path:t}},void 0,i));u(this,"rename",(t,i,{signal:n}={})=>o(this,f).call(this,{type:l.RENAME,data:{oldPath:t,newPath:i}},void 0,n));u(this,"createDir",(t,{signal:i}={})=>o(this,f).call(this,{type:l.CREATE_DIR,data:{path:t}},void 0,i));u(this,"listDir",(t,{signal:i}={})=>o(this,f).call(this,{type:l.LIST_DIR,data:{path:t}},void 0,i));u(this,"deleteDir",(t,{signal:i}={})=>o(this,f).call(this,{type:l.DELETE_DIR,data:{path:t}},void 0,i))}on(t,i){t==="log"?o(this,B).push(i):t==="progress"&&o(this,C).push(i)}off(t,i){t==="log"?F(this,B,o(this,B).filter(n=>n!==i)):t==="progress"&&F(this,C,o(this,C).filter(n=>n!==i))}}m=new WeakMap,I=new WeakMap,L=new WeakMap,B=new WeakMap,C=new WeakMap,_=new WeakMap,f=new WeakMap;var J;(function(e){e.MEMFS="MEMFS",e.NODEFS="NODEFS",e.NODERAWFS="NODERAWFS",e.IDBFS="IDBFS",e.WORKERFS="WORKERFS",e.PROXYFS="PROXYFS"})(J||(J={}));const he=new Error("failed to get response body reader"),me=new Error("failed to complete download"),Ee="Content-Length",be=e=>new Promise((t,i)=>{const n=new FileReader;n.onload=()=>{const{result:s}=n;s instanceof ArrayBuffer?t(new Uint8Array(s)):t(new Uint8Array)},n.onerror=s=>{var r,c;i(Error(`File could not be read! Code=${((c=(r=s==null?void 0:s.target)==null?void 0:r.error)==null?void 0:c.code)||-1}`))},n.readAsArrayBuffer(e)}),ge=async e=>{let t;if(typeof e=="string")/data:_data\/([a-zA-Z]*);base64,([^"]*)/.test(e)?t=atob(e.split(",")[1]).split("").map(i=>i.charCodeAt(0)):t=await(await fetch(e)).arrayBuffer();else if(e instanceof URL)t=await(await fetch(e)).arrayBuffer();else if(e instanceof File||e instanceof Blob)t=await be(e);else return new Uint8Array;return new Uint8Array(t)},Re=async(e,t)=>{var s;const i=await fetch(e);let n;try{const r=parseInt(i.headers.get(Ee)||"-1"),c=(s=i.body)==null?void 0:s.getReader();if(!c)throw he;const h=[];let d=0;for(;;){const{done:E,value:g}=await c.read(),R=g?g.length:0;if(E){if(r!=-1&&r!==d)throw me;t&&t({url:e,total:r,received:d,delta:R,done:E});break}h.push(g),d+=R,t&&t({url:e,total:r,received:d,delta:R,done:E})}const y=new Uint8Array(d);let b=0;for(const E of h)y.set(E,b),b+=E.length;n=y.buffer}catch(r){console.log("failed to send download progress event: ",r),n=await i.arrayBuffer()}return n},Q=async(e,t,i=!1,n)=>{const s=i?await Re(e,n):await(await fetch(e)).arrayBuffer(),r=new Blob([s],{type:t});return URL.createObjectURL(r)},ee={free_fire_iphone_pro:{label:"FREE FIRE IPHONE PRO",values:{structure:74,sharpen:32,clarity:42,vibrance:42,saturation:60,contrast:59,brightness:53,temperature:51,denoise:16}},iphone_17_pro:{label:"IPHONE 17 PRO LOOK",values:{structure:66,sharpen:26,clarity:36,vibrance:32,saturation:56,contrast:57,brightness:52,temperature:52,denoise:18}},iphone_natural_hdr:{label:"IPHONE NATURAL HDR",values:{structure:55,sharpen:22,clarity:34,vibrance:24,saturation:54,contrast:55,brightness:54,temperature:51,denoise:15}},free_fire_ultra_pro:{label:"FREE FIRE ULTRA PRO",values:{structure:80,sharpen:38,clarity:46,vibrance:48,saturation:63,contrast:61,brightness:53,temperature:50,denoise:14}},free_fire_competitivo:{label:"FREE FIRE COMPETITIVO",values:{structure:76,sharpen:40,clarity:50,vibrance:35,saturation:56,contrast:60,brightness:55,temperature:49,denoise:10}},cinematic_ultra:{label:"CINEMATIC ULTRA",values:{structure:58,sharpen:24,clarity:38,vibrance:28,saturation:55,contrast:62,brightness:49,temperature:47,denoise:20}},color_master:{label:"COLOR MASTER",values:{structure:52,sharpen:24,clarity:30,vibrance:56,saturation:64,contrast:56,brightness:52,temperature:52,denoise:12}},sharp_detail_pro:{label:"SHARP DETAIL PRO",values:{structure:86,sharpen:44,clarity:36,vibrance:18,saturation:52,contrast:55,brightness:51,temperature:50,denoise:22}},natural_original:{label:"NATURAL ORIGINAL",values:{structure:20,sharpen:10,clarity:10,vibrance:8,saturation:50,contrast:50,brightness:50,temperature:50,denoise:5}}},G=[{id:"structure",label:"ESTRUCTURA",default:74,desc:"Textura fina y microcontraste sin halos."},{id:"sharpen",label:"NITIDEZ",default:32,desc:"Definición limpia de bordes y personajes."},{id:"clarity",label:"CLARIDAD",default:42,desc:"Separación visual entre sujeto y escenario."},{id:"vibrance",label:"INTENSIDAD COLOR",default:42,desc:"Colores vivos sin sobresaturar tonos de piel."},{id:"saturation",label:"SATURACIÓN",default:60,desc:"Riqueza cromática equilibrada (50 = neutro)."},{id:"contrast",label:"CONTRASTE",default:59,desc:"Sombras profundas y blancos limpios (50 = neutro)."},{id:"brightness",label:"BRILLO / SOMBRAS",default:53,desc:"Recuperación de detalles oscuros (50 = neutro)."},{id:"temperature",label:"BALANCE BLANCOS",default:51,desc:"Temperatura fría/cálida estilo iPhone Pro (50 = neutro)."},{id:"denoise",label:"REDUCCIÓN RUIDO",default:16,desc:"Limpieza inteligente de grano y artefactos."}],Le=["mp4","mov","mkv","avi","webm","m4v"],j=/android/i.test(navigator.userAgent),U=navigator.deviceMemory||(j?4:8),we=document.querySelector("#app");we.innerHTML=`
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
          <div class="brand-subtitle">IPHONE VISUAL ENGINE · V2</div>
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
      <span>En iPhone/iPad: pulsa <strong>Compartir</strong> en Safari y selecciona <strong>«Añadir a pantalla de inicio»</strong> para instalar STRUCTURE AI.</span>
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
          <p>Compatible con MP4, MOV, MKV, AVI, WEBM y M4V. Optimizado para Free Fire y clips móviles.</p>
          <button id="chooseBtn" class="btn-select" type="button">Seleccionar video</button>
        </div>

        <div id="playerWrapper" class="player-wrapper hidden">
          <div id="viewport" class="viewport">
            <video id="videoOriginal" playsinline muted preload="auto"></video>
            <video id="videoEnhanced" class="video-enhanced" playsinline preload="auto"></video>

            <span class="compare-tag before">ANTES · ORIGINAL</span>
            <span class="compare-tag after">DESPUÉS · IPHONE ENGINE</span>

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
        <div class="section-title-row">
          <span class="section-tag">GAMING COLOR MASTER</span>
          <button id="resetBtn" class="btn-ghost" type="button">Restablecer</button>
        </div>

        <div id="presetsBar" class="presets-bar">
          ${Object.entries(ee).map(([e,t],i)=>`<button type="button" class="preset-btn ${i===0?"active":""}" data-preset="${e}">${t.label}</button>`).join("")}
        </div>

        <div class="section-block">
          <div class="section-title-row">
            <span class="section-tag">MOTOR IPHONE VISUAL</span>
            <span id="perfBadge" class="perf-badge">
              ${j||U<=6?"ANDROID PERFORMANCE MODE: ACTIVO":`RAM DETECTADA: ~${U} GB`}
            </span>
          </div>

          <div class="toggle-row">
            <div class="toggle-info">
              <strong>ANDROID PERFORMANCE MODE</strong>
              <small>Optimiza memoria RAM y estabilidad para teléfonos como Redmi Note 14.</small>
            </div>
            <input id="androidPerfToggle" class="toggle-input" type="checkbox" ${j||U<=6?"checked":""} />
          </div>

          <div class="sliders-grid">
            ${G.map(e=>`
              <div class="control-box">
                <div class="control-top">
                  <label class="control-label" for="${e.id}">${e.label}</label>
                  <output id="${e.id}Out" class="control-value">${e.default}</output>
                </div>
                <input id="${e.id}" class="range-slider" type="range" min="0" max="100" value="${e.default}" />
                <p class="control-desc">${e.desc}</p>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="section-block">
          <div class="section-title-row">
            <span class="section-tag">EXPORTACIÓN PROFESIONAL H.264</span>
          </div>

          <div class="export-options-v2">
            <div class="export-field">
              <label for="qualitySelect">Calidad</label>
              <select id="qualitySelect" class="export-select">
                <option value="24">Estándar (CRF 24)</option>
                <option value="21">Alta (CRF 21)</option>
                <option value="18" selected>Ultra (CRF 18)</option>
                <option value="15">Máxima (CRF 15)</option>
              </select>
            </div>
            <div class="export-field">
              <label for="bitrateSelect">Bitrate</label>
              <select id="bitrateSelect" class="export-select">
                <option value="auto" selected>Automático</option>
                <option value="8M">8 Mbps</option>
                <option value="12M">12 Mbps</option>
                <option value="20M">20 Mbps</option>
                <option value="30M">30 Mbps</option>
              </select>
            </div>
            <div class="export-field">
              <label for="fpsSelect">FPS</label>
              <select id="fpsSelect" class="export-select">
                <option value="original" selected>Original</option>
                <option value="30">30 FPS</option>
                <option value="60">60 FPS</option>
                <option value="90">90 FPS</option>
                <option value="120">120 FPS</option>
              </select>
            </div>
          </div>

          <div class="toggle-row">
            <div class="toggle-info">
              <strong>Interpolación de movimiento (opcional)</strong>
              <small>Suaviza transiciones al subir a 60/90/120 FPS (no crea cuadros reales nativos; alto consumo de CPU/RAM).</small>
            </div>
            <input id="interpToggle" class="toggle-input" type="checkbox" />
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

          <a id="downloadBtn" class="btn-download hidden" download="structure-ai-v2.mp4">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Descargar video MP4
          </a>

          <p id="noticeText" class="notice">
            STRUCTURE AI V2 · Motor iPhone Visual + FFmpeg WebAssembly (H.264 + AAC).
          </p>
        </div>
      </div>
    </section>

    <footer class="footer">
      <span>STRUCTURE AI V2 · IPHONE VISUAL ENGINE</span>
      <span>Procesamiento local en dispositivo · MP4 H.264</span>
    </footer>
  </main>
`;const a=e=>document.getElementById(e);let M=null,x=null,w=null,v=null,H=!1,$=!1,S=!1,te=0,T=[],k=50;function W(e){const t=(e.value-e.min)/(e.max-e.min)*100;e.style.setProperty("--pct",`${t}%`)}function ie(){const e={};for(const t of G)e[t.id]=Number(a(t.id).value);return e}function q(){const e=ie(),t=e.structure/100*.35+e.sharpen/100*.45,i=(1+4*t).toFixed(3),n=(-t).toFixed(3);a("convMatrix").setAttribute("kernelMatrix",`0 ${n} 0 ${n} ${i} ${n} 0 ${n} 0`);const s=1+(e.contrast-50)/50*.24+e.clarity/100*.14,r=(e.brightness-50)/50*.14,c=Math.max(.5,s).toFixed(3),h=(-(s-1)*.5+r).toFixed(3),d=a("clarityTransfer");for(const R of d.children)R.setAttribute("slope",c),R.setAttribute("intercept",h);const y=Math.max(.2,1+(e.saturation-50)/50*.45+e.vibrance/100*.25).toFixed(3),b=(e.temperature-50)/50*8,E=b>0?(b*.015).toFixed(3):"0",g=b<0?`${(b*1.2).toFixed(1)}deg`:"0deg";a("videoEnhanced").style.filter=`url(#previewFilter) saturate(${y}) sepia(${E}) hue-rotate(${g})`}for(const e of G){const t=a(e.id),i=a(`${e.id}Out`);W(t),t.addEventListener("input",()=>{i.textContent=t.value,W(t),q(),document.querySelectorAll(".preset-btn").forEach(n=>n.classList.remove("active"))})}function ae(e){const t=ee[e];if(t){for(const[i,n]of Object.entries(t.values)){const s=a(i),r=a(`${i}Out`);s&&r&&(s.value=String(n),r.textContent=String(n),W(s))}q(),document.querySelectorAll(".preset-btn").forEach(i=>{i.classList.toggle("active",i.dataset.preset===e)})}}a("presetsBar").addEventListener("click",e=>{const t=e.target.closest(".preset-btn");t&&ae(t.dataset.preset)});a("resetBtn").addEventListener("click",()=>{ae("natural_original")});q();function A(e,t=!1){const i=a("noticeText");i.textContent=e,i.classList.toggle("error",t)}function ye(e){if(!Number.isFinite(e)||e<=0)return"";if(e<60)return` · ~${Math.ceil(e)}s restantes`;const t=Math.floor(e/60),i=Math.ceil(e%60);return` · ~${t}m ${i}s restantes`}function D(e,t){a("progressBox").classList.remove("hidden");const i=Math.max(0,Math.min(100,e));a("progressFill").style.width=`${i}%`,a("pctText").textContent=`${Math.round(i)}%`,a("statusText").textContent=t}function V(e){if(!Number.isFinite(e)||e<0)return"00:00";const t=Math.floor(e/60),i=Math.floor(e%60);return`${String(t).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function ne(e){k=Math.max(0,Math.min(100,e)),a("splitLine").style.left=`${k}%`,a("splitHandle").style.left=`${k}%`,a("splitHandle").setAttribute("aria-valuenow",String(Math.round(k))),a("videoEnhanced").style.clipPath=`inset(0 0 0 ${k}%)`}ne(50);let X=!1;function K(e){const t=a("viewport").getBoundingClientRect();t.width&&ne((e-t.left)/t.width*100)}a("splitHandle").addEventListener("pointerdown",e=>{X=!0,a("splitHandle").classList.add("active"),a("splitHandle").setPointerCapture(e.pointerId),K(e.clientX)});a("splitHandle").addEventListener("pointermove",e=>{X&&K(e.clientX)});a("splitHandle").addEventListener("pointerup",()=>{X=!1,a("splitHandle").classList.remove("active")});a("viewport").addEventListener("pointerdown",e=>{e.target===a("splitHandle")||a("splitHandle").contains(e.target)||K(e.clientX)});a("chooseBtn").addEventListener("click",e=>{e.stopPropagation(),a("fileInput").click()});a("changeBtn").addEventListener("click",()=>a("fileInput").click());a("dropzone").addEventListener("click",()=>a("fileInput").click());a("dropzone").addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),a("fileInput").click())});a("dropzone").addEventListener("dragover",e=>{e.preventDefault(),a("dropzone").classList.add("drag")});a("dropzone").addEventListener("dragleave",()=>a("dropzone").classList.remove("drag"));a("dropzone").addEventListener("drop",e=>{e.preventDefault(),a("dropzone").classList.remove("drag"),e.dataTransfer.files[0]&&re(e.dataTransfer.files[0])});a("fileInput").addEventListener("change",e=>{e.target.files[0]&&re(e.target.files[0])});function se(e){var i;const t=((i=e.split(".").pop())==null?void 0:i.toLowerCase())||"";return Le.includes(t)?t:""}function re(e){const t=se(e.name);if(!e.type.startsWith("video/")&&!t){A("Formato no reconocido. Usa MP4, MOV, MKV, AVI, WEBM o M4V.",!0);return}M=e,x&&URL.revokeObjectURL(x),w&&(URL.revokeObjectURL(w),w=null),x=URL.createObjectURL(e);const i=a("videoOriginal"),n=a("videoEnhanced");i.src=x,n.src=x,a("dropzone").classList.add("hidden"),a("playerWrapper").classList.remove("hidden"),a("changeBtn").classList.remove("hidden"),a("downloadBtn").classList.add("hidden"),a("progressBox").classList.add("hidden"),a("processBtn").disabled=!1;const s=(e.size/1048576).toFixed(1),r=(t||"video").toUpperCase();a("fileMeta").textContent=`${r} · ${s} MB`,e.size>U*140*1024*1024?A(`Advertencia: archivo grande (${s} MB) para la RAM disponible (~${U} GB). Se recomienda Android Performance Mode.`,!1):A("Video cargado. Selecciona un perfil (ej. FREE FIRE IPHONE PRO) y pulsa Procesar."),n.onloadedmetadata=()=>{const c=`${n.videoWidth}×${n.videoHeight}`;a("fileMeta").textContent=`${r} · ${c} · ${s} MB`,a("timecode").textContent=`00:00 / ${V(n.duration)}`,a("seekBar").value="0"}}const P=a("videoOriginal"),p=a("videoEnhanced");function z(e){a("playIcon").classList.toggle("hidden",e),a("pauseIcon").classList.toggle("hidden",!e)}a("playBtn").addEventListener("click",async()=>{M&&(p.paused?(P.currentTime=p.currentTime,await Promise.all([P.play().catch(()=>{}),p.play().catch(()=>{})]),z(!0)):(P.pause(),p.pause(),z(!1)))});p.addEventListener("timeupdate",()=>{if(!p.duration)return;Math.abs(p.currentTime-P.currentTime)>.08&&(P.currentTime=p.currentTime);const e=p.currentTime/p.duration*100;a("seekBar").value=String(e),a("timecode").textContent=`${V(p.currentTime)} / ${V(p.duration)}`});p.addEventListener("ended",()=>{P.pause(),z(!1)});a("seekBar").addEventListener("input",e=>{if(!p.duration)return;const t=Number(e.target.value)/100*p.duration;p.currentTime=t,P.currentTime=t});async function Oe(e){const t=["https://unpkg.com/@ffmpeg/core@0.12.10/dist/umd","https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/umd"];let i=null;for(const n of t)try{const s=await Q(`${n}/ffmpeg-core.js`,"text/javascript"),r=await Q(`${n}/ffmpeg-core.wasm`,"application/wasm");await e.load({coreURL:s,wasmURL:r});return}catch(s){i=s}throw new Error(`No se pudo descargar FFmpeg WebAssembly desde CDN (${(i==null?void 0:i.message)||"sin conexión"})`)}async function Ie(){H&&v||(v=new ve,v.on("log",({message:e})=>{e&&e.trim()&&(T.push(e.trim()),T.length>25&&T.shift())}),v.on("progress",({progress:e})=>{if(S)return;const t=Math.max(0,Math.min(1,e)),i=(Date.now()-te)/1e3,n=t>.03?i/t*(1-t):0;D(10+t*84,`Procesando fotogramas...${ye(n)}`)}),D(2,"Cargando motor FFmpeg WebAssembly..."),await Oe(v),H=!0)}function Ae(e,t,i,n){const s=["scale=trunc(iw/2)*2:trunc(ih/2)*2","format=yuv420p"];if(e.denoise>0&&!n){const d=(e.denoise/100*3.2).toFixed(2),y=(e.denoise/100*2.2).toFixed(2);s.push(`hqdn3d=${d}:${y}:3:3`)}if(e.structure>0){const d=(e.structure/100*.9).toFixed(2);s.push(`unsharp=5:5:${d}:5:5:0`)}if(e.sharpen>0){const d=(e.sharpen/100*.8).toFixed(2);s.push(`unsharp=3:3:${d}:3:3:0`)}const r=(1+(e.contrast-50)/50*.22+e.clarity/100*.12).toFixed(3),c=((e.brightness-50)/50*.11).toFixed(3),h=Math.max(.1,1+(e.saturation-50)/50*.38+e.vibrance/100*.22).toFixed(3);if(s.push(`eq=contrast=${r}:brightness=${c}:saturation=${h}`),e.temperature!==50){const d=(e.temperature-50)/50*.14;s.push(`colorbalance=rs=${d.toFixed(3)}:bs=${(-d).toFixed(3)}`)}return t!=="original"&&(i&&!n?s.push(`minterpolate=fps=${t}:mi_mode=blend`):s.push(`fps=${t}`)),s}function xe(e){if(e instanceof Error&&e.message)return e.message;if(typeof e=="string"&&e.trim())return e;const t=T.slice(-3).join(" | ");return t||"Fallo interno de FFmpeg WebAssembly (verifica formato o memoria disponible)."}a("cancelBtn").addEventListener("click",()=>{if($){if(S=!0,v){try{v.terminate()}catch{}v=null,H=!1}$=!1,a("cancelBtn").classList.add("hidden"),a("progressBox").classList.add("hidden"),a("processBtn").disabled=!M,A("Procesamiento cancelado. Memoria liberada.")}});a("processBtn").addEventListener("click",async()=>{if(!M||$)return;$=!0,S=!1,T=[],te=Date.now(),a("processBtn").disabled=!0,a("cancelBtn").classList.remove("hidden"),a("downloadBtn").classList.add("hidden");const t=`input.${se(M.name)||"mp4"}`,i="structure-ai-v2.mp4";try{if(await Ie(),S||(D(5,"Cargando video en memoria..."),await v.writeFile(t,await ge(M)),S))return;if(!(await v.listDir("/")).some(le=>le.name===t))throw new Error("No se pudo escribir el archivo de entrada en el sistema de archivos WASM.");const s=a("androidPerfToggle").checked,r=a("fpsSelect").value,c=a("interpToggle").checked,h=a("qualitySelect").value,d=a("bitrateSelect").value,y=Ae(ie(),r,c,s),b=["-i",t,"-map","0:v:0","-map","0:a?","-vf",y.join(","),"-c:v","libx264","-preset","ultrafast",...d==="auto"?["-crf",h]:["-b:v",d,"-maxrate",d,"-bufsize",d],"-pix_fmt","yuv420p","-c:a","aac","-b:a","192k","-movflags","+faststart",i];D(8,"Iniciando procesamiento de video...");const E=await v.exec(b);if(S)return;if(E!==0)throw new Error(T.slice(-3).join(" | ")||`FFmpeg finalizó con código ${E}`);D(96,"Verificando archivo MP4...");const g=await v.readFile(i);if(!g||g.byteLength===0)throw new Error("El archivo MP4 generado está vacío.");const R=new Blob([g.buffer],{type:"video/mp4"});w&&URL.revokeObjectURL(w),w=URL.createObjectURL(R),a("downloadBtn").href=w,a("downloadBtn").classList.remove("hidden"),D(100,"¡Video mejorado listo!"),A(`Exportación completada: ${(R.size/1048576).toFixed(1)} MB (MP4 H.264).`);try{await v.deleteFile(t),await v.deleteFile(i)}catch{}}catch(n){if(S)return;console.error("STRUCTURE AI Error:",n,T),a("progressBox").classList.add("hidden");const s=xe(n),r=/memory|oom|out of memory|allocation/i.test(s);A(r?"Memoria insuficiente en el dispositivo. Activa Android Performance Mode o usa un video más ligero.":`Error al procesar: ${s}`,!0)}finally{$=!1,a("cancelBtn").classList.add("hidden"),a("processBtn").disabled=!M}});window.addEventListener("beforeunload",()=>{x&&URL.revokeObjectURL(x),w&&URL.revokeObjectURL(w)});let N=null;function oe(){return window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0}function Se(){return/iphone|ipad|ipod/i.test(window.navigator.userAgent)}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("/sw.js",{scope:"/"}).catch(e=>{console.warn("Service Worker registration failed:",e)})});window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),N=e,oe()||a("installPwaBtn").classList.remove("hidden")});a("installPwaBtn").addEventListener("click",async()=>{if(!N)return;N.prompt();const{outcome:e}=await N.userChoice;N=null,e==="accepted"&&(a("installPwaBtn").classList.add("hidden"),A("Instalando STRUCTURE AI en tu dispositivo..."))});window.addEventListener("appinstalled",()=>{N=null,a("installPwaBtn").classList.add("hidden"),A("STRUCTURE AI instalada correctamente. Ya puedes abrirla como aplicación.")});Se()&&!oe()&&a("iosInstallBanner").classList.remove("hidden");a("closeIosBanner").addEventListener("click",()=>{a("iosInstallBanner").classList.add("hidden")});
