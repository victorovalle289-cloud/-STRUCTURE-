var Y=Object.defineProperty;var j=e=>{throw TypeError(e)};var Z=(e,t,r)=>t in e?Y(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var c=(e,t,r)=>Z(e,typeof t!="symbol"?t+"":t,r),W=(e,t,r)=>t.has(e)||j("Cannot "+r);var n=(e,t,r)=>(W(e,t,"read from private field"),r?r.call(e):t.get(e)),b=(e,t,r)=>t.has(e)?j("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),D=(e,t,r,s)=>(W(e,t,"write to private field"),s?s.call(e,r):t.set(e,r),r);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const d of o.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function r(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(a){if(a.ep)return;a.ep=!0;const o=r(a);fetch(a.href,o)}})();var l;(function(e){e.LOAD="LOAD",e.EXEC="EXEC",e.FFPROBE="FFPROBE",e.WRITE_FILE="WRITE_FILE",e.READ_FILE="READ_FILE",e.DELETE_FILE="DELETE_FILE",e.RENAME="RENAME",e.CREATE_DIR="CREATE_DIR",e.LIST_DIR="LIST_DIR",e.DELETE_DIR="DELETE_DIR",e.ERROR="ERROR",e.DOWNLOAD="DOWNLOAD",e.PROGRESS="PROGRESS",e.LOG="LOG",e.MOUNT="MOUNT",e.UNMOUNT="UNMOUNT"})(l||(l={}));const J=(()=>{let e=0;return()=>e++})(),Q=new Error("ffmpeg is not loaded, call `await ffmpeg.load()` first"),ee=new Error("called FFmpeg.terminate()");var h,y,m,O,x,C,p;class te{constructor(){b(this,h,null);b(this,y,{});b(this,m,{});b(this,O,[]);b(this,x,[]);c(this,"loaded",!1);b(this,C,()=>{n(this,h)&&(n(this,h).onmessage=({data:{id:t,type:r,data:s}})=>{switch(r){case l.LOAD:this.loaded=!0,n(this,y)[t](s);break;case l.MOUNT:case l.UNMOUNT:case l.EXEC:case l.FFPROBE:case l.WRITE_FILE:case l.READ_FILE:case l.DELETE_FILE:case l.RENAME:case l.CREATE_DIR:case l.LIST_DIR:case l.DELETE_DIR:n(this,y)[t](s);break;case l.LOG:n(this,O).forEach(a=>a(s));break;case l.PROGRESS:n(this,x).forEach(a=>a(s));break;case l.ERROR:n(this,m)[t](s);break}delete n(this,y)[t],delete n(this,m)[t]})});b(this,p,({type:t,data:r},s=[],a)=>n(this,h)?new Promise((o,d)=>{const f=J();n(this,h)&&n(this,h).postMessage({id:f,type:t,data:r},s),n(this,y)[f]=o,n(this,m)[f]=d,a==null||a.addEventListener("abort",()=>{d(new DOMException(`Message # ${f} was aborted`,"AbortError"))},{once:!0})}):Promise.reject(Q));c(this,"load",({classWorkerURL:t,...r}={},{signal:s}={})=>(n(this,h)||(D(this,h,t?new Worker(new URL(t,import.meta.url),{type:"module"}):new Worker(new URL("/assets/worker-BAOIWoxA.js",import.meta.url),{type:"module"})),n(this,C).call(this)),n(this,p).call(this,{type:l.LOAD,data:r},void 0,s)));c(this,"exec",(t,r=-1,{signal:s}={})=>n(this,p).call(this,{type:l.EXEC,data:{args:t,timeout:r}},void 0,s));c(this,"ffprobe",(t,r=-1,{signal:s}={})=>n(this,p).call(this,{type:l.FFPROBE,data:{args:t,timeout:r}},void 0,s));c(this,"terminate",()=>{const t=Object.keys(n(this,m));for(const r of t)n(this,m)[r](ee),delete n(this,m)[r],delete n(this,y)[r];n(this,h)&&(n(this,h).terminate(),D(this,h,null),this.loaded=!1)});c(this,"writeFile",(t,r,{signal:s}={})=>{const a=[];return r instanceof Uint8Array&&a.push(r.buffer),n(this,p).call(this,{type:l.WRITE_FILE,data:{path:t,data:r}},a,s)});c(this,"mount",(t,r,s)=>{const a=[];return n(this,p).call(this,{type:l.MOUNT,data:{fsType:t,options:r,mountPoint:s}},a)});c(this,"unmount",t=>{const r=[];return n(this,p).call(this,{type:l.UNMOUNT,data:{mountPoint:t}},r)});c(this,"readFile",(t,r="binary",{signal:s}={})=>n(this,p).call(this,{type:l.READ_FILE,data:{path:t,encoding:r}},void 0,s));c(this,"deleteFile",(t,{signal:r}={})=>n(this,p).call(this,{type:l.DELETE_FILE,data:{path:t}},void 0,r));c(this,"rename",(t,r,{signal:s}={})=>n(this,p).call(this,{type:l.RENAME,data:{oldPath:t,newPath:r}},void 0,s));c(this,"createDir",(t,{signal:r}={})=>n(this,p).call(this,{type:l.CREATE_DIR,data:{path:t}},void 0,r));c(this,"listDir",(t,{signal:r}={})=>n(this,p).call(this,{type:l.LIST_DIR,data:{path:t}},void 0,r));c(this,"deleteDir",(t,{signal:r}={})=>n(this,p).call(this,{type:l.DELETE_DIR,data:{path:t}},void 0,r))}on(t,r){t==="log"?n(this,O).push(r):t==="progress"&&n(this,x).push(r)}off(t,r){t==="log"?D(this,O,n(this,O).filter(s=>s!==r)):t==="progress"&&D(this,x,n(this,x).filter(s=>s!==r))}}h=new WeakMap,y=new WeakMap,m=new WeakMap,O=new WeakMap,x=new WeakMap,C=new WeakMap,p=new WeakMap;var H;(function(e){e.MEMFS="MEMFS",e.NODEFS="NODEFS",e.NODERAWFS="NODERAWFS",e.IDBFS="IDBFS",e.WORKERFS="WORKERFS",e.PROXYFS="PROXYFS"})(H||(H={}));const re=new Error("failed to get response body reader"),ie=new Error("failed to complete download"),se="Content-Length",ae=e=>new Promise((t,r)=>{const s=new FileReader;s.onload=()=>{const{result:a}=s;a instanceof ArrayBuffer?t(new Uint8Array(a)):t(new Uint8Array)},s.onerror=a=>{var o,d;r(Error(`File could not be read! Code=${((d=(o=a==null?void 0:a.target)==null?void 0:o.error)==null?void 0:d.code)||-1}`))},s.readAsArrayBuffer(e)}),ne=async e=>{let t;if(typeof e=="string")/data:_data\/([a-zA-Z]*);base64,([^"]*)/.test(e)?t=atob(e.split(",")[1]).split("").map(r=>r.charCodeAt(0)):t=await(await fetch(e)).arrayBuffer();else if(e instanceof URL)t=await(await fetch(e)).arrayBuffer();else if(e instanceof File||e instanceof Blob)t=await ae(e);else return new Uint8Array;return new Uint8Array(t)},oe=async(e,t)=>{var a;const r=await fetch(e);let s;try{const o=parseInt(r.headers.get(se)||"-1"),d=(a=r.body)==null?void 0:a.getReader();if(!d)throw re;const f=[];let v=0;for(;;){const{done:E,value:T}=await d.read(),P=T?T.length:0;if(E){if(o!=-1&&o!==v)throw ie;t&&t({url:e,total:o,received:v,delta:P,done:E});break}f.push(T),v+=P,t&&t({url:e,total:o,received:v,delta:P,done:E})}const R=new Uint8Array(v);let M=0;for(const E of f)R.set(E,M),M+=E.length;s=R.buffer}catch(o){console.log("failed to send download progress event: ",o),s=await r.arrayBuffer()}return s},z=async(e,t,r=!1,s)=>{const a=r?await oe(e,s):await(await fetch(e)).arrayBuffer(),o=new Blob([a],{type:t});return URL.createObjectURL(o)},le=document.querySelector("#app");le.innerHTML=`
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
`;const i=e=>document.getElementById(e);let I=null,w=null,g=null,L=null,G=!1,U=!1,B=50;const de=[["structure","structureOut"],["sharpen","sharpenOut"],["clarity","clarityOut"]];function X(e){const t=(e.value-e.min)/(e.max-e.min)*100;e.style.setProperty("--pct",`${t}%`)}function V(){const e=Number(i("structure").value)/100,t=Number(i("sharpen").value)/100,r=Number(i("clarity").value)/100,s=e*.45+t*.55,a=(1+4*s).toFixed(3),o=(-s).toFixed(3);i("convMatrix").setAttribute("kernelMatrix",`0 ${o} 0 ${o} ${a} ${o} 0 ${o} 0`);const d=(1+r*.16+e*.04).toFixed(3),f=(-(r*.16+e*.04)*.5).toFixed(3),v=i("clarityTransfer");for(const R of v.children)R.setAttribute("slope",d),R.setAttribute("intercept",f);i("videoEnhanced").style.filter="url(#previewFilter)"}for(const[e,t]of de){const r=i(e),s=i(t);X(r),r.addEventListener("input",()=>{s.textContent=r.value,X(r),V()})}V();function N(e,t=!1){const r=i("noticeText");r.textContent=e,r.classList.toggle("error",t)}function k(e,t){i("progressBox").classList.remove("hidden");const r=Math.max(0,Math.min(100,e));i("progressFill").style.width=`${r}%`,i("pctText").textContent=`${Math.round(r)}%`,i("statusText").textContent=t}function S(e){if(!Number.isFinite(e)||e<0)return"00:00";const t=Math.floor(e/60),r=Math.floor(e%60);return`${String(t).padStart(2,"0")}:${String(r).padStart(2,"0")}`}function q(e){B=Math.max(0,Math.min(100,e)),i("splitLine").style.left=`${B}%`,i("splitHandle").style.left=`${B}%`,i("splitHandle").setAttribute("aria-valuenow",String(Math.round(B))),i("videoEnhanced").style.clipPath=`inset(0 0 0 ${B}%)`}q(50);let $=!1;function _(e){const t=i("viewport").getBoundingClientRect();if(!t.width)return;const r=(e-t.left)/t.width*100;q(r)}i("splitHandle").addEventListener("pointerdown",e=>{$=!0,i("splitHandle").classList.add("active"),i("splitHandle").setPointerCapture(e.pointerId),_(e.clientX)});i("splitHandle").addEventListener("pointermove",e=>{$&&_(e.clientX)});i("splitHandle").addEventListener("pointerup",()=>{$=!1,i("splitHandle").classList.remove("active")});i("viewport").addEventListener("pointerdown",e=>{e.target===i("splitHandle")||i("splitHandle").contains(e.target)||_(e.clientX)});i("chooseBtn").addEventListener("click",e=>{e.stopPropagation(),i("fileInput").click()});i("changeBtn").addEventListener("click",()=>i("fileInput").click());i("dropzone").addEventListener("click",()=>i("fileInput").click());i("dropzone").addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),i("fileInput").click())});i("dropzone").addEventListener("dragover",e=>{e.preventDefault(),i("dropzone").classList.add("drag")});i("dropzone").addEventListener("dragleave",()=>{i("dropzone").classList.remove("drag")});i("dropzone").addEventListener("drop",e=>{e.preventDefault(),i("dropzone").classList.remove("drag"),e.dataTransfer.files[0]&&K(e.dataTransfer.files[0])});i("fileInput").addEventListener("change",e=>{e.target.files[0]&&K(e.target.files[0])});function ce(e,t){Math.abs(e.currentTime-t.currentTime)>.08&&(t.currentTime=e.currentTime)}function K(e){if(!e.type.startsWith("video/")){N("Selecciona un archivo de video válido (MP4, MOV, WebM).",!0);return}if(e.size>800*1024*1024){N("El archivo supera los 800 MB. Prueba con un video más corto.",!0);return}I=e,w&&URL.revokeObjectURL(w),g&&(URL.revokeObjectURL(g),g=null),w=URL.createObjectURL(e);const t=i("videoOriginal"),r=i("videoEnhanced");t.src=w,r.src=w,i("dropzone").classList.add("hidden"),i("playerWrapper").classList.remove("hidden"),i("changeBtn").classList.remove("hidden"),i("downloadBtn").classList.add("hidden"),i("progressBox").classList.add("hidden"),i("processBtn").disabled=!1;const s=(e.size/1048576).toFixed(1);i("fileMeta").textContent=`${e.name} · ${s} MB`,N("Video listo. Ajusta Estructura, Afilar y Claridad y pulsa Procesar."),r.onloadedmetadata=()=>{const a=`${r.videoWidth}×${r.videoHeight}`;i("fileMeta").textContent=`${a} · ${s} MB`,i("timecode").textContent=`00:00 / ${S(r.duration)}`,i("seekBar").value="0"}}const A=i("videoOriginal"),u=i("videoEnhanced");function F(e){i("playIcon").classList.toggle("hidden",e),i("pauseIcon").classList.toggle("hidden",!e)}i("playBtn").addEventListener("click",async()=>{I&&(u.paused?(A.currentTime=u.currentTime,await Promise.all([A.play().catch(()=>{}),u.play().catch(()=>{})]),F(!0)):(A.pause(),u.pause(),F(!1)))});u.addEventListener("timeupdate",()=>{if(!u.duration)return;ce(u,A);const e=u.currentTime/u.duration*100;i("seekBar").value=String(e),i("timecode").textContent=`${S(u.currentTime)} / ${S(u.duration)}`});u.addEventListener("ended",()=>{A.pause(),F(!1)});i("seekBar").addEventListener("input",e=>{if(!u.duration)return;const t=Number(e.target.value)/100*u.duration;u.currentTime=t,A.currentTime=t});async function pe(){if(G)return;L=new te,L.on("progress",({progress:t})=>{k(8+t*86,"Procesando fotogramas...")}),k(2,"Cargando motor FFmpeg WebAssembly...");const e="https://unpkg.com/@ffmpeg/core@0.12.10/dist/umd";await L.load({coreURL:await z(`${e}/ffmpeg-core.js`,"text/javascript"),wasmURL:await z(`${e}/ffmpeg-core.wasm`,"application/wasm")}),G=!0}i("processBtn").addEventListener("click",async()=>{var e;if(!(!I||U)){U=!0,i("processBtn").disabled=!0,i("downloadBtn").classList.add("hidden");try{await pe();const t=(e=I.name.split(".").pop())==null?void 0:e.toLowerCase().match(/^(mp4|mov|webm|m4v)$/),s=`input.${t?t[0]:"mp4"}`,a="structure-ai-enhanced.mp4";await L.writeFile(s,await ne(I));const o=Number(i("structure").value),d=Number(i("sharpen").value),f=Number(i("clarity").value),v=[];o>0&&v.push(`cas=strength=${(o/100).toFixed(2)}`),d>0&&v.push(`unsharp=5:5:${(d/100*1.1).toFixed(2)}:5:5:0`),f>0&&v.push(`eq=contrast=${(1+f/100*.16).toFixed(3)}:saturation=${(1+f/100*.05).toFixed(3)}`);const R=["-i",s,"-map","0:v:0","-map","0:a?",...v.length?["-vf",v.join(",")]:[],"-c:v","libx264","-preset","ultrafast","-crf","19","-pix_fmt","yuv420p","-c:a","aac","-b:a","192k","-movflags","+faststart",a];k(7,"Iniciando procesamiento de video..."),await L.exec(R),k(97,"Generando archivo MP4...");const M=await L.readFile(a),E=new Blob([M.buffer],{type:"video/mp4"});g&&URL.revokeObjectURL(g),g=URL.createObjectURL(E),i("downloadBtn").href=g,i("downloadBtn").classList.remove("hidden"),k(100,"¡Video mejorado listo!"),N(`Listo: ${(E.size/1048576).toFixed(1)} MB. Pulsa "Descargar video MP4".`);try{await L.deleteFile(s),await L.deleteFile(a)}catch{}}catch(t){console.error(t),i("progressBox").classList.add("hidden"),N(`No se pudo procesar el video. Prueba con un MP4 más corto. ${(t==null?void 0:t.message)||""}`,!0)}finally{U=!1,i("processBtn").disabled=!I}}});window.addEventListener("beforeunload",()=>{w&&URL.revokeObjectURL(w),g&&URL.revokeObjectURL(g)});
