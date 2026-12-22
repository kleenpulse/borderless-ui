/*! borderless-ui 1.2.0 | (c) 2026 Vxrcel | MIT | https://github.com/kleenpulse/borderless-ui */
'use client'; // For Next.js. Delete this line in a project without server components.

import { useEffect, useRef } from 'react';
import { followScroller, type ThumbOptions } from './scroll-thumb';

/**
 * The page's thin thumb for anything else that scrolls. It goes right before the
 * scroller, in the same positioned parent:
 *
 *   <div className="relative">
 *     <ScrollThumb />
 *     <div className="max-h-80 overflow-y-auto overscroll-y-contain">...</div>
 *   </div>
 */
export function ScrollThumb({ axis = 'y', slim = false }: ThumbOptions) {
  const strip = useRef<HTMLDivElement>(null);
  useEffect(() => (strip.current ? followScroller(strip.current, { axis, slim }) : undefined), [axis, slim]);
  return (
    <div
      ref={strip}
      className="scroll-strip"
      data-axis={axis}
      data-slim={slim || undefined}
      data-still=""
      aria-hidden="true"
    >
      <div className="scrollbar-thumb" />
    </div>
  );
}
