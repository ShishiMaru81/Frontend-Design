# Inforisen implementation plan

The signed-in Figma editor provided the original source data and references for Part A. The desktop audit covers an ordered set of 20 visible regions, exact source geometry, 2,501 visible layer records and 73 original raster assets. The implementation begins when the user explicitly approves it.

## Source references

- [Measured section inventory](section-inventory.md)
- Frame reference and original asset index (local Figma export)
- Desktop image at source dimensions (local Figma export)
- [Interaction states and unresolved destinations](interaction-inventory.md)

## Build sequence after approval

1. **Initialize the frontend.** Create a JavaScript React and Vite application with custom CSS variables, flex and grid layouts, and an organized `src/components/`, `src/sections/` and `src/assets/` structure. Keep the source references outside the executable bundle.
2. **Establish source styles.** Load the exact font families and weights. Set the dark palette, the 1400 px desktop lane, the measured type roles, and the repeated border and glow treatments. Use the native 1920 px desktop width for initial comparison.
3. **Build in source order.** Implement the overlaid header and hero, growth intro and counters, services, workflow and payment methods. Continue through the features, company story, advantages, audience disclosures, affiliate panel, review-platform cards, repeated features, testimonials, country timeline, FAQ, blogs, payment logos and footer.
4. **Use the original visual assets.** Reuse the recovered images with the source paint mode and crop. Export needed stand-alone vector groups from the working draft and keep the original identities, order and shapes in cards and diagrams.
5. **Build adaptive layouts and interactions.** Reflow grids and artwork across mobile and tablet while preserving content order and readability. Match the first visible states in Figma. Resolve missing external routes and collapsed answer copy before treating those actions as production-ready.
6. **Verify with Playwright.** Inspect the seven assessment widths and the exact source width. Compare section crops against Figma. Exercise navigation, cards, disclosures, keyboard focus, responsive overflow and reduced motion. Use Impeccable critique, audit and polish with the source as visual authority. See the [QA checklist](qa-checklist.md).
7. **Build and prepare release.** Run `npm run build`. Produce the README with setup, stack, screenshots, QA evidence and live URL. Publish the frontend source and its required assets to recruiter-accessible GitHub, deploy on Vercel, and verify the live desktop and mobile routes.
8. **Prepare both submission URLs.** Report coverage, source fidelity, tests, any remaining differences, GitHub and the verified deployment. Submission is due **Friday, 11 December 2026 at 11:59 PM Bangladesh time**.
