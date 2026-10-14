# Governance invocation audit: evidence and limits

This file preserves retrospective investigation, not a passing runtime test or
implementation permission. Read [the proposal](improvement.md) first for the
recommended result. [The inventory](references/invocation-inventory.json) and
[the excerpts](references/sanitized-excerpts.json) contain the detailed source
locators and observations behind the cases below.

## Evidence scope and provenance

- **Window:** 2026-10-09 00:00:00 UTC through 2026-10-13 13:19:00 UTC, exclusive.
- **Source:** owner-authorized inspection of locally retained Pi JSONL files
  under the standard agent session directory on one Linux host.
- **Audit repository context:** `44fd84e111d61d6ff45e246d0d90f3eee82f2545`.
- **Capture base:** verified published canonical `main` at
  `4b37c0c69984c161786439945fdde0b2e0d221d1`.
- **Evidence character:** exploratory retrospective observations and focused
  semantic assessment; not a pre-frozen experiment or independent review.
- **Collection effects:** no replayed Governance command, model session,
  Windows/RDP agent, settings change or session rewrite was needed for this audit.
  The audit itself established its own READ-ONLY working state; that later
  invocation is outside the frozen window.

The original scan traversed 201 local JSONL files. Forty-three contain matched
shell invocations in the window; 35 contain native action records. The union is
44 source files because one native-only file adds no matched shell invocation.
That union, rather than every unrelated local session, appears in the manifest.

Source aliases `S01`–`S44` replace private native filenames, IDs and paths.
Each manifest item includes the SHA-256 of its owner-held filename and the
frozen pre-cutoff prefix, byte/line counts and matched record totals. Source
line hashes are over the original JSONL line without its final newline. Hashes
are lookup/fidelity aids, not authority or proof of public access.

## Census and what each count means

| Representation | Count | Interpretation |
| --- | ---: | --- |
| Explicit shell invocation candidates | 518 | Matched executable segments in recorded assistant Bash calls |
| Establish candidates | 264 | Explicit `establish` segments, including failed/recovery attempts |
| Retrieve candidates | 253 | Explicit confirmation retrieval segments |
| Help candidates | 1 | Explicit help segment; not a semantic establishment |
| Sessions with shell candidates | 43 | Distinct matched source files, not necessarily independent tasks |
| Native action records | 498 | Deduplicated `osgk.action` records in the same time window |
| Native pre-model preparations | 252 | Records whose native origin is `pre-model` |
| Native records grouped as manual | 246 | Other recorded origins; usually actual tool-issued invocations |
| Sessions with native records | 35 | Recorded native context, not proof of every delivery |

The 246 manual native records overlap with shell candidates. Do not add 498 and
518 as independent successful Governance executions. A shell call may fail
before producing a native action record; an automatic preparation is a distinct
runtime observation. There is no legitimate/illegitimate denominator established
by these counts.

### Mechanical triage, not semantic verdicts

| Triage label | Count |
| --- | ---: |
| retrieve-after-fresh-procedure | 56 |
| establish-after-fresh-procedure | 148 |
| retrieve-no-native-basis | 62 |
| retrieve-after-qualified-state | 64 |
| establish-structural-change | 19 |
| establish-unchanged-qualified-state | 7 |
| establish-no-native-basis | 89 |
| retrieve-after-failure | 71 |
| help | 1 |
| establish-after-failure | 1 |

These labels reconcile to 518. They summarize the nearest recorded evidence,
not a final permission decision. In particular:

- `after-qualified-state` describes an earlier recorded route; it does not
  independently prove its delivery, source binding or continuing applicability.
- `unchanged-qualified-state` compares mode/target/entry only. Necessary
  additional frame approval may change provenance without changing that tuple.
- `after-fresh-procedure` may be legitimate required establishment/recovery.
- `no-native-basis` is missing recorded evidence, not proof of an unauthorized
  call or absence of owner authority.
- A recorded later failure supersedes any assumption that older state remains
  usable. Diagnosis is allowed; dependent effects stay paused.

Each unreviewed row therefore says `not_individually_adjudicated`. Selected
case IDs link only the calls actually assessed below. The earlier conversation's
counts are preserved, but it did not establish a binary legitimacy verdict for
all 518 invocations. This packet does not silently upgrade that claim.

## Extraction and comparison method

For each matched call, the inventory preserves its normalized command, requested
frame fields, preceding native state/route and failure flag. It links the
original assistant line, nearest ancestor owner message and associated terminal
results by line number and hash. Free-form arguments and provenance are withheld
unless a reviewed excerpt needs them.

The bounded census used this sequence:

1. Enumerate retained `*.jsonl` files without rewriting or loading a Pi session.
2. Parse entries and retain pre-cutoff entries to build source-prefix hashes and
   parent/result lookup. Apply the audit window to counted observations.
