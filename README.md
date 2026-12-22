# Karim Mohammed — Portfolio

A lightweight, static personal portfolio built with **HTML, CSS, and vanilla JavaScript**. The site is designed to present Karim's profile, skills, selected projects, case studies, CV, and contact options.

**Live site:** https://karimmohammedkadry-alt.github.io/Ik/  
**Repository:** https://github.com/karimmohammedkadry-alt/Ik

## Project principles

- Keep the site framework-free and deployable as static files.
- Prefer clear, maintainable code over unnecessary file size or abstraction.
- Make project and skill claims evidence-led; do not present demo workflows as production services.
- Preserve keyboard access, responsive layouts, and reduced-motion preferences.
- Keep contact behavior transparent: the current form prepares an email in the visitor's mail application and does not store submissions.

## Current structure

```text
Ik/
├── index.html          # Main portfolio page and project cards
├── tokens.css          # Shared design tokens used by all pages
├── styles.css          # Main page styles, responsive rules, and theme styles
├── script.js           # Shared navigation, loader, reveal, image, and scroll behavior
├── project-filters.js  # Project search, category filters, sorting, and empty state
├── contact.js          # Contact form email preparation
├── theme.js            # Shared light/dark theme controller
├── project.html        # Dynamic project case-study template
├── project.css         # Case-study page styles
├── project.js          # Case-study rendering and previous/next navigation
├── project-data.js     # Project registry and case-study content
├── cv.html             # Print-ready CV page
├── cv.css              # CV screen and print styles
└── README.md
```

This is the **current** repository layout. Further modularization may be introduced only when it improves clarity and can be verified without breaking the static deployment.

## Pages and runtime

### Main portfolio
- `index.html` loads `tokens.css` before `styles.css`, then deferred scripts in dependency order: `theme.js`, `script.js`, `project-filters.js`, and `contact.js`.
- Project cards link to the relevant external project/repository and to an internal case study.
- Search, category filters, and sorting operate on the project cards already present in the page.

### Project case studies
- `project.html` is a reusable template.
- `project-data.js` defines `window.PORTFOLIO_PROJECTS` and `window.PORTFOLIO_CASE_STUDY_DETAILS`.
- `project.js` reads those registries to render the selected project and its navigation.
- Keep the data script before the rendering script in the HTML document.

### CV
- `cv.html` is a standalone, print-ready page and loads the shared design tokens before `cv.css`.
- Use the browser's **Print / Save as PDF** action to create a PDF.
- Print styles are defined in `cv.css`.

### Theme
- `theme.js` applies the saved light/dark choice and falls back to the visitor's system preference.
- The selected theme is stored in browser `localStorage` when storage is available.

## Run locally

No package installation or build step is required.

1. Clone or download this repository.
2. Open the repository folder in a terminal.
3. Start any static HTTP server. For example, with Python:

   ```bash
   python -m http.server 8000
   ```

4. Open `http://localhost:8000`.

Opening the HTML files directly may work for basic viewing, but a local HTTP server is recommended for consistent browser behavior.

## Content accuracy and known limitations

- Skill levels are self-assessed where indicated in the CV and portfolio.
- Some projects are demos or concepts. Their case studies explicitly distinguish documented foundations from production-ready functionality.
- Athar's technical stack remains unverified until its source repository or implementation files are identified.
- Several project preview images are loaded from external preview services. They may fail or change independently of this repository.
- The contact form uses `mailto:`; it is not a backend form and does not send or store messages itself.
- The AI assistant and embedded live project demos are not part of the current implementation unless explicitly added in a later phase.

## Maintenance checklist

Before accepting a change:

- Confirm that all internal navigation targets and project IDs still resolve.
- Keep `project-data.js` loaded before `project.js`.
- Check JavaScript syntax and avoid introducing console errors.
- Preserve semantic HTML, visible focus states, useful alternative text, and reduced-motion support.
- Check narrow mobile layouts as well as desktop layouts.
- Do not claim a visual/browser test unless it was actually performed.

## Deployment

The repository is configured as a static-site project and has previously been associated with GitHub Pages. Deployment availability and the currently published revision should be verified in GitHub Pages settings; a repository commit alone does not prove that the live site has updated.
