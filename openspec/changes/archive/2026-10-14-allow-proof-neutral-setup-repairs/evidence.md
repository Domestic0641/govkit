# Evidence: allow-proof-neutral-setup-repairs

## Remediation delivery (after Change Review round 1 and Plan Review rounds 3–4)

The first delivery at `32ebedf2` is superseded. This delivery restored the six previously edited files to the base `55f36e6d` and applied the stable design diffs from `4df690c2`. `git diff --stat 55f36e6d 22ae3957 -- .openspec-kit .agents docs` is empty, so restoring the base reverted no planning-time change.

### Automated Evidence 1: Edits match the approved diffs (tasks 1.1–2.1)

- All eight design diff blocks (W1, N1, T1, P1, X1, R1, both D1) were extracted from `design.md` and applied together with `git apply --recount` to the base content. The command reported no errors.
- Each resulting file was compared with `cmp` against the Change Update drafts, and all eight matched byte for byte.
- `git diff --quiet 55f36e6d -- .agents/skills/osgk-change-initiate/SKILL.md` succeeded: the Initiate skill has no diff.
- No other files changed outside the change directory.
- `effectful`, "the one repair", "not the exact repair paired" and "never numeric quotas" no longer appear in `.openspec-kit/standards` or the `osgk-*` skills.

### Automated Evidence 2: Validation, links and whitespace (task 3.1)

- `./osgk runtime exec -- validate allow-proof-neutral-setup-repairs --strict`: `Change 'allow-proof-neutral-setup-repairs' is valid`.
- `./osgk runtime exec -- validate --specs --strict`: `Totals: 23 passed, 0 failed (23 items)`.
- `git diff --cached --check`: clean.
- New links resolved by a script that checks the target file and heading anchor:
  - workflow-rules → `recovery.md`;
  - recovery → `workflow-rules.md#recover-proportionately`;
  - recovery → `testing-and-evidence.md#5-recover-only-within-approved-limits`;
  - planning → `recovery.md#plan-recovery-permissively`;
  - Plan Review → `recovery.md#plan-recovery-permissively`;
  - Execute → `recovery.md`;
  - kit README and `docs/README.md` → `recovery.md`.
- Existing inbound anchors are unchanged:
  - `#reset-proof-work-when-it-stops-advancing-the-parent-decision` (`testing-and-evidence.md:57`), from `research-and-decisions.md:174`, Execute line 261 and Change Review line 255;
  - `#5-recover-only-within-approved-limits` (`testing-and-evidence.md:331`), from Plan Review line 285 and `recovery.md:7`.

### Automated Evidence 3: Static read-through (task 3.2)

**Actor:** the executing agent (Claude), in the same context that wrote the plan corrections. **Kind:** reasoned static read-through, not an executed automated test. **Passages read:** `recovery.md`, the `workflow-rules.md` summary, testing reset and §5, planning effects paragraph, Execute step 4 and envelope, Plan Review recovery check, all six deltas.

**Summary against the full standard.** Every condition in the summary appears in `recovery.md`: known cause, existing scope and permissions, unchanged result and fixed items, a new reason, a conditional fast check, the two stops ("after a correction aimed at it" and "two consecutive corrections…at the same point"), and a default allowance of 2 for costly runs. The summary adds nothing the standard lacks and drops no condition from the stops or the fast check. It omits detail (cumulative limits, escalation report) and links to the standard for it.