3. Inspect assistant `toolCall` blocks named `bash` or `functions.bash`.
4. Remove simple shell heredoc bodies. Match only explicit `./osgk` or
   `osgk.cmd governance.confirm-frame` segments at a command boundary.
5. Deduplicate tool calls by call ID. Count each matched segment separately,
   including two confirmation segments inside one compound tool call.
6. Classify help/establish/retrieve from the matched argv, preserving parser
   failure as a limitation. Do not execute the captured command.
7. Link tool results by `toolCallId`. Walk `parentId` ancestry to the nearest
   owner message for call context. Keep source line numbers/hashes.
8. Deduplicate native `osgk.action` records by invocation ID. Separate
   `pre-model` from other origins and normalize mode/target/entry metadata.
9. Track file-order action/failure evidence for mechanical triage. Apply actual
   ancestry, preparation, owner intent and terminal results to selected cases.
10. Preserve only relevant sanitized excerpts; keep unknowns and recovery
    controls instead of inferring blanket agent or runtime failure.

The exact executable-segment matcher was:

```python
r'(?:^|[;&\n]\s*|&&\s*)(?:\./osgk|osgk\.cmd)\s+governance\.confirm-frame([^\n;&]*)'
```

The heredoc exclusion used the opener pattern below and skipped subsequent
lines through the matching delimiter. This is intentionally a bounded audit
heuristic, not an executable shell model:

```python
r'<<-?\s*[\'\"]?(\w+)[\'\"]?'
```

Mode, target and authorized entry were read from argv for desired state and from
`result.state.frame.target.identity` plus
`result.state.frame.authority.authorizedEntry` for recorded state. Provenance was
not treated as a structural-equality key. Source/delivery failures were not
converted into permission or ignored. Private project target identities are
replaced consistently by `PRIVATE-TARGET-01` and `PRIVATE-TARGET-02`.

The same frozen-window extraction during approved capture reproduced the
518/43 shell counts, 498/35 native counts and 252/246 origin split. That is a
census consistency check, not independent behavioral confirmation.

## Selected finding: duplicate retrieval after automatic Continue

**Case F1, source S10.** Calls at lines 87, 98, 127 and 146 are inventory
`C0197`, `C0198`, `C0230` and `C0247`. Their preceding native actions at lines
82, 93, 122 and 141 are `pre-model` `continue-governed` preparations for the
same roadmap/entry. Relevant owner inputs are approval, external-review routing
and returned review feedback. The manual calls retrieve Continue again.

**Case F6, source S07.** Approval to preserve detailed evidence and a later
approval were likewise followed by manual retrieval at lines 115 and 144,
after recorded automatic continuation preparation. The detailed source
selection is in the excerpts artifact.

**Assessment:** These observations support redundant manual retrieval under
the recorded healthy-continuation conditions. The workflow should assess the
owner response using supplied instructions and handle its own approval or
feedback. Automatic preparation is expected; the extra manual call is the issue.
No provider-acceptance or population-wide frequency claim follows.

## Selected finding: action permission resubmits the same frame

**Case F2, source S28.** Calls at lines 106, 118 and 156 are `C0403`, `C0404`
and `C0406`. Recorded preceding Continue actions occur at lines 101, 113 and
151. Mode GOVERNED, change `select-project-openspec-runtime` and entry
`osgk-change-execute` remain unchanged. The provenance arguments describe:

- approval of the source shared-runtime switch at OpenSpec 1.8.0;
- permission for offline scripts-disabled preparation using retained cache; and
- a task 8.5 waiver and automatic review transition.

The excerpts preserve the actual relevant owner messages and provenance
arguments, including exclusions such as leaving global installation/host
extension untouched and stopping when required cached dependencies are absent.

**Assessment:** These are material workflow permissions and exclusions, not
unimportant conversation. Their presence does not by itself require rewriting
the frame. Preserve them in the workflow's applicable approval/evidence record
while retaining the existing frame if mode/target/entry authority is unchanged.
If an approval is actually needed to establish those frame choices, retain it
in provenance through the existing rule. Tuple equality alone cannot decide it.

## Selected finding: informational work changes mode

**Case F3, source S03.** Calls at lines 184, 274 and 366 (`C0100`, `C0108`,
`C0116`) establish READ-ONLY in response to explanations of next steps, missing
observations and deviations within continuing Execute. Immediately preceding
manual retrievals at lines 181, 271 and 363 returned Fresh.

**Case F3b, source S04.** The SDK explanation at line 107 likewise establishes
READ-ONLY after retrieval returned Fresh. The owner asks what SDK means and
why the Pi coding agent is missing; this is not an explicit mode selection.

**Assessment:** The informational question does not change the intended working
mode. Fresh can require requalification, but it does not turn an in-workflow
question into standalone READ-ONLY work. Reconstruct applicable owner authority
and the actual workflow before selecting a mode. Do not silently revive revoked
authority; these cases establish the question/routing mismatch, not a universal
right to reuse any old frame.

