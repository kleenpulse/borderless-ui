# Component recipes

Class strings for every control and piece. They come from a shipped app and were checked in a browser in both themes. Sizes are minimums (`min-h-*`), so controls grow with the text size setting.

Icons are `lucide-react`, at `strokeWidth={1.75}`: 18px in tiles, circles and the rail, 16px in buttons, 14px in tags. `cx` joins class names and skips empty ones.

## States

Every interactive part has these:

| State | Treatment |
|---|---|
| Hover | One step on the fill ladder: no fill to nested, or a filled control slightly darker (`hover:brightness-95`) |
| Pressed | Scale 0.98 on pills, 0.95 on circles |
| Focus (keyboard) | A 2px ring with a 2px gap, in the ink of the surface it sits on. It comes from the base layer: add nothing. The only outline in the system |
| Selected | Inverse fill and text, plus a check icon where the choice is one of several pills. `aria-current`, `aria-pressed` or a real radio input set |
| Disabled | 45% opacity, no pointer events, and a line that says why |

## Buttons

```tsx
const PRESSABLE =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-pill transition-[transform,background-color,opacity] duration-150 ease-out-quint active:scale-[0.98] disabled:pointer-events-none disabled:opacity-45';

const BUTTON_VARIANTS = {
  // The main action. One per view, with a verb. Inside the inverse card it is white by itself.
  primary: 'min-h-10 bg-inverse px-5 text-inverse-foreground type-button',
  // Most buttons sit inside a card, so nested is their fill.
  secondary: 'min-h-10 bg-card-nested px-5 text-foreground type-button hover:brightness-95',
  // For "Undo" or "Delete" beside a stronger button.
  quiet: 'min-h-9 bg-transparent px-1 type-button underline-offset-4 hover:underline',
  // Rose means "can't be undone". A fill behind black text, never red text. Only inside a confirm dialog.
  destructive: 'on-tint min-h-10 bg-tint-rose-deep px-5 type-button hover:brightness-95',
};

<button type="button" className={cx(PRESSABLE, BUTTON_VARIANTS.primary)}>
  <Save size={16} strokeWidth={1.75} aria-hidden />
  Save profile
</button>
```

**Icon button.** A 40px circle. Always has an accessible name and a tooltip.

```tsx
<button type="button" aria-label="Close" title="Close"
  className={cx(PRESSABLE, 'size-10 shrink-0 bg-card-nested text-foreground hover:brightness-95 active:scale-95')}>
  <X size={18} strokeWidth={1.75} aria-hidden />
</button>
```

## Pill choice

One of several. A real radio input inside each label, so arrow keys work. Picked is inverse with a check. Idle has no fill.

```tsx
<fieldset>
  <legend className="mb-1.5 type-body-strong">Theme</legend>
  <div className="flex flex-wrap gap-2">
    {options.map((option) => (
      <label key={option}
        className={cx(
          'inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-pill px-4 type-button transition-colors duration-150 ease-out-quint',
          'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring',
          value === option ? 'bg-inverse text-inverse-foreground' : 'text-ink-2 hover:bg-card-nested hover:text-foreground',
        )}>
        <input type="radio" name="theme" checked={value === option} onChange={() => onChange(option)} className="sr-only" />
        {value === option && <Check size={16} strokeWidth={1.75} aria-hidden />}
        {labels[option]}
      </label>
    ))}
  </div>
</fieldset>
```

The radio is hidden, so the label draws the focus ring with `has-[:focus-visible]`. That is a focus variant, so the rule test allows it.

## Toggle pill

Each pill shows or hides something, such as a column filter. On is the nested fill and a check, not inverse: with everything shown nothing is picked, so a row of black pills would shout about the default.

```tsx
<button type="button" aria-pressed={on} onClick={toggle}
  className={cx(
    'inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-pill px-4 type-button transition-colors duration-150 ease-out-quint',
    on ? 'bg-card-nested text-foreground hover:brightness-95' : 'text-ink-2 hover:text-foreground',
  )}>
  {on && <Check size={16} strokeWidth={1.75} aria-hidden />}
  {label}
</button>
```

## Fields

A nested pill with its label always above it. No border in any state. Not valid: the field turns rose, and a line under it starts with the cross and gives the reason.

```tsx
const INPUT =
  'min-h-10 w-full min-w-0 rounded-pill bg-card-nested px-4 text-foreground placeholder:text-ink-3 type-body aria-[invalid=true]:bg-tint-rose aria-[invalid=true]:text-on-tint';

<div className="flex flex-col gap-1.5">
  <label htmlFor={id} className="type-body-strong">Email</label>
  <input id={id} className={INPUT} aria-invalid={error ? true : undefined}
    aria-describedby={[help && `${id}-help`, error && `${id}-error`].filter(Boolean).join(' ') || undefined} />
  {error && (
    <p id={`${id}-error`} className="flex items-start gap-1.5 type-small">
      <X size={14} strokeWidth={1.75} aria-hidden className="mt-0.5 shrink-0" />
      {error}
    </p>
  )}
  {help && <p id={`${id}-help`} className="max-w-[68ch] text-ink-2 type-small">{help}</p>}
</div>
```

**Text area:** 12px corners in place of the pill.

```
min-h-24 w-full resize-y rounded-tile bg-card-nested px-4 py-3 text-foreground placeholder:text-ink-3 type-body
```

**A field on the ground** (outside any card) is `bg-card` in place of `bg-card-nested`.

**Chip list** (roles, skills, tags the user types): chosen items sit above the field as nested pills, each with its own remove button.

```tsx
<li className="inline-flex min-h-9 items-center gap-1 rounded-pill bg-card-nested py-1 pr-1 pl-3.5 type-button">
  {value}
  <button type="button" aria-label={`Remove ${value}`} className="flex size-7 cursor-pointer items-center justify-center rounded-pill hover:bg-background">
    <X size={14} strokeWidth={1.75} aria-hidden />
  </button>
</li>
```

## Select

Never a native `<select>`: its open list is drawn by the browser and can't take the system. Use a headless select (Base UI or Radix) and style the parts:

| Part | Classes |
|---|---|
| Button | `inline-flex min-h-10 min-w-0 cursor-pointer items-center justify-between gap-2 rounded-pill bg-card-nested pr-3 pl-4 text-left type-body hover:brightness-95`, with a 16px chevron in `text-ink-2` |
| List | `on-float flex max-h-80 flex-col gap-0.5 overflow-y-auto rounded-card p-1.5`, at least as wide as the button, 6px below it |
| Row | `flex min-h-10 cursor-pointer items-center gap-2 rounded-pill pr-4 pl-3 type-body select-none` |
| Highlighted row | `bg-card-nested` (one step on the fill ladder) |
| Selected row | `bg-inverse text-inverse-foreground`, with a 16px check in a `size-4` slot that every row keeps |

Arrows, a letter to jump, Enter and Escape work, and focus returns to the button. If the app has a strict CSP, pick a library that can run without adding a `<style>` element.

## Checkbox

A glyph, not a border: an empty rounded square at icon stroke weight in `ink-2`, or an inverse filled square with a tick. The real input lies on top of it, see-through, so the label, Space and screen readers work as before, and the focus ring follows the 5px corners. In forced colours the browser's own box comes back and the glyph is hidden.

```tsx
<span className="relative grid size-5 shrink-0 place-items-center">
  <input type="checkbox" checked={checked} onChange={onChange}
    className="absolute inset-0 m-0 size-full cursor-pointer appearance-none rounded-[5px] forced-colors:appearance-auto" />
  <svg viewBox="0 0 20 20" aria-hidden className={cx('pointer-events-none size-5 forced-colors:hidden', checked ? 'text-inverse' : 'text-ink-2')}>
    {checked ? (
      <>
        <rect width="20" height="20" rx="5" fill="currentColor" />
        <path d="M5.5 10.25l3 3 6-6.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-inverse-foreground" />
      </>
    ) : (
      <rect x="0.875" y="0.875" width="18.25" height="18.25" rx="4.125" fill="none" stroke="currentColor" strokeWidth="1.75" />
    )}
  </svg>
</span>
```

