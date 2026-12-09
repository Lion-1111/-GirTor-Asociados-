/* =====================================================
   GIRTOR & ASOCIADOS — INTERACTIVIDAD MULTI-PÁGINA
===================================================== */

/* ── Splash Intro Screen (Animación original GR + retardo exacto + muestra hero al salir) ── */
(function () {
  const splash = document.getElementById('splash');
  const sheen = document.getElementById('logo-sheen');
  const waFloat = document.getElementById('wa-float');
  const phoneFloat = document.getElementById('phone-float');
  const hero = document.getElementById('hero');

  function showWaButton() {
    if (waFloat) waFloat.classList.add('show');
    if (phoneFloat) phoneFloat.classList.add('show');
  }

  function revealHero() {
    if (hero) hero.classList.add('hero-ready');
  }

  if (!splash) {
    // En páginas internas, WhatsApp visible de inmediato
    showWaButton();
    revealHero();
    return;
  }

  function hideSplash() {
    splash.classList.add('hide');
    showWaButton();
    revealHero();
    setTimeout(() => {
      splash.style.display = 'none';
    }, 800);
  }

  // Solo omitir splash si el enlace apunta directamente a una sección inferior (no #hero)
  const hash = window.location.hash;
  if (hash && hash.length > 1 && hash !== '#hero') {
    splash.style.display = 'none';
    showWaButton();
    revealHero();
    return;
  }

  if (sheen) {
    setTimeout(() => { sheen.classList.add('sheen-go'); }, 2200);
  }
  setTimeout(hideSplash, 3300);
  splash.addEventListener('click', hideSplash);
})();

/* ── Navbar Scroll & Mobile Hamburger Drawer (Estilo Mijares) ── */
(function () {
  const nav = document.getElementById('nav');
  const hamburger = document.getElementById('navHamburger');
  const drawer = document.getElementById('mobileDrawer');
  const practiceToggle = document.getElementById('drawerPracticeToggle');
  const drawerAccordion = document.getElementById('drawerAccordion');

  if (nav && !nav.classList.contains('nav-solid')) {
    const toggleScroll = () => nav.classList.toggle('scrolled', window.scrollY > 50);
    window.addEventListener('scroll', toggleScroll, { passive: true });
    toggleScroll();
  }

  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add('active');
    if (hamburger) {
      hamburger.classList.add('active');
      hamburger.setAttribute('aria-expanded', 'true');
    }
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open');
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('active');
    if (hamburger) {
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    }
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
    if (drawerAccordion) {
      drawerAccordion.classList.remove('open');
      if (practiceToggle) practiceToggle.setAttribute('aria-expanded', 'false');
    }
  }

  if (hamburger && drawer) {
    hamburger.addEventListener('click', () => {
      drawer.classList.contains('active') ? closeDrawer() : openDrawer();
    });
  }

  // Acordeón de Áreas de Práctica en el Menú Móvil
  if (practiceToggle && drawerAccordion) {
    practiceToggle.addEventListener('click', (e) => {
      e.preventDefault();
      const isOpen = drawerAccordion.classList.toggle('open');
      practiceToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });

  window.closeDrawer = closeDrawer;
  window.openDrawer = openDrawer;
})();

