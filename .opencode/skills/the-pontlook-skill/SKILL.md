---
name: The PontLook Skill
description: Complete A-to-Z operating system for PontLook - brand, code, content, SEO, outreach, GCC renewable-energy niche, and agentic delivery. Use whenever working on PontLook pages, components, CMS, copy, SEO, bilingual locales, leads, providers, content, resources, or strategy. It combines the PontLook brand, 6-locale architecture, US/Morocco legal model, 7-day settlement SOP, and verified execution workflow.
---

# The PontLook Complete Operating System

Use this skill for every PontLook task. It is the source of truth for positioning, implementation, content, market strategy, outreach, and delivery.

## When to Apply

- Building or reviewing PontLook web pages, components, Payload collections, resources, or technical architecture.
- Writing English or Arabic copy, metadata, outreach, E-Books, audio briefs, or sales rebuttals.
- Qualifying corporate buyers or accredited providers.
- Implementing or reviewing the six GCC locales.
- Planning campaigns, the renewable-energy niche, intake flows, pricing, contracts, or lead operations.
- Executing multi-phase engineering work that needs checkpoints and verification.

## Quick Reference

Load only the relevant reference:

| Task | Reference |
| --- | --- |
| Brand, logo, colors, typography, layout, RTL, accessibility | `references/brand-and-design-tokens.md` |
| Market, avatars, renewable EPC niche, lead scoring, brokerage SOP | `references/market-and-avatars.md` |
| Outreach, reciprocity, scripts, rebuttals, E-Book distribution | `references/outreach-and-content-playbooks.md` |
| Next.js, Payload, PostgreSQL, SEO, performance, legal, payments | `references/technical-and-legal-architecture.md` |
| Agentic planning, phased delivery, context isolation, verification | `references/agentic-workflow.md` |
| Existing voice, dictionary, CTA, and editorial rules | `references/content-and-voice.md` |
| Existing visual implementation patterns | `references/design-system.md` |
| Existing positioning and funnel model | `references/strategy-and-funnel.md` |
| Existing delivery and QA commands | `references/workflow-and-qa.md` |

## One-Line Identity

PontLook is a corporate training matchmaking agency operated by Firstnestcare, LLC d/b/a PontLook. It diagnoses corporate training needs, searches and evaluates providers, and introduces reviewed matches. It is not a training firm, directory, lead broker, consultancy, or provider endorser.

## Non-Negotiables

1. **Source of truth wins.** Preserve supplied design, screenshots, briefs, and verified facts.
2. **No em dashes in UI copy.** Rewrite with a spaced hyphen or separate sentences.
3. **Bilingual parity.** Every user-facing string needs English and Arabic coverage.
4. **Six locales.** Support `en`, `ar`, `en-sa`, `ar-sa`, `en-ae`, `ar-ae`. Use language-country codes only.
5. **No invented claims.** Do not add statistics, logos, testimonials, guarantees, rankings, or outcomes without a source.
6. **Two audiences, separate paths.** Companies seek training. Providers join the network. Never merge their CTAs or forms.
7. **Role boundary stays fixed.** Reviewed and matched, not endorsed or delivered.
8. **Server-first and performance-first.** Use React Server Components and small client islands.
9. **No bypass or circumvention.** Protect lead identity and commercial terms until a provider accepts PontLook terms.
10. **Ship verified.** Run typecheck, lint, build, visual QA, and a production check before pushing.

## Brand at a Glance

- **Name:** PontLook
- **Category:** Corporate training matchmaking agency
- **Entity:** Firstnestcare, LLC d/b/a PontLook
- **Primary markets:** Saudi Arabia and the UAE
- **Demand avatar:** 50-500 employee organizations with a confirmed 10+ learner cohort and a 30-90 day timeline
- **Primary niche:** Renewable-energy, EPC, MEP, grid, ESCO, and clean-tech supply-chain organizations
- **Core process:** Diagnose, search, evaluate, match, introduce
- **Promise:** Relevant, reviewed introductions instead of cold lists
- **Company model:** Free for companies
- **Provider model:** No retainer or monthly fee. Commercial terms are accepted and settled after delivery and verification

## Decision Hierarchy

1. Legal, privacy, accessibility, and factual accuracy
2. Supplied design, brief, or written source
3. This skill and the referenced files
4. Existing repository patterns
5. Personal preference

Stop and clarify when a request conflicts with legal, factual, positioning, or design requirements.

## Agentic Execution Protocol

For complex work:

1. Inspect the brief and repository state.
2. Identify scope, constraints, and out-of-scope work.
3. Split work into end-to-end vertical phases.
4. Complete and verify one phase before starting the next.
5. Revert to a clean checkpoint instead of patching over repeated failures.
6. Offload large research or file-reading work when possible.
7. Finish with objective verification and a concise handoff.

Load `references/agentic-workflow.md` before delegating or planning a multi-phase implementation.

## Market and Commercial Guardrails

- Primary vertical: 50-500 employee renewable-energy and EPC supply-chain companies.
- Hard enterprise exclusions include state utilities and mega-entities with portal procurement cycles unless the task explicitly changes approved strategy.
- Only broker cross-domain corporate cohorts of approximately 10+ learners.
- Disqualify proprietary OEM hardware repair training and single-seat retail requests.
- Verify headcount, contact, need, cohort, accreditation, timeline, and budget before a lead is marked warm or hot.
- Blind teaser details hide company name and decision-maker identity until provider terms are accepted.
- Provider leads are inspected and replaced according to the 3-5 day inspection and 5-day replacement rules in the applicable offer.
- The strict 7-calendar-day settlement rule must remain intact unless a new written commercial policy supersedes it.

## Technical Guardrails

- Next.js App Router, React Server Components, selective client islands, Payload CMS, and PostgreSQL.
- Core routes: `/[lang]`, `/[lang]/find-training`, `/[lang]/for-providers`, `/[lang]/resources`, `/[lang]/resources/[slug]`, `/[lang]/who-we-are`, `/[lang]/intake`, `/payload-admin`.
- Arabic uses RTL and Cairo. English and regional variants use the approved fonts and logical CSS properties.
- Canonical, hreflang, sitemap, robots, schema, and internal links must stay locale-aware.
- Audio uses `preload="none"` and reduced-motion-safe behavior.
- Lazy-load only interactive islands that need client state.
- Run `npx tsc --noEmit`, `npm run lint`, `npm run build`, and a desktop/mobile production preview.

## Required Verification

- Copy exists in English and Arabic and contains no em dashes.
- Claims use a visible source or are removed.
- The correct audience reaches the correct form anchor.
- RTL works with Cairo and logical layout properties.
- Layout works at 320, 360, 390, 768, 900, 1024, 1280, and 1440 px.
- Navbar theme attributes are correct.
- Focus, keyboard, reduced motion, and contrast are verified.
- Metadata, canonical, hreflang, and sitemap are correct.
- No PII is sent to analytics event properties.
- `git diff --check` passes, and only intended files are committed.

## Definition of Done

A task is complete only when its implementation or output is source-backed, bilingual where required, technically verified, visually checked, and handed off with its evidence and remaining unknowns.
