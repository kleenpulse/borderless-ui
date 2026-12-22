/*! borderless-ui 1.2.0 | (c) 2026 Vxrcel | MIT | https://github.com/kleenpulse/borderless-ui */
// The mouse wheel for a row that scrolls sideways (a board's columns, a strip of
// chips, a long command). Put the returned ref on the scroller, and give it the
// classes `overflow-x-auto overscroll-x-contain`. Its scrollbar is a
// `<ScrollThumb axis="x" />` right before it.
//
// While the pointer is over the row, the wheel scrolls it sideways and stays with
// it at either end instead of scrolling the page. overscroll-x-contain does the
// same for touchpads and Shift + wheel.
//
// It acts only while the element really scrolls sideways, so a row that becomes
// a column at a breakpoint (lg:flex-col lg:overflow-visible) lets the wheel go.

import { useEffect, useRef } from 'react';

const LINE_HEIGHT_PX = 16;

export function useSidewaysScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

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

    // React attaches wheel handlers as passive, which cannot call preventDefault.
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  return ref;
}
