/**
 * Shared utilities for the portfolio site.
 */

// ── Throttle via rAF ──────────────────────────────────────────
function rafThrottle(fn) {
  let ticking = false;
  return function (...args) {
    if (!ticking) {
      requestAnimationFrame(() => {
        fn.apply(this, args);
        ticking = false;
      });
      ticking = true;
    }
  };
}

// ── Counter animation ─────────────────────────────────────────
function animateCounter(el, target, duration) {
  if (el.dataset.animated) return;
  duration = duration || 1200;
  const stepTime = 16;
  const steps = Math.ceil(duration / stepTime);
  const step = Math.max(1, Math.ceil(target / steps));
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = current;
  }, stepTime);
  el.dataset.animated = 'true';
}

// ── Lightbox factory ──────────────────────────────────────────
function createLightbox(opts) {
  const container = opts.container;
  const imgEl = opts.imgEl;
  const onClose = opts.onClose || null;

  let scale = 1;
  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let currentX = 0;
  let currentY = 0;
  const maxScale = 3;
  const minScale = 1;

  function resetTransform() {
    scale = 1;
    currentX = 0;
    currentY = 0;
    if (imgEl) imgEl.style.transform = 'translate(0, 0) scale(1)';
  }

  function setTransform() {
    if (!imgEl) return;
    imgEl.style.transform = 'translate(' + currentX + 'px, ' + currentY + 'px) scale(' + scale + ')';
  }

  function open(src) {
    if (!container || !imgEl) return;
    if (src) imgEl.src = src;
    resetTransform();
    container.classList.add('active');
    container.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    if (!container) return;
    container.classList.remove('active');
    container.setAttribute('aria-hidden', 'true');
    if (imgEl) imgEl.src = '';
    resetTransform();
    document.body.style.overflow = '';
    if (onClose) onClose();
  }

  function zoom(delta) {
    scale = Math.min(maxScale, Math.max(minScale, scale + delta));
    if (scale === minScale) { currentX = 0; currentY = 0; }
    setTransform();
  }

  function toggleZoom() {
    scale = scale > 1 ? 1 : 2;
    if (scale === 1) { currentX = 0; currentY = 0; }
    setTransform();
  }

  // Wheel zoom
  if (imgEl) {
    imgEl.addEventListener('wheel', function (e) {
      if (!container || !container.classList.contains('active')) return;
      e.preventDefault();
      zoom(-e.deltaY * 0.0015);
    }, { passive: false });

    // Double-click toggle
    imgEl.addEventListener('dblclick', toggleZoom);

    // Drag to pan
    imgEl.addEventListener('mousedown', function (e) {
      if (scale <= 1) return;
      isDragging = true;
      startX = e.clientX - currentX;
      startY = e.clientY - currentY;
      imgEl.style.cursor = 'grabbing';
      e.preventDefault();
    });
  }

  document.addEventListener('mousemove', function (e) {
    if (!isDragging) return;
    currentX = e.clientX - startX;
    currentY = e.clientY - startY;
    setTransform();
  });

  document.addEventListener('mouseup', function () {
    if (!isDragging) return;
    isDragging = false;
    if (imgEl) imgEl.style.cursor = 'grab';
  });

  // Keyboard: Escape to close, arrows to navigate (if nav callback provided)
  document.addEventListener('keydown', function (e) {
    if (!container || !container.classList.contains('active')) return;
    if (e.key === 'Escape') close();
    if (opts.onNavigate) opts.onNavigate(e.key);
  });

  // Click backdrop to close
  if (container) {
    container.addEventListener('click', function (e) {
      if (e.target === container) close();
    });
  }

  return { open, close, resetTransform, setTransform, zoom, toggleZoom };
}

// ── Reliable file download (works on file:// and http(s)://) ───
// Uses a plain same-origin anchor + download attribute, clicked synchronously
// so the browser's real user-activation is preserved (an async fetch/blob
// step here would lose that activation and cause the file to open/navigate
// instead of downloading).
function downloadFile(url, filename) {
  var a = document.createElement('a');
  a.href = url;
  a.download = filename || '';
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

// Export for use in other files
window.portfolioUtils = { rafThrottle, animateCounter, createLightbox, downloadFile };
