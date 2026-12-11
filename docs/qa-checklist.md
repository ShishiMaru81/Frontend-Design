# QA checklist

The 1920 × 18904 desktop reference (local Figma export) and source geometry (local Figma export) establish the baseline. The supplied Page 1 has one desktop frame. Assess the tablet and mobile implementations for faithful reflow and usability.

## Build verification on 11 December 2026

- The production build succeeded. All ten Chromium Playwright tests passed on the production preview.
- At eight widths from 375 to 1920 px, all 20 regions rendered in order, the page reported zero broken image elements or JavaScript errors, and it fit the viewport horizontally.
- The interaction tests exercised keyboard service-tab changes, theme persistence, dialog focus restoration, touch navigation, disclosure controls, carousel arrows and reduced-motion behavior.
- The final desktop capture measured 1920 × 18912 px. The comparison showed remaining differences in glow compositing, some text wraps, and the exact finish of the footer glass. Tablet and mobile were visually reviewed at 768 and 390 px.
- First-viewport and full-page captures are written to `test-results/` for 390, 768, 1440, and 1920 px.

| Width in CSS pixels | Coverage |
| --- | --- |
| 375 | Narrow navigation, long copy, touch targets, stacked visuals and overflow |
| 390 | Mobile full-page capture, menu, service selection and disclosures |
| 430 | Wide mobile wrap points, layout and diagram proportions |
| 768 | Tablet capture, two-column grids, typography and image crops |
| 1024 | Laptop navigation fit, split layouts and footer grouping |
| 1280 | Desktop section proportions, glows and image crops |
| 1440 | Wide desktop composition, link alignment and full-page capture |
| 1920 | Exact Home reference width for screenshot comparison |

## Fidelity

- [ ] Capture the running page at the source width with fonts, images and animations settled. Compare section crops to the equivalent Figma reference slices.
- [ ] Verify all 20 regions in order, with both Key Features occurrences, the distinct payment presentations and the footer.
- [ ] Compare header overlay, typography and wrapping, measured inner width, major section gaps, original artwork, crop, colors, gradients and glows.
- [ ] Verify responsive reading order, centered content, touch-friendly controls, usable carousels, legible connectors and no document-level horizontal scrolling.
- [ ] Record differences by section and viewport, address material gaps and capture the corrected regions in a confirmation pass.

## Function and release

- [ ] Exercise nav anchors and destinations, the compact menu, service tabs, feature arrows, testimonials, FAQ and audience disclosures.
- [ ] Verify keyboard operation, visible focus, touch targets, reduced motion, contrast, clear image alternatives and the expected initial states.
- [ ] Verify meaningful destinations and answer text for controls whose prototypes or content are missing in the source.
- [ ] Check console errors, broken images and failed local requests. Confirm `npm run build` succeeds.
- [ ] Run the requested Impeccable critique, audit and polish on the completed frontend. Record findings and fixes against the reference.
- [ ] Verify the README, repository visibility and public Vercel deployment on desktop and mobile. Record both verified URLs.
