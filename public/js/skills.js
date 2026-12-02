/**
 * Skills & Expertise page.
 *
 * SKILL_AREAS is the single source of truth. Category cards, counts, the
 * category modal, and each skill's detail view are generated from it.
 * To add a skill, add one object to the right group's `skills` array.
 *
 * Every skill and description below comes from the previous Skills page
 * (nothing invented). `projects` only links work already in this portfolio.
 */
(function () {
  const P = {
    agroweb:   { label: 'Agroweb', href: 'agroweb.html' },
    inventory: { label: 'School Property Equipment Inventory System', href: 'second-year.html' },
    ajis:      { label: 'Ajis Car Rental', href: 'third-year.html' },
    zeus:      { label: 'Zeus Car Rental', href: 'third-year.html' },
    dragon:    { label: 'Dragon Slither Game', href: 'dragon-slither-game.html' },
    shortfilm: { label: 'Short Film & Movie Trailer', href: 'shortfilm-movie.html' },
    photoshop: { label: 'Photoshop Projects', href: 'photoshop-projects.html' },
    funeral:   { label: 'FUNERALIONIC (Capstone)', href: 'project.html?id=funeralionic' },
  };

  const SKILL_AREAS = [
    {
      id: 'technical',
      title: 'Technical Skills',
      short: 'Technical',
      icon: 'fa-solid fa-code',
      description: 'Development, programming, and system implementation.',
      groups: [
        { name: 'Programming Languages', skills: [
          { name: 'Java', icon: 'fa-brands fa-java', desc: 'OOP, desktop apps, and backend services.' },
          { name: 'Python', icon: 'fa-brands fa-python', desc: 'Scripting, automation, and game development.', projects: [P.dragon] },
        ] },
        { name: 'Web Development', skills: [
          { name: 'HTML', icon: 'fa-brands fa-html5', desc: 'Semantic, accessible markup for responsive interfaces.', projects: [P.agroweb] },
          { name: 'CSS', icon: 'fa-brands fa-css3-alt', desc: 'Styling, layouts, responsive design and animations.', projects: [P.agroweb] },
        ] },
        { name: 'Database Management', skills: [
          { name: 'MySQL', icon: 'devicon-mysql-plain', desc: 'Relational database design and queries.', projects: [P.zeus, P.funeral] },
          { name: 'Firebase', icon: 'fa-solid fa-fire', desc: 'Realtime DB and authentication.' },
        ] },
        { name: 'Frameworks & Libraries', skills: [
          { name: 'Laravel', icon: 'devicon-laravel-plain', desc: 'MVC apps and RESTful services.', projects: [P.zeus, P.funeral] },
          { name: 'CodeIgniter', icon: 'fa-solid fa-bolt', desc: 'Lightweight PHP framework for web apps.', projects: [P.ajis] },
        ] },
      ],
    },
    {
      id: 'tools',
      title: 'Tools & Technologies',
      short: 'Tools',
      icon: 'fa-solid fa-laptop',
      description: 'Software and platforms for development and deployment.',
      groups: [
        { name: 'Development Environments', skills: [
          { name: 'VS Code', icon: 'fa-solid fa-code', desc: 'Editor with extensions and debugging.' },
          { name: 'PyCharm', icon: 'fa-solid fa-terminal', desc: 'Python IDE with smart code completion.' },
          { name: 'Eclipse', icon: 'fa-solid fa-circle-half-stroke', desc: 'Java IDE for development and debugging.' },
          { name: 'Antigravity', icon: 'fa-solid fa-rocket', desc: 'Python IDE for quick development.' },
          { name: 'Arduino IDE', icon: 'fa-solid fa-microchip', desc: 'IoT and microcontroller programming.' },
        ] },
        { name: 'Development Tools', skills: [
          { name: 'XAMPP', icon: 'fa-solid fa-server', desc: 'Local PHP + MySQL development stack.', projects: [P.ajis, P.zeus, P.funeral] },
        ] },
        { name: 'Office & Productivity', skills: [
          { name: 'Microsoft Word', icon: 'fa-solid fa-file-word', desc: 'Document creation and templates.' },
          { name: 'Microsoft Excel', icon: 'fa-solid fa-file-excel', desc: 'Spreadsheets, formulas and pivot tables.' },
          { name: 'Microsoft PowerPoint', icon: 'fa-solid fa-file-powerpoint', desc: 'Presentation design and animations.' },
          { name: 'WPS Office', icon: 'fa-solid fa-file-lines', desc: 'Document, spreadsheet, and presentation suite.', projects: [P.inventory] },
        ] },
      ],
    },
    {
      id: 'design',
      title: 'Design & Multimedia',
      short: 'Creative',
      icon: 'fa-solid fa-palette',
      description: 'Creative and visual skills for user-centered digital content.',
      groups: [
        { name: 'UI/UX Design & Prototyping', skills: [
          { name: 'Figma', icon: 'fa-brands fa-figma', desc: 'UI/UX design and prototyping.' },
        ] },
        { name: 'Graphic Design', skills: [
          { name: 'Canva', icon: 'fa-solid fa-shapes', desc: 'Fast layouts and social assets.' },
        ] },
        { name: 'Image Editing', skills: [
          { name: 'Adobe Photoshop', icon: 'fa-solid fa-image', desc: 'Image editing, compositing and design.', projects: [P.photoshop, P.shortfilm] },
        ] },
        { name: 'Video Editing', skills: [
          { name: 'CapCut', icon: 'fa-solid fa-scissors', desc: 'Quick video edits and post-production.', projects: [P.shortfilm] },
        ] },
        { name: 'Diagramming & System Design', skills: [
          { name: 'draw.io', icon: 'fa-solid fa-diagram-project', desc: 'Diagrams, flowcharts, and system design.', projects: [P.inventory] },
        ] },
      ],
    },
    {
      id: 'soft',
      title: 'Soft Skills',
      short: 'Soft Skills',
      icon: 'fa-solid fa-users',
      description: 'Interpersonal and problem-solving abilities for effective collaboration.',
      groups: [
        { name: 'Communication', skills: [
          { name: 'Communication & Active Listening', icon: 'fa-solid fa-comments', desc: 'Effective verbal and written communication for team collaboration.' },
          { name: 'Teamwork', icon: 'fa-solid fa-people-group', desc: 'Works well with others and adapts to new environments and teams.' },
        ] },
        { name: 'Leadership', skills: [
          { name: 'Leadership', icon: 'fa-solid fa-flag', desc: 'Student Council officer of the IT Enthusiast Organization: Representative (2024) and Vice President External (2025).' },
        ] },
        { name: 'Work Habits', skills: [
          { name: 'Adaptability & Quick Learning', icon: 'fa-solid fa-bolt', desc: 'Learns new technologies quickly and takes on new tasks.' },
          { name: 'Time Management & Organization', icon: 'fa-solid fa-clock', desc: 'Plans work to finish assigned tasks on time.' },
          { name: 'Composure Under Pressure', icon: 'fa-solid fa-scale-balanced', desc: 'Stays patient and calm when work is demanding.' },
          { name: 'Responsibility & Dependability', icon: 'fa-solid fa-circle-check', desc: 'Follows instructions carefully and completes tasks given.' },
        ] },
      ],
    },
  ];

  // ── Helpers ────────────────────────────────────────────
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const countSkills = (area) => area.groups.reduce((n, g) => n + g.skills.length, 0);
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

  const grid = $('#skAreas');
  const modal = $('#skModal');
  if (!grid || !modal) return;

  $('#skAreaCount').textContent = `${SKILL_AREAS.length} Core Areas`;

  // ── Category cards ─────────────────────────────────────
  grid.innerHTML = SKILL_AREAS.map((a) => `
    <button type="button" class="sk-area" data-area="${a.id}" aria-haspopup="dialog" aria-controls="skModal">
      <span class="sk-area-icon" aria-hidden="true"><i class="${a.icon}"></i></span>
      <span class="sk-area-title">${esc(a.title)}</span>
      <span class="sk-area-desc">${esc(a.description)}</span>
      <span class="sk-area-foot">
        <span class="sk-area-count">${plural(countSkills(a), 'skill')}</span>
        <span class="sk-area-cta">Explore <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>
      </span>
      <svg class="sk-area-wave" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 30 C60 10 110 40 170 26 S260 6 300 18 V40 H0Z" />
        <path class="sk-wave-line" d="M0 30 C60 10 110 40 170 26 S260 6 300 18" />
      </svg>
    </button>`).join('');

  // Hero illustration nodes open the same modals
  document.querySelectorAll('[data-hero-area]').forEach((n) => {
    n.addEventListener('click', () => openArea(n.dataset.heroArea, n));
  });

  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.sk-area');
    if (card) openArea(card.dataset.area, card);
  });

  // ── Modal ──────────────────────────────────────────────
  const listView = $('#skListView');
  const detailView = $('#skDetailView');
  let current = null;
  let lastTrigger = null;
  let lastSkillBtn = null;

  function openArea(id, trigger) {
    const area = SKILL_AREAS.find((a) => a.id === id);
    if (!area) return;
    current = area;
    lastTrigger = trigger || null;

    grid.querySelectorAll('.sk-area').forEach((c) => c.classList.toggle('is-selected', c.dataset.area === id));

    $('#skModalIcon').className = area.icon;
    $('#skModalTitle').textContent = area.title;
    $('#skModalDesc').textContent = area.description;
    $('#skModalCount').textContent = plural(countSkills(area), 'skill');

    listView.innerHTML = area.groups.map((g, gi) => `
      <section class="sk-group" aria-labelledby="skg-${gi}">
        <h3 id="skg-${gi}">${esc(g.name)} <span>${g.skills.length}</span></h3>
        <ul class="sk-tags">
          ${g.skills.map((s, si) => `
            <li><button type="button" class="sk-tag" data-g="${gi}" data-s="${si}">
              <i class="${s.icon}" aria-hidden="true"></i><span>${esc(s.name)}</span>
            </button></li>`).join('')}
        </ul>
      </section>`).join('');

    showList();
    modal.hidden = false;
    document.documentElement.classList.add('sk-lock');
    requestAnimationFrame(() => modal.classList.add('open'));
    $('#skClose').focus();
  }

  function showList() {
    detailView.hidden = true;
    listView.hidden = false;
    $('#skModalHead').hidden = false;
    $('#skBody').scrollTop = 0;
  }

  function showSkill(gi, si, btn) {
    const g = current.groups[gi];
    const s = g.skills[si];
    lastSkillBtn = btn;
    const projects = (s.projects || []).length
      ? `<div class="sk-detail-block"><h4>Used in</h4><ul class="sk-projects">${s.projects.map((p) =>
          `<li><a href="${esc(p.href)}"><i class="fa-solid fa-folder-open" aria-hidden="true"></i> ${esc(p.label)}</a></li>`).join('')}</ul></div>`
      : '';
    const related = g.skills.filter((x) => x !== s);
    const relatedHtml = related.length
      ? `<div class="sk-detail-block"><h4>Related in ${esc(g.name)}</h4><ul class="sk-tags">${related.map((r) =>
          `<li><button type="button" class="sk-tag sk-tag-sm" data-g="${gi}" data-s="${g.skills.indexOf(r)}"><i class="${r.icon}" aria-hidden="true"></i><span>${esc(r.name)}</span></button></li>`).join('')}</ul></div>`
      : '';

    detailView.innerHTML = `
      <button type="button" class="sk-back" id="skBack"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i> Back to ${esc(current.title)}</button>
      <div class="sk-detail-head">
        <span class="sk-detail-icon" aria-hidden="true"><i class="${s.icon}"></i></span>
        <div>
          <p class="sk-detail-path">${esc(current.title)} · ${esc(g.name)}</p>
          <h3 id="skDetailTitle">${esc(s.name)}</h3>
        </div>
      </div>
      <div class="sk-detail-block"><h4>What it's used for</h4><p>${esc(s.desc)}</p></div>
      ${projects}
      ${relatedHtml}`;

    listView.hidden = true;
    $('#skModalHead').hidden = true;
    detailView.hidden = false;
    $('#skBody').scrollTop = 0;
    $('#skBack').addEventListener('click', backToList);
    $('#skBack').focus();
  }

  function backToList() {
    showList();
    const target = lastSkillBtn && listView.querySelector(`.sk-tag[data-g="${lastSkillBtn.dataset.g}"][data-s="${lastSkillBtn.dataset.s}"]`);
    (target || $('#skClose')).focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.classList.remove('open');
    document.documentElement.classList.remove('sk-lock');
    grid.querySelectorAll('.sk-area').forEach((c) => c.classList.remove('is-selected'));
    const done = () => { modal.hidden = true; };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) done();
    else setTimeout(done, 250);
    if (lastTrigger) lastTrigger.focus();
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) return closeModal();
    const tag = e.target.closest('.sk-tag');
    if (tag) showSkill(+tag.dataset.g, +tag.dataset.s, tag);
  });
  $('#skClose').addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); }
    if (e.key === 'Tab') { // keep focus inside the dialog
      const f = [...modal.querySelectorAll('button, a[href]')].filter((el) => !el.closest('[hidden]'));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