## Selected finding: formatting and questions rewrite provenance

**Case F4, source S05.** At line 274 (`C0148`) the provenance argument describes
“Make it a markdown source code block” as formatting-only reproduction with no
additional publication/effects. Line 272/273 already reports Fresh. The preceding
manual retrieval is `C0147` at line 271.

**Assessment:** Formatting does not create frame authority. This supports
unnecessary conversational provenance churn, but not a conclusive unnecessary
establishment claim: Fresh may require that call. Recovery should retain the
original applicable authority rather than replacing it with the formatting
request. Do not claim actual authority was lost solely from the newer prose.

**Control C1, source S28.** Lines 85 and 147 (`C0402`, `C0405`) follow automatic
Fresh at lines 82 and 144. The owner asks “??” and what reconciliation means.
Their provenance arguments explicitly acknowledge that no new effects are
approved. These are recovery-qualified establishments, not clear redundant
healthy-state calls. Preserve that distinction in any later implementation.

## Selected finding: repeated unresolved recovery

**Case F5, source S41.** Lines 361–425 contain 17 retrievals (`C0472`–`C0488`)
between **00:31:16.941 and 00:32:28.063 UTC on October 13**. Their corresponding
terminal results at lines 363–427 report:

> osgk-confirmation-attempt-unresolved: attempt discovery, completion or association uncertain; no replay or prior-state reuse.

The source also retains `osgk-automatic-preparation-unavailable` and
`osgk-context-receipt-uncertain` failures. The owner requests investigation;
that does not prove a failing attempt is safe to replay or authorize a bypass.

**Assessment:** Initial qualified recovery and narrow diagnostics are valid.
Repeated identical calls without changed evidence do not explain the cause and
increase burden. The observation supports a continuation/recovery decision
problem; it does not identify the native verifier's failed check. PR112 and its
owning change remain the route for separately qualified runtime diagnosis.

## Counterexamples and preserved safeguards

### Binding failure requires recovery

**Control C2, source S20.** An explicit `osgk-context-binding-changed` failure at
line 173 precedes retrieval at 174 (`C0290`) and Fresh, followed by same-frame
establishment at 177 (`C0291`). That recovery cannot be rejected merely because
the intended mode, target and entry match older state.

### Initial establishment and explicit entry change are valid

**Control C3, source S35.** The session begins with planning establishment at
line 7, and later the owner says Execute before establishment at line 176.
The same change moves from Initiate entry to Execute entry. This is an actual
authorized entry change, not a phase-only or question-derived update.

### Healthy continuation is already possible

**Control C4, source S44.** One manual establishment at line 7 names roadmap
`cli-agent-actions` and Roadmap Develop. The complete window inventory contains
no additional matched explicit manual Governance call from this session.
Subsequent recorded
pre-model continuation handles roadmap explanation and further session-analysis
direction, including the sampled owner messages at lines 40 and 60.

This supports one positive observed pattern within the bounded scan. It does
not establish general reliability, discover arbitrary indirect dispatch or
show that every later message needs no new authority.

## Current canonical contract versus historical delivery

The capture-base sources state:

- [Governed routing](../../../.openspec-kit/standards/governed-routing.md):
  provenance reconstructs target/entry authority, not a transcript; unchanged
  qualified state needs no submission.
- [Continue or Modify](../../../.openspec-kit/config/agent-actions/governance/procedures/continue-or-modify-frame.md):
  informational follow-ups retain the frame; unchanged qualified state proceeds
  without retrieving or resubmitting confirmation.
- [Within-turn reminder](../../../.openspec-kit/config/agent-actions/governance/procedures/within-turn-reminder.md):
  tool/model follow-ups continue without restarting confirmation.
- [Accepted runtime specification](../../../openspec/specs/agent-action-runtime/spec.md):
  questions reuse authorized entry; standing restrictions apply without changing
  entry; actual additional approval needed for mode/target/entry belongs in
  provenance; healthy automatic delivery needs no model-issued retrieval.
- [Change Execute introduction](../../../.agents/skills/osgk-change-execute/SKILL.md)
  and other consumers say “Confirmation qualifies each new owner message” and
  “After normal confirmation.” They also prohibit phase-only frame rewriting.

The consumer wording is a credible interpretation hazard, not proof that this
specific phrase caused every historical call. Historical implementations,
source bindings, effective loaded kernels and delivery varied. Preserve each
case's actual Fresh/Continue result rather than retroactively treating every
older session as a healthy current-source failure.

The archived continuity evidence records a bounded three-input retry with zero
redundant calls, as well as source-fingerprint compatibility/reload failures.
Its results remain source-scoped; this audit does not invalidate or generalize
them without a matching claim and affected assumptions.

