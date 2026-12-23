# Portfolio Architecture

## 1. Runtime model

The portfolio is a static multi-page website. It requires no server runtime, package manager, bundler, or frontend framework.

```text
Browser
├── index.html
│   ├── tokens.css → styles.css
│   └── theme.js → navigation.js → page-effects.js → scroll.js
│       → project-finder.js → project-compare.js → project-brief.js → project-filters.js → skills-explorer.js → project-quick-view.js → contact.js
├── project.html
│   ├── tokens.css → styles.css → project.css
│   └── theme.js → navigation.js → page-effects.js → scroll.js
│       → project-data.js → project-gallery-data.js → project.js
└── cv.html
    ├── tokens.css → cv.css
    └── theme.js → cv-print.js
```

The arrow indicates load order. Scripts use `defer`, so they execute in document order after HTML parsing.

## 2. File responsibilities

| File | Responsibility |
|---|---|
| `index.html` | Main page content, project cards, CV and contact sections |
| `tokens.css` | Shared colors and typography tokens |
| `styles.css` | Main-page styles, responsive behavior, theme, and motion rules |
| `theme.js` | Shared theme initialization and persistence |
| `navigation.js` | Accessible responsive navigation shared by the main and case-study pages |
| `page-effects.js` | Branded skeleton loading screen lifecycle, reveal-on-scroll, project image states, and case-study image fallback |
| `hero-interaction.js` | Fine-pointer-only, reduced-motion-aware pointer depth for the main hero artwork |
| `scroll.js` | Scroll progress, active section state, and footer year |
| `project-finder.js` | Local, rule-based project recommendations; clones semantic HTML templates authored in `index.html`. |
| `project-compare.js` | Populates the HTML-authored comparison table template for up to three projects; no data leaves the browser. |
| `project-brief.js` | Builds a structured project brief locally and can insert it into the contact form; no network or storage. |
| `project-filters.js` | Project search, category filters, sorting, result count, and HTML-template-based empty state |
| `skills-explorer.js` | Interactive skill tags cloned from HTML templates to search related projects |
| `project-quick-view.js` | Populates the semantic quick-view dialog and templates authored in `index.html` |
| `contact.js` | Contact validation and local `mailto:` composition |
| `project.html` | Reusable case-study document shell |
| `project.css` | Case-study layout and responsive styles |
| `project-data.js` | Project registry and case-study narrative data |
| `project-gallery-data.js` | Verified source-repository image assets for project galleries |
| `project.js` | Populates the static case-study shell and HTML templates; handles gallery interactions, preview dialog, optional live embed, and previous/next navigation |
| `cv.html` | CV content and semantic print control |
| `cv.css` | CV screen and print styles |
| `cv-print.js` | Connects the CV print control to the browser print dialog |

## 3. Case-study data contract

The data layer exposes two browser globals:

- `window.PORTFOLIO_PROJECTS`: keyed by stable project slug; contains project identity, summary, stack, links, image reference, and evidence/limitations notes.
- `window.PORTFOLIO_CASE_STUDY_DETAILS`: keyed by the same slug; contains role, challenge, approach, and outcome narrative.

The keys must remain aligned:

```text
flora-fashion
codex-app-store
shopflow
lumora
velora
water
arkan-real-estate
roua
doco
athar
```

When adding a project:
1. Add a card to the project grid in `index.html`.
2. Add matching project and case-study data using the same slug.
3. Confirm the internal case-study URL uses that slug.
4. Verify project ordering and previous/next navigation.
5. Mark unverified stack, backend, and feature claims clearly.

## 4. State and behavior

- Theme preference is stored under `karim-portfolio-theme`; system preference is the fallback when no saved choice exists.
- Project discovery and the project finder run client-side; the finder uses a curated, evidence-led mapping and does not transmit visitor choices. Finder goals and comparison selections can be shared through validated URL query parameters.
- Contact form validation is browser-native. Submission prepares a `mailto:` URL; no message database or server endpoint is configured.
- The `id` query parameter selects the case-study registry entry.
- Project galleries reference image assets in the corresponding public source repositories; they are selected assets, not claims of full-page screenshots.
- The embedded preview is opt-in and sandboxed; third-party sites may deny framing.
- Some project images depend on third-party preview services and are not guaranteed to remain available.

