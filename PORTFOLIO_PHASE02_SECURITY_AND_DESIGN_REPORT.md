# PHASE 02 — SECURITY, GIT HYGIENE & LUXURY DESIGN REPORT

**Date:** 2026-12-09  
**Project Root:** `C:\Users\Lenovo\Desktop\Portfolio`  
**Active Branch:** `upgrade/luxury-3d-portfolio` (branched from `main` at `7fed7ba`)  
**Safety Compliance:** `main` unmodified; no commits rewritten; no pushes or deployments performed; zero environment secrets read, printed, or exposed; all pre-existing user changes preserved intact.

---

## 1. Initial Git State (Verified Prior to Changes)

- **Branch:** `main` (`7fed7ba` — *Merge branch 'main' of https://github.com/kishoreshivan0821-crypto/kishoreshivan-portfolio*), up to date with `origin/main`.
- **Remotes:**
  - `origin`: `https://github.com/kishoreshivan0821-crypto/kishoreshivan-portfolio.git` (fetch/push)
  - `orgin`: `https://github.com/kishoreshivan0821-crypto/kishoreshivan-portfolio.git` (fetch/push — **typo duplicate remote**)
- **Pre-Existing Uncommitted Changes:**
  - `M my-app/src/data/portfolioData.ts` (updated `profile.github` & `profile.linkedin`)
  - `M server/.env` (local modified environment file — **contents not inspected**)
  - `M server/config/db.js` (removed local MongoDB fallback, updated connection logging)
  - `M server/server.js` (added Google DNS override, async `startServer()`, `127.0.0.1` bind, and `PORT` fallback `"http://localhost:5173/"`)
- **Pre-Existing Tracked Risks in Index/HEAD:**
  - `server/.env` (committed in `794ac49`)
  - `server/node_modules/` (3,212 files committed in `794ac49`)

---

## 2. Branch & Remote Actions

- **Branch Created:** `upgrade/luxury-3d-portfolio` at `7fed7ba` (`git checkout -b upgrade/luxury-3d-portfolio`).
- **Original `main` Branch:** Completely untouched (`7fed7ba`).
- **Remote `orgin` Status:** Intentionally **not** deleted or renamed during Phase 02. Purpose: appears to be an accidental typo duplicate of `origin` pointing to the exact same GitHub repository URL (`https://github.com/kishoreshivan0821-crypto/kishoreshivan-portfolio.git`). Safe to remove once approved via `git remote remove orgin`.

---

## 3. Existing User Changes Preserved

Every pre-existing user modification was verified and preserved untouched:
- `my-app/src/data/portfolioData.ts` (all personal details, GitHub/LinkedIn updates, skills, certificates, education, experience, and project entries preserved)
- `server/.env` (preserved on disk at `156` bytes; **never read or modified**)
- `server/config/db.js` (uncommitted edits preserved)
- `server/server.js` (uncommitted edits preserved)
- `PORTFOLIO_PHASE01_DEEP_AUDIT_REPORT.md` (Phase 01 audit artifact preserved)

---

## 4. Security Issues Identified

1. **Previously Committed `server/.env` (CRITICAL):** Commit `794ac49` committed `server/.env` into Git history (and `7fed7ba` merged it). If pushed to the public GitHub repository, **any MongoDB URI, credentials, or secrets inside `server/.env` must be considered exposed and rotated manually by the owner** (e.g., rotate MongoDB Atlas database user password/URI).
2. **Unauthenticated `GET /api/contact` Endpoint (HIGH):** In `server/routes/portfolioRoutes.js:10`, `GET /api/contact` publicly returns all stored contact submissions (`name`, `email`, `phone`, `message`). Intentionally left untouched in Phase 02 to avoid breaking any manual local inspection workflow; **must be removed or protected with admin authentication before production deployment**.
3. **Invalid `PORT` Fallback in `server/server.js:14` (MEDIUM/HIGH):** Uncommitted line `const PORT = process.env.PORT || "http://localhost:5173/";` passes a URL string instead of a port number if `PORT` is missing in `.env`. Frontend (`my-app/src/services/api.ts`) expects `http://localhost:5000/api`. Preserved user edit in Phase 02; recommended fix: `const PORT = Number(process.env.PORT) || 5000;` (and separate `CLIENT_URL` for CORS).
4. **Missing Rate Limiting on `POST /api/contact` (MEDIUM):** `server/routes/portfolioRoutes.js` has no `express-rate-limit` or spam protection, and `cors()` allows all origins by default.
5. **Global DNS Override (`server/server.js:2`) (LOW/MEDIUM):** `dns.setServers(["8.8.8.8", "8.8.4.4"])` is hardcoded globally; works locally on Windows for SRV lookup but should be gated behind an env flag before cloud deployment.

---

## 5. Git Hygiene Changes Performed

- **Untracked `server/.env` from Git Index Only:** Executed `git rm -f --cached server/.env`. Verified local `server/.env` remains intact on disk (`156` bytes).
- **Untracked `server/node_modules/` from Git Index Only:** Executed `git rm -r --cached -q server/node_modules` (`3,212` files). Verified local `server/node_modules/` remains intact on disk (`116` subdirectories).
  *(Note: Both untracking operations are currently **staged** on `upgrade/luxury-3d-portfolio` and have not been committed yet; they appear as staged `D` entries in `git status` while remaining on disk and ignored going forward.)*
- **Updated `.gitignore` Rules:**
  - Root [`.gitignore`](file:///C:/Users/Lenovo/Desktop/Portfolio/.gitignore): Added `*.pem`, `*.key`, `*.p12`, `*.pfx`, `*.secret`, `.secrets/`, `!.env.example`, `!server/.env.example`, `!my-app/.env.example`, `dist-ssr/`, `**/node_modules/`, `.DS_Store`, `Thumbs.db`.
  - Frontend [`my-app/.gitignore`](file:///C:/Users/Lenovo/Desktop/Portfolio/my-app/.gitignore): Added `*.tsbuildinfo`, `.env`, `.env.*`, `!.env.example`, `*.pem`, `*.key`.
  - Backend [`server/.gitignore`](file:///C:/Users/Lenovo/Desktop/Portfolio/server/.gitignore): Created new ignore file covering `node_modules/`, `.env`, `.env.*`, `!.env.example`, `*.pem`, `*.key`, `*.secret`, `logs/`, `*.log`, `npm-debug.log*`.

---

## 6. Files Changed & Files Intentionally Untouched

### Files Changed / Created in Phase 02
- `my-app/src/App.tsx`: Replaced `useEffect`-based synchronous `setTheme` with lazy `useState` initializer (`window.localStorage.getItem('portfolio-theme')`) while keeping theme sync, localStorage persistence, and 900ms initial loader behavior intact.
- `my-app/src/components/Contact.tsx`: Replaced unused `catch (error)` binding with `catch` (optional catch binding), keeping exact error handling and form behavior unchanged.
- `.gitignore`: Added secret/certificate/OS/nested `node_modules` ignore patterns.
- `my-app/.gitignore`: Added `.env` and secret ignore patterns.
- `server/.gitignore`: Created backend ignore rules.
- `LUXURY_DESIGN_SYSTEM.md`: Created full **Architectural Obsidian & Liquid Titanium** design system specification.
- `LUXURY_IMPLEMENTATION_BLUEPRINT.md`: Created React 19 / Vite 8 / TS 6 compatibility & Sections A–E architectural blueprint (including 3D avatar requirements).
- `PORTFOLIO_PHASE02_SECURITY_AND_DESIGN_REPORT.md`: This report.

### Files Intentionally Untouched
- `my-app/src/data/portfolioData.ts` (user's uncommitted edits + all projects/skills/education/certificates preserved)
- `server/.env` (preserved on disk, untracked from index, never read)
- `server/config/db.js`, `server/server.js` (user's uncommitted edits preserved)
- `server/routes/portfolioRoutes.js`, `server/controllers/portfolioController.js`, `server/middleware/validation.js`, `server/models/*`, `server/package.json` (no breaking API changes made)
- All visual UI components (`Navbar`, `Hero`, `About`, `Skills`, `Certificates`, `Projects`, `Education`, `Experience`, `Footer`, `App.css`, `index.css`, `index.html`) — preserved untouched until Phase 03+ visual build.

---

## 7. Verification Results (Executed After All Phase 02 Edits)

- **ESLint (`npm run lint` in `my-app/`):** **PASSED (0 errors, 0 warnings).**
- **TypeScript + Vite Production Build (`npm run build` -> `tsc -b && vite build` in `my-app/`):** **PASSED in 898ms.**
  - `34` modules transformed
  - `dist/index.html`: `0.45 kB` (gzip `0.29 kB`)
  - `dist/assets/index-BOVDpO4J.css`: `4.88 kB` (gzip `1.77 kB`)
  - `dist/assets/index-C0P8V8l3.js`: `210.46 kB` (gzip `66.83 kB`)
- **Backend JS Syntax (`node --check` on all 8 `.js` files in `server/`):** **PASSED (exit code 0).**
  - Checked: `server.js`, `config/db.js`, `controllers/portfolioController.js`, `middleware/validation.js`, `routes/portfolioRoutes.js`, `models/Project.js`, `models/Certificate.js`, `models/Contact.js`.

---

## 8. Design System & Future 3D Avatar Summary

- **Design System (`LUXURY_DESIGN_SYSTEM.md`):** Establishes **Architectural Obsidian & Liquid Titanium** (`#040405`, `#0B0B0E`, `#D4AF37`, `#E6C767`, `#E2E8F0`, `#1E1B4B`), fluid typography (`Syne`/`Clash Display`, `Plus Jakarta Sans`, `JetBrains Mono`), `8px` spatial grid, concentric `24px`/`16px`/`12px`/`10px` radii, frosted obsidian glass rules, studio lighting constraints, `cubic-bezier(0.22, 1, 0.36, 1)` motion curve, responsive breakpoints, and WCAG AA / reduced-motion rules.
- **Future 3D Avatar Requirement (`LUXURY_IMPLEMENTATION_BLUEPRINT.md`):** Documents the requirement for Kishoreshivan K's personal **3D professional cartoon avatar** in the Hero right column—derived from his real photograph, preserving recognizable facial features with refined studio quality, smooth side-entry animation, subtle idle floating/breathing, gentle cursor 3D parallax, `prefers-reduced-motion` support, and a static/mobile fallback. **No face or avatar was invented or generated.**

---

## 9. Remaining Risks & Blockers

1. **Missing Owner Assets (Blocks Hero Avatar, Resume CTA & Final Project Cards):**
   - Owner's real reference photograph (for the 3D professional cartoon avatar).
   - Resume PDF at `my-app/public/Kishoreshivan-K-Resume.pdf`.
   - Authentic project screenshots, verified GitHub URLs, and live demo URLs (and confirmation on `Portfolio Website` and `Future MERN Project` entries).
2. **MongoDB Credential Rotation Needed:** Because `server/.env` exists in Git history (`794ac49`), rotate credentials before public deployment; note that `794ac49` on `main` still holds the historical commit unless the repo owner later decides to rewrite/purge history or recreate the repo.
3. **Branch Switching Caution:** Because `server/.env` is staged for removal from tracking on `upgrade/luxury-3d-portfolio`, keep a local backup before ever switching back to `main` once committed.
4. **React 19 + TypeScript 6 3D Dependency Verification:** `@react-three/fiber@^9` and `@react-three/drei@^10` peer compatibility with `react@19.2.8` and `typescript@~6.0.2` must be tested cleanly at the start of Phase 03 (with vanilla `three` wrappers as the zero-coupling fallback).

---

## 10. Recommended Phase 03 Implementation Plan

1. **User Sign-Off & Decisions:**
   - Approve committing the staged Git hygiene cleanup (`server/.env` & `server/node_modules/` index removal + `.gitignore` updates) on `upgrade/luxury-3d-portfolio`.
   - Approve removing the typo remote (`git remote remove orgin`), fixing `server/server.js` `PORT` fallback to `5000`, and securing/removing `GET /api/contact`.
   - Provide: (a) your reference photograph, (b) `Kishoreshivan-K-Resume.pdf`, and (c) genuine project screenshots & GitHub/Live Demo links.
2. **Phase 03 Execution (Design Tokens, Fonts, Metadata & Shell):**
   - Install and verify React 19-compatible motion/3D packages (`three`, `@types/three`, `@react-three/fiber@^9`, `@react-three/drei@^10`, `motion`).
   - Implement `LUXURY_DESIGN_SYSTEM.md` CSS tokens, `Syne` + `Plus Jakarta Sans` + `JetBrains Mono` fonts, SEO tags & custom `KK` favicon in `my-app/index.html`.
   - Remove the 900ms blocking startup loader and upgrade `Navbar` (with mobile drawer and all section links) and `Footer` (using `profile.github` / `profile.linkedin`).