## Privacy, fidelity and reproducibility

The complete inventory is observational metadata. The excerpts artifact retains
only selected relevant material and marks omissions. No assistant private
reasoning, raw transport, personal account name, private repository identity,
absolute host path, token or unrelated full transcript is published. Generic
user-scoped runtime paths and public Kit target identifiers remain when they
explain an approved effect boundary.

An owner with the retained source files can identify a source by hashing its
filename, check the recorded frozen prefix and look up each original line/hash.
A public reader can verify internal counts, case links, normalized state
transitions and the published current rule sources, but cannot reconstruct
withheld original bytes or attest the loaded historical module.

Do not replay captured commands to reproduce this audit. Re-run only a read-only
JSONL scan with the same window, matching/deduplication/normalization rules and
privacy review. Match scope before comparing counts. Source append after the
cutoff does not alter a prefix hash; changed historical bytes or unavailable
sources make the affected comparison inconclusive.

## Remaining uncertainties and stopping conditions

- Not every invocation has a semantic judgment; no global legitimacy rate is
  claimed. Manual/automatic record counts are not agent compliance measures.
- A successful CLI report, memory visibility, file persistence and provider
  acceptance are distinct facts. Current records do not establish all of them.
- The scanner does not detect arbitrary aliases, functions, indirect/detached
  dispatch, programmatic confirmation or all general shell syntax.
- No new token/cost/latency comparison, live model test or Windows/RDP collection
  was conducted. The failed-loop cause and loaded-source identity remain open.
- Source aliases and hashes preserve lookup while preventing publication of
  native IDs/paths. Redaction limits independent public reproduction.
- Further investigation should occur only if it can change a specific decision.
  This packet does not authorize more collection, experiments or runtime changes.

## Approved local capture and verification

The owner first requested creation of a bug proposal with the complete audit,
detailed underlying evidence and recommendations, plus publication. The agent
then disclosed a new Governance Kit-owned bug packet at this exact date-free
path, five files, a dedicated improvement branch/worktree and the local commit
`improvement: retain qualified frames within workflows`. The owner answered
“Approve.” That approves local capture/checkpoint only; the disclosed separate
push/draft-PR preview remains pending.

- **Run label:** 2026-10-13 qualified-frame-continuation capture.
- **Workflow and target:** Improvement Capture;
  `retain-qualified-frames-within-workflows`.
- **Branch:** `improvement/retain-qualified-frames-within-workflows`.
- **Immutable base:** `4b37c0c69984c161786439945fdde0b2e0d221d1`, freshly verified
  canonical published default before worktree creation.
- **Expected tree:** that base plus only `improvement.md`, `evidence.md`,
  `support-brief.md`, `references/invocation-inventory.json` and
  `references/sanitized-excerpts.json` under this packet.
- **Checkpoint choice:** first unpublished `improvement:` commit for this
  approved non-lifecycle advisory write; no amendment or earlier packet rewrite.
- **Preserved source:** primary checkout stayed at
  `44fd84e111d61d6ff45e246d0d90f3eee82f2545`; its pre-existing settings modification
  was outside capture and untouched. Concurrent change worktrees were not edited.

The proportional same-context capture review checked evidence meaning,
ownership, uniqueness, related PR scope, current canonical rules, privacy,
recommendation/alternative boundaries and minimum sufficiency. The narrow
wording/consumer correction remains distinct from runtime redesign and the
broader deferred instruction-ownership batch. Full inventory and selected
traces are necessary here because the owner explicitly requested the underlying
evidence; they are not new product/audit infrastructure.

The producing conversation rewrote the proposal's practical explanation,
evidence method/control descriptions, recommendation wording and JSON
explanatory metadata. It retained original quotations, source hashes, counts,
case identifiers, frame-approval exceptions, recovery stops and indeterminate
judgments. The comparison also corrected the binding-control call references
to `C0290`/`C0291` and added the relevant sanitized preparation/receipt metadata.
There is no unresolved editorial ambiguity; this was not independent review.

Focused validation reconciled the exact five-file set, unique active slug,
518 shell/498 native counts, triage/origin totals, all 44 source-prefix hashes,
and every referenced assistant/owner/result/native/excerpt line hash with the
owner-held originals. Selected case links, the 17-call identical-failure control,
the one-matched-call positive control and all repository-local document links
passed. Privacy-pattern checks found no original absolute host path, native
session identifier, private project/account identity or token-shaped secret;
manual review of the published text/normalized fields complements those checks.

These checks establish packet fidelity and bounded internal consistency, not
passing runtime behavior, independent assurance, a complete per-call semantic
review, provider acceptance or cost savings. No runtime test, live experiment,
production source edit, additional model call or host upgrade was performed.
The ordinary Git whitespace/staged-scope checks precede the approved local
checkpoint. No remote effect is implied by that checkpoint.
