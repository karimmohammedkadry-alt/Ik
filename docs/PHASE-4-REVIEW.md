# Phase 4 — Smart Features

**Status: two features implemented; phase remains in progress.**

## Scope

Add genuinely useful, low-friction features while preserving the framework-free static-site architecture. Smart features must not imply AI functionality unless an actual AI service is implemented and disclosed.

## Implemented: evidence-led Project Finder

- Added a goal selector for e-commerce, web apps and dashboards, brand/presentation websites, visual/interactive experiences, and Arabic RTL interfaces.
- Recommendations are curated against the existing project registry and documented repository facts.
- Each result links to its case study, where limitations and evidence are explained.
- Results are generated locally in the browser; visitor selections are not sent to a server.
- No tracking, account, external API, API key, or AI claim is involved.
- Uses semantic labels, a live status region, textContent-based rendering, keyboard-accessible links, responsive layouts, dark-theme styling, and reduced-motion-safe CSS.

## Important boundaries

- This is a deterministic recommendation helper, not an AI assistant.
- The project finder does not validate whether third-party live demos are currently reachable.
- Do not imply that demo foundations are production-ready.
- Keep Athar's technical stack unverified.

## QA completed

- Source review confirms the feature reads from window.PORTFOLIO_PROJECTS.
- Recommendation IDs correspond to the existing ten-project registry.
- Result text is inserted with textContent; project links are constructed from fixed internal case-study paths and encoded IDs.
- No network requests, storage, analytics, or external scripts were added.
- Responsive, dark-theme, and reduced-motion styles are present.

## Acceptance still required

- Exercise every goal option in a real browser.
- Verify each result opens the intended case study.
- Check keyboard-only selection and screen-reader announcements.
- Check mobile, tablet, desktop, dark mode, and browser zoom.
- Confirm no console errors.

Phase 4 remains open until the remaining smart-feature scope is reviewed and browser acceptance is completed. Phase 3's separate browser acceptance gate also remains open.


## Implemented: evidence-led Project Comparison

- Visitors can select up to three projects from the Project Finder recommendations.
- A comparison table shows project type, frontend, backend, and documented status from the existing project registry.
- Missing or unverified data stays visible as documented; the feature does not fill gaps with guesses.
- Selection and comparison run locally in memory. No account, storage, analytics, network request, or AI service is used.
- Controls expose pressed/disabled states, use semantic table headers, and remain keyboard-operable.
- The comparison table scrolls horizontally on narrow screens and follows the light/dark theme.

## QA notes for comparison

- Static source review confirms the selection cap is three and project records are read by stable registry ID.
- Table labels and cell values are inserted with `textContent` rather than HTML parsing.
- The comparison panel remains hidden until at least one project is selected.
- Real-browser interaction, screen-reader, responsive, and dark-theme acceptance remains outstanding.
