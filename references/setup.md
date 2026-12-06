# Setup

How to wire the system into a project: the stylesheets, the fonts, the theme, the page scrollbar, icons, motion and the rule test. Next.js (App Router) and Vite are covered. Commands use Bun.

There is no `src/` directory. Files go at the project root:

```
styles/tokens.css               from assets/tokens.css, unchanged
styles/borderless.css           from assets/borderless.css, unchanged
styles/scrollbar.css            from assets/scrollbar.css, unchanged
styles/fonts.css                the @font-face rules below
assets/fonts/*.woff2            the font files
lib/motion.ts                   the motion constants
lib/scrollbar.ts                from assets/scrollbar.ts, with scrollbar.test.ts beside it
lib/sideways-scroll.ts          from assets/sideways-scroll.ts, when a row scrolls sideways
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

## Page scrollbar

On by default. The native page scrollbar is hidden, so there is no gutter and nothing jumps sideways when a page gets long enough to scroll. A 4px pill thumb lies over the right edge in a 12px strip. It fades in while the page scrolls and out 0.9 seconds after. With a mouse it also wakes at the edge, widens to 6px, can be dragged, and a click on the strip jumps there. On touch it only shows where you are. It is hidden from assistive tech: keyboard, wheel and touch scrolling stay the browser's own.

Three files, copied unchanged apart from imports and the test runner import:

| File | Goes to | What it is |
|---|---|---|
| `assets/scrollbar.css` | `styles/scrollbar.css` | Hides the native bar on `html` and draws the strip and thumb |
| `assets/scrollbar.ts` | `lib/scrollbar.ts` | `mountScrollbar()`, which adds the bar and returns a function that removes it |
| `assets/scrollbar.test.ts` | `lib/scrollbar.test.ts` | Five tests of the thumb's geometry, for `bun test` |

Import the CSS into the components layer, so the Tailwind utilities still come after it:

```css
@import "./scrollbar.css" layer(components);
```

The thumb's colours are set in `borderless.css`: `--scrollbar-thumb` is `ink-3` and `--scrollbar-thumb-active` is `ink-2`, the same inks as the inner scrollers. There is nothing to map.

Mount it once, at the root.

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

Notes:

- **One bar per page.** It tracks the window's scroll only. Inner scroll areas keep the thin pill from `borderless.css`, and are never hidden. A row that scrolls sideways hides its pill the same way this bar does: see [Sideways scrollers](#sideways-scrollers).
- **If the page scrolls inside a wrapper** (`h-screen overflow-y-auto` on a root element), the document never scrolls and the thumb never shows. Move the scroll to the document, or leave the page scrollbar out: drop both the mount and the `scrollbar.css` import, since that file is what hides the native bar.
- **No inline styles.** Script writes only `--thumb-h` and `--thumb-y`, through `style.setProperty`, which a strict CSP allows.
- **Z order.** The bar is `z-index: 60`, above the toast and popovers. A native `<dialog>` is in the browser's top layer, so it stays above the bar.
- **Reduced motion and print** are handled in the CSS: no fades, and no bar on paper.

These are the files the `mobile-scrollbar` skill ships, with the credit line added at the top. That skill's notes cover a JavaScript project and a plain HTML page.

## Sideways scrollers

A row that scrolls sideways (a board's columns, a strip of chips, a long command) follows the page scrollbar, not the inner scrollers: its thumb is hidden at rest, fades in while the row scrolls and out 0.9 seconds after. Hovering the hidden thumb still shows it in `ink-2`, so a mouse can find it and drag it. While the pointer is over the row, the mouse wheel scrolls it sideways and stays with it at either end, so reaching the edge never scrolls the page.

Copy `assets/sideways-scroll.ts` to `lib/sideways-scroll.ts`. The CSS is already in `borderless.css` (`.scroll-x`). Then, on each such row:

```tsx
import { useSidewaysScroll } from "@/lib/sideways-scroll";

const rowRef = useSidewaysScroll<HTMLDivElement>();

<div ref={rowRef} className="scroll-x flex gap-2 overflow-x-auto overscroll-x-contain">
```

Notes:

- **All three classes.** `scroll-x` hides the thumb, `overflow-x-auto` makes the row scroll, and `overscroll-x-contain` stops a touchpad or Shift + wheel at the edges as the hook stops the wheel.
- **A row that becomes a column** at a breakpoint (`lg:flex-col lg:overflow-visible`) is fine: the hook acts only while the row really scrolls sideways.
- **The cost:** while the pointer is over a wide row, the wheel scrolls the row, not the page. Keep tall areas (a whole board) in mind: the page still scrolls from anywhere else, and from the keyboard.
- **No inline styles.** The hook only sets and removes `data-scrolling`.
- **Reduced motion and forced colours** are handled in the CSS: no fade, and the browser's own bar in forced colours.
- **A row that shows its overflow some other way** (a fade at the edge, a "More" chip) may still hide its bar entirely with `[scrollbar-width:none] [&::-webkit-scrollbar]:hidden`.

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

Run it with `bun test`. In a project that already uses Vitest or Jest, change only the import from `'bun:test'`.

It checks six things:

1. It found components to read.
2. No `border`, `ring`, `divide` or `outline` class. `outline-none`, `outline-hidden`, `outline-offset-*` and any `outline` under a focus variant are allowed.
3. No `<hr>`.
4. No colour named by value: `bg-white`, `text-black/60`, `bg-[#111]`.
5. No Tailwind shadow (`shadow`, `shadow-md`, `drop-shadow-lg`). `shadow-float` and `shadow-none` are allowed.
6. Each surface scope sets `--ring` on its children, never on itself.

Comments are skipped, so a comment may talk about borders. Test and spec files are skipped. A finding names the file and the class.

It reads class-like tokens anywhere in the code, so a variable named `border` or `ring` is a finding too. Rename the variable.

## Content security policy

The system needs no inline style and no inline script, so it runs under a policy with no `'unsafe-inline'`:

- Set no `style=""` attribute. Sizes that change at run time are custom properties set through `style.setProperty`.
- Load the theme script as a file.
- Pick a select and dialog library that can run without adding a `<style>` element.
