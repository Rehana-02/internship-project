// ============================================
// Canopy — catalog state, filtering, interactivity
// Vanilla JS, no dependencies.
// ============================================

(function () {
  'use strict';

  /* ---- Data ---- */
  const plants = [
    { id: 'p1', name: 'Golden Pothos', tags: ['low-light', 'low-water', 'air-purifying'], light: 'Low to bright, indirect', status: 'available', color: '#A0D4E0', art: 'pothos', photo: 'https://images.pexels.com/photos/29118327/pexels-photo-29118327.jpeg?auto=compress&cs=tinysrgb&w=500' },
    { id: 'p2', name: 'Snake Plant', tags: ['low-light', 'low-water', 'air-purifying'], light: 'Tolerates low light', status: 'available', color: '#6B5D57', art: 'snake', photo: 'https://images.pexels.com/photos/8061943/pexels-photo-8061943.jpeg?auto=compress&cs=tinysrgb&w=500' },
    { id: 'p3', name: 'Spider Plant', tags: ['pet-safe', 'low-light', 'air-purifying'], light: 'Bright, indirect', status: 'reserved', color: '#A5958F', art: 'spider', photo: 'https://images.pexels.com/photos/13872423/pexels-photo-13872423.jpeg?auto=compress&cs=tinysrgb&w=500' },
    { id: 'p4', name: 'Fiddle Leaf Fig', tags: ['full-sun'], light: 'Bright, direct morning sun', status: 'available', color: '#3F707D', art: 'fiddle', photo: 'https://images.pexels.com/photos/8857324/pexels-photo-8857324.jpeg?auto=compress&cs=tinysrgb&w=500' },
    { id: 'p5', name: 'ZZ Plant', tags: ['low-light', 'low-water'], light: 'Low light, forgiving', status: 'available', color: '#A0D4E0', art: 'zz', photo: 'https://images.pexels.com/photos/5852477/pexels-photo-5852477.jpeg?auto=compress&cs=tinysrgb&w=500' },
    { id: 'p6', name: 'Boston Fern', tags: ['pet-safe', 'air-purifying'], light: 'Bright, indirect, humid', status: 'reserved', color: '#A5958F', art: 'fern', photo: 'https://images.pexels.com/photos/16270192/pexels-photo-16270192.jpeg?auto=compress&cs=tinysrgb&w=500' },
    { id: 'p7', name: 'Aloe Vera', tags: ['full-sun', 'low-water'], light: 'Bright, direct sun', status: 'available', color: '#3F707D', art: 'aloe', photo: 'https://images.pexels.com/photos/2239676/pexels-photo-2239676.jpeg?auto=compress&cs=tinysrgb&w=500' },
    { id: 'p8', name: 'Calathea', tags: ['pet-safe', 'low-light'], light: 'Medium, indirect', status: 'available', color: '#6B5D57', art: 'calathea', photo: 'https://images.pexels.com/photos/20233791/pexels-photo-20233791.jpeg?auto=compress&cs=tinysrgb&w=500' },
    { id: 'p9', name: 'Rubber Plant', tags: ['full-sun', 'air-purifying'], light: 'Bright, indirect', status: 'reserved', color: '#A0D4E0', art: 'rubber', photo: 'https://images.pexels.com/photos/2354399/pexels-photo-2354399.jpeg?auto=compress&cs=tinysrgb&w=500' },
  ];

  // Hand-drawn, per-species illustrations (self-contained SVG — no
  // external image requests, so the shelf never shows a broken photo).
  // A shared pot base keeps the set feeling like one library, while the
  // foliage shape is what tells each species apart.
  const pot = '<path d="M40 96 L46 116 L74 116 L80 96 Z" fill="#8A7A73"/><rect x="38" y="90" width="44" height="8" rx="3" fill="#6B5D57"/>';

  const foliage = {
    pothos: `
      <path d="M60 96 C40 86 30 66 42 48 C36 46 30 36 36 26 C46 30 48 42 46 48 C58 40 62 24 58 12 C70 18 72 34 64 46 C76 42 84 30 82 18 C92 26 90 42 78 50 C70 66 66 82 60 96 Z" fill="#5C8A4A"/>
      <path d="M46 48 C38 46 32 38 36 26" fill="none" stroke="#3E6635" stroke-width="2" opacity="0.5"/>
      <path d="M58 12 C56 26 58 36 46 48" fill="none" stroke="#3E6635" stroke-width="2" opacity="0.5"/>`,
    snake: `
      <path d="M50 96 C46 70 46 40 52 14 C56 12 60 12 62 16 C60 42 58 70 58 96 Z" fill="#3E6E4F"/>
      <path d="M62 96 C60 68 62 38 70 14 C74 13 78 15 78 20 C72 44 68 70 68 96 Z" fill="#4E8560"/>
      <path d="M42 96 C40 74 42 50 48 24 C52 23 55 25 55 29 C50 50 48 74 50 96 Z" fill="#5C9A6C"/>
      <path d="M52 20 L58 20 M64 20 L70 20 M44 30 L50 30" stroke="#DDE8CE" stroke-width="2" opacity="0.6"/>`,
    spider: `
      <path d="M60 92 C40 76 24 60 20 38 C30 42 42 56 54 74 Z" fill="#5C8A4A"/>
      <path d="M60 92 C80 76 96 60 100 38 C90 42 78 56 66 74 Z" fill="#6B9A56"/>
      <path d="M60 92 C48 68 42 44 44 20 C52 26 58 46 60 68 Z" fill="#4E7A40"/>
      <path d="M60 92 C72 68 78 44 76 20 C68 26 62 46 60 68 Z" fill="#5C8A4A"/>
      <circle cx="86" cy="70" r="4" fill="#A0D4E0"/>
      <circle cx="34" cy="70" r="3" fill="#A0D4E0"/>`,
    fiddle: `
      <path d="M60 96 L60 66" stroke="#4A6B3A" stroke-width="3"/>
      <path d="M60 66 C34 62 26 38 40 18 C48 30 46 44 56 54 C50 34 56 16 72 8 C80 24 74 42 60 52 C74 46 88 52 92 68 C78 74 64 70 60 66 Z" fill="#3E6635"/>
      <path d="M60 20 L60 50 M46 30 L58 42 M78 24 L62 44" stroke="#5C8A4A" stroke-width="1.5" opacity="0.6"/>`,
    zz: `
      <path d="M60 96 C58 78 58 60 58 40" stroke="#3E6635" stroke-width="3"/>
      <ellipse cx="46" cy="34" rx="8" ry="13" fill="#3E7A46" transform="rotate(-20 46 34)"/>
      <ellipse cx="52" cy="52" rx="8" ry="13" fill="#4A8C52" transform="rotate(-12 52 52)"/>
      <ellipse cx="60" cy="66" rx="8" ry="13" fill="#3E7A46" transform="rotate(-2 60 66)"/>
      <ellipse cx="74" cy="34" rx="8" ry="13" fill="#4A8C52" transform="rotate(20 74 34)"/>
      <ellipse cx="68" cy="52" rx="8" ry="13" fill="#3E7A46" transform="rotate(12 68 52)"/>`,
    fern: `
      <path d="M60 96 C56 78 52 60 40 42 M60 96 C64 78 68 60 80 42 M60 96 C58 74 58 52 60 30" stroke="#3E6635" stroke-width="2" fill="none"/>
      <path d="M60 30 L48 24 M60 34 L50 30 M60 40 L48 36 M60 46 L50 42 M60 96 L44 90 M60 90 L46 84 M60 82 L44 76" stroke="#5C9A6C" stroke-width="3" stroke-linecap="round"/>
      <path d="M60 30 L72 24 M60 34 L70 30 M60 40 L72 36 M60 46 L70 42 M60 96 L76 90 M60 90 L74 84 M60 82 L76 76" stroke="#5C9A6C" stroke-width="3" stroke-linecap="round"/>`,
    aloe: `
      <path d="M60 96 C56 74 54 54 46 30 C52 28 56 32 58 40 C56 26 54 14 48 4 C56 4 62 14 62 28 C64 14 68 4 76 0 C78 10 74 22 68 32 C74 24 82 20 92 22 C88 32 78 38 68 38 C72 46 72 60 66 76 C64 84 62 90 60 96 Z" fill="#4E8560"/>
      <path d="M46 30 L58 40 M48 4 L58 28 M76 0 L68 32 M92 22 L68 38" stroke="#3E6E4F" stroke-width="1" opacity="0.4"/>`,
    calathea: `
      <path d="M60 92 L60 60" stroke="#4A6B3A" stroke-width="3"/>
      <ellipse cx="60" cy="34" rx="24" ry="30" fill="#3E6E4F" transform="rotate(4 60 34)"/>
      <path d="M60 8 C54 18 54 30 60 40 C66 30 66 18 60 8 Z" fill="#8FAE5C" opacity="0.85"/>
      <path d="M60 40 C52 48 52 56 60 60 C68 56 68 48 60 40 Z" fill="#8FAE5C" opacity="0.85"/>
      <path d="M42 20 C40 30 42 40 48 46" stroke="#DDE8CE" stroke-width="2" fill="none" opacity="0.5"/>
      <path d="M78 20 C80 30 78 40 72 46" stroke="#DDE8CE" stroke-width="2" fill="none" opacity="0.5"/>`,
    rubber: `
      <path d="M60 96 L58 60" stroke="#4A2F26" stroke-width="3"/>
      <path d="M58 60 C30 56 24 30 44 10 C58 20 60 38 58 52 C64 32 78 20 96 24 C92 44 74 56 58 52 Z" fill="#2F5233"/>
      <path d="M58 12 L58 50" stroke="#4E7A40" stroke-width="1.5" opacity="0.5"/>`,
  };

  function plantArt(plant) {
    return `<svg viewBox="0 0 120 120" width="88" height="88" aria-hidden="true">${foliage[plant.art] || ''}${pot}</svg>`;
  }

  const state = {
    activeFilter: 'all',
    searchTerm: '',
    availableOnly: false,
  };

  /* ---- DOM refs ---- */
  const cardGrid = document.getElementById('cardGrid');
  const resultsCount = document.getElementById('resultsCount');
  const emptyState = document.getElementById('emptyState');
  const filterList = document.getElementById('filterList');
  const searchInput = document.getElementById('searchInput');
  const availableOnlyBox = document.getElementById('availableOnly');
  const liveRegion = document.getElementById('liveRegion');
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');

  /* ---- Rendering ---- */
  function tagLabel(tag) {
    const labels = {
      'low-light': 'Low light',
      'full-sun': 'Full sun',
      'low-water': 'Low water',
      'pet-safe': 'Pet-safe',
      'air-purifying': 'Air-purifying',
    };
    return labels[tag] || tag;
  }

  function matchesFilters(plant) {
    const matchesFilter = state.activeFilter === 'all' || plant.tags.includes(state.activeFilter);
    const matchesSearch = plant.name.toLowerCase().includes(state.searchTerm.toLowerCase());
    const matchesAvailability = !state.availableOnly || plant.status === 'available';
    return matchesFilter && matchesSearch && matchesAvailability;
  }

  function renderCards() {
    const visible = plants.filter(matchesFilters);

    cardGrid.innerHTML = '';

    visible.forEach((plant) => {
      const card = document.createElement('article');
      card.className = 'plant-card';
      card.dataset.id = plant.id;

      const isAvailable = plant.status === 'available';

      card.innerHTML = `
        <div class="card-art" style="background:${plant.color}22">
          <img
            class="card-photo"
            src="${plant.photo}"
            alt="${plant.name} in a pot"
            loading="lazy"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
          >
          <span class="card-art-fallback">${plantArt(plant)}</span>
        </div>
        <div class="card-body">
          <div class="card-top">
            <h3>${plant.name}</h3>
            <span class="status-badge ${isAvailable ? 'available' : 'reserved'}">
              ${isAvailable ? 'Available' : 'Reserved'}
            </span>
          </div>
          <p class="card-light">${plant.light}</p>
          <div class="card-tags">
            ${plant.tags.filter(Boolean).map((t) => `<span class="tag">${tagLabel(t)}</span>`).join('')}
          </div>
          <button class="card-action ${isAvailable ? 'reserve' : 'release'}" data-id="${plant.id}">
            ${isAvailable ? 'Reserve this plant' : 'Release reservation'}
          </button>
        </div>
      `;

      cardGrid.appendChild(card);
    });

    resultsCount.textContent = `${visible.length} plant${visible.length === 1 ? '' : 's'} on the shelf`;
    emptyState.hidden = visible.length !== 0;
  }

  /* ---- Interactions ---- */
  filterList.addEventListener('click', (e) => {
    const chip = e.target.closest('.filter-chip');
    if (!chip) return;

    filterList.querySelectorAll('.filter-chip').forEach((btn) => btn.classList.remove('is-active'));
    chip.classList.add('is-active');
    state.activeFilter = chip.dataset.filter;
    renderCards();
  });

  searchInput.addEventListener('input', (e) => {
    state.searchTerm = e.target.value;
    renderCards();
  });

  availableOnlyBox.addEventListener('change', (e) => {
    state.availableOnly = e.target.checked;
    renderCards();
  });

  cardGrid.addEventListener('click', (e) => {
    const button = e.target.closest('.card-action');
    if (!button) return;

    const plant = plants.find((p) => p.id === button.dataset.id);
    if (!plant) return;

    plant.status = plant.status === 'available' ? 'reserved' : 'available';
    liveRegion.textContent = `${plant.name} is now ${plant.status}.`;
    renderCards();
  });

  navToggle.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close mobile nav automatically once the viewport reaches tablet width
  const tabletQuery = window.matchMedia('(min-width: 768px)');
  tabletQuery.addEventListener('change', (e) => {
    if (e.matches) {
      primaryNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---- Init ---- */
  renderCards();
})();
