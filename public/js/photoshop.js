document.addEventListener('DOMContentLoaded', () => {
  const { createLightbox } = window.portfolioUtils;

  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = Array.from(document.querySelectorAll('.photo-card'));
  const searchInput = document.querySelector('.search-input');

  const lightbox = document.getElementById('psLightbox');
  const lbImg = document.getElementById('psLightboxImage');
  const lbTitle = document.getElementById('psLightboxTitle');
  const lbDesc = document.getElementById('psLightboxDescription');
  const btnClose = document.querySelector('.ps-close');

  let currentIndex = 0;

  // ── Shared lightbox ───────────────────────────────────────
  const getVisibleIndexes = () => {
    return cards.map((c, i) => ({c, i})).filter(item => {
      const style = window.getComputedStyle(item.c);
      return style.display !== 'none' && item.c.offsetParent !== null;
    }).map(item => item.i);
  };

  const psLightbox = createLightbox({
    container: lightbox,
    imgEl: lbImg,
    onNavigate: (key) => {
      if (key === 'ArrowRight') {
        const visible = getVisibleIndexes();
        if (!visible.length) return;
        const pos = visible.indexOf(currentIndex);
        const nextPos = pos === -1 ? 0 : (pos + 1) % visible.length;
        currentIndex = visible[nextPos];
        updateLightbox(currentIndex);
      }
      if (key === 'ArrowLeft') {
        const visible = getVisibleIndexes();
        if (!visible.length) return;
        const pos = visible.indexOf(currentIndex);
        const prevPos = pos === -1 ? 0 : (pos - 1 + visible.length) % visible.length;
        currentIndex = visible[prevPos];
        updateLightbox(currentIndex);
      }
    }
  });

  const updateLightbox = (index) => {
    const card = cards[index];
    if (!card) return;
    const imgSrc = card.querySelector('.photo-thumb').dataset.image;
    const title = card.querySelector('h3')?.textContent || '';
    const desc = card.querySelector('.photo-meta p')?.textContent || '';
    const resolution = card.dataset.resolution || '';

    lbImg.src = imgSrc;
    lbTitle.textContent = title;
    lbDesc.textContent = desc + (resolution ? ' \u2022 ' + resolution : '');
    psLightbox.resetTransform();
  };

  const openLightbox = (index) => {
    const visible = getVisibleIndexes();
    if (!visible.includes(index) && visible.length) index = visible[0];
    currentIndex = index;
    updateLightbox(currentIndex);
    psLightbox.open();
  };

  // ── Filtering + search ────────────────────────────────────
  const applyFilters = () => {
    const activeFilterBtn = Array.from(filterBtns).find(b => b.classList.contains('active'));
    const filter = activeFilterBtn ? activeFilterBtn.dataset.filter : 'all';
    const term = (searchInput && searchInput.value || '').trim().toLowerCase();
    cards.forEach(card => {
      const matchesFilter = filter === 'all' || card.dataset.category === filter;
      const title = (card.querySelector('h3')?.textContent || '').toLowerCase();
      const desc = (card.querySelector('.photo-meta p')?.textContent || '').toLowerCase();
      const category = (card.dataset.category || '').toLowerCase();
      const matchesSearch = !term || title.includes(term) || desc.includes(term) || category.includes(term);
      card.style.display = (matchesFilter && matchesSearch) ? '' : 'none';
    });
  };

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  // ── Download via canvas (for local file:// pages) ─────────
  const downloadImageViaCanvas = (imgUrl, fileName) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = img.naturalWidth || img.width;
          canvas.height = img.naturalHeight || img.height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0);
          canvas.toBlob((blob) => {
            if (!blob) return reject(new Error('Canvas toBlob failed'));
            const downloadUrl = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = downloadUrl;
            link.download = fileName;
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(downloadUrl);
            resolve();
          }, 'image/png');
        } catch (err) {
          reject(err);
        }
      };
      img.onerror = () => reject(new Error('Image load error'));
      img.src = imgUrl;
    });
  };

  const downloadFile = async (url, fileName) => {
    const downloadName = fileName || url.split('/').pop();
    const isImage = /\.png$|\.jpg$|\.jpeg$|\.gif$/i.test(url);

    if (window.location.protocol === 'file:' && isImage) {
      try {
        await downloadImageViaCanvas(url, downloadName);
        return;
      } catch (err) {
        console.warn('Canvas download failed:', err);
      }
    }

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('File not found: ' + response.status);
      const blob = await response.blob();
      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = downloadName;
      link.type = 'application/octet-stream';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.warn('Fetch download failed:', error);
      const backupLink = document.createElement('a');
      backupLink.href = url;
      backupLink.download = downloadName;
      backupLink.type = 'application/octet-stream';
      backupLink.style.display = 'none';
      document.body.appendChild(backupLink);
      backupLink.click();
      document.body.removeChild(backupLink);
      if (window.location.protocol !== 'file:') {
        alert('Unable to download the file. Please make sure the file exists and try again.');
      }
    }
  };

  // ── Download links ────────────────────────────────────────
  const downloadLinks = document.querySelectorAll('.download-image, .download-psd');
  downloadLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const url = link.href;
      const fileName = link.getAttribute('download') || url.split('/').pop();
      downloadFile(url, fileName);
    });
  });

  // ── Card setup: lightbox triggers + deferred PSD check ────
  cards.forEach((card, idx) => {
    const thumb = card.querySelector('.photo-thumb');
    if (thumb) thumb.addEventListener('click', () => openLightbox(idx));
    const viewBtn = card.querySelector('.view-image');
    if (viewBtn) viewBtn.addEventListener('click', () => openLightbox(idx));

    // PSD availability: if no data-psd attribute, replace PSD link with disabled button
    const psdPath = card.dataset.psd || '';
    const psdLink = card.querySelector('.photo-actions a[href*="files/psd"]');
    if (!psdPath && psdLink) {
      const disabledBtn = document.createElement('button');
      disabledBtn.className = 'btn btn-outline disabled';
      disabledBtn.textContent = 'PSD Not Available';
      psdLink.replaceWith(disabledBtn);
    }
    if (psdLink && psdPath && !psdLink.hasAttribute('download')) {
      psdLink.setAttribute('download', psdPath.split('/').pop());
    }

    // Verify image/PSD availability only on download click (zero requests on load)
    const imgUrl = card.querySelector('.photo-thumb')?.dataset.image || '';
    const imgDownloadLink = card.querySelector('.photo-actions a.download-image');
    if (imgDownloadLink && imgUrl) {
      imgDownloadLink.addEventListener('click', (e) => {
        e.preventDefault();
        const testImg = new Image();
        testImg.onload = () => downloadFile(imgUrl, imgUrl.split('/').pop());
        testImg.onerror = () => alert('Image not available. Please check the file and try again.');
        testImg.src = imgUrl;
      });
    }

    if (psdLink && psdPath) {
      psdLink.addEventListener('click', (e) => {
        e.preventDefault();
        fetch(psdPath, { method: 'HEAD' }).then(resp => {
          if (resp.ok) downloadFile(psdPath, psdPath.split('/').pop());
          else alert('PSD file not available.');
        }).catch(() => alert('PSD file not available.'));
      });
    }
  });

  // ── Close button (null-safe) ──────────────────────────────
  if (btnClose) {
    btnClose.addEventListener('click', () => psLightbox.close());
  }
});
