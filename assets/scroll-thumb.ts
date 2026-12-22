/*! borderless-ui 1.2.0 | (c) 2026 Vxrcel | MIT | https://github.com/kleenpulse/borderless-ui */
// The page's thin thumb (scrollbar.ts) for anything else that scrolls: a side
// panel, a list, a dialog, a menu, a wide table, a text box.
//
// A strip stands right before the scroller, in the same parent, and lies over
// its edge. It is a sibling and not a child, so it takes no room, it does not
// scroll along, and it goes where the scroller goes: a sheet covers both, a
// panel that slides in brings both. The CSS hides the browser's bar of what
// stands after a strip, so a scroller without one keeps its own.
//
// The strip is only to be looked at. The scroller itself hears the mouse, so the
// wheel, a hover and a click go where they always went, except a press at the
// very edge while the thumb is shown: that one is the thumb's. A finger only
// sees it.
//
// Script sets custom properties and data attributes and nothing else. Asleep,
// the strip is not displayed at all (data-still), so one left behind by a panel
// that changed its size cannot make the page longer.

import { cornerRoom, IDLE_MS, scrollForTrackClick, thumbGeometry, thumbOffset } from './scrollbar';

/** As long as the strip takes to fade out in scrollbar.css. */
const FADE_MS = 400;
/** How thick the strip is, as in scrollbar.css. */
const STRIP = 12;
/** `reach`: a mouse this close to the edge has come for the thumb. `gap`: how far the thumb stands off the edge. */
const FULL = { reach: STRIP, gap: 3 };
/** Where there are only some 4px of padding, as in a row of tabs, a whole strip would lie on the buttons. */
const SLIM = { reach: 5, gap: 1 };
/** The corner that holds the handle of a box that can be resized: 15px in Chromium, 17px in Firefox. */
const HANDLE = 18;

export interface ThumbOptions {
  /** Which way it scrolls. A box that scrolls both ways gets a strip for each. */
  axis?: 'y' | 'x';
  /** A finer thumb that keeps inside about 4px of padding, for a row of tabs or a small menu. */
  slim?: boolean;
}

/**
 * What may stand between a strip and its scroller: the strip of the other axis, or a <style> that a library puts
 * before its own element (Radix does, and Emotion in server HTML).
 */
const between = (el: Element | null): el is HTMLElement =>
  el !== null && (el.classList.contains('scroll-strip') || el.localName === 'style');

/**
 * Makes `strip` the scrollbar of whatever stands right after it, also when that
 * is swapped for something else later. Returns a function that ends it.
 * ScrollThumb.tsx renders the strip in React, mountScrollThumb adds one by hand.
 */
export function followScroller(strip: HTMLElement, options: ThumbOptions = {}): () => void {
  let scroller: Element | null = null;
  let stop = () => {};
  const find = () => {
    let next = strip.nextElementSibling;
    while (between(next)) next = next.nextElementSibling;
    if (next === scroller) return;
    stop();
    scroller = next;
    stop = next instanceof HTMLElement ? follow(next, strip, options) : () => {};
  };
  const swaps = new MutationObserver(find);
  if (strip.parentElement) swaps.observe(strip.parentElement, { childList: true });
  find();
  return () => {
    swaps.disconnect();
    stop();
  };
}

/**
 * Adds the thumb to `scroller` without React and returns a function that removes
 * it. A second call for the same axis does nothing and returns a no-op.
 */
export function mountScrollThumb(scroller: HTMLElement, options: ThumbOptions = {}): () => void {
  const { axis = 'y', slim = false } = options;
  for (let before = scroller.previousElementSibling; between(before); before = before.previousElementSibling) {
    if (before.dataset.axis === axis) return () => {};
  }
  const strip = document.createElement('div');
  strip.className = 'scroll-strip';
  strip.dataset.axis = axis;
  strip.toggleAttribute('data-slim', slim);
  strip.dataset.still = '';
  strip.setAttribute('aria-hidden', 'true');
  const thumb = document.createElement('div');
  thumb.className = 'scrollbar-thumb';
  strip.append(thumb);
  scroller.before(strip);
  const stop = followScroller(strip, options);
  return () => {
    stop();
    strip.remove();
  };
}

