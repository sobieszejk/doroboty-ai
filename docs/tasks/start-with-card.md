# "Od kogo zacząć" card

## Intent and acceptance

Discovery OP2/I1/E1: with several similarly good applications the employer does not know whom to start with. Karolina (BrightLabs) filtering her candidates to "AI Product Manager" sees a manually prepared card with three picks, each with reason, verbatim evidence, difference and two questions, labelled as a simulation. Success task: pick whom to invite first in under two minutes and say why and what to ask. Existing flows, scores and list order stay unchanged; scenario candidates are seed data, not personas.

## Design/reuse

prototype-panel section, Link, existing `pp-category-tab`/`aria-pressed` filter pattern, `oferta` search parameter. No new components or dependencies.

## Validation

Unit test for seed validity and evidence quotes, FEATURES.md entry, ./scripts/verify, screenshot.

Executed 2026-11-29 (Windows, Node 22):

- `prettier --check` fails repo-wide because `core.autocrlf=true` checks files out with CRLF; with `--end-of-line auto` all changed files pass.
- lint, typecheck, `npm test` (28/28) and `npm run build` passed.
- e2e not run: Playwright Chromium is not installed (`chrome-headless-shell-1243` missing).
- Manual check after a localStorage reset: the card renders for Karolina at 1440px. Screenshots are in `artifacts/start-with-card/`.