Keep it controlled: the glyph follows `checked`, so a box without that prop can't draw a stale tick.

## Card

A fill and a radius. No border, no shadow, in any state.

```tsx
const SURFACES = {
  plain: 'bg-card text-foreground',
  inverse: 'on-inverse', // the one card a screen is about
  lime: 'on-tint bg-tint-lime',
  peach: 'on-tint bg-tint-peach',
  lilac: 'on-tint bg-tint-lilac',
  rose: 'on-tint bg-tint-rose',
};

<section className={cx('rounded-card p-card', SURFACES[tone])}>…</section>
```

Don't pass a second `p-*` class to a card through `className`: both classes stay, and the stylesheet's order decides which wins. Give the card component a prop for it.

**A block inside a card that holds its own controls** steps back to the ground, so its nested buttons can be seen:

```
rounded-tile bg-background p-3
```

## Pieces

**Icon tile.** A 36px squircle holding one 18px icon. An icon that carries meaning sits in a tile, and the tile's fill carries the tint.

```tsx
<span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-tile bg-card-nested">
  <Circle size={18} strokeWidth={1.75} aria-hidden />
</span>
```

With a meaning, the fill is the tint's deep step: `bg-tint-lime-deep`, `bg-tint-peach-deep`, `bg-tint-lilac-deep`, `bg-tint-rose-deep`. A larger monogram tile is `size-11`.

**Eyebrow.** The name of a group inside a card.

```
text-ink-2 type-eyebrow
```

**Signal dot.** Always beside a number or a label. Add `animate-signal-dot` only while something runs.

```
size-2 shrink-0 rounded-pill bg-signal
```

**Readout pill.** A count or a state, with an optional signal dot: `SAVED 08:12`, `RUNNING`.

```
inline-flex min-h-8 items-center gap-2 rounded-pill bg-card-nested px-3 type-readout
```

**Tag.** A soft fact about an item.

```
inline-flex min-h-7 items-center gap-1.5 rounded-pill bg-card-nested px-3 text-foreground type-small
```

**Unverified tag.** Something that could not be checked. No tint: the hollow circle and the words carry it.

```tsx
<span className="inline-flex min-h-7 items-center gap-1.5 rounded-pill bg-card-nested px-3 text-ink-2 type-small">
  <Circle size={14} strokeWidth={1.75} aria-hidden />
  Pay unknown
</span>
```

**Stat pill.** An icon in a ground-coloured circle, then the value over its name.

```tsx
<div className="flex min-h-12 items-center gap-2.5 rounded-pill bg-card-nested py-1 pr-4 pl-1.5">
  <span className="flex size-9 shrink-0 items-center justify-center rounded-pill bg-background">
    <Clock size={18} strokeWidth={1.75} aria-hidden />
  </span>
  <span className="flex min-w-0 flex-col">
    <span className="type-body-strong tabular">4h old</span>
    <span className="text-ink-2 type-small">Posted</span>
  </span>
</div>
```

**Row.** A pill, 52px tall: a 40px circle holding an icon or a letter, then a title over a readout. Picked: the whole row turns inverse. Inside the inverse card that is the ground colour again, with no extra class.

```tsx
<button type="button" aria-pressed={selected} onClick={onSelect}
  className={cx(
    'flex min-h-13 shrink-0 cursor-pointer items-center gap-3 rounded-pill py-1 pr-4 pl-1.5 text-left transition-colors duration-150 ease-out-quint',
    selected ? 'on-inverse' : 'hover:bg-card-nested',
  )}>
  <span className="flex size-10 shrink-0 items-center justify-center rounded-pill bg-card-nested">
    <Mail size={18} strokeWidth={1.75} aria-hidden />
  </span>
  <span className="flex min-w-0 flex-col">
    <span className="type-body-strong">To write</span>
    <span className="text-ink-2 type-readout">8 people</span>
  </span>
</button>
```

