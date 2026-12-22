---
name: borderless-ui
description: Build or restyle web UI with no lines at all - no borders, dividers, rings or rules. Surfaces are told apart by fill, space and radius, on absolute black and white, with four pale tints that each carry one meaning (confirmed, check first, changed by you, failed) and a selected state that turns inverse. The Ink design system from Get Me Hired as a skill - paste-ready Tailwind v4 tokens for light and dark, surface scopes that make any component right on a black card or a tint, component recipes, measured contrast, one thin overlay scrollbar for the page and every panel, and a test that fails the build when a line class appears. Use when the user says "/borderless-ui", "borderless UI", "build this with no borders", "no lines", "remove the borders from this UI", "flat UI with no dividers", "black and white dashboard", "use the Ink system", "make it look like get-me-hired", "tints that mean something", or asks for a tracker, checker, review tool, admin panel or dashboard where a state must be read at a glance.
license: MIT
metadata:
  author: Vxrcel
  version: "1.2.0"
  repository: https://github.com/kleenpulse/borderless-ui
---

# Borderless UI: No Lines, and Colour That Means Something

This skill makes an agent build interfaces the way Get Me Hired is built: a black rail, a white sheet, grey cards, and not one border anywhere. It copies two tested stylesheets, the overlay scrollbar and a rule test from `assets/`, wires fonts and theme to the project, builds with the recipes in `references/`, and proves the result in a real browser. The system inside is called Ink.

## When to Use

- The user invokes `/borderless-ui`, or asks for a UI with no borders, no dividers or no lines
- A new tool, tracker, checker, review screen, admin panel or dashboard where each item has a state a person must read at a glance
- Restyling a whole app that leans on `border`, `divide-*`, `ring-1` and coloured status text
- Reviewing a borderless UI for drift: a stray line, a raw colour, a tint used for looks, a second inverse card

**Do not use for:**

- **A project with its own established design system.** Two systems in one app is worse than either.
- **Part of an app.** A half-migrated app has cards with borders next to cards without. Migrate every screen, or none.
- **Pages that need imagery or brand colour.** Marketing pages, galleries, anything that sells with photos. This system has no imagery and no decorative colour.
- **Data-dense tables with many columns.** With no rules between cells, wide tables are hard to scan. Say so, and offer rows as rounded fills with fewer columns.
- **A quick skin on an app that already runs the Vxrcel house layer.** The `vxrcel-ui-design` skill has a lighter Ink skin for that.

## Core Principle

**Draw no line. Tell surfaces apart by fill, space and radius, and let colour appear only where it means something.** A border is the cheap way to separate two things. Without it, every separation has to be earned: a step on the fill ladder, 16px of space, a rounded shape. What is left is calm, and the few things that carry colour are read at once.

## The System in Six Decisions

1. **Black and white are absolute.** Ground and ink are `#000000` and `#ffffff`. Grey exists only as the two card steps and the two lighter text steps.
2. **No lines.** No border, divider, rule, ring or `<hr>`, in any state or theme. The one outline allowed is the keyboard focus ring.
3. **Tint means something.** Four pale tints, each with one meaning across the whole app. Colour is never decoration, and it is never text.
4. **Selected turns inverse.** The active tab, nav item or row takes the strongest opposite of the surface it sits on: black on white, white on black.
5. **One inverse card per screen.** The card a screen is about is the only black one (white in dark).
6. **Counts, not gauges.** Progress is a number with its total. A ring, a gauge and a progress arc are lines.

### Fills

| Role | Utility | Light | Dark | Used for |
|---|---|---|---|---|
| Ground | `bg-background` | `#ffffff` | `#000000` | The sheet. Also a block inside a card that holds its own controls |
| Card | `bg-card` | `#f4f4f4` | `#141414` | Cards, panes, the bottom bar |
| Nested | `bg-card-nested` | `#e9e9e9` | `#1f1f1f` | Anything inside a card: fields, secondary buttons, tags, banners |
| Ink | `text-foreground` | `#000000` | `#ffffff` | Primary text and icons |
| Ink 2 | `text-ink-2` | `#555555` | `#ababab` | Secondary text, labels, counts, idle icons |
| Ink 3 | `text-ink-3` | `#808080` | `#7a7a7a` | Placeholders and disabled meta only |
| Inverse | `bg-inverse`, `text-inverse-foreground` | black, white | white, black | The main action, the selected thing, the one inverse card |
| Signal | `bg-signal` | `#ff4386` | `#ff4386` | A dot. Nothing else |

