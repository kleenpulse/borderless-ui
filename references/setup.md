# Setup

How to wire the system into a project: the stylesheets, the fonts, the theme, the scrollbar, icons, motion and the rule test. Next.js (App Router) and Vite are covered. Commands use Bun.

There is no `src/` directory. Files go at the project root:

```
styles/tokens.css               from assets/tokens.css, unchanged
styles/borderless.css           from assets/borderless.css, unchanged
styles/scrollbar.css            from assets/scrollbar.css, unchanged
styles/fonts.css                the @font-face rules below
assets/fonts/*.woff2            the font files
lib/motion.ts                   the motion constants
lib/scrollbar.ts                from assets/scrollbar.ts, with scrollbar.test.ts beside it
lib/scroll-thumb.ts             from assets/scroll-thumb.ts
lib/sideways-scroll.ts          from assets/sideways-scroll.ts, when a row scrolls sideways
components/ScrollThumb.tsx      from assets/ScrollThumb.tsx, with its import path changed
borderless-rules.test.ts        from assets/, at the root or beside the components
```

## Stylesheets

Tailwind CSS v4 is required (`@theme`, `@utility`). There is no `tailwind.config`.

In the global stylesheet (`app/globals.css` in Next.js, `styles/global.css` in Vite), with the paths set from that file:

```css
@import "tailwindcss";
@import "./fonts.css";
@import "./tokens.css";
@import "./borderless.css";
@import "./scrollbar.css" layer(components);
```

Remove what they replace: old colour variables, an old `@theme` block for colours and radii, base rules for `body`, `a` and `:focus-visible`. Keep anything the project needs that this system does not cover.

## Fonts

Three faces, served from the app and never from another site at run time: Figtree (titles, buttons, readouts), Mozilla Text (prose), Cascadia Code (real data). Only weights 400 to 600 are used.

Get the variable files from the Fontsource packages and copy them into the project:

```bash
bun add -d @fontsource-variable/figtree @fontsource-variable/mozilla-text @fontsource-variable/cascadia-code
```

Copy these six files from each package's `files/` folder into `assets/fonts/`:

```
figtree-latin-wght-normal.woff2            figtree-latin-ext-wght-normal.woff2
mozilla-text-latin-wght-normal.woff2       mozilla-text-latin-ext-wght-normal.woff2
cascadia-code-latin-wght-normal.woff2      cascadia-code-latin-ext-wght-normal.woff2
```

Ship the Latin Extended files too. People's names carry accents, and a fallback glyph in the middle of a name looks like a bug. The three packages can be removed again once the files are copied.

`styles/fonts.css`:

```css
@font-face {
  font-family: "Figtree";
  font-style: normal;
  font-weight: 300 900;
  font-display: swap;
  src: url("../assets/fonts/figtree-latin-wght-normal.woff2") format("woff2");
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329,
    U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: "Figtree";
  font-style: normal;
  font-weight: 300 900;
  font-display: swap;
  src: url("../assets/fonts/figtree-latin-ext-wght-normal.woff2") format("woff2");
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF,
    U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
}

@font-face {
  font-family: "Mozilla Text";
  font-style: normal;
  font-weight: 200 700;
  font-display: swap;
  src: url("../assets/fonts/mozilla-text-latin-wght-normal.woff2") format("woff2");
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329,
    U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: "Mozilla Text";
  font-style: normal;
  font-weight: 200 700;
  font-display: swap;
  src: url("../assets/fonts/mozilla-text-latin-ext-wght-normal.woff2") format("woff2");
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF,
    U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
}

/*
 * A count must not change width as it changes. This face holds only the digits
 * of Figtree, which are tabular. `.tabular` puts it first, so the digits come
 * from Figtree and the words around them stay in the body face.
 */
@font-face {
  font-family: "Ink Numerals";
  font-style: normal;
  font-weight: 300 900;
  font-display: swap;
  src: url("../assets/fonts/figtree-latin-wght-normal.woff2") format("woff2");
  unicode-range: U+0030-0039;
}

@font-face {
  font-family: "Cascadia Code";
  font-style: normal;
  font-weight: 200 700;
  font-display: swap;
  src: url("../assets/fonts/cascadia-code-latin-wght-normal.woff2") format("woff2");
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329,
    U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: "Cascadia Code";
  font-style: normal;
  font-weight: 200 700;
  font-display: swap;
  src: url("../assets/fonts/cascadia-code-latin-ext-wght-normal.woff2") format("woff2");
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF,
    U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
}
```