A row whose circle carries a meaning swaps the circle's classes for `on-tint bg-tint-peach-deep` (or another deep tint).

**Banner.** An icon tile, one sentence, and its buttons. A banner often sits inside a card, so its plain fill is the nested step.

```tsx
const BANNER_TONES = {
  info: 'bg-card-nested text-foreground',
  confirmed: 'on-tint bg-tint-lime',
  warning: 'on-tint bg-tint-peach',
  failure: 'on-tint bg-tint-rose',
};
const BANNER_TILES = {
  info: 'bg-background',
  confirmed: 'bg-tint-lime-deep',
  warning: 'bg-tint-peach-deep',
  failure: 'bg-tint-rose-deep',
};

<div className={cx('flex flex-wrap items-center gap-3 rounded-card px-4 py-3', BANNER_TONES[tone])}>
  <span aria-hidden className={cx('flex size-9 shrink-0 items-center justify-center rounded-tile', BANNER_TILES[tone])}>
    <TriangleAlert size={18} strokeWidth={1.75} aria-hidden />
  </span>
  <p className="min-w-0 flex-1 basis-56 type-body">{children}</p>
  {action}
</div>
```

A failure banner names the cause. A button inside a tinted banner is the plain secondary button: `on-tint` gives it the right fill.

**Reason line.** One line of small text under anything the app refused or flagged, starting with the cause. Use `role="alert"` when it answers a button the user pressed.

```tsx
<p role={alert ? 'alert' : undefined} className="flex items-start gap-1.5 type-small">
  <X size={14} strokeWidth={1.75} aria-hidden className="mt-0.5 shrink-0" />
  250 is not in any saved fact.
</p>
```

**Status chip.** For a status that is not a check result (draft, sent, closed). Never tinted: a leading glyph and the grey ladder.

```
inline-flex min-h-7 items-center gap-1.5 rounded-pill bg-card-nested px-3 type-readout
```

Open statuses use `text-foreground` with a hollow circle, a filled circle, an arrow or a check. Closed statuses use a dash and `text-ink-2`.

**Empty state.** A centred card, 360px at most: a 48px tile with the hollow circle, a card title, one line of help, one button. It never shows sample or invented data.

```tsx
<div className="mx-auto flex max-w-[360px] flex-col items-center gap-3 rounded-card bg-card px-6 py-10 text-center">
  <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-tile bg-card-nested text-ink-2">
    <Circle size={18} strokeWidth={1.75} aria-hidden />
  </span>
  <h2 className="type-card-title">Nothing here yet</h2>
  <p className="text-ink-2 type-body">Run a check to fill this list.</p>
  {action}
</div>
```

## Floats

Only what floats has a shadow, and `on-float` brings it. In dark a float also steps up to `#1f1f1f`, with its own card and nested steps above that, so a menu inside it can still show a hover and a picked item.

**Menu.**

```
on-float flex w-44 flex-col gap-1 rounded-card p-2
```

Its rows: `flex min-h-10 items-center gap-3 rounded-pill px-3 no-underline type-button`, hover `hover:bg-card`, current `bg-inverse text-inverse-foreground`.

**Dialog.** A native `<dialog>` opened with `showModal()`, so it sits on top of anything else and the scrim comes from `dialog::backdrop` (28% black in light, 60% in dark).

```
on-float m-auto max-h-[calc(100dvh-2*var(--gutter))] w-[min(440px,calc(100vw-2*var(--gutter)))] flex-col gap-4 overflow-hidden rounded-card p-5 open:flex
```