### Tints

The same values in both themes. An app gives each tint one meaning and writes it down. These are the defaults:

| Tint | Fill / deep tile | Means | Mark |
|---|---|---|---|
| Lime | `#f8fbea` / `#e7ebd4` | Confirmed: passed, saved, backed | Check |
| Peach | `#fff0e3` / `#f0dbca` | Check before you act: partly, due, a warning | Half circle, or the warning triangle |
| Lilac | `#fdf3fe` / `#eddcee` | Changed or selected by you | Pencil, or none |
| Rose | `#ffe8ef` / `#ffd0df` | Failed, or can't be undone | Cross, or the warning triangle |
| None | `bg-card` / `bg-card-nested` | Not checked. No proof | Hollow circle |

"Not checked" has no colour. It is not an error. It is an honest empty space.

### Surface scopes

A surface that is not the ground carries one class, and everything inside it reads the same role names with the right values. A button, a tag, `text-ink-2` or the focus ring needs no extra class on a black card, a tint or the rail.

| Class | On | Inside it |
|---|---|---|
| `on-inverse` | The one inverse card, a selected row, the toast | The other theme's palette. An `on-inverse` inside an `on-inverse` is the ground again |
| `on-tint` | A tinted card, banner or pill (with a `bg-tint-*`) | Black text in both themes, nested fills as 7% black |
| `on-rail` | The navigation rail | White text in both themes, a white active pill |
| `on-float` | A menu, dialog, side panel or save bar | The theme's own palette, one step up in dark, and the one shadow |

## Rules

1. **No line classes.** No `border`, `ring`, `divide` or `outline` class, no `<hr>`, no dashed outline, no 1px rule. Focus variants of `outline` are the exception. `assets/borderless-rules.test.ts` fails the build on any of them.
2. **Separate with space first, then with a fill.** Groups 24px apart, cards 16px, rows inside a card 4px. Where rows must be told apart, each row is its own rounded fill.
3. **Roles only.** No hex, `rgb()`, `bg-white`, `bg-black`, `text-white` or `text-black` in a component. Never write a second colour for "text on a dark card": put the scope class on the surface.
4. **A tint is a fill behind black text.** Never coloured text, a coloured icon or a coloured line. A tinted surface takes `on-tint`.
5. **A tint is never the only sign.** Against the white sheet a tint measures about 1.1:1. Every tinted thing also carries its mark (an icon in the deep tile) and its word.
6. **Four tints, four meanings.** No tint for a category, a chart series, an avatar or a mood. Statuses that are not a check result use the grey ladder: "rejected" is not rose and "won" is not lime.
7. **Selected is inverse.** `bg-inverse text-inverse-foreground` for a pill, `on-inverse` for a row that holds more than text. No tinted or outlined selected state.
8. **One inverse card per screen, and one main action per view.** The main action is an inverse pill with a verb. A toast is inverse too, but it is not a card.
9. **The signal is a dot.** `size-2 rounded-pill bg-signal`, always beside a number or a label. It means "needs you now". It never fills a button, a tab or a card.
10. **Shadows mark only what floats.** Menus, dialogs, panels and the save bar get the one shadow through `on-float`. The toast adds it with `shadow-float`. No card has a shadow in any state.
11. **A block that holds its own controls steps back to the ground.** Inside a `bg-card` card, a block with buttons is `bg-background`, so its nested buttons can be seen.
12. **`ink-3` is never text someone must read.** Labels, counts and dates use `ink-2`.
13. **Links in running text keep their underline.** With no coloured text, nothing else marks a link (WCAG 1.4.1). A link drawn as a button or a nav item takes `no-underline`.
14. **Every field has a visible label.** A field's edge is only 1.10:1 against its card, so the label, the help line and the focus ring must always be there.
15. **Round, always.** Cards 20px, the rail 28px, tiles and blocks inside a card 12px, everything pressable a pill or a circle.
16. **Three faces, three weights.** Figtree for titles, buttons and readouts, Mozilla Text for prose, Cascadia Code for real data. Weights 400, 500 and 600. Nothing under 11px, and the 11px styles are uppercase and tracked.
17. **No imagery.** No photos, illustrations or fetched logos. A company is its name and its first letter in a tile.
18. **Both themes, both widths, every time.** Light and dark, 1280px and 360px.
19. **No `src/` directory, and Bun first.** Files go in the project's root `styles/`, `lib/`, `app/` and `components/`. Use `bun add` and `bun test` unless the project already uses another tool.
20. **Everything that scrolls has the overlay thumb, by default.** A native bar is a grey trough with a line at its edge, and its gutter shifts the layout sideways. In its place, a 4px pill in the surface's own `ink-3` lies over the edge of whatever is scrolling. The page gets it from `mountScrollbar()`, once. Every list, panel, dialog, text area and wide row gets it from a `<ScrollThumb />` right before the scroller, in the same positioned parent. Hide a native bar in no other way: a scroller with `scrollbar-width: none` and no strip has no bar at all. In a row that scrolls sideways the mouse wheel stays in the row at its ends (`useSidewaysScroll()`).