/* ── Scroll Reveal ── */
(function () {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('in-view'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  els.forEach((el) => io.observe(el));
})();

/* ── Pre-seleccionar materia en contacto.html si viene por URL (?area=Penal) ── */
(function () {
  const select = document.getElementById('formArea');
  if (!select) return;
  const params = new URLSearchParams(window.location.search);
  const area = params.get('area');
  if (area) {
    select.value = area;
  }
})();

/* ── Botones flotantes: teléfono + WhatsApp directo (sin menú) ── */

/* ── Formulario de Contacto -> Envío directo a la línea WhatsApp elegida ── */
function handleForm(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('.form-submit');
  const nombre = document.getElementById('formName')?.value.trim() || '';
  const contacto = document.getElementById('formPhone')?.value.trim() || '';
  const area = document.getElementById('formArea')?.value || 'General';
  const targetPhone = document.getElementById('formTarget')?.value || '525616878494';
  const caso = document.getElementById('formCase')?.value.trim() || '';

  const acceptBox = document.getElementById('formAccept');
  if (acceptBox && !acceptBox.checked) {
    acceptBox.focus();
    return;
  }

  const i18n = window.GirTorI18n;
  const isEn = i18n && i18n.getLang() === 'en';
  const t = function (key, fallback) { return i18n ? i18n.t(key, fallback) : fallback; };

  const originalText = btn.textContent;
  btn.textContent = t('form.sending', 'Generando solicitud…');
  btn.disabled = true;

  const msg = isEn
    ? `*LEGAL CONSULTATION REQUEST*%0A%0A` +
      `👤 *Name:* ${encodeURIComponent(nombre)}%0A` +
      `📞 *Contact:* ${encodeURIComponent(contacto)}%0A` +
      `⚖️ *Matter:* ${encodeURIComponent(area)}%0A` +
      `📝 *Summary:* ${encodeURIComponent(caso || 'I would like to request legal assistance.')}`
    : `*SOLICITUD DE CONSULTA JURÍDICA*%0A%0A` +
      `👤 *Nombre:* ${encodeURIComponent(nombre)}%0A` +
      `📞 *Contacto:* ${encodeURIComponent(contacto)}%0A` +
      `⚖️ *Materia:* ${encodeURIComponent(area)}%0A` +
      `📝 *Síntesis:* ${encodeURIComponent(caso || 'Deseo solicitar atención jurídica.')}`;

  setTimeout(() => {
    btn.textContent = t('form.opening', '✓ Abriendo WhatsApp…');
    window.open(`https://wa.me/${targetPhone}?text=${msg}`, '_blank', 'noopener');
    setTimeout(() => {
      btn.textContent = originalText;
      btn.disabled = false;
      form.reset();
    }, 2800);
  }, 600);
}
window.handleForm = handleForm;

/* ── Hero Carousel Sincronizado (4 Fotos + 4 Mensajes + 4 Barritas Interactivas) ── */
(function () {
  const hero = document.getElementById('hero');
  const slides = document.querySelectorAll('.hero-slide');
  const syncItems = document.querySelectorAll('.hero-sync-item');
  const bars = document.querySelectorAll('.hero-bar');
  const counterEl = document.getElementById('heroSlideCounter');
  if (slides.length < 2) return;

  function hydrateDeferredSlides() {
    slides.forEach((slide) => {
      const img = slide.querySelector('.hero-slide-img[data-bg]');
      if (img && !img.style.backgroundImage) {
        img.style.backgroundImage = `url('${img.getAttribute('data-bg')}')`;
        img.removeAttribute('data-bg');
      }
    });
  }

  if (document.readyState === 'complete') {
    setTimeout(hydrateDeferredSlides, 600);
  } else {
    window.addEventListener('load', () => setTimeout(hydrateDeferredSlides, 600), { once: true });
  }

  let currentIndex = 0;
  let isPaused = false;
  let timerId = null;
  const INTERVAL_MS = 4000;

  function updateSlide(index) {
    hydrateDeferredSlides();
    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => slide.classList.toggle('active', i === currentIndex));

    syncItems.forEach((item, i) => {
      item.classList.toggle('active', i === currentIndex);
    });

    bars.forEach((bar, i) => {
      const isActive = i === currentIndex;
      bar.classList.remove('active');
      bar.setAttribute('aria-selected', isActive ? 'true' : 'false');
      if (isActive) {
        void bar.offsetWidth;
        bar.classList.add('active');
      }
    });

    if (counterEl) {
      counterEl.textContent = `0${currentIndex + 1} / 0${slides.length}`;
    }
  }

  function startTimer() {
    clearInterval(timerId);
    timerId = setInterval(() => {
      if (!isPaused && (!hero || hero.classList.contains('hero-ready'))) {
        updateSlide(currentIndex + 1);
      }
    }, INTERVAL_MS);
  }

  bars.forEach((bar) => {
    bar.addEventListener('click', () => {
      const target = Number(bar.getAttribute('data-slide'));
      if (!Number.isNaN(target)) {
        updateSlide(target);
        startTimer();
      }
    });
  });

  if (hero) {
    hero.addEventListener('mouseenter', () => {
      isPaused = true;
      hero.classList.add('hero-paused');
    });
    hero.addEventListener('mouseleave', () => {
      isPaused = false;
      hero.classList.remove('hero-paused');
    });

    // Deslizar (swipe) en móvil entre las 4 diapositivas
    let touchStartX = 0;
    let touchStartY = 0;
    hero.addEventListener('touchstart', (e) => {
      if (e.changedTouches && e.changedTouches.length) {
        touchStartX = e.changedTouches[0].clientX;
        touchStartY = e.changedTouches[0].clientY;
      }
    }, { passive: true });
    hero.addEventListener('touchend', (e) => {
      if (!e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        updateSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
        startTimer();
      }
    }, { passive: true });

    // Reinicia barra 01 cuando termina el splash y aparece el Hero
    if (!hero.classList.contains('hero-ready') && 'MutationObserver' in window) {
      const mo = new MutationObserver(() => {
        if (hero.classList.contains('hero-ready')) {
          updateSlide(0);
          startTimer();
          mo.disconnect();
        }
      });
      mo.observe(hero, { attributes: true, attributeFilter: ['class'] });
    }
  }

  startTimer();
})();

