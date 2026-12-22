# Portfolio Architecture

## 1. Architecture at a glance

The portfolio is a static, multi-page website. It has no required server runtime, package manager, bundler, or frontend framework.

```text
Browser
  ├── index.html
  │    ├── tokens.css\n│    ├── styles.css
  │    ├── theme.js
  │    └── script.js
  │
  ├── project.html
  │    ├── tokens.css\n│    ├── project.css
  │    ├── theme.js
  │    ├── project-data.js
  │    └── project.js
  │
  └── cv.html
       ├── tokens.css\n       └── cv.css
       └── theme.js
```

## 2. File responsibilities

| File | Responsibility |
|---|---|
| `index.html` | Main page structure, content, project cards, CV and contact sections |\n| `tokens.css` | Shared color and typography tokens loaded before page-specific styles |
| `styles.css` | Main-page visual system, component styling, responsive behavior, dark theme, and motion preferences |
| `script.js` | Shared navigation, loader, reveal effects, image loading, active-section state, and scroll progress |\n| `project-filters.js` | Project search, category filtering, sorting, result count, and empty state |\n| `contact.js` | Contact form validation and local `mailto:` composition |
| `theme.js` | Shared theme initialization, persistence, and toggle state |
| `project.html` | Shared case-study document shell |
| `project.css` | Case-study layout, typography, responsive behavior, and theme presentation |
| `project-data.js` | Project facts and case-study narrative data |
| `project.js` | Reads project registries, renders the requested case study, and manages adjacent-project navigation |
| `cv.html` | CV content and print action |
| `cv.css` | CV screen layout and print-specific rules |

## 3. Case-study data contract

The data layer exposes two browser globals:

- `window.PORTFOLIO_PROJECTS`: keyed by stable project slug; contains project identity, summary, stack, links, image reference, and evidence/limitations notes.
- `window.PORTFOLIO_CASE_STUDY_DETAILS`: keyed by the same slug; contains role, challenge, approach, and outcome narrative.

The following keys must remain aligned:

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
1. Add one card to the project grid in `index.html`.
2. Add matching project data and case-study details using the exact same slug.
3. Confirm that the internal case-study URL uses that slug.
4. Verify that project ordering and previous/next navigation still behave correctly.
5. Keep unverified stack, backend, and feature claims explicitly marked as unverified.

## 4. Runtime and state

- Theme preference: stored under the `karim-portfolio-theme` localStorage key; system preference is used when there is no saved choice.
- Project discovery: `project-filters.js` handles filtering and sorting client-side over the rendered cards.\n- Contact: `contact.js` validates the form and prepares a `mailto:` URL; it does not send or store messages.
- Contact: browser-native validation is used; submission prepares a `mailto:` URL. No message database or server endpoint is configured.
- Case-study selection: the `id` query parameter selects the project registry entry.
- Project images: some image URLs depend on third-party preview services and are not guaranteed to be available.

## 5. Design and accessibility constraints

- Preserve semantic landmarks and a single clear main content area per page.
- Keep navigation controls keyboard-operable and expose their expanded/pressed state through ARIA.
- Provide visible focus indicators.
- Respect `prefers-reduced-motion`.
- Avoid relying on color alone to communicate state.
- Ensure content remains usable at narrow viewport widths and with browser zoom.
- Keep print output for the CV light, readable, and free of interactive controls.

## 6. Safe change strategy

The current files are intentionally simple and directly deployable. Do not split CSS or JavaScript into additional files just to increase file count. When a module is extracted:

1. Give it one clear responsibility.
2. Update every relevant HTML script or stylesheet reference in the same change set.
3. Preserve script execution order and global interfaces until all consumers are migrated.
4. Check for duplicate event listeners and duplicate initialization.
5. Run syntax and static consistency checks.
6. Verify the actual browser experience before claiming visual correctness.

## 7. Future architecture options (not implemented yet)

The following is a possible direction, not a description of existing files:

```text
assets/
  images/
  icons/
css/
  tokens.css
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
docs/
```

Adopt this structure incrementally only when the corresponding implementation is ready and the current site can still be served as static files.
