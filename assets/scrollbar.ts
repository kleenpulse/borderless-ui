/*! borderless-ui 1.2.0 | (c) 2026 Vxrcel | MIT | https://github.com/kleenpulse/borderless-ui */
// The page scrollbar: a thin thumb laid over the right edge, shown while the
// page scrolls. The native one is hidden in CSS, so there is no gutter and the
// layout never shifts when a page becomes long enough to scroll.
//
// It fades in on scroll, when the pointer is near the edge and while dragged,
// and fades out IDLE_MS after the last of those. A mouse can drag the thumb or
// click the track. On touch screens it only shows where you are. Keyboard and
// wheel scrolling stay the browser's own, so it is hidden from assistive tech.
//
// Script sets only two custom properties on the thumb (--thumb-h, --thumb-y),
// through the CSSOM, so it works under a CSP with no 'unsafe-inline' for styles.
//
// scroll-thumb.ts gives the same thumb to whatever else scrolls, a panel, a list
// or a table, and takes its arithmetic from here.

export const IDLE_MS = 900;
/** Long pages still get a thumb big enough to grab. */
const MIN_THUMB = 32;
/** A gap at the top and bottom of the window. */
const INSET = 2;

export interface ThumbGeometry {
  /** The thumb's height in px. 0 when the page doesn't scroll. */
  height: number;
  /** How far the thumb can move, in px. */
  travel: number;
  /** How far the page can scroll, in px. */
  end: number;
}

/**
 * The thumb's size for a page `scrollHeight` tall in a window `viewport` tall.
 * `length` is how long the track is, where round corners make it shorter than
 * the view.
 */
export function thumbGeometry(scrollHeight: number, viewport: number, length = viewport): ThumbGeometry {
  const end = scrollHeight - viewport;
  if (end <= 0 || length <= INSET * 2) return { height: 0, travel: 0, end: 0 };
  const track = length - INSET * 2;
  const height = Math.min(track, Math.max(MIN_THUMB, Math.round((track * viewport) / scrollHeight)));
  return { height, travel: track - height, end };
}

/** The thumb's top, in px from the window's top, at `scrollY`. */
export function thumbOffset(geometry: ThumbGeometry, scrollY: number): number {
  const share = geometry.end > 0 ? Math.min(1, Math.max(0, scrollY / geometry.end)) : 0;
  return INSET + share * geometry.travel;
}

/** The scroll position that centres the thumb on a click at `clientY` on the track. */
export function scrollForTrackClick(geometry: ThumbGeometry, clientY: number): number {
  if (geometry.travel <= 0) return 0;
  const share = Math.min(1, Math.max(0, (clientY - INSET - geometry.height / 2) / geometry.travel));
  return share * geometry.end;
}

/**
 * How far from a round corner the track begins, for a thumb `gap` px off the
 * edge, so the corner never cuts it.
 */
export function cornerRoom(radius: number, gap: number): number {
  return radius <= gap ? 0 : Math.ceil(radius - Math.sqrt(radius ** 2 - (radius - gap) ** 2));
}

/**
 * Adds the overlay scrollbar to the page and returns a function that removes it
 * with every listener. Calling it while one is mounted does nothing and returns
 * a no-op, so a second mount can never stack two bars.
 */
export function mountScrollbar(): () => void {
  if (typeof document === 'undefined' || document.querySelector('.scrollbar')) return () => {};

  const bar = document.createElement('div');
  bar.className = 'scrollbar';
  bar.setAttribute('aria-hidden', 'true');
  const thumb = document.createElement('div');
  thumb.className = 'scrollbar-thumb';
  bar.append(thumb);
  document.body.append(bar);

  const root = document.documentElement;
  const listeners = new AbortController();
  const signal = listeners.signal;
  let geometry = thumbGeometry(0, 0);
  let hideTimer = 0;
  let frame = 0;
  let drag: { startY: number; startScroll: number } | null = null;

  const place = () => {
    frame = 0;
    thumb.style.setProperty('--thumb-y', `${thumbOffset(geometry, scrollY)}px`);
  };

  const measure = () => {
    geometry = thumbGeometry(root.scrollHeight, innerHeight);
    if (geometry.end <= 0) {
      bar.dataset.still = '';
      return;
    }
    delete bar.dataset.still;
    thumb.style.setProperty('--thumb-h', `${geometry.height}px`);
    place();
  };

  const show = () => {
    bar.dataset.active = '';
    clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => {
      if (!drag && !bar.matches(':hover')) delete bar.dataset.active;
    }, IDLE_MS);
  };

  addEventListener(
    'scroll',
    () => {
      if (!frame) frame = requestAnimationFrame(place);
      show();
    },
    { passive: true, signal },
  );
  addEventListener('resize', measure, { signal });
  const resizes = new ResizeObserver(measure);
  resizes.observe(root);

  bar.addEventListener('pointerenter', show, { signal });
  // Restarts the idle timer, which then hides the bar.
  bar.addEventListener('pointerleave', show, { signal });

  // Dragging the thumb moves the page by the same share of its length.
  thumb.addEventListener(
    'pointerdown',
    (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      drag = { startY: event.clientY, startScroll: scrollY };
      thumb.setPointerCapture(event.pointerId);
      bar.dataset.dragging = '';
      show();
    },
    { signal },
  );
  thumb.addEventListener(
    'pointermove',
    (event) => {
      if (!drag || geometry.travel <= 0) return;
      scrollTo({ top: drag.startScroll + ((event.clientY - drag.startY) * geometry.end) / geometry.travel, behavior: 'instant' });
    },
    { signal },
  );
  const stop = () => {
    drag = null;
    delete bar.dataset.dragging;
    show();
  };
  thumb.addEventListener('pointerup', stop, { signal });
  thumb.addEventListener('pointercancel', stop, { signal });

  // A click on the track centres the thumb there.
  bar.addEventListener(
    'pointerdown',
    (event) => {
      if (event.target !== bar || event.button !== 0 || geometry.travel <= 0) return;
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      scrollTo({ top: scrollForTrackClick(geometry, event.clientY), behavior: reduce ? 'instant' : 'smooth' });
    },
    { signal },
  );

  measure();

  return () => {
    listeners.abort();
    resizes.disconnect();
    cancelAnimationFrame(frame);
    clearTimeout(hideTimer);
    bar.remove();
  };
}
