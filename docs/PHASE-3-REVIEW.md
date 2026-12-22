# Phase 3 — Projects & Interactive Experience Review

**Status: implementation substantially complete; acceptance review still open.**

This phase covers project discovery, case studies, source-backed image galleries, quick views, live previews, and interactive skill-to-project discovery.

## Implemented

- Ten project cards with category filters, search, sorting, result counts, empty state, and shareable URL query state.
- Search indexing across verified project descriptions, technologies, tools, status, and documented features.
- Accessible quick-view dialogs with project facts, technology filters, and source/live links.
- Ten dynamic case-study routes backed by a single project registry.
- Evidence-led role, challenge, approach, and outcome narratives.
- Source-backed image galleries, expanded image preview dialog, and fallback behavior for unavailable gallery assets.
- Gallery asset paths checked against their source repositories: 72 references across seven projects. This confirms repository path existence, not successful browser delivery of every image.
- Optional live demo iframe, loaded only after a visitor action, with a restrictive sandbox that excludes same-origin access.
- ShopFlow's homepage and case-study links point to its documented demo URL, while its source repository remains a separate link.
- Interactive skill chips that search the project collection for related technologies and tools.
- Keyboard focus states, responsive styling, dark-mode styling, and reduced-motion handling.
- README and architecture documentation updated for the new module and script order.

## Project evidence gaps

| Project | Remaining evidence gap |
|---|---|
| ShopFlow | No verified original source gallery screenshots; live demo link is documented and wired. |
| LUMORA | No verified original gallery screenshots or confirmed live demo URL. |
| CODEX App Store | Only a brand-mark asset was located; no interface screenshots were found. |
| Athar | The matching source repository has not been identified, so technical details and original assets remain unverified. |

No screenshots, frameworks, backend capabilities, or production behavior should be invented to fill these gaps.

## Static QA

The latest static review passed 21/21 checks, including JavaScript syntax, script ordering, unique page IDs, project-card count, gallery fallback logic, iframe sandbox restrictions, documentation, and CSS brace balance.

These checks do not replace a real browser test.

## Acceptance checks still required

- Open the published homepage and each case-study page in a real browser.
- Check mobile, tablet, and desktop layouts.
- Confirm gallery images load and the fallback selects another available image when one fails.
- Test quick-view and image-preview dialogs with mouse, keyboard, and touch.
- Test search, filters, sorting, shareable query URLs, and skill-to-project chips.
- Confirm ShopFlow's external demo and any other external previews are reachable; iframe embedding may be blocked by the destination host.
- Check browser console errors and actual loading performance.

## Release gate

Phase 3 should only be marked complete after the acceptance checks above are performed and any failures are fixed. A GitHub commit or passing static checks alone do not prove the published site has updated or that its visual experience is correct.
