# Contrast

Every pair in the system, measured with the WCAG relative luminance formula. Check a new pair the same way before using it. Text needs 4.5:1 (3:1 for large text and for the edge of a control).

## Text

| Pair | Light | Dark | Verdict |
|---|---|---|---|
| `foreground` on background / card / nested | 21.00 / 19.09 / 17.30 | 21.00 / 18.42 / 16.48 | Pass |
| `ink-2` on background / card / nested | 7.46 / 6.78 / 6.14 | 9.14 / 8.02 / 7.18 | Pass |
| `ink-3` on background / card / nested | 3.95 / 3.59 / 3.25 | 4.89 / 4.29 / 3.84 | Meta and placeholders only (3:1). Never text that must be read |
| `inverse-foreground` on `inverse` | 21.00 | 21.00 | Pass |
| Rail items at 70% white on the rail | 10.02 | 9.39 | Pass |
| Focus ring on background / card | 21.00 / 19.09 | 21.00 / 18.42 | Pass |
| `on-tint` (black) on lime / peach / lilac / rose | 19.98 / 18.83 / 19.43 / 18.04 | the same | Pass |
| `on-tint` on the deep tints | 17.23 / 15.69 / 16.07 / 15.34 | the same | Pass |
| `ink-2` light value (`#555555`) on a tint: lime / peach / lilac / rose | 7.09 / 6.68 / 6.90 / 6.40 | the same | Pass |
| `ink-2` light value (`#555555`) on the deep tints | 6.12 / 5.57 / 5.71 / 5.45 | the same | Pass. Small text on a tint may use it |
| `ink-2` (`#555555`) on a nested fill inside a tint (7% black), the four pale tints | 6.06 / 5.71 / 5.90 / 5.49 | the same | Pass |
| Black on a nested fill inside a deep tint | 13.13 or more | the same | Pass |

## Floats in dark

A float steps up to `#1f1f1f` in dark, with its own card (`#2a2a2a`) and nested (`#353535`) steps.

| Pair | Ratio | Verdict |
|---|---|---|
| White on float / float card / float nested | 16.48 / 14.35 / 12.27 | Pass |
| `ink-2` (`#ababab`) on float / float card / float nested | 7.18 / 6.25 / 5.34 | Pass |

## The checkbox glyph

| Pair | Light | Dark | Verdict |
|---|---|---|---|
| Empty glyph (`ink-2`) on background / card / nested | 7.46 / 6.78 / 6.14 | 9.14 / 8.02 / 7.18 | Pass |
| Empty glyph (`ink-2`) on float / float card / float nested | 7.46 / 6.78 / 6.14 | 7.18 / 6.25 / 5.34 | Pass |
| Ticked (`inverse` fill) on background / card / nested | 21.00 / 19.09 / 17.30 | 21.00 / 18.42 / 16.48 | Pass |
| Ticked (`inverse` fill) on float / float card / float nested | 21.00 / 19.09 / 17.30 | 16.48 / 14.35 / 12.27 | Pass |

## Scrollbar thumb

As a control, at 3:1 or more on every surface. It takes the `ink-3` of the surface it lies on: on the ground 3.95 light and 4.89 dark, on float 3.95 and 3.84, on a card 3.59 and 4.29, on nested 3.25 and 3.84, on inverse 4.89 and 3.95, on the rail 10.02 and 9.39, on the four pale tints 6.40 or more.

## Fills against what they sit on

These are low on purpose. They are the cost of having no lines, and the reason a fill is never the only sign of something a person must notice.

| Pair | Ratio | What carries the meaning instead |
|---|---|---|
| Card on background | 1.10 light, 1.14 dark | Shape, space, and the content inside |
| Nested on card | 1.10 light, 1.12 dark | The same |
| Nested on the ground | 1.21 light, 1.27 dark | The same |
| A tint on the white sheet | 1.05 to 1.16 | The black mark in its tile, and the word |
| A deep tint on the white sheet | 1.22 to 1.37 | The black icon inside it (15:1 or more) |
| A tint on black (dark theme) | 18.04 to 19.98 | Nothing more needed |
| Signal dot on background / card, light | 3.28 / 2.98 | The number or label beside it |
| Signal dot on nested, light | 2.70 | The label beside it. The dot is never the only sign |
| Signal dot on background / card, dark | 6.40 / 5.61 | The label beside it |

## Fields

A field is a nested pill inside a card, at 1.10:1 (1.21:1 where it sits on the white sheet). Strict WCAG 1.4.11 asks for 3:1 at the edge of an input. That is why every field here has a visible label or a leading icon in `ink-2`, a help line, and a 2px focus ring at 18:1 or more.

The strict answer that keeps "no lines" is inverse fields: black pills with white text. It was weighed and turned down, because a form of black bars competes with the one main action, and inverse already means "selected". If a project must meet 1.4.11 to the letter, use inverse fields and say so in its design doc. Do not add a border.
