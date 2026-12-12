---
name: the-pontlook-skill
description: End-to-end PontLook operating skill for design, content, and strategy. Use whenever working on PontLook pages, sections, components, copy, SEO, bilingual EN/AR or GCC locale variants, brand visuals, CTA and funnel work, analytics, or when reviewing PontLook work for consistency. Covers corporate training matchmaking positioning, the orange editorial design system, six-locale RTL rules, conversion paths, and the ship checklist.
---

# The PontLook Skill

The single operating reference for building, writing, and reviewing PontLook. It exists so every page, section, sentence, and release decision sounds and looks like the same company.

Use the quick reference to load only the files needed for the task. Do not load all references by default.

## When to Apply

Use this skill when:

- Building or restyling PontLook pages, sections, or components.
- Writing, editing, or translating PontLook copy (EN, AR, or regional variants).
- Working on SEO, metadata, schema, blog content, or the resources hub.
- Changing CTAs, forms, funnel steps, or analytics events.
- Reviewing work for brand, accessibility, RTL, responsive, or strategy fit.
- Planning content, campaigns, or product changes for the PontLook marketplace.

Do not use this skill for unrelated client projects or generic web advice that contradicts PontLook rules.

## Quick Reference

| Task | Load |
| --- | --- |
| Colors, type, layout, motion, components, RTL design, responsive rules | `references/design-system.md` |
| Voice, messaging, punctuation, claims, CTA labels, bilingual copy, editorial SEO | `references/content-and-voice.md` |
| Positioning, audiences, funnel, pricing model, metrics, SEO strategy, experiments | `references/strategy-and-funnel.md` |
| Step-by-step delivery, commands, verification, git, known pitfalls | `references/workflow-and-qa.md` |

## Non-Negotiables

1. **Source of truth wins.** When a design file, screenshot, or written brief is supplied, implement it. Do not invent layout, copy, imagery, or sections from imagination.
2. **No em dashes in UI copy.** Use ` - ` (spaced hyphen) or restructure the sentence. This applies to dictionaries, components, metadata, and CMS content.
3. **Bilingual parity.** Every user-facing string needs `en` and `ar` coverage. Regional locales (`en-sa`, `ar-sa`, `en-ae`, `ar-ae`) inherit the base language plus market context. Arabic is RTL and uses Cairo.
4. **No unverifiable claims.** No invented statistics, client logos, testimonials, guarantees, rankings, or outcomes. If it is not verified, do not ship it.
5. **Positioning stays fixed.** PontLook is a corporate training matchmaking agency. It is not a training firm, directory, lead broker, or consultancy. The role ends at the introduction.
6. **Two audiences, one brand.** Companies seeking training and training providers must both feel addressed, without confusing their paths.
7. **Server-first.** Prefer React Server Components. Add client islands only for state, animation, or tracking.
8. **Ship verified.** Typecheck, lint, production build, and a multi-viewport browser check are required before pushing to `main`.

## Brand at a Glance

- **Name:** PontLook
- **Category:** Corporate training matchmaking agency
- **Entity:** Firstnestcare, LLC, Newark, Delaware, US
- **Markets:** Saudi Arabia and the UAE first, wider GCC reviewed case by case
- **Model:** Free for companies. Providers pay only after a deal is closed. No upfront or monthly fees.
- **Process:** Diagnose, search, evaluate, match and introduce.
- **Promise:** Relevant, reviewed introductions instead of cold lists.
- **Boundary:** Reviewed, not endorsed. The final decision is always the client's.

## Decision Hierarchy

When rules conflict, resolve in this order:

1. Legal, privacy, accessibility, and factual accuracy.
2. Supplied design or brief for the current task.
3. This skill.
4. Existing code patterns in the repository.
5. Personal preference.

If a request would violate level 1 or 2, stop and ask rather than guessing.

## Definition of Done

A PontLook change is done only when all of the following are true:

- [ ] Copy exists in both base languages and does not contain em dashes.
- [ ] Layout works at 320, 360, 390, 768, 900, 1024, 1280, and 1440 px.
- [ ] Arabic renders RTL with Cairo and mirrored layout where needed.
- [ ] The fixed navbar switches to the correct light or dark theme over the section.
- [ ] Animations respect `prefers-reduced-motion`.
- [ ] Keyboard focus is visible and the tab order is sensible.
- [ ] Inactive sticky states are inert and hidden from assistive tech.
- [ ] Links use locale-aware paths and the correct form anchors.
- [ ] CTA clicks emit the expected analytics event without PII.
- [ ] `npx tsc --noEmit`, `npm run lint`, and `npm run build` pass.
- [ ] A production preview was checked at desktop and mobile sizes.
- [ ] The commit message is conventional and the change is pushed to `main`.

## Red Flags - Stop and Ask

- A request to add a claim, metric, logo, or testimonial with no source.
- A request to change pricing, fees, or the legal entity description.
- A request to add a seventh locale or a new market without routing and content plan.
- A design that hides essential content on one breakpoint or depends on hover only.
- Copy that implies PontLook delivers training or guarantees placement.
- A "quick" fix that changes shared tokens, the navbar theme contract, or form anchors.

## Related Repository Entry Points

- Dictionary: `src/i18n/dictionaries/en.ts`, `src/i18n/dictionaries/ar.ts`
- Locale config: `src/i18n/config.ts`
- Global styles: `src/app/globals.css`
- Motion tokens: `src/lib/motion.ts`
- Analytics: `src/lib/analytics.ts`, `src/components/home/TrackedLink.tsx`
- SEO: `src/lib/seo/metadata.ts`, `src/lib/seo/schema.ts`
- Home composition: `src/app/[lang]/page.tsx`, `src/components/home/HomeSections.tsx`
