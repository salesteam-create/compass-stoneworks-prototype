/* Compass Stoneworks — Prototype JS
   Loads slab catalog, project portfolio, and service areas from /data,
   wires up filters, tabs, reveal animations, count-ups, scroll progress,
   sticky CTA, and slab lightbox. No build step, no framework.          */

(function () {
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const slabs    = window.COMPASS_SLABS    || [];
  const projects = window.COMPASS_PROJECTS || [];
  const cities   = window.COMPASS_CITIES   || [];
  const slabById = Object.fromEntries(slabs.map(s => [s.id, s]));

  /* ============ OBSERVERS (reveal + clip-path image reveal) ============ */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-visible');
      // word-by-word reveal: also flip each child .word-inner
      $$('.word-inner', e.target).forEach(w => w.classList.add('is-visible'));
      revealObserver.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  const imgRevealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-revealed');
      imgRevealObserver.unobserve(e.target);
    });
  }, { threshold: 0.2 });

  const observeReveals = () => {
    $$('.reveal').forEach(el => { if (!el.classList.contains('is-visible')) revealObserver.observe(el); });
    $$('.img-reveal').forEach(el => { if (!el.classList.contains('is-revealed')) imgRevealObserver.observe(el); });
  };

  /* ============ HERO ENTRANCE (words + supporting elements) ============ */
  // Hero is in view on load — flip immediately rather than waiting for observer threshold.
  const heroIn = () => {
    $$('.hero .word-inner').forEach(w => w.classList.add('is-visible'));
    $$('.hero .hero-reveal').forEach(el => el.classList.add('is-visible'));
  };
  // small delay so the page paints first, transitions kick in visibly.
  // setTimeout (not rAF) so it still fires on hidden tabs / iframes.
  setTimeout(heroIn, 60);

  /* ============ SLAB GALLERY ============ */
  const slabGrid = $('#slab-grid');
  const slabMoreWrap = $('#slab-more');
  const slabMoreBtn  = $('#slab-more-btn');
  const SLAB_INITIAL = 8; // 2 rows on desktop (4-wide grid)
  let slabExpanded = false;
  let slabCurrentList = [];

  const applySlabVisibility = () => {
    const cards = slabGrid.querySelectorAll('.slab');
    cards.forEach((card, i) => {
      card.style.display = (slabExpanded || i < SLAB_INITIAL) ? '' : 'none';
    });
    if (slabMoreWrap && slabMoreBtn) {
      const overflow = slabCurrentList.length > SLAB_INITIAL;
      slabMoreWrap.style.display = overflow ? '' : 'none';
      slabMoreBtn.textContent = slabExpanded
        ? 'Show fewer slabs'
        : `View more slabs (${slabCurrentList.length - SLAB_INITIAL})`;
    }
  };

  const renderSlabs = (filter = 'All') => {
    const list = filter === 'All' ? slabs : slabs.filter(s => s.material === filter);
    slabCurrentList = list;
    slabExpanded = false;
    slabGrid.innerHTML = list.map(s => `
      <article class="slab" data-material="${s.material}" data-slab-id="${s.id}">
        <div class="slab__img">
          <img src="${s.image}" alt="${s.name} ${s.material}" loading="lazy" />
          ${s.tag ? `<span class="slab__tag">${s.tag}</span>` : ''}
          <div class="slab__overlay">
            <span class="slab__cta">View Slab →</span>
          </div>
        </div>
        <div class="slab__meta">
          <div>
            <h3 class="slab__name">${s.name}</h3>
            <p class="slab__origin">Origin: ${s.origin}</p>
          </div>
          <span class="slab__material">${s.material}</span>
        </div>
      </article>
    `).join('');
    applySlabVisibility();
    observeReveals();
  };
  renderSlabs();

  $$('#slab-filters .filter').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('#slab-filters .filter').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderSlabs(btn.dataset.filter);
    });
  });

  if (slabMoreBtn) {
    slabMoreBtn.addEventListener('click', () => {
      slabExpanded = !slabExpanded;
      applySlabVisibility();
    });
  }

  // delegate click — open lightbox
  slabGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.slab');
    if (!card) return;
    const slab = slabById[card.dataset.slabId];
    if (slab) openLightbox(slab);
  });

  /* ============ PROJECTS ============ */
  const projectGrid = $('#project-grid');
  const renderProjects = (room = 'Kitchen') => {
    const list = projects.filter(p => p.room === room);
    projectGrid.innerHTML = list.map(p => `
      <article class="project">
        <div class="project__img">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
        </div>
        <h3 class="project__title">${p.title}</h3>
        <p class="project__city">${p.city}</p>
      </article>
    `).join('');
    observeReveals();
  };
  renderProjects();

  $$('#project-tabs .tab').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('#project-tabs .tab').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderProjects(btn.dataset.tab);
    });
  });

  /* ============ SERVICE AREAS — luxury map + popups + filters ============ */
  const bounds  = window.COMPASS_MAP_BOUNDS;
  const proj    = (lng, lat) => ({
    x: (lng - bounds.west) / (bounds.east - bounds.west) * bounds.viewW,
    y: (bounds.north - lat) / (bounds.north - bounds.south) * bounds.viewH
  });
  const featuredCities = cities.filter(c => c.featured);
  const otherCities    = cities.filter(c => !c.featured);

  // city → project list (strip "OH" suffix to match "Columbus, OH" → "Columbus")
  const projectsByCity = projects.reduce((acc, p) => {
    const key = p.city.split(',')[0].trim();
    (acc[key] = acc[key] || []).push(p);
    return acc;
  }, {});

  // city → set of categories it has projects in (for filter)
  const cityCats = Object.fromEntries(
    Object.entries(projectsByCity).map(([city, ps]) => [city, new Set(ps.map(p => p.category))])
  );

  /* ---------- featured editorial list (left col) ---------- */
  const featuredEl = $('#featured-list');
  if (featuredEl) {
    featuredEl.innerHTML = featuredCities.map(c => `
      <li class="featured-row" data-city="${c.city}">
        <span class="featured-row__name">${c.city}</span>
        <span class="featured-row__meta ${c.tag ? '' : 'featured-row__meta--muted'}">${c.tag || c.distance}</span>
      </li>
    `).join('');
  }

  /* ---------- SVG map: radius glow + custom pins ---------- */
  const pinsG    = $('#region-map-pins');
  const radiusG  = $('#region-map-radius');
  const mapEl    = $('.region-map');
  const mapWrap  = $('#region-map-wrap');

  if (pinsG && radiusG && mapEl) {
    // 60-mi radius around Urbana — ellipse + soft glow + pulsing ring
    const urbana = cities.find(c => c.city === 'Urbana');
    if (urbana) {
      const p  = proj(urbana.lng, urbana.lat);
      const rx = 1.13 / (bounds.east - bounds.west) * bounds.viewW;
      const ry = 0.87 / (bounds.north - bounds.south) * bounds.viewH;
      radiusG.innerHTML = `
        <ellipse class="region-map__glow" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="url(#radiusGlow)" />
        <ellipse class="region-map__ring" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" />
        <ellipse class="region-map__ring-pulse" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" />
      `;
    }

    // build pin markup
    const pinMarkup = (c) => {
      const p = proj(c.lng, c.lat);
      const isHQ = c.tag && c.tag.indexOf('HQ') !== -1;
      const cls  = isHQ ? 'region-map__pin--hq'
                        : c.featured ? 'region-map__pin--featured'
                                     : 'region-map__pin--other';
      // pin scale: HQ 1.0, featured 0.85, other 0.55
      const scale = isHQ ? 1.0 : c.featured ? 0.85 : 0.55;
      // teardrop pin shape: tip at (0,0), body above. Render via path centered at city coord.
      // We translate to (p.x, p.y), then the path's tip is at origin (city location).
      const pinPath = `M 0 0 C -7 -10 -7 -22 0 -22 C 7 -22 7 -10 0 0 Z`;
      const activeRing = c.status === 'active'
        ? `<circle class="region-map__pin-active-ring" cx="0" cy="-14" r="14" />`
        : '';
      const label = c.featured
        ? `<text class="region-map__pinlabel ${isHQ ? 'region-map__pinlabel--hq' : ''}"
                 x="${p.x > bounds.viewW * 0.6 ? -12 : 12}"
                 y="-12"
                 text-anchor="${p.x > bounds.viewW * 0.6 ? 'end' : 'start'}">${c.city.toUpperCase()}</text>`
        : '';
      return `
        <g class="region-map__pin ${cls}" transform="translate(${p.x.toFixed(1)},${p.y.toFixed(1)}) scale(${scale})"
           data-city="${c.city}" data-distance="${c.distance}" data-categories="${[...(cityCats[c.city] || [])].join(',')}">
          ${activeRing}
          <path class="pin-body pin-stroke" d="${pinPath}" />
          <circle class="pin-core" cx="0" cy="-14" r="3" />
          ${label}
        </g>
      `;
    };

    // others first so featured/HQ sit on top
    pinsG.innerHTML = [...otherCities, ...featuredCities].map(pinMarkup).join('');
  }

  /* ---------- hover tooltip on pins ---------- */
  const tooltip = $('#region-map-tooltip');
  if (tooltip && mapEl) {
    const positionFor = (el) => {
      const t = el.transform.baseVal.consolidate();
      const cx = t ? t.matrix.e : 0;
      const cy = t ? t.matrix.f : 0;
      const rect = mapEl.getBoundingClientRect();
      const wrapRect = mapWrap.getBoundingClientRect();
      const ratio = rect.width / bounds.viewW;
      return {
        x: cx * ratio + (rect.left - wrapRect.left),
        y: cy * ratio + (rect.top  - wrapRect.top)
      };
    };
    mapEl.addEventListener('mouseover', (e) => {
      const pin = e.target.closest('.region-map__pin');
      if (!pin || pin.classList.contains('is-filtered-out')) return;
      const { x, y } = positionFor(pin);
      const dist = pin.dataset.distance;
      tooltip.textContent = pin.dataset.city + (dist && dist !== 'Home base' ? ' · ' + dist : '');
      tooltip.style.left = x + 'px';
      tooltip.style.top  = y + 'px';
      tooltip.classList.add('is-visible');
    });
    mapEl.addEventListener('mouseout', (e) => {
      if (e.target.closest('.region-map__pin')) {
        tooltip.classList.remove('is-visible');
      }
    });
  }

  /* ---------- click pin → popup card ---------- */
  const popup     = $('#map-popup');
  const popupCity = $('#map-popup-city');
  const popupDist = $('#map-popup-distance');
  const popupLead = $('#map-popup-lead');
  const popupSvc  = $('#map-popup-svc');
  const popupProj = $('#map-popup-projects');
  const popupClose= $('#map-popup-close');

  function openPopup(pin) {
    const cityName = pin.dataset.city;
    const c = cities.find(x => x.city === cityName);
    if (!c) return;

    popupCity.textContent = c.city;
    popupDist.textContent = c.distance;
    popupLead.textContent = c.leadTime || '7–10 days';
    popupSvc.innerHTML = (c.services || []).map(s => `<span>${s}</span>`).join('');

    const cityProjs = (projectsByCity[c.city] || []).slice(0, 3);
    popupProj.innerHTML = cityProjs.length
      ? `<span class="map-popup__projects-label">Recent Installs</span>` + cityProjs.map(p => `
          <div class="map-popup__project">
            <img class="map-popup__project-thumb" src="${p.image}" alt="" />
            <span class="map-popup__project-title">${p.title}</span>
          </div>
        `).join('')
      : `<p class="map-popup__projects-empty">Recent installs coming soon — call our shop for portfolio access.</p>`;

    // position next to the pin, smart edges
    const t = pin.transform.baseVal.consolidate();
    const cx = t ? t.matrix.e : 0;
    const cy = t ? t.matrix.f : 0;
    const rect = mapEl.getBoundingClientRect();
    const wrapRect = mapWrap.getBoundingClientRect();
    const ratio = rect.width / bounds.viewW;
    const x = cx * ratio + (rect.left - wrapRect.left);
    const y = cy * ratio + (rect.top  - wrapRect.top);

    const popupW = 300;
    const wrapW = wrapRect.width;
    // place right of pin if pin is left of center; else left of pin
    let left = x > wrapW / 2 ? x - popupW - 16 : x + 18;
    let top  = y - 40;
    // clamp inside wrapper
    left = Math.max(12, Math.min(wrapW - popupW - 12, left));
    top  = Math.max(12, Math.min(wrapRect.height - 280, top));

    popup.style.left = left + 'px';
    popup.style.top  = top + 'px';
    popup.classList.add('is-open');
    popup.setAttribute('aria-hidden', 'false');
    tooltip.classList.remove('is-visible');
  }
  function closePopup() {
    popup.classList.remove('is-open');
    popup.setAttribute('aria-hidden', 'true');
  }
  if (mapEl) {
    mapEl.addEventListener('click', (e) => {
      const pin = e.target.closest('.region-map__pin');
      if (pin && !pin.classList.contains('is-filtered-out')) openPopup(pin);
    });
  }
  if (popupClose) popupClose.addEventListener('click', closePopup);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popup && popup.classList.contains('is-open')) closePopup();
  });
  // click outside the popup → close
  document.addEventListener('click', (e) => {
    if (!popup || !popup.classList.contains('is-open')) return;
    if (popup.contains(e.target)) return;
    if (e.target.closest('.region-map__pin')) return;
    if (e.target.closest('.map-filters')) return;
    closePopup();
  });

  /* ---------- filter chips ---------- */
  $$('#map-filters .map-filter').forEach(chip => {
    chip.addEventListener('click', () => {
      $$('#map-filters .map-filter').forEach(b => b.classList.remove('is-active'));
      chip.classList.add('is-active');
      const cat = chip.dataset.cat;
      closePopup();
      $$('.region-map__pin').forEach(pin => {
        if (cat === 'All') {
          pin.classList.remove('is-filtered-out');
        } else {
          const cats = (pin.dataset.categories || '').split(',').filter(Boolean);
          pin.classList.toggle('is-filtered-out', !cats.includes(cat));
        }
      });
    });
  });

  /* ---------- bidirectional hover: featured-row ↔ map pin ---------- */
  const syncActive = (cityName, on) => {
    $$('.featured-row').forEach(r => r.classList.toggle('is-active', on && r.dataset.city === cityName));
    $$('.region-map__pin').forEach(p => p.classList.toggle('is-active', on && p.dataset.city === cityName));
  };
  if (featuredEl) {
    featuredEl.addEventListener('mouseover', (e) => {
      const row = e.target.closest('.featured-row');
      if (row) syncActive(row.dataset.city, true);
    });
    featuredEl.addEventListener('mouseout', (e) => {
      const row = e.target.closest('.featured-row');
      if (row) syncActive(row.dataset.city, false);
    });
    // click row → open the popup
    featuredEl.addEventListener('click', (e) => {
      const row = e.target.closest('.featured-row');
      if (!row) return;
      const pin = document.querySelector(`.region-map__pin[data-city="${row.dataset.city}"]`);
      if (pin) openPopup(pin);
    });
  }
  if (mapEl) {
    mapEl.addEventListener('mouseover', (e) => {
      const pin = e.target.closest('.region-map__pin');
      if (pin) {
        const row = document.querySelector(`.featured-row[data-city="${pin.dataset.city}"]`);
        if (row) row.classList.add('is-active');
      }
    });
    mapEl.addEventListener('mouseout', (e) => {
      const pin = e.target.closest('.region-map__pin');
      if (pin) {
        const row = document.querySelector(`.featured-row[data-city="${pin.dataset.city}"]`);
        if (row) row.classList.remove('is-active');
      }
    });
  }

  /* ---------- recent installs strip (below map) ---------- */
  const installGrid = $('#install-strip-grid');
  if (installGrid) {
    // pick 6: one per featured city if possible + 2 more
    const pickedKeys = new Set();
    const picks = [];
    for (const city of featuredCities) {
      const list = projectsByCity[city.city];
      if (list && list.length) {
        picks.push(list[0]);
        pickedKeys.add(list[0]);
      }
    }
    for (const p of projects) {
      if (picks.length >= 6) break;
      if (!pickedKeys.has(p)) { picks.push(p); pickedKeys.add(p); }
    }
    installGrid.innerHTML = picks.map(p => `
      <article class="install-card" data-img="${p.image}" data-title="${p.title}" data-city="${p.city}">
        <img src="${p.image}" alt="${p.title}" loading="lazy" />
        <div class="install-card__veil"></div>
        <span class="install-card__city">${p.city}</span>
        <h4 class="install-card__title">${p.title}</h4>
      </article>
    `).join('');

    // click install card → open the slab lightbox with synthesized data
    installGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.install-card');
      if (!card) return;
      // reuse the existing lightbox markup by faking a slab-like object
      const fakeSlab = {
        image: card.dataset.img,
        name:  card.dataset.title,
        material: card.dataset.city,
        origin: 'Compass Stoneworks · Ohio'
      };
      // call into the same lightbox we built earlier
      const lb = $('#lightbox');
      $('#lightbox-img').src    = fakeSlab.image;
      $('#lightbox-name').textContent     = fakeSlab.name;
      $('#lightbox-material').textContent = fakeSlab.material;
      $('#lightbox-origin').textContent   = 'Project location';
      lb.classList.add('is-open');
      lb.setAttribute('aria-hidden','false');
      document.body.classList.add('lightbox-open');
    });
  }

  /* ---------- expand drawer for "12 more communities" ---------- */
  const moreToggle = $('#more-cities-toggle');
  const moreBody   = $('#more-cities-body');
  const moreList   = $('#more-cities-list');
  const moreCount  = $('#more-cities-count');
  if (moreList && moreCount) {
    moreCount.textContent = otherCities.length;
    moreList.innerHTML = otherCities
      .map(c => `<span class="more-city">${c.city}</span>`)
      .join('<span class="sep">◆</span>');
  }
  if (moreToggle && moreBody) {
    moreToggle.addEventListener('click', () => {
      const open = moreToggle.getAttribute('aria-expanded') === 'true';
      moreToggle.setAttribute('aria-expanded', String(!open));
      moreBody.style.maxHeight = open ? '0' : (moreBody.scrollHeight + 32) + 'px';
    });
  }

  /* ============ VISUALIZER thumb swap (click + hover preview) ============ */
  const visShot = $('.vis__shot img');
  const visChip = $('.vis__chip');
  const thumbToName = {
    'slab-01.jpg': 'Taj Mahal',
    'slab-02.jpg': 'Calacatta Gold',
    'slab-06.jpg': 'Mont Blanc',
    'slab-09.jpg': 'Carrara Bianco',
    'slab-11.jpg': 'Steel Grey',
    'slab-13.jpg': 'Arabescato Vagli',
  };
  const setVisFromThumb = (t) => {
    $$('.vis__thumbs img').forEach(i => { i.style.outline = 'none'; i.style.opacity = '0.7'; });
    t.style.outline = '2px solid var(--brass)';
    t.style.outlineOffset = '2px';
    t.style.opacity = '1';
    visShot.src = t.src;
    const file = t.src.split('/').pop();
    if (thumbToName[file]) visChip.textContent = thumbToName[file];
  };
  $$('.vis__thumbs img').forEach(t => {
    t.addEventListener('click', () => setVisFromThumb(t));
    t.addEventListener('mouseenter', () => setVisFromThumb(t));
  });

  /* ============ COUNT-UP on hero strip stats ============ */
  const countEls = $$('.hero__strip [data-count]');
  const animateCount = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = target + suffix;
    };
    requestAnimationFrame(step);
  };
  if (prefersReduced) {
    countEls.forEach(el => { el.textContent = el.dataset.count + (el.dataset.suffix || ''); });
  } else {
    const countObs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        animateCount(e.target);
        countObs.unobserve(e.target);
      });
    }, { threshold: 0.4 });
    countEls.forEach(el => countObs.observe(el));
  }

  /* ============ SCROLL PROGRESS BAR ============ */
  const progress = $('#scroll-progress');
  const onScrollProgress = () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    progress.style.width = pct + '%';
  };
  window.addEventListener('scroll', onScrollProgress, { passive: true });
  onScrollProgress();

  /* ============ STICKY QUOTE PILL — show after hero ============ */
  const pill = $('#quote-pill');
  const heroEl = $('.hero');
  const onScrollPill = () => {
    const trigger = heroEl ? heroEl.offsetHeight * 0.7 : 600;
    pill.classList.toggle('is-visible', window.scrollY > trigger);
  };
  window.addEventListener('scroll', onScrollPill, { passive: true });
  onScrollPill();

  /* ============ LIGHTBOX ============ */
  const lightbox       = $('#lightbox');
  const lightboxImg    = $('#lightbox-img');
  const lightboxName   = $('#lightbox-name');
  const lightboxMat    = $('#lightbox-material');
  const lightboxOrigin = $('#lightbox-origin');

  function openLightbox(slab) {
    lightboxImg.src = slab.image;
    lightboxImg.alt = slab.name + ' ' + slab.material;
    lightboxName.textContent = slab.name;
    lightboxMat.textContent = slab.material;
    lightboxOrigin.textContent = 'Origin: ' + slab.origin;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
  }
  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
  }
  $('#lightbox-close').addEventListener('click', closeLightbox);
  $('#lightbox-dismiss').addEventListener('click', closeLightbox);
  $('#lightbox-backdrop').addEventListener('click', closeLightbox);
  $('#lightbox-request').addEventListener('click', closeLightbox); // close then anchor scrolls to #quote
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
  });

  /* ============ KICK OFF OBSERVERS ============ */
  observeReveals();

  /* ============ REGION CARD FLIP ============ */
  $$('.region-card__flip').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('.region-card');
      if (!card) return;
      const flipped = card.classList.toggle('is-flipped');
      card.querySelectorAll('.region-card__flip').forEach(b => {
        b.setAttribute('aria-expanded', String(flipped));
      });
    });
  });

  /* ============ SAFETY NET: force-reveal anything still hidden after 1.5s ============ */
  // Guards against IntersectionObserver not firing for content rendered post-init
  // (file:// quirks, hidden tabs, browser bugs) so images NEVER stay clipped.
  setTimeout(() => {
    $$('.img-reveal:not(.is-revealed)').forEach(el => el.classList.add('is-revealed'));
    $$('.reveal:not(.is-visible)').forEach(el => el.classList.add('is-visible'));
  }, 1500);
})();
