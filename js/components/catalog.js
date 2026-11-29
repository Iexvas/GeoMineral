/**
 * CodeMine — Mineral Catalog Component
 * Compendio Canónico Universitario: 253 Minerales con 3D + Óptica + Campo + Desduplicación Bilingüe
 */

const normalizeText = (str) => {
  if (!str) return '';
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
};

const GROUP_BADGE = (group) => {
  if (!group) return 'badge-default';
  const g = normalizeText(group);
  if (g.includes('silicato')) return 'badge-silicate';
  if (g.includes('carbonato')) return 'badge-carbonate';
  if (g.includes('sulfuro') || g.includes('sulfosal')) return 'badge-sulfide';
  if (g.includes('oxido') || g.includes('hidroxido')) return 'badge-oxide';
  if (g.includes('sulfato') || g.includes('wolframato') || g.includes('cromato') || g.includes('molibdato')) return 'badge-sulfate';
  if (g.includes('haluro')) return 'badge-halide';
  if (g.includes('fosfato') || g.includes('arsenato') || g.includes('vanadato')) return 'badge-phosphate';
  if (g.includes('nativo') || g.includes('elemento')) return 'badge-native';
  return 'badge-default';
};

const MOHS_COLOR = (mohs) => {
  if (mohs === undefined || mohs === null) return '#7dd3fc';
  if (mohs <= 2.5) return '#f87171'; // Blando (se raya con la uña)
  if (mohs <= 5.5) return '#fbbf24'; // Medio (se raya con navaja de acero)
  return '#34d399';                  // Duro (raya el vidrio / acero)
};

const SHORT_GROUP = (group) => {
  if (!group) return 'Mineral';
  if (group.includes('Filosilicatos')) return 'Filosil.';
  if (group.includes('Tectosilicatos')) return 'Tectosil.';
  if (group.includes('Nesosilicatos')) return 'Nesosil.';
  if (group.includes('Inosilicatos')) return 'Inosil.';
  if (group.includes('Ciclosilicatos')) return 'Ciclosil.';
  if (group.includes('Sorosilicatos')) return 'Sorosil.';
  if (group.includes('Carbonatos')) return 'Carbonato';
  if (group.includes('Sulfuros')) return 'Sulfuro';
  if (group.includes('Óxidos') || group.includes('Oxidos')) return 'Óxido';
  if (group.includes('Sulfatos')) return 'Sulfato';
  if (group.includes('Haluros')) return 'Haluro';
  if (group.includes('Fosfatos')) return 'Fosfato';
  if (group.includes('Nativos') || group.includes('Elementos')) return 'E. Nativo';
  return group.split(' ')[0];
};

class MineralCatalog {
  constructor() {
    this.minerals = window.MINERALS_DATA || [];
    this.imaMinerals = window.IMA_DATA || [];
    this.activeCategory = 'all';
    this.viewer = null;

    // Build canonical lookup set for strict deduplication
    this.canonicalLookup = new Set();
    this.minerals.forEach(m => {
      if (m.name) this.canonicalLookup.add(normalizeText(m.name));
      if (m.englishName) this.canonicalLookup.add(normalizeText(m.englishName));
      if (m.id) this.canonicalLookup.add(normalizeText(m.id));
      if (m.aliases && Array.isArray(m.aliases)) {
        m.aliases.forEach(a => this.canonicalLookup.add(normalizeText(a)));
      }
    });

    // DOM Elements
    this.grid = document.getElementById('minerals-grid');
    this.searchInput = document.getElementById('search-input');
    this.searchClear = document.getElementById('search-clear');
    this.resultsCount = document.getElementById('results-count');
    this.categoryPills = document.getElementById('category-pills');

    this.modal = document.getElementById('mineral-modal');
    this.modalInfo = document.getElementById('modal-info');
    this.modalClose = document.getElementById('modal-close');
    this.modalViewerCol = document.getElementById('modal-viewer-col');
    this.microscopyViewer = document.getElementById('microscopy-viewer');
    this.btnSolid = document.getElementById('btn-solid');
    this.btnWire = document.getElementById('btn-wire');

    this._init();
  }