## What to Keep (Untouchables)

- **The token values** in `assets/tokens.css`. They were measured for contrast as a set. Don't soften the black or the white (`#111`, `#fafafa`), and don't add a grey.
- **The scope CSS** in `assets/borderless.css`, above all the rule that each scope sets `--ring` on its children and never on itself. A ring is drawn outside its element, so a surface's own ring belongs to whatever it sits on.
- **The radii** (12, 20, 28, pill), the spacing steps (4, 8, 12, 16, 24) and the three weights.
- **The motion constants** in `references/setup.md`.
- **The scrollbar files** (`assets/scrollbar.ts`, `scroll-thumb.ts`, `ScrollThumb.tsx`, `scrollbar.css`, `scrollbar.test.ts`). Change only imports, file locations and the test runner import. Keep the numbers, `aria-hidden`, what a finger touches (the page's bar takes pointer events only under `(hover: hover) and (pointer: fine)`, a strip never does), and the rule that script writes nothing but custom properties and data attributes.
- **The sideways wheel** (`assets/sideways-scroll.ts`). It acts only while the row really scrolls sideways, and leaves Ctrl + wheel and Shift + wheel to the browser.
- **The credit.** Each copied file starts with one line naming the skill, its licence and its source, and `tokens.css` holds one marker, `--borderless-ui`, that styles nothing. The MIT licence asks that the notice stays with copies. Keep both, and never add a badge, a link or any text a visitor can see. If the user asks to remove the marker, remove it.
- **The user's content.** Restyling changes classes, never copy, data, handlers, routes or accessible names.

## Method

1. **Recon the project.** Find: the framework and its entry point, the global stylesheet, whether Tailwind v4 is installed (this skill needs v4), any existing tokens or component library, how the theme is switched today, the test runner, and whether a CSP forbids inline styles. Count the line classes so the size of the job is known: `grep -rnE "\b(border|divide|ring)(-[a-z0-9/\[\]-]+)?\b|<hr" app components --include=*.tsx | wc -l`.
2. **Copy the stylesheets.** Put `assets/tokens.css`, `assets/borderless.css` and `assets/scrollbar.css` in the project's `styles/` folder, unchanged. In the global stylesheet, import them after Tailwind:
   ```css
   @import "tailwindcss";
   @import "./tokens.css";
   @import "./borderless.css";
   @import "./scrollbar.css" layer(components);
   ```
   Remove the old colour tokens and base rules they replace, and tell the user which.
3. **Wire the fonts and the theme** with [references/setup.md](references/setup.md): the three faces served from the app, the digits-only numerals face, `data-theme` on `<html>` (light, dark, or absent for "follow the system"), icons and the motion constants.
4. **Put in the scrollbar.** This is on by default, in two parts with one look. Copy `assets/scrollbar.ts`, `assets/scroll-thumb.ts` and `assets/scrollbar.test.ts` into `lib/`, and `assets/ScrollThumb.tsx` into `components/` with its import path changed (keep its `'use client'` line only in Next.js).

   The page's bar is mounted once, at the root.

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

   **Everything else that scrolls** (a list, the rail, a dialog's text, a side panel, a text area, a wide row) gets a strip right before it, in the same positioned parent:
   ```tsx
   <div className="relative">
     <ScrollThumb />
     <div className="max-h-80 overflow-y-auto overscroll-y-contain">…</div>
   </div>
   ```

   The recipes have theirs already. A scroller that is itself `sticky`, `fixed`, a `<dialog>` or a popover is split: the outer element keeps the place, and a child inside it scrolls. That and the other special cases, such as an app that scrolls inside a root wrapper, are in [references/setup.md](references/setup.md#everything-else-that-scrolls).

   Each thumb takes `ink-3` and `ink-2` from its surface, so there is no colour to set. Remove the old scrollbar rules this replaces (`::-webkit-scrollbar`, `scrollbar-width`, `scrollbar-gutter`, a `no-scrollbar` utility, a scrollbar library), and tell the user which. Leave the whole scrollbar out in one case only: the user asks to keep the native ones. Then leave out the `scrollbar.css` import as well, since that file is what hides them, and delete the last check of the rule test.

   If any row scrolls sideways (a board's columns, a strip of chips, a long command), also copy `assets/sideways-scroll.ts` into `lib/`. Such a row has `<ScrollThumb axis="x" />` before it, `overflow-x-auto overscroll-x-contain` and the ref from `useSidewaysScroll()`. See [references/setup.md](references/setup.md#rows-that-scroll-sideways).
5. **Write down the tint meanings** for this app, in its design doc or in a comment at the top of the component file. Use the defaults unless the app has a better word for each.
6. **Build with the recipes** in [references/components.md](references/components.md). Start with the basic pieces (button, card with its tones, icon tile, banner, field), then the shell, then the screens. Reach for a recipe before inventing a pattern.
7. **Replace each line as you go.** A border between two cards becomes space. A divider between rows becomes 4px of space, or each row its own fill. A bordered input becomes a nested pill with a label. An outlined selected state becomes inverse. Coloured status text becomes a tint with its mark and word, or plain text if it was never a check result.
8. **Add the rule test.** Copy `assets/borderless-rules.test.ts` into the project, set its constants (the folders to scan and the path of the stylesheet that holds the scopes), and run it. Fix every finding. It stays in the suite, so a later change can't bring a line back.
9. **Verify in a real browser.** At 1280px and 360px, in light and dark:
   - No visible line anywhere, and no shadow except on floats.
   - Tab through each surface: the focus ring is black on white surfaces and tints, white on black surfaces and the rail.
   - Every tinted thing has its mark and its word. Check the pairs against [references/contrast.md](references/contrast.md) if a new pair was made.
   - The page's scrollbar: on a long page the thumb fades in while scrolling and out about a second after. With a mouse, hovering the right edge widens it, and it can be dragged. A short page has no thumb. Going from a short page to a long one does not shift the layout sideways.
   - Everything else that scrolls, with each menu, dialog and panel open: the check in [references/setup.md](references/setup.md#check-it) returns an empty list on every screen. One scroller of each kind shows its thumb while it scrolls, in the ink of its surface, and really does scroll.
   - Each row that scrolls sideways: with the pointer over it, the mouse wheel scrolls it sideways and the page does not move at either end.
   - The console has no errors.
10. **Deliver.** Name the files added and changed, the tint meanings chosen, the old tokens and scrollbar rules removed, the scrollers that got a strip and any left without one (with the reason), anything invented that is not in this skill (so the user can decide if it joins the system), and the browser checks that passed.

The scrollbar files are the ones the `mobile-scrollbar` skill ships, with the credit line added at the top. If that skill is installed, its notes cover the edge cases (a JavaScript project, plain HTML, the z-index stack). For a `layoutId` pill that jumps while sliding, use `motion-pill-jump`.

## Worked Example

A settings card with a border, a divider, ruled rows, green status text and a blue button.

**Before:**

```tsx
<div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
  <h3 className="font-semibold">Notifications</h3>
  <hr className="my-3" />
  <div className="divide-y divide-gray-200">
    <div className="flex items-center justify-between py-2">
      <span>Email me a summary</span>
      <button className="rounded-md border px-3 py-1.5 text-sm">Change</button>
    </div>
    <div className="flex items-center justify-between py-2">
      <span>Weekly report</span>
      <button className="rounded-md border px-3 py-1.5 text-sm">Change</button>
    </div>
  </div>
  <p className="mt-3 text-sm text-green-600">Saved</p>
  <button className="mt-3 rounded-md bg-blue-600 px-3 py-1.5 text-white">Save</button>
</div>
```

**After:**

```tsx
<section className="flex flex-col gap-4 rounded-card bg-card p-card">
  <h2 className="type-card-title">Notifications</h2>
  <div className="flex flex-col gap-1">
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-tile bg-background p-3">
      <span className="type-body-strong">Email me a summary</span>
      <button type="button" className="inline-flex min-h-10 cursor-pointer items-center rounded-pill bg-card-nested px-5 type-button hover:brightness-95">Change</button>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-tile bg-background p-3">
      <span className="type-body-strong">Weekly report</span>
      <button type="button" className="inline-flex min-h-10 cursor-pointer items-center rounded-pill bg-card-nested px-5 type-button hover:brightness-95">Change</button>
    </div>
  </div>
  <div className="on-tint flex flex-wrap items-center gap-3 rounded-card bg-tint-lime px-4 py-3">
    <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-tile bg-tint-lime-deep">
      <Check size={18} strokeWidth={1.75} />
    </span>
    <p className="min-w-0 flex-1 type-body">Saved at 08:12.</p>
  </div>
  <button type="button" className="inline-flex min-h-10 cursor-pointer items-center self-start rounded-pill bg-inverse px-5 text-inverse-foreground type-button active:scale-[0.98]">Save changes</button>
</section>
```

The border and the shadow became the card's fill. The `<hr>` became 16px of space. The ruled rows became two ground-coloured blocks 4px apart, since each holds its own button. The green text became a lime banner with a check and words that say what happened. The blue button became the one inverse pill, with a verb.

## Self-Check Before You Deliver

Run these from the project root. Each is pass or fail.

1. `bun test borderless-rules` passes: no line class, no `<hr>`, no raw colour, no card shadow, the ring colour set on children only, and a strip for every scroller.
2. `grep -rnE "#[0-9a-fA-F]{3,8}\b|rgba?\(" app components --include=*.tsx` returns nothing.
3. Every element with a `bg-tint-` class also has `on-tint`, an icon, and a word that says the state.
4. `grep -rn "on-inverse" app components --include=*.tsx`: on each screen, at most one match is a card. The rest are selected rows and the toast.
5. `grep -rn "shadow-float\|on-float" app components --include=*.tsx`: every match is a menu, dialog, panel, save bar or toast.
6. `grep -rn "text-ink-3" app components --include=*.tsx`: every match is a placeholder or disabled meta.
7. `styles/tokens.css` has the same values as `assets/tokens.css` in this skill.
8. Every field has a `<label>` or an accessible name, and every icon-only button has one too.
9. `grep -rn "mountScrollbar(" app lib components` finds one call besides the definition in `lib/scrollbar.ts`, or none in an app that scrolls inside a root wrapper. `grep -rnE "scrollbar-width: ?none|no-scrollbar|scrollbar-hide" styles app components` finds it only in `styles/scrollbar.css`. Or the report says why the scrollbar was left out.
10. `bun test scrollbar` passes.
11. `grep -rnE "overflow-x-(auto|scroll)" app components --include=*.tsx`: every match also has `overscroll-x-contain` and a `useSidewaysScroll()` ref, with `<ScrollThumb axis="x" />` right before it.
12. The browser checks in step 9 of the method were run at both widths in both themes, and the report says which passed.
