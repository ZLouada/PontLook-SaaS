# PontLook Design System

Reference for visual and interaction decisions. Pair with `workflow-and-qa.md` before shipping.

## 1. Design Character

PontLook reads as a calm, editorial, commercially serious agency, not a training vendor and not a generic SaaS template.

- **Editorial light sections:** white or warm off-white, near-black type, one orange accent, thin hairlines.
- **Dark shell:** black header, hero, and footer for contrast and gravity.
- **Asymmetry:** text and visual columns are intentionally unequal (roughly 0.85 / 1.15) rather than a centered 50 / 50.
- **Restraint:** one accent color per view, generous whitespace, few shadows, no gradient noise.
- **Precision:** mono labels, small caps, exact numbers, clear boundaries.
- **Motion with purpose:** reveals, staged storytelling, and state changes. Never decoration that competes with reading.

Avoid: purple SaaS gradients, glassmorphism everywhere, floating blobs, stock-photo collages, emoji icons, heavy neumorphism, and dense dashboards on marketing pages.

## 2. Color Tokens

### Canonical brand palette

| Role | Value | Use |
| --- | --- | --- |
| Accent primary | `#FF5C00` | Primary CTA fill, active states |
| Accent hover | `#FF6A1A` | Hover and highlight |
| Accent deep | `#C93D07` | Text links on cream, focus ring on light |
| Accent step | `#FF5500` | Process numbers, index markers |
| Ink | `#0A0A0B` / `#0B0B10` | Headings on light surfaces |
| Ink strong | `#020617` | Dense editorial headings |
| Body | `#5B5B66` / `#585865` | Paragraphs on light |
| Muted | `#8A8E9C` / `#737373` | Captions and metadata |
| Canvas light | `#FFFFFF` | Default editorial section |
| Canvas warm | `#F7F7F4` / `#FCFBF9` | Alternating sections, FAQ panels |
| Canvas cool | `#F8FAFC` | Notes and utility panels |
| Hairline | `#E2E8F0` / `#E7E2DC` / `#ECE7E2` | Borders and dividers |
| Canvas dark | `#000000` | Header, hero, footer |
| Dark surface | `#0F1013` / `#16171B` | Cards on dark |
| Dark border | `#26282D` | Hairlines on dark |

### Legacy tokens - verify before reuse

`tailwind.config.ts` still defines `accent` and `primary` as blue (`#0052FF`, `#4D7CFF`) plus a dark card ramp. Some older components depend on them. The current home and who-we-are editorial language is orange. Do not introduce blue into a new orange section, and do not mass-replace blue without a visual audit.

### Usage rules

- Orange is for action, emphasis, and progress. It is not a background wash.
- On dark surfaces, orange is used sparingly for glow, focus, and CTA. Text stays white or silver.
- Body text never sits below `#5B5B66` on white if it must stay readable.
- Hairlines are 1 px. Do not use heavy gray borders.
- Status and error colors must meet contrast on their own surface, not rely on color alone.

## 3. Typography

### Families

| Role | Family | Notes |
| --- | --- | --- |
| Headings | Poppins | Weight 600, tight tracking |
| Body | Inter | Weight 400/500, comfortable line height |
| Labels and data | JetBrains Mono | Uppercase eyebrows, numbers, tags |
| Arabic | Cairo | Replaces both heading and body in RTL |

Loaded through Google Fonts in `src/app/globals.css`. Do not add a fifth family without a strong reason.

### Scale

- Page H1: `clamp(36px, 5.6vw, 74px)`, line height ~1.05 to 1.1, tracking `-0.03em`.
- Section H2: `clamp(30px, 3.8vw, 52px)` or Tailwind `text-3xl md:text-5xl`.
- Card H3: 20 to 24 px.
- Lead paragraph: 17 to 19 px, line height 1.65.
- Body: 15 to 17 px, line height 1.65.
- Eyebrow: 11.5 to 12.5 px mono, uppercase, tracking `0.14em`.
- Meta and captions: 11 to 13 px.

### Typesetting rules

- Headings are sentence fragments with a period when they are statements ("Too many options.").
- Two-tone headings are allowed: lead in ink, accent phrase in orange.
- Maximum heading width is about 11.5 to 14 em. Never let a headline run the full 1200 px.
- Body measure is 24 to 36 em. Do not stretch paragraphs across the grid.
- Use real punctuation. No all-caps sentences, no letter-spaced body text.

## 4. Layout and Spacing

- Content max width: `1120px` to `1200px`. Header capsule: `max-w-5xl`.
- Page gutter: 24 px minimum, expanding with viewport via `max(24px, calc((100vw - 1200px) / 2 + 24px))`.
- Section rhythm: `py-20 md:py-28` (80 to 112 px). Intro sections can use more top space to clear the fixed navbar.
- Grid: CSS grid, not flex hacks. Common splits are `0.85fr 1.15fr`, `0.8fr 1.2fr`, and full-width editorial.
- Sticky patterns: text column sticks while a visual stage advances, or a section is pinned for a scroll story.
- The fixed navbar overlays content. Global `scroll-padding-top: 5.5rem` protects anchor jumps. Any new sticky layout must account for the navbar height.
- Avoid fixed pixel heights for media or card stages. Use `aspect-ratio`, `min()`, and `svh` so content cannot clip.

## 5. Shape and Elevation

- Primary CTAs and filters: fully rounded pills (`999px`).
- Cards and panels: 24 to 38 px radius. Editorial utility panels can use 12 to 16 px.
- Hairline borders define structure. Shadows are soft and low-contrast, never a dark halo.
- On dark surfaces, use layered surfaces (`#0F1013` then `#16171B`) plus 1 px borders instead of strong shadows.
- The provider-card stage uses a large soft drop shadow to lift the board off the page. Keep it subtle.

