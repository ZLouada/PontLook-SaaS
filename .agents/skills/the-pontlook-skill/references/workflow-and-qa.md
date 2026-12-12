# PontLook Workflow and QA

Reference for taking a PontLook change from brief to production without breaking brand, layout, or conversion.

## 1. Operating Rules

- One task, one intent. Do not bundle unrelated cleanup with a design fix.
- Read the supplied source before writing code. Design files and screenshots win over guesses.
- Inspect the existing implementation before inventing a new component.
- Make the smallest change that fully solves the problem.
- Verify the result in a browser, not only in the build log.
- If a fix does not work on the first attempt, diagnose the computed layout instead of adding another offset.
- Push only after typecheck, lint, build, and a visual check pass.

## 2. A to Z Delivery Checklist

| Letter | Check |
| --- | --- |
| A | **Assets and anchors:** images, icons, form anchors, locale paths. |
| B | **Brief:** source design, audience, primary action, acceptance criteria. |
| C | **Copy:** EN and AR, no em dashes, no unverified claims. |
| D | **Design:** tokens, type, spacing, one accent. |
| E | **Edge cases:** empty, loading, error, long strings, reduced motion. |
| F | **Forms:** labels, validation, success, privacy, correct audience. |
| G | **Grid:** alignment, gutters, asymmetry, max widths. |
| H | **Hierarchy:** one H1, logical H2/H3, one primary CTA. |
| I | **i18n:** six locales, RTL, Cairo, mirrored icons. |
| J | **JavaScript:** server-first, client islands only when needed. |
| K | **Keyboard:** focus visible, tab order, no traps. |
| L | **Layout:** no clipping, overlap, or hidden content at any breakpoint. |
| M | **Motion:** shared easing, reduced-motion fallback, compositor-only. |
| N | **Navbar:** correct light or dark theme over the section. |
| O | **Options:** no dead ends, secondary path available. |
| P | **Performance:** no new heavy dependency, no scroll thrash. |
| Q | **Quality:** typecheck, lint, build, browser preview. |
| R | **Responsive:** 320 to 1440 px plus landscape phone. |
| S | **SEO:** metadata, canonical, hreflang, schema. |
| T | **Tracking:** CTA event, no PII, stable section name. |
| U | **Usability:** touch targets, hover alternatives, clear labels. |
| V | **Verification:** compare screenshots against the source. |
| W | **Web vitals:** CLS, LCP, INP sanity check on key pages. |
| X | **Cross-browser:** Chromium plus Safari and Firefox spot check. |
| Y | **Yield:** confirm the change actually moves the intended metric. |
| Z | **Zero surprises:** clean diff, conventional commit, pushed, post-deploy check. |

## 3. Step-by-Step Delivery

### Step 1: Understand the brief

- Identify the page, section, audience, and primary action.
- Open the supplied design or screenshot at full size.
- Note what must not change: locked CTA labels, anchors, pricing copy, legal text.
- Confirm whether the work is new, a fix, or a review.

### Step 2: Inspect the codebase

- Find the route in `src/app/[lang]/...`.
- Find the section component in `src/components/...`.
- Find the copy in `src/i18n/dictionaries/en.ts` and `ar.ts`.
- Check whether a similar pattern already exists. Reuse it.
- Check `git status` before editing, so you do not overwrite unrelated work.

### Step 3: Implement

- Keep Server Components as the default. Add `'use client'` only for state, effects, or event handlers.
- Pull colors, spacing, and type from existing tokens and section patterns.
- Use logical CSS properties for RTL.
- Add copy to both dictionaries, not inline.
- Use `TrackedLink` for CTAs that need analytics.
- Remove unused imports and CSS when you remove a feature.

### Step 4: Verify locally

```bash
npx tsc --noEmit
npm run lint
npm run build
```

`next build` also runs lint and type checks. Fix warnings before proceeding.

### Step 5: Preview

```bash
npm run start -- -p 3100
```

Open `http://localhost:3100/en` and the Arabic and regional variants:

- `/en`
- `/ar`
- `/en-sa`
- `/ar-sa`
- `/en-ae`
- `/ar-ae`

Check the target page plus any page that shares the component.

### Step 6: Visual QA

At minimum, check:

- 1440 x 900 desktop.
- 1280 x 800 laptop.
- 1024 x 768 small laptop or tablet landscape.
- 900 x 700 breakpoint edge.
- 768 x 1024 tablet portrait.
- 390 x 844 phone.
- 360 x 800 small phone.
- 320 x 568 smallest supported width.
- Landscape phone, roughly 844 x 390.

Look for:

- Text under the fixed navbar.
- Stage or media clipping.
- Progress indicators crossing copy.
- Horizontal scroll.
- Arabic mirroring errors.
- Buttons too close to the viewport edge.

### Step 7: Commit and push

```bash
git diff --check
git add <files>
git commit -m "type(scope): summary"
git push origin main
```

Conventional types used in this repository: `feat`, `fix`, `copy`, `refactor`, `chore`, `perf`, `docs`.

Examples:

- `feat(home): restore training inquiry CTA`
- `fix(home): keep progress track below desktop copy`
- `copy(home): shorten audience CTA labels`

### Step 8: Post-deploy check

- Wait for the host build to finish.
- Open the production URL with a cache-busting query if needed.
- Recheck the changed section at desktop and mobile.
- Confirm analytics events in debug mode if the change touches conversion.

## 4. The Navbar Theme Contract

The navbar is a fixed liquid-glass capsule that changes between light and dark based on the section beneath it.

Contract:

- Mark a section with `data-nav-theme="light"` or `data-nav-theme="dark"`.
- Legacy `data-nav-light="true"` and `data-nav-dark="true"` still work.
- The navbar samples the element under its center and prefers the deepest nested theme.
- A broad light wrapper on the home page can be overridden by a nested `data-nav-theme="dark"` section.
- Every new full-bleed section must declare its theme. Do not rely on the page default.
- Anchor jumps use global `scroll-padding-top: 5.5rem`; keep it in mind for sticky headers.

If the navbar text disappears against a section, fix the section theme attribute first, not the navbar colors.

## 5. Sticky and Scroll-Story Patterns

Lessons from the home problem section:

- Use `100svh` for the sticky viewport, not `100vh`.
- Cap large square stages with `max-width: min(640px, calc(100svh - 160px))` so they fit under the navbar.
- Do not absolutely position progress indicators over copy. Place them in normal flow after the active content.
- If states are absolutely stacked, the active state must become `position: relative` so it defines the column height.
- Inactive states need `aria-hidden` and `inert`.
- Derive the stage from scroll progress with `requestAnimationFrame`, and clamp progress to `0.999`.
- Test at short viewport heights, not only tall desktops.

Debugging an overlap:

1. Inspect the bounding boxes of the copy, the track, and the stage.
2. Check whether the track is `position: absolute` and what its containing block is.
3. Check whether the text column has a large `min-height` that leaves empty space.
4. Check `order` and grid rows on mobile.
5. Check `z-index` and `overflow` on ancestors.
6. Fix the layout relationship, not the symptom.

## 6. Forms and Conversion Paths

- Company request: `/{lang}/find-training#request-form`.
- Provider application: `/{lang}/for-providers#provider-application-form`.
- General contact: `/{lang}/contact`.
- Never send one audience to the other audience's form.
- Preserve anchors when changing routes or section IDs.
- Keep validation inline and accessible.
- Confirm what happens next and the expected response time.
- Use the existing schemas and analytics handlers. Do not duplicate submission logic.

## 7. Analytics Verification

- Events fire only in production, so use a production build for a real check.
- Confirm `cta_clicked` includes the label, destination, section, and locale.
- Confirm no email, phone, name, company, message, or payment field appears in properties.
- Use stable `source_section` names. Renaming one breaks historical reporting.
- Do not fire duplicate conversion events; use the dedupe key.

