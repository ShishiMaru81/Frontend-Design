# Component and asset inventory

Component boundaries follow the repeated treatments in the measured Home frame. Layer and asset specification (local Figma export)

| Component | Repeated structure or source geometry | Build boundary |
| --- | --- | --- |
| Header | Inforisen wordmark, six navigation links, Sign Up and the 62 × 32 switch | Shared navigation links with compact access when the desktop header no longer fits |
| Section intro | Star ornament, label, title with orange range and optional supporting paragraph | Reuse the spacing and type roles where the source repeats them. Keep distinct intro variants |
| CTA | Primary orange glow treatment and dark outline treatment, with label and optional glyph | Anchor or button according to its actual action. Reuse shape, spacing and state styling |
| Stat card | Six counters in a 4 + 2 arrangement and distinct glyphs | Render from source labels, values and assets |
| Service tabs and feature panel | 13 platform controls, Facebook selected in the reference, one active illustration and content panel | Reuse tab treatment and share a panel structure with a visible active state |
| Order step | Five numbered panels with heading, body and CTA | Render from the source sequence. Preserve the native card layout and button variants |
| Key feature card | Three card kinds repeated in both Key Features sections | Use one card and section renderer with independent navigation state per occurrence |
| Advantage card | Nine cards with icons, orange titles and supporting copy | Reuse the card pattern and prepare two- and one-column reflow |
| Audience and FAQ rows | Six audience rows and seven FAQ rows with a visible first expanded item in each group | Use accessible disclosure semantics with the two distinct surface treatments |
| Review platform and testimonial | Three review-platform graphics, testimonial cards and a progress bar | Reuse quote cards and connect position indicators to actual navigation |
| Country card | Four paired regions and flags along a central line | Use the source order, alignment and card content in a responsive ordered list |
| Blog card | Three source thumbnails with badge, date, title, excerpt and Read More | Render from source image and copy data |
| Payment logo tile | Orbit logos followed later by two separate verification logo grids | Reuse tile styles for the grids and retain the independent orbit composition |
| Footer | 1400-wide navigation and contact area above the framed outline wordmark | Reuse link groups and separate the decorative artwork from the navigation layout |

## Asset handoff

The 73 distinct raster asset files referenced by visible Home layers were extracted byte-for-byte from the editable Figma export. They include the hero and affiliate portraits, illustrations, platform artworks, portraits in testimonials, blog thumbnails and payment marks. The inventory records their original dimensions, binary hash, paint mode, referenced layer and rendered bounds. The reference PNG is available for desktop comparison.

- Originals are grouped by first use in `references/figma/assets/`. A shared image is stored once even if several layers reference it.
- The editable .fig export preserves the original vectors, masks, star ornaments, connectors and effects. Export standalone SVGs for the vector groups used as independent web assets from the working draft. The layer inventory gives the layer IDs for those exports.
- The portraits and decorative composites should use their original proportions and Figma clipping. Keep the authored copy and links separate from flattened artwork.
- The source names PoetsenOne, Geist, Geist Mono and Inter. Use the corresponding web faces and the exact weight per text role.