/* ── ScrollPortraitWall Animation & Grid Generation ── */
(function () {
  const photos = [
    { nk: 'spw.p1.name', rk: 'spw.p1.role', name: 'Sala de Juntas', role: 'Santa Fe, Ciudad de México', src: 'assets/fto1.jpeg' },
    { nk: 'spw.p2.name', rk: 'spw.p2.role', name: 'Defensa Corporativa', role: 'Estrategia Jurídica', src: 'assets/fto.2.jpeg' },
    { nk: 'spw.p3.name', rk: 'spw.p3.role', name: 'Espacios de Análisis', role: 'Atención Personalizada', src: 'assets/fto3.jpeg' },
    { nk: 'spw.p4.name', rk: 'spw.p4.role', name: 'Consultoría Especializada', role: 'Rigor Técnico', src: 'assets/fto5.jpeg' },
    { nk: 'spw.p5.name', rk: 'spw.p5.role', name: 'Alcance Nacional', role: 'República Mexicana', src: 'assets/fto6.jpeg' },
    { nk: 'spw.p6.name', rk: 'spw.p6.role', name: 'Sede Corporativa', role: 'Park Plaza Santa Fe', src: 'assets/fto7.jpeg' },
    { nk: 'spw.p7.name', rk: 'spw.p7.role', name: 'Área Operativa', role: 'Atención Jurídica', src: 'assets/fto9.jpeg' },
    { nk: 'spw.p8.name', rk: 'spw.p8.role', name: 'Despacho Privado', role: 'Asesoría Confidencial', src: 'assets/fto10.jpeg' },
    { nk: 'spw.p9.name', rk: 'spw.p9.role', name: 'Torre Corporativa', role: 'Lomas de Santa Fe', src: 'assets/fto8.jpeg' }
  ];

  const gridContainer = document.getElementById('spwGrid');
  if (!gridContainer) return;

  function getResponsiveColumns() {
    return window.innerWidth >= 720 ? 3 : 2;
  }

  function buildLayout(count, cols) {
    const rows = [];
    for (let i = 0; i < count; i += cols) {
      const row = [];
      for (let j = 0; j < cols && i + j < count; j++) {
        row.push(i + j);
      }
      rows.push(row);
    }
    return rows;
  }

  let currentCols = 0;

  function renderGrid() {
    const cols = getResponsiveColumns();
    if (cols === currentCols) return;
    currentCols = cols;

    const layout = buildLayout(photos.length, cols);
    gridContainer.innerHTML = '';

    layout.forEach((rowIndices) => {
      const rowDiv = document.createElement('div');
      rowDiv.className = 'spw-row';
      const isSingleWide = rowIndices.length === 1 && cols > 1;

      rowIndices.forEach((photoIdx, ci) => {
        const cellDiv = document.createElement('div');
        cellDiv.className = 'spw-cell' + (isSingleWide ? ' spw-cell--wide' : '');

        const p = photos[photoIdx];
        const i18n = window.GirTorI18n;
        const pName = i18n ? i18n.t(p.nk, p.name) : p.name;
        const pRole = i18n ? i18n.t(p.rk, p.role) : p.role;
        const origin = isSingleWide ? 'center center' : (ci < cols / 2 ? 'right bottom' : 'left bottom');

        cellDiv.innerHTML = `
          <div class="spw-item" style="transform-origin: ${origin}; transform: scale(0.92);">
            <img src="${p.src}" alt="${pName}" class="spw-img" loading="lazy" decoding="async" />
            <div class="spw-caption">
              <span class="spw-name">${pName}</span>
              <span class="spw-role">${pRole}</span>
            </div>
          </div>
        `;
        rowDiv.appendChild(cellDiv);
      });

      gridContainer.appendChild(rowDiv);
    });

    initAnimation();
  }

  function initAnimation() {
    const hint = document.getElementById('spwHint');
    const root = document.getElementById('portrait-wall');
    const items = document.querySelectorAll('.spw-item');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce) {
      items.forEach((el) => { el.style.transform = 'scale(1)'; });
      return;
    }

    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);

      if (hint && root) {
        gsap.to(hint, {
          autoAlpha: 0,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top top', end: '+=30%', scrub: true }
        });
      }

      items.forEach((el) => {
        gsap.timeline({
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true }
        })
          .fromTo(el, { scale: 0.88, autoAlpha: 0.82 }, { scale: 1, autoAlpha: 1, ease: 'power2.out', duration: 0.5 })
          .to(el, { scale: 0.88, autoAlpha: 0.82, ease: 'power2.in', duration: 0.5 });
      });

      window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    } else {
      function onNativeScroll() {
        const vh = window.innerHeight;
        if (hint && root) {
          const rRect = root.getBoundingClientRect();
          hint.style.opacity = rRect.top < 0 ? Math.max(0.2, 1 + rRect.top / (vh * 0.4)) : '1';
        }
        items.forEach((el) => {
          const rect = el.getBoundingClientRect();
          const center = rect.top + rect.height / 2;
          const progress = center / vh;
          const dist = Math.abs(progress - 0.5) * 2;
          const factor = Math.max(0, Math.min(1, 1 - Math.pow(dist, 1.8)));
          const scale = 0.88 + 0.12 * factor;
          el.style.transform = `scale(${scale.toFixed(3)})`;
        });
      }
      window.addEventListener('scroll', onNativeScroll, { passive: true });
      onNativeScroll();
    }
  }

  window.addEventListener('resize', renderGrid);
  renderGrid();

  // Re-renderizar con el idioma activo al cambiar ES/EN
  window.addEventListener('girtor:langchange', function () {
    if (window.ScrollTrigger) {
      ScrollTrigger.getAll().forEach(function (st) { st.kill(); });
    }
    if (window.gsap) gsap.killTweensOf('.spw-item, #spwHint');
    currentCols = 0;
    renderGrid();
  });
})();

