# PontLook Content and Voice

Reference for every word that ships: site copy, dictionaries, CMS content, metadata, forms, and campaigns.

## 1. Positioning in One Paragraph

PontLook is a corporate training matchmaking agency for the GCC. Companies describe their training need once. PontLook diagnoses the requirement, searches the provider market, evaluates fit, and introduces a short reviewed list. The service is free for companies. Training providers pay only after a deal is closed, with no upfront or monthly fees. PontLook does not deliver training, does not run a directory, and does not sell contact lists. Its role ends at the introduction.

Use this paragraph as the source for all shorter variants. Do not drift from it.

## 2. Boilerplate Lengths

**One line**
PontLook is a corporate training matchmaking agency connecting companies in Saudi Arabia, the UAE, and the GCC with verified training providers.

**Short**
PontLook helps companies find suitable corporate training providers across the GCC. Matching is free for companies, and providers pay only after a deal is closed.

**Medium**
PontLook is a corporate training matchmaking agency. We clarify the training requirement, search the provider market, evaluate fit, and introduce a short reviewed list. Companies pay nothing for the matching service. Providers pay an agreed fee only after a closed deal, with no upfront or monthly fees.

**Long**
Use the Medium version, then add the role boundary: PontLook is not a training firm, directory, lead broker, or consultancy. Accredited providers design and deliver all programmes, and the final selection always belongs to the client.

## 3. Audience Messaging Matrix

| Element | Companies seeking training | Training providers |
| --- | --- | --- |
| Core pain | Too many vendors, inconsistent proposals, slow verification | Cold outreach, poorly defined requests, wasted business development |
| Promise | A clear brief and a short reviewed shortlist | Relevant opportunities with defined needs |
| Cost framing | Free to the company | No upfront or monthly fees; pay after a closed deal |
| Proof | Structured four-step process, reviewed fit | Qualification before introduction, no raw lead lists |
| Primary CTA | Looking for Training | Training Provider |
| Destination | `/{lang}/find-training#request-form` | `/{lang}/for-providers#provider-application-form` |
| Objection to answer | "Will this waste my time?" | "Will these be real opportunities?" |
| Tone | Reassuring, efficient, peer-to-peer | Direct, commercial, respectful |

Never blend the two paths in one CTA block. A company should never land on the provider application, and a provider should never land on the training request form.

## 4. Voice Pillars

### Precise

Say the specific thing. Name the step, the audience, the deliverable, and the boundary.

- Yes: "We clarify the objective, audience, format, location, and timeline before any search begins."
- No: "We leverage synergies to unlock your potential."

### Calm

Confidence comes from clarity, not volume. Avoid exclamation marks, hype adjectives, and urgency tricks.

- Yes: "Reviewed, not endorsed. The final decision is always yours."
- No: "Don't miss out on the ultimate training revolution!"

### Commercial

Respect the reader's budget, time, and risk. Explain what happens, what it costs, and what it does not include.

- Yes: "No upfront fees and no monthly retainer. Providers pay only after a deal is closed."
- No: "Flexible pricing tailored to your needs."

### Fair

Both sides are treated as adults. No side is framed as the hero and the other as inventory.

- Yes: "Relevant opportunities, not cold prospecting."
- No: "We bring you hungry vendors desperate for your business."

### Regional

Write for Saudi Arabia and the UAE first, then the wider GCC. Use local market context where it is verified. Do not pretend to operate where PontLook has no coverage.

## 5. Mechanics

### Punctuation

- **No em dashes.** Use ` - ` or rewrite. This is enforced across dictionaries and components.
- Use the Oxford comma sparingly and consistently.
- Use straight quotes in code and dictionaries. Curly quotes are acceptable in rendered editorial prose only if the source uses them.
- One space after a period.
- Avoid semicolons in UI copy. Split the sentence.
- Use `·` only in compact metadata strings, and only when the design calls for it.

### Capitalization

- Sentence case for body, UI labels, buttons, form fields, and most headings.
- Title case is allowed for page titles and proper names.
- Product and category names: PontLook, GCC, KSA, UAE, Saudi Arabia, L&D.
- Do not capitalize generic terms for emphasis ("training", "providers", "companies").

### Numbers and units