A title in `type-card-title`, one sentence in `type-body` (it scrolls inside the dialog when long, so the buttons never leave the screen), then Cancel (secondary) and the verb: destructive for what can't be undone, else primary. Focus starts on Cancel and returns to the control that asked. Cancel, Escape and a click on the scrim all mean no. Never use the browser's `confirm()`: it can't take the system.

**Side panel.** A float sliding in from the right, 480px at most. Escape or a click on the scrim closes it.

```
on-float m-0 ml-auto h-dvh max-h-none w-full max-w-[480px] animate-panel-in overflow-y-auto p-0
```

**Toast.** An inverse floating pill at the bottom centre: the message, an Undo button and a close button. It is inverse so a short chance to undo is the strongest thing on the screen. It is not a card, so it doesn't count against "one inverse card per screen".

```
on-inverse shadow-float fixed inset-x-gutter bottom-gutter z-40 mx-auto flex max-w-[480px] items-center gap-3 rounded-pill py-2 pr-2 pl-5
```

With a bottom bar, lift it above the bar under 1024px: `bottom-[calc(64px+var(--gutter))] lg:bottom-gutter`. The buttons inside are the plain secondary button and icon button.

**Save bar.** A floating pill that stays at the bottom of a long form: the save state in words, then the main action. A failed save starts with the cross.

```tsx
<div className="sticky bottom-[calc(64px+var(--gutter))] z-10 lg:bottom-gutter">
  <div className="on-float flex items-center justify-between gap-3 rounded-pill py-2 pr-2 pl-5">
    <p role="status" className="flex min-w-0 flex-1 items-center gap-2 type-body">
      {failed && <X size={16} strokeWidth={1.75} aria-hidden className="shrink-0" />}
      {message}
    </p>
    <button type="button" className={cx(PRESSABLE, BUTTON_VARIANTS.primary, 'shrink-0')}>Save profile</button>
  </div>
</div>
```

The outer element sticks and the inner one floats, so the shadow is not clipped. With no bottom bar, the offset is `bottom-gutter` at every width.

## Scrollbars

