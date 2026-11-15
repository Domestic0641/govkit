# Roadmap review

## Current result

Revised 2026-11-15 under GOVERNED `osgk-roadmap-develop`. Awaiting Review.
It authorizes no implementation.

## History and authority

- **Direction (owner, 2026-11-12, DIRECT):** "disable all the tests longer
  than 10s in main branch via DIRECT action. Make sure this is easily
  reversible. Take a look at the roadmap in dagster-etl regarding tests.
  Mirror that here please."
- **Launch (owner, 2026-11-15):** approval "2" — the OSGK roadmap update from
  `~/Dev/reports/2026-11-15-test-suite-review/report.md` revision 2 (owner
  decisions §8; OSGK plan §5 and §7; Fable 5.2 review in `review.md`).
  Companion: dagster-etl `test-suite-standards` at `167720e6e`.
- **Strategy approval (owner, 2026-11-15):** "Approve" of the presented
  sequence (Items 0–4, deferred list, boundaries) plus the small-project
  addition to Item 4. The owner asked whether small projects without a
  release process are exempt; answer adopted: no slow lane without large
  tests, no release rule without releases, size limits, lane timeout and
  disposal apply to all. No publication choice was given, so the branch stays
  local and unpublished.

## Improvement scan

- `features/area-based-test-selection`: relevant; referenced in Deferred, not
  used. Stays active, unchanged.
- All other active packets (`bugs/*`, other `features/*`): unrelated.
- No packet effects.

## Cleanup inventory (2026-11-15)

No merged candidates. Kept: `change/design-routing-follow-ups-and-focus`
(tip not in `main`), `roadmap/action-framework-conversion` (Paseo-held).