| Case | Deciding passages | Result |
| --- | --- | --- |
| 1. Source guard rejects non-canonical `origin` metadata | recovery "Correct when the result is unchanged": setup the work does not test is correctable only with authorized effects | Correct if the metadata change is authorized; recheck, record, keep the failed run |
| 2. Fixture lacks `.openspec.yaml` | Same; "During implementation, this permits fixing … tests or fixtures" | Correct, repeat affected checks |
| 3. Live test hits unseeded staging database | Same, plus "Escalate anything else": "needs effects beyond current approval" | Correct only if seeding is inside the envelope; otherwise escalate |
| 4. Rewording the prompt or editing code under test in a run that holds it fixed | "During a run that deliberately holds a subject or condition fixed, preserve those fixed items" | Escalate |
| 4b. Ordinary authorized implementation fix | "During implementation, this permits fixing implementation"; `governed-work` scenario | Fix and continue |
| 5. Retry after an unwelcome valid result | "responds to an unwelcome result rather than a cause" | Escalate |
| 6. Same failure returns after the correction aimed at it | "Stop when correction stops working"; "A numeric allowance never postpones an earlier stop" | Escalate even with allowance left |
| 7. 40-minute live run fails on a config error a dry run reproduces | "Prefer fast loops": a faster check that can exercise the correction confirms it first | Fix, confirm with the dry run, then rerun within the time limit |
| Successor 3 after successors 1 and 2 | "A new run or generation identity does not reset the allowance" | Stops without a justified, owner-approved higher allowance |
| Known-cause failure with no smaller faithful check | "If no smaller check can faithfully confirm…use only an already-authorized bounded run" | Record why; one authorized bounded confirmation |
| Setup passes, later step fails | "A failure that moves further…is recovery progress"; testing reset judges decision value separately | Recovery progress |
| Long-running local-only run | Planning "take a long time"; Plan Review check | Plan names allowance and time limit; Plan Review challenges missing terms |
| Authorized known-cause successor without advance pairing | T1 §5 "needs no advance pairing"; `change-review` scenario "A known-cause repair needs no advance pairing" | Change Review does not reject it |
| Successor using a repair outside the reviewed recovery terms | `change-review` scenario "A successor exceeded its recovery envelope" | Rejected; comparison and acceptance blocked |

**Canonical-spec search.** Searching `openspec/specs` for `undeclared failure`, `undeclared repair`, `failure-and-repair pair`, `the one repair` and `exact repair paired` found hits only in these requirements:
- `plan-review` "Finite recovery plans…";
- `experiment-readiness` "Every repair creates a new checked generation";
- `change-initiation` "Finite recovery envelopes…";
- both `change-review` requirements.

Every one of these is modified by a delta in this change, and the delta files contain none of the searched wording. The `change-execution` "declared repair" scenarios describe a matched envelope and stay compatible.

**Assumptions and limits.** The classification relies on the agent's reading of the text. The keyword search may miss conflicts phrased in other words. Human Acceptance 1 belongs to the owner and was not judged.

## Superseded first delivery

The first delivery (`32ebedf2`, evidence recorded there) applied the earlier design. Change Review round 1 found plan defects (see `change-review.md`), so that delivery is not the evidence for acceptance.

## Change Review round 2 (Stage 2 local checks at `62c456da`)

Checks repeated locally by the presiding agent:
- **Checkpoint:** local HEAD and `origin/change/allow-proof-neutral-setup-repairs` both equal `62c456dacbcbdb032393c0ec71078102352f0173`; the tree is clean.
- **Validation:** `validate allow-proof-neutral-setup-repairs --strict` reports the change is valid; `validate --specs --strict` reports 23 passed, 0 failed; `git diff --check 55f36e6d 62c456da` is clean.
- **Scope:** `git diff --stat 55f36e6d 62c456da` outside `openspec/` touches exactly the eight planned files.
- **Tasks:** Apply instructions report 6 of 6 tasks complete.
- **CR2-1:** confirmed by reading `recovery.md:84`, `testing-and-evidence.md:338` and Plan Review skill lines 279–281.
- **CR2-2:** confirmed by comparing the delivered `workflow-rules.md` "Recover proportionately" paragraph with `recovery.md` and design Decision 1.

**Result:** Automated Evidence 1–2 are supported within tested conditions. Automated Evidence 3 is inconclusive until CR2-1's case and CR2-2's condition-by-condition comparison are added. Human Acceptance 1 is not opened. Dispositions are in `findings.md`.

## Remediation delivery after Change Review round 2 (plan `f527b702`)

### Automated Evidence 1 (task 1.1)

- I extracted the revised W1 and N1 blocks from `design.md`. I restored `workflow-rules.md` to `55f36e6d`, removed `recovery.md`, and applied both blocks with plain `git apply`, without `--recount`. Both applied with no errors, so the hunk headers are exact.
- `git diff --quiet 62c456da` passes for every path outside `openspec/` other than these two files. The other six delivered files are unchanged.
- The `recovery.md` change against `62c456da` is limited to the named-risk paragraph. No line in either file's edited text is longer than 80 characters.

