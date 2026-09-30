---
name: Cognitive Architecture
colors:
  surface: '#0d1322'
  surface-dim: '#0d1322'
  surface-bright: '#33394a'
  surface-container-lowest: '#080e1d'
  surface-container-low: '#151b2b'
  surface-container: '#191f2f'
  surface-container-high: '#242a3a'
  surface-container-highest: '#2f3445'
  on-surface: '#dde2f8'
  on-surface-variant: '#c2c6d6'
  inverse-surface: '#dde2f8'
  inverse-on-surface: '#2a3040'
  outline: '#8c909f'
  outline-variant: '#424754'
  surface-tint: '#adc6ff'
  primary: '#adc6ff'
  on-primary: '#002e6a'
  primary-container: '#4d8eff'
  on-primary-container: '#00285d'
  inverse-primary: '#005ac2'
  secondary: '#4fdbc8'
  on-secondary: '#003731'
  secondary-container: '#04b4a2'
  on-secondary-container: '#003f38'
  tertiary: '#c0c1ff'
  on-tertiary: '#1000a9'
  tertiary-container: '#8083ff'
  on-tertiary-container: '#0d0096'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004395'
  secondary-fixed: '#71f8e4'
  secondary-fixed-dim: '#4fdbc8'
  on-secondary-fixed: '#00201c'
  on-secondary-fixed-variant: '#005048'
  tertiary-fixed: '#e1e0ff'
  tertiary-fixed-dim: '#c0c1ff'
  on-tertiary-fixed: '#07006c'
  on-tertiary-fixed-variant: '#2f2ebe'
  background: '#0d1322'
  on-background: '#dde2f8'
  surface-variant: '#2f3445'
typography:
  display:
    fontFamily: Geist
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.03em
  display-mobile:
    fontFamily: Geist
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Geist
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.025em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.015em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: -0.005em
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  label-lg:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: -0.01em
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 10px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

The design system establishes a high-precision, technical aesthetic tailored for an Artificial Intelligence and Machine Learning software engineer. The UI communicates rigorous engineering competence, mathematical clarity, and modern algorithmic execution. It avoids gimmicky cyberpunk or loud gamer tropes, favoring an austere, restrained, lab-grade developer interface.

The visual style synthesizes **Technical Minimalism** with **Subtle Cyber-Glassmorphism**:
- Mathematical rhythm with crisp boundaries, precise monospaced indicators, and structural grid alignments.
- High-contrast technical hierarchy optimized for immediate recruiter scanning (fast evaluation of tech stacks, system architectures, and deployment metrics).
- Deep obsidian and navy base surfaces accented by restrained, low-spread electric blue and algorithmic teal luminescence to denote active state, pipeline throughput, and machine learning model metrics.

## Colors

The palette relies on deep oceanic dark space grounded by calibrated luminescent accents that reflect compute infrastructure, matrix algebra, and data pipelines.

### Dark Mode (Primary Palette)
- **Primary Canvas (`#0B1120`)**: Deep void navy. Serves as the global backdrop to limit eye strain and elevate high-frequency technical data.
- **Secondary Canvas / Elevated Surface (`#111827`)**: Rich charcoal slate. Utilized for modular cards, terminal shells, code blocks, and structural dividers.
- **Surface Accent / Hover (`#1E293B`)**: Mid-slate boundary tone for architectural dividers, ghost borders, and table line treatments.
- **Primary Accent (`#3B82F6`)**: Electric Blue. Applied to primary calls to action, active navigation states, compiler status indicators, and key metric callouts.
- **Secondary Accent (`#14B8A6`)**: Algorithmic Teal. Applied to ML pipeline tags, secondary badges, model inference nodes, and success state telemetries.
- **Text Primary (`#F8FAFC`)**: Crisp optic white-slate for high-legibility headings, key metrics, and primary narrative text.
- **Text Muted (`#94A3B8`)**: Mid-tone slate for supporting descriptions, timestamps, sub-labels, and non-active metadata.

### Light Mode Alternate Palette
- **Canvas Base**: `#F8FAFC` (pure off-white canvas) transitioning to `#FFFFFF` for primary cards.
- **Text Layers**: Primary content sits on `#0F172A` (deep dark slate) with secondary details anchored by `#64748B`.
- **Borders & Dividers**: Crisp `#E2E8F0` micro-borders ensuring architectural containment without visual density.
- **Accents**: `#2563EB` (deeper electric blue) and `#0D9488` (deep teal) to satisfy WCAG AAA readability thresholds on bright backgrounds.

## Typography

The typographic hierarchy uses a triad of specialized typefaces:
- **Headlines (`Geist`)**: Delivers geometric precision and neutral, clean line finishes for prominent headlines, section titles, and developer identities.
- **Body Text (`Inter`)**: Highly legible, screen-optimized humanist-grotesque ensuring effortless reading across lengthy project descriptions, architecture retrospectives, and experience summaries.
- **Labels, Metrics & Code (`JetBrains Mono`)**: Strict tabular alignment for telemetry figures, tech stack chips, git hashes, compiler parameters, and code snippets.

### Rules of Application
- Technical tags, benchmark figures (e.g., `Loss: 0.0124`, `F1: 0.94`), and timestamps must strictly render in `JetBrains Mono`.
- Display headings utilize tight negative letter-spacing (`-0.03em` to `-0.02em`) to maintain optical cohesion across dense engineering layouts.
- Text blocks within descriptions are constrained to a maximum width of `68ch` to preserve line-scanning efficiency for technical recruiters.

## Layout & Spacing

The layout is built upon an 8pt architectural grid system, balancing density with whitespace to keep complex technical profiles structured and accessible.

### Grid Framework
- **Desktop (>= 1024px)**: 12-column dynamic grid, maximum layout container width of `1280px`, centered with `2rem` outer page margins and `1.5rem` internal gutters.
- **Tablet (768px - 1023px)**: 8-column layout with `1.5rem` margins and `1rem` gutters. Dual-column representations for project dossiers and skill graphs.
- **Mobile (< 768px)**: 4-column linear vertical stack with `1.25rem` margins and `1rem` gutters. Architectural diagrams collapse into tabbed or horizontal swipe views.

### Spacing Principles
- Vertical rhythm strictly uses multiples of 8 (`space-sm` = 8px, `space-md` = 16px, `space-lg` = 24px, `space-xl` = 40px). 
- Card contents adhere to `1.5rem` internal padding across desktop, reducing to `1rem` on mobile viewports.
- Sections are bounded by distinct vertical intervals (`4rem` to `6rem`) reinforced by 1px horizontal rule dividers (`#1E293B`).

## Elevation & Depth

Visual depth is achieved through **low-contrast micro-outlines** combined with **subtle tinted luminescent backdrops**, avoiding heavy drop shadows.

### Elevation Levels

- **Base Canvas (Level 0)**: Background tone `#0B1120`. No elevation or shadow.
- **Layer 1 (Cards, Code Blocks, Shell Panels)**: Surface color `#111827`, wrapped in a razor-thin 1px border of `#1E293B`.
- **Layer 2 (Hover States, Interactive Cards)**: Border shifts subtly to `rgba(59, 130, 246, 0.4)` (Electric Blue) or `rgba(20, 184, 166, 0.4)` (Teal), paired with a diffuse, restrained glow:
  - `box-shadow: 0 0 20px -5px rgba(59, 130, 246, 0.15);`
- **Layer 3 (Overlays, Floating Navigation, Command Modals)**: Translucent `#0B1120` at `80%` opacity with `backdrop-filter: blur(16px)` and a continuous micro-border of `rgba(248, 250, 252, 0.1)`. Shadows use an ultra-diffused, soft spread:
  - `box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.4);`

## Shapes

The design system adopts a **Soft (Level 1)** structural rounding profile. This reinforces an analytical, industrial, and modular developer environment. Overly rounded or pill-dominant shapes are restricted strictly to micro-indicator status dots.

- **Primary Components (Inputs, Buttons, Cards, Badges)**: Bounded by `0.25rem` (4px) or `0.375rem` (6px) border radii.
- **Large Structural Containers (Panels, Terminal Windows)**: Bounded by `0.5rem` (8px).
- **Metric Nodes / Status Dots**: Pure circular (`9999px`) forms used only for server status pulses, branch nodes, and avatar indicators.

## Components

### Buttons
- **Primary Technical CTA**: Solid `#3B82F6` with `#F8FAFC` text. Border radius `4px`. High-emphasis hover: `#2563EB` with an ambient glow of `0 0 16px rgba(59, 130, 246, 0.35)`.
- **Secondary / Ghost Button**: Background transparent, surface border `1px solid #1E293B`, text `#F8FAFC`. On hover: border transitions to `rgba(59, 130, 246, 0.6)` with background `rgba(59, 130, 246, 0.05)`.
- **Monospace Action Button**: `JetBrains Mono` text, padded `6px 12px`, featuring leading CLI glyphs (`$`, `>`).

### Badges & Technical Chips
- **ML / Stack Chips**: Compact, low-height inline badges. Monospaced typography (`label-sm`).
- **Style**: Background `rgba(30, 41, 59, 0.6)`, text `#94A3B8`, border `1px solid rgba(148, 163, 184, 0.2)`.
- **Active / Highlighted Chip**: Background `rgba(20, 184, 166, 0.1)`, text `#14B8A6`, border `1px solid rgba(20, 184, 166, 0.4)`.

### Project Dossier Cards
- **Structure**: Surface `#111827`, border `1px solid #1E293B`, rounded `8px`.
- **Features**: Distinct card header section containing the project mono title, active git release tag, and external link actions. Body contains project impact metrics, brief architectural summary, and a bottom pinned row of technology chips.
- **Hover Behavior**: Subtle Y-axis translation (`-2px`), border color changes to `rgba(59, 130, 246, 0.5)`, low-opacity blue luminescent floor shadow.

### Code / Terminal Panels
- **Structure**: Dark background (`#070B14`), header bar with window control pills (`#EF4444`, `#F59E0B`, `#10B981` at 6px diameter), and active file path in `JetBrains Mono`.
- **Code Highlighting**: Reserved syntax tokens mapping directly to the primary blue (`#3B82F6`) for keywords and secondary teal (`#14B8A6`) for strings and outputs.

### Inputs & Search Bars
- **Surface**: Background `#0B1120`, border `1px solid #1E293B`, text `#F8FAFC`.
- **Focus State**: Border transitions to `#3B82F6`, inner shadow absent, micro-glow applied `0 0 0 1px #3B82F6`. Monospaced placeholder tokens with low opacity (`#64748B`).