This works the same in Vite and in Next.js: both bundle a `url()` in CSS.

**Next.js with `next/font`.** The stylesheet reads `--font-figtree`, `--font-mozilla-text` and `--font-cascadia-code` first, and falls back to the family names above. So `next/font` can take the place of the three main `@font-face` pairs:

```tsx
import { Figtree, Mozilla_Text, Cascadia_Code } from "next/font/google";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin", "latin-ext"], display: "swap" });
const mozillaText = Mozilla_Text({ variable: "--font-mozilla-text", subsets: ["latin", "latin-ext"], display: "swap" });
const cascadiaCode = Cascadia_Code({ variable: "--font-cascadia-code", subsets: ["latin", "latin-ext"], display: "swap" });

// <html className={`${figtree.variable} ${mozillaText.variable} ${cascadiaCode.variable}`}>
```

`next/font` downloads the files at build time and serves them from the app. If the project's Next.js version does not list one of the faces, use the `@font-face` rules for it. Keep the Ink Numerals rule and its one Figtree file in every case: `next/font` can't declare a digits-only face.

## Theme

`data-theme` on `<html>` is `light`, `dark` or absent. Absent means "follow the system", and the CSS resolves it with `prefers-color-scheme`. Offer the three choices as a pill choice: System, Light, Dark.

**Vite or any static app.** Set the attribute before the first paint, from a copy of the setting in `localStorage`. In an app that draws everything on the client, call `applyTheme(readTheme())` at the top of the entry file, before `createRoot`: the page is empty until then, so nothing flashes. In a page whose HTML already holds content, run the same code from a classic `<script src>` in `<head>`, which blocks the first paint; a module script runs too late. A script file works under a strict CSP; an inline script needs a hash.

```ts
// theme.ts
const KEY = 'theme';

export type Theme = 'system' | 'light' | 'dark';

export function applyTheme(theme: Theme): void {
  const root = document.documentElement;
  if (theme === 'system') delete root.dataset.theme;
  else root.dataset.theme = theme;
}

export function readTheme(): Theme {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === 'light' || saved === 'dark' ? saved : 'system';
  } catch {
    return 'system';
  }
}

export function saveTheme(theme: Theme): void {
  try {
    if (theme === 'system') localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, theme);
  } catch {
    // Storage is off. The theme still applies for this visit.
  }
  applyTheme(theme);
}
```

```ts
// main.tsx, before createRoot
applyTheme(readTheme());
```

**Next.js.** Use `next-themes` with the attribute set to `data-theme`:

```tsx
<ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem>
```

It writes `light` or `dark` on `<html>`, which is what the tokens read. Add `suppressHydrationWarning` to `<html>`.

## Text size (optional)

Sizes are in `rem`, and controls use `min-height`, so one variable scales the whole interface. A text size setting offers 100%, 112.5% and 125%:

```ts
document.documentElement.style.setProperty('--text-scale', '112.5%');
```

Setting a custom property through the CSSOM is allowed under a strict style CSP. A `style=""` attribute is not. Check every screen at the largest size.

## Scrollbars

On by default, and one look for everything that scrolls. The native bars are hidden, so there is no gutter and nothing jumps sideways when a page or a panel gets long enough to scroll. A 4px pill thumb lies over the edge in a 12px strip. It fades in on scroll and out 0.9 seconds after. With a mouse it also wakes at the edge, widens to 6px, can be dragged, and a click on the strip jumps there. On touch it only shows where you are. It is hidden from assistive tech: keyboard, wheel and touch scrolling stay the browser's own.

Five files, copied unchanged apart from imports and the test runner import:

| File | Goes to | What it is |
|---|---|---|
| `assets/scrollbar.css` | `styles/scrollbar.css` | Hides the native bars and draws the strips and their thumbs |
| `assets/scrollbar.ts` | `lib/scrollbar.ts` | `mountScrollbar()`, which adds the page's bar and returns a function that removes it |
| `assets/scroll-thumb.ts` | `lib/scroll-thumb.ts` | The thumb of anything else that scrolls |
| `assets/ScrollThumb.tsx` | `components/ScrollThumb.tsx` | The same as a React component. It imports from `@/lib/scroll-thumb` there, and keeps its `'use client'` line only in Next.js |
| `assets/scrollbar.test.ts` | `lib/scrollbar.test.ts` | Eight tests of the thumb's geometry, for `bun test` |

Import the CSS into the components layer, so the Tailwind utilities still come after it:

```css
@import "./scrollbar.css" layer(components);
```

The whole file goes there, the rules for `html` too: they have to win over the base layer, where `borderless.css` keeps a thin bar for a scroller that has no strip.

There is no colour to set. `borderless.css` gives each thumb the `ink-3` of the surface it lies on, and `ink-2` under a mouse, so it is right on the rail, a float, a tint and the inverse card.

### The page

Mount its bar once, at the root.

**Vite or plain React** (`main.tsx`, before `createRoot`):

```ts
import { mountScrollbar } from "@/lib/scrollbar";
mountScrollbar();
```

**Next.js App Router** (a client component rendered once in `app/layout.tsx`, inside `<body>`):

```tsx
"use client";
import { useEffect } from "react";
import { mountScrollbar } from "@/lib/scrollbar";

export function PageScrollbar() {
  useEffect(() => mountScrollbar(), []);
  return null;
}
```

The CSS hides the native bar from the first paint, so nothing shifts when the effect runs. A second mount does nothing, and StrictMode's double effect is safe: the cleanup removes the first bar.

It tracks the window's scroll only. If the app scrolls inside a root wrapper (`h-screen overflow-y-auto`), the document never scrolls: leave `mountScrollbar()` out and give the wrapper a strip, like any panel.

### Everything else that scrolls

A strip stands right before the scroller, in the same parent, and that parent is positioned:

```tsx
import { ScrollThumb } from "@/components/ScrollThumb";

<div className="relative">
  <ScrollThumb />
  <div className="max-h-80 overflow-y-auto overscroll-y-contain">…</div>
</div>
```

It belongs to whatever stands after it, also when that is loaded late or swapped, so put nothing between the two. It needs no ref, and the scroller can stay in a server component. If the project has one container that its panels scroll in, put the strip there, and every panel has it at once.

| The scroller | What to do |
|---|---|
| is itself `sticky`, `fixed`, a `<dialog>` or a popover | Split it. The outer element keeps the place, the fill and the corners, and a child inside it scrolls and has the strip. The rail, the side panel and the select in [components.md](components.md) are built this way |
| stands in a flex or grid parent | The `relative` wrapper takes its place there, so its `flex-1`, `min-w-0` or `min-h-0` moves to the wrapper. Without it the wrapper grows with its content, and nothing scrolls |
| fills a surface with round corners | `rounded-[inherit]`. The track stops short of the corners |
| sits in a padded card or dialog | Take it out to the edge and pad it again: `-mr-5` on the wrapper and `pr-5` on the scroller in a `p-5` dialog. The thumb then lies in the margin and not on the words |
| has only 4 to 6px of padding, such as a select's list or a strip of chips | `<ScrollThumb slim />`, which keeps to that padding |
| scrolls both ways | Two strips before it, `<ScrollThumb />` and `<ScrollThumb axis="x" />` |
| is a `<textarea>` | A strip like any other. Its resize handle stays the browser's. One that grows with its text and never scrolls gets `overflow-hidden` instead |
| holds something with a z-index above 5, such as a sticky header | `isolate` on the scroller, or that lies over the thumb |
| comes from a library that only gives you a ref | `mountScrollThumb(el, { axis })` from `@/lib/scroll-thumb` in an effect that returns its cleanup |

A scroller that is given no strip keeps a thin native pill from `borderless.css`, so nothing is ever left without a bar. That is for parts the project does not own. Hide a native bar in no other way: with `scrollbar-width: none` or a `no-scrollbar` utility a scroller has no bar at all.