  _init() {
    // Search input
    this.searchInput.addEventListener('input', () => {
      const val = this.searchInput.value;
      this.searchClear.classList.toggle('visible', val.length > 0);
      this._filter();
    });

    this.searchClear.addEventListener('click', () => {
      this.searchInput.value = '';
      this.searchClear.classList.remove('visible');
      this._filter();
      this.searchInput.focus();
    });

    // Category pills
    this.categoryPills.addEventListener('click', (e) => {
      const pill = e.target.closest('.pill');
      if (!pill) return;
      this.categoryPills.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      this.activeCategory = pill.dataset.category;
      this._filter();
    });

    // Modal events
    this.modalClose.addEventListener('click', () => this._closeModal());
    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) this._closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !this.microscopyViewer.open) this._closeModal();
    });

    // 3D wireframe toggles
    this.btnSolid.addEventListener('click', () => {
      this.btnSolid.classList.add('active');
      this.btnWire.classList.remove('active');
      if (this.viewer) this.viewer.setMode('solid');
    });
    this.btnWire.addEventListener('click', () => {
      this.btnWire.classList.add('active');
      this.btnSolid.classList.remove('active');
      if (this.viewer) this.viewer.setMode('wire');
    });

    this._filter();
  }

  _render() {
    this._filter();
  }

  _filter() {
    const rawQuery = this.searchInput.value.trim();
    const q = normalizeText(rawQuery);

    // Filter main canonical catalog (253 minerals)
    let matches = this.minerals.filter(m => {
      const nameNorm = normalizeText(m.name);
      const enNorm = normalizeText(m.englishName);
      const formulaNorm = normalizeText(m.formula);
      const groupNorm = normalizeText(m.group);
      const sysNorm = normalizeText(m.crystalSystem);
      const diagNorm = normalizeText(m.fieldProps.diagnosticFeatures);
      const ecuadorNorm = m.fieldProps.occurrencesEcuador ? normalizeText(m.fieldProps.occurrencesEcuador) : '';

      const aliasMatch = m.aliases && m.aliases.some(a => normalizeText(a).includes(q));

      const textMatch = !q ||
        nameNorm.includes(q) ||
        enNorm.includes(q) ||
        aliasMatch ||
        formulaNorm.includes(q) ||
        groupNorm.includes(q) ||
        sysNorm.includes(q) ||
        diagNorm.includes(q) ||
        ecuadorNorm.includes(q);

      const catNorm = normalizeText(this.activeCategory);
      const catMatch = this.activeCategory === 'all' || groupNorm.includes(catNorm);

      return textMatch && catMatch;
    });

    // Strict deduplication: Fallback to IMA ONLY if 0 matches in canonical catalog
    // and exclude any species already registered in our canonical catalog
    let imaMatches = [];
    if (q && matches.length === 0 && this.imaMinerals.length > 0) {
      imaMatches = this.imaMinerals.filter(m => {
        const imaNameNorm = normalizeText(m.name);
        const imaFormulaNorm = normalizeText(m.formula);
        const imaSymbolNorm = normalizeText(m.symbol);

        // Discard if already present in canonical catalog
        if (this.canonicalLookup.has(imaNameNorm)) return false;

        return imaNameNorm.includes(q) ||
          imaFormulaNorm.includes(q) ||
          (imaSymbolNorm && imaSymbolNorm === q);
      });
    }

    this._renderView(matches, imaMatches, rawQuery);
  }

  _renderView(matches, fallbackImaMatches, query = '') {
    const count = matches.length;

    if (query) {
      if (count > 0) {
        this.resultsCount.innerHTML = `Mostrando <strong>${count}</strong> mineral${count !== 1 ? 'es' : ''} con Ficha Completa &amp; 3D`;
      } else if (fallbackImaMatches.length > 0) {
        this.resultsCount.innerHTML = `<strong>${fallbackImaMatches.length}</strong> registro${fallbackImaMatches.length !== 1 ? 's' : ''} en el <span style="color:var(--accent-sky)">índice local de IMA-CNMNC</span>`;
      } else {
        this.resultsCount.innerHTML = `0 resultados`;
      }
    } else {
      this.resultsCount.innerHTML = `Catálogo Científico: <strong>${count}</strong> minerales con Ficha Petrográfica, Óptica &amp; Visor 3D`;
    }

    // Matches in canonical catalog
    if (count > 0) {
      let cardsHtml = matches.map(m => `
        <article class="mineral-card academic-card" data-type="canonical" data-id="${m.id}" style="opacity:0;transform:translateY(16px)">
          <div class="card-top">
            <span class="card-name">${m.name}</span>
            <span class="card-badge ${GROUP_BADGE(m.group)}">${SHORT_GROUP(m.group)}</span>
          </div>
          <div class="card-formula">${m.formula}</div>
          <div class="card-meta">
            <div class="meta-item">
              <span class="meta-dot" style="background:${MOHS_COLOR(m.fieldProps.mohs)}"></span>
              Mohs ${m.fieldProps.mohs}
            </div>
            <div class="meta-item">
              <span class="meta-dot" style="background:#7dd3fc"></span>
              ${m.crystalSystem.split(' ')[0]}
            </div>
            ${m.fieldProps.hclReaction ? `<div class="meta-item hcl-badge" title="Reacciona con HCl al 10%">HCl ⚡</div>` : ''}
          </div>
          <div class="card-cta">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5"/></svg>
            Ficha Petrográfica &amp; 3D &rarr;
          </div>
        </article>
      `).join('');

      this.grid.innerHTML = cardsHtml;
      this._bindCardClicks();
      this._animateCards();
      return;
    }

    // Found in IMA fallback database
    if (fallbackImaMatches.length > 0) {
      const displayIma = fallbackImaMatches.slice(0, 36);
      let cardsHtml = `
        <div class="ima-search-alert-banner">
          <div class="ima-alert-icon">🌐</div>
          <div>
            <strong>Resultados del índice local de IMA-CNMNC</strong>
            <p>Consulta el estado de cada registro en su ficha.</p>
          </div>
        </div>
      `;

      cardsHtml += displayIma.map(m => `
        <article class="mineral-card ima-card" data-type="ima" data-name="${encodeURIComponent(m.name)}" style="opacity:0;transform:translateY(16px)">
          <div class="card-top">
            <span class="card-name">${m.name}</span>
            <span class="card-badge badge-default">${m.symbol ? 'IMA: ' + m.symbol : 'IMA'}</span>
          </div>
          <div class="card-formula">${m.formula || 'Fórmula en revisión'}</div>
          <div class="card-meta">
            <div class="meta-item">
              <span class="meta-dot" style="background:#38bdf8"></span>
              Estado: ${m.status === 'A' ? 'Aprobado' : (m.status === 'G' ? 'Grandfathered' : m.status)}
            </div>
            <div class="meta-item" style="margin-left:auto">
              <span class="ima-tag-chip">Ficha IMA</span>
            </div>
          </div>
          <div class="card-cta">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 1 0 20M2 12h20"/></svg>
            Ver registro &rarr;
          </div>
        </article>
      `).join('');

      this.grid.innerHTML = cardsHtml;
      this._bindCardClicks();
      this._animateCards();
      return;
    }

    // Zero results
    const encodedQuery = encodeURIComponent(query);

    this.grid.innerHTML = `
      <div class="global-fallback-card">
        <div class="fallback-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="12" cy="12" r="10"/>
            <line x1="2" y1="12" x2="22" y2="12"/>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
          </svg>
        </div>
        <div class="fallback-badge">Búsqueda Externa</div>
        <h3 class="fallback-title">No se encontraron fichas</h3>
        <p class="fallback-desc">Puedes probar con otro nombre, cambiar el filtro o consultar estos catálogos externos.</p>

        <div class="fallback-actions">
          <a class="fallback-btn primary" href="https://cnmnc.units.it/" target="_blank" rel="noopener noreferrer">
            Consultar la lista oficial de IMA-CNMNC
          </a>
          <a class="fallback-btn primary" href="https://www.mindat.org/search.php?search=${encodedQuery}" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 2a14.5 14.5 0 0 1 0 20M2 12h20"/>
            </svg>
            Buscar en Mindat.org
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="arrow-ext">
              <path d="M7 17 17 7M7 7h10v10"/>
            </svg>
          </a>
        </div>
      </div>
    `;
  }

  _bindCardClicks() {
    this.grid.querySelectorAll('.mineral-card').forEach(card => {
      card.addEventListener('click', () => {
        const type = card.dataset.type;
        if (type === 'canonical') {
          this._openModal(card.dataset.id);
        } else {
          this._openImaModal(decodeURIComponent(card.dataset.name));
        }
      });
    });
  }

  _animateCards() {
    if (typeof anime !== 'undefined') {
      anime({
        targets: '.mineral-card',
        opacity: [0, 1],
        translateY: [16, 0],
        delay: anime.stagger(12, { start: 0 }),
        duration: 250,
        easing: 'easeOutQuad',
      });
    } else {
      this.grid.querySelectorAll('.mineral-card').forEach(c => {
        c.style.opacity = 1;
        c.style.transform = 'none';
      });
    }
  }

  _loadPhoto(container, resource, alt) {
    const image = document.createElement('img');
    image.alt = alt;
    image.loading = 'lazy';
    image.decoding = 'async';
    const wikimediaOriginal = resource.src.replace(
      /^https:\/\/(?:thumb|upload)\.wikimedia\.org\/wikipedia\/commons\/thumb\/(.+)\/[^/]+$/,
      'https://upload.wikimedia.org/wikipedia/commons/$1'
    );
    const candidates = [...new Set([resource.src, resource.original, wikimediaOriginal].filter(Boolean))];
    let attempt = 0;
    image.addEventListener('error', () => {
      attempt += 1;
      if (attempt < candidates.length) {
        image.src = candidates[attempt];
        return;
      }
      image.remove();
      container.classList.add('photo-unavailable');
      container.classList.remove('microscopy-panel');
      container.style.removeProperty('aspect-ratio');
      container.textContent = 'La imagen no cargó. Consulta el archivo original.';
    });
    if (resource.panel) {
      const [fullWidth, fullHeight, x, y, width, height] = resource.panel;
      container.classList.add('microscopy-panel');
      container.style.aspectRatio = `${width} / ${height}`;
      image.style.width = `${100 * fullWidth / width}%`;
      image.style.left = `${-100 * x / width}%`;
      image.style.top = `${-100 * y / height}%`;
    }
    container.append(image);
    image.src = candidates[0];
  }

  _openMicroscopyViewer(resource) {
    const dialog = this.microscopyViewer;
    const scroller = dialog.querySelector('.microscopy-viewer-scroll');
    const mode = dialog.querySelector('[data-viewer-mode]');
    const zoom = dialog.querySelector('[data-viewer-zoom]');
    let fullFigure = !resource.panel;

    dialog.querySelector('h2').textContent = resource.title;
    dialog.querySelector('.microscopy-note').textContent = resource.note;
    this._renderPhotoCredit(dialog.querySelector('.photo-credit'), resource);
    mode.hidden = !resource.panel;

    const showImage = () => {
      const media = document.createElement('div');
      media.className = 'microscopy-viewer-image';
      scroller.replaceChildren(media);
      const detail = !fullFigure && resource.detailSrc;
      this._loadPhoto(media, {
        ...resource,
        panel: fullFigure || detail ? undefined : resource.panel,
        src: detail || resource.original || resource.src,
        original: detail ? undefined : resource.src,
      }, resource.title);
      mode.textContent = fullFigure ? 'Volver al detalle' : 'Ver figura completa';
      scroller.classList.remove('is-zoomed');
      scroller.scrollTo(0, 0);
      zoom.textContent = 'Ampliar';
      zoom.setAttribute('aria-pressed', 'false');
    };
    mode.onclick = () => {
      fullFigure = !fullFigure;
      showImage();
    };
    zoom.onclick = () => {
      const expanded = scroller.classList.toggle('is-zoomed');
      zoom.textContent = expanded ? 'Ajustar imagen' : 'Ampliar';
      zoom.setAttribute('aria-pressed', String(expanded));
      if (!expanded) scroller.scrollTo(0, 0);
    };
    showImage();
    dialog.showModal();
  }

  _renderPhotoCredit(credit, photo) {
    const source = credit.querySelector('.photo-source');
    const license = credit.querySelector('.photo-license');
    const file = new URL(photo.source).pathname.split('/').pop();
    credit.querySelector('span').textContent = photo.author;
    source.href = photo.source;
    source.textContent = photo.creditTitle || decodeURIComponent(file)
      .replace(/^File:/, '').replaceAll('_', ' ').replace(/\.[^.]+$/, '');
    license.href = photo.licenseUrl;
    license.textContent = photo.license;
    license.hidden = false;
  }

  _renderSpecimen(mineral) {
    const photo = SPECIMEN_PHOTOS[mineral.id];
    if (!photo) return;

    const section = this.modalInfo.querySelector('.specimen-section');
    const credit = section.querySelector('.photo-credit');
    const caption = section.querySelector('.specimen-caption');
    if (photo.caption) {
      caption.textContent = photo.caption;
      caption.hidden = false;
    }
    this._renderPhotoCredit(credit, photo);
    this._loadPhoto(section.querySelector('.specimen-photo'), photo, `Ejemplar de ${mineral.name}`);
    section.hidden = false;
  }

  _renderMicroscopy(mineral) {
    const section = this.modalInfo.querySelector('.microscopy-section');
    const resources = MICROSCOPY_MEDIA[mineral.id] || [];
    const gallery = section.querySelector('.microscopy-gallery');
    const hasPhoto = resources.some(resource => resource.type === 'photo' && !resource.reference);
    const empty = section.querySelector('.microscopy-empty');
    empty.hidden = hasPhoto;
    if (!hasPhoto && resources.some(resource => resource.reference)) {
      empty.textContent = `Microfotografía específica de ${mineral.name} pendiente.`;
    }
    const examples = document.createElement('details');
    examples.className = 'microscopy-examples';
    const exampleTitle = document.createElement('summary');
    exampleTitle.textContent = 'Consultar referencias de microscopía';
    examples.append(exampleTitle);

    const reflectedLight = /^opac[oa]/i.test(mineral.opticalProps.pplColor);
    const sampleType = reflectedLight ? 'polished section reflected light' : 'thin section petrography';
    const search = section.querySelector('.microscopy-search');
    const query = `"${mineral.englishName || mineral.name}" ${sampleType}`;
    search.href = `https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(query)}&title=Special%3AMediaSearch&type=image`;
    search.textContent = reflectedLight ? 'Buscar imágenes en luz reflejada' : 'Buscar imágenes en lámina delgada';

    for (const resource of resources) {
      const figure = document.createElement('figure');
      figure.className = 'microscopy-resource';
      figure.innerHTML = `
        <div class="microscopy-media"></div>
        <figcaption>
          <span class="microscopy-mode"></span>
          <h4></h4>
          <p class="microscopy-note"></p>
          <div class="photo-credit">
            <span></span>
            <a class="photo-source" target="_blank" rel="noopener noreferrer"></a>
            <a class="photo-license" target="_blank" rel="noopener noreferrer" hidden></a>
          </div>
        </figcaption>
      `;
      const media = figure.querySelector('.microscopy-media');
      const source = figure.querySelector('.photo-source');
      const qualifiers = [
        resource.mode,
        resource.reference,
        resource.panel && 'Panel recortado de la figura',
      ].filter(Boolean);
      figure.querySelector('.microscopy-mode').textContent = qualifiers.join(' · ');
      figure.querySelector('h4').textContent = resource.title;
      figure.querySelector('.microscopy-note').textContent = resource.note;
      figure.querySelector('.photo-credit span').textContent = resource.author;
      source.href = resource.source;
      source.textContent = 'Abrir microscopio';

      if (resource.type === 'photo') {
        const imageButton = document.createElement('button');
        imageButton.className = 'microscopy-image-button';
        imageButton.type = 'button';
        imageButton.setAttribute('aria-label', `Ampliar imagen: ${resource.title}`);
        imageButton.addEventListener('click', () => this._openMicroscopyViewer(resource));
        media.append(imageButton);
        this._loadPhoto(imageButton, resource.detailSrc
          ? { src: resource.detailSrc }
          : resource, resource.title);
        this._renderPhotoCredit(figure.querySelector('.photo-credit'), resource);
        const label = document.createElement('button');
        label.className = 'microscopy-action microscopy-full-image';
        label.type = 'button';
        label.textContent = resource.panel ? 'Ampliar detalle' : 'Ampliar imagen';
        label.addEventListener('click', () => this._openMicroscopyViewer(resource));
        figure.querySelector('.photo-credit').before(label);
      }

      if (resource.type === 'video') {
        source.textContent = 'Ver en YouTube';
      }

      (resource.reference ? examples : gallery).append(figure);
    }
    if (examples.childElementCount > 1) gallery.after(examples);
  }

  /* -------------------------------------------------------------
     MODAL CANÓNICO (3D + Óptica PPL/XPL + Campo + Ecuador + Bilingüe)
     ------------------------------------------------------------- */
  _openModal(id) {
    const m = this.minerals.find(x => x.id === id);
    if (!m) return;

    const panel = this.modal.querySelector('.modal-panel');
    if (panel) panel.classList.remove('single-column');
    if (this.modalViewerCol) this.modalViewerCol.style.display = 'flex';

    this.btnSolid.classList.add('active');
    this.btnWire.classList.remove('active');

    this.modalInfo.innerHTML = `
      <div class="info-header">
        <div class="info-tag-row">
          <span class="info-academic-badge">✦ Compendio Petrográfico</span>
          <span class="card-badge ${GROUP_BADGE(m.group)}">${m.group}</span>
          ${m.englishName ? `<span class="card-badge badge-default" title="Nombre internacional en inglés">${m.englishName}</span>` : ''}
        </div>
        <h2 class="info-name">${m.name}</h2>
        <div class="info-formula">${m.formula}</div>
        <div class="info-meta">Sistema Cristalino: <strong>${m.crystalSystem}</strong></div>
      </div>

      <section class="specimen-section" aria-labelledby="specimen-title" hidden>
        <h3 class="prop-section-title" id="specimen-title">Ejemplar del mineral</h3>
        <figure class="specimen-figure">
          <div class="specimen-photo"></div>
          <figcaption>
            <p class="specimen-caption" hidden></p>
            <div class="photo-credit">
              <span></span>
              <a class="photo-source" target="_blank" rel="noopener noreferrer"></a>
              <a class="photo-license" target="_blank" rel="noopener noreferrer"></a>
            </div>
          </figcaption>
        </figure>
      </section>

      <section class="prop-section microscopy-section" aria-labelledby="microscopy-title">
        <h3 class="prop-section-title" id="microscopy-title">Microscopía visual</h3>
        <p class="microscopy-empty">Microfotografía pendiente de incorporar.</p>
        <div class="microscopy-gallery"></div>
        <div class="microscopy-links">
          <a class="mindat-link microscopy-search" target="_blank" rel="noopener noreferrer"></a>
          <a class="mindat-link" href="https://virtualmicroscope.org/teaching-resources/manual-of-minerals/features"
             target="_blank" rel="noopener noreferrer">Guía visual de propiedades ópticas</a>
        </div>
      </section>

      <div class="stats-strip">
        <div class="stat-block">
          <div class="stat-label">Dureza Mohs</div>
          <div class="stat-value" style="color:${MOHS_COLOR(m.fieldProps.mohs)}">${m.fieldProps.mohsRange || m.fieldProps.mohs}</div>
        </div>
        <div class="stat-block">
          <div class="stat-label">Densidad (g/cm³)</div>
          <div class="stat-value">${m.fieldProps.density}</div>
        </div>
        <div class="stat-block">
          <div class="stat-label">Brillo</div>
          <div class="stat-value">${m.fieldProps.luster}</div>
        </div>
        <div class="stat-block">
          <div class="stat-label">Raya</div>
          <div class="stat-value">${m.fieldProps.streak}</div>
        </div>
      </div>

      <div class="diagnostic-box">
        <div class="diagnostic-label">✦ Rasgo Diagnóstico de Campo</div>
        <p class="diagnostic-text">${m.fieldProps.diagnosticFeatures}</p>
      </div>

      <div class="prop-section">
        <div class="prop-section-title">Propiedades de Visu / Campo</div>
        <div class="prop-row"><span class="prop-key">Exfoliación / Clivaje</span><span class="prop-val">${m.fieldProps.cleavage}</span></div>
        <div class="prop-row"><span class="prop-key">Fractura</span><span class="prop-val">${m.fieldProps.fracture}</span></div>
        <div class="prop-row"><span class="prop-key">Reacción HCl (10%)</span><span class="prop-val ${m.fieldProps.hclReaction ? 'prop-hcl-yes' : 'prop-hcl-no'}">${m.fieldProps.hclReaction ? 'Efervescente en frío ⚡' : 'Sin reacción'}</span></div>
        <div class="prop-row"><span class="prop-key">Magnetismo</span><span class="prop-val">${m.fieldProps.magnetism}</span></div>
      </div>

      <div class="prop-section">
        <div class="prop-section-title">Microscopía Óptica (Lámina Delgada)</div>
        <div class="prop-row"><span class="prop-key">Color PPL</span><span class="prop-val">${m.opticalProps.pplColor}</span></div>
        <div class="prop-row"><span class="prop-key">Pleocroísmo</span><span class="prop-val">${m.opticalProps.pleochroism}</span></div>
        <div class="prop-row"><span class="prop-key">Relieve</span><span class="prop-val">${m.opticalProps.relief}</span></div>
        <div class="prop-row"><span class="prop-key">Birrefringencia (Δn)</span><span class="prop-val">${typeof m.opticalProps.birefringence === 'number' ? m.opticalProps.birefringence.toFixed(3) : m.opticalProps.birefringence}</span></div>
        <div class="prop-row"><span class="prop-key">Orden XPL (Interferencia)</span><span class="prop-val">${m.opticalProps.birefringenceOrder}</span></div>
        <div class="prop-row"><span class="prop-key">Extinción</span><span class="prop-val">${m.opticalProps.extinction}</span></div>
        <div class="prop-row"><span class="prop-key">Maclas Diagnósticas</span><span class="prop-val">${m.opticalProps.twinning}</span></div>
        <div class="prop-row"><span class="prop-key">Signo Óptico</span><span class="prop-val">${m.opticalProps.opticalSign}</span></div>
      </div>

      ${m.fieldProps.occurrencesEcuador ? `
        <div class="diagnostic-box" style="background:rgba(56,189,248,0.06);border-color:rgba(56,189,248,0.25)">
          <div class="diagnostic-label" style="color:var(--accent-sky)">📍 Ambiente Geológico y Ocurrencias en Ecuador</div>
          <p class="diagnostic-text" style="color:var(--text-primary)">${m.fieldProps.occurrencesEcuador}</p>
        </div>
      ` : ''}

      <div class="modal-footer-links" style="display:flex; flex-direction:column; gap:0.55rem">
        <a class="mindat-link"
           href="https://www.mindat.org/search.php?search=${encodeURIComponent(m.englishName || m.name.split('(')[0].trim())}"
           target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 2a14.5 14.5 0 0 1 0 20M2 12h20"/>
          </svg>
          Consultar galería de fotos y difracción en Mindat.org
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-left:auto">
            <path d="M7 17 17 7M7 7h10v10"/>
          </svg>
        </a>

        <a class="mindat-link"
           href="https://handbookofmineralogy.org/search/?search=${encodeURIComponent(m.englishName || m.name.split('(')[0].trim())}"
           target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
          </svg>
          Ficha cristalográfica oficial en Handbook of Mineralogy (PDF)
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-left:auto">
            <path d="M7 17 17 7M7 7h10v10"/>
          </svg>
        </a>
      </div>
    `;

    this._renderSpecimen(m);
    this._renderMicroscopy(m);
    this.modal.classList.add('open');
    this.modalInfo.scrollTop = 0;
    document.body.style.overflow = 'hidden';

    // Init 3D viewer
    const colors = window.CRYSTAL_COLORS || {};
    const color = colors[id] || 0x88ccff;
    this.viewer = new Crystal3DViewer('crystal-canvas-container');
    this.viewer.init(id, color);

    this._animateModalPanel();
  }

  /* -------------------------------------------------------------
     MODAL IMA (Base de Datos Oficial)
     ------------------------------------------------------------- */
  _openImaModal(name) {
    const m = this.imaMinerals.find(x => x.name.toLowerCase() === name.toLowerCase());
    if (!m) return;

    const panel = this.modal.querySelector('.modal-panel');
    if (panel) panel.classList.add('single-column');
    if (this.modalViewerCol) this.modalViewerCol.style.display = 'none';

    this.modalInfo.innerHTML = `
      <div class="info-header">
        <div class="info-tag-row">
          <span class="info-ima-badge">Índice local de IMA-CNMNC</span>
          <span class="card-badge badge-default">Símbolo: ${m.symbol || 'N/A'}</span>
        </div>
        <h2 class="info-name">${m.name}</h2>
        <div class="info-formula" style="font-size:1.1rem">${m.formula || 'Fórmula en revisión por CNMNC'}</div>
        <div class="info-meta">Comisión de Nuevos Minerales, Nomenclatura y Clasificación (IMA-CNMNC)</div>
      </div>

      <div class="stats-strip">
        <div class="stat-block">
          <div class="stat-label">Símbolo Oficial IMA</div>
          <div class="stat-value" style="color:var(--accent-sky)">${m.symbol || '—'}</div>
        </div>
        <div class="stat-block">
          <div class="stat-label">Estado de Aprobación</div>
          <div class="stat-value">${m.status === 'A' ? 'Aprobado (A)' : (m.status === 'G' ? 'Histórico / Grandfathered (G)' : m.status)}</div>
        </div>
      </div>

      ${m.notes ? `
        <div class="diagnostic-box" style="background:rgba(56,189,248,0.05);border-color:rgba(56,189,248,0.2)">
          <div class="diagnostic-label" style="color:var(--accent-sky)">Notas de Nomenclatura</div>
          <p class="diagnostic-text">${m.notes}</p>
        </div>
      ` : ''}

      <div class="prop-section">
        <div class="prop-section-title">Información Global de la Especie</div>
        <div class="prop-row"><span class="prop-key">Nombre Científico</span><span class="prop-val">${m.name}</span></div>
        <div class="prop-row"><span class="prop-key">Fórmula Normalizada</span><span class="prop-val" style="font-family:var(--font-mono)">${m.formula || '—'}</span></div>
        <div class="prop-row"><span class="prop-key">Fuente</span><a class="prop-val" href="https://cnmnc.units.it/" target="_blank" rel="noopener noreferrer">Consultar la lista publicada por IMA-CNMNC</a></div>
      </div>

      <div class="modal-footer-links" style="display:flex; flex-direction:column; gap:0.6rem">
        <a class="mindat-link"
           href="https://www.mindat.org/search.php?search=${encodeURIComponent(m.name)}"
           target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 2a14.5 14.5 0 0 1 0 20M2 12h20"/>
          </svg>
          Ver fotos y difracción en Mindat.org
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-left:auto">
            <path d="M7 17 17 7M7 7h10v10"/>
          </svg>
        </a>
      </div>
    `;

    this.modal.classList.add('open');
    this.modalInfo.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    this._animateModalPanel();
  }

  _animateModalPanel() {
    if (typeof anime !== 'undefined') {
      anime({
        targets: '.modal-panel',
        opacity: [0, 1],
        scale: [0.94, 1],
        duration: 300,
        easing: 'easeOutBack(1.2)',
      });
    }
  }

  _closeModal() {
    if (!this.modal.classList.contains('open')) return;

    if (typeof anime !== 'undefined') {
      anime({
        targets: '.modal-panel',
        opacity: [1, 0],
        scale: [1, 0.96],
        duration: 180,
        easing: 'easeInQuad',
        complete: () => {
          this.modal.classList.remove('open');
          const panel = this.modal.querySelector('.modal-panel');
          if (panel) panel.classList.remove('single-column');
          document.body.style.overflow = '';
          if (this.viewer) { this.viewer.dispose(); this.viewer = null; }
        }
      });
    } else {
      this.modal.classList.remove('open');
      const panel = this.modal.querySelector('.modal-panel');
      if (panel) panel.classList.remove('single-column');
      document.body.style.overflow = '';
      if (this.viewer) { this.viewer.dispose(); this.viewer = null; }
    }
  }
}

window.MineralCatalog = MineralCatalog;
