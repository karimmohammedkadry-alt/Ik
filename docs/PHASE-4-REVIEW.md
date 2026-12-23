# Phase 4 — Smart Features

**Status: four features implemented; phase remains in progress.**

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


## Implemented: shareable discovery state

- The selected Project Finder goal is represented by the `goal` query parameter.
- Up to three selected comparison projects are represented by the `compare` query parameter.
- Opening a shared URL restores the valid goal and comparison selection, limited to projects currently recommended for that goal.
- Changing goals removes selections that no longer belong to the active recommendation set.
- A copy-link control uses the Clipboard API when available and provides the current URL as a manual fallback when clipboard access is unavailable.
- State is encoded in the URL and browser memory only; no server, analytics, cookies, or local storage are introduced.

## QA notes for shareable state

- Source review confirms goal values are checked against the fixed recommendation map before applying them.
- Comparison IDs are validated against the currently rendered recommendation buttons and the project registry; the three-project limit remains enforced.
- Browser history is updated with `replaceState` so each interaction does not flood the Back stack.
- Real-browser refresh, direct-link restoration, clipboard permissions, and cross-device acceptance remain outstanding.


## Implemented: local Project Brief Builder

- Added a short brief flow for project type, intended audience, goals/requirements, and preferred timing.
- Visitors can generate a readable plain-text brief, copy it, or insert it into the existing contact form.
- Generated content remains in page memory; it is not submitted, stored, or transmitted by the brief builder.
- The contact form retains its existing behavior: it prepares an email through the visitor's configured email app.
- Required fields use native validation; optional audience and timing values are clearly marked as undecided when omitted.
- Output uses a labelled readonly text area and a live status region. Clipboard failure falls back to selecting the text for manual copy.
- Scrolling respects reduced-motion preferences.

## QA notes for Project Brief Builder

- Static source review confirms visitor values are inserted into a text value, not interpreted as HTML.
- The feature makes no fetch/XHR requests and uses no cookies, local storage, analytics, or AI service.
- Contact handoff only assigns the generated text to the existing message field; it does not submit the contact form.
- Real-browser validation, clipboard permission behavior, keyboard/screen-reader checks, and responsive/dark-theme acceptance remain outstanding.


## Follow-up consistency fix: reset finder URL state

- Resetting the Project Finder now removes the stale goal query parameter as well as clearing the visible results.
- This keeps the address bar consistent with the reset interface; the comparison module continues to prune now-hidden project selections.
- Static review confirms the reset callback clears the URL state before rendering the empty state.
- Browser Back/Forward behavior and full browser acceptance remain outstanding.

- Added a visible Clear selection control to the Project Finder so visitors can actually invoke the reset behavior; the control is keyboard accessible and has a visible focus state.


## Comparison usability follow-up

- Added a dedicated Clear comparison control beside the share action.
- Clearing removes all selected projects, hides the comparison panel, resets button pressed/disabled states, and removes the `compare` query parameter.
- The control is available only while the comparison panel is visible and uses the existing keyboard-accessible button styling.
- Static source review confirms the action does not alter the active Project Finder goal.
- Real-browser and assistive-technology acceptance remain outstanding.


- Keyboard usability refinement: after clearing a comparison, focus returns to the first available comparison control in the results list. The confirmation is announced through the Project Finder's visible live status region, rather than a status node inside the now-hidden comparison panel.


## Comparison refinement: remove individual projects

- Each project column now has a labelled Remove control in its header, so visitors can adjust a comparison without returning to the recommendation cards or clearing the entire table.
- Removing a project updates the table, selected-button states, and shareable URL together.
- Keyboard focus returns to that project's Add to comparison control in the recommendation list, and the visible finder status announces the change.
- The control uses a text label and accessible name rather than an icon-only action.
- Browser and screen-reader acceptance remain outstanding.


## Share-state and comparison announcement refinement

- Unsupported or malformed Project Finder goal parameters are normalized out of the URL on initial load; valid query parameters are preserved.
- When changing goals removes comparison selections, the visible Project Finder live region now announces how many selections were removed and why.
- The comparison table, selected states, and share URL remain synchronized after the automatic pruning.
- Static source checks cover these state transitions; browser Back/Forward and assistive-technology behavior still require real-browser acceptance.


## Comparison table accessibility refinement

- Added a screen-reader-only table caption that describes the comparison and the per-project removal controls.
- Made the horizontally scrollable comparison wrapper a named, keyboard-focusable region so keyboard users can reach and scroll the table on narrow screens.
- Added a visible focus outline to the scroll region.
- Browser, zoom, and assistive-technology acceptance remain outstanding.

## Finder result-count accuracy refinement

- The Project Finder now counts only recommendations that resolve to an existing project-registry entry.
- Its live status uses singular/plural wording based on the actual rendered result count, avoiding a misleading count if a registry entry is ever missing.
- Static source review confirms the count increments only after a project record is found.
- Real-browser and assistive-technology acceptance remain outstanding.
