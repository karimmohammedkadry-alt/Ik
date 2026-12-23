# Phase 3 — Projects & Interactive Experience Review

**Status: implementation substantially complete; acceptance review still open.**

This phase covers project discovery, case studies, source-backed image galleries, quick views, live previews, and interactive skill-to-project discovery.

## Implemented

- Ten project cards with category filters, search, sorting, result counts, empty state, and shareable URL query state.
- Search indexing across verified project descriptions, technologies, tools, status, and documented features.
- Multi-keyword search: every entered term must match, even when terms appear in different parts of a project's indexed details.
- Unverified technology placeholders (such as `Not verified`) are excluded from technology chips and search indexing, so they cannot be mistaken for confirmed skills or filters.
- Accessible quick-view dialogs with project facts, technology filters, and source/live links; external actions accept only HTTP(S) URLs and safely skip malformed or unsupported schemes.
- Case-study live/source actions apply the same HTTP(S)-only URL validation and hide unavailable links; the iframe uses the validated URL and external tabs use `noopener noreferrer`.
- Contact-form copy clarifies that a configured email app is required; the site does not send or store messages.
- Ten dynamic case-study routes backed by a single project registry.
- Evidence-led role, challenge, approach, and outcome narratives.
- Source-backed image galleries, expanded image preview dialog, and fallback behavior for unavailable gallery assets.
- Gallery asset paths checked against their source repositories: 72 references across seven projects. This confirms repository path existence, not successful browser delivery of every image.
- Case-study preview image fallback is owned by `project.js`; the shared effects module does not install a competing one-shot error handler.
- Case-study cover-image requests now use a request-generation guard, preventing a late load/error event from an older gallery selection from overwriting the currently selected preview.
- Invalid or unknown case-study IDs now show a focused not-found state and hide empty case-study sections instead of rendering a misleading blank template.
- Optional live demo iframe, loaded only after a visitor action, with a restrictive sandbox that excludes same-origin access.
- ShopFlow's homepage and case-study links point to its documented demo URL, while its source repository remains a separate link.
- Interactive skill chips that search the project collection for related technologies and tools, using whole-token matching to avoid false matches such as `AI` inside `GenAI`.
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

The latest consolidated source-level review passed **20/20 checks**, including JavaScript syntax, ten project records and case-study links, HTTP(S)-only external URL validation, exact-token skill matching, multi-keyword search, shareable query state, all 72 gallery references, the ShopFlow demo/source separation, Athar evidence handling, and the iframe sandbox restriction. Earlier focused reviews also passed 14/14 and 10/10 checks after the corresponding fixes.

Static checks are only source-level checks; they do not exercise real browser behavior and do not replace the acceptance checks below.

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