## 6. Motion

All timing comes from shared tokens, not per-component invention.

`src/lib/motion.ts`:

- `ease.out = [0.22, 1, 0.36, 1]` for entrances and hover.
- `ease.inOut = [0.65, 0, 0.35, 1]` for travel and settle.
- `ease.drift = [0.4, 0, 0.2, 1]` for cinematic hero drift.
- Durations: `0.18` fast, `0.32` base, `0.55` slow, `0.8` slower.
- Springs: `soft` for panels, `snappy` for indicators, `press` for touch response.
- Reveals fire once, at a consistent scroll depth. Mobile reveals travel less and land sooner.

CSS mirrors use `--ease-out` and `--ease-swiss`.

Rules:

- Animate `opacity` and `transform` only. Do not animate layout properties in loops.
- Respect `prefers-reduced-motion`: disable transitions, stop looping decoration, keep content visible.
- Hover is an enhancement, never the only way to access content.
- Scroll stories must remain readable without animation and must not trap the user.
- Seeded or deterministic animation is preferred over random, so screenshots and tests are stable.

## 7. Component Patterns

### Eyebrow

Mono, uppercase, orange, `0.14em` tracking. One per section. It labels the section, it is not a second headline.

### Section heading

Poppins 600, tight tracking, optional orange accent span. Follow with one short lead paragraph, then the content.

### Primary CTA

Orange pill with an arrow glyph, hover lift, and slight lightening. Text is near-black on the lighter orange and white on the deeper orange; check contrast for the exact pair. Use a `TrackedLink` client island when the CTA should emit analytics. Secondary CTA is a text link with an orange underline, or a white pill on a dark/orange surface.

### Cards

White surface, 1 px hairline, 14 to 24 px radius, generous internal padding. On dark, use the dark card ramp. Cards should have one job each: one idea, one link or one state.

### Sticky story

Pinned section with a fixed visual stage and a text column that changes state on scroll. Only the active state is interactive and visible to assistive tech. Inactive states use `aria-hidden` and `inert`.

### Comparison slider

Two states with a draggable divider. Must have a visible label, keyboard support, and a static fallback layout on small screens. Do not rely on drag alone.

### FAQ

Use native `details` and `summary` for article FAQs. Label the section with a heading, rotate a plus icon on open, and keep answers short. Site-level FAQs can use a styled accordion, but keep button semantics and `aria-expanded`.

### Fixed navbar

A floating liquid-glass capsule with light and dark variants. It samples the section beneath it and switches theme. See the navbar contract in `workflow-and-qa.md`; do not hardcode a color per page.

## 8. RTL and Bilingual Design

- Set `dir="rtl"` on Arabic sections and rely on the global layout direction.
- Use logical properties: `inset-inline-start`, `margin-inline-end`, `padding-inline`, `border-inline-start`. Avoid `left` and `right` for layout.
- Mirror directional icons (arrows, chevrons, progress origins). Do not mirror logos, checkmarks, or media controls.
- Arabic uses Cairo for headings and body. Latin brand names stay Latin.
- Line height for Arabic is slightly looser. Test real Arabic strings, not lorem ipsum.
- Do not let a Latin-only font fallback render Arabic. Verify the computed font.
- Numerals: keep Western digits for prices, dates, and metrics unless the design explicitly asks otherwise. Be consistent within a page.

## 9. Responsive Rules

Test at 320, 360, 390, 768, 900, 1024, 1280, and 1440 px, plus a short landscape phone.

- Mobile-first CSS. The desktop layout is the enhancement.
- Use `svh` for viewport-height sections so mobile browser chrome does not clip content.
- Cap large square stages with `max-width: min(640px, calc(100svh - 160px))` where the navbar overlaps.
- Progress indicators and controls must sit in normal flow below the active copy on narrow screens, not absolutely positioned over text.
- Two-column card grids collapse to one column before text becomes cramped.
- Never hide essential copy to make a layout fit. Rework the layout.
- Check long Arabic strings and long English compound words separately.

## 10. Accessibility

- Body contrast at least 4.5:1; large text at least 3:1.
- Visible focus using the global `ring` token with a dark offset. The default is still the legacy accent blue; some light components override it to deep orange. Verify contrast on the surface you are working on, and prefer an explicit brand-appropriate ring on new light sections.
- Touch targets at least 44 px.
- Inactive sticky states: `aria-hidden` plus `inert`, so focus cannot enter hidden copy.
- Decorative visuals: `aria-hidden="true"`. Informative visuals: `role="img"` with a concise label.
- Respect reduced motion and do not autoplay audio.
- Forms: real labels, inline error text, clear success state, and no reliance on placeholder text.
- Keyboard: every interactive element reachable, logical order, no focus traps.

## 11. Performance

- Server Components by default. Client components only where state, effects, or tracking are required.
- Keep animation on the compositor. Avoid scroll handlers that read layout every frame; throttle with `requestAnimationFrame`.
- Use `next/image` for content images, correct sizes, and modern formats.
- Use `content-visibility` or deferred loading for heavy below-the-fold sections when needed.
- Do not add a dependency for a small effect.
- Check Lighthouse on key templates, not only the home page.

## 12. Design QA Checklist

- [ ] One accent color per view. No accidental blue in an orange section.
- [ ] Headline width and body measure respected.
- [ ] No text under the fixed navbar or behind the progress track.
- [ ] Stage and media fit inside the viewport at every breakpoint.
- [ ] Arabic layout mirrored correctly and rendered in Cairo.
- [ ] Focus visible on all interactive elements.
- [ ] Reduced motion leaves content readable.
- [ ] No layout shift on font load or image load.
- [ ] Hover states have non-hover equivalents on touch.
- [ ] Screenshots at desktop and mobile match the approved direction.
