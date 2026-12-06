/*! borderless-ui 1.1.0 | (c) 2026 Vxrcel | MIT | https://github.com/kleenpulse/borderless-ui */
// A row that scrolls sideways (a board's columns, a strip of chips, a long
// command). Put the returned ref on the scroller, and give it the classes
// `scroll-x overflow-x-auto overscroll-x-contain`.
//
// - Its scrollbar shows only while it scrolls and fades out IDLE_MS after, like
//   the page scrollbar. borderless.css draws it; this sets data-scrolling.
// - While the pointer is over it, the mouse wheel scrolls it sideways, and the
//   wheel stays with it at either end instead of scrolling the page.
//   overscroll-x-contain does the same for touchpads and Shift + wheel.
//
// It acts only while the element really scrolls sideways, so a row that becomes
// a column at a breakpoint (lg:flex-col lg:overflow-visible) lets the wheel go.

import { useEffect, useRef } from 'react';

/** The page scrollbar's idle time (lib/scrollbar.ts). */
const IDLE_MS = 900;
const LINE_HEIGHT_PX = 16;

export function useSidewaysScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let hideTimer: number | null = null;
    const onScroll = () => {
      el.setAttribute('data-scrolling', '');
      if (hideTimer !== null) window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => el.removeAttribute('data-scrolling'), IDLE_MS);
    };

    const onWheel = (event: WheelEvent) => {
      // Ctrl + wheel zooms and Shift + wheel is already sideways; touchpads send their own deltaX.
      if (event.ctrlKey || event.shiftKey) return;
      if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;

      const overflowX = getComputedStyle(el).overflowX;
      if (overflowX !== 'auto' && overflowX !== 'scroll') return;
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;

      const step =
        event.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? event.deltaY * LINE_HEIGHT_PX
          : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
            ? event.deltaY * el.clientWidth
            : event.deltaY;

      // Keep the wheel even at either end, so reaching the edge never scrolls the page underneath.
      event.preventDefault();
      el.scrollLeft = Math.min(max, Math.max(0, el.scrollLeft + step));
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    // React attaches wheel handlers as passive, which cannot call preventDefault.
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      if (hideTimer !== null) window.clearTimeout(hideTimer);
      el.removeEventListener('scroll', onScroll);
      el.removeEventListener('wheel', onWheel);
    };
  }, []);

  return ref;
}
