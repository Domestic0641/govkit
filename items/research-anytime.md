# Dispatch research workers at any time without opening a plan

## Why
Today, `govkit research` only works inside an open planning session, so read-only discovery before deciding whether to make a change either runs expensively inline or forces a fake planning draft whose reports are never committed if no change follows.

## What changes
- Any session can dispatch a research worker with one command even when no planning session is open, without creating a planning draft, item, or worktree.
- When a standalone research worker finishes, the standard next command validates its report, commits both the question and the report directly to the shared research record with matching entry numbers, and closes the worker.
- Any later planning session can list, inspect, and cite those committed research entries immediately without re-running the investigation.
- The always-on agent rules direct any session to hand broad repository sweeps, log audits, or multi-file investigations to a research worker even before a change is decided.
- Existing plan-scoped research dispatch inside an open planning session continues working unchanged and does not collide with standalone research.

## You will see
- From the primary checkout with no open planning session, running `govkit research "<question>"` dispatches a research worker and prints its name and expected time without creating a planning draft folder.
- When the worker finishes, running `govkit next` commits the question and report to the shared research record with the report's `answers` referencing the committed question entry number, prints the entry numbers, and closes the worker.
- Running `govkit research list` / `govkit research show <n>` or starting a later planning session displays and lets the planner cite that committed report immediately.

## Not included
- External project tools handing arbitrary non-research instructions outside the kit (`general-hand-over` covers that and leaves kit records untouched).
- Research completeness validation or loop-managed research recovery (`research-completeness` covers those).
- Changing how plan-scoped planning drafts commit their research at route boundaries.

## Depends on
none

## Priority
Start now per owner direction.

## Capability: research

### Changed requirements

#### Requirement: Research is kept in one growing record (R2)
The project has one record of research, which holds each question and the reports that answer it, and one-command dispatch (`govkit research`) works both inside an open planning session and standalone at any time without a hand-drafted `research.question` entry.

##### Scenario: A question is asked inside a planning session
- WHEN a research question is recorded inside an open planning session (either via draft or via `govkit research <name> "<question>" --where "<paths>"`)
- THEN it records the question, target paths, and concerns in the planning session's research draft and, for the one-command form, dispatches the research worker directly

##### Scenario: A question is asked standalone with no open planning session
- WHEN a session runs `govkit research "<question>"` with no plan name and no open planning session
- THEN it dispatches a research worker in the primary checkout without creating a planning draft, item, or worktree, and prints the worker's name and expected time

##### Scenario: A standalone research worker returns
- WHEN a standalone research worker finishes and the handing session runs `govkit next` (or waits with `--wait`)
- THEN the command validates the returned report, commits both the question and the report directly to the shared research record with the report's `answers` mapped to the committed question entry number (including across concurrent-append retries), prints the committed entry numbers, and closes the worker

##### Scenario: A standalone research worker times out or fails
- WHEN a standalone research worker has not finished by twice its expected time or stops without a valid report
- THEN the timed check (`govkit next --timed`) or return check reports its status or failure without committing a partial entry and without disturbing any active planning action

##### Scenario: A question already answered
- WHEN a question the record already answers comes up again, including one answered by earlier standalone research
- THEN the earlier entry is cited, and the question is not researched again

#### Requirement: A session that plans reads little of the repository itself (R4)
Any session doing intake, read-only discovery, or planning decides inline vs. worker using a bounded read-volume budget (`rg`, `git log`, `wc -l`, targeted line-range reads) rather than an arbitrary file-count cap, and hands broad cross-module sweeps, unknown-surface discovery, large reads, or external sources (`min(risk, openness) >= middle`) to a research worker via `govkit research`.

##### Scenario: Quick read-only checks inline
- WHEN a session's question or research plan calls for targeted repository facts within the read-volume budget
- THEN it checks them inline without hitting an arbitrary 3-file cap or spawning a worker

##### Scenario: Broad audit or external sources
- WHEN a session's question or research plan requires a broad cross-module sweep, unknown-surface discovery, large reads beyond the inline budget, or external sources—whether or not a planning session is open
- THEN it hands the question to a research worker via `govkit research` and works from the report

##### Scenario: Research that needs judgment
- WHEN a question can only be answered with the judgment of the session that plans
- THEN that session answers it itself and says why in its note

## Capability: sessions
No requirement changes: existing worker return, closure, primary-checkout placement, and non-blocking hand-over requirements (R1, R2, R4, R7, R8) already govern how standalone research workers start, notify, file on return, and close.

## Capability: kit-text
No requirement changes: updating the always-on rules follows existing placement and text-limit requirements (R1–R5).

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-18
- session: dc647865-ec63-45be-917e-9975ac1b49d0
- authority: 1
- base: 7420b9fa7d71f9ecec705630117fa5386be53448
- summary: Dispatch research workers at any time without an open planning session and commit results to the shared research record
- status: wanted
- note:
