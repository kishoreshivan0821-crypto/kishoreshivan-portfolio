# 3D Certificates and Projects Update Report

## Summary

Implemented dimensional certificate panels and an interactive rotating project gallery in the existing React application. The gallery uses CSS 3D transforms (`perspective`, `preserve-3d`, `rotateY`, and hidden card backs); it adds no WebGL canvas or dependency. Existing project descriptions, technology lists, and image references were retained.

## Source inventory

### Projects found

The complete frontend project array in `my-app/src/data/portfolioData.ts` contains three records:

| Project | Technologies | Existing image | GitHub / Live Demo source values |
| --- | --- | --- | --- |
| Netflix Clone | React, Tailwind CSS, TMDB API | Unsplash image URL | Generic `https://github.com/` and `https://example.com/` placeholders |
| Portfolio Website | React, Vite, CSS | Unsplash image URL | GitHub now points to the verified portfolio repository below; `https://example.com/` remains an unverified placeholder |
| Future MERN Project | MongoDB, Express, React, Node.js | Unsplash image URL | Generic `https://github.com/` and `https://example.com/` placeholders |

The portfolio repository URL was verified with `gh repo view`:

- https://github.com/kishoreshivan0821-crypto/kishoreshivan-portfolio

The other generic source URLs are not presented as clickable links. No local project screenshots were found; the three existing image references point to Unsplash. The Future MERN Project description says it is planned, but the source provides no formal project status, so no status was inferred.

No game project, game screenshot, stack, status, or links were found in the frontend data, public assets, or server project schema. No game card was fabricated. Its requested `IN PROGRESS` state therefore remains unverified and is not displayed.

### Certificates found

The frontend data contains these three learning records, all preserved:

- **MERN Stack Developer** — Udemy, 2025
- **JavaScript Essentials** — freeCodeCamp, 2024
- **Responsive Web Design** — freeCodeCamp, 2024

None has a certificate URL in the frontend source. The server certificate schema stores title, issuer, year, and description only; it has no URL field. Neither `Novi Tech` nor `Low Tech` appears in the source records, and no corresponding URLs were found. Both requested labels are shown as **URL not verified**, without clickable or fabricated URLs. Certificate links cannot be completed until verified URLs and their certificate mappings are supplied.

## Implemented

- Certificate learning details remain visible on smoked-glass, gold-edged panels with subtle crimson accent rules and existing scroll reveals.
- Requested certificate labels are surfaced with explicit unverified status; no fake link targets are emitted.
- Project cards use spatial placement, perspective, floating idle motion, mouse parallax, and focus-forward/recede movement.
- Clicking/tapping or pressing Enter/Space on a project card rotates it 180 degrees to reveal details, technologies, and only source-verified project actions. A **Return to preview** control flips it back and receives keyboard focus.
- The portfolio card displays its verified GitHub repository. No Live Demo button is shown because no verified demo URL exists. Placeholder links are not rendered as actions.
- Reduced-motion mode disables floating and rotation animation while keeping the detail view and return control usable.
- The data type accepts an optional project status, but no unsupported status was assigned to existing records.

## Verification

- `npm run lint` — passed.
- `npm run build` — passed. Vite reports the existing large shared chunk (about 926 kB) warning.
- Browser-tested project flip and return on all three existing cards. Each revealed its matching title/details; the Portfolio Website card exposed the verified GitHub action. The 180-degree transform and keyboard-triggered flip/focus return were checked.
- Reduced-motion browser check — passed; the card switches sides without a transform animation and remains returnable.
- Browser viewport checks:

| Viewport | Layout | Horizontal overflow | Card overlap |
| --- | --- | --- | --- |
| 1440 × 900 | Three columns | No | None detected |
| 768 × 1024 | Two columns, third card centered | No | None detected |
| 390 × 844 | Single column | No | None detected |

- All three existing remote project images loaded in the browser.
- Responsive resizing also reproduced React Three Fiber synchronous-unmount console errors from the existing Skills canvas. Existing `THREE.Clock`, `PCFSoftShadowMap`, and GSAP `Invalid scope` warnings were also observed. Project flip interactions did not produce their own runtime errors. The Skills section was left unchanged as requested.
- Browser screenshots were inspected during QA but were not saved as repository files.

## Files changed

- `my-app/src/components/Certificates.tsx`
- `my-app/src/components/Certificates.css` (new)
- `my-app/src/components/Projects.tsx`
- `my-app/src/components/Projects.css`
- `my-app/src/data/portfolioData.ts`
- `PORTFOLIO_3D_CERTIFICATES_PROJECTS_REPORT.md` (this report)

## Remaining items

1. Provide the verified Novi Tech and Low Tech certificate URLs and identify which learning records they correspond to before clickable certificate links can be added.
2. Provide the game project’s real title, description, screenshot, technologies, repository/demo links, and current status before it can be included accurately.
3. Provide a verified Live Demo URL for the portfolio and valid project-specific URLs for the other existing records if those actions should be displayed.
4. Investigate the existing Skills-canvas resize/unmount console errors separately; that section was not changed in this update.
