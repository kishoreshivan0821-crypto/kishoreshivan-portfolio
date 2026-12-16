# LUXURY DESIGN SYSTEM — ARCHITECTURAL OBSIDIAN & LIQUID TITANIUM

**Scope:** Design specification for Phase 03–08 upgrade of Kishoreshivan K's developer portfolio.  
**Status:** Specification only (not yet applied to live UI components).  
**Aesthetic Direction:** Quiet architectural luxury, precision industrial surfaces, restrained spatial depth (inspired by Apple VisionOS, Linear, and Porsche Design). Strictly excludes neon-gamer RGB palettes, cluttered gradients, and generic IT-office stock imagery.

---

## 1. Color Tokens

### Core Surfaces & Accents
| Token Name | Hex / Value | Usage |
|---|---|---|
| `--bg-obsidian` | `#040405` | Primary page canvas, deep studio void |
| `--bg-carbon` | `#0B0B0E` | Secondary elevated surfaces, bento tiles, modal drawers |
| `--bg-carbon-elevated` | `#121218` | Hover surfaces, active interactive panels |
| `--accent-gold` | `#D4AF37` | Champagne Gold — primary architectural highlights, keycap bevels, active ring |
| `--accent-gold-soft` | `#E6C767` | Soft Gold — subtle hover text, micro-labels, specular glints |
| `--text-titanium` | `#E2E8F0` | Titanium Silver — primary headings and high-emphasis body copy |
| `--text-muted` | `#94A3B8` | Secondary narrative text, metadata, captions |
| `--text-subtle` | `#64748B` | Tertiary labels, dividers, disabled cues |
| `--ambient-indigo` | `#1E1B4B` | Deep Indigo — restrained volumetric ambient rim light & radial backdrop glow |

### Semantic Status & Glass Tokens
| Token Name | Value | Usage |
|---|---|---|
| `--glass-surface` | `rgba(11, 11, 14, 0.68)` | Frosted obsidian card base |
| `--glass-surface-strong` | `rgba(11, 11, 14, 0.86)` | Navigation bar, contact drawer, tooltips |
| `--border-hairline` | `rgba(226, 232, 240, 0.09)` | Default 1px architectural hairline border |
| `--border-gold-subtle` | `rgba(212, 175, 55, 0.28)` | Active/focused metallic accent hairline |
| `--status-success` | `#34D399` | Contact submission success badge & subtle ring |
| `--status-error` | `#F87171` | Field validation and API error messages |

### Contrast Compliance Rules
- Primary text (`#E2E8F0` on `#040405` / `#0B0B0E`): contrast ratio **> 14:1** (exceeds WCAG AAA).
- Secondary text (`#94A3B8` on `#0B0B0E`): contrast ratio **> 6.5:1** (exceeds WCAG AA).
- Champagne Gold (`#D4AF37` on `#040405`): contrast ratio **> 9.4:1** for large headings/icons and standard text.
- Never place dark text over `#1E1B4B` or low-opacity glass without checking AA (`>= 4.5:1`).

---

## 2. Typography Scale

### Font Families
| Role | Font Family | Fallback Stack | Source Strategy |
|---|---|---|---|
| **Display / Headings** | `Syne` (or `Clash Display`) | `'Space Grotesk', system-ui, sans-serif` | Self-hosted `@fontsource/syne` or Fontshare/Google Fonts with `font-display: swap` |
| **Body / UI** | `Plus Jakarta Sans` | `'Inter', system-ui, sans-serif` | `@fontsource/plus-jakarta-sans` or Google Fonts with `font-display: swap` |
| **Technical Metadata** | `JetBrains Mono` | `ui-monospace, SFMono-Regular, monospace` | `@fontsource/jetbrains-mono` or Google Fonts with `font-display: swap` |

### Fluid Type Scale
| Token | Size (`clamp`) | Line Height | Letter Spacing | Weight | Usage |
|---|---|---|---|---|---|
| `--text-hero` | `clamp(2.5rem, 5.2vw, 4.75rem)` | `1.04` | `-0.03em` | `700` | Hero `h1` (`Kishoreshivan K`) |
| `--text-h2` | `clamp(1.75rem, 3.2vw, 2.75rem)` | `1.12` | `-0.02em` | `600` | Section titles |
| `--text-h3` | `clamp(1.15rem, 1.5vw, 1.4rem)` | `1.25` | `-0.01em` | `600` | Project, Bento, Skill card titles |
| `--text-body-lg` | `clamp(1.05rem, 1.2vw, 1.18rem)` | `1.65` | `0` | `400` | Hero summary & About lead |
| `--text-body` | `0.975rem` (`15.6px`) | `1.68` | `0` | `400` | Standard paragraphs |
| `--text-mono-sm` | `0.75rem` (`12px`) | `1.4` | `0.18em` | `500` | Eyebrows, years, tech badges, coordinates (`JetBrains Mono`, uppercase where appropriate) |

---

## 3. Spacing System

Based on an `8px` architectural grid (`0.5rem` base unit):
- `--space-1`: `4px` (`0.25rem`) — micro gaps inside keycaps/badges
- `--space-2`: `8px` (`0.5rem`) — inline icon gaps
- `--space-3`: `12px` (`0.75rem`) — pill clusters
- `--space-4`: `16px` (`1rem`) — compact card padding & grid gutter
- `--space-6`: `24px` (`1.5rem`) — standard bento grid gap & card padding
- `--space-8`: `32px` (`2rem`) — large architectural card padding
- `--space-12`: `48px` (`3rem`) — subsection separation
- `--space-20`: `80px` (`5rem`) — mobile section vertical rhythm
- `--space-28`: `112px` (`7rem`) — desktop section vertical rhythm (`padding-block`)
- **Container Max Width:** `1280px` centered with `clamp(16px, 4vw, 48px)` horizontal viewport padding.

---

## 4. Border & Radius Rules

- **Hairline Precision:** Default border width is `1px solid var(--border-hairline)`. Avoid thick `2px+` borders except on `:focus-visible` outlines.
- **Corner Radius Hierarchy (Nested Concentricity):**
  - Outer Monolith / Bento Shells: `24px` (`--radius-xl`)
  - Inner Sub-cards / Project Media Frames: `16px` (`--radius-lg`)
  - Form Inputs / Interactive Panels: `12px` (`--radius-md`)
  - Mechanical Keycaps (GitHub / LinkedIn): `10px` (`--radius-sm`) with subtle bottom lip bevel
  - Pills / Tech Tags / Magnetic CTA Buttons: `9999px` (`--radius-pill`)
- **Metallic Rim Highlight:** Top-edge `1px` inner highlight (`inset 0 1px 0 rgba(226, 232, 240, 0.08)`) simulates chamfered titanium under overhead studio light.

---

## 5. Glass Material Rules

- **Frosted Obsidian Glass (Standard Card):**
  - `background: linear-gradient(145deg, rgba(18, 18, 24, 0.72), rgba(4, 4, 5, 0.85))`
  - `backdrop-filter: blur(18px) saturate(135%)`
  - `border: 1px solid rgba(226, 232, 240, 0.09)`
- **Floating Navigation / Drawers:**
  - `backdrop-filter: blur(24px) saturate(150%)`
  - Higher opacity (`0.84`) to guarantee text legibility over scrolling 3D canvases.
- **Performance Guardrail:** Limit simultaneous full-blur layers inside scrolling grids; on mobile (`<= 640px`) or `prefers-reduced-transparency`, reduce blur radius to `10px` or fall back to solid `#0B0B0E` at `94%` opacity.

---

## 6. Shadow & Lighting Rules

- **Studio Shadow Stack:** Multi-layered soft ambient + tight contact shadows:
  - `--shadow-card`: `0 24px 64px -16px rgba(0, 0, 0, 0.75), 0 1px 0 rgba(226, 232, 240, 0.06) inset`
  - `--shadow-hover`: `0 32px 80px -12px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(212, 175, 55, 0.24)`
- **Volumetric Rim Lighting (Controlled):**
  - Max 1 subtle radial `#1E1B4B` ambient wash (`opacity: 0.28–0.35`) and 1 warm `#D4AF37` rim glint (`opacity: 0.08–0.14`) per viewport section.
  - Strictly forbid saturated cyan/magenta/neon glow halos.

---

## 7. Animation Principles

- **Easing Curve:** Architectural exponential settle `cubic-bezier(0.22, 1, 0.36, 1)` (`duration: 0.55s–0.85s` for entrances, `0.22s` for micro-interactions).
- **Magnetic Controls:** Max displacement `±8px` on pointer hover; spring stiffness balanced so buttons never jitter.
- **3D Scene Pacing:**
  - Idle floating amplitude `<= 0.12` world units, slow period (`5s–7s`).
  - Off-screen WebGL `<Canvas>` loops **must pause** via `IntersectionObserver`.
- **Zero Artificial Startup Blocking:** Remove the existing 900ms blocking loader in `App.tsx`; Hero typography renders immediately while 3D canvases stream in via `Suspense`.

---

## 8. Responsive Behavior

| Breakpoint | Width | Grid & 3D Strategy |
|---|---|---|
| **Desktop** | `>= 1024px` | Full asymmetric Hero (`1.15fr / 0.85fr`), 12-col Editorial Bento, 3D Skills Universe (`Canvas`), 3-col Spatial Project Gallery, Liquid Mercury Contact orb + panel |
| **Tablet** | `641px – 1023px` | Hero stacked or balanced 2-col (`1fr / 0.9fr`), 2-col Project & Certificate grids, interactive 2D/capped-DPR 3D (`dpr={[1, 1.5]}`) |
| **Mobile** | `<= 640px` | Single-column flow, compact sticky top bar with accessible drawer menu, lightweight static/2D avatar & skill explorer fallback (avoids heavy refractive WebGL shaders on small GPUs) |

---

## 9. Accessibility Rules

- **Reduced Motion (`prefers-reduced-motion: reduce`):** Disable auto-floating, parallax, smooth-scroll overrides, and continuous 3D rotation; render static pose or clean 2D editorial card.
- **Keyboard Navigation:** Visible `2px solid #D4AF37` focus-visible outline with `3px` offset on every interactive link, button, keycap, skill capsule, and input.
- **Skip Link & Landmarks:** Add `"Skip to main content"` link, single `<main>`, semantic `<header>`, `<nav>`, `<section aria-labelledby>`, and `<footer>`.
- **Form & Dynamic Regions:** Explicit `<label>` associations on all contact inputs and `aria-live="polite"` status announcements.
- **3D Canvas Alternatives:** Every 3D showcase (`Skills Universe`, `Hero Avatar/Monolith`, `Mercury Orb`) has a DOM-accessible interactive/semantic control layer so screen readers and keyboard-only users receive 100% of information.
