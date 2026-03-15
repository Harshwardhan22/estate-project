'use strict';

/* ============================================================
   LUXE ESTATES — listings.js
   Dynamic listings page: filters, sorting, rendering.
   Depends on: data.js (window.LuxeData), app.js (window.App)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  if (typeof LuxeData === 'undefined' || typeof App === 'undefined') return;

  const container       = document.getElementById('listings-container');
  const resultsCountEl  = document.getElementById('results-count');
  const sortSelect      = document.getElementById('sort-select');
  const priceMinInput   = document.querySelector('input[aria-label="Minimum price"]');
  const priceMaxInput   = document.querySelector('input[aria-label="Maximum price"]');
  const sqftMinInput    = document.getElementById('sqft-min-input');
  const sqftMaxInput    = document.getElementById('sqft-max-input');
  const bedsToggleGroup = document.getElementById('beds-toggle');
  const bathsToggleGroup= document.getElementById('baths-toggle');
  const clearBtn        = document.querySelector('.filter-clear');

  if (!container) return;

  let currentSort    = sortSelect?.value || 'newest';
  let currentResults = [];

  function parseCurrencyToNumber(val) {
    if (!val) return null;
    const num = parseInt(String(val).replace(/[^0-9]/g, ''), 10);
    return Number.isFinite(num) ? num : null;
  }

  function getActiveToggleValue(group, attr) {
    if (!group) return null;
    const active = group.querySelector('.toggle-btn.active');
    if (!active) return null;
    const raw = active.getAttribute(attr);
    if (!raw || raw === 'any') return null;
    const n = parseInt(raw, 10);
    return Number.isFinite(n) ? n : null;
  }

  function buildFilters() {
    const filters = {};

    // Property types (array)
    const typeLabels = document.querySelectorAll('.filter-checkbox[data-filter="type"]');
    const selectedTypes = [];
    typeLabels.forEach(label => {
      const cb = label.querySelector('input[type="checkbox"]');
      if (cb && cb.checked) {
        selectedTypes.push(label.dataset.value);
      }
    });
    if (selectedTypes.length) {
      filters.type = selectedTypes;
    }

    // Listing status (single or none/both)
    const statusLabels = document.querySelectorAll('.filter-checkbox[data-filter="status"]');
    const selectedStatuses = [];
    statusLabels.forEach(label => {
      const cb = label.querySelector('input[type="checkbox"]');
      if (cb && cb.checked) {
        selectedStatuses.push(label.dataset.value);
      }
    });
    if (selectedStatuses.length === 1) {
      filters.status = selectedStatuses[0];
    }

    // Price range
    const minPrice = parseCurrencyToNumber(priceMinInput?.value);
    const maxPrice = parseCurrencyToNumber(priceMaxInput?.value);
    if (minPrice != null) filters.minPrice = minPrice;
    if (maxPrice != null) filters.maxPrice = maxPrice;

    // Sqft range
    const minSqft = parseCurrencyToNumber(sqftMinInput?.value);
    const maxSqft = parseCurrencyToNumber(sqftMaxInput?.value);
    if (minSqft != null) filters.minSqft = minSqft;
    if (maxSqft != null) filters.maxSqft = maxSqft;

    // Bedrooms / Bathrooms
    const minBeds  = getActiveToggleValue(bedsToggleGroup, 'data-beds');
    const minBaths = getActiveToggleValue(bathsToggleGroup, 'data-baths');
    if (minBeds != null)  filters.minBeds  = minBeds;
    if (minBaths != null) filters.minBaths = minBaths;

    // Amenities
    const amenityChips = document.querySelectorAll('.amenity-chip.active[data-amenity]');
    const amenityFilters = {};
    amenityChips.forEach(chip => {
      const key = chip.dataset.amenity;
      if (key) amenityFilters[key] = true;
    });
    if (Object.keys(amenityFilters).length) {
      filters.amenities = amenityFilters;
    }

    return filters;
  }

  function applySortAndFilters() {
    const filters = buildFilters();
    let results   = LuxeData.Listings.search(filters, currentSort === 'sqft_desc' ? 'newest' : currentSort);

    // Custom sort: Sq Ft: Largest
    if (currentSort === 'sqft_desc') {
      results = results.slice().sort((a, b) => (b.sqft || 0) - (a.sqft || 0));
    }

    currentResults = results;
    renderListings();
    updateResultsCount();
  }

  function renderListings() {
    container.innerHTML = '';
    if (!currentResults.length) {
      const empty = document.createElement('p');
      empty.textContent = 'No properties match your filters. Try adjusting your criteria.';
      empty.style.fontSize = '.9rem';
      empty.style.color = '#76706A';
      container.appendChild(empty);
      return;
    }

    currentResults.forEach((listing, index) => {
      const card = App.renderPropertyCard(listing, {
        showFavoriteBtn: true,
        linkToDetail   : true,
        compact        : false,
      });
      if (!card) return;

      // Staggered reveal similar to static version
      const mod = index % 6;
      if (mod === 1) card.classList.add('reveal-delay-1');
      if (mod === 2) card.classList.add('reveal-delay-2');
      if (mod === 3) card.classList.add('reveal-delay-3');
      if (mod === 4) card.classList.add('reveal-delay-4');
      if (mod === 5) card.classList.add('reveal-delay-5');

      container.appendChild(card);

      if (typeof App.observeReveal === 'function') {
        App.observeReveal(card);
      }
    });
  }

  function updateResultsCount() {
    if (!resultsCountEl) return;
    const total = currentResults.length;
    const text = `Showing <strong>${total ? `1–${total}` : '0'}</strong> of <strong>${total}</strong> properties`;
    resultsCountEl.innerHTML = text;
  }

  // Event wiring
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      currentSort = sortSelect.value || 'newest';
      applySortAndFilters();
    });
  }

  // Type & status checkboxes
  document.querySelectorAll('.filter-checkbox input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', applySortAndFilters);
  });

  // Bed / bath toggles (visual handlers exist inline; we only recalc filters)
  [bedsToggleGroup, bathsToggleGroup].forEach(group => {
    if (!group) return;
    group.addEventListener('click', e => {
      const btn = e.target.closest('.toggle-btn');
      if (!btn) return;
      applySortAndFilters();
    });
  });

  // Amenity chips
  document.querySelectorAll('.amenity-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      applySortAndFilters();
    });
  });

  // Price and sqft inputs
  [priceMinInput, priceMaxInput, sqftMinInput, sqftMaxInput].forEach(input => {
    if (!input) return;
    input.addEventListener('change', applySortAndFilters);
    input.addEventListener('blur', applySortAndFilters);
  });

  // Clear all filters
  if (clearBtn) {
    clearBtn.addEventListener('click', e => {
      e.preventDefault();
      window.location.href = window.location.pathname; // reset query + UI
    });
  }

  // Initial load
  applySortAndFilters();
});