### Automated Evidence 2 (task 3.1)

- Strict change validation reports the change as valid. Strict spec validation reports 23 passed and 0 failed.
- `git diff --check` is clean.
- Every link anchor into the two files resolves: `recovery.md#plan-recovery-permissively` (line 103) and `workflow-rules.md#recover-proportionately` (line 95). Every other link is unchanged from round 2.

### Automated Evidence 3 (task 3.2): additions

**Actor and kind:** the executing agent (Claude), in the same context that wrote the corrections. This was a reasoned static read-through, not an executed automated test.

**New case:**

| Case | Deciding passages | Result |
| --- | --- | --- |
| An experiment plan makes failure terminal and names comparison integrity as the risk | recovery "Limit retries…": zero allowance for "the integrity of a controlled scored comparison"; testing §5 terminal option; Plan Review blocks only "no retry without a named risk" | Not blocked. Plan Review verifies the terminal stop |

**Summary compared with `recovery.md`, condition by condition:**

| Condition in `recovery.md` | Where the summary carries it |
| --- | --- |
| Correct only within existing scope and permissions | "stays within existing scope and permissions" |
| Preserve the result, effect targets and limits, and material risk | "leaves unchanged the approved result, its effect limits and material risk". The required behavior and the success and failure conditions are folded into "approved result" |
| Preserve fixed subjects and conditions | "anything a run deliberately holds fixed" |
| Establish the cause first; an unknown cause does not justify an attempt | "rests on a known cause" |
| Give each retry a new reason; do not repeat a correction | "Give each retry a new reason, and never repeat a correction already tried" |
| Use a fast faithful check first when it can exercise the correction | "When a faster faithful check can exercise the correction…" |
| Two stops | "same failure returns after a correction aimed at it" and "two consecutive corrections…same point" |
| Escalate on an unwelcome result, effects beyond approval, or privacy, permission, safety or containment failure | "Also escalate before…" sentence |
| At most 2 additional attempts, within cumulative run, spend and wall-clock limits | "at most 2 additional attempts by default, within cumulative run, spend and wall-clock limits" |

**Linked detail only (not stops or permissions):**
- record and preserve the failed run;
- the counting rule for successors and identities;
- the wall-clock starting point;
- lower and higher allowances;
- intermittent causes;
- the route when no smaller check exists;
- recovery progress;
- the content of the escalation report.

The summary adds nothing the standard lacks.

**Result:** Automated Evidence 1–3 are supported within tested conditions. Human Acceptance 1 is still outstanding.

## Human Acceptance 1: The rule is clear and solves the observed problem

**Result: accepted.** The owner wrote "ok i approve HA and pls complete." after Change Review round 3 was stable at `84732e98`. Before accepting, the owner asked why the summary repeats content. They were told about the trade-off with a pointer-only summary and kept the delivered summary.

## Completion

- **First attempt:** archived from A `c181db25`. Strict spec validation then failed, because five requirements were over 500 characters. Completion commit `4078f226` was never published and was discarded. The owner chose to fix the plan ("fix it"). See `plan-review.md` round 6 and `findings.md` round 4.
- **Accepted checkpoint A:** `43136855`. **Integration target T:** `origin/main` at `5928a38e`.
- **Archive rehearsal:** `passed`.
- **Links:**
  - Outbound repository-relative links appear only inside embedded diff blocks.
  - Live links point to sibling `design.md` sections and resolve from the archive.
  - Nothing links into the active path.
  - No link was rewritten.
- **Archive:** succeeded with no warnings. Archived as `2026-10-14-allow-proof-neutral-setup-repairs`. Totals: 1 added, 8 modified, 1 removed, 0 renamed. The active path no longer exists.
- **Validation:** after the archive, `validate --specs --strict` reports 23 passed and 0 failed.
- **Roadmap reconciliation:** no-op. No roadmap names this change.
- **Paseo workspace:** retained.
- **Integration:** recorded below once it has been attempted.
