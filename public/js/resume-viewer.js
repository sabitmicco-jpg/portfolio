/**
 * Curriculum Vitae viewer (resume.html).
 *
 * One viewer, two documents. The resume PDF is rendered page by page with
 * PDF.js (loaded from cdnjs in resume.html); the CV is the original JPG.
 * Neither file is modified — they are only displayed.
 */
(function () {
  'use strict';

  const DOCS = {
    resume: { type: 'pdf', src: 'images/zeus-curriculum-vitae.pdf', file: 'Zeus_Michael_Curriculum_Vitae.pdf', label: 'Curriculum Vitae' },
  };
  const ZOOM_MIN = 0.5, ZOOM_MAX = 3, ZOOM_STEP = 0.25;

  const $ = (id) => document.getElementById(id);
  const viewer = $('rvViewer');
  if (!viewer) return;
  const stage = $('rvStage');
  const docEl = $('rvDoc');
  const loading = $('rvLoading');
  const errBox = $('rvError');
  const pageLbl = $('rvPage');
  const zoomLbl = $('rvZoomVal');
  const prevBtns = [$('rvPrev'), viewer.querySelector('.rv-side-prev')];
  const nextBtns = [$('rvNext'), viewer.querySelector('.rv-side-next')];

  const state = {
    doc: null,      // 'resume' | 'cv'
    zoom: 1,
    page: 1,
    pages: 1,
    pdf: null,      // cached PDFDocumentProxy
    token: 0,       // cancels stale renders when switching quickly
  };

  if (window.pdfjsLib) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }

  // ── UI helpers ─────────────────────────────────────────
  const show = (el, on) => { el.hidden = !on; };

  const toastEl = document.createElement('div');
  toastEl.className = 'rv-toast';
  toastEl.setAttribute('role', 'status');
  toastEl.setAttribute('aria-live', 'polite');
  viewer.appendChild(toastEl); // inside the viewer so it also shows in fullscreen
  let toastTimer;
  function toast(msg) {
    toastEl.innerHTML = `<i class="fa-solid fa-circle-check" aria-hidden="true"></i> ${msg}`;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  // Toolbar download always points at the selected document's original file
  const dlBtn = $('rvDownload');
  function updateDownload() {
    const d = DOCS[state.doc];
    dlBtn.href = d.src;
    dlBtn.download = d.file;
    dlBtn.setAttribute('aria-label', `Download ${d.label} (${d.file})`);
    dlBtn.title = `Download ${d.label}`;
    dlBtn.querySelector('span').textContent = `Download ${d.label}`;
  }
  dlBtn.addEventListener('click', () => toast(`Downloading ${DOCS[state.doc].file}…`));

  function setLoading(on) {
    show(loading, on);
    stage.setAttribute('aria-busy', on ? 'true' : 'false');
  }

  function setError(msg, link) {
    show(errBox, true);
    $('rvErrorMsg').textContent = msg;
    const a = $('rvErrorLink');
    if (link) { a.hidden = false; a.href = link; } else a.hidden = true;
    docEl.innerHTML = '';
  }

  function updatePager() {
    pageLbl.textContent = `Page ${state.page} of ${state.pages}`;
    prevBtns.forEach((b) => { b.disabled = state.page <= 1; });
    nextBtns.forEach((b) => { b.disabled = state.page >= state.pages; });
  }

  function updateZoom() {
    const pct = Math.round(state.zoom * 100) + '%';
    zoomLbl.textContent = pct;
    zoomLbl.setAttribute('aria-label', `Zoom ${pct}, click to reset`);
    $('rvZoomOut').disabled = state.zoom <= ZOOM_MIN;
    $('rvZoomIn').disabled = state.zoom >= ZOOM_MAX;
  }

  // Space available for one page at 100% (stage minus .rv-doc padding,
  // including the bottom gap kept clear for the floating toolbar).
  function fitBox() {
    const cs = getComputedStyle(docEl);
    const padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    const padY = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    return {
      w: Math.max(160, stage.clientWidth - padX),
      h: Math.max(160, stage.clientHeight - padY),
    };
  }
  // Scale that makes a w×h page fit entirely (contain), times the user zoom
  const fitScale = (w, h) => {
    const box = fitBox();
    return Math.min(box.w / w, box.h / h) * state.zoom;
  };

  // ── Rendering ──────────────────────────────────────────
  async function renderPdf(token) {
    if (!window.pdfjsLib) throw new Error('PDF viewer library failed to load.');
    if (!state.pdf) state.pdf = await window.pdfjsLib.getDocument(DOCS.resume.src).promise;
    if (token !== state.token) return;
    const pdf = state.pdf;
    state.pages = pdf.numPages;

    const frag = document.createDocumentFragment();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (let n = 1; n <= pdf.numPages; n++) {
      const page = await pdf.getPage(n);
      if (token !== state.token) return;
      const base = page.getViewport({ scale: 1 });
      const cssScale = fitScale(base.width, base.height);
      const vp = page.getViewport({ scale: cssScale * dpr });
      const canvas = document.createElement('canvas');
      canvas.className = 'rv-page-canvas';
      canvas.width = Math.floor(vp.width);
      canvas.height = Math.floor(vp.height);
      canvas.style.width = Math.floor(vp.width / dpr) + 'px';
      canvas.style.height = Math.floor(vp.height / dpr) + 'px';
      canvas.dataset.page = n;
      canvas.setAttribute('role', 'img');
      canvas.setAttribute('aria-label', `Curriculum Vitae page ${n} of ${pdf.numPages}`);
      await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
      if (token !== state.token) return;
      frag.appendChild(canvas);
    }
    docEl.replaceChildren(frag);
    observePages();
  }

  function renderImg(token) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.className = 'rv-page-img';
      img.alt = DOCS.cv.alt;
      img.decoding = 'async';
      img.onload = () => {
        if (token !== state.token) return resolve();
        // Fit the whole image (contain), never crop or stretch
        const s = fitScale(img.naturalWidth, img.naturalHeight);
        img.style.width = Math.round(img.naturalWidth * s) + 'px';
        img.style.height = Math.round(img.naturalHeight * s) + 'px';
        img.classList.add('loaded'); // global img fade-in rule
        img.draggable = false;

        // The image itself is the download trigger (original file, untouched)
        const link = document.createElement('a');
        link.className = 'rv-dl-link';
        link.href = DOCS.cv.src;
        link.download = DOCS.cv.file;
        link.title = 'Click to download CV';
        link.setAttribute('aria-label', 'Download CV (Zeus_Michael_CV.jpg)');
        link.append(img);
        link.insertAdjacentHTML('beforeend',
          '<span class="rv-dl-badge" aria-hidden="true"><i class="fa-solid fa-download"></i> Click to download CV</span>');
        link.addEventListener('click', () => toast('Downloading Zeus_Michael_CV.jpg…'));
        docEl.replaceChildren(link);
        state.pages = 1;
        resolve();
      };
      img.onerror = () => reject(new Error('The CV image could not be loaded.'));
      img.src = DOCS.cv.src;
    });
  }

  async function render({ keepScroll = false } = {}) {
    const token = ++state.token;
    const ratio = keepScroll && stage.scrollHeight ? stage.scrollTop / stage.scrollHeight : 0;
    show(errBox, false);
    setLoading(true);
    docEl.classList.add('is-switching');
    try {
      if (DOCS[state.doc].type === 'pdf') await renderPdf(token);
      else await renderImg(token);
      if (token !== state.token) return;
      stage.scrollTop = ratio * stage.scrollHeight;
      if (!keepScroll) { state.page = 1; stage.scrollTop = 0; stage.scrollLeft = 0; }
      updatePager();
    } catch (err) {
      if (token !== state.token) return;
      state.pages = 1; state.page = 1; updatePager();
      if (DOCS[state.doc].type === 'pdf') {
        setError('The Curriculum Vitae PDF could not be displayed in the viewer. You can still open it directly.', DOCS.resume.src);
      } else {
        setError('The CV image could not be loaded. Please try again later.', null);
      }
    } finally {
      if (token === state.token) {
        setLoading(false);
        requestAnimationFrame(() => docEl.classList.remove('is-switching'));
      }
    }
  }

  // Track which PDF page is in view while scrolling
  let pageObserver = null;
  function observePages() {
    if (pageObserver) pageObserver.disconnect();
    pageObserver = new IntersectionObserver((entries) => {
      const best = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (best) { state.page = +best.target.dataset.page; updatePager(); }
    }, { root: stage, threshold: [0.25, 0.5, 0.75] });
    docEl.querySelectorAll('[data-page]').forEach((c) => pageObserver.observe(c));
  }

  function goTo(n) {
    if (n < 1 || n > state.pages) return;
    state.page = n;
    const target = docEl.querySelector(`[data-page="${n}"]`);
    if (target) stage.scrollTo({ top: target.offsetTop - 24, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    updatePager();
  }

  // ── Document switching ─────────────────────────────────
  function selectDoc(key) {
    if (!DOCS[key] || key === state.doc) return;
    state.doc = key;
    state.zoom = 1;
    state.page = 1;
    viewer.querySelectorAll('.rv-tab').forEach((t) => {
      const on = t.dataset.doc === key;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
    });
    viewer.dataset.doc = key;
    stage.setAttribute('aria-labelledby', key === 'resume' ? 'rvTabResume' : 'rvTabCv');
    updateZoom();
    updateDownload();
    render();
  }

  viewer.querySelectorAll('.rv-tab').forEach((t) => t.addEventListener('click', () => selectDoc(t.dataset.doc)));

  // ── Pager ──────────────────────────────────────────────
  prevBtns.forEach((b) => b.addEventListener('click', () => goTo(state.page - 1)));
  nextBtns.forEach((b) => b.addEventListener('click', () => goTo(state.page + 1)));

  // ── Zoom ───────────────────────────────────────────────
  function setZoom(z) {
    const nz = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round(z * 100) / 100));
    if (nz === state.zoom) return;
    state.zoom = nz;
    updateZoom();
    render({ keepScroll: true });
  }
  $('rvZoomIn').addEventListener('click', () => setZoom(state.zoom + ZOOM_STEP));
  $('rvZoomOut').addEventListener('click', () => setZoom(state.zoom - ZOOM_STEP));
  zoomLbl.addEventListener('click', () => setZoom(1));
  stage.addEventListener('keydown', (e) => {
    if (e.key === '+' || e.key === '=') { e.preventDefault(); setZoom(state.zoom + ZOOM_STEP); }
    if (e.key === '-') { e.preventDefault(); setZoom(state.zoom - ZOOM_STEP); }
    if (e.key === '0') { e.preventDefault(); setZoom(1); }
  });

  // ── Fullscreen ─────────────────────────────────────────
  const fsBtn = $('rvFull');
  const canFs = !!(viewer.requestFullscreen || viewer.webkitRequestFullscreen);
  const isFs = () => (document.fullscreenElement || document.webkitFullscreenElement) === viewer || viewer.classList.contains('is-pseudo-fs');

  function enterFs() {
    if (canFs) (viewer.requestFullscreen || viewer.webkitRequestFullscreen).call(viewer);
    else { viewer.classList.add('is-pseudo-fs'); document.documentElement.classList.add('rv-lock'); onFsChange(); }
  }
  function exitFs() {
    if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    if (viewer.classList.contains('is-pseudo-fs')) { viewer.classList.remove('is-pseudo-fs'); document.documentElement.classList.remove('rv-lock'); onFsChange(); }
  }
  function onFsChange() {
    const on = isFs();
    viewer.classList.toggle('is-fullscreen', on);
    fsBtn.setAttribute('aria-label', on ? 'Exit fullscreen' : 'Enter fullscreen');
    fsBtn.innerHTML = `<i class="fa-solid ${on ? 'fa-compress' : 'fa-expand'}"></i>`;
    render({ keepScroll: true }); // re-fit to the new width
  }
  fsBtn.addEventListener('click', () => (isFs() ? exitFs() : enterFs()));
  document.addEventListener('fullscreenchange', onFsChange);
  document.addEventListener('webkitfullscreenchange', onFsChange);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && viewer.classList.contains('is-pseudo-fs')) exitFs(); });

  // Re-fit when the viewer width changes (rotate / resize)
  let lastW = stage.clientWidth, lastH = stage.clientHeight, resizeTimer;
  new ResizeObserver(() => {
    if (Math.abs(stage.clientWidth - lastW) < 8 && Math.abs(stage.clientHeight - lastH) < 8) return;
    lastW = stage.clientWidth;
    lastH = stage.clientHeight;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => render({ keepScroll: true }), 150);
  }).observe(stage);

  // Expose state for debugging
  window.ResumeViewer = { state, selectDoc, setZoom, goTo };

  selectDoc('resume');
})();