/* ── Acordeón Metodología & Barra de Progreso ── */
(function () {
  // 1. Barra de progreso de lectura
  const progressEl = document.getElementById('scrollProgress');
  if (progressEl) {
    const updateProgress = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      progressEl.style.width = `${Math.min(100, Math.max(0, pct)).toFixed(1)}%`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  // 2. Acordeones independientes (Valores y Metodología)
  document.querySelectorAll('.method-accordion').forEach((accordion) => {
    const accItems = accordion.querySelectorAll('.method-acc-item');
    accItems.forEach((item) => {
      const trigger = item.querySelector('.method-acc-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', () => {
        const wasOpen = item.classList.contains('open');
        accItems.forEach((el) => {
          el.classList.remove('open');
          const btn = el.querySelector('.method-acc-trigger');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          item.classList.add('open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  });
})();

/* ── Localizar mensajes prellenados de los enlaces wa.me según idioma ── */
(function () {
  var WA_MSG = {
    '525616878494': {
      es: 'Hola, deseo solicitar atención jurídica con GirTor & Asociados, S.C',
      en: 'Hello, I would like to request legal assistance from GirTor & Associates, S.C'
    },
    '528261163940': {
      es: 'Hola, solicito atención jurídica con la Lic. Femenino.',
      en: 'Hello, I request legal assistance from counsel (Femenino line).'
    },
    '525522604834': {
      es: 'Hola, solicito atención jurídica con el Lic. Masculino.',
      en: 'Hello, I request legal assistance from counsel (Masculino line).'
    }
  };

  function localizeWaLinks() {
    var lang = (window.GirTorI18n && GirTorI18n.getLang()) || 'es';
    document.querySelectorAll('a[href*="wa.me/"]').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      if (!a.dataset.waOrig) a.dataset.waOrig = href;
      var orig = a.dataset.waOrig;
      var m = orig.match(/wa\.me\/(\d+)/);
      if (!m || !WA_MSG[m[1]]) return;
      var base = orig.replace(/([?&])text=[^&]*/, '');
      var sep = base.indexOf('?') > -1 ? '&' : '?';
      a.setAttribute('href', base + sep + 'text=' + encodeURIComponent(WA_MSG[m[1]][lang]));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', localizeWaLinks);
  } else {
    localizeWaLinks();
  }
  window.addEventListener('girtor:langchange', localizeWaLinks);
})();