Notes on both:

- **No inline styles.** Script writes only custom properties (`--thumb-…`, `--strip-…`) through `style.setProperty`, which a strict CSP allows, and data attributes.
- **Z order.** The page's bar is `z-index: 60`, above the toast and popovers. A native `<dialog>` is in the browser's top layer, so it stays above the bar. While a dialog that is not native (`aria-modal="true"` on a `<div>`) is in the page, the bar is gone. A strip is `z-index: 5` inside its own parent.
- **Reduced motion, high contrast and print** are handled in the CSS: no fades, the browser's own bars in forced colours, and no thumb on paper.

These are the files the `mobile-scrollbar` skill ships, with the credit line added at the top. That skill's notes cover a JavaScript project and a plain HTML page.

### Rows that scroll sideways

A row that scrolls sideways (a board's columns, a strip of chips, a long command) has the same thumb, along its bottom edge. It also keeps the mouse wheel: while the pointer is over the row, the wheel scrolls it sideways and stays with it at either end, so reaching the edge never scrolls the page.

Copy `assets/sideways-scroll.ts` to `lib/sideways-scroll.ts`. Then, on each such row:

```tsx
import { ScrollThumb } from "@/components/ScrollThumb";
import { useSidewaysScroll } from "@/lib/sideways-scroll";

const rowRef = useSidewaysScroll<HTMLDivElement>();

<div className="relative min-w-0">
  <ScrollThumb axis="x" />
  <div ref={rowRef} className="flex gap-4 overflow-x-auto overscroll-x-contain pb-3">…</div>
</div>
```

Notes:

- **Room for the thumb.** The 12px below the row (`pb-3`) are the thumb's. A strip of chips takes `slim` and 4px all round instead: see [components.md](components.md#scrollbars).
- **Both classes.** `overflow-x-auto` makes the row scroll, and `overscroll-x-contain` stops a touchpad or Shift + wheel at the edges as the hook stops the wheel.
- **A row that becomes a column** at a breakpoint (`lg:flex-col lg:overflow-visible`) is fine: the hook and the thumb act only while the row really scrolls sideways.
- **The cost:** while the pointer is over a wide row, the wheel scrolls the row, not the page. Keep tall areas (a whole board) in mind: the page still scrolls from anywhere else, and from the keyboard.

### Check it

Run this in the page, on every screen, with its menus, dialogs and panels open. It names each scroller that has no strip or loses room to a native bar, and must return an empty list. Headless Chromium hides native bars by itself, so launch it with `ignoreDefaultArgs: ['--hide-scrollbars']`, or lost room can't show.

```js
[...document.querySelectorAll('body *')].filter((el) => {
  const css = getComputedStyle(el);
  const px = (value) => parseFloat(value) || 0;
  if (![css.overflowX, css.overflowY].some((value) => value === 'auto' || value === 'scroll')) return false;
  if (el.getClientRects().length === 0) return false;
  const lost = Math.max(
    el.offsetWidth - el.clientWidth - px(css.borderLeftWidth) - px(css.borderRightWidth),
    el.offsetHeight - el.clientHeight - px(css.borderTopWidth) - px(css.borderBottomWidth),
  );
  let before = el.previousElementSibling;
  while (before?.localName === 'style') before = before.previousElementSibling;
  return lost > 1 || !before?.classList.contains('scroll-strip');
}).map((el) => el.outerHTML.slice(0, 120));
```

### A project on 1.1.0

There, inner scrollers kept a thin native pill, and a row had the class `scroll-x`. Copy the new files over the old ones, give each scroller its `<ScrollThumb />`, split the rail, the side panel and the select as [components.md](components.md) now shows, and drop `scroll-x`, which no longer exists. The rule test names every file that still has a bare scroller.

## Icons

`lucide-react` only, imported one by one.

```bash
bun add lucide-react
```

- Stroke 1.75, in the ink colour (`currentColor`).
- 18px in tiles, circles and the rail. 16px in buttons. 13 to 14px in tags and labels.
- An icon that carries meaning sits in a tile, and the tile's fill carries the tint.
- The marks: check (confirmed), half circle (check first), hollow circle (not checked), cross (failed), warning triangle (on warning and failure banners).
- Every icon in the rail and in a button has a text label or an accessible name.

## Motion

Motion is optional. With it, use `motion` (`bun add motion`) and keep every spring and ease in one file:

```ts
// lib/motion.ts
/** The inverse pill sliding between items in a pill row and in the rail. */
export const TAB_SPRING = { type: 'spring', stiffness: 350, damping: 30 } as const;

/** A dialog growing from its trigger. */
export const DIALOG_SPRING = { type: 'spring', stiffness: 320, damping: 34, mass: 0.8 } as const;

/** A toast arriving. */
export const BANNER_SPRING = { type: 'spring', stiffness: 420, damping: 34 } as const;

/** Entrances and popovers. The same curve as `ease-out-quint` in the CSS. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
```

What moves:

- **The rail pill slides** to the picked item with `TAB_SPRING` (one shared `layoutId`).
- **Selection is a fill change.** A row or pill turning inverse changes its fill and text over 150ms. It does not move.
- **Hover is a fill step.** Press: scale 0.98 on pills, 0.95 on circles.
- **The side panel** slides 24px from the right while fading in, over 320ms (`animate-panel-in`).
- **The signal dot** pulses (opacity 1 to 0.4 and back, every 2 seconds) only while something runs (`animate-signal-dot`).
- **Content that is being checked does not animate.** A number or a document that moves is one nobody trusts. Swap it with a short cross-fade at most.

To keep the motion library out of the first load, use `LazyMotion` with `m` from `motion/react-m`. Until it arrives the pill moves without sliding.

**Reduced motion has three layers:**

1. The CSS backstop in `borderless.css` clamps every animation and transition to about 1ms under `prefers-reduced-motion: reduce`.
2. `<MotionConfig reducedMotion="user">` around the app.
3. The app's own setting, if it has one: `reducedMotion="always"` when it is on.

## The rule test

Copy `assets/borderless-rules.test.ts` into the project. Set the constants at its top, or pass them as environment variables:

| Constant | Environment variable | Default | What it is |
|---|---|---|---|
| `ROOT` | `BORDERLESS_ROOT` | the working directory | The project root |
| `SCAN` | `BORDERLESS_SCAN` | `app,components` | The folders that hold `.tsx` and `.jsx` files |
| `STYLESHEET` | `BORDERLESS_CSS` | `styles/borderless.css` | The stylesheet that holds the surface scopes |
| `NO_STRIP` | `BORDERLESS_NO_STRIP` | none | Files with a scroller that needs no strip, each for a reason: a text box that grows with its text, or a part that draws a bar of its own |

Run it with `bun test`. In a project that already uses Vitest or Jest, change only the import from `'bun:test'`.

It checks seven things:

1. It found components to read.
2. No `border`, `ring`, `divide` or `outline` class. `outline-none`, `outline-hidden`, `outline-offset-*` and any `outline` under a focus variant are allowed.
3. No `<hr>`.
4. No colour named by value: `bg-white`, `text-black/60`, `bg-[#111]`.
5. No Tailwind shadow (`shadow`, `shadow-md`, `drop-shadow-lg`). `shadow-float` and `shadow-none` are allowed.
6. Each surface scope sets `--ring` on its children, never on itself.
7. No file has more scrollers (`overflow-auto`, `overflow-y-scroll` and the like, or a `<textarea>`) than `<ScrollThumb />` strips. If the user asked to keep the native scrollbars, delete this check.

Comments are skipped, so a comment may talk about borders. Test and spec files are skipped. A finding names the file and the class.

It reads class-like tokens anywhere in the code, so a variable named `border` or `ring` is a finding too. Rename the variable.

## Content security policy

The system needs no inline style and no inline script, so it runs under a policy with no `'unsafe-inline'`:

- Set no `style=""` attribute. Sizes that change at run time are custom properties set through `style.setProperty`.
- Load the theme script as a file.
- Pick a select and dialog library that can run without adding a `<style>` element.
