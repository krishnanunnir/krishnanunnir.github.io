---
name: bizzaretor.com — Engineering Monograph
description: Prussian-masthead, cool-cotton technical dossier design system established on bizzaretor.com/resume/.
colors:
  prussian-navy: "#16283a"
  cobalt-accent: "#1d4e89"
  cobalt-hover: "#143a68"
  cobalt-wash: "rgba(29, 78, 137, 0.06)"
  cotton-paper: "#f7f7f8"
  cotton-pure: "#ffffff"
  ink-body: "#272b30"
  ink-muted: "#525a65"
  hairline-rule: "#d5d9e0"
  hairline-subtle: "#e2e5ea"
  prussian-sub: "#edf1f6"
  prussian-muted: "#b7c4d3"
  prussian-rule: "rgba(247, 247, 248, 0.24)"
  prussian-rule-strong: "rgba(247, 247, 248, 0.52)"
typography:
  display:
    fontFamily: "DM Serif Text, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(2.15rem, 3.2vw, 2.6875rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "0.012em"
  headline:
    fontFamily: "DM Serif Text, Georgia, 'Times New Roman', serif"
    fontSize: "1.04rem"
    fontWeight: 400
    lineHeight: 1.16
    letterSpacing: "normal"
  title:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.48
    letterSpacing: "-0.008em"
  body:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.48
    fontFeature: "tnum"
  label:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.36
    fontFeature: "tnum"
rounded:
  none: "0px"
  marker: "50%"
spacing:
  xs: "4px"
  sm: "8px"
  md: "10px"
  lg: "16px"
  xl: "18px"
  2xl: "26px"
  3xl: "44px"
  frame-pad: "clamp(20px, 7.14vw, 96px)"
components:
  button-print:
    backgroundColor: "rgba(247, 247, 248, 0.04)"
    textColor: "{colors.cotton-paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "5px 11px"
  button-print-hover:
    backgroundColor: "{colors.cotton-paper}"
    textColor: "{colors.prussian-navy}"
  button-copy-email:
    backgroundColor: "transparent"
    textColor: "{colors.ink-body}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "4px 0"
  button-copy-email-hover:
    textColor: "{colors.cobalt-accent}"
  folio-bar:
    backgroundColor: "{colors.cotton-pure}"
    textColor: "{colors.ink-muted}"
    height: "44px"
  folio-nav-link-active:
    textColor: "{colors.prussian-navy}"
    padding: "0 2px"
  masthead-band:
    backgroundColor: "{colors.prussian-navy}"
    textColor: "{colors.cotton-paper}"
    padding: "25px 0 27px"
  spec-ledger:
    backgroundColor: "transparent"
    textColor: "{colors.cotton-paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "2px 10px"
    width: "280px"
  oss-item:
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    padding: "3px 0"
  skills-row:
    textColor: "{colors.ink-body}"
    typography: "{typography.label}"
    padding: "2px 0"
  role-entry:
    textColor: "{colors.ink-body}"
    typography: "{typography.body}"
    padding: "0 0 10px"
  architecture-fold-trigger:
    backgroundColor: "transparent"
    textColor: "{colors.cobalt-accent}"
    typography: "{typography.label}"
    padding: "2px 0"
  architecture-fold-trigger-hover:
    textColor: "{colors.cobalt-hover}"
  architecture-fold-panel:
    backgroundColor: "{colors.cobalt-wash}"
    textColor: "{colors.ink-body}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
  folio-footer:
    backgroundColor: "{colors.cotton-pure}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    padding: "18px 0 22px"
---

# Design System: bizzaretor.com — Engineering Monograph

## Overview

**Creative North Star: "The Engineering Monograph"**

The Engineering Monograph visual system frames a technical career and body of software work like a bound, peer-reviewed dossier rather than a boxed SaaS dashboard or generic resume sheet. A full-bleed Prussian navy masthead anchors identity and key profile facts at high contrast, opening immediately onto cool cotton paper structured exclusively by crisp 1px hairlines, tabular figures, and generous editorial margins.

