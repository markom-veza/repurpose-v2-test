// Behaviour for the 1:1 rebuild of the repurpose.global homepage.
// Replaces the parts of webflow.js / jQuery / GSAP the homepage actually relies on,
// using the same class hooks (w--open, data-nav-menu-open) so the original CSS applies unchanged.
import Swiper, { Autoplay, Navigation, Pagination, Mousewheel, Keyboard } from 'swiper';

/* ---------- Nav dropdowns (Webflow "click" dropdowns, data-hover="false") ---------- */
function initDropdowns() {
  const dropdowns = Array.from(document.querySelectorAll<HTMLElement>('.w-dropdown'));

  const setOpen = (dd: HTMLElement, open: boolean) => {
    const toggle = dd.querySelector<HTMLElement>('.w-dropdown-toggle');
    const list = dd.querySelector<HTMLElement>('.w-dropdown-list');
    dd.classList.toggle('w--open', open);
    toggle?.classList.toggle('w--open', open);
    list?.classList.toggle('w--open', open);
    toggle?.setAttribute('aria-expanded', String(open));
  };

  dropdowns.forEach((dd, i) => {
    const toggle = dd.querySelector<HTMLElement>('.w-dropdown-toggle');
    const list = dd.querySelector<HTMLElement>('.w-dropdown-list');
    if (!toggle) return;
    toggle.setAttribute('role', 'button');
    toggle.setAttribute('tabindex', '0');
    toggle.setAttribute('aria-haspopup', 'menu');
    toggle.setAttribute('aria-expanded', 'false');
    if (list) {
      list.id ||= `w-dropdown-list-${i}`;
      toggle.setAttribute('aria-controls', list.id);
    }
    const flip = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !dd.classList.contains('w--open');
      dropdowns.forEach((other) => other !== dd && setOpen(other, false));
      setOpen(dd, willOpen);
    };
    toggle.addEventListener('click', flip);
    toggle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') flip(e);
    });
  });

  document.addEventListener('click', (e) => {
    dropdowns.forEach((dd) => {
      if (!dd.contains(e.target as Node)) setOpen(dd, false);
    });
  });

  // Review helper: ?dropdown=1..5 opens that menu on load (for screenshots / client walkthroughs).
  const preset = Number(new URLSearchParams(location.search).get('dropdown'));
  if (preset && dropdowns[preset - 1]) setOpen(dropdowns[preset - 1], true);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') dropdowns.forEach((dd) => setOpen(dd, false));
  });
}

/* ---------- Mobile / tablet nav (Webflow w-nav, data-collapse="medium" → ≤991px) ---------- */
function initMobileNav() {
  const btn = document.querySelector<HTMLElement>('.w-nav-button');
  const menu = document.querySelector<HTMLElement>('.w-nav-menu');
  if (!btn || !menu) return;
  btn.setAttribute('role', 'button');
  btn.setAttribute('tabindex', '0');
  btn.setAttribute('aria-label', 'menu');
  btn.setAttribute('aria-expanded', 'false');

  const set = (open: boolean) => {
    btn.classList.toggle('w--open', open);
    btn.setAttribute('aria-expanded', String(open));
    if (open) menu.setAttribute('data-nav-menu-open', '');
    else menu.removeAttribute('data-nav-menu-open');
  };
  btn.addEventListener('click', () => set(!btn.classList.contains('w--open')));
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      set(!btn.classList.contains('w--open'));
    }
  });
  window.matchMedia('(min-width: 992px)').addEventListener('change', (mq) => mq.matches && set(false));
  // Review helper: ?menu=open opens the mobile menu on load.
  if (new URLSearchParams(location.search).get('menu') === 'open') set(true);
}

/* ---------- Skip link ---------- */
function initSkipLink() {
  const link = document.getElementById('skip-link');
  link?.addEventListener('click', (e) => {
    const target = document.querySelector<HTMLElement>('main') || document.querySelector<HTMLElement>('.page-main');
    if (!target) return;
    e.preventDefault();
    target.setAttribute('tabindex', '-1');
    target.focus();
  });
}