## 5. Accessibility and design constraints

- Preserve semantic landmarks and keyboard-operable controls.
- Keep visible focus indicators and accurate ARIA state.
- Respect `prefers-reduced-motion`.
- Do not rely on color alone to communicate state.
- Keep content usable at narrow widths and browser zoom.
- Keep CV print output light, readable, and free of interactive controls.

## 6. Safe change strategy

- Give each module one clear responsibility.
- Update script references and execution order with each extraction.
- Avoid duplicate event listeners and duplicate initialization.
- Keep global interfaces stable until all consumers are migrated.
- Run syntax and static consistency checks after each refactor.
- Verify the actual browser experience before claiming visual correctness.

## 7. Phase 4 smart features

- project-finder.js maps a visitor-selected goal to a curated set of project IDs in the verified project registry.
- Result cards, headings, and evidence notes are cloned from semantic `<template>` elements authored in `index.html`; JavaScript supplies text, URLs, and interaction state only. No visitor input is sent to a server.
- It is a deterministic recommendation helper, not an AI assistant. No tracking, account, API key, or external service is used.
- Keep recommendation groups aligned with evidence in project-data.js; do not add unverified claims to improve match coverage.

- `project-compare.js` lets visitors compare up to three currently recommended projects across type, frontend, backend, and documented status. It reads only `window.PORTFOLIO_PROJECTS`, creates table content with `textContent`, and supports removing individual projects, clearing the full selection, or sharing the current selection. Removing a project returns focus to its recommendation control; clearing returns keyboard focus to the available results and announces the action in the visible finder status region.

- The `goal` and `compare` URL parameters restore the current finder goal and up to three valid comparison IDs. They are validated against the curated recommendation map and current registry; no visitor state is stored server-side.
- `project-brief.js` composes a plain-text brief in memory and optionally copies it or inserts it into the contact form. It does not transmit or persist those fields.

## 8. Future architecture direction

This is a possible later structure, not a description of files already implemented:

```text
assets/
  images/
  icons/
css/
  base.css
  layout.css
  components.css
  motion.css
  responsive.css
js/
  core/
  projects/
  interactions/
  contact/
```

Adopt it incrementally only when it improves maintainability and the site remains directly deployable as static files.


Project Finder URL state is normalized against the supported goal list at startup. If a goal change removes comparison entries, the comparison module prunes them from memory and the share URL, then announces the number removed through the visible finder status region.


The project comparison table includes a screen-reader caption. Its horizontally scrollable wrapper is a named, keyboard-focusable region with a visible focus indicator for narrow-screen navigation.


## 9. Phase 5 quality hardening

- Responsive navigation closes after activation of either a link or an in-menu button, including the theme toggle.
- Scroll orchestration listens for reduced-motion and fine-pointer changes using the modern MediaQueryList event API with a legacy listener fallback.
- These source-level compatibility improvements do not replace real-browser, assistive-technology, or device acceptance. Track remaining checks in `docs/PHASE-5-REVIEW.md`.


## 10. HTML-first rendering contract

- `index.html`, `project.html`, and `cv.html` are complete, standalone HTML documents. They are not empty mount points for a JavaScript-rendered application.
- Main-page project cards, navigation, profile content, skills, CV section, contact section, forms, and case-study page structure are authored directly in HTML.
- Variable interface fragments are also authored in HTML `<template>` elements: finder results, comparison table rows and cells, quick-view dialog content, skill links, empty states, and image fallbacks.
- Case-study gallery thumbnails, technology tags, and feature list items are defined in `project.html` templates.
- JavaScript is limited to cloning those existing templates, filling text/attributes from the verified project registry, updating state, and attaching event behavior. It must not construct markup with `createElement`, `innerHTML`, `insertAdjacentHTML`, or string-built HTML.
- Keep content meaningful without JavaScript wherever possible. Dynamic registry details and interactive features may require JavaScript, but the page shell and primary project collection remain present in the HTML source.
