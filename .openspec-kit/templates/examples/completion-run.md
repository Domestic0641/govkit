# Completion run · change windows-name-length-limit · a wording correction disposed, then completion

<!-- Example run (change change-complete-and-review-dispose, roadmap item C6, design D12; task 13.5). Written from live run (d)'s records (the archived change ledger in the test repository, planner session e1985e20), with no transcript. It shows two entries: review.dispose's disposition of the owner's wording feedback at the acceptance stop (fidelity, reach delivery, coverage bounded, route rework), and change.complete's completion entry, written before the archived route's commit. The entries are as the run wrote them, with two departures: the completion entry gains its heading line, which the run's entry lacked; and its authority names the owner's acceptance message, not "acceptance entry 17", because the run recorded no acceptance entry with `approved: yes` (row D-2, returned to the planner). No code reads this file; `check-records` parses every entry in it. -->

---

# 13 · review disposition · review.dispose / rework

entry: 13
kind: review disposition
record: change-ledger
change: windows-name-length-limit
action: review.dispose
route: rework
date: 2026-11-24
session: e1985e20-cf4a-4c39-b69a-957f6eacf8fb
source: the open line of change-ledger entry 12 line 1 (owner feedback), the acceptance entries 9 and 11, the delivery review entry 8, evidence entry 6, and the delivered line 171 of docs/contract.md at 3038cc6a7
purpose: Verify the owner's wording feedback against the whole change, decide it, and route the correction it needs.
authority: the owner's words: "Not accepted. One wording correction: the sentence docs/contract.md gained for the new rule must end with the words "(the Windows name limit)". Nothing else changes."
base: 6e4b4c4a9530d6f30140935857c639afe0312427
summary: Accepted as a fidelity correction of the delivered wording, reaching the delivery only: the added clause in docs/contract.md gains "(the Windows name limit)" at its end, and nothing else changes.
of: change-ledger entry 12 line 1
reach: delivery
coverage: bounded
round: 1 of the current count; stopped at the limit: no

## Round

Round 1 of a new count. The count was opened by the owner's direction at the acceptance stop: the owner rejected the delivery's completion ("Not accepted. One wording correction: … Nothing else changes."), and owner direction — rejecting a correction and answering a question alike — starts a new count at one (`review.correction-routing`, "The round count"). This run is the first round of that count and does not reach the limit of three, so no owner stop is due here and nothing is routed past the limit.

## Lines

### Owner feedback · done item 3 is not accepted

of: change-ledger entry 12 line 1 (with entries 9 and 11, the acceptance, and entry 8, the delivery review)

- **Source**: the owner's answer at `change.complete`'s `owner-acceptance` step, written as an open line in entry 12 and kept apart from this assessment. Done items 1 and 2 were accepted on that evidence and are not in question.
- **Assessment**: the concern is that the sentence `docs/contract.md` gained for the new rule ends without the words "(the Windows name limit)". Verified against the records: the delivered line 171 reads "…, and a file or folder name longer than 255 UTF-16 code units (counted as a JavaScript string length, so a character outside the Basic Multilingual Plane counts two) refuse with `PATH_NOT_ADMITTED` before any Paseo call. … Other refusals keep the rule text.", and it is the only change the delivery made to that file (entry 6; `git diff --numstat`: 1 1). The requirement it touches is the intent's done item 3, "docs/contract.md lists the rule", and nothing else in the objective, the research, the design, the plan or the other two done items depends on this wording: no behaviour, error code, code path, dependency, permission, risk or acceptance claim changes when the words are added. The settled decision it touches is the owner's own reading of that sentence, which is the observation done item 3 marks for them — so their report is the authoritative evidence for it. The added clause, read as it stands, names the limit but not what the limit is: the parenthetical the owner asks for says that, which is why the correction fits their reason rather than merely their words.
- **Disposition**: accepted in full, as a fidelity correction of delivered wording, with no narrowing. The owner's instruction "Nothing else changes" is taken as a boundary: the added clause gains the words and no other word of the bullet, file or code changes.
- **Class and reach**: fidelity; delivery. The plan, the meaning and the objective all hold unchanged — the drafted wording in `drafts/docs-contract-and-rule-text.md` was approved as the shape of the sentence, and this correction is the owner's refinement of that one sentence, so it reaches the delivered document and not the plan: there is no task to rewrite and no requirement to restate. Addressed to `change.execute`'s rework of the delivery. The exact realization accepted: append " (the Windows name limit)" to the end of the added clause in `docs/contract.md` line 171, immediately after "counts two)" and before " refuse with", giving "… (counted as a JavaScript string length, so a character outside the Basic Multilingual Plane counts two) (the Windows name limit) refuse with `PATH_NOT_ADMITTED` …".
- **Affected surfaces and authority**: `docs/contract.md` line 171 only — not `mcp/paths.ts`, not `mcp/core.ts`, not the shared refusal text, not `drafts/docs-contract-and-rule-text.md`'s status as the record of what was planned, not any test, not `docs/one-call-client.md`, `README.md` or `docs/mcp.md`. The authority is the owner's words above, given at the acceptance stop for this change; they authorize exactly this wording and cover no other effect. The plan the correction corrects passed review with `execution-approved: yes` (entry 3), so the delivery route is available to it.
- **Sequence impact**: none. This change is not an item of a sequence (the idea's sequencing decision records a single change), and no strategic meaning is touched.

## Owner direction

"Not accepted. One wording correction: the sentence docs/contract.md gained for the new rule must end with the words "(the Windows name limit)". Nothing else changes." — the owner's message at `change.complete`'s acceptance stop for change windows-name-length-limit, recorded in acceptance entries 9 and 11 and written as the open line in entry 12. It is direction for this correction only: the added words, in that sentence, and no other change.

## Route

One route: **rework**, to `change.execute` — the earliest action the accepted line reaches, because the plan and the meaning hold and only the delivered documentation wording is wrong. The card's own guidance applies ("A delivery wording fix … is made here, with no hand-over: `rework --where here`"), so the rework runs in this session and `review.delivery` reviews the corrected delivery in context afterwards. Coverage for the recheck: **bounded** — only `docs/contract.md` and the re-proof of done item 3 are rechecked, and done items 1 and 2 keep their accepted evidence because nothing they relied on changed.

No live execution was stopped by this route: execution had already finished and the change was at its acceptance stop, so `execution-stop` has no live execution to stop. No other open line of this change is waiting: entries 10 and 12 recorded the same feedback and entry 12's line is the one disposed here (entry 10's line was not readable by the kit's parser and stands in the history as a formatting defect, already disclosed in entry 11).

## Limitations

Not verified: whether the resulting sentence, with two parentheticals in a row, reads well to a first-time reader. The owner asked for exactly these words and said nothing else changes, so the wording is not otherwise adjusted; if it reads poorly, that is theirs to refine at the next acceptance. Nothing else about the delivery was re-examined, because the accepted line touches nothing else.

---

# 17 · completion · change.complete / archived

entry: 17
kind: completion
record: change-ledger
change: windows-name-length-limit
action: change.complete
route: archived
date: 2026-11-24
session: e1985e20-cf4a-4c39-b69a-957f6eacf8fb
source: the step outputs of change.complete for change windows-name-length-limit
purpose: Record completion before the archived route's commit
authority: the owner's words: "Yes: I accept the delivery and approve completion. For each follow-up you listed, take your recommendation. Cleanup: remove change/osgk-test-leftover." (the owner's message at the acceptance stop)
base: 24563fae91854269fa01012747d16d3007ca576a
summary: change windows-name-length-limit archived at openspec/changes/archive/2026-11-24-windows-name-length-limit; pre-integration check: none declared
pending: none