- Use Western digits in English and Arabic unless a design explicitly specifies Arabic-Indic digits.
- Use `SAR`, `AED`, `USD` before the amount or after it consistently within a page.
- Percentages: `12%` with no space.
- Ranges: `3-6 questions` with a hyphen, not an en dash.
- Dates: `12 December 2026` in body copy; `12 Dec 2026` in compact UI.

### Lists

- Lead with the outcome, then the detail.
- Keep list items parallel in grammar.
- Three to five items is the comfortable range. More belongs in a table or a dedicated page.
- Do not use a list when two sentences would be clearer.

### Links

- Link text describes the destination. Never "click here".
- Use locale-aware paths: `/{lang}/...`.
- Preserve the form anchors: `#request-form` and `#provider-application-form`.

## 6. Claims Policy

### Allowed

- Process facts: diagnose, search, evaluate, introduce.
- Commercial facts: free for companies; providers pay after a closed deal; no upfront or monthly fees.
- Coverage facts: Saudi Arabia and the UAE primary; wider GCC reviewed based on verified availability.
- Role boundaries: not a training firm, not a directory, not a lead broker.
- Qualifiers: "reviewed", "curated", "shortlisted", "relevant", "verified" only when the verification step actually exists.

### Not allowed without a verified source

- "The best", "the leading", "#1", "world-class", "award-winning".
- Client names, logos, testimonials, case studies, or placement counts.
- Success rates, match rates, salary impact, ROI percentages, or time-to-hire numbers.
- Guarantees of placement, acceptance, accreditation, or results.
- Claims that PontLook designs, delivers, accredits, or certifies training.
- Claims of offices or operations in markets not actually served.

### Safe rephrasing

| Risky | Safer |
| --- | --- |
| "We guarantee the perfect provider." | "We introduce providers after reviewing fit against your brief." |
| "Hundreds of trusted clients." | "Companies across KSA and the UAE use the matching service." (only if true) |
| "We are the largest matchmaking agency." | "PontLook is a corporate training matchmaking agency focused on the GCC." |
| "We deliver accredited training." | "Accredited providers design and deliver all training programmes." |

When in doubt, remove the claim. Precision is the brand.

## 7. CTA Library

Use these exact labels where the UI already depends on them. Do not paraphrase locked labels in shared components.

| Context | Label | Destination |
| --- | --- | --- |
| Provider CTA in the problem section | `Training Provider` | `/{lang}/for-providers#provider-application-form` |
| Company CTA in the solution footer | `Looking for Training` | `/{lang}/find-training#request-form` |
| Hero, company path | `Find a Training Partner` | `/{lang}/find-training#request-form` |
| Hero, provider path | `Join as a Provider` | `/{lang}/for-providers#provider-application-form` |
| Generic request | `Request training matches` | `/{lang}/find-training#request-form` |
| Provider application | `Apply to the Provider Network` | `/{lang}/for-providers#provider-application-form` |
| Soft exploration | `How it works` | `/{lang}/who-we-are` |

Rules:

- Start with a verb or a clear noun. No "Learn more" unless it is a tertiary link.
- Keep button labels under four words.
- One primary CTA per view. Secondary actions are text links or ghost buttons.
- The label must match the destination. Never send a provider to a company form.
- When a CTA is tracked, pass the visible label as `label` and a stable `section` name.

## 8. Bilingual Rules

### Parity

- Every user-facing string exists in `en.ts` and `ar.ts`.
- Regional locales inherit the base language. Only add market-specific copy when it is genuinely different.
- Do not ship an English string in an Arabic page, or the reverse, except for proper names and standard technical terms.
- Keep CTA meaning aligned, even when the wording is transcreated.

### Arabic style

- Write in Modern Standard Arabic with a professional, direct register.
- Use Arabic punctuation: `،` `؛` `؟`.
- Use `Cairo`, not a Latin fallback.
- Keep brand and acronyms in Latin where that is the local convention: PontLook, GCC, KSA, UAE, L&D.
- Avoid literal word-for-word translation. Transcreate for rhythm and clarity.
- Test the longest strings in the actual layout. Arabic often runs shorter or longer than the English by 10 to 25 percent.
- Do not mix direction inside one sentence. If a Latin term must appear, keep the sentence direction intact and let the term flow.

### Regional variants

- `en-sa` / `ar-sa`: Saudi market context, SAR, local accreditation language.
- `en-ae` / `ar-ae`: UAE market context, AED, emirate-level references.
- `en` / `ar`: neutral GCC framing.
- Do not imply a physical office in a market unless that is true.

## 9. SEO and AI-Search Content Rules

These rules apply to articles, resource pages, and any indexable landing page.

### Structure

- One H1 per page. It states the topic plainly.
- H2s are questions where the section answers a question. Example: "How do companies choose a training provider?"
- The first paragraph answers the page's core question directly, in 40 to 70 words, before background or context.
- Use H3s for sub-points, not for decoration.
- Keep paragraphs to two to four sentences on mobile.

### Slugs

- Three to five words, lowercase, hyphenated.
- Describe the topic, not the campaign.
- Avoid dates, stop words, and internal codes.
- One canonical slug per article across locales.

### Metadata

- Title: 50 to 60 characters, includes the primary phrase, ends with `| PontLook` when using the absolute title pattern.
- Description: 140 to 160 characters, states the outcome and the audience.
- Canonical: self-referencing, locale-correct.
- Hreflang: all six locales plus `x-default` via `constructAlternates`.
- Open Graph image: 1200 x 630, brand-consistent, alt text present.

### FAQ

- Add 3 to 6 end-of-article questions.
- Each answer is 1 to 3 sentences and stands alone.
- Questions mirror real search phrasing.
- The FAQ is rendered visibly and included in `FAQPage` structured data. Do not add schema for content that is not on the page.

### Internal linking

- Link to the two conversion paths where relevant: training request and provider application.
- Link laterally to related articles and resources with descriptive anchors.
- Do not stack more than three links in one paragraph.

### Quality

- Demonstrate first-hand or clearly sourced expertise. Name the source when a claim is external.
- Prefer original framing over recycled listicles.
- Include concrete details: steps, criteria, timelines, roles, and trade-offs.
- Avoid keyword stuffing. Use the phrase where it belongs, then use pronouns and synonyms.

## 10. Page Copy Blueprint

A standard PontLook marketing page follows this sequence:

1. **Hero:** audience, outcome, one-sentence explanation, primary and secondary CTA.
2. **Problem:** three concrete failure modes, stated plainly.
3. **Solution:** how PontLook removes each failure, with the free-for-companies fact.
4. **Process:** four steps, numbered, each with a one-line outcome.
5. **Verification or proof:** what is checked and what is not claimed.
6. **Two-sided clarity:** what each audience gets and pays.
7. **FAQ:** real objections, direct answers.
8. **Final CTA:** one action, one reassurance, no new argument.

Do not add a section unless it earns its place in this sequence.

## 11. Microcopy

### Forms

- Labels: sentence case, specific. "Work email", not "Email address field".
- Help text: one line, explains why. "We use this to send the shortlist."
- Errors: say what is wrong and how to fix it. "Enter a work email, for example name@company.com."
- Success: confirm what happens next and when. "Received. Our team will review your brief and reply within two business days."
- Privacy: link to the policy, do not paraphrase legal terms.

### Empty and loading states

- Empty: explain what will appear and the next action. Never a dead end.
- Loading: short and calm. Do not use fake progress.
- Error: own the problem, offer a retry or a contact path.

### Reassurance lines

- "Free for companies."
- "No upfront or monthly fees for providers."
- "Reviewed, not endorsed. The final decision is always yours."
- "Your brief is reviewed by our team, not sold as a lead."

Use one reassurance per view, not all of them at once.

## 12. Editorial QA Checklist

- [ ] No em dashes anywhere in user-facing copy.
- [ ] EN and AR both present and semantically aligned.
- [ ] No unverified claims, logos, testimonials, or metrics.
- [ ] CTA label matches the destination and audience.
- [ ] Heading hierarchy is correct and H1 is unique.
- [ ] First paragraph answers the core question.
- [ ] Slug is short and descriptive.
- [ ] Metadata lengths and hreflang are correct.
- [ ] FAQ answers are self-contained and schema matches visible content.
- [ ] Arabic reads naturally, not translated word for word.
- [ ] Long strings tested in the real layout.
