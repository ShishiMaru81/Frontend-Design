# Inforisen frontend assessment

A React and Vite implementation of the supplied Inforisen Home frame. The page follows its desktop section order, original artwork, copy, and font families. Tablet and mobile layouts reflow the desktop composition.

![Inforisen homepage hero with the orange globe, growth chart, and sign-in controls](docs/images/inforisen-hero.png)

## Run locally

```sh
npm ci
npm run dev
```

## Build and test

```sh
npm run build
npx playwright install chromium
npm test
```

Playwright starts a local server for `dist/`. The suite covers widths 375, 390, 430, 768, 1024, 1280, 1440, and 1920. It checks page regions, artwork loading, horizontal overflow, keyboard access, touch navigation, reduced motion, disclosures, and carousel controls. Four viewport sizes save first-viewport and full-page screenshots under `test-results/`.

## Source and interaction states

Original artwork was exported from the local editable Figma copy. `public/art/` contains its vector groups and optimized image fills. The original desktop frame serves as the comparison reference. [Design audit](docs/design-audit.md)

The supplied design shows the Facebook service state and a single dark theme. Other service tabs use the original platform icons, and the light theme is an implementation choice. The account, legal, social, and unpublished article actions show accessible preview dialogs where the source has no destination. Collapsed disclosures use supplied copy where available and general guidance where the source gives only a question or label.
