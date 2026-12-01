/**
 * Certificates & Achievements page.
 *
 * Every record lives in ACHIEVEMENTS below. Category counts, the year filter,
 * search, the gallery, and the details modal are all generated from it.
 * To add a record: drop the image in images/Cirtificate/ and add an object.
 *
 * Categories follow the wording printed on each document:
 *   completion    - completed courses and training programs
 *   recognitions  - "Certificate of Recognition" for service or contribution
 *   awards        - placements and special awards (Champion, Best ...)
 *   participation - "Certificate of Participation / Attendance"
 */
(function () {
  const CATEGORIES = [
    { id: 'completion',    label: 'Completion',    icon: 'fa-solid fa-circle-check', desc: 'Completed courses and training programs' },
    { id: 'recognitions',  label: 'Recognitions',  icon: 'fa-solid fa-medal',        desc: 'Acknowledgments for dedication and contribution' },
    { id: 'awards',        label: 'Awards',        icon: 'fa-solid fa-trophy',       desc: 'Special awards for outstanding performance' },
    { id: 'participation', label: 'Participation', icon: 'fa-solid fa-people-group', desc: 'Records of involvement in events, seminars, and activities' },
  ];

  const IMG = 'images/Cirtificate/';
  const SPC = 'Southern de Oro Philippines College – College of Computer Studies';
  const CISCO_DICT = 'Cisco Networking Academy · DICT-ITU DTC Initiative';

  const ACHIEVEMENTS = [
    // ── Certificates ─────────────────────────────────────
    { category: 'completion', title: 'AI Fundamentals: Foundations for Understanding AI', issuer: CISCO_DICT, date: '2026-08-23', image: 'AI Fundamentals.jpg',
      description: 'Course completion certificate for AI Fundamentals, offered by the DICT-ITU DTC Initiative through the Cisco Networking Academy program.' },
    { category: 'completion', title: 'Hardware and Upgrade Support', issuer: CISCO_DICT, date: '2026-08-21', image: 'HArdware and Updgrade Support.jpg',
      description: 'Course completion certificate for Hardware and Upgrade Support, offered by the DICT-ITU DTC Initiative through the Cisco Networking Academy program.' },
    { category: 'completion', title: 'IT Customer Support Basics', issuer: CISCO_DICT, date: '2026-08-17', image: 'IT Customer Support.jpg',
      description: 'Course completion certificate for IT Customer Support Basics, offered by the DICT-ITU DTC Initiative through the Cisco Networking Academy program.' },
    { category: 'completion', title: 'React Material UI', issuer: 'Mindluster', date: '2026-07-12', image: 'mind.jpg',
      description: 'Certificate of Achievement for successfully completing a course about React Material UI (Certified No. a40b0fea).' },
    { category: 'completion', title: 'Introduction to Cybersecurity', issuer: CISCO_DICT, date: '2026-02-01', image: 'Introduction to Cybersecurity.jpg',
      description: 'Course completion certificate for Introduction to Cybersecurity, offered by the DICT-ITU DTC Initiative through the Cisco Networking Academy program.' },
    { category: 'completion', title: 'Introduction to Cybersecurity – Course Completion', issuer: 'Cisco Networking Academy', date: '2026-02-01', image: 'cybersecurity.png',
      description: 'Certificate of Course Completion: student-level credential covering online safety, common cyber threats and attacks, protecting personal data, and how organizations defend against attacks.' },
    { category: 'completion', title: 'HTML & CSS Training', issuer: 'Learn@Fligno · Erudithe', date: '2024-05-11', image: 'Fligno.jpg',
      description: 'Completed a 4-hour HTML & CSS Training course covering the fundamental concepts needed to work effectively with both languages.' },

    // ── Recognitions ─────────────────────────────────────
    { category: 'recognitions', title: 'Python Games: Dragon Slater – IT Project Expo', issuer: SPC, date: '2026-02-14', image: 'pythongames.png',
      description: 'Certificate of Recognition for a valuable contribution and insightful presentation of the project "Python Games: Dragon Slater" at the IT Project Expo (February 13, 2026, SPC Covered Court).' },
    { category: 'recognitions', title: 'SCITE 1st Year Representative (A.Y. 2023–2024)', issuer: 'Student Council of Information Technology Enthusiast (SCITE)', date: '2024-12-14', image: 'teamBuilding.png',
      description: 'Certificate of Recognition for dedicated service, devotion, and commitment as the 1st Year Representative of SCITE for the Academic Year 2023–2024, given during the COCS Team Building 2024.' },

    // ── Awards ───────────────────────────────────────────
    { category: 'awards', title: 'Best Visual Effects – SineMulat Film Fest 2026', issuer: 'Southern de Oro Philippines College', date: '2026-05-08', image: 'VISUAL_EFFECTS.png',
      description: 'Certificate of Achievement: the entry was awarded Best Visual Effects for creative and effective visual enhancements that elevated the film during the SineMulat Film Fest 2026.' },
    { category: 'awards', title: 'Champion – Basketball Men (IT Days 2026)', issuer: SPC, date: '2026-02-14', image: 'Basketball.png',
      description: 'Certificate of Recognition awarded as Champion (Basketball Men) during the IT Days 2026 celebration held February 11–12, 2026 at the SPC Campus.' },

    // ── Participation ────────────────────────────────────
    { category: 'participation', title: 'Code Your Finances – IT Assembly Seminar', issuer: SPC, date: '2026-02-14', image: 'codeyoufinances.png',
      description: 'Certificate of Attendance for active participation in the IT Assembly Seminar "Code Your Finances: Building Financial Health for Future IT Professionals".' },
    { category: 'participation', title: 'Volleyball Men – IT Days 2026', issuer: SPC, date: '2026-02-14', image: 'volleyball.png',
      description: 'Certificate of Participation for active participation and collaborative spirit in Volleyball Men during the IT Days 2026 celebration (February 11–12, 2026).' },
    { category: 'participation', title: 'Drug Awareness Symposium', issuer: 'Southern de Oro Philippines College', date: '2024-01-26', image: 'drug awareness symposiom.jpg',
      description: 'Certificate of Participation in the Drug Awareness Symposium held at Southern de Oro Philippines College, Cagayan de Oro City.' },
    { category: 'participation', title: 'Cybersecurity in Navigating the Online World', issuer: SPC, date: '2023-10-27', image: 'cyersecurity the online world.jpg',
      description: 'Certificate of Participation for active participation in the seminar "Cybersecurity in Navigating the Online World".' },
    { category: 'participation', title: 'Digital Communication Netiquette', issuer: SPC, date: '2023-10-27', image: 'digitalCommunicationNetiquette.jpg',
      description: 'Certificate of Participation for active participation in the seminar "Digital Communication Netiquette".' },
  ].map((a, i) => ({ ...a, id: i, src: IMG + a.image, year: a.date.slice(0, 4) }));

  // ── Helpers ────────────────────────────────────────────
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const fmtDate = (iso) => new Date(iso + 'T00:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const items = (n) => `${n} ${n === 1 ? 'Item' : 'Items'}`;
  const fileName = (a) => {
    const ext = a.image.split('.').pop();
    return a.title.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_+|_+$/g, '') + '.' + ext;
  };
  const byCat = (id) => ACHIEVEMENTS.filter((a) => a.category === id);
  const catMeta = (id) => CATEGORIES.find((c) => c.id === id);

  // ── State ──────────────────────────────────────────────
  const initial = (location.hash || '').slice(1);
  const state = {
    category: CATEGORIES.some((c) => c.id === initial) ? initial : 'completion',
    year: 'all',
    query: '',
  };

  const catGrid = $('#achCategories');
  const grid = $('#achGrid');
  const yearSel = $('#achYear');
  const search = $('#achSearch');
  if (!catGrid || !grid) return;

  // ── Category cards ─────────────────────────────────────
  catGrid.innerHTML = CATEGORIES.map((c) => `
    <button type="button" class="ach-cat" role="tab" data-cat="${c.id}" aria-controls="achPanel">
      <span class="ach-cat-icon" aria-hidden="true"><i class="${c.icon}"></i></span>
      <span class="ach-cat-body">
        <span class="ach-cat-head">
          <span class="ach-cat-title">${c.label}</span>
          <span class="ach-count">${items(byCat(c.id).length)}</span>
        </span>
        <span class="ach-cat-desc">${c.desc}</span>
      </span>
    </button>`).join('');

  catGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.ach-cat');
    if (!btn) return;
    state.category = btn.dataset.cat;
    state.year = 'all';
    state.query = '';
    search.value = '';
    history.replaceState(null, '', '#' + state.category);
    render();
  });

  // Arrow-key navigation between category tabs
  catGrid.addEventListener('keydown', (e) => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    const tabs = [...catGrid.querySelectorAll('.ach-cat')];
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    next.focus();
    next.click();
  });

  yearSel.addEventListener('change', () => { state.year = yearSel.value; renderGrid(); });
  search.addEventListener('input', () => { state.query = search.value.trim().toLowerCase(); renderGrid(); });

  // ── Render ─────────────────────────────────────────────
  function render() {
    const meta = catMeta(state.category);
    catGrid.querySelectorAll('.ach-cat').forEach((b) => {
      const on = b.dataset.cat === state.category;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on);
      b.tabIndex = on ? 0 : -1;
    });
    $('#achPanelIcon').className = meta.icon;
    $('#achPanelTitle').textContent = meta.label;
    $('#achPanelCount').textContent = items(byCat(meta.id).length);
    search.placeholder = `Search ${meta.label.toLowerCase()}…`;

    const years = [...new Set(byCat(meta.id).map((a) => a.year))].sort((a, b) => b - a);
    yearSel.innerHTML = '<option value="all">All Years</option>' +
      years.map((y) => `<option value="${y}">${y}</option>`).join('');
    yearSel.value = state.year;
    renderGrid();
  }

  function renderGrid() {
    const meta = catMeta(state.category);
    const list = byCat(meta.id).filter((a) =>
      (state.year === 'all' || a.year === state.year) &&
      (!state.query || (a.title + ' ' + a.issuer + ' ' + a.year).toLowerCase().includes(state.query)));

    $('#achResult').textContent = list.length === byCat(meta.id).length
      ? '' : `Showing ${list.length} of ${byCat(meta.id).length}`;

    if (!list.length) {
      grid.innerHTML = `<div class="ach-empty"><i class="fa-regular fa-folder-open" aria-hidden="true"></i>
        <p>No ${meta.label.toLowerCase()} match your filters.</p>
        <button type="button" class="ach-btn ach-btn-outline" id="achReset">Clear filters</button></div>`;
      $('#achReset').addEventListener('click', () => {
        state.year = 'all'; state.query = ''; search.value = ''; yearSel.value = 'all'; renderGrid();
      });
      return;
    }

    grid.innerHTML = list.map((a) => `
      <article class="ach-card">
        <button type="button" class="ach-thumb" data-details="${a.id}" aria-label="View details: ${esc(a.title)}">
          <img src="${esc(a.src)}" alt="${esc(a.title)}" loading="lazy" />
          <span class="ach-badge">${meta.label.replace(/s$/, '')}</span>
        </button>
        <div class="ach-card-body">
          <h3>${esc(a.title)}</h3>
          <p class="ach-meta"><i class="fa-solid fa-building-columns" aria-hidden="true"></i><span>Issued by ${esc(a.issuer)}</span></p>
          <p class="ach-meta"><i class="fa-regular fa-calendar" aria-hidden="true"></i><span><time datetime="${a.date}">${fmtDate(a.date)}</time></span></p>
        </div>
        <div class="ach-card-actions">
          <button type="button" class="ach-btn ach-btn-outline" data-details="${a.id}"><i class="fa-regular fa-eye" aria-hidden="true"></i> View Details</button>
          <a class="ach-btn ach-btn-primary" href="${esc(a.src)}" download="${esc(fileName(a))}"><i class="fa-solid fa-download" aria-hidden="true"></i> Download</a>
        </div>
      </article>`).join('');

    // Images are injected after main.js ran its fade-in pass; mark them loaded here.
    grid.querySelectorAll('img').forEach((img) => {
      const done = () => img.classList.add('loaded');
      if (img.complete) done(); else { img.addEventListener('load', done); img.addEventListener('error', done); }
    });
  }

  // ── Details modal ──────────────────────────────────────
  const modal = $('#achModal');
  let lastFocus = null;

  grid.addEventListener('click', (e) => {
    const t = e.target.closest('[data-details]');
    if (t) openDetails(ACHIEVEMENTS[+t.dataset.details], t);
  });

  function openDetails(a, trigger) {
    lastFocus = trigger;
    const meta = catMeta(a.category);
    $('#achModalImg').src = a.src;
    $('#achModalImg').alt = a.title;
    $('#achModalBadge').textContent = meta.label.replace(/s$/, '');
    $('#achModalTitle').textContent = a.title;
    $('#achModalIssuer').textContent = a.issuer;
    $('#achModalDate').textContent = fmtDate(a.date);
    $('#achModalDesc').textContent = a.description;
    const dl = $('#achModalDownload');
    dl.href = a.src;
    dl.download = fileName(a);
    $('#achModalFull').dataset.src = a.src;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('#achModalClose').focus();
  }

  function closeDetails() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  $('#achModalClose').addEventListener('click', closeDetails);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeDetails(); });

  // ── Full-size zoom viewer (shared lightbox utility) ────
  const zoomBox = $('#achZoom');
  const zoomImg = zoomBox.querySelector('img');
  const zoom = window.portfolioUtils.createLightbox({
    container: zoomBox,
    imgEl: zoomImg,
    onClose: () => { document.body.style.overflow = modal.classList.contains('open') ? 'hidden' : ''; },
  });
  $('#achModalFull').addEventListener('click', (e) => zoom.open(e.currentTarget.dataset.src));
  $('#achModalImgBtn').addEventListener('click', () => zoom.open($('#achModalFull').dataset.src));
  zoomBox.querySelector('[data-zoom="in"]').addEventListener('click', () => zoom.zoom(0.5));
  zoomBox.querySelector('[data-zoom="out"]').addEventListener('click', () => zoom.zoom(-0.5));
  zoomBox.querySelector('[data-zoom="close"]').addEventListener('click', () => zoom.close());

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (zoomBox.classList.contains('active')) return; // lightbox handles its own Esc
    if (modal.classList.contains('open')) closeDetails();
  }, true); // capture: read zoom state before the lightbox's own Esc handler closes it

  window.addEventListener('hashchange', () => {
    const id = location.hash.slice(1);
    if (CATEGORIES.some((c) => c.id === id) && id !== state.category) {
      state.category = id; state.year = 'all'; state.query = ''; search.value = ''; render();
    }
  });

  render();
})();
