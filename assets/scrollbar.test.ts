/*! borderless-ui 1.2.0 | (c) 2026 Vxrcel | MIT | https://github.com/kleenpulse/borderless-ui */
// Bun's runner by default. In a Vitest project, import from 'vitest' instead.
import { describe, expect, it } from 'bun:test';
import { cornerRoom, scrollForTrackClick, thumbGeometry, thumbOffset } from './scrollbar';

describe('the page scrollbar', () => {
  it('has no thumb when the page fits the window', () => {
    expect(thumbGeometry(800, 800)).toEqual({ height: 0, travel: 0, end: 0 });
    expect(thumbGeometry(500, 800).height).toBe(0);
  });

  it('sizes the thumb by the share of the page in view', () => {
    // A 796px track (2px gap at each end), half the page in view.
    const geometry = thumbGeometry(1600, 800);
    expect(geometry).toEqual({ height: 398, travel: 398, end: 800 });
  });

  it('keeps a thumb big enough to grab on a very long page', () => {
    expect(thumbGeometry(100_000, 800).height).toBe(32);
  });

  it('moves the thumb from the top gap to the bottom gap', () => {
    const geometry = thumbGeometry(1600, 800);
    expect(thumbOffset(geometry, 0)).toBe(2);
    expect(thumbOffset(geometry, 400)).toBe(201);
    expect(thumbOffset(geometry, 800)).toBe(400);
    // Overscroll on touch screens can go past either end.
    expect(thumbOffset(geometry, -50)).toBe(2);
    expect(thumbOffset(geometry, 900)).toBe(400);
  });

  it('centres the thumb on a click on the track', () => {
    const geometry = thumbGeometry(1600, 800);
    // The thumb is 398px tall, so a click at 201px puts its top at the top gap.
    expect(scrollForTrackClick(geometry, 201)).toBe(0);
    expect(scrollForTrackClick(geometry, 400)).toBe(400);
    expect(scrollForTrackClick(geometry, 790)).toBe(800);
  });
});

describe('the thumb of a panel', () => {
  it('sizes the thumb for a track that round corners make shorter than the view', () => {
    // A 696px track beside an 800px view: the thumb is still half of it, and the end is still 800px away.
    expect(thumbGeometry(1600, 800, 700)).toEqual({ height: 348, travel: 348, end: 800 });
  });

  it('has none where the corners leave no track', () => {
    expect(thumbGeometry(1600, 800, 4)).toEqual({ height: 0, travel: 0, end: 0 });
  });

  it('begins where a round corner no longer cuts it', () => {
    expect(cornerRoom(0, 3)).toBe(0);
    expect(cornerRoom(28, 3)).toBe(16);
    // The slim thumb stands 1px off the edge, so the same corner takes more of its track.
    expect(cornerRoom(22, 1)).toBe(16);
  });
});