Every surface is strictly flat and right-angled: there are no drop shadows, rounded cards, pill tags, or tracked ALL-CAPS eyebrow kickers. Visual hierarchy rests on surface polarity—pure white framing strips, deep Prussian ink and masthead ground, cool cotton paper—paired with a book-serif display voice and a tight, legible grotesque body face tuned for dense desktop evaluation and crisp mobile reading.

Scope note: This specification documents the Engineering Monograph visual world as shipped on `/resume/` (`src/styles/resume.css` and `src/templates/resume.mjs`), calibrated from the initial surface brief to the built tokens (`#16283a` Prussian navy, `#f7f7f8` cotton paper, `#d5d9e0` structural hairlines, and a `384px` / `1fr` one-third to two-thirds desktop spread). Other routes on `bizzaretor.com` (`/`, `/projects/`, `/blog/`, and `404`) currently retain the separate warm-paper stylesheet (`src/styles/main.css`) until unified.

**Key Characteristics:**
- High-contrast surface polarity between full-bleed Prussian navy (`#16283a`), pure white utility bars (`#ffffff`), and cool cotton reading paper (`#f7f7f8`).
- Strictly flat elevation with zero drop shadows and sharp `0px` corners across all buttons, ledgers, and disclosure panels.
- Editorial pairing of self-hosted DM Serif Text (`400`) for display and section headings with variable Figtree (`400`–`700`) and global tabular numerals for dense technical prose.
- Disciplined Technical Cobalt (`#1d4e89`) reserved strictly for interactive affordances, focus rings, copy confirmations, and opened architecture disclosures.
- First-class print fidelity via a dedicated `@media print` stylesheet that inverts the masthead to monochrome white paper and suppresses web chrome.

## Colors

A disciplined cool-slate and ink palette organized around a single deep Prussian structural anchor, one reserved cobalt interactive accent, and neutral cotton-paper surfaces.

### Primary
- **Prussian Navy** (`#16283a`): Full-bleed masthead ground, primary display and heading ink on cotton paper, active navigation indicator rule, skill-category dot markers, list markers, skip-link focus banner, and text selection highlight.

### Secondary
- **Technical Cobalt** (`#1d4e89`): Interactive link hover states across the utility bar, open-source list, and footer; `2px` keyboard focus outlines on cotton paper; email copy confirmation state; and system architecture fold trigger labels.
- **Deepened Cobalt Hover** (`#143a68`): Active hover darkening for interactive disclosure triggers (`Read system architecture note +` / `Hide system architecture note −`).
- **Translucent Cobalt Wash** (`rgba(29, 78, 137, 0.06)`): Subtle paper tint marking the interior of an expanded inline system architecture note.

### Neutral
- **Cotton Paper** (`#f7f7f8`): Primary page canvas for the open-book reading spread and inverted primary ink on the Prussian navy masthead (display title, specification ledger values, print button text, selection text, and focus outlines inside the masthead).
- **Pure Cotton** (`#ffffff`): Framing utility surface for the top folio bar and bottom monograph footer, and white-paper background under `@media print`.
- **Body Charcoal** (`#272b30`): Sustained body prose, experience bullets, skill item lists, utility email copy control, and expanded architecture note copy.
- **Slate Muted** (`#525a65`): Secondary metadata, tenure periods, project summaries, education degree lines, inactive navigation items, role em-dash separators, scrollbar thumb, and footer copy.
- **Ice Hairline** (`#d5d9e0`): Primary `1px` structural seams separating the top utility bar, vertical open-book manuscript gutter, left-rail sections, expanded disclosure borders, and footer.
- **Subtle Hairline** (`#e2e5ea`): Secondary `1px` intra-section separators dividing individual open-source items and chronological experience entries.
- **Prussian Sub-Ink** (`#edf1f6`): High-legibility secondary ink for the role and primary stack subtitle inside the Prussian masthead.
- **Prussian Muted Ink** (`#b7c4d3`): Tertiary inverted ink for the two-line masthead positioning summary and specification ledger keys.
- **Prussian Hairline** (`rgba(247, 247, 248, 0.24)`): Perimeter frame and horizontal row dividers of the masthead specification ledger.
- **Prussian Strong Rule** (`rgba(247, 247, 248, 0.52)`): High-definition `1px` outline framing the print action button against the Prussian masthead.

