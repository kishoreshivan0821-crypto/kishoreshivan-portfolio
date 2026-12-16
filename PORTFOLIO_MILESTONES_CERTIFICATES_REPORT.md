# Learning Milestones and Certificates Update

## Changes

- Replaced the entries in the Learning Milestones & Achievements section with exactly three requested entries: MERN Stack Development & Internship, Everora — Application Development, and My YouTube Channel.
- Added the requested dates and descriptions verbatim, including the Lifetime Achievement label.
- Added the two specified Novi Tech certificate cards with their supplied titles and descriptions.
- Applied the existing obsidian, champagne-gold, and warm-neutral palette with spatial timeline depth, glass card surfaces, gold connection/glow, scroll reveals, hover lift, and reduced-motion behavior.
- When a verified certificate URL is configured, its responsive layout places the link control on the right at desktop/tablet widths and below its description on mobile.

## Link inventory

Searched the complete project source, public assets, configuration, project data, server certificate schema, and reachable Git history for Everora, YouTube, Novi Tech, certificate URLs, and credential URLs. No matching verified URLs were found. Historical project data contains only generic GitHub/example placeholders. The frontend certificate data and server certificate schema have no URL field.

The page does not display URL-needed or not-available placeholder text. Link controls are omitted until a verified URL is configured:

- Everora live website URL: not found.
- YouTube channel URL: not found.
- Full Stack Developer Training certificate URL: not found.
- UI/UX Design Training certificate URL: not found.

## Verification

- `npm run lint` — passed.
- `npm run build` — passed. Vite retains its existing large shared-chunk warning.
- Browser verified exactly **3** milestone cards and **2** certificate cards at 1440 × 900, 768 × 1024, and 390 × 844.
- No horizontal overflow or overlap between the milestone/certificate cards was detected at those viewport sizes.
- Browser layout measurements confirmed two certificate columns on desktop and one column on tablet/mobile. The URL-dependent button placement is styled for right alignment on desktop/tablet and below the copy on mobile.
- Reduced-motion support is present in the new section styles; its existing scroll reveal hook also skips reveal animation when reduced motion is requested.
- Responsive resizing reproduced existing React Three Fiber synchronous-unmount console errors from the separate Skills canvas. These did not originate in the edited milestone/certificate component; the Skills section was not modified.

## Scope and unchanged files

Changed only:

- `my-app/src/components/Certificates.tsx`
- `my-app/src/components/Certificates.css`
- `PORTFOLIO_MILESTONES_CERTIFICATES_REPORT.md`

`Projects.tsx`, `Projects.css`, and `portfolioData.ts` were SHA-256 hashed before and after the edit and remained unchanged. No other portfolio section or backend file was modified.

## Remaining inputs

Provide four distinct genuine URLs to enable direct-link testing: Everora website, YouTube channel, Full Stack Developer Training certificate, and UI/UX Design Training certificate. No project-source or Git-history URL was repurposed.
