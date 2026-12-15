# Phase 2 – Brand identity

**Personality:** premium, established, trustworthy, sophisticated, transparent, forward-looking.

## Logo
Three directions were presented (see `logo-options.png` in the project folder). **Option A "The Guntha"** is implemented:
a land parcel drawn as a diamond and divided into four plots, one filled in Champagne Gold – the guntha you choose.

| File | Use |
|---|---|
| `public/brand/logo-main.svg/.png` | Main: on Midnight Navy |
| `public/brand/logo-light.svg/.png` | Light: transparent, for dark photos/backgrounds |
| `public/brand/logo-dark.svg/.png` | Dark: transparent, for light backgrounds and print |
| `public/brand/mark.svg` | Symbol only |
| `src/app/icon.svg`, `public/brand/favicon.svg`, `icon-512.png`, `src/app/apple-icon.png` | Favicon / app icons |

Wordmark: "GUNTHA MANTRI" in Playfair Display 600 (outlined to paths, so the SVGs need no font), tagline
"LAND · INVESTMENT · ADVISORY" in Manrope 700. Clear space = height of the mark's gold plot on all sides. Minimum width 140 px.
The earlier Marathi wordmark (गुंठामंत्री) can be paired underneath for bilingual print (shown on the options sheet).

## Colour
| Token | Hex | Use |
|---|---|---|
| Midnight Navy | `#101A2C` | primary dark, header, hero, footer |
| Deep Charcoal | `#20252D` | text, secondary dark sections |
| Champagne Gold | `#C5A46D` | accent, CTAs, icons (use `#8A7142` for gold text on light backgrounds – AA contrast) |
| Warm White | `#FAFAF8` | page background |
| Soft Grey | `#E9EBEF` | alternate bands, borders |

## Type
Headings: Playfair Display (400–600). Body and navigation: Manrope. Loaded via `next/font` (self-hosted, `display: swap`).

## Motion
Scroll reveals (progressive, content visible without JS), slow Ken Burns hero cross-fade, card lift + image zoom on hover,
underline-grow nav links. All disabled under `prefers-reduced-motion`.
