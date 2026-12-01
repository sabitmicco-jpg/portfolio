/**
 * Renders year cards, year collections, and project details from
 * window.PORTFOLIO_DATA (js/projects-data.js).
 *
 * Mount points (any page may contain any of them):
 *   <div data-year-grid></div>                 → year cards with live counts
 *   <section data-project-grid="3"></section>  → projects for a given year
 *   <div data-project-detail></div>            → detail view for ?id=<project id>
 */
(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;
  const { YEARS, PROJECTS } = data;

  const esc = (value) => String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const projectsFor = (year) => PROJECTS.filter((p) => p.year === year);
  const yearMeta = (year) => YEARS.find((y) => y.year === year);
  const plural = (n) => `${n} project${n === 1 ? '' : 's'}`;
  const detailHref = (p) => p.detailUrl || `project.html?id=${encodeURIComponent(p.id)}`;

  const linkHtml = (link, p) => {
    const cls = link.style === 'primary' ? 'btn btn-primary' : 'btn btn-outline';
    const ext = link.external ? ' target="_blank" rel="noopener noreferrer"' : '';
    const demo = link.demo && p && p.demo ? ` data-demo-launch="${esc(p.id)}"` : '';
    const icon = link.demo ? ' <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>' : '';
    return `<a href="${esc(link.href)}" class="${cls}"${ext}${demo}>${esc(link.label)}${icon}</a>`;
  };

  const demoBadge = (p) => {
    if (!p.demo) return '';
    return p.demo.status === 'live'
      ? '<span class="demo-badge is-live"><span class="demo-dot"></span>Live Demo</span>'
      : '<span class="demo-badge is-local" title="Runs on the developer\'s machine"><span class="demo-dot"></span>Local Demo</span>';
  };

  // Panel shown when a local demo is not reachable yet.
  const demoPanel = (p) => `
    <div class="demo-panel" data-demo-panel="${esc(p.id)}" hidden>
      <p class="demo-panel-status"><i class="fa-solid fa-circle-info" aria-hidden="true"></i>
        <span data-demo-status>${esc(p.shortTitle || p.title)} is a local demo and is not running right now.</span></p>
      <div class="demo-panel-actions">
        <a href="${esc(p.demo.launcher)}" class="btn btn-outline" data-demo-start>Start Local Demo</a>
        <a href="${esc(p.demo.url)}" class="btn btn-primary" target="_blank" rel="noopener noreferrer" data-demo-open hidden>Open App <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>
      </div>
      <p class="demo-panel-help">Requires the project on this computer with XAMPP MySQL, PHP and Node.js.
        "Start Local Demo" runs <code>${esc(p.demo.script)}</code> (enable it once with <code>register-funeralionic-protocol.reg</code>),
        or run that file directly. The app opens at <code>${esc(p.demo.url)}</code>.</p>
    </div>`;

  // Probe the local app. no-cors fetch resolves if a server answers, rejects if nothing listens.
  // 4s: the first request to a cold Vite dev server can take a few seconds.
  const isReachable = (url, ms = 4000) => {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), ms);
    return fetch(url, { mode: 'no-cors', cache: 'no-store', signal: ctrl.signal })
      .then(() => true, () => false)
      .finally(() => clearTimeout(t));
  };

  function wireDemoLaunch(root) {
    root.querySelectorAll('[data-demo-launch]').forEach((btn) => {
      const p = PROJECTS.find((x) => x.id === btn.dataset.demoLaunch);
      if (!p || !p.demo || p.demo.status === 'live') return; // live: plain link
      const scope = btn.closest('.project-card, .detail-panel') || root;
      const panel = scope.querySelector(`[data-demo-panel="${p.id}"]`);
      if (!panel) return;
      const status = panel.querySelector('[data-demo-status]');
      const openBtn = panel.querySelector('[data-demo-open]');
      const startBtn = panel.querySelector('[data-demo-start]');
      let polling = null;

      const markReady = () => {
        clearInterval(polling); polling = null;
        status.textContent = `${p.shortTitle || p.title} is running.`;
        openBtn.hidden = false;
        panel.classList.add('is-ready');
      };

      btn.addEventListener('click', async (e) => {
        // Decide synchronously-ish: hold the navigation, probe, then open.
        e.preventDefault();
        btn.classList.add('is-busy');
        const up = await isReachable(p.demo.url);
        btn.classList.remove('is-busy');
        if (up) {
          // No 'noopener' feature here: it makes window.open return null, hiding popup-block detection.
          const win = window.open(p.demo.url, '_blank');
          if (win) win.opener = null;
          else { panel.hidden = false; markReady(); } // popup blocked → show Open App
          return;
        }
        panel.hidden = false;
        panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });

      startBtn.addEventListener('click', () => {
        status.textContent = 'Starting… the API and frontend can take up to a minute on first launch.';
        if (polling) return;
        let tries = 0;
        polling = setInterval(async () => {
          tries += 1;
          if (await isReachable(p.demo.url)) return markReady();
          if (tries >= 45) {
            clearInterval(polling); polling = null;
            status.textContent = 'Still not reachable. Run launch-funeralionic.bat manually and check its windows for errors.';
          }
        }, 2000);
      });
    });
  }

  const techTags = (tech) => `<ul class="tech-tags" aria-label="Technologies">${
    tech.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;

  // ── Year cards ────────────────────────────────────────────
  function renderYearGrid(el) {
    el.innerHTML = YEARS.map((y) => {
      const count = projectsFor(y.year).length;
      return `
        <a href="${esc(y.page)}" class="year-card" aria-label="${esc(y.label)}: ${plural(count)}. Explore projects">
          <span class="year-card-icon" aria-hidden="true"><i class="${esc(y.icon)}"></i></span>
          <h3>${esc(y.label)}</h3>
          <span class="year-count">${plural(count)}</span>
          <span class="year-card-link">Explore Projects <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>
        </a>`;
    }).join('');
  }

  // ── Project cards ─────────────────────────────────────────
  function projectCard(p) {
    const href = detailHref(p);
    const fit = p.imageFit === 'contain' ? ' is-contain' : '';
    const links = p.links.slice();
    if (!p.detailUrl && p.overview) {
      const hasPrimary = links.some((l) => l.label === 'View Project');
      links.push({ label: hasPrimary ? 'Details' : 'View Project', href, style: hasPrimary ? 'outline' : 'primary' });
    }
    const meta = yearMeta(p.year);
    return `
      <article class="project-card" data-title="${esc(p.title)}" data-tech="${esc(p.tech.join(' '))}" data-category="${esc(p.category)}">
        <a href="${esc(href)}" class="project-image${fit}" aria-label="View details for ${esc(p.shortTitle || p.title)}">
          <img src="${esc(p.image)}" alt="${esc(p.shortTitle || p.title)}" loading="lazy" />
        </a>
        <div class="project-card-body">
          <div class="project-card-top">
            <span class="project-category">${esc(meta ? meta.label : '')} · ${esc(p.category)}</span>
            ${demoBadge(p)}
          </div>
          <h3><a href="${esc(href)}">${esc(p.shortTitle || p.title)}</a></h3>
          <p>${esc(p.description)}</p>
          ${techTags(p.tech)}
          <dl class="project-meta">
            <div><dt>Subject</dt><dd>${esc(p.subject)}</dd></div>
            <div><dt>Date</dt><dd>${esc(p.date)}</dd></div>
          </dl>
        </div>
        <div class="project-actions">${links.map((l) => linkHtml(l, p)).join('')}</div>
        ${p.demo && p.demo.status !== 'live' ? demoPanel(p) : ''}
      </article>`;
  }

  function renderProjectGrid(el) {
    const year = parseInt(el.dataset.projectGrid, 10);
    const list = projectsFor(year);
    el.innerHTML = list.length
      ? list.map(projectCard).join('')
      : '<p class="empty-state">No projects in this collection yet.</p>';
    wireDemoLaunch(el);
  }

  // ── Project detail ────────────────────────────────────────
  function renderDetail(el) {
    const id = new URLSearchParams(window.location.search).get('id');
    const p = PROJECTS.find((x) => x.id === id);

    if (!p) {
      document.title = 'Project not found | Zeus Portfolio';
      el.innerHTML = `
        <section class="section page-header">
          <div class="container">
            <span class="eyebrow">Project archive</span>
            <h1>Project not found.</h1>
            <p>The project you are looking for does not exist or has moved.</p>
            <div class="project-actions" style="margin-top:1.5rem;">
              <a href="projects.html" class="btn btn-primary">Back to Projects</a>
            </div>
          </div>
        </section>`;
      return;
    }

    const meta = yearMeta(p.year);
    document.title = `${p.shortTitle || p.title} | Zeus Portfolio`;
    const list = (items) => `<ul class="detail-list">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
    const fit = p.imageFit === 'contain' ? ' is-contain' : '';

    const gallery = (p.gallery || []).length ? `
      <section class="detail-block">
        <h2>Screenshots &amp; previews</h2>
        <div class="detail-gallery">
          ${p.gallery.map((g) => `
            <figure class="detail-shot${g.fit === 'contain' ? ' is-contain' : ''}">
              <button type="button" class="detail-shot-btn" data-full="${esc(g.src)}" aria-label="Enlarge: ${esc(g.caption)}">
                <img src="${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy" />
              </button>
              <figcaption>${esc(g.caption)}</figcaption>
            </figure>`).join('')}
        </div>
      </section>` : '';

    const links = p.links.length
      ? `${demoBadge(p)}<div class="project-actions">${p.links.map((l) => linkHtml(l, p)).join('')}</div>
         ${p.demo && p.demo.status !== 'live' ? demoPanel(p) : ''}
         ${p.linkNote ? `<p class="detail-note">${esc(p.linkNote)}</p>` : ''}`
      : `<p class="detail-note"><i class="fa-solid fa-circle-info" aria-hidden="true"></i> ${esc(p.linkNote || 'No public links available.')}</p>`;

    el.innerHTML = `
      <section class="section page-header detail-hero">
        <div class="container page-header-grid">
          <div>
            <nav class="breadcrumb" aria-label="Breadcrumb">
              <a href="projects.html">Projects</a>
              <span class="separator">›</span>
              <a href="${esc(meta.page)}">${esc(meta.label)}</a>
              <span class="separator">›</span>
              <span class="current">${esc(p.shortTitle || p.title)}</span>
            </nav>
            <span class="eyebrow">${esc(meta.label)} · ${esc(p.category)}</span>
            <h1>${esc(p.title)}</h1>
            ${p.brand ? `<p class="detail-brand">Built for <strong>${esc(p.brand)}</strong></p>` : ''}
            <p>${esc(p.description)}</p>
          </div>
          <a href="${esc(meta.page)}" class="btn btn-outline">Back to ${esc(meta.label)}</a>
        </div>
      </section>

      <section class="section detail-body">
        <div class="container detail-layout">
          <div class="detail-main">
            <div class="detail-cover${fit}">
              <img src="${esc(p.image)}" alt="${esc(p.shortTitle || p.title)}" />
            </div>
            ${p.overview ? `<section class="detail-block"><h2>Overview</h2><p>${esc(p.overview)}</p></section>` : ''}
            ${(p.details || []).length ? `<section class="detail-block"><h2>Description</h2>${p.details.map((d) => `<p>${esc(d)}</p>`).join('')}</section>` : ''}
            ${(p.objectives || []).length ? `<section class="detail-block"><h2>Objectives</h2>${list(p.objectives)}</section>` : ''}
            ${(p.features || []).length ? `<section class="detail-block"><h2>Features</h2>${list(p.features)}</section>` : ''}
            ${gallery}
          </div>
          <aside class="detail-side">
            <div class="detail-panel">
              <h3>Project info</h3>
              <dl class="project-meta">
                <div><dt>Academic year</dt><dd>${esc(meta.label)}</dd></div>
                <div><dt>Category</dt><dd>${esc(p.category)}</dd></div>
                <div><dt>Subject</dt><dd>${esc(p.subject)}</dd></div>
                <div><dt>Date</dt><dd>${esc(p.date)}</dd></div>
              </dl>
            </div>
            <div class="detail-panel">
              <h3>Technologies</h3>
              ${techTags(p.tech)}
            </div>
            <div class="detail-panel">
              <h3>Links</h3>
              ${links}
            </div>
          </aside>
        </div>
      </section>

      <div class="lightbox" role="dialog" aria-modal="true" aria-label="Image preview">
        <div class="lightbox-inner">
          <button type="button" class="lightbox-close" aria-label="Close preview">×</button>
          <img src="" alt="" />
        </div>
      </div>`;

    wireDemoLaunch(el);

    // Lightbox for gallery shots
    const box = el.querySelector('.lightbox');
    const boxImg = box.querySelector('img');
    const close = () => { box.classList.remove('open'); boxImg.src = ''; };
    el.querySelectorAll('.detail-shot-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        boxImg.src = btn.dataset.full;
        boxImg.alt = btn.getAttribute('aria-label') || '';
        box.classList.add('open');
      });
    });
    box.querySelector('.lightbox-close').addEventListener('click', close);
    box.addEventListener('click', (e) => { if (e.target === box) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  }

  // Render synchronously (script is loaded at end of <body>) so main.js
  // sees the generated <img> elements when it wires up fade-in handling.
  document.querySelectorAll('[data-year-grid]').forEach(renderYearGrid);
  document.querySelectorAll('[data-project-grid]').forEach(renderProjectGrid);
  document.querySelectorAll('[data-project-detail]').forEach(renderDetail);
})();
