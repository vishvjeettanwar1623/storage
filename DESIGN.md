# Design System — Street Poster

## Visual World

`elements` is built in the **Street Poster** world (`brand-identity-canon-scher-street-typography`, `seed:8e86b99ed00358c5`, re-roll round 1). Crisp poster white (`#f8f8f6`), electric taxi yellow (`#ffd60a`), dense carbon black (`#0c0c0c`), and one signal orange-red call-to-action (`#ff4d1a`). Zero gradients, zero blur, zero dark-SaaS cards.

- **Mode:** Experience

## Color Tokens (`src/index.css`)

| Role | Token | Value |
| --- | --- | --- |
| Poster ground | `--color-poster` | `#f8f8f6` |
| Poster band | `--color-yellow` | `#ffd60a` |
| Ink / inverted band | `--color-black` | `#0c0c0c` |
| Active CTA / accent | `--color-signal` | `#ff4d1a` |
| Muted text (on light) | `--color-ink-muted` | `#4a4a46` |
| Muted text (on dark) | `--color-ink-on-dark` | `#a8a8a2` |

## Typography

- **Display (`--font-display`):** `Anton` (condensed architectural poster caps)
- **Interface (`--font-sans`):** `Barlow` (clean bold grotesk)
- **Meta & Code (`--font-mono`):** `Martian Mono` (plate numbers, badges, code, keycaps)

## Layout & Interaction

- Sharp `0px` poster edges with `2px–3px` carbon black rules and crisp hard offset shadows (`5px–8px 0 #0c0c0c`).
- Inverted color flips on hover/active (`poster` → `black`/`yellow`, `yellow` → `black`/`poster`).
- Landing page pairs a full-bleed taxi yellow hero with a 3-plate featured poster row and an inverted all-black 28-item index.
- Single easing curve: `cubic-bezier(0.2, 0, 0, 1)`; reduced-motion preferences respected globally.
