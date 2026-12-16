# PORTFOLIO GLOBAL THEME UPDATE REPORT — OBSIDIAN BLACK + CHAMPAGNE GOLD

**Date:** 2026-12-14  
**Project Root:** `C:\Users\Lenovo\Desktop\Portfolio`  
**Active Branch:** `upgrade/luxury-3d-portfolio` (`main` untouched at `7fed7ba`; nothing committed, pushed, or deployed)

---

## 1. New Palette Applied (80% Obsidian Black / 15% Ivory & Warm Beige / 5% Champagne Gold)

| Role | Value | Usage |
|---|---|---|
| **Primary Background** | `#0B0B0D` | Main page canvas, 3D stage backdrops, button text on gold |
| **Primary Accent** | `#C9A66B` | Champagne Gold eyebrows, active indicators, focus rings, metallic trim, primary CTA |
| **Secondary Accent** | `#D8C3A5` | Warm Beige sub-labels, tech tags, secondary highlights, orbital accents |
| **Primary Text** | `#F5F1E8` | Ivory White headings, display title, interactive links & inputs |
| **Secondary Text** | `#A8A29E` | Muted Warm Gray body copy, summaries, hints, placeholders |
| **Glass Surface** | `rgba(255, 255, 255, 0.045)` | Translucent obsidian frosted cards, navbar, inputs, modals |
| **Glass Border** | `rgba(201, 166, 107, 0.22)` | Subtle metallic champagne-gold hairline borders |
| **Gold Glow** | `rgba(201, 166, 107, 0.20)` | Restrained hover/card shadow glow |

---

## 2. Old Colors Replaced

Completely removed and verified `0` remaining occurrences across `my-app/src/` of:
- Midnight Cobalt & Blues (`#030A1C`, `#05112E`, `#051130`, `#061233`, `#071330`, `#0B1B48`, `#0B1D4A`, `#0F2355`, `#1E3A8A`, `#1E40AF`, `#2563EB`, `#3B82F6`, `#60A5FA`, `#93C5FD`, `#0284C7`, `#dbeafe`)
- Crimson & Legacy Reds (`#EF4444`, `#DC2626`)
- Violet & Emerald & Bright Orange (`#a78bfa`, `#10B981`, `#059669`, `#F59E0B`, `#FB923C`, `#FFA500`)

---

## 3. Files Modified & Components Updated

### Global Tokens, Shell & Sections (covers Navbar, About, Certificates, Education, Experience, Footer, Buttons, Modals & Form Controls)
- `my-app/src/index.css` — Replaced root CSS custom properties with Obsidian Black + Champagne Gold tokens, restrained champagne/beige ambient canvas washes, `#C9A66B` `:focus-visible` ring, and elevated obsidian alternate toggle mode.
- `my-app/src/App.css` — Updated `.brand-mark`, `.eyebrow`, `.btn-primary` (`#D8C3A5` -> `#C9A66B` metallic CTA with `#0B0B0D` ink), `.btn-secondary` (translucent glass), `.orb-one`/`.orb-two`, `.tech-list` pills, `.contact-form` inputs/placeholders, `.status-success` / `.status-error` (`#D8C3A5` / muted `#E2A39A`), `.card-meta`, `.timeline-company`, and `.footer-socials` hover states.
- `my-app/src/App.tsx` — Switched theme storage key to `'portfolio-theme-obsidian'` defaulting to `'dark'`.
- `my-app/src/components/Navbar.css` — Updated sticky glass header (`rgba(255, 255, 255, 0.045)`, `rgba(201, 166, 107, 0.22)` border), metallic gold `KK` badge, `#A8A29E` -> `#C9A66B` nav hover underline, and gold-bordered icon buttons.
- `my-app/src/components/Hero.css` — Updated split-screen Hero surface, subtle champagne-gold grid lines, `#C9A66B` live badge dot, `#F5F1E8` heading, `#C9A66B` role subtitle, `#A8A29E` summary, gold-bordered stack pills, CTAs, social links, 3D stage backdrop, and WebGL fallback card.
- `my-app/src/components/Skills.css` — Updated 3D Orbital stage, Skill Inspector box, `#C9A66B` category pill, active champagne-gold skill pills, and mobile fallback core.
- `my-app/src/components/Projects.css` — Updated floating glass project cards (`rgba(255, 255, 255, 0.045)`), champagne-gold hover border & glow, `Project Details` trigger buttons, and dark obsidian detail modal (`rgba(20, 20, 24, 0.96)`).
- `my-app/src/components/Contact.css` — Updated Direct Channels cards, Liquid Mercury orb stage, `"Open Contact Form"` pill, CSS fallback orb, and close buttons.

### 3D Lighting, Materials, Procedural Textures & Fallback Updates
- `my-app/src/components/hero/HeroOfficeCanvas.tsx` — Updated studio lighting to warm `#F5F1E8` ambient/key directional light, `#C9A66B` champagne-gold fill (`1.45`), `#D8C3A5` warm-beige rim (`1.05`), and `#050507` grounding `<ContactShadows />`.
- `my-app/src/components/hero/OfficeEnvironment.tsx` — Updated ground disc (`#0E0E12`), `#C9A66B` ground ring, smoked glass panels (`#18181D` / `#16161B`) with champagne-gold & warm-beige top trim, matte obsidian desk (`#141418`) with subtle `#C9A66B` under-rim trim, charcoal/pewter chair, champagne-gold notebook, ivory ceramic mug, and brushed metallic `#C9A66B` / `#D8C3A5` floating geometric primitives.
- `my-app/src/components/hero/AvatarShowcase.tsx` — Updated framing halo rings to `#C9A66B` (`opacity: 0.42`) and `#D8C3A5` (`opacity: 0.24`) over `#141418` smoked obsidian glass, preserving the existing cutout avatar untouched.
- `my-app/src/components/hero/SocialSpheres.tsx` — Updated outer glass spheres to smoked obsidian (`#18181D`) with `#C9A66B` (GitHub) and `#D8C3A5` (LinkedIn) metallic orbital rings.
- `my-app/src/components/hero/createTextures.ts` — Updated ultrawide monitor IDE screen to Obsidian `#0B0B0D` + `#141418` + `#C9A66B` / `#D8C3A5` / `#F5F1E8` UI bars, and social medallions to dark obsidian metallic discs with `#C9A66B` / `#D8C3A5` borders and `#F5F1E8` / `#0B0B0D` icons.
- `my-app/src/components/hero/HeroFallback.tsx` — Switched 2D WebGL fallback portrait reference to the already-existing dark-studio asset `kishore-avatar-3d.jpg` (no avatar regenerated).
- `my-app/src/components/skills/SkillsOrbitalCanvas.tsx` — Updated outer twisted glass torus (`#1C1B20`), inner champagne-gold prism core (`#C9A66B` with subtle `#D8C3A5` emissive), dark obsidian `SKILLS` banner (`#0B0B0D` + `#C9A66B`/`#D8C3A5` border + `#F5F1E8` text), smoked-glass capsules (`#141418` default, `#C9A66B` active with `#0B0B0D` dark label), and `#F5F1E8` / `#C9A66B` / `#D8C3A5` lighting.
- `my-app/src/components/contact/MercuryOrbCanvas.tsx` — Updated reflective sphere tint (`#D8C3A5` warm metallic chrome), dark-obsidian `CONTACT ME` banner, warm `#F5F1E8` / `#C9A66B` / `#D8C3A5` studio point lights, and procedural `<Lightformer>` reflections.

*(Preserved untouched: `portfolioData.ts`, `About.tsx`, `Certificates.tsx`, `Education.tsx`, `Experience.tsx`, `Footer.tsx`, `Projects.tsx`, `Skills.tsx`, `Contact.tsx`, `Hero.tsx`, `Navbar.tsx`, `package.json`, and all `server/` files.)*

---

## 4. Verification Results

- **Legacy Color Audit (`Get-ChildItem ... | Select-String` across `my-app/src/`):** **PASSED** — `0` occurrences of old cobalt/blue, crimson, violet, emerald, or bright orange tokens.
- **`npm run lint` (`eslint .` in `my-app/`):** **PASSED** (`0` errors, `0` warnings).
- **`npm run build` (`tsc -b && vite build` in `my-app/`):** **PASSED in `6.30s`** (`2,809` modules transformed):
  - `dist/index.html`: `1.04 kB` (gzip `0.55 kB`)
  - `dist/assets/kishore-avatar-3d-CQt4iBPL.jpg`: `429.96 kB`
  - `dist/assets/kishore-avatar-studio-hrFe8NoH.jpg`: `477.59 kB`
  - `dist/assets/index-Q-9ZEjcB.css`: `25.61 kB` (gzip `5.62 kB`)
  - `dist/assets/Float-BfbkvLwi.js`: `2.80 kB` (gzip `1.24 kB`)
  - `dist/assets/SkillsOrbitalCanvas-C2SQYJKc.js`: `12.39 kB` (gzip `5.02 kB`)
  - `dist/assets/HeroOfficeCanvas-BrvEVNVv.js`: `22.36 kB` (gzip `6.68 kB`)
  - `dist/assets/MercuryOrbCanvas-DRuy5P1p.js`: `58.60 kB` (gzip `21.26 kB`)
  - `dist/assets/index-DIdaUt09.js`: `345.44 kB` (gzip `117.64 kB`)
  - `dist/assets/extends-BNUjcyu_.js`: `925.61 kB` (gzip `245.33 kB`)

---

## 5. Remaining Issues / Notes

1. **Live Browser Visual Verification:** Automated browser QA was not re-executed after the Obsidian Black + Champagne Gold update; recommend previewing locally (`npm --prefix my-app run dev`) across desktop, tablet, and mobile to visually inspect the 3D reflections and warm lighting balance.
2. **Vite Chunk Size Notice:** The shared Three.js/R3F chunk (`extends-BNUjcyu_.js`, `925.61 kB` minified / `245.33 kB` gzip) exceeds Vite's default 500 kB chunk warning threshold.
3. **Owner Content Still Pending:** Project cards preserve existing records with hidden placeholder URLs (`portfolioData.ts`) and `my-app/public/Kishoreshivan-K-Resume.pdf` is still absent.
