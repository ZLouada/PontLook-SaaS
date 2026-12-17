# PontLook Agentic Engineering Workflow

## Core Method

Use phase-gated, vertical-slice delivery.

- Plan before editing
- Build a usable end-to-end slice before broad cleanup
- Isolate context-heavy reading or research
- Roll back to a known checkpoint when a phase repeatedly fails
- Do not proceed past an unpassed verification gate

## Requirements Discovery

Before coding, establish:

- Objective
- Audience
- Route or component
- Source of truth
- In-scope and out-of-scope work
- Locales affected
- Analytics or form behavior
- Success and verification criteria
- Blockers and unknowns

## Vertical-Slice Plan

For each phase, state:

- Goal
- Dependencies
- Concrete changes
- Verification gate
- Rollback condition

Prefer this order:

1. Foundation or routing question
2. Data and server behavior
3. UI and localization
4. Interaction and analytics
5. SEO and accessibility
6. Build and visual QA

Avoid horizontal-only phases such as database first, API second, UI much later unless the task truly requires exploration.

## Context Isolation

Use subagents or isolated reads for:

- Large-file analysis
- Third-party research
- Log or test-output parsing
- Multi-file inventory
- Independent review of a completed implementation

Return concise findings: what changed, what failed, what evidence proves it, and what remains unknown.

## Execution Rules

- Check git status before edits
- Inspect existing patterns before creating abstractions
- Make the smallest complete change
- Preserve unrelated work
- Remove no-longer-used imports and assets
- Do not bundle unrelated cleanup
- Run a focused check before a full build

## Failure Recovery

When a phase drifts:

1. Stop implementation
2. Capture the exact failure
3. Return to the clean checkpoint
4. Re-plan the phase
5. Execute the smallest corrected change
6. Re-run the verification gate

Do not accumulate speculative patches.

## Final Verification

- Typecheck
- Lint
- Build
- Production preview
- Desktop and mobile visual check
- Locale and RTL check
- Form and analytics check
- SEO metadata check
- Git diff review
- Conventional commit and push only when requested or approved

## Handoff

Report:

- Completed milestone
- Files changed
- Verification commands and results
- Screenshots or preview evidence if available
- Known limitations or external dependencies
- Recommended next action