function follow(scroller: HTMLElement, strip: HTMLElement, { axis = 'y', slim = false }: ThumbOptions): () => void {
  const thumb = strip.firstElementChild as HTMLElement;
  const down = axis === 'y';
  const { reach, gap } = slim ? SLIM : FULL;
  const listeners = new AbortController();
  const { signal } = listeners;
  let geometry = thumbGeometry(0, 0);
  /** Where the track begins, in px from the scroller's own start: past a border and a round corner. */
  let begins = 0;
  /** The scroll position at the start of the track: 0, or a negative number in a right-to-left row. */
  let origin = 0;
  /** How much of the edge's far end is not the thumb's but the browser's, for the resize handle. */
  let handle = 0;
  let idleTimer = 0;
  let fadeTimer = 0;
  let frame = 0;
  /** The mouse is at the edge. */
  let near = false;
  /** The press that is going on is the thumb's, and so is the click that ends it. */
  let pressed = false;
  let drag: { from: number; scroll: number } | null = null;

  const scrolled = () => (down ? scroller.scrollTop : scroller.scrollLeft) - origin;
  const go = (to: number, behavior: ScrollBehavior) =>
    scroller.scrollTo(down ? { top: to, behavior } : { left: to + origin, behavior });

  /**
   * Reads where the scroller stands and draws the thumb there. Everything is read
   * before anything is written, so a scroll costs one layout. Offsets and not
   * rectangles: a panel that is still growing open would be measured too small.
   */
  const place = () => {
    const style = getComputedStyle(scroller);
    const { clientWidth: width, clientHeight: height, clientLeft, clientTop } = scroller;
    const room = (radius: string, border: number) =>
      cornerRoom(Math.min((Number.parseFloat(radius) || 0) - border, width / 2, height / 2), gap);
    const first = down ? room(style.borderTopRightRadius, clientTop) : room(style.borderBottomLeftRadius, clientLeft);
    handle = (style.resize || 'none') === 'none' ? 0 : HANDLE;
    const last = Math.max(handle, room(style.borderBottomRightRadius, clientTop));
    const view = down ? height : width;
    const length = Math.max(0, view - first - last);
    const left = scroller.offsetLeft + clientLeft - strip.offsetLeft;
    const top = scroller.offsetTop + clientTop - strip.offsetTop;
    begins = first + (down ? clientTop : clientLeft);
    geometry = thumbGeometry(down ? scroller.scrollHeight : scroller.scrollWidth, view, length);
    origin = !down && style.direction === 'rtl' ? -geometry.end : 0;
    const at = thumbOffset(geometry, scrolled());

    const set = (on: HTMLElement, name: string, px: number) => on.style.setProperty(name, `${px}px`);
    set(strip, '--strip-l', length);
    set(strip, '--strip-x', down ? left + width - STRIP : left + first);
    set(strip, '--strip-y', down ? top + first : top + height - STRIP);
    set(thumb, '--thumb-h', geometry.height);
    set(thumb, '--thumb-y', at);
  };

  /** One pixel is the browser's rounding, and nothing that scrolls. */
  const scrolls = () => geometry.end > 1;

  // While it is shown it stays true: a list turns its page, and what stands above the scroller moves it.
  const sizes = new ResizeObserver(() => {
    place();
    if (!scrolls()) rest();
  });

  const rest = () => {
    sizes.disconnect();
    delete strip.dataset.active;
    strip.dataset.still = '';
  };

  const fade = () => {
    if (drag || near) return;
    delete strip.dataset.active;
    fadeTimer = window.setTimeout(rest, FADE_MS);
  };

  const show = () => {
    frame = 0;
    clearTimeout(idleTimer);
    clearTimeout(fadeTimer);
    const asleep = strip.dataset.still !== undefined;
    // There before it is measured: the reading settles its style, so the fade in has a start.
    delete strip.dataset.still;
    place();
    // In high contrast the browser's own bars stay, and the CSS takes this one away.
    if (!scrolls() || getComputedStyle(strip).display === 'none') return rest();
    strip.dataset.active = '';
    if (asleep) for (const box of [scroller, ...scroller.children, strip.offsetParent]) if (box) sizes.observe(box);
    idleTimer = window.setTimeout(fade, IDLE_MS);
  };

  const along = (event: PointerEvent) => (down ? event.clientY : event.clientX);

  /** A finger is never at the edge: it scrolls by swiping, and what lies there stays its own to tap. */
  const atEdge = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return false;
    const box = scroller.getBoundingClientRect();
    const off = down ? box.right - event.clientX : box.bottom - event.clientY;
    const toEnd = down ? box.bottom - event.clientY : box.right - event.clientX;
    return off >= 0 && off <= reach && toEnd >= handle;
  };

  const come = (to: boolean) => {
    near = to;
    strip.toggleAttribute('data-near', near);
    show();
  };

  scroller.addEventListener(
    'scroll',
    () => {
      frame ||= requestAnimationFrame(show);
    },
    { passive: true, signal },
  );

  scroller.addEventListener(
    'pointermove',
    (event) => {
      if (drag && geometry.travel > 0) {
        go(drag.scroll + ((along(event) - drag.from) * geometry.end) / geometry.travel, 'instant');
      } else if (event.buttons === 0 && atEdge(event) !== near) come(!near);
    },
    { signal },
  );
  scroller.addEventListener(
    'pointerleave',
    () => {
      if (near && !drag) come(false);
    },
    { signal },
  );

  scroller.addEventListener(
    'pointerdown',
    (event) => {
      if (event.button !== 0 || strip.dataset.active === undefined || !atEdge(event)) return;
      // Nothing under the thumb is pressed, selected or focused.
      event.preventDefault();
      event.stopPropagation();
      pressed = true;
      scroller.setPointerCapture(event.pointerId);
      place();
      const box = scroller.getBoundingClientRect();
      const at = along(event) - (down ? box.top : box.left) - begins;
      const start = thumbOffset(geometry, scrolled());
      if (at >= start && at <= start + geometry.height) {
        drag = { from: along(event), scroll: scrolled() };
        strip.dataset.dragging = '';
        return;
      }
      // Beside the thumb, on its track: it centres itself there.
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      go(scrollForTrackClick(geometry, at), calm ? 'instant' : 'smooth');
    },
    { capture: true, signal },
  );

  const letGo = (event: PointerEvent) => {
    if (!pressed) return;
    drag = null;
    delete strip.dataset.dragging;
    // The click of this press comes in the same task, right after it.
    setTimeout(() => {
      pressed = false;
    });
    come(atEdge(event));
  };
  scroller.addEventListener('pointerup', letGo, { signal });
  scroller.addEventListener('pointercancel', letGo, { signal });
  scroller.addEventListener(
    'click',
    (event) => {
      if (!pressed) return;
      event.preventDefault();
      event.stopPropagation();
    },
    { capture: true, signal },
  );

  return () => {
    listeners.abort();
    cancelAnimationFrame(frame);
    clearTimeout(idleTimer);
    clearTimeout(fadeTimer);
    rest();
    strip.removeAttribute('data-near');
    strip.removeAttribute('data-dragging');
  };
}