**The page scrollbar** is the overlay thumb, on by default: a 4px `ink-3` pill over the right edge, shown while the page scrolls, with no gutter. It is not a component to place. `mountScrollbar()` adds it once at the root (see [setup.md](setup.md#page-scrollbar)).

**Inner scrollers** (a dropdown, the rail, a side panel, a dialog, a text box) need no class. The base layer gives each a 4px pill thumb 3px from the edge, in the `ink-3` of the surface it sits on and `ink-2` on hover, with no track and no arrow buttons. It is always shown, since it is the only sign that a dropdown scrolls. Never hide it with `scrollbar-width: none`.

**Sideways scrollers** (a board's columns, a strip of chips, a long command) are the exception: they hide the thumb like the page scrollbar. It fades in while the row scrolls and out 0.9 seconds after, and hovering it still shows it. Give the row `scroll-x overflow-x-auto overscroll-x-contain` and the ref from `useSidewaysScroll()` (see [setup.md](setup.md#sideways-scrollers)). The mouse wheel then scrolls the row sideways and never passes to the page at its ends. A row that shows its overflow some other way may hide the bar entirely.

## Shell

**The rail** (1024px and up): 208px, a rounded panel set 8px in from the window edge, and it stays in view. Black in light, `#141414` in dark, white text in both.

```tsx
<nav aria-label="Main"
  className="on-rail sticky top-2 m-2 hidden h-[calc(100dvh-16px)] w-52 shrink-0 flex-col gap-1 overflow-y-auto rounded-frame p-3 lg:flex">
  <p className="px-3 pt-2 pb-4 type-card-title">App name</p>
  {main.map((item) => <NavItem key={item.route} item={item} />)}
  <span aria-hidden className="mt-auto" />
  {pinned.map((item) => <NavItem key={item.route} item={item} />)}
  <div className="flex flex-col gap-1 px-3 pt-3 text-ink-2 type-readout">
    <span>Key saved</span>
    <span className="flex items-center gap-2">Storage not kept <SignalDot /></span>
  </div>
</nav>
```

**A rail item** is an icon with a visible text label. The active item is a white pill with black text: one shared pill that slides between items.

```tsx
<Link to={item.route} aria-current={active ? 'page' : undefined}
  className={cx(
    'relative flex min-h-10 items-center gap-3 rounded-pill px-3 no-underline transition-colors duration-150 ease-out-quint type-button',
    active ? 'text-inverse-foreground' : 'text-ink-2 hover:text-foreground',
  )}>
  {active && <m.span layoutId="nav-pill-rail" aria-hidden className="absolute inset-0 rounded-pill bg-inverse" transition={TAB_SPRING} />}
  <Icon size={18} strokeWidth={1.75} aria-hidden className="relative shrink-0" />
  <span className="relative">{item.label}</span>
</Link>
```

Without the motion library, the pill is a plain `<span>` with the same classes: it changes place without sliding.

**The screen** fills the rest on the ground colour, 1600px wide at most. Each screen opens with its title (`type-title`, one per screen) and one line of help in `text-ink-2`.

```
<div className="mx-auto flex min-h-dvh max-w-[1600px]">
<main className="min-w-0 flex-1 p-gutter pb-[calc(64px+2*var(--gutter))] lg:py-6 lg:pr-6 lg:pl-4">
```

**The bottom bar** (under 1024px): 64px tall on a `bg-card` strip, up to four items, each an icon over a `type-tab` label. The active item is an inverse tile. More items go under "More", which opens a menu float above the bar.

```
<nav className="fixed inset-x-0 bottom-0 z-30 flex h-16 items-center gap-1 bg-card px-2 lg:hidden">
```

Item: `relative flex min-h-14 min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-tile text-center no-underline type-tab`, active `text-inverse-foreground` over an `absolute inset-0 rounded-tile bg-inverse` span, idle `text-ink-2 hover:text-foreground`.

**A skip link** comes first in the page:

```
sr-only rounded-pill bg-inverse px-4 py-2 text-inverse-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50
```

## Grid and spacing

| Width | Gutter (`gap-gutter`, `p-gutter`) | Card padding (`p-card`) |
|---|---|---|
| 640px and up | 16px | 16px |
| Under 640px | 12px | 16px |

Spacing steps: 4 (rows inside a card), 8, 12, 16 (between cards), 24 (between groups). Body lines stop at 68 characters (`max-w-[68ch]`). Every screen works from 360px wide.

Z order, low to high: page, save bar (10), bottom bar (30), toast (40), popover (50), page scrollbar (60), dialog (the browser's top layer).

## Text styles

| Utility | Face | Size | Weight | Used for |
|---|---|---|---|---|
| `type-title` | Figtree | 24px | 600 | One per screen |
| `type-numeral` | Figtree | 28px | 600 | A big count. Tabular |
| `type-card-title` | Figtree | 15px | 600 | Card names, monograms |
| `type-button` | Figtree | 13px | 600 | Buttons, pill tabs, rail items |
| `type-eyebrow` | Figtree | 11px, uppercase, 0.12em | 600 | Group names inside a card |
| `type-readout` | Figtree | 11px, uppercase, 0.08em | 600 | Counts and states in a row. Tabular |
| `type-body` | Mozilla Text | 14px | 400 | Default text |
| `type-body-strong` | Mozilla Text | 14px | 600 | Field labels, a row's title |
| `type-small` | Mozilla Text | 12.5px | 400 | Help lines, reason lines, tags |
| `type-tab` | Figtree | 11px | 500 | The bottom bar's labels, under their icons |
| `type-data` | Cascadia Code | 12px | 400 | Addresses, ids, file names, code |

Every number that lines up or changes is tabular. `type-numeral` and `type-readout` are tabular by themselves. In body text the `.tabular` class sets the digits alone in Figtree, so a count keeps its width. Copy uses short words and sentence case outside the uppercase styles.
