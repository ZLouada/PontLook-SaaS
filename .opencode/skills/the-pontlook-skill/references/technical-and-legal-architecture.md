# PontLook Technical, SEO, and Legal Architecture

## Stack

- Next.js App Router
- React Server Components
- Selective client islands
- TypeScript
- Payload CMS
- PostgreSQL
- Tailwind and existing CSS modules

## Routes

- `/[lang]`
- `/[lang]/find-training`
- `/[lang]/for-providers`
- `/[lang]/resources`
- `/[lang]/resources/[slug]`
- `/[lang]/who-we-are`
- `/[lang]/intake`
- `/payload-admin`

`/admin` is intentionally absent or 404. `blog.pontlook.com` is retired.

## Payload Collections

Primary collections include Users, Companies, Providers, Training Programs, Training Requests, Provider Applications, Proposals, Reviews, Transactions, Blogs, Resources, and Media.

Use the 8 canonical resource categories:

- `leadership`
- `learning-and-development`
- `workforce-development`
- `ai-and-digital-skills`
- `onboarding-and-retention`
- `nationalization`
- `training-roi`
- `corporate-culture`

## Resource Reader

- Server-rendered article header and body
- Breadcrumb and category metadata
- Lazy `ExecutiveAudioPlayer.tsx` with `preload="none"`
- Sticky TOC and share actions
- Right rail gift card and matchmaking CTA
- `ResourceGiftModal.tsx` as a lazy or client-only island
- Unlock once with `pontlook_lead_captured` in localStorage
- Article, BreadcrumbList, and AudioObject JSON-LD only when fields exist

## Locale Rules

Supported locales:

- `en`
- `ar`
- `en-sa`
- `ar-sa`
- `en-ae`
- `ar-ae`

Use `getBaseLanguage(locale)` for dictionary loading. Internal links must stay locale-sticky.

Every indexable route needs:

- A locale-correct canonical
- Full 6-way hreflang including x-default
- One H1
- Answer-first opening content
- Visible FAQ and matching FAQPage schema only when visible
- Correct Organization, Article, or BlogPosting schema

## Smoothness V1

- Server components by default
- Client islands only for state, effects, and tracking
- No layout-reading scroll polling
- Use IntersectionObserver and requestAnimationFrame
- Lazy audio and below-fold assets
- No unnecessary dependencies
- Preserve stable layout and cached visual assets

## Build Verification

Run:

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start -- -p 3100
```

Check the production preview at 320, 360, 390, 768, 900, 1024, 1280, and 1440 px.

## Legal and Commercial Architecture

- Legal entity: Firstnestcare, LLC d/b/a PontLook
- Cross-border governance requires US and Moroccan tax review as applicable
- Assign IP, brand, code, CMS schema, playbooks, and logo rights to the LLC
- Provider inspection: 3-5 business days
- Free replacement: 5 business days for agreed invalid criteria
- Accepted leads: settlement within 7 calendar days
- Overdue invoice: pause future deliveries
- No chargeback after accepted lead unless contract terms provide otherwise

## VAT and Data Privacy

- Include GCC B2B reverse-charge language where applicable
- Record TRN/VAT IDs and invoice currency
- Common examples: UAE 5%, KSA 15%, Bahrain 10%, Qatar/Kuwait 0%, but verify current law for each transaction
- Configure UAE and Saudi PDPL controls
- Define PontLook, company, and provider roles as provider, processor, or controller where contractually accurate
- Do not expose PII in analytics properties or logs
