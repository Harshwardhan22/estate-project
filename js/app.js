/* ============================================================
   LUXE ESTATES — app.js
   Global logic: header, nav, auth modal, scroll animations,
   toast notifications, role-based UI, page transitions.
   Depends on: data.js (window.LuxeData)
   ============================================================ */

'use strict';

/* ── Wait for DOM + data layer ── */
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});

/* ================================================================
   APP NAMESPACE
================================================================ */
const App = (() => {

  /* --------------------------------------------------------------
     CONSTANTS & STATE
  -------------------------------------------------------------- */
  const PAGES = {
    home    : 'index.html',
    listings: 'listings.html',
    property: 'property.html',
    dashboard: 'dashboard.html',
    agent   : 'agent-portal.html',
    admin   : 'admin.html',
  };

  /* Pages that require the header to start transparent
     (hero image is directly behind the header) */
  const TRANSPARENT_HEADER_PAGES = ['index.html', ''];

  let state = {
    mobileNavOpen : false,
    authModalOpen : false,
    authMode      : 'login',    // 'login' | 'register'
    scrolled      : false,
    currentPage   : '',
  };

  /* --------------------------------------------------------------
     INIT
  -------------------------------------------------------------- */
  function init() {
    state.currentPage = getCurrentPage();

    buildHeader();
    initStickyHeader();
    initMobileNav();
    initAuthModal();
    initScrollAnimations();
    initPageTransition();
    initSmoothScroll();
    initHeroSearch();
    initStatsCounter();
    initTestimonialCarousel();
    initFeaturedScroll();
    initFeaturedListings();
    updateNavForSession();
    checkRedirectGuard();

    console.info('[App] Initialised on:', state.currentPage);
  }

  /* --------------------------------------------------------------
     UTILITIES
  -------------------------------------------------------------- */
  function getCurrentPage() {
    const path = window.location.pathname;
    const file = path.split('/').pop() || 'index.html';
    return file;
  }

  function isHomePage() {
    return TRANSPARENT_HEADER_PAGES.includes(state.currentPage);
  }

  function $(sel, ctx = document) { return ctx.querySelector(sel); }
  function $$(sel, ctx = document) { return [...ctx.querySelectorAll(sel)]; }

  function qs(id) { return document.getElementById(id); }

  /* --------------------------------------------------------------
     HEADER BUILD
     Injects the site-wide header markup so every page is consistent
  -------------------------------------------------------------- */
  function buildHeader() {
    const placeholder = qs('site-header') || $('header[data-site-header]');
    const existing    = qs('site-header-el');
    if (existing || !document.body) return; // already built inline

    // Most pages will define <header id="site-header-el"> in HTML.
    // This function enriches/activates whatever is present.
    const header = $('header') || document.createElement('header');
    header.id = 'site-header-el';
    header.className = isHomePage()
      ? 'site-header site-header--transparent'
      : 'site-header site-header--light';

    // Build unread badge count for message icon
    refreshNotificationBadge();
  }

  /* --------------------------------------------------------------
     STICKY HEADER
  -------------------------------------------------------------- */
  function initStickyHeader() {
    const header = $('header');
    if (!header) return;

    const THRESHOLD = 60;

    function onScroll() {
      const scrolled = window.scrollY > THRESHOLD;

      if (scrolled !== state.scrolled) {
        state.scrolled = scrolled;

        if (isHomePage()) {
          header.classList.toggle('site-header--scrolled', scrolled);
          header.classList.toggle('site-header--transparent', !scrolled);
        }

        /* Compact logo text on scroll */
        const logoText = header.querySelector('.logo-eyebrow');
        if (logoText) logoText.style.opacity = scrolled ? '0' : '1';
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on load
  }

  /* --------------------------------------------------------------
     MOBILE NAV / HAMBURGER
  -------------------------------------------------------------- */
  function initMobileNav() {
    const hamburger = qs('hamburger-btn') || $('.hamburger');
    const mobileNav = qs('mobile-nav')    || $('.mobile-nav');
    const overlay   = qs('nav-overlay')   || $('.nav-overlay');

    if (!hamburger || !mobileNav) return;

    function toggleNav(force) {
      const open = typeof force === 'boolean' ? force : !state.mobileNavOpen;
      state.mobileNavOpen = open;

      hamburger.classList.toggle('open', open);
      mobileNav.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      hamburger.setAttribute('aria-expanded', open);

      if (overlay) overlay.classList.toggle('active', open);
    }

    hamburger.addEventListener('click', () => toggleNav());

    /* Close on overlay click */
    if (overlay) overlay.addEventListener('click', () => toggleNav(false));

    /* Close on mobile nav link click */
    $$('.mobile-nav-link', mobileNav).forEach(link => {
      link.addEventListener('click', () => toggleNav(false));
    });

    /* Close on Escape */
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (state.mobileNavOpen) toggleNav(false);
        if (state.authModalOpen) closeAuthModal();
      }
    });

    /* Expose for external use */
    App.toggleMobileNav = toggleNav;
  }

  /* --------------------------------------------------------------
     ACTIVE NAV LINK HIGHLIGHTING
  -------------------------------------------------------------- */
  function highlightActiveNav() {
    const page = state.currentPage;

    $$('.nav-link, .mobile-nav-link').forEach(link => {
      const href = link.getAttribute('href') || '';
      const isActive = href.includes(page) && page !== '';
      link.classList.toggle('active', isActive);
    });
  }

  /* --------------------------------------------------------------
     AUTH MODAL
  -------------------------------------------------------------- */
  function initAuthModal() {
    /* Grab modal elements — they live in every page's HTML */
    const overlay     = qs('auth-modal-overlay') || $('.auth-modal-overlay');
    const modal       = overlay ? $('.modal', overlay) : null;
    const closeBtn    = overlay ? $('.modal-close', overlay) : null;
    const loginTab    = qs('auth-tab-login')    || $('.auth-tab[data-tab="login"]');
    const registerTab = qs('auth-tab-register') || $('.auth-tab[data-tab="register"]');
    const loginForm   = qs('login-form');
    const registerForm= qs('register-form');

    /* Trigger buttons */
    $$('[data-auth-trigger], .btn-login, .btn-register, #btn-login, #btn-register').forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        const mode = btn.dataset.authTrigger || (btn.classList.contains('btn-register') ? 'register' : 'login');
        openAuthModal(mode);
      });
    });

    if (!overlay) return;

    /* Close handlers */
    if (closeBtn) closeBtn.addEventListener('click', closeAuthModal);
    overlay.addEventListener('click', e => {
      if (e.target === overlay) closeAuthModal();
    });

    /* Tab switching */
    if (loginTab) loginTab.addEventListener('click', () => switchAuthTab('login'));
    if (registerTab) registerTab.addEventListener('click', () => switchAuthTab('register'));

    /* Role selector */
    $$('.role-option', overlay).forEach(opt => {
      opt.addEventListener('click', () => {
        $$('.role-option', overlay).forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        const roleInput = qs('register-role') || $('[name="role"]', registerForm);
        if (roleInput) roleInput.value = opt.dataset.role;
      });
    });

    /* Login form submit */
    if (loginForm) {
      loginForm.addEventListener('submit', e => {
        e.preventDefault();
        handleLogin(loginForm, overlay);
      });
    }

    /* Register form submit */
    if (registerForm) {
      registerForm.addEventListener('submit', e => {
        e.preventDefault();
        handleRegister(registerForm, overlay);
      });
    }

    /* Logout buttons */
    $$('[data-logout], .btn-logout, #btn-logout').forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        handleLogout();
      });
    });
  }

  function openAuthModal(mode = 'login') {
    const overlay = qs('auth-modal-overlay') || $('.auth-modal-overlay');
    if (!overlay) return;

    state.authModalOpen = true;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    switchAuthTab(mode);

    /* Focus first input */
    setTimeout(() => {
      const firstInput = overlay.querySelector('input');
      if (firstInput) firstInput.focus();
    }, 320);
  }

  function closeAuthModal() {
    const overlay = qs('auth-modal-overlay') || $('.auth-modal-overlay');
    if (!overlay) return;

    state.authModalOpen = false;
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    clearFormErrors(overlay);
  }

  function switchAuthTab(mode) {
    state.authMode = mode;

    const loginTab    = $('.auth-tab[data-tab="login"]');
    const registerTab = $('.auth-tab[data-tab="register"]');
    const loginForm   = qs('login-form');
    const registerForm= qs('register-form');
    const loginPanel  = qs('login-panel');
    const registerPanel = qs('register-panel');

    if (loginTab)    loginTab.classList.toggle('active',    mode === 'login');
    if (registerTab) registerTab.classList.toggle('active', mode === 'register');
    if (loginForm)    loginForm.classList.toggle('hidden',   mode !== 'login');
    if (registerForm) registerForm.classList.toggle('hidden', mode !== 'register');
    if (loginPanel)    loginPanel.style.display    = mode === 'login'    ? '' : 'none';
    if (registerPanel) registerPanel.style.display = mode === 'register' ? '' : 'none';
  }

  /* --------------------------------------------------------------
     AUTHENTICATION HANDLERS
  -------------------------------------------------------------- */
  function handleLogin(form, overlay) {
    const email    = (form.querySelector('[name="email"]')    || form.querySelector('#login-email'))?.value.trim();
    const password = (form.querySelector('[name="password"]') || form.querySelector('#login-password'))?.value;
    const btn      = form.querySelector('button[type="submit"]');

    clearFormErrors(overlay || form);

    if (!email || !password) {
      showFormError(form, 'Please enter your email and password.');
      return;
    }

    setButtonLoading(btn, true);

    /* Simulate async delay */
    setTimeout(() => {
      const user = LuxeData.Users.authenticate(email, password);

      setButtonLoading(btn, false);

      if (!user) {
        showFormError(form, 'Invalid email or password. Please try again.');
        shakElement(form.querySelector('[name="password"], #login-password'));
        return;
      }

      LuxeData.Session.start(user);
      closeAuthModal();
      updateNavForSession();
      showToast('success', `Welcome back, ${user.firstName}!`, 'You are now signed in.');

      /* Role-based redirect */
      setTimeout(() => redirectForRole(user.role), 800);
    }, 600);
  }

  function handleRegister(form, overlay) {
    const firstName = form.querySelector('[name="firstName"], #reg-first-name')?.value.trim();
    const lastName  = form.querySelector('[name="lastName"],  #reg-last-name')?.value.trim();
    const email     = form.querySelector('[name="email"],     #reg-email')?.value.trim();
    const password  = form.querySelector('[name="password"],  #reg-password')?.value;
    const roleInput = form.querySelector('[name="role"],      #register-role');
    const role      = roleInput?.value || 'buyer';
    const btn       = form.querySelector('button[type="submit"]');

    clearFormErrors(overlay || form);

    /* Basic validation */
    if (!firstName || !lastName) {
      showFormError(form, 'Please enter your full name.'); return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFormError(form, 'Please enter a valid email address.'); return;
    }
    if (!password || password.length < 6) {
      showFormError(form, 'Password must be at least 6 characters.'); return;
    }

    setButtonLoading(btn, true);

    setTimeout(() => {
      const user = LuxeData.Users.register({ firstName, lastName, email, password, role });

      setButtonLoading(btn, false);

      if (!user) {
        showFormError(form, 'An account with that email already exists.');
        return;
      }

      LuxeData.Session.start(user);
      closeAuthModal();
      updateNavForSession();
      showToast('success', `Welcome to Luxe Estates, ${user.firstName}!`, 'Your account has been created.');

      setTimeout(() => redirectForRole(user.role), 800);
    }, 700);
  }

  function handleLogout() {
    const user = LuxeData.Session.getUser();
    LuxeData.Session.end();
    updateNavForSession();
    showToast('info', 'Signed out', 'You have been successfully signed out.');

    /* Always return to homepage on logout */
    setTimeout(() => {
      window.location.href = PAGES.home;
    }, 900);
  }

  /* --------------------------------------------------------------
     ROLE-BASED REDIRECT
  -------------------------------------------------------------- */
  function redirectForRole(role) {
    switch (role) {
      case 'admin': window.location.href = PAGES.admin;   break;
      case 'agent': window.location.href = PAGES.agent;   break;
      default:      window.location.href = PAGES.dashboard; break;
    }
  }

  /* --------------------------------------------------------------
     PAGE GUARD — redirect logged-in users away from wrong pages
  -------------------------------------------------------------- */
  function checkRedirectGuard() {
    const page    = state.currentPage;
    const session = LuxeData.Session.get();

    const guards = {
      [PAGES.dashboard]: ['buyer'],
      [PAGES.agent]    : ['agent'],
      [PAGES.admin]    : ['admin'],
    };

    const allowed = guards[page];
    if (!allowed) return; // page has no guard

    if (!session) {
      /* Not logged in — go home */
      showToast('warning', 'Sign in required', 'Please sign in to access that page.');
      setTimeout(() => { window.location.href = PAGES.home; }, 1200);
      return;
    }

    if (!allowed.includes(session.role)) {
      /* Wrong role */
      showToast('warning', 'Access denied', 'You do not have permission to view that page.');
      setTimeout(() => redirectForRole(session.role), 1200);
    }
  }

  /* --------------------------------------------------------------
     UPDATE NAV UI FOR CURRENT SESSION
  -------------------------------------------------------------- */
  function updateNavForSession() {
    const session = LuxeData.Session.get();
    const user    = session ? LuxeData.Users.getById(session.id) : null;

    /* Elements that show/hide based on auth state */
    $$('[data-show-logged-in]').forEach(el  => el.style.display = session ? '' : 'none');
    $$('[data-show-logged-out]').forEach(el => el.style.display = session ? 'none' : '');

    /* Role-specific visibility */
    $$('[data-show-role]').forEach(el => {
      const roles = el.dataset.showRole.split(',').map(r => r.trim());
      el.style.display = (session && roles.includes(session.role)) ? '' : 'none';
    });

    /* Avatar & name */
    if (session && user) {
      $$('.nav-user-name').forEach(el  => el.textContent = user.firstName);
      $$('.nav-user-avatar').forEach(el => {
        el.src = user.avatar || '';
        el.alt = `${user.firstName} ${user.lastName}`;
      });
      $$('.nav-user-role').forEach(el => {
        el.textContent = capitalise(user.role);
        el.className   = `nav-user-role badge badge-${roleBadgeColor(user.role)}`;
      });
    }

    /* Dashboard link routing */
    $$('[data-dashboard-link]').forEach(el => {
      if (!session) return;
      const href = session.role === 'admin' ? PAGES.admin
                 : session.role === 'agent' ? PAGES.agent
                 : PAGES.dashboard;
      el.setAttribute('href', href);
    });

    /* Notification badge */
    refreshNotificationBadge();

    /* Active nav link */
    highlightActiveNav();
  }

  function roleBadgeColor(role) {
    return role === 'admin' ? 'navy' : role === 'agent' ? 'gold' : 'white';
  }

  function capitalise(str) {
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
  }

  /* --------------------------------------------------------------
     NOTIFICATION BADGE (unread messages)
  -------------------------------------------------------------- */
  function refreshNotificationBadge() {
    const session = LuxeData.Session.get();
    const count   = session ? LuxeData.Messages.countUnread(session.id) : 0;

    $$('.notification-badge, .msg-badge').forEach(el => {
      el.textContent  = count > 9 ? '9+' : count;
      el.style.display = count > 0 ? '' : 'none';
    });

    /* Header icon dot */
    $$('.header-icon-btn .badge').forEach(dot => {
      dot.style.display = count > 0 ? '' : 'none';
    });
  }

  /* --------------------------------------------------------------
     SCROLL-REVEAL ANIMATIONS (Intersection Observer)
  -------------------------------------------------------------- */
  function initScrollAnimations() {
    if (!('IntersectionObserver' in window)) {
      /* Fallback: reveal everything immediately */
      $$('.reveal').forEach(el => el.classList.add('revealed'));
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold : 0.12,
      rootMargin: '0px 0px -48px 0px',
    });

    $$('.reveal').forEach(el => observer.observe(el));

    /* Re-run for dynamically injected content */
    App.observeReveal = el => observer.observe(el);
  }

  /* --------------------------------------------------------------
     PAGE ENTRANCE TRANSITION
  -------------------------------------------------------------- */
  function initPageTransition() {
    document.body.classList.add('page-transition');

    /* Outgoing transition on internal link clicks */
    $$(
      'a[href]:not([target="_blank"]):not([href^="#"]):not([href^="mailto"]):not([href^="tel"])'
    ).forEach(link => {
      const href = link.getAttribute('href');
      /* Only local pages */
      if (!href || href.startsWith('http') || href.startsWith('//')) return;

      link.addEventListener('click', e => {
        /* Let modified clicks through */
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 220ms ease';
        setTimeout(() => { window.location.href = href; }, 230);
      });
    });

    /* Fade in on load */
    document.body.style.opacity = '0';
    requestAnimationFrame(() => {
      document.body.style.transition = 'opacity 380ms ease';
      document.body.style.opacity    = '1';
    });
  }

  /* --------------------------------------------------------------
     SMOOTH SCROLL (for # anchor links)
  -------------------------------------------------------------- */
  function initSmoothScroll() {
    $$('a[href^="#"]').forEach(link => {
      link.addEventListener('click', e => {
        const targetId = link.getAttribute('href').slice(1);
        if (!targetId) return;
        const target = document.getElementById(targetId);
        if (!target) return;
        e.preventDefault();

        const headerH = parseInt(
          getComputedStyle(document.documentElement)
            .getPropertyValue('--header-height') || '74',
          10
        );

        const top = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  /* --------------------------------------------------------------
     HERO SEARCH FORM (index.html)
  -------------------------------------------------------------- */
  function initHeroSearch() {
    const form = qs('hero-search-form') || $('.hero-search form');
    if (!form) return;

    /* Tab switching (Buy / Rent / Sell) */
    $$('.search-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        $$('.search-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        /* Adjust price placeholder for rent vs buy */
        const priceSelect = form.querySelector('[name="price"], #search-price');
        if (priceSelect && tab.dataset.tab === 'rent') {
          /* swap price labels to monthly ranges */
          updatePriceOptions(priceSelect, 'rent');
        } else if (priceSelect) {
          updatePriceOptions(priceSelect, 'buy');
        }
      });
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      const params = buildSearchParams(form);
      window.location.href = `${PAGES.listings}?${params}`;
    });

    /* Also wire the standalone search button if present */
    const searchBtn = qs('hero-search-btn') || $('.search-btn');
    if (searchBtn && !searchBtn.closest('form')) {
      searchBtn.addEventListener('click', () => {
        const params = buildSearchParams(form);
        window.location.href = `${PAGES.listings}?${params}`;
      });
    }
  }

  function buildSearchParams(form) {
    const data = new FormData(form);
    const params = new URLSearchParams();

    const fieldMap = {
      location   : 'query',
      type       : 'type',
      price      : 'maxPrice',
      bedrooms   : 'minBeds',
    };

    for (const [key, value] of data.entries()) {
      if (value) params.set(fieldMap[key] || key, value);
    }

    /* Also read inputs that may not be in a FormData (non-name'd) */
    const locInput  = form.querySelector('[name="location"],  #search-location');
    const typeInput = form.querySelector('[name="type"],      #search-type');
    const priceInput= form.querySelector('[name="price"],     #search-price');
    const bedInput  = form.querySelector('[name="bedrooms"],  #search-beds');

    if (locInput?.value)   params.set('query',    locInput.value);
    if (typeInput?.value)  params.set('type',     typeInput.value);
    if (priceInput?.value) params.set('maxPrice', priceInput.value);
    if (bedInput?.value)   params.set('minBeds',  bedInput.value);

    /* Active tab (Buy/Rent) */
    const activeTab = $('.search-tab.active');
    if (activeTab?.dataset.tab === 'rent') params.set('status', 'For Rent');

    return params.toString();
  }

  function updatePriceOptions(select, mode) {
    const rentOptions = [
      { value: '',       label: 'Any price'      },
      { value: '1500',   label: 'Up to $1,500/mo' },
      { value: '2500',   label: 'Up to $2,500/mo' },
      { value: '4000',   label: 'Up to $4,000/mo' },
      { value: '6000',   label: 'Up to $6,000/mo' },
      { value: '10000',  label: 'Up to $10,000/mo' },
    ];
    const buyOptions = [
      { value: '',         label: 'Any price'       },
      { value: '500000',   label: 'Up to $500K'     },
      { value: '1000000',  label: 'Up to $1M'       },
      { value: '2000000',  label: 'Up to $2M'       },
      { value: '5000000',  label: 'Up to $5M'       },
      { value: '10000000', label: 'Up to $10M'      },
    ];
    const options = mode === 'rent' ? rentOptions : buyOptions;
    select.innerHTML = options.map(o =>
      `<option value="${o.value}">${o.label}</option>`
    ).join('');
  }

  /* --------------------------------------------------------------
     ANIMATED STATS COUNTER (index.html stats bar)
  -------------------------------------------------------------- */
  function initStatsCounter() {
    const statEls = $$('.stat-value[data-target]');
    if (!statEls.length) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.5 });

    statEls.forEach(el => observer.observe(el));
  }

  function animateCounter(el) {
    const target   = parseFloat(el.dataset.target);
    const suffix   = el.dataset.suffix || '';
    const prefix   = el.dataset.prefix || '';
    const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
    const duration = 1800;
    const start    = performance.now();

    function tick(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      /* Ease-out cubic */
      const eased    = 1 - Math.pow(1 - progress, 3);
      const current  = target * eased;

      el.textContent = prefix + (decimals
        ? current.toFixed(decimals)
        : formatStatNumber(Math.floor(current))
      ) + suffix;

      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = prefix + formatStatNumber(target) + suffix;
    }

    requestAnimationFrame(tick);
  }

  function formatStatNumber(n) {
    if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M';
    if (n >= 1_000)     return (n / 1_000).toFixed(n % 1000 === 0 ? 0 : 1) + 'K';
    return n.toLocaleString();
  }

  /* --------------------------------------------------------------
     TESTIMONIAL CAROUSEL (index.html)
  -------------------------------------------------------------- */
  function initTestimonialCarousel() {
    const carousel = qs('testimonial-carousel') || $('.testimonial-carousel');
    if (!carousel) return;

    const track  = carousel.querySelector('.testimonial-track');
    const dots   = $$('.carousel-dot', carousel);
    const prevBtn= carousel.querySelector('.carousel-btn-prev');
    const nextBtn= carousel.querySelector('.carousel-btn-next');
    const cards  = $$('.testimonial-card', carousel);
    const total  = cards.length;

    if (total === 0) return;

    let current   = 0;
    let autoTimer = null;

    function goTo(idx) {
      current = (idx + total) % total;
      if (track) track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    function startAuto() {
      autoTimer = setInterval(next, 5500);
    }

    function stopAuto() {
      clearInterval(autoTimer);
    }

    if (nextBtn) nextBtn.addEventListener('click', () => { stopAuto(); next(); startAuto(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { stopAuto(); prev(); startAuto(); });

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => { stopAuto(); goTo(i); startAuto(); });
    });

    /* Touch swipe */
    let touchStartX = 0;
    carousel.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    carousel.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) { stopAuto(); diff > 0 ? next() : prev(); startAuto(); }
    }, { passive: true });

    goTo(0);
    startAuto();
  }

  /* --------------------------------------------------------------
     FEATURED LISTINGS HORIZONTAL SCROLL (index.html)
  -------------------------------------------------------------- */
  function initFeaturedScroll() {
    const scroller  = qs('featured-scroll')  || $('.listings-scroll');
    const prevArrow = qs('scroll-prev')      || $('.scroll-arrow-prev');
    const nextArrow = qs('scroll-next')      || $('.scroll-arrow-next');

    if (!scroller) return;

    const SCROLL_AMOUNT = 360;

    if (prevArrow) {
      prevArrow.addEventListener('click', () => {
        scroller.scrollBy({ left: -SCROLL_AMOUNT, behavior: 'smooth' });
      });
    }

    if (nextArrow) {
      nextArrow.addEventListener('click', () => {
        scroller.scrollBy({ left: SCROLL_AMOUNT, behavior: 'smooth' });
      });
    }

    /* Arrow visibility */
    function updateArrows() {
      const atStart = scroller.scrollLeft <= 4;
      const atEnd   = scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 4;
      if (prevArrow) prevArrow.disabled = atStart;
      if (nextArrow) nextArrow.disabled = atEnd;
    }

    scroller.addEventListener('scroll', updateArrows, { passive: true });
    updateArrows();

    /* Drag-to-scroll */
    let isDown  = false;
    let startX  = 0;
    let scrollL = 0;

    scroller.addEventListener('mousedown', e => {
      isDown  = true;
      startX  = e.pageX - scroller.offsetLeft;
      scrollL = scroller.scrollLeft;
      scroller.style.cursor = 'grabbing';
    });

    scroller.addEventListener('mouseleave', () => { isDown = false; scroller.style.cursor = 'grab'; });
    scroller.addEventListener('mouseup',    () => { isDown = false; scroller.style.cursor = 'grab'; });

    scroller.addEventListener('mousemove', e => {
      if (!isDown) return;
      e.preventDefault();
      const x    = e.pageX - scroller.offsetLeft;
      const walk = (x - startX) * 1.4;
      scroller.scrollLeft = scrollL - walk;
    });
  }

  /* --------------------------------------------------------------
     FEATURED LISTINGS (index.html)
     Render first 3 listings into the featured grid.
  -------------------------------------------------------------- */
  function initFeaturedListings() {
    const container = document.getElementById('featured-listings-container');
    if (!container || typeof LuxeData === 'undefined') return;

    const listings = LuxeData.Listings.getAll().slice(0, 3);
    if (!listings.length) return;

    listings.forEach((listing, index) => {
      const card = renderPropertyCard(listing, {
        showFavoriteBtn: true,
        linkToDetail   : true,
        compact        : false,
      });

      if (!card) return;

      // Preserve staggered reveal timing similar to static markup
      if (index === 1) card.classList.add('reveal-delay-2');
      if (index === 2) card.classList.add('reveal-delay-3');

      container.appendChild(card);

      // Ensure scroll-reveal observer picks up dynamically added cards
      if (typeof App.observeReveal === 'function') {
        App.observeReveal(card);
      }
    });
  }

  /* --------------------------------------------------------------
     TOAST NOTIFICATIONS
  -------------------------------------------------------------- */
  let toastContainer = null;

  function getToastContainer() {
    if (!toastContainer) {
      toastContainer = qs('toast-container') || $('.toast-container');
      if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
      }
    }
    return toastContainer;
  }

  /**
   * Show a toast notification.
   * @param {'success'|'error'|'info'|'warning'} type
   * @param {string} title
   * @param {string} [message]
   * @param {number} [duration=4000]
   */
  function showToast(type = 'info', title = '', message = '', duration = 4000) {
    const container = getToastContainer();

    const icons = {
      success : '✓',
      error   : '✕',
      info    : 'ℹ',
      warning : '⚠',
    };

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
      <div class="toast-icon">${icons[type] || icons.info}</div>
      <div class="toast-body">
        <div class="toast-title">${escapeHtml(title)}</div>
        ${message ? `<div class="toast-message">${escapeHtml(message)}</div>` : ''}
      </div>
      <button class="toast-close" aria-label="Dismiss" style="
        background:none;border:none;cursor:pointer;
        color:var(--grey-400);font-size:16px;padding:0 0 0 8px;
        line-height:1;flex-shrink:0;">✕</button>
    `;

    container.appendChild(toast);

    /* Dismiss on close button */
    toast.querySelector('.toast-close').addEventListener('click', () => dismissToast(toast));

    /* Auto-dismiss */
    const timer = setTimeout(() => dismissToast(toast), duration);

    /* Pause on hover */
    toast.addEventListener('mouseenter', () => clearTimeout(timer));
    toast.addEventListener('mouseleave', () => setTimeout(() => dismissToast(toast), 1500));
  }

  function dismissToast(toast) {
    if (!toast || toast.classList.contains('dismissing')) return;
    toast.classList.add('dismissing');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
    /* Fallback removal */
    setTimeout(() => toast.remove(), 500);
  }

  /* --------------------------------------------------------------
     FORM UTILITIES
  -------------------------------------------------------------- */
  function showFormError(form, message) {
    let errEl = form.querySelector('.form-error');
    if (!errEl) {
      errEl = document.createElement('div');
      errEl.className = 'form-error';
      errEl.style.cssText = `
        color: var(--error); background: var(--error-light);
        border-radius: var(--radius-md); padding: 0.65rem 1rem;
        font-size: var(--text-sm); margin-bottom: var(--space-4);
        border-left: 3px solid var(--error); animation: fadeUp 0.2s ease;
      `;
      form.insertBefore(errEl, form.firstElementChild);
    }
    errEl.textContent = message;
    errEl.style.display = '';
  }

  function clearFormErrors(container) {
    $$(`.form-error`, container).forEach(el => el.remove());
    $$('.input-error', container).forEach(el => el.classList.remove('input-error'));
  }

  function setButtonLoading(btn, loading) {
    if (!btn) return;
    if (loading) {
      btn.dataset.originalText = btn.innerHTML;
      btn.innerHTML  = `<span class="loader"></span> Please wait…`;
      btn.disabled   = true;
    } else {
      btn.innerHTML  = btn.dataset.originalText || btn.innerHTML;
      btn.disabled   = false;
    }
  }

  function shakElement(el) {
    if (!el) return;
    el.style.animation = 'none';
    void el.offsetHeight; // reflow
    el.style.animation = 'shake 0.4s ease';
    el.addEventListener('animationend', () => { el.style.animation = ''; }, { once: true });
  }

  /* Add shake keyframe dynamically if not in stylesheet */
  (function injectShakeKeyframe() {
    if (document.getElementById('shake-style')) return;
    const style = document.createElement('style');
    style.id    = 'shake-style';
    style.textContent = `
      @keyframes shake {
        0%,100% { transform: translateX(0); }
        20%,60% { transform: translateX(-6px); }
        40%,80% { transform: translateX(6px); }
      }
    `;
    document.head.appendChild(style);
  })();

  /* --------------------------------------------------------------
     FAVOURITE BUTTON HANDLER (global delegated)
  -------------------------------------------------------------- */
  function initFavoriteButtons() {
    document.addEventListener('click', e => {
      const btn = e.target.closest('.btn-favorite');
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();

      const session = LuxeData.Session.get();
      if (!session) {
        showToast('info', 'Sign in required', 'Please sign in to save listings.');
        openAuthModal('login');
        return;
      }

      const listingId = btn.dataset.listingId;
      if (!listingId) return;

      const isFaved = LuxeData.Favorites.toggle(session.id, listingId);

      btn.classList.toggle('active', isFaved);
      btn.classList.add('animate-heartbeat');
      btn.addEventListener('animationend', () => btn.classList.remove('animate-heartbeat'), { once: true });

      /* Update SVG fill */
      const icon = btn.querySelector('svg, .heart-icon');
      if (icon) icon.style.fill = isFaved ? 'var(--error)' : 'none';

      showToast(
        isFaved ? 'success' : 'info',
        isFaved ? 'Saved to favourites' : 'Removed from favourites',
        isFaved ? 'You can view saved listings in your dashboard.' : ''
      );
    });
  }

  /* --------------------------------------------------------------
     LIGHTBOX (for property gallery — initialised by property.js
     but the overlay logic lives here)
  -------------------------------------------------------------- */
  let lightboxEl = null;

  function initLightbox() {
    lightboxEl = qs('lightbox') || createLightbox();
    return lightboxEl;
  }

  function createLightbox() {
    const lb = document.createElement('div');
    lb.id    = 'lightbox';
    lb.style.cssText = `
      position:fixed;inset:0;background:rgba(10,22,40,0.95);
      display:flex;align-items:center;justify-content:center;
      z-index:5000;opacity:0;pointer-events:none;
      transition:opacity 0.3s ease;
    `;
    lb.innerHTML = `
      <button id="lb-close" aria-label="Close" style="
        position:absolute;top:1.5rem;right:1.5rem;width:44px;height:44px;
        background:rgba(255,255,255,0.12);border:none;border-radius:50%;
        color:#fff;font-size:22px;cursor:pointer;display:flex;
        align-items:center;justify-content:center;">✕</button>
      <button id="lb-prev" aria-label="Previous" style="
        position:absolute;left:1.5rem;top:50%;transform:translateY(-50%);
        width:48px;height:48px;background:rgba(255,255,255,0.12);border:none;
        border-radius:50%;color:#fff;font-size:22px;cursor:pointer;">‹</button>
      <img id="lb-img" style="max-width:90vw;max-height:85vh;
        border-radius:8px;object-fit:contain;user-select:none;" alt="">
      <button id="lb-next" aria-label="Next" style="
        position:absolute;right:1.5rem;top:50%;transform:translateY(-50%);
        width:48px;height:48px;background:rgba(255,255,255,0.12);border:none;
        border-radius:50%;color:#fff;font-size:22px;cursor:pointer;">›</button>
      <div id="lb-counter" style="
        position:absolute;bottom:1.5rem;left:50%;transform:translateX(-50%);
        color:rgba(255,255,255,0.6);font-size:0.875rem;"></div>
    `;
    document.body.appendChild(lb);

    lb.querySelector('#lb-close').addEventListener('click', closeLightbox);
    lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });

    return lb;
  }

  function openLightbox(images, startIndex = 0) {
    const lb  = lightboxEl || initLightbox();
    const img = lb.querySelector('#lb-img');
    const ctr = lb.querySelector('#lb-counter');
    let current = startIndex;

    function show(idx) {
      current = (idx + images.length) % images.length;
      img.src = images[current];
      if (ctr) ctr.textContent = `${current + 1} / ${images.length}`;
    }

    lb.querySelector('#lb-prev')?.addEventListener('click', () => show(current - 1));
    lb.querySelector('#lb-next')?.addEventListener('click', () => show(current + 1));

    /* Keyboard navigation */
    const onKey = e => {
      if (e.key === 'ArrowLeft')  show(current - 1);
      if (e.key === 'ArrowRight') show(current + 1);
      if (e.key === 'Escape')     closeLightbox();
    };
    document.addEventListener('keydown', onKey);
    lb._removeKeyHandler = () => document.removeEventListener('keydown', onKey);

    show(startIndex);
    lb.style.pointerEvents = 'all';
    lb.style.opacity       = '1';
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightboxEl) return;
    lightboxEl.style.opacity       = '0';
    lightboxEl.style.pointerEvents = 'none';
    document.body.style.overflow   = '';
    if (lightboxEl._removeKeyHandler) lightboxEl._removeKeyHandler();
  }

  /* --------------------------------------------------------------
     PROPERTY CARD RENDERER
     Central factory so all pages render cards identically.
  -------------------------------------------------------------- */
  function renderPropertyCard(listing, opts = {}) {
    const {
      showFavoriteBtn = true,
      linkToDetail    = true,
      compact         = false,
    } = opts;

    const session  = LuxeData.Session.get();
    const isFaved  = session
      ? LuxeData.Favorites.isFavorited(session.id, listing.id)
      : false;

    const agent    = LuxeData.Users.getById(listing.agentId);
    const price    = LuxeData.utils.formatPrice(listing.price, listing.status);
    const timeStr  = LuxeData.utils.timeAgo(listing.listedDate);
    const detailUrl= `property.html?id=${listing.id}`;
    const imgSrc   = listing.images?.[0] || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80';

    const statusBadge = listing.status === 'For Rent'
      ? `<span class="badge badge-navy">For Rent</span>`
      : `<span class="badge badge-gold">For Sale</span>`;

    const typeBadge = `<span class="badge badge-glass">${escapeHtml(listing.type)}</span>`;

    const favBtn = showFavoriteBtn ? `
      <button class="btn-favorite${isFaved ? ' active' : ''}"
              data-listing-id="${listing.id}"
              aria-label="${isFaved ? 'Remove from favourites' : 'Save to favourites'}"
              title="${isFaved ? 'Remove from favourites' : 'Save'}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="${isFaved ? 'var(--error)' : 'none'}"
             stroke="${isFaved ? 'var(--error)' : 'currentColor'}" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </button>
    ` : '';

    const cardInner = `
      <div class="card-image">
        <img src="${escapeHtml(imgSrc)}"
             alt="${escapeHtml(listing.title)}"
             loading="lazy">
        <div class="card-image-overlay"></div>
        <div class="card-badges">
          ${statusBadge}
          ${typeBadge}
        </div>
        ${favBtn}
      </div>
      <div class="card-body">
        <div class="card-price">
          ${escapeHtml(price)}
          ${listing.status === 'For Rent' ? '<span class="card-price-note">per month</span>' : ''}
        </div>
        <div class="card-title">${escapeHtml(listing.title)}</div>
        <div class="card-location">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          ${escapeHtml(listing.neighbourhood)}, ${escapeHtml(listing.city)}
        </div>
        <div class="card-stats">
          <div class="card-stat">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
            <strong>${listing.beds > 0 ? listing.beds : 'Studio'}</strong>
            ${listing.beds > 0 ? 'Bed' + (listing.beds !== 1 ? 's' : '') : ''}
          </div>
          <div class="card-stat">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="2">
              <path d="M4 12h16M4 12a8 8 0 0 0 16 0M4 12V8a4 4 0 0 1 8 0M20 12v1a8 8 0 0 1-16 0v-1"/>
            </svg>
            <strong>${listing.baths}</strong> Bath${listing.baths !== 1 ? 's' : ''}
          </div>
          <div class="card-stat">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <path d="M3 9h18M9 21V9"/>
            </svg>
            <strong>${LuxeData.utils.formatNumber(listing.sqft)}</strong> sqft
          </div>
        </div>
      </div>
      ${agent ? `
      <div class="card-footer">
        <div class="card-agent">
          <img src="${escapeHtml(agent.avatar || '')}"
               alt="${escapeHtml(agent.firstName)}"
               class="card-agent-avatar"
               loading="lazy">
          <span>${escapeHtml(agent.firstName + ' ' + agent.lastName)}</span>
        </div>
        <span style="font-size:var(--text-xs);color:var(--grey-400);">${timeStr}</span>
      </div>` : ''}
    `;

    if (linkToDetail) {
      const a = document.createElement('a');
      a.href      = detailUrl;
      a.className = `property-card reveal${compact ? ' property-card--compact' : ''}`;
      a.setAttribute('aria-label', `View ${listing.title}`);
      a.innerHTML = cardInner;
      return a;
    } else {
      const div = document.createElement('div');
      div.className = `property-card reveal${compact ? ' property-card--compact' : ''}`;
      div.innerHTML = cardInner;
      return div;
    }
  }

  /* --------------------------------------------------------------
     SECURITY HELPER
  -------------------------------------------------------------- */
  function escapeHtml(str) {
    if (typeof str !== 'string') return str ?? '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  /* --------------------------------------------------------------
     GENERIC MODAL HELPER (used across pages)
  -------------------------------------------------------------- */
  function openModal(modalId) {
    const overlay = qs(modalId) || $(`.${modalId}`);
    if (!overlay) return;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';

    /* Close on backdrop click */
    overlay.addEventListener('click', e => {
      if (e.target === overlay) closeModal(modalId);
    }, { once: true });

    /* Close button */
    overlay.querySelector('.modal-close')
      ?.addEventListener('click', () => closeModal(modalId), { once: true });
  }

  function closeModal(modalId) {
    const overlay = qs(modalId) || $(`.${modalId}`);
    if (!overlay) return;
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* --------------------------------------------------------------
     IMAGE PREVIEW (for listing submission forms)
  -------------------------------------------------------------- */
  function initImagePreviews() {
    $$('input[type="file"][data-preview]').forEach(input => {
      const previewContainer = qs(input.dataset.preview) || $(`.${input.dataset.preview}`);
      if (!previewContainer) return;

      input.addEventListener('change', () => {
        previewContainer.innerHTML = '';
        [...input.files].slice(0, 8).forEach(file => {
          if (!file.type.startsWith('image/')) return;
          const reader = new FileReader();
          reader.onload = e => {
            const img = document.createElement('img');
            img.src       = e.target.result;
            img.className = 'preview-thumb';
            img.style.cssText = `
              width:80px;height:80px;object-fit:cover;border-radius:6px;
              border:2px solid var(--grey-200);
            `;
            previewContainer.appendChild(img);
          };
          reader.readAsDataURL(file);
        });
      });
    });
  }

  /* --------------------------------------------------------------
     GLOBAL DELEGATED EVENTS
  -------------------------------------------------------------- */
  function initGlobalEvents() {
    initFavoriteButtons();
    initImagePreviews();

    /* Tabs (generic) */
    document.addEventListener('click', e => {
      const tabBtn = e.target.closest('.tab-btn[data-tab]');
      if (!tabBtn) return;
      const group = tabBtn.closest('[data-tab-group]') || tabBtn.closest('.tabs-nav')?.parentElement;
      if (!group) return;

      const target = tabBtn.dataset.tab;
      group.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === target));
      group.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === target || p.dataset.panel === target));
    });
  }

  /* --------------------------------------------------------------
     PUBLIC API
  -------------------------------------------------------------- */
  return {
    init,

    /* Auth */
    openAuthModal,
    closeAuthModal,
    switchAuthTab,
    handleLogout,
    updateNavForSession,

    /* UI */
    showToast,
    dismissToast,
    openModal,
    closeModal,
    openLightbox,
    closeLightbox,
    initLightbox,

    /* Factories */
    renderPropertyCard,

    /* Utilities */
    escapeHtml,
    formatStatNumber,
    highlightActiveNav,
    refreshNotificationBadge,
    initScrollAnimations,
    initGlobalEvents,
    animateCounter,

    /* State access */
    getState : () => ({ ...state }),
    getPage  : () => state.currentPage,
  };

})();

/* ── Expose globally ── */
window.App = App;

/* ── Global delegated events (runs after init) ── */
document.addEventListener('DOMContentLoaded', () => {
  App.initGlobalEvents();
});