### Named Rules
**The Polarity Band Rule.** Deep Prussian (`#16283a`) owns the full-bleed masthead band, display/heading ink, and active navigation indicator, while cool cotton paper (`#f7f7f8`) and pure white utility strips (`#ffffff`) carry sustained reading; never scatter dark containers into the cotton reading spread.

**The Reserved Cobalt Rule.** Technical Cobalt (`#1d4e89`) is reserved exclusively for interactive intent—link hover underlines, `2px` keyboard focus outlines, email copy confirmation, disclosure triggers, and the 6% wash of an expanded architecture note—never static headings or decorative fills.

**The White-Paper Print Inversion Rule.** Under `@media print`, the Prussian masthead inverts to pure white paper (`#ffffff`) with deep monochrome ink (`#111111`) and a `1.2pt` bottom rule so PDF exports print cleanly without ink-heavy dark blocks.

## Typography

**Display Font:** DM Serif Text (self-hosted WOFF2, with `Georgia, "Times New Roman", serif` fallback)
**Body Font:** Figtree (self-hosted variable WOFF2 `400`–`800`, with `-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif` fallback)
**Label/Mono Font:** Figtree with global `tabular-nums` (no separate monospace font)

**Character:** Self-hosted DM Serif Text gives the masthead name and section headings the authority of a technical monograph title page, while Figtree keeps dense multi-column experience bullets, tabular dates, and specification tables razor-sharp at compact sizes. Headings apply `text-wrap: balance`, and the entire document enables `optimizeLegibility` and `tabular-nums`.

### Hierarchy
- **Display** (`400`, `clamp(2.15rem, 3.2vw, 2.6875rem)`, `1.04`, `+0.012em` tracking): Reserved strictly for the candidate name inside the Prussian masthead; settles to `2rem` at `640px` and below, and `20pt` in print.
- **Headline** (`400`, `1.04rem` desktop / `1.2rem` mobile, `1.16`): DM Serif Text column and section titles (`Open Source`, `Technical Skills`, `Education`, `Experience`), plus the `1.05rem` (`+0.005em`) brand domain mark in the top utility bar.
- **Title** (`700`, `0.875rem` desktop / `0.96rem` mobile, `1.48`, `-0.008em` tracking): Bold Figtree headings for chronological experience entries (`Company — Role`), paired with `0.98rem` (`500`, `1.35`) for the masthead role subtitle and `0.8125rem` (`700`, scaling to `0.9rem` mobile) for open-source and institution names.
- **Body** (`400`, `0.875rem` desktop / `0.9375rem` mobile, `1.48`, `tabular-nums`): Document base type, stepping slightly tighter for masthead summary copy (`0.84rem`, max measure `58ch`), experience bullets (`0.765rem`, `1.37` desktop; `0.88rem`, `1.54` mobile), and expanded architecture notes (`0.79rem`, `1.5`, max measure `74ch`).
- **Label** (`400`–`700`, `0.75rem`–`0.8125rem`, `1.32`–`1.38`, `tabular-nums`, sentence/title case): Navigation items (`0.8125rem`, `500` rest / `600` current), top-bar email copy button (`0.78rem`), print CTA (`0.76rem`, `500`), disclosure trigger (`0.76rem`, `600`), tenure periods (`0.75rem`, `500`, `nowrap`), specification ledger cells (`0.75rem`), skill categories (`0.75rem`, `700`) and lists (`0.75rem`, `-0.012em`), and project/degree descriptions (`0.75rem`). Compact desktop metadata scales up to `0.8rem`–`0.84rem` at `640px` and below.

### Named Rules
**The No-Eyebrow Rule.** Section boundaries are anchored directly by DM Serif Text headings (`1.04rem` desktop, `1.2rem` mobile) and `1px` structural hairlines; never prepend tracked ALL-CAPS eyebrow kickers above headings.

**The Tabular Dossier Rule.** Apply `tabular-nums` globally across body copy, dates, and specification tables so tenure periods and engineering metrics align vertically without introducing a separate monospace typeface.

## Layout

Full-bleed horizontal bands (top utility folio bar, Prussian navy masthead, cotton reading spread, and quiet footer) wrap a centered interior measure capped at `1152px` with fluid side margins (`clamp(20px, 7.14vw, 96px)`).

- **Utility Folio Bar:** Three-column grid (`1fr auto 1fr`, `44px` minimum height, `16px` gap) anchoring the domain mark left, primary navigation center (`20px` link gap), and copyable contact email right.
- **Prussian Masthead:** Full-bleed dark band (`25px` top, `27px` bottom padding) housing a two-column grid (`minmax(0, 1fr) 280px`, `20px` row / `36px` column gap, vertically centered) that balances the display identity block on the left with a right-aligned print CTA and specification ledger stack (`10px` vertical gap).
- **Asymmetric Open-Book Spread:** Two-column grid (`384px minmax(0, 1fr)`, `0` gap) forming an exact one-third reference rail and two-thirds experience manuscript at the `1152px` frame ceiling. A single continuous `1px` vertical hairline on the manuscript spine separates the columns, cushioned by asymmetric inner gutters (`18px` right of the rail, `26px` left of the manuscript) and `18px` top / `44px` bottom vertical padding.
- **Tablet / Narrow Breakpoint (`1040px`):** Side padding fixes to `24px`. The top-bar email button hides (remaining accessible in the footer) so navigation aligns cleanly right (`auto 1fr`, `16px` link gap). The masthead stacks into one column with a left-aligned action/ledger aside (`400px` max ledger width). The open-book spread stacks into a single column with the experience manuscript promoted first (`order: -1`) above the reference rail, converting the vertical hairline into a horizontal bottom divider.
- **Mobile Breakpoint (`640px`):** Side padding tightens to `16px`, base typography opens to `0.9375rem`, folio bar height rises to `52px`, navigation links and the print button guarantee `44px` minimum touch targets, and section/entry spacing doubles from `9–10px` to `18px` for thumb-friendly scanning.
- **Print Layout (`@media print`):** Page margins set to `0.4in 0.45in`. Web-only chrome (utility bar, footer, print CTA, skip link, and interactive architecture folds) is removed; the masthead inverts to white paper (`220pt` ledger column, revealing the print-only email row); the two-column spread compresses to `168pt minmax(0, 1fr)` with `break-inside: avoid` on open-source and experience entries.
- **Spacing Rhythm:** Built on a tight typographic progression—`4px` (cell/micro padding), `8px` (skill gaps, fold top offset), `10px` (entry and aside rhythm; `9px` rail dividers), `16px` (bar/footer gaps, mobile margin), `18px` (spread top, rail gutter, mobile rhythm), `26px` (manuscript gutter / masthead band padding), and `44px` (spread floor and touch-target height).

## Elevation & Depth

The Engineering Monograph is strictly flat: **there are zero drop shadows, zero elevated cards, and zero backdrop blur effects** anywhere in the system.

Spatial separation and reading hierarchy rely entirely on three flat-paper mechanisms:
1. **Surface Polarity Shifts:** Stepping cleanly from Pure Cotton (`#ffffff`) utility strips across the full-bleed Prussian Navy (`#16283a`) masthead down onto Cool Cotton (`#f7f7f8`) reading paper.
2. **Two-Tier Hairline Grid:** Structural `1px` Ice Hairlines (`#d5d9e0`) mark major boundaries (folio bar, vertical spine gutter, rail sections, footer), while lighter `1px` Subtle Hairlines (`#e2e5ea`) separate repeated items inside a list.
3. **Tonal Wash on Disclosure:** Opening an inline system architecture note reveals a flat Translucent Cobalt Wash (`rgba(29, 78, 137, 0.06)`) bounded only by top and bottom `1px` rules—no box shadow and no heavy side bar.

### Named Rules
**The Zero-Shadow Monograph Rule.** Surfaces remain strictly flat at rest and on interaction; separation and hierarchy come solely from surface polarity, two-tier `1px` hairline rules, and crisp color inversion rather than drop shadows or floating cards.

## Shapes

Every structural band, interactive button, specification ledger, and inline disclosure uses **sharp architectural right angles (`0px` radius)** modeled after printed technical monographs and specification sheets.

- **Containers & Controls:** Strictly `0px` corners with `1px` hairline enclosures where framing is needed—`rgba(247, 247, 248, 0.24)` for the specification ledger perimeter and row seams, `rgba(247, 247, 248, 0.52)` for the print button outline, and `#d5d9e0` / `#e2e5ea` for paper rules.
- **Active Line Accent:** Current-route navigation marks its state with a sharp `2px` Prussian Navy bottom border overlapping the utility bar's `1px` hairline (`-1px` bottom offset).
- **Single Circular Exception:** `50%` circular geometry is used solely for the `3px × 3px` Prussian dot marker aligned vertically alongside each technical skill category label (paired with standard typographic disc bullets in experience lists).

## Components

Every component is flat, crisp, and typographically led, transitioning state over `0.18s`–`0.2s` with an exponential ease-out curve (`cubic-bezier(0.16, 1, 0.3, 1)`) and collapsing all motion cleanly under `prefers-reduced-motion`.

### Buttons
Minimal, sharp-cornered actions that communicate affordance through hairline framing, underline reveal, and crisp ink inversion rather than shadows or filled pills.
- **Shape:** Right-angled (`0px` radius), never rounded.
- **Print / Save PDF Action (Prussian Surface):** `1px` solid `rgba(247, 247, 248, 0.52)` hairline outline over a `4%` translucent light wash (`rgba(247, 247, 248, 0.04)`), Cotton Paper ink (`#f7f7f8`), `5px 11px` padding (`44px` minimum height and `16px` horizontal padding on mobile `≤640px`), paired with an inline `13px × 13px` stroke printer SVG (`6px` gap). On hover (`0.2s` ease-out), inverts cleanly to solid Cotton Paper (`#f7f7f8`) background with Prussian Navy (`#16283a`) ink.
- **Copyable Email Action (Utility Bar):** Borderless text control in Body Charcoal (`#272b30`, `0.78rem`, `4px 0` padding) with a transparent `4px`-offset underline that reveals in Technical Cobalt (`#1d4e89`) on hover and locks in cobalt with a transient `"Copied"` label for `1.8s` after click.
- **Focus State:** `2px solid` outline offset by `2px`—Technical Cobalt (`#1d4e89`) on cotton paper, Cotton Paper (`#f7f7f8`) inside the Prussian masthead.

### Navigation
Quiet, flush utility chrome that stays out of the dossier's way on screen and disappears completely in print.
- **Top Utility Folio Bar:** Pure Cotton (`#ffffff`) band with a `1px` Ice Hairline (`#d5d9e0`) bottom border (`44px` desktop / `52px` mobile). Left-aligned DM Serif Text domain mark (`1.05rem`, hovering to Technical Cobalt), centered Figtree navigation links (`0.8125rem`, `500`, Slate Muted `#525a65` hovering to Prussian `#16283a`), and right-aligned email copy button. The active route elevates to `600` weight in Prussian Navy with a flush `2px` bottom rule.
- **Quiet Monograph Footer:** Pure Cotton (`#ffffff`) band topped by a `1px` Ice Hairline (`18px 0 22px` padding, `0.78rem` Slate Muted copy) displaying copyright metadata opposite wrapped utility links (`16px` gap) that underline in Technical Cobalt on hover.

### Prussian Masthead & Specification Ledger
The signature opening spread: a full-bleed Prussian Navy identity band paired with a hairline-ruled two-column profile dossier.
- **Identity Column:** Left-aligned DM Serif Text name, Prussian Sub-Ink (`#edf1f6`) role and stack line, and a `58ch`-capped Prussian Muted (`#b7c4d3`) summary.
- **Specification Ledger:** `280px` wide (`400px` max when stacked at `≤1040px`) definition list framed by a `1px` Prussian Hairline (`rgba(247, 247, 248, 0.24)`) with `2px 10px` inner padding and hairline row dividers (`66px` muted key column, flexible value column, `4px` vertical cell padding). Inline profile links display a `30%`-opacity underline (`3px` offset) that sharpens to full Cotton Paper opacity on hover. Includes a hidden print-only email row revealed exclusively under `@media print`.

### Reference Rail & Experience Spine
Dense, scannable editorial lists structured by hairline dividers and bold typographic anchors rather than card containers.
- **Open Source Hairline List:** Unbulleted rows separated by `1px` Subtle Hairlines (`#e2e5ea`, `3px 0` desktop / `9px 0` mobile padding). Each entry pairs a bold `0.8125rem` Prussian project link (hovering to Technical Cobalt with a `3px`-offset underline) directly over a tight `0.75rem` Slate Muted summary.
- **Technical Skills Table:** Two-column definition rows (`84px minmax(0, 1fr)` desktop / `94px` mobile, `8px` gap, `2px 0` padding) where each bold Prussian category label carries a `3px × 3px` circular Prussian dot (`8px` left indent) opposite tightly tracked (`-0.012em`) Body Charcoal comma-separated technologies.
- **Experience Chapter Entries:** Stacked chronological articles separated by `1px` Subtle Hairlines (`10px` bottom padding/margin desktop; `18px` mobile). Flex-wrapped headers align bold `0.875rem` company/role titles (joined by a muted em-dash) opposite right-aligned `nowrap` tabular tenure dates, followed by `15px`-indented bullet lists with Prussian list markers.

### Expandable System Architecture Fold
Progressive disclosure that preserves one-screen scan velocity while offering deeper systems detail on demand.
- **Trigger:** Native `<details>` summary styled as a bold (`600`) `0.76rem` Technical Cobalt (`#1d4e89`) inline control with explicit `+` / `−` text indicators (`Read system architecture note +` / `Hide system architecture note −`), darkening to `#143a68` with an underline on hover and expanding to `36px` minimum height on mobile.
- **Expanded Panel:** Flat Translucent Cobalt Wash (`rgba(29, 78, 137, 0.06)`) with `12px 14px` padding, `1px` Ice Hairline top and bottom rules, and `74ch` max measure. Reveals via a `0.28s` ease-out vertical clip-path, `4px` downward settle, and opacity fade (reducing to a `0.12s` opacity-only fade when `prefers-reduced-motion: reduce` is active), and is hidden in print.

## Do's and Don'ts

### Do:
- **Do** preserve the surface polarity triad: pure white (`#ffffff`) framing strips, deep Prussian navy (`#16283a`) masthead and primary ink, and cool cotton paper (`#f7f7f8`) for sustained reading.
- **Do** keep every interactive button, specification ledger, and disclosure panel right-angled (`0px` radius) and flat with zero `box-shadow`.
- **Do** reserve Technical Cobalt (`#1d4e89`) strictly for interactive states: hover links, `2px` focus-visible outlines, copy confirmations, disclosure triggers, and the 6% wash of expanded architecture notes.
- **Do** pair self-hosted DM Serif Text (`400`) headings with Figtree (`400`–`700`, `tabular-nums`) body and metadata, stepping body size up to `0.9375rem` and interactive targets to `44px` minimum height at `640px` and below.
- **Do** maintain the bespoke `@media print` inversion (white paper, monochrome ink, suppressed navigation and folds, revealed print-only email ledger row, and `break-inside: avoid` on entries) whenever resume or dossier content changes.

### Don't:
- **Don't** introduce drop shadows, frosted glass, rounded cards, or pill-shaped skill badges into the Engineering Monograph world.
- **Don't** prepend tracked ALL-CAPS eyebrow kickers above display titles or section headings; let DM Serif Text headings and `1px` hairlines establish hierarchy.
- **Don't** apply `border-radius` to buttons, ledgers, or panels; circular `50%` geometry is reserved solely for the `3px` skill-category dot marker.
- **Don't** dilute Prussian navy (`#16283a`) by placing dark boxes inside the cotton reading spread, or apply Technical Cobalt (`#1d4e89`) to non-interactive labels.
- **Don't** replace inline SVG icons with icon fonts or emoji glyphs, and don't bypass the `prefers-reduced-motion` opacity-only fallback on disclosure reveals.
