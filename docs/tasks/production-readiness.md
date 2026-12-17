# Production readiness fixes (quest Launch Inspector)

## Intent and acceptance

The production-readiness audit (docs/production-readiness.html) found preparation blockers: an uncommitted release, no error handling for render failures (blank page), no release/smoke/rollback/recovery plan and no visible way to report problems.

Acceptance:

- A render error shows a Polish error screen with reload/home actions and the support note instead of a blank page; only the error name is logged.
- The privacy page shows how to report problems (course channel, no real personal data).
- docs/RELEASE.md documents release of a known commit, smoke check, rollback and incident recovery with the owner.
- FEATURES.md updated (PUB-09, PUB-14). Lint, types, unit tests, build and browser journeys pass; the audit is refreshed.

## Validation

Recorded in the refreshed production-readiness report.
