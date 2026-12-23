# Phase 5 — Optimization & Final Quality

**Status: in progress.** This phase is an evidence-based hardening pass, not a claim that browser acceptance or deployment has completed.

## Goals

- Improve reliability across modern and older supported browsers.
- Reduce avoidable interaction friction and accessibility gaps.
- Keep the static HTML/CSS/JavaScript architecture lightweight.
- Reconcile documentation with the actual source.
- Complete static checks before requesting real-browser and device acceptance.

## Changes applied

### Mobile navigation behavior
- The responsive navigation now closes after activating either a navigation link or an in-menu button, including the theme toggle.
- This prevents the mobile menu from remaining open after a visitor changes the color theme.
- Escape still closes the menu and restores focus to the menu toggle.

### Media-query listener compatibility
- Scroll orchestration now uses `MediaQueryList.addEventListener("change")` when available and falls back to `addListener` on older implementations.
- Reduced-motion and fine-pointer changes both trigger a fresh scroll-state calculation.
- The fallback is limited to the browser API compatibility boundary; no additional dependency is introduced.

## Static review checklist

- [x] Main-page navigation interaction reviewed.
- [x] Scroll media-query listeners reviewed.
- [x] Review theme persistence and system-theme transitions; storage failures are caught and system changes are observed with a legacy listener fallback.
- [x] Review contact and project-brief validation and handoff; required fields use native validation, contact text is URL-encoded into a `mailto:` link, and the brief remains in page memory.
- [x] Review CV content and print styles; the print stylesheet forces a light print palette and includes A4 pagination rules.
- [x] Review image failure behavior and optional embedded previews; added a request-generation guard so a delayed error from an earlier gallery selection cannot hide the currently selected image.
- [x] Check internal hash links, project IDs, and main-page script file references; no missing hash targets, duplicate page IDs, or unresolved project IDs were found in the reviewed pages.
- [x] Run source-level static consistency checks; see the results below. Runtime syntax and browser execution still require an actual JS runtime/browser.
- [x] Reconcile README and architecture documentation with the Phase 5 work.

## Acceptance still required

Real-browser and device checks have not been performed as part of this source-only pass. Before closing the phase, verify:
- keyboard-only navigation, focus visibility, Escape behavior, and menu dismissal;
- light/dark theme persistence and system preference changes;
- Project Finder, filters, comparison, share links, and Project Brief interactions;
- contact form validation and the expected `mailto:` handoff;
- case-study galleries, failed-image fallback, and optional iframe behavior;
- CV print output and PDF pagination;
- narrow mobile, tablet, desktop, browser zoom, and reduced-motion behavior;
- no browser-console errors.

No deployment or Vercel build is part of this phase without separate explicit authorization. A GitHub commit does not prove that GitHub Pages has published the latest revision.

## Source-level consistency checks

A focused static source check passed **16/16** assertions covering script order, mobile navigation dismissal, Escape focus restoration, media-query compatibility, theme persistence fallback, form validation and handoff, safe text rendering, comparison limits, and CV print rules. These are source-pattern and consistency checks only; they are not JavaScript runtime tests, browser automation, visual QA, or device acceptance.

Additional source-security checks:
- Reviewed 13 JavaScript modules: no `innerHTML` assignments or dynamic `eval` / `new Function` calls were found.
- Checked external links opening new tabs: all 24 in `index.html` and both in `project.html` include `noopener` in their `rel` attribute; the CV page has no new-tab links.
- These checks reduce specific source-level risks but do not constitute a full security audit or runtime penetration test.

## Image, link, and document integrity review

