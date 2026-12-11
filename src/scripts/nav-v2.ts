// Behaviour for the V2 header (src/components/v2/Nav.astro).
// - Dropdown triggers are <button>s: click / Enter / Space toggles, Esc closes and returns focus, outside click closes.
// - Desktop (>= 992px): panels float under the bar, aligned to their trigger and kept inside the container.
// - Mobile/tablet (< 992px): the burger opens the menu; panels expand inline as an accordion.
// Review helpers: ?dropdown=1..6 opens a menu on load, ?menu=open opens the mobile menu, ?tbc=show outlines TBC links.

const DESKTOP = window.matchMedia('(min-width: 992px)');

function init() {
  const root = document.querySelector<HTMLElement>('[data-nv2]');
  if (!root) return;
  const bar = root.querySelector<HTMLElement>('[data-nv2-bar]')!;
  const burger = root.querySelector<HTMLButtonElement>('[data-nv2-burger]')!;
  const dds = [...root.querySelectorAll<HTMLElement>('[data-nv2-dd]')];

  const parts = (dd: HTMLElement) => ({
    btn: dd.querySelector<HTMLButtonElement>('.nv2-trigger')!,
    panel: dd.querySelector<HTMLElement>('.nv2-panel')!,
  });

  function place(dd: HTMLElement) {
    const { btn, panel } = parts(dd);
    if (!DESKTOP.matches) {
      panel.style.left = '';
      return;
    }
    // Panel is positioned against the bar container; align its left edge with the trigger, clamped inside.
    const barBox = bar.getBoundingClientRect();
    const styles = getComputedStyle(bar);
    const padL = parseFloat(styles.paddingLeft);
    const padR = parseFloat(styles.paddingRight);
    const innerW = barBox.width - padL - padR;
    const w = Math.min(panel.offsetWidth, innerW);
    const btnLeft = btn.getBoundingClientRect().left - barBox.left - padL;
    const left = Math.max(0, Math.min(btnLeft - 16, innerW - w));
    panel.style.left = `${padL + left}px`;
  }

  function close(dd: HTMLElement, focus = false) {
    const { btn, panel } = parts(dd);
    if (btn.getAttribute('aria-expanded') !== 'true') return;
    btn.setAttribute('aria-expanded', 'false');
    panel.hidden = true;
    dd.classList.remove('is-open');
    if (focus) btn.focus();
  }
  const closeAll = (except?: HTMLElement) => dds.forEach((d) => d !== except && close(d));

  function open(dd: HTMLElement) {
    const { btn, panel } = parts(dd);
    if (DESKTOP.matches) closeAll(dd); // on mobile several sections may stay open
    btn.setAttribute('aria-expanded', 'true');
    panel.hidden = false;
    dd.classList.add('is-open');
    place(dd);
  }

  dds.forEach((dd) => {
    const { btn } = parts(dd);
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      btn.getAttribute('aria-expanded') === 'true' ? close(dd) : open(dd);
    });
    dd.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        close(dd, true);
      }
    });
    // Leaving a desktop dropdown with Tab closes it
    dd.addEventListener('focusout', (e) => {
      if (DESKTOP.matches && !dd.contains(e.relatedTarget as Node | null)) close(dd);
    });
  });

  document.addEventListener('click', (e) => {
    if (DESKTOP.matches && !root.contains(e.target as Node)) closeAll();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!DESKTOP.matches && burger.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      burger.focus();
    } else closeAll();
  });

  /* ---------- Mobile menu ---------- */
  function setMenu(openMenu: boolean) {
    burger.setAttribute('aria-expanded', String(openMenu));
    burger.classList.toggle('w--open', openMenu); // reuses the site's burger → X animation
    root.classList.toggle('is-menu-open', openMenu);
    document.documentElement.classList.toggle('nv2-lock', openMenu);
    if (!openMenu) closeAll();
  }
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));

  DESKTOP.addEventListener('change', () => {
    setMenu(false);
    closeAll();
  });
  window.addEventListener('resize', () => dds.filter((d) => d.classList.contains('is-open')).forEach(place));

  /* ---------- Review helpers ---------- */
  const params = new URLSearchParams(location.search);
  if (params.get('menu') === 'open' && !DESKTOP.matches) setMenu(true);
  const n = Number(params.get('dropdown'));
  if (n >= 1 && n <= dds.length) {
    if (!DESKTOP.matches) setMenu(true);
    open(dds[n - 1]);
  }
  if (params.get('tbc') === 'show') document.documentElement.classList.add('show-tbc');

}

// TBC links (anywhere on the page) have no destination yet: keep them focusable but don't jump to the top.
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-tbc]');
  if (a) e.preventDefault();
});

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