/* ---------- Hero rotating word ("sustainability / claims / compliance") ---------- */
function initHeroWords() {
  const el = document.querySelector<HTMLElement>('.line-text_wrap');
  if (!el) return;
  new Swiper(el, {
    modules: [Autoplay],
    direction: 'vertical',
    effect: 'slide',
    spaceBetween: 16,
    slidesPerView: 1,
    loop: true,
    autoplay: { delay: 3000, reverseDirection: false, disableOnInteraction: false },
  });
}

/* ---------- Testimonial / case-study / impact sliders (same config as the original embed) ---------- */
// The live site equalises slide heights and uses autoHeight:false. The client's staging page (used for /updated)
// only kept the variant with autoHeight:true and no equalising, so follow whichever build this page renders.
const isStaging = document.documentElement.dataset.site === 'updated';

function initMainSliders() {
  document.querySelectorAll<HTMLElement>('.main-slider_wrap').forEach((wrap) => {
    if (wrap.dataset.scriptInitialized) return;
    wrap.dataset.scriptInitialized = 'true';

    const cmsWrap = wrap.querySelector<HTMLElement>('.main-slider_cms_wrap');
    if (!cmsWrap) return;
    const slides = wrap.querySelectorAll<HTMLElement>('.swiper-slide');
    const nextBtn = wrap.querySelector<HTMLElement>('.main-slider_btn_element.is-next') ||
      wrap.querySelectorAll<HTMLElement>('.main-slider_btn_element')[1] || null;
    const prevBtn = wrap.querySelector<HTMLElement>('.main-slider_btn_element.is-prev') ||
      wrap.querySelectorAll<HTMLElement>('.main-slider_btn_element')[0] || null;
    const bulletWrap = wrap.querySelector<HTMLElement>('.main-slider_bullet_wrap');

    // Equalise slide heights (as the live site does)
    if (!isStaging) {
      let maxHeight = 0;
      slides.forEach((s) => {
        s.style.minHeight = '';
        maxHeight = Math.max(maxHeight, s.offsetHeight);
      });
      slides.forEach((s) => (s.style.minHeight = `${maxHeight}px`));
    }

    [nextBtn, prevBtn].forEach((b, i) => {
      if (!b) return;
      b.setAttribute('role', 'button');
      b.setAttribute('tabindex', '0');
      b.setAttribute('aria-label', i === 0 ? 'Next slide' : 'Previous slide');
    });

    new Swiper(cmsWrap, {
      modules: bulletWrap ? [Navigation, Pagination, Mousewheel, Keyboard] : [Navigation, Mousewheel, Keyboard],
      slidesPerView: 'auto',
      followFinger: true,
      autoHeight: isStaging,
      speed: 600,
      mousewheel: { forceToAxis: true },
      keyboard: { enabled: true, onlyInViewport: true },
      navigation: { nextEl: nextBtn, prevEl: prevBtn },
      ...(bulletWrap && {
        pagination: {
          el: bulletWrap,
          bulletActiveClass: 'is-active',
          bulletClass: 'main-slider_bullet_item',
          bulletElement: 'button',
          clickable: true,
        },
      }),
      slideActiveClass: 'is-active',
    });
  });
}

/* ---------- [card-anim] scroll reveal (GSAP in the original: children fade up 50px, 0.2s stagger) ---------- */
function initCardAnim() {
  const containers = document.querySelectorAll<HTMLElement>('[card-anim]');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  containers.forEach((c) => {
    Array.from(c.children).forEach((child, i) => {
      const el = child as HTMLElement;
      el.classList.add('rb-reveal');
      el.style.transitionDelay = `${i * 0.2}s`;
    });
  });
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll(':scope > .rb-reveal').forEach((el) => el.classList.add('is-in'));
        io.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -20% 0px' },
  );
  containers.forEach((c) => io.observe(c));
}

initDropdowns();
initMobileNav();
initSkipLink();
initHeroWords();
initCardAnim();
// Sliders measure slide heights, so wait for images/fonts.
if (document.readyState === 'complete') initMainSliders();
else window.addEventListener('load', initMainSliders);
