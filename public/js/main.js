document.addEventListener('DOMContentLoaded', () => {
  const { rafThrottle, animateCounter, createLightbox } = window.portfolioUtils;

  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const themeToggle = document.querySelector('.theme-toggle');
  const backTop = document.getElementById('backTop');
  const typedText = document.querySelector('.typed-text');
  const pageTransition = document.querySelector('.page-transition');

  // ── Theme ─────────────────────────────────────────────────
  const setTheme = (theme) => {
    document.body.classList.toggle('light-theme', theme === 'light');
    if (themeToggle) {
      themeToggle.textContent = theme === 'light' ? '🌙' : '☀️';
    }
    localStorage.setItem('portfolio-theme', theme);
  };

  const loadTheme = () => {
    const stored = localStorage.getItem('portfolio-theme');
    if (stored) {
      setTheme(stored);
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  };

  // ── Typing effect ─────────────────────────────────────────
  const phrases = ['interactive games.', 'web systems.', 'creative projects.', 'Python & Java apps.'];
  let phraseIndex = 0;
  let characterIndex = 0;
  let typingForward = true;

  const typePhrase = () => {
    if (!typedText) return;
    const current = phrases[phraseIndex];
    if (typingForward) {
      characterIndex += 1;
      typedText.textContent = current.slice(0, characterIndex);
      if (characterIndex === current.length) {
        typingForward = false;
        setTimeout(typePhrase, 1200);
        return;
      }
    } else {
      characterIndex -= 1;
      typedText.textContent = current.slice(0, characterIndex);
      if (characterIndex === 0) {
        typingForward = true;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }
    setTimeout(typePhrase, typingForward ? 90 : 45);
  };

  // ── Nav toggle ────────────────────────────────────────────
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  // ── Theme toggle ──────────────────────────────────────────
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
      setTheme(currentTheme === 'light' ? 'dark' : 'light');
    });
  }

  // ── Back to top (throttled) ───────────────────────────────
  if (backTop) {
    window.addEventListener('scroll', rafThrottle(() => {
      backTop.classList.toggle('visible', window.scrollY > 400);
    }));

    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── Page transitions ──────────────────────────────────────
  if (pageTransition) {
    window.addEventListener('load', () => {
      pageTransition.classList.add('hidden');
      setTimeout(() => { pageTransition.style.display = 'none'; }, 900);
    });

    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.includes(':') || link.target === '_blank' || link.hasAttribute('download')) return;
      if (href === window.location.pathname.split('/').pop() || href === window.location.href) return;
      e.preventDefault();
      pageTransition.style.display = '';
      pageTransition.classList.remove('hidden');
      setTimeout(() => { window.location.href = href; }, 400);
    });
  }

  // ── Typing ────────────────────────────────────────────────
  if (typedText) typePhrase();

  // ── Single consolidated observer for counters, skills, glow ─
  const entryMap = new Map();

  const sharedObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;

      // Counter animation
      if (el.classList.contains('count')) {
        const target = parseInt(el.dataset.target, 10) || 0;
        animateCounter(el, target);
        setTimeout(() => { el.classList.add('glow'); }, 1200);
      }

      // Skill progress bars
      if (el.classList.contains('skill-card')) {
        const level = el.dataset.level;
        let width = 0;
        if (level === 'Expert') width = 100;
        else if (level === 'Advanced') width = 75;
        else if (level === 'Intermediate') width = 50;

        let progressDiv = el.querySelector('.skill-progress');
        if (!progressDiv) {
          progressDiv = document.createElement('div');
          progressDiv.className = 'skill-progress';
          progressDiv.innerHTML = '<div class="skill-progress-bar" style="width: 0%"></div>';
          const meta = el.querySelector('.skill-meta');
          if (meta) meta.parentNode.insertBefore(progressDiv, meta.nextSibling);
        }

        const bar = progressDiv.querySelector('.skill-progress-bar');
        setTimeout(() => { bar.style.width = width + '%'; }, 200);
      }

      obs.unobserve(el);
    });
  }, { threshold: 0.35 });

  document.querySelectorAll('.count, .skill-card').forEach((el) => sharedObserver.observe(el));

  // ── Image lazy load fade-in ───────────────────────────────
  document.querySelectorAll('img').forEach((img) => {
    if (img.complete) {
      img.classList.add('loaded');
    } else {
      img.addEventListener('load', () => { img.classList.add('loaded'); });
      img.addEventListener('error', () => {
        img.classList.add('loaded');
        img.alt = img.alt || 'Image not available';
      });
    }
  });

  // ── Certificate lightbox (using shared utility) ───────────
  const certificateButtons = document.querySelectorAll('.view-certificate');
  const certificateImages = document.querySelectorAll('.certificate-image');
  const lightbox = document.querySelector('.certificate-lightbox');
  const lightboxImg = document.querySelector('.certificate-lightbox img');
  const closeBtn = document.querySelector('.close-lightbox');

  const certLightbox = createLightbox({
    container: lightbox,
    imgEl: lightboxImg,
  });

  certificateButtons.forEach((button) => {
    button.addEventListener('click', () => {
      certLightbox.open(button.dataset.image);
    });
  });

  certificateImages.forEach((image) => {
    image.addEventListener('click', () => {
      const src = image.dataset-image || image.dataset.image;
      if (src) certLightbox.open(src);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => certLightbox.close());
  }

  loadTheme();
});