- Case-study gallery selection now uses a monotonically increasing request token. An image error callback only marks an item failed if it belongs to the latest selection, preventing stale asynchronous failures from affecting a newer selection.
- Project gallery thumbnails use native lazy loading and asynchronous decoding; homepage project preview images also use native lazy loading and asynchronous decoding.
- The case-study iframe has a descriptive title and remains click-to-load with a restrictive sandbox.
- Checked `index.html`, `project.html`, and `cv.html`: no duplicate IDs, all in-page hash links resolve, and every image element has an `alt` attribute (decorative gallery stage intentionally uses an empty alt).
- Checked all homepage local script references: every referenced script file exists on the repository's `main` branch.
- Checked all case-study links found in the homepage and case-study template against the project registry: no unknown project IDs. All seven gallery registry keys also match known projects.
- These checks inspect repository source and GitHub file availability; they do not verify that third-party image hosts or live demo sites currently respond.

A further focused integrity pass passed **8/8** checks: ten unique project IDs, valid case-study references, valid gallery keys, a sandboxed and titled project iframe, lazy-loaded homepage images with alt text, unique IDs and valid hash links across all three pages, reduced-motion coverage and A4 print rules, and the gallery stale-event guard.


## HTML-first structure requirement

The user requested complete standalone HTML files, with JavaScript handling behavior rather than generating the site's markup. This has been applied:
- The homepage and case-study page retain complete HTML document structure and now define templates for all recurring dynamic UI fragments.
- Finder result cards, comparison table structures, quick-view dialog and controls, skill explorer links, filter empty state, unavailable-image fallback, case-study gallery thumbnails, technology tags, and feature list items are authored in HTML.
- The corresponding JavaScript modules clone these templates and populate text, attributes, URLs, and event handlers. No HTML strings are injected.
- Static source review found no `createElement`, `innerHTML`, `insertAdjacentHTML`, or `outerHTML` markup construction in the reviewed JavaScript modules after the migration. (The check is to be repeated across the full script inventory before acceptance.)


## HTML-first refactor verification

- Parsed all **15/15** repository JavaScript files with a JavaScript syntax compiler check; all passed.
- Scanned the same **15/15** JavaScript files: no `createElement()`, `insertAdjacentHTML`, `innerHTML =`, or `outerHTML =` markup-construction patterns remain. Dynamic structures are cloned from HTML `<template>` elements.
- Verified **21 script references** across the three HTML pages; all **15 unique local JavaScript files** exist on `main`.
- Verified **6/6** HTML structure assertions: complete homepage and case-study shells, static quick-view dialog, finder/comparison templates, case-study gallery/tag/feature templates, and static title decoration.
- Verified unique IDs and in-page hash links on `index.html`, `project.html`, and `cv.html`: no duplicates or unresolved hash targets.
- The public GitHub Pages URL could not be fetched by the available web preview, so publication and live rendering are unverified. No browser automation, GUI session, or device testing was available. No Vercel build or deployment was started.

- A final scan found **zero HTML-like string fragments** across all 15 JavaScript files, confirming that no HTML markup strings are being assembled in JavaScript.


## CV print behavior separation

- Removed the inline `onclick` handler from the CV print button.
- Added `cv-print.js` as a deferred, page-specific behavior module; the HTML now contains only the button and its stable ID.
- Updated the README and architecture inventory to document the separate print behavior module.
- This is a source-level separation check only; the browser print dialog and resulting PDF pagination still require real-browser acceptance.

## Progressive enhancement and dialog accessibility

- Verified the existing no-JavaScript reveal fallback remains intact: reveal elements default to visible and only animate after the `html.has-js` enhancement class is added.
- The skeleton loader is now hidden by default and shown only after the page enhancement script adds `html.has-js`. A missing/disabled JavaScript runtime can no longer leave a permanent loading overlay covering the page.
- The quick-view button template now declares `aria-haspopup="dialog"` and `aria-controls="project-quick-dialog"`.
- Quick View now explicitly focuses its Close control when opened and restores focus to the invoking card button when closed by Escape, Close, or backdrop. If a visitor chooses a technology tag, focus is instead restored to the project search field after the dialog closes.
- Follow-up source QA passed **6/6** checks covering no-JS visibility, loader gating, HTML dialog relationship, native project preview dialog, and balanced CSS braces. All three HTML pages still have unique IDs and resolved in-page hash targets.
- The complete JavaScript syntax and HTML-markup-construction scan was repeated: **15/15** files parse and **15/15** contain no HTML markup construction APIs.
- These remain source-level checks; they do not replace browser keyboard testing, visual regression checks, or real device acceptance.

