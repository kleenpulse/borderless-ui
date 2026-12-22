# borderless-ui

A design system with no lines, as an agent skill. No borders, dividers, rings or rules: surfaces are told apart by fill, space and radius, and colour appears only where it means something.

## Install

```bash
npx skills add kleenpulse/borderless-ui
```

Works with Claude Code, Codex, Cursor, Copilot, and anything else that reads `SKILL.md`.

## Why this one

"Remove the borders" is easy to say and hard to do well. Take the lines out of a normal UI and it turns to mush: cards blur into the page, fields vanish, and a selected row looks like every other row. This skill is a whole system built for having no lines. It comes from Get Me Hired, a shipped app, where it is called Ink. Every value in it was measured, and a test fails the build when a line comes back.

It rests on six decisions:

1. Black and white are absolute. Grey exists only as two card steps and two text steps.
2. No lines. The keyboard focus ring is the one outline.
3. Four pale tints, each with one meaning: confirmed, check first, changed by you, failed. No tint means not checked.
4. Selected turns inverse: black on white, white on black.
5. One inverse card per screen, and one main action per view.
6. Counts, not gauges.

## What it does

- Installs paste-ready Tailwind v4 tokens for light and dark, with the theme on a `data-theme` attribute, so it works in Next.js and in a static Vite app
- Adds surface scopes (`on-inverse`, `on-tint`, `on-rail`, `on-float`): one class on a surface makes every button, tag and focus ring inside it right, with no second set of colours
- Wires three self-hosted faces: Figtree, Mozilla Text and Cascadia Code
- Builds with recipes for buttons, pill choices, fields, a checkbox drawn as a glyph, cards, banners, rows, menus, dialogs, toasts, the rail and the bottom bar
- Replaces each border with the right thing: space, a fill step, a tint with its mark and word, or an inverse selected state
- Swaps the native scrollbars for one thin overlay thumb by default, on the page and on every list, panel, dialog and wide row: no gutter, no grey trough, and the layout never jumps sideways
- Keeps the mouse wheel in a row that scrolls sideways, also at its ends
- Adds a test that fails on a line class, an `<hr>`, a raw colour, a card shadow or a scroller without its thumb
- Ends with a browser check in both themes at desktop and phone width

## What it refuses to do

- Draw a line, in any state or theme
- Use a tint for decoration, a category or a mood, or colour any text
- Let a tint be the only sign of a state: each one carries its mark and its word
- Put a shadow on a card, or a second inverse card on a screen
- Leave anything that scrolls with no bar at all
- Soften the black or the white, or add a grey
- Half-migrate an app
- Load fonts, icons or images from another site

## Usage

- "/borderless-ui"
- "Build this tracker with no borders, black and white"
- "Remove every border and divider from this dashboard and make it still readable"
- "Restyle the settings screens in the Ink system"
- "Make this admin panel look like Get Me Hired"
- "Check this page for lines and colours that don't mean anything"

## Layout

```
SKILL.md                          rules, method, worked example, self-check
assets/tokens.css                 the colour tokens, light and dark
assets/borderless.css             Tailwind v4 bridge, text styles, surface scopes, scrollbars, reduced motion
assets/borderless-rules.test.ts   the rule check, for bun test
assets/scrollbar.ts               the page's overlay thumb, with scrollbar.css and scrollbar.test.ts
assets/scroll-thumb.ts            the same thumb for anything else that scrolls, with ScrollThumb.tsx for React
assets/sideways-scroll.ts         the hook that keeps the mouse wheel in a row that scrolls sideways
references/components.md          class strings for every control and piece
references/setup.md               fonts, theme, scrollbars, icons, motion, the rule test
references/contrast.md            every pair, measured
```

## Credit

Made by [Vxrcel](https://github.com/kleenpulse). The system comes from [Get Me Hired](https://github.com/kleenpulse/get-me-hired), where it is called Ink.

The files this skill copies into your project carry their source with them, and nothing else:

- Each one starts with a one-line comment: the skill's name, version, licence and address.
- `tokens.css` holds one custom property, `--borderless-ui`, with the version and the address. A production build strips comments and keeps this, so the source of a site's tokens can still be read. It styles nothing.

Nothing is added that a visitor can see: no badge, no link, no "made with" line. Nothing is sent anywhere. The MIT licence asks that the notice stays with copies of the files. The marker is yours to remove.

## License

MIT
