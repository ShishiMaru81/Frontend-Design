# Design tokens and measurements

The values below were read from the visible source layers and checked against the desktop export. Exact layer specification (local Figma export)

## Layout and color

| Source measure | Value and use |
| --- | --- |
| Home frame | 1920 × 18904 px with clipping enabled |
| Default desktop content lane | 1400 px wide, centered with 260 px insets at the source width |
| Header | 1920 × 88 px, 260 px horizontal and 28 px vertical padding, over the hero |
| Header link group | 449 × 21 px with 36 px link gaps |
| Main body | Origin y = −4 px relative to Home. Major auto-layout siblings use a 150 px gap |
| Hero | 1920 × 960 px, 260 px horizontal padding and 96 px vertical padding in its source auto-layout |
| Narrower section groups | The order steps, payment orbit, blogs and final payment logos have 1400 px source frame widths |
| Home surface | `Public-Page-BG-Dark` resolves to `#000000` |
| Header wash | White at 4% fill opacity |
| Primary and secondary text samples | `#F7F2F2` and `#D2D2D2` |
| Recurring orange accents | `#FF8A3D` and `#FF7700` |
| Recurring dark card fill | `#231F20` |
| EPS payment title | `#0D6B4F` |

## Type samples

| Element | Source font | Size, line height and letter spacing | Layer |
| --- | --- | --- | --- |
| Hero headline | PoetsenOne Regular | 48 px, 1.2 line height, 0 tracking | `1:9546` |
| Hero body copy | Geist Medium | 16 px, 1.6 line height, 0 tracking | `1:9548` |
| Header wordmark | Inter Extra Bold | 24 px | `1:12291` |
| Global Growth title | Inter Medium | 36 px, 47.96 px line height, −4% tracking | `1:9585` |
| Global Growth lead | Inter Medium | 32 px, 1.4 line height, −4% tracking | `1:9586` |
| Repeated section title sample | Geist Mono Medium | 28 px, 1.4 line height, −4% tracking | `1:9719` |
| Get In Touch label | Geist SemiBold | 16 px, 1.5 line height, 0 tracking | `1:9590` |
| FAQ question sample | Geist SemiBold | 20 px, 1.5 line height, 0 tracking | `1:11670` |
| Pay With | Geist Bold | 40 px, 1.5 line height, 0 tracking | `1:12085` |

The hero headline uses a range-level Figma fill override for its orange phrase. The source JSON retains the range, style reference and base fill. The full layer specification also retains gradients and stop data where defined on the layer, stroke settings, corner radii, shadows, opacity, image paint transforms and crop modes. Apply per-layer overrides where the design uses a distinct effect.

Treat the source frame dimensions as desktop measurements. Derive CSS breakpoints from content fit and test the assessment widths of 375, 390, 430, 768, 1024, 1280 and 1440 px, plus the 1920 px source width.