- Added explicit keyboard focus indicators for the global theme/menu controls, case-study back and text links, quick-view close button, project search/sort controls, comparison removal, and skill filter chips. This supplements existing focus states for buttons, filters, forms, galleries, and dialogs.

## Image progressive enhancement and animation resource use

- Project-card images now keep their normal visible state when JavaScript is unavailable. The opacity-based image-loading treatment is scoped under `.has-js`, which is added by the enhancement script.
- Removed the blanket `will-change: opacity, transform` from every `.reveal` element. The browser can manage compositing normally instead of promoting a potentially large set of off-screen elements pre-emptively.
- These are source-level improvements; verify image loading, reveal transitions, and scrolling on real browsers and devices before phase acceptance.

## Live motion-preference handling

- The hero pointer-depth interaction now listens for changes to both fine-pointer capability and the reduced-motion preference, including a legacy media-query listener fallback.
- If reduced motion is enabled or fine-pointer capability is lost while the page is open, pending animation work is cancelled and the inline tilt properties are removed. Pointer movement also guards against zero-size layout bounds.
- This improves runtime preference responsiveness at source level; verify the behavior by changing OS/browser motion preferences in a real browser before acceptance.

## Latest JavaScript source verification

- Parsed all **16/16** JavaScript modules from the current `main` branch with a JavaScript syntax compilation check; all passed, including the new `cv-print.js` and updated `hero-interaction.js`.
- Re-scanned all **16/16** modules for HTML markup construction APIs (`createElement`, `insertAdjacentHTML`, `innerHTML =`, and `outerHTML =`) and HTML-like string fragments; none were found.
- This confirms source syntax and the HTML/behavior separation at the checked revision. It does not execute the modules or replace runtime/browser testing.

## Case-study preview dialog focus restoration

- The expanded project-preview dialog now restores keyboard focus to its invoking Expand control when it closes, including the native Escape close path.
- The close event checks that the invoking control remains enabled before focusing it.
- Browser-level keyboard verification is still required; this source change does not establish real-browser acceptance.

## Reveal-layer performance correction

- Removed `will-change: opacity, transform` from the blanket `.has-js .reveal` rule. Reveal elements still use their opacity/transform transitions, but are no longer all explicitly promoted for compositing up front.
- Kept `will-change` only for the small scroll-progress indicator and the reduced-motion reset. This reduces unnecessary layer-promotion pressure on pages with many reveal elements.
- CSS consolidation remains deferred until visual regression can be checked in a real browser; the accumulated media-query and selector structure should not be rewritten blindly.

## Current HTML and local-asset integrity pass

- Rechecked `index.html`, `project.html`, and `cv.html` on `main`: no duplicate IDs and no unresolved in-page hash targets were found.
- Every external link using `target="_blank"` in the three pages includes `rel="noopener"` (25 homepage links, 2 case-study links, and none on the CV page).
- Compared every local script and stylesheet reference in all three HTML pages against the current recursive repository tree: no missing local assets were found (16 JavaScript files and 4 CSS files in the tree).
- This is a source/tree integrity check only. It does not verify remote images, external demo availability, or browser rendering.


## Documentation and gallery registry cross-check

- Corrected the README repository tree so it lists `docs/PHASE-5-REVIEW.md`, matching the existing Phase 5 documentation link.
- Rechecked the source-backed gallery registry: all **72** image URLs are unique, and all **7** gallery project IDs exist in the project registry.
- These checks establish uniqueness and registry consistency only; remote image availability and image rendering still require browser/network verification.
