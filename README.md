# Karim Mohammed — Portfolio

A static personal portfolio built with **HTML, CSS, and vanilla JavaScript**. It presents Karim's profile, skills, selected projects, case studies, CV, and contact options.

**Website:** https://karimmohammedkadry-alt.github.io/Ik/  
**Repository:** https://github.com/karimmohammedkadry-alt/Ik

## Principles

- Keep the site framework-free and deployable as static files.
- Prefer clear responsibilities and maintainable code over unnecessary abstractions.
- Keep project and skill claims evidence-led; distinguish demos from production functionality.
- Preserve keyboard access, responsive layouts, and reduced-motion preferences.
- Explain contact behavior honestly: the form prepares an email in the visitor's mail app and does not store submissions.

## Current structure

```text
Ik/
├── index.html
├── tokens.css
├── styles.css
├── theme.js
├── navigation.js
├── page-effects.js
├── hero-interaction.js
├── scroll.js
├── project-finder.js
├── project-compare.js
├── project-brief.js
├── project-filters.js
├── skills-explorer.js
├── project-quick-view.js
├── contact.js
├── project.html
├── project.css
├── project-data.js
├── project-gallery-data.js
├── project.js
├── cv.html
├── cv.css
├── cv-print.js
├── docs/
│   ├── ARCHITECTURE.md
│   ├── PHASE-3-REVIEW.md
│   ├── PHASE-4-REVIEW.md
│   └── PHASE-5-REVIEW.md
└── README.md
```

## Pages and script loading

### Main portfolio
The main page loads styles in this order: `tokens.css`, then `styles.css`.

Deferred scripts load in this order:
1. `theme.js` — shared light/dark theme.
2. `navigation.js` — accessible responsive navigation.
3. `page-effects.js` — branded skeleton loading screen lifecycle, reveal-on-scroll, and image states.
4. `hero-interaction.js` — optional pointer-driven depth on the hero artwork; disabled for touch and reduced-motion users.
5. `scroll.js` — scroll progress, active section, and footer year.
6. `project-data.js` — project registry used by the finder and project discovery modules.
7. `project-finder.js` — local, evidence-led project recommendations based on visitor goals.
8. `project-compare.js` — compares up to three recommended projects and supports shareable comparison URLs.
9. `project-brief.js` — creates a structured project brief locally and can pass it into the contact form.
10. `project-filters.js` — search, category filtering, sorting, and empty state.
11. `skills-explorer.js` — interactive skill tags that filter the project collection.
12. `project-quick-view.js` — accessible quick-view dialogs and technology-based discovery.
13. `contact.js` — form validation and local email composition.

### Project case studies
`project.html` loads shared page modules first, then `project-data.js`, `project-gallery-data.js`, and `project.js` in that order. The project registry exposes `window.PORTFOLIO_PROJECTS` and `window.PORTFOLIO_CASE_STUDY_DETAILS`; the gallery registry exposes `window.PORTFOLIO_PROJECT_GALLERIES`. The complete case-study shell is authored in `project.html`; JavaScript fills its text and clones HTML templates for gallery thumbnails, technology tags, and feature list items. It also handles image selection, the expanded preview dialog, and optional click-to-load live embeds. The homepage also provides an evidence-led project finder, interactive skill-to-project links, quick-view dialogs, technology-aware search, category filters, sorting, and shareable URL state, and a local project brief builder that never transmits visitor input. Dynamic interface fragments are authored as HTML `<template>` elements in `index.html`; JavaScript populates and clones them rather than constructing HTML markup.

### CV
`cv.html` is a standalone print-ready page. `cv-print.js` connects the print button to the browser print dialog; print styles live in `cv.css`.

## Run locally

No package installation or build step is required.

1. Clone or download this repository.
2. Open the repository folder in a terminal.
3. Start a static HTTP server, for example:

   ```bash
   python -m http.server 8000
   ```

4. Open `http://localhost:8000`.

A local HTTP server is recommended for consistent browser behavior.

The current implementation and outstanding Phase 3 acceptance checks are tracked in [`docs/PHASE-3-REVIEW.md`](docs/PHASE-3-REVIEW.md). Phase 4 smart-feature work is tracked in [`docs/PHASE-4-REVIEW.md`](docs/PHASE-4-REVIEW.md). Phase 5 optimization and final-quality work is tracked in [`docs/PHASE-5-REVIEW.md`](docs/PHASE-5-REVIEW.md).

## Accuracy and known limitations

- Skill levels are self-assessed where indicated.
- Some projects are demos or concepts; case studies distinguish documented foundations from production-ready functionality.
- Athar's technical stack remains unverified until its source implementation is identified.
- Several project preview images rely on external preview services and may fail independently of this repository.
- The contact form uses `mailto:`; it is not a backend form and does not send or store messages itself.
- The embedded live project preview is available on eligible HTTPS project pages and loads only after a visitor clicks; some hosts may block iframe embedding. ShopFlow's documented demo URL is `https://shopflow-codex-7d26.vercel.app/`. The AI assistant is not implemented.
- Source-backed galleries currently reference 72 original image files across CODEX App Store (brand mark), Flora Fashion, Velora, WATER, Arkan Real Estate, Roua, and Doco. The gallery URLs were cross-checked against the source repositories' file trees. Full interface screenshots or original gallery image sets were not found for ShopFlow or LUMORA. CODEX App Store has a verified brand-mark asset, but no interface screenshots were found. The Athar source repository could not be identified. Do not fill these gaps with invented screenshots.

## Maintenance checklist

Before accepting changes:
- Confirm internal navigation targets and project IDs resolve.
- Preserve script order on each page.
- Keep `project-data.js` before `project.js`.
- Check JavaScript syntax and browser console errors.
- Preserve semantic HTML, focus states, useful image alternatives, and reduced-motion support.
- Check narrow mobile layouts and desktop layouts.
- Do not claim a visual/browser test unless it was actually performed.

## Deployment

This is a static-site repository previously associated with GitHub Pages. Verify Pages settings and the published revision separately; a repository commit alone does not prove that the live website has updated.