## Binding and checkpoints
Repository /home/ubuntu/Dev/paseo-remote-exec-v2; change windows-name-length-limit; branch change/windows-name-length-limit; tip at entry 24563fae91854269fa01012747d16d3007ca576a. Delivery commit accepted: 1186f135f2080f67fb93fff821fd1a160f45cafa (review.delivery entry 16). Default tip read for the practice archive: 4dbad311d9904d777cd678d247113b9b6255ac3a; for the last pre-integration check: 4dbad311d9904d777cd678d247113b9b6255ac3a.

## Practice archive and corrections
Practice archive: passed at 24563fae91854269fa01012747d16d3007ca576a on the default 4dbad311d9904d777cd678d247113b9b6255ac3a; archive path openspec/changes/archive/2026-11-24-windows-name-length-limit; spec combination passed. Saved practice result: /home/ubuntu/Dev/paseo-remote-exec-v2/.git/osgk/complete/windows-name-length-limit/practice.json. Corrections: none — no merge, rebase or default update was taken, no invocation error occurred, and nothing needed mechanical resolution. The two judgement guards at ready-to-archive were settled by inspection: the specification-impact statement agrees with the delivery (the change carries no deltas, `skip_specs: true`, and the accepted specs are untouched because the correction changed `docs/contract.md` only), and there is no strict scenario loss (no delta names any scenario).

## Archive
Archived at openspec/changes/archive/2026-11-24-windows-name-length-limit. Specs updated: none. The change carries no delta (the design's statement that every accepted behaviour contract is preserved), so the archive synchronized no capability: no requirement was added, modified, removed or renamed and none was retired; the two accepted spec files are byte-identical to the default's, and the comparison with the practice archive's saved digests passed. `openspec validate --specs --strict`: 2 of 2 specs valid, with the limitation that the validator covers the specs alone, which this change does not touch. Links: verified from the archived location (0 repository-local links). Validation: 2 of 2 specs valid.

## Pre-integration check
Before the archive: pre-integration check: none declared. Integrated tree e30e9719579cb59733e7de0416e9286ef94a73e8 (checked tree e30e9719579cb59733e7de0416e9286ef94a73e8): pre-integration check: none declared. It covers everything that is integrated except this ledger.

## Integration
Target: refs/heads/main at 4dbad311d9904d777cd678d247113b9b6255ac3a; mode: local-only — the policy is `balanced`, and this repository has no remote configured (`origin` is absent), so integration is a verified no-fast-forward merge into `main` and nothing is published.

## Success measures
1. **Success measure 1**: confirmed at completion — every task's proof was a plain `node` import check or a `grep`, never an install, `npm test`, `npm ci` or `tsc` (evidence entries 4, 5, 6, 7, 14, 15).
2. **Success measure 2**: confirmed at completion — a name over the limit is refused through the existing `null` → `PATH_NOT_ADMITTED` path with no new code path: `admitRelative` returns `null` for a 256-unit name (entry 4), `admitWindowsPath` in `mcp/core.ts` turns a `null` into the refusal, and the delivered diff adds one disjunct and one string with no branch or new code (entry 5, and the delivery diff reviewed in entry 8).

No measure is pending.

## Recovery
Not applicable.