## 8. Content Verification

```bash
grep -rn "—" src/i18n/dictionaries src/components src/app
grep -rn "Looking for Training" src/i18n/dictionaries
grep -rn "request-form\|provider-application-form" src
```

Check:

- Both dictionaries contain the key.
- Arabic is not a placeholder or English fallback.
- CTA labels match the approved library.
- Metadata and schema reflect visible content.
- No `TODO`, `lorem`, or draft copy remains.

## 9. SEO Verification

- View source or use the browser inspector to confirm title, description, canonical, and hreflang.
- Confirm the canonical is self-referencing for the current locale.
- Confirm `x-default` points to the English default.
- Confirm the page has one H1.
- Confirm FAQ schema matches the visible FAQ.
- Confirm new routes appear in the sitemap.
- Confirm legacy paths still redirect with 301.

## 10. Accessibility Verification

- Tab through the section. Focus must be visible at every stop.
- Hide and reveal sticky states. Hidden copy must not receive focus.
- Enable reduced motion in the OS or DevTools and reload. Content must remain visible and readable.
- Zoom to 200 percent. No content should be lost.
- Check contrast for orange text on cream and white on orange.
- Check that icon-only controls have accessible names.

## 11. Performance Verification

- Keep new client components small and scoped.
- Avoid heavy libraries for simple interactions.
- Avoid reading layout in a scroll handler without throttling.
- Check that animations do not repaint large areas.
- Spot check Lighthouse on the changed template and the home page.
- Treat third-party console errors from GTM, LinkedIn, Facebook, and Clarity as separate from code regressions.

## 12. Git and Release Hygiene

- Run `git diff --check` to catch whitespace errors.
- Review `git diff --stat` before staging.
- Stage only the files for this change.
- Write a commit message that explains the outcome, not the mechanics.
- Push to `main` only when the change is complete and verified.
- If a build runs in the background, do not block on it unnecessarily; continue with review, then push once it passes.
- After pushing, confirm the remote log and clean working tree.

## 13. Known Repository Facts

- Next.js 15.5 with the App Router and Payload CMS 3.
- Six locales: `en`, `ar`, `en-sa`, `ar-sa`, `en-ae`, `ar-ae`.
- Production build generates 107 pages.
- Dictionary files are large. Search for the key instead of reading the whole file.
- Home sections mix Tailwind utilities and CSS modules. Match the local pattern.
- The blog is Payload-driven with a visible FAQ field and FAQ schema.
- The resources hub includes blog, downloads, podcasts, and events.
- The legal entity and address live in the footer and Organization schema.
- Preview server: `npm run start -- -p 3100`.
- Stop the preview server with `fuser -k 3100/tcp` when finished.

## 14. Common Failure Modes

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Section content hidden under navbar | Fixed header, missing scroll padding, tall stage | Add top padding, cap stage with `svh`, verify scroll offset |
| Progress bars over text | Absolute positioning over copy | Put track in normal flow after active content |
| Mobile layout collapsed | Fixed height or large `min-height` | Remove fixed height, use content-driven height |
| Navbar unreadable | Missing theme attribute on section | Add `data-nav-theme` to the section |
| Arabic layout broken | Physical `left`/`right` | Use logical properties |
| CTA goes to wrong form | Audience path mixed | Use the approved destination map |
| Analytics missing | Production-only guard | Test a production build, check consent mode |
| Build fails on types | Dictionary key added to one locale only | Add to both, run `tsc` |
| Huge diff | Bundled cleanup | Split into focused commits |

## 15. Review Questions

Before approving any PontLook change, ask:

1. Does this sound like PontLook, or like a generic agency?
2. Is the audience obvious within five seconds?
3. Is the next action obvious and correct for that audience?
4. Is any claim unverified?
5. Does it work in Arabic and on a small phone?
6. Does it still work with motion disabled?
7. Is the navbar readable over it?
8. Did we change only what we intended?
9. Will the next person understand why this exists?
10. Is it pushed and verified in production?
