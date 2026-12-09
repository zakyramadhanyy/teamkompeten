/* KOMPETEN Homepage behaviour.
   Interaction first (works without GSAP), motion second (GSAP + ScrollTrigger, skipped on reduced motion). */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  if (!hasGsap) root.classList.remove('js'); // never leave content hidden if the motion library fails to load

  /* ---------- WhatsApp links: page-tagged, pre-filled message (DESIGN.md §7.18) ---------- */
  const WA_NUMBER = '6285284551505';
  const WA_TEXT = {
    'Beranda': 'Halo KOMPETEN, saya ingin diskusi soal HR bisnis saya.',
    'Beranda · Cek Kesehatan HR': 'Halo KOMPETEN, saya ingin mulai Cek Kesehatan HR gratis.',
    'Beranda · Lab': 'Halo KOMPETEN, saya ingin daftar event Kompeten Lab berikutnya.',
  };
  const SERVICES = {
    partner: 'Kompeten Partner', hire: 'Kompeten Hire', mind: 'Kompeten Mind', lab: 'Kompeten Lab',
  };
  const waHref = (tag) => {
    const svc = Object.entries(SERVICES).find(([, name]) => tag === `Beranda · ${name.replace('Kompeten ', '')}`);
    const labEvent = tag.startsWith('Beranda · Lab · ') ? tag.slice('Beranda · Lab · '.length) : null;
    const body = WA_TEXT[tag] || (labEvent ? `Halo KOMPETEN, saya ingin daftar event "${labEvent}" di Kompeten Lab.` : svc ? `Halo KOMPETEN, saya ingin tahu lebih lanjut tentang ${svc[1]}.` : WA_TEXT.Beranda);
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`[${tag}] ${body}`)}`;
  };
  $$('[data-wa]').forEach((a) => { a.href = waHref(a.dataset.wa); });

  /* ---------- Navbar: scrolled state, hide on scroll down (mobile), scroll spy ---------- */
  const nav = $('[data-nav]');
  let lastY = window.scrollY;
  let ticking = false;
  const mqMobile = window.matchMedia('(max-width: 1023px)');
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 80);
    if (mqMobile.matches && !sheetOpen) {
      const goingDown = y > lastY + 4;
      const goingUp = y < lastY - 4;
      if (goingDown && y > 240) nav.classList.add('is-hidden');
      else if (goingUp || y < 240) nav.classList.remove('is-hidden');
    } else {
      nav.classList.remove('is-hidden');
    }
    lastY = y;
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  nav.addEventListener('focusin', () => nav.classList.remove('is-hidden'));

  const spyLinks = $$('[data-spy]');
  // Observe every section: ones without a menu item clear the marker instead of leaving the previous one lit
  const spyTargets = $$('main > section, footer');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        spyLinks.forEach((l) => {
          if (l.dataset.spy === e.target.id) l.setAttribute('aria-current', 'true');
          else l.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    spyTargets.forEach((t) => io.observe(t));
  }

  /* ---------- Layanan dropdown ---------- */
  const dd = $('[data-dropdown]');
  const ddBtn = $('.nav__dd-toggle', dd);
  const ddPanel = $('.nav__dd-panel', dd);
  const setDropdown = (open, focusFirst = false) => {
    ddBtn.setAttribute('aria-expanded', String(open));
    ddPanel.hidden = !open;
    if (open && hasGsap && !reduceMotion()) gsap.fromTo(ddPanel, { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' });
    if (open && focusFirst) $('a', ddPanel).focus();
  };
  ddBtn.addEventListener('click', () => setDropdown(ddBtn.getAttribute('aria-expanded') !== 'true'));
  ddBtn.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setDropdown(true, true); } });
  ddPanel.addEventListener('keydown', (e) => {
    const items = $$('a', ddPanel);
    const i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
  });
  document.addEventListener('click', (e) => { if (!dd.contains(e.target)) setDropdown(false); });
  dd.addEventListener('focusout', (e) => { if (!dd.contains(e.relatedTarget)) setDropdown(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && ddBtn.getAttribute('aria-expanded') === 'true') { setDropdown(false); ddBtn.focus(); }
  });

  /* ---------- Mobile sheet ---------- */
  const sheet = $('[data-sheet]');
  const openBtn = $('[data-menu-open]');
  let sheetOpen = false;
  const focusables = () => $$('a[href], button:not([disabled])', sheet);
  const setSheet = (open) => {
    sheetOpen = open;
    openBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      sheet.hidden = false;
      nav.classList.remove('is-hidden');
      if (hasGsap && !reduceMotion()) {
        // opacity only (not autoAlpha): visibility:hidden would block focusing the close button below
        gsap.fromTo(sheet, { opacity: 0 }, { opacity: 1, duration: 0.2 });
        gsap.fromTo($$('.sheet__nav > *, .sheet__cta', sheet), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.04, ease: 'power3.out' });
      }
      $('[data-menu-close]', sheet).focus();
    } else {
      const done = () => { sheet.hidden = true; };
      if (hasGsap && !reduceMotion()) gsap.to(sheet, { opacity: 0, y: 8, duration: 0.2, onComplete: () => { done(); gsap.set(sheet, { y: 0, opacity: 1 }); } });
      else done();
      openBtn.focus({ preventScroll: true });
    }
  };
  openBtn.addEventListener('click', () => setSheet(true));
  $('[data-menu-close]', sheet).addEventListener('click', () => setSheet(false));
  $$('[data-sheet-link]', sheet).forEach((a) => a.addEventListener('click', () => setSheet(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && sheetOpen) setSheet(false); });
  sheet.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      const f = focusables();
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  mqMobile.addEventListener('change', (e) => { if (!e.matches && sheetOpen) setSheet(false); });

  /* ---------- Services accordion + preview swap (§7.7, §10.5) ---------- */
  const svcItems = $$('[data-svc]');
  const previews = $$('[data-pv]');
  const svcCta = $('[data-svc-cta]');
  const svcCtaLabel = $('[data-svc-cta-label]');
  let currentSvc = 'partner';
  const selectService = (key, { animate = true } = {}) => {
    if (!SERVICES[key]) return;
    svcItems.forEach((li) => {
      const on = li.dataset.svc === key;
      li.classList.toggle('is-open', on);
      $('.svc__head', li).setAttribute('aria-expanded', String(on));
    });
    svcCtaLabel.textContent = `Tanya soal ${SERVICES[key]}`;
    svcCta.dataset.wa = `Beranda · ${SERVICES[key].replace('Kompeten ', '')}`;
    svcCta.href = waHref(svcCta.dataset.wa);
    if (key === currentSvc) return;
    const prev = previews.find((p) => p.dataset.pv === currentSvc);
    const next = previews.find((p) => p.dataset.pv === key);
    currentSvc = key;
    const swap = () => { previews.forEach((p) => { p.hidden = p !== next; p.classList.toggle('is-active', p === next); }); };
    if (hasGsap && animate && !reduceMotion()) {
      gsap.killTweensOf([prev, next]);
      gsap.to(prev, {
        autoAlpha: 0, y: -8, duration: 0.15, ease: 'power1.in',
        onComplete: () => {
          swap(); gsap.set(prev, { clearProps: 'all' });
          gsap.fromTo(next, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.25, ease: 'power2.out', clearProps: 'all' });
          gsap.fromTo($$('.pv__rows li', next), { autoAlpha: 0, x: 8 }, { autoAlpha: 1, x: 0, duration: 0.3, stagger: 0.04, ease: 'power2.out', clearProps: 'all' });
        },
      });
    } else swap();
  };
  svcItems.forEach((li) => $('.svc__head', li).addEventListener('click', () => selectService(li.dataset.svc)));
  // Every "Layanan" link (dropdown, sheet, footer) opens that service in the accordion before scrolling there
  $$('[data-service-link]').forEach((a) => a.addEventListener('click', () => {
    setDropdown(false);
    selectService(a.dataset.serviceLink, { animate: false });
  }));

  /* ---------- Testimonial carousel (§7.10, §10.5) ---------- */
  const track = $('[data-carousel]');
  const slides = $$('[data-slide]', track);
  const tabs = $$('[data-goto]');
  const prevBtn = $('[data-prev]');
  const nextBtn = $('[data-next]');
  const slideStep = () => slides[1].offsetLeft - slides[0].offsetLeft;
  const goTo = (i) => {
    const idx = Math.max(0, Math.min(slides.length - 1, i));
    track.scrollTo({ left: slides[idx].offsetLeft - slides[0].offsetLeft, behavior: reduceMotion() ? 'auto' : 'smooth' });
  };
  // A spacer column after the last card lets every card reach the left edge, so index = scroll position / card step
  const currentIndex = () => Math.min(slides.length - 1, Math.round(track.scrollLeft / slideStep()));
  const syncCarousel = () => {
    const i = currentIndex();
    tabs.forEach((t, k) => { t.classList.toggle('is-active', k === i); t.setAttribute('aria-pressed', String(k === i)); });
    prevBtn.disabled = track.scrollLeft <= 2;
    nextBtn.disabled = i >= slides.length - 1;
  };
  prevBtn.addEventListener('click', () => goTo(currentIndex() - 1));
  nextBtn.addEventListener('click', () => goTo(currentIndex() + 1));
  tabs.forEach((t) => t.addEventListener('click', () => goTo(Number(t.dataset.goto))));
  let carTick = false;
  track.addEventListener('scroll', () => { if (!carTick) { carTick = true; requestAnimationFrame(() => { syncCarousel(); carTick = false; }); } }, { passive: true });
  window.addEventListener('resize', syncCarousel);
  syncCarousel();

  /* ---------- Lab events: the poster slider drives the event details beside it ---------- */
  const lab = $('[data-lab]');
  if (lab) {
    const labTrack = $('[data-lab-track]', lab);
    const posters = $$('[data-lab-slide]', labTrack);
    const infos = $$('[data-lab-info]', lab);
    const labPrev = $('[data-lab-prev]', lab);
    const labNext = $('[data-lab-next]', lab);
    const labNow = $('[data-lab-now]', lab);
    const labStep = () => posters[1].offsetLeft - posters[0].offsetLeft;
    const labIndex = () => Math.min(posters.length - 1, Math.max(0, Math.round(labTrack.scrollLeft / labStep())));
    const labGo = (i) => {
      const idx = Math.max(0, Math.min(posters.length - 1, i));
      labTrack.scrollTo({ left: idx * labStep(), behavior: reduceMotion() ? 'auto' : 'smooth' });
    };
    let shown = -1;
    const syncLab = () => {
      const i = labIndex();
      if (i === shown) return;
      shown = i;
      posters.forEach((p, k) => {
        p.classList.toggle('is-active', k === i);
        const b = $('button', p);
        if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      });
      infos.forEach((el, k) => el.classList.toggle('is-active', k === i));
      labNow.textContent = String(i + 1).padStart(2, '0');
      labPrev.disabled = i === 0;
      labNext.disabled = i === posters.length - 1;
    };
    posters.forEach((p, k) => $('button', p).addEventListener('click', () => labGo(k)));
    labPrev.addEventListener('click', () => labGo(labIndex() - 1));
    labNext.addEventListener('click', () => labGo(labIndex() + 1));
    labTrack.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); labGo(labIndex() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); labGo(labIndex() - 1); }
    });
    let labTick = false;
    labTrack.addEventListener('scroll', () => { if (!labTick) { labTick = true; requestAnimationFrame(() => { syncLab(); labTick = false; }); } }, { passive: true });
    window.addEventListener('resize', syncLab);
    syncLab();
  }

  /* ---------- Cookie settings dialog ---------- */
  const cookie = $('[data-cookie]');
  const cookieToggle = $('[data-cookie-analytics]');
  const cookieStatus = $('[data-cookie-status]');
  const COOKIE_KEY = 'kompeten-cookie-analytics';
  $('[data-cookie-open]').addEventListener('click', () => {
    cookieToggle.checked = localStorage.getItem(COOKIE_KEY) === 'on';
    cookieStatus.textContent = '';
    cookie.showModal();
  });
  $('[data-cookie-save]').addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.setItem(COOKIE_KEY, cookieToggle.checked ? 'on' : 'off');
    cookieStatus.textContent = cookieToggle.checked ? 'Tersimpan: cookie analitik aktif.' : 'Tersimpan: cookie analitik nonaktif.';
    setTimeout(() => cookie.close(), 900);
  });
  cookie.addEventListener('click', (e) => { if (e.target === cookie) cookie.close(); });

  /* ---------- Motion (GSAP + ScrollTrigger) ---------- */
  function reduceMotion() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  if (!hasGsap) return;

  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();

  // Reduced motion: everything visible, no scroll-linked movement (DESIGN.md §10.6)
  mm.add('(prefers-reduced-motion: reduce)', () => {
    gsap.set('[data-hero-in], [data-hero-phone], [data-float]', { autoAlpha: 1 });
  });

  mm.add({ motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 900px)' }, (ctx) => {
    const { motion, desktop } = ctx.conditions;
    if (!motion) return undefined; // reduced motion is handled above
    const ease = 'power3.out';

    // 1. Hero entrance: badge, headline lines, sub-copy, buttons, then the phone rises and cards follow.
    //    Purpose: one clear reading order on first paint.
    const heroTl = gsap.timeline({ defaults: { ease, duration: 0.8 } });
    heroTl
      .fromTo('.hero__badge', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6 })
      .fromTo('.hero__line', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, stagger: 0.1 }, '-=0.35')
      .fromTo('.hero__sub', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0 }, '-=0.55')
      .fromTo('.hero__actions', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0 }, '-=0.6')
      .fromTo('[data-hero-phone]', { autoAlpha: 0, y: 80 }, { autoAlpha: 1, y: 0, duration: 1.1 }, '-=0.6')
      .fromTo('[data-float]', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, stagger: 0.15 }, '-=0.7');
    gsap.set('[data-hero-in]', { autoAlpha: 1 }); // wrappers visible; children carry the animation

    // 2. Hero exit (scroll-linked): copy lifts and fades, phone and cards drift at different depths.
    //    Replaces the DESIGN.md infinite idle float: motion only happens when the reader scrolls.
    const heroOut = { trigger: '.hero', start: 'top top', end: 'bottom 20%', scrub: 0.6 };
    gsap.to('.hero__content', { y: -60, autoAlpha: 0.15, ease: 'none', scrollTrigger: heroOut });
    gsap.to('[data-hero-phone]', { y: -70, ease: 'none', scrollTrigger: heroOut });
    if (desktop) {
      gsap.to('.float-card--left', { y: -130, ease: 'none', scrollTrigger: heroOut });
      gsap.to('.float-card--right', { y: -40, ease: 'none', scrollTrigger: heroOut });
    }

    // 3. Section heads: label, heading, intro rise in; reverse when scrolled back above (exit).
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      const kids = el.children.length ? Array.from(el.children) : [el];
      gsap.fromTo(kids, { autoAlpha: 0, y: 16 }, {
        autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08, ease,
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' },
      });
    });

    // 4. Two-tone statement: claim first, context a beat later, so the eye reads them in that order.
    gsap.timeline({ scrollTrigger: { trigger: '[data-statement]', start: 'top 80%', toggleActions: 'play none none reverse' } })
      .fromTo('.statement__ink', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, ease })
      .fromTo('.statement__muted', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, ease }, '-=0.45');

    // 5. Card rows (bento, steps, founders): fade + rise with stagger.
    gsap.utils.toArray('[data-stagger]').forEach((group) => {
      gsap.fromTo(group.children, { autoAlpha: 0, y: 24 }, {
        autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1, ease,
        scrollTrigger: { trigger: group, start: 'top 85%', toggleActions: 'play none none reverse' },
      });
    });

    // 6. Framed previews scale in; the floating result card follows its parent.
    gsap.utils.toArray('[data-reveal-frame]').forEach((el) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none reverse' } });
      tl.fromTo(el.querySelector('.frame') || el, { autoAlpha: 0, scale: 0.98 }, { autoAlpha: 1, scale: 1, duration: 0.7, ease });
      const stat = el.querySelector('[data-stat-card]');
      if (stat) tl.fromTo(stat, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6, ease }, '-=0.45');
    });

    // 7. Services list items arrive one by one (the list is the section's reading path).
    gsap.fromTo('.svc', { autoAlpha: 0, x: -12 }, {
      autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.07, ease,
      scrollTrigger: { trigger: '[data-svc-list]', start: 'top 85%', toggleActions: 'play none none reverse' },
    });

    // 8. Coverage stage: map fades in, pins pop with stagger and pulse three times (no endless loop), cards follow.
    const pins = gsap.utils.toArray('.pin');
    gsap.timeline({ scrollTrigger: { trigger: '.stage', start: 'top 75%', toggleActions: 'play none none reverse' } })
      .fromTo('[data-map]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 })
      .fromTo(pins, { scale: 0.6, autoAlpha: 0 }, {
        scale: 1, autoAlpha: 1, duration: 0.4, stagger: 0.06, ease: 'back.out(2)',
        onComplete: () => pins.forEach((p) => { p.classList.remove('is-pulsing'); void p.offsetWidth; p.classList.add('is-pulsing'); }),
      }, '-=0.4')
      .fromTo('[data-stage-card]', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.12, ease }, '-=0.3');
    if (desktop) {
      // Cards over the map drift slightly with scroll, giving the stage depth while the reader moves through it.
      gsap.to('.s-card--cities', { y: -24, ease: 'none', scrollTrigger: { trigger: '.stage', start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
      gsap.to('.s-card--sched', { y: -40, ease: 'none', scrollTrigger: { trigger: '.stage', start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    }

    // 9. Testimonials enter as a group.
    gsap.fromTo('[data-slide]', { autoAlpha: 0, x: 40 }, {
      autoAlpha: 1, x: 0, duration: 0.7, stagger: 0.1, ease,
      scrollTrigger: { trigger: '[data-carousel]', start: 'top 85%', toggleActions: 'play none none reverse' },
    });

    // 9b. Lab: head, poster slider, details and controls arrive in reading order.
    gsap.fromTo('[data-lab-in]', { autoAlpha: 0, y: 20 }, {
      autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1, ease,
      scrollTrigger: { trigger: '[data-lab]', start: 'top 70%', toggleActions: 'play none none reverse' },
    });

    // 10. Stat count-up, once (§10.2).
    gsap.utils.toArray('[data-count]').forEach((el) => {
      const end = Number(el.dataset.count);
      const obj = { v: 0 };
      ScrollTrigger.create({
        trigger: el, start: 'top 90%', once: true,
        onEnter: () => gsap.to(obj, { v: end, duration: 1.2, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(obj.v); } }),
      });
    });

    // 11. Footer CTA: the block lifts in as the footer arrives (the band itself stays put so no gap opens above it).
    gsap.fromTo('.footer__cta', { y: 40 }, { y: 0, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'top 60%', scrub: 0.6 } });


    // 12. Photo parallax: photos drift inside their frames while the page scrolls (images are oversized slightly via scale).
    gsap.utils.toArray('.bento__photo img, .person__photo img').forEach((img) => {
      gsap.set(img, { scale: 1.12 });
      gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: 'none',
        scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
    });

    // 13. Client strip: the marquee speeds up with scroll velocity and settles back.
    const track = document.querySelector('.marquee__track');
    if (track) {
      const spin = gsap.to(track, { xPercent: -50, duration: 28, ease: 'none', repeat: -1 });
      track.style.animation = 'none';
      ScrollTrigger.create({
        trigger: '.logos', start: 'top bottom', end: 'bottom top',
        onUpdate: (self) => { gsap.to(spin, { timeScale: 1 + Math.min(Math.abs(self.getVelocity()) / 400, 5), duration: 0.2, overwrite: true }); gsap.to(spin, { timeScale: 1, duration: 0.9, delay: 0.2 }); },
      });
      const mq = document.querySelector('.marquee');
      mq.addEventListener('pointerenter', () => gsap.to(spin, { timeScale: 0, duration: 0.5 }));
      mq.addEventListener('pointerleave', () => gsap.to(spin, { timeScale: 1, duration: 0.6 }));
    }

    // 14. Scroll progress bar at the top edge.
    const bar = document.querySelector('[data-progress]');
    if (bar) gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none', transformOrigin: '0 50%', scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.3 } });

    return () => pins.forEach((p) => p.classList.remove('is-pulsing'));
  });


  // Card hover in/out (GSAP): enter lifts the card, deepens its shadow and pushes its media in; leave settles with a softer, slower ease.
  // Pointer devices only, and never under reduced motion.
  mm.add({ motion: '(prefers-reduced-motion: no-preference)', hover: '(hover: hover) and (pointer: fine)' }, (ctx) => {
    if (!ctx.conditions.motion || !ctx.conditions.hover) return undefined;
    const rest = '0 0 0 rgba(16,24,40,0)';
    const lifted = '0 18px 36px rgba(16,24,40,.14), 0 6px 12px rgba(16,24,40,.06)';
    const cleanups = [];
    gsap.utils.toArray('.card-hover').forEach((card) => {
      const media = card.querySelectorAll('.bento__photo img, .person__photo img, .step__preview');
      const mark = card.querySelector('.t-card__mark');
      const tl = gsap.timeline({ paused: true, defaults: { overwrite: 'auto' } });
      tl.to(card, { y: -8, boxShadow: lifted, duration: 0.35, ease: 'power3.out' }, 0);
      const baseScale = Array.from(media).map((m) => gsap.getProperty(m, 'scale'));
      if (media.length) tl.to(media, { scale: (i) => baseScale[i] * 1.05, duration: 0.7, ease: 'power2.out' }, 0);
      if (mark) tl.to(mark, { y: -4, x: 3, duration: 0.35, ease: 'power3.out' }, 0);
      const enter = () => { tl.timeScale(1).play(); };
      const leave = () => { tl.timeScale(0.8).reverse(); };
      card.addEventListener('pointerenter', enter);
      card.addEventListener('pointerleave', leave);
      card.addEventListener('focusin', enter);
      card.addEventListener('focusout', leave);
      cleanups.push(() => {
        card.removeEventListener('pointerenter', enter); card.removeEventListener('pointerleave', leave);
        card.removeEventListener('focusin', enter); card.removeEventListener('focusout', leave);
        tl.kill(); gsap.set(card, { clearProps: 'boxShadow' }); media.forEach((m, i) => gsap.set(m, { scale: baseScale[i] })); if (mark) gsap.set(mark, { clearProps: 'x,y' });
      });
    });

    // Buttons: arrow glides on enter, returns on leave.
    gsap.utils.toArray('.btn').forEach((btn) => {
      const arrow = btn.querySelector('.btn__arrow');
      if (!arrow) return;
      const on = () => gsap.to(arrow, { x: 3, y: -3, duration: 0.3, ease: 'power3.out', overwrite: 'auto' });
      const off = () => gsap.to(arrow, { x: 0, y: 0, duration: 0.45, ease: 'power2.inOut', overwrite: 'auto' });
      btn.addEventListener('pointerenter', on); btn.addEventListener('pointerleave', off);
      cleanups.push(() => { btn.removeEventListener('pointerenter', on); btn.removeEventListener('pointerleave', off); gsap.set(arrow, { clearProps: 'all' }); });
    });
    return () => cleanups.forEach((fn) => fn());
  });

  // Refresh trigger positions once webfonts and images settle
  window.addEventListener('load', () => ScrollTrigger.refresh());
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
