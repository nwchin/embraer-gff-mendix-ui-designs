# Embraer brand tokens for GFF (Mendix / Atlas)

> **Update 7 Dec 2026 — colors now come from Embraer's Air Design System** (air.embraer.com, Foundation › Color, docs v1.12.0).
> Values are in `themesource/embraer_ui/web/_air-tokens.scss` using Air's own CSS names (`--air-colors-{category}-{variant}`) plus `--air-{family}-{step}` primitives; `variables.scss` now points at those.
> Key mapping: primary `#0540a1` (blue.700), secondary `#345cb8` (light-blue.600), sidebar/headings `#051b35` (blue.900), body text `#15161a`, neutrals = graphite scale, success `#3c743d`, warning `#6e5d1e`, danger `#bd4053`.
> **Typography (7 Dec 2026) also follows Air:** Roboto Flex body; headings GT America Condensed Medium 500 (falls back to Roboto Flex at `font-stretch: 75%`, since GT America isn't loaded). Air scale: body xs 12/16, sm 14/20 (default), md 16/24, lg 18/28, xl 20/32, 2xl 22/36; H1 72/80, H2 56/60, H3 44/52, H4 32/40, H5 22/36, H6 20/32 (mobile: xs 10/14, H1 64/72). GFF uses H4 for page titles (`.mx-title`) and H5/H6 for section titles. Roboto Mono for codes is our choice (Air has no mono). The "Typography" section below is superseded.
> Still derived: input border (graphite.500, for 3:1 contrast) and tinted alert backgrounds (100 steps). Dark mode is unchanged. 
> The tables below describe the earlier embraer.com palette and are kept for history.


**Status:** provisional. These values come from Embraer's **public website** (embraer.com, captured 4 Dec 2026). Embraer's internal design system sits behind a VDI, so when we get screenshots from it, update the values tagged `[PUBLIC-SITE]` first and recheck the `[DERIVED]` ones.

The tokens live in `themesource/embraer_ui/web/variables.scss` (the copy of our Mendix UI SCSS starter module). Run `npm run build:css` after changing them.

## Where the values came from

embraer.com defines these custom properties on `:root`:

| embraer.com variable | Value | GFF token | Used for |
|---|---|---|---|
| `--Embraer_Blue` | `#100590` | `--brand-primary` | Primary buttons, active states, headings accent. The logo SVG uses `#100690`. |
| `--Light_Blue` | `#005baf` | `--brand-secondary` | Links, focus ring, info states |
| `--Deep_Blue` | `#0a1a5c` | `--brand-tertiary` | Sidebar, page headings (`--font-color-header`) |
| `--Grey1` | `#dee9ef` | `--grey-1` | Subtle fills, Atlas `--brand-default` |
| `--Grey2` | `#a3b5bf` | `--grey-2` | Disabled. Decorative only: under 3:1 on white |
| `--Grey3` | `#5c6c74` | `--grey-3` | Detail text (`--font-color-detail`), 5.7:1 on white |
| `--Grey4` | `#1e3137` | `--grey-4` | Body text (`--font-color-default`), also the site footer |
| (section bg) | `#eff4f7` | `--bg-color-secondary` | Page background behind cards |
| (hero text) | `#82a7c7` | `--sky-blue` | Light accent on dark blue (active nav marker) |

## Derived tokens (our choices)

| Token | Value | Why |
|---|---|---|
| `--border-color-default` | `#cfdde5` | Visible on white and on `#eff4f7`; Grey1 alone disappears on the page tint |
| `--form-input-border-color` | `#7a8b93` | Inputs need ≥3:1 against white (WCAG 1.4.11) |
| `--brand-success` | `#1d7a3e` | AA text contrast on white |
| `--brand-warning` | `#a65f00` | Amber darkened for AA text; tinted backgrounds use `--notification-bg-warning` |
| `--brand-danger` | `#c8102e` | AA text contrast; also the urgent-priority color |
| `--deep-blue-*` ramp | see file | Replaces the starter's Siemens "deep-blue" ramp, built between Deep Blue and Grey1 |

The public site has no visible status colors, so ask Embraer for theirs when the VDI screenshots come.

## Typography

embraer.com uses **GT America** (Light, Regular, Compressed, Extended, Mono). It's a commercial font, so the Mendix app uses Google Fonts until Embraer confirms licensing:

| GT America cut on embraer.com | Where | Google Fonts stand-in | GFF token |
|---|---|---|---|
| Light / Regular | Body copy | **Archivo** 400–500 | `--font-family-base` |
| Compressed (500) | H1–H3 | **Archivo** with `font-stretch: 75%` (variable `wdth` axis) | `--font-stretch-heading` |
| Extended | Small uppercase labels | **Archivo** with `font-stretch: 112%` | `--font-stretch-eyebrow` (`.text-eyebrow`) |
| Mono | — | **IBM Plex Mono** | `--font-family-mono` (`.gff-code`) for T-codes, PNs, badge numbers, request numbers |

Import (set as `$font-family-import`, which the starter's `main.scss` emits as `@import url(...)`):

```
https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&family=IBM+Plex+Mono:wght@400;500;600&display=swap
```

If Embraer can license GT America for the app, swap `--font-family-base` / `--font-family-heading` and drop the `font-stretch` tokens to `100%`.

## Atlas 4 (Mendix 11) mapping

Atlas Core in Mendix 11 is driven by CSS custom properties (`--brand-primary`, `--brand-default`, `--topbar-bg`, `--sidebar-bg`, `--btn-*`, …). The block at the bottom of `variables.scss` (`ATLAS 4 (Mendix 11) CORE TOKENS`) maps those names onto the Embraer values, so Atlas widgets that the starter doesn't restyle (Data grid 2 internals, combo box menus, pop-up menu, progress) still pick up the brand.

## Changes made to the starter module

- `variables.scss`: all values re-tokenized for Embraer (same variable names, plus `--grey-1…4`, `--sky-blue`, `--font-family-mono`, `--font-stretch-*`, danger-button and Atlas 4 tokens).
- `base/_base.scss`, `widgets/_typography.scss`: hard-coded `'Siemens Sans'` replaced with `var(--font-family-base)` / `var(--font-family-heading)`; Siemens Sans `@font-face` removed; heading line-heights changed from fixed px to ratios.
- `widgets/_gff-components.scss` (new, imported in `main.scss`): `.gff-code`, `.text-eyebrow`, `.gff-page-header`, `.gff-status-*`, `.gff-priority-urgent`, `.gff-kpi`, `.gff-tolerance-*`, `.gff-touch`.
- `images/sie-logo-petrol-rgb.jpg` removed.

## Known issues inherited from the starter

- Several media queries use CSS variables, e.g. `@media (min-width: var(--screen-md))` in `widgets/_input.scss`. Browsers ignore those, so the rules inside never apply. Use literal px (or SCSS variables) in media queries.
- `--form-group-gutter` was concatenated with `--validation-warning-bg` on one line in the original; fixed in this copy.
