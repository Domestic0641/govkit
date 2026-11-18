# Confirmed meaning: build-ledger-layer (roadmap action-framework item C2)

This file keeps the protected planning meaning the owner confirmed, copied
from the planner session that presented it, and the owner's later answers on
models. It is a support record of the change. It grants nothing beyond what
the owner said.

## Where it comes from

- Planner session: Paseo agent `26fdb52c` (Pi session
  `01a1eca4-9a47-710f-8e60-2e6c1bc0f38d`), file
  `~/.pi/agent/sessions/--home-ubuntu-Dev-openspec-governance-kit--/2026-11-18T03-12-52-808Z_01a1eca4-9a47-710f-8e60-2e6c1bc0f38d.jsonl`.
- Launch approval for that session (row 9): "1a C2", initiate roadmap
  action-framework item C2 as new change `build-ledger-layer`, alongside
  item P, aligning with P or planning a bounded update if C2 lands first;
  publication policy balanced.
- The preview below is row 94. The owner's reply, row 96 (2026-11-18):
  "Approve and what model selections are recommended ." This confirmed the
  meaning and decisions 1 to 4 as recommended.
- Models: rows 112 to 124. The owner's words, row 114: "Induisant use
  sonnet medium for execution with a strong revriwr , woukd sue / Opus low
  if necessary but why". Row 118: "Appprve", which approved the revised
  models in row 116 and the launch of this planning session.

## Models the owner accepted

All through `claude-bridge`:

| Step | Model |
|---|---|
| Planning | Opus 5.5, medium |
| Plan Review | Opus 5.5, high, fresh session |
| Execution | Sonnet 5.5, medium. Switch to Opus 5.5 low if Sonnet fails the same proof twice, or if Change Review finds procedure problems rather than code bugs. |
| Change Review | Opus 5.5, high, fresh session |

`model-roles.yaml` in this folder carries these pairs for this change's
launches. The row 94 preview below still names execution at Opus 5.5
medium; the owner's later approval (rows 114 to 118) replaced it.

## The preview as confirmed (row 94)

### Proposed meaning for change `build-ledger-layer` (roadmap item C2)

**Problem.** The v2 design says that commands write and read every record: idea and change ledgers, the idea artifact, research and follow-ups. But nothing can do that yet. Today an agent would have to write record headers by hand, number entries itself and work out statuses by reading files. C3's action commands can't be built until this layer exists.

**What this change builds.** It's v2 tooling only, under `openspec-kit2/bin/`. It uses Node's built-in modules only, like C1.

1. **Record writer and reader.** The writer writes the `key: value` header (number or version, kind, record, target, action, route, date, session, source, purpose, authority, base, summary, then the entry's properties). It numbers ledger entries in order, increments the version of update-mode entries and pre-fills the template's headings, so the agent writes only the bodies. This is the input from B1 and C1, and I recommend adopting it. The reader parses each entry back into its header fields and body. It refuses a duplicate header key or a property the catalogue doesn't declare.
2. **Derived state.** It derives idea state and change state, and sequence item status (not started, underway, delivered, dropped). The rules come only from what the adopted text states: disposition entries, origin and completion entries, and the sequence entry's `dropped` line. Where the text doesn't settle a case, the gap is written up as a follow-up rather than a state invented here.
3. **`sequence-status`.** This is the helper that open item 34 makes a condition of deriving status. It prints each item with its status, the change behind it and the commit it read.
4. **The grouped view.** It shows an entry with the reviews, dispositions and supersessions under it, using `of:` and `task` (open items 7 and 8).
5. **Git storage.** This follows your option 3 and P's confirmed conditions:
   - Commits to `ideas` use B3's plumbing method, with no checkout. The old-tip guard refuses the commit if `ideas` moved since it was read, and the commit then retries.
   - Publishing `ideas` (the part of H14 that follow-ups need) also retries when a push is rejected.
   - The reader reads records on `change/*` branches, local and published, without a checkout.
6. **`follow-up` helper.** It has the five verbs (`add`, `list` with its five filters, `point`, `done`, `drop`). Drafts are files in the working tree's ignored `follow-ups/` folder. `list` shows the committed `ideas` tip plus any drafts not yet committed.
7. **The parts W1 defines.** These are the ledger query (H9), the chain reader (H17), and the facts whose source is a ledger or the follow-up list. They are built once W1's definitions are adopted (see decision 1).

**Not included.**
- v1 is unchanged: no `./osgk`, `.openspec-kit/`, `tests/` or release-payload changes. Wiring these helpers into `osgk <name>` belongs to C3's command skeleton.
- No action commands.
- Creating the archive ref for a withdrawn change, and the `.gitignore` entry on the default branch, belong to the routes that build them (C3/C6).
- How `change.complete` settles follow-ups is C6's work, and a planner session started from a follow-up is R2's.
- No roadmap writes.

### Decisions I need from you

1. **The parts W1 defines (H9, H17 and the ledger and follow-up facts).**
   - **Recommended:** keep them in this change, as the roadmap places them. Execution builds everything else first. These tasks then stop at a recorded blocker until W1 is adopted. A Change Update then writes them from W1's definitions, and the change completes only after that. This delays nothing: C3 needs W2, and W2 needs W1, anyway. The cost is that C2's branch stays open for a while.
   - *Alternative:* a separate roadmap update moves them to a later item, so C2 can complete sooner. That is a strategy change, made through Roadmap Develop, not here.
2. **Alignment with P.** I recommend building to option 3 now. Almost all of the layer works under either placement. The one addition is reading `change/*` branches, which is harmless under the current text. If P's adopted text ends up differing, a bounded update reconciles it, as the roadmap allows.
3. **The duplicate `kind` key (B1's hazard).** The research report entry has the header `kind: report` and also a `kind: answered | supplied` property, so a mechanical reader can't tell them apart. I recommend renaming the property to `basis` in `framework.md`'s research item, `templates/research/report.md` and its examples. That is a small design-text edit made inside this change. Without it, the report template can't round-trip. P and W1 edit other sections of the file, so the risk of conflicting edits is low.
4. **"A real sequence" for the `sequence-status` proof.** I recommend replaying this roadmap's own items (action-framework) as a v2 sequence entry in a scratch clone. Origin and completion entries for the done items would be taken from their archived changes.

### How the plan was sized

- **Smallest complete result:** the roadmap's C2 outcome list, built as library modules with thin command-line wrappers and one check script. There is no database, index or second machine-readable copy; the design rules those out.
- **Kept, and why:**
  - The plumbing commits with the guard and retry, because agents commit to `ideas` concurrently, and B3 proved the method works.
  - Reading `change/*` branches, because it's a condition of your option 3.
  - The `kind` rename, because without it the round-trip proof can't pass.
- **Removed or routed elsewhere:** the archive ref, `osgk` wiring, `.gitignore` and settling follow-ups, as listed above.

### Evidence and acceptance

These are the roadmap's proofs, run with a new `openspec-kit2/bin/check-records.mjs` in temporary Git repositories and a scratch clone:
- every template's entries are written and read back mechanically;
- `sequence-status` shows derived statuses for the replayed sequence;
- the grouped view works on the example runs;
- the reader finds a record on an unmerged change branch without a checkout;
- a guarded commit to `ideas` succeeds on retry after the tip moved, and a publish succeeds after a rejected push (against a local bare repository; nothing is pushed to a real remote);
- a follow-up is written from a checkout on another branch and then listed;
- once W1 is adopted, the ledger query reports the review rounds so far and whether a review entry exists for a baseline;
- `check-framework` stays at 0, and `check-server` reports 0 problems.

**Specs:** I'll mark `skip_specs: true`, because `openspec-kit2/` is non-normative and outside the payload. No live agent-behaviour checks apply: no agent instructions change apart from the property name.

### Practical points

- **Base.** The branch will start from local `main@001383614`, which is `origin/main` plus your one unpublished docs commit. That commit has to be published before C2 can integrate. That decision comes later and is yours.
- **Publication policy:** `balanced`, already recorded.
- **Models** (all through `claude-bridge`): planner Opus 5.5 medium; Plan Review Opus 5.5 high in a fresh session; execution Opus 5.5 medium; Change Review Opus 5.5 high in a fresh session.

### Authority block of the preview

- **Scope:** the first complete plan for C2, as described above, with decisions 1–4 as recommended or as you change them.
- **Authority:** your confirmation of this meaning. It also approves Change Execute once Plan Review finds the plan stable, unless you say "plan only".
- **Intended mutation surfaces:** branch `change/build-ledger-layer` and its Paseo worktree; `openspec/changes/build-ledger-layer/**`; during execution, `openspec-kit2/bin/**` (new modules and `check-records.mjs`), `openspec-kit2/README.md`, and the `basis` rename in `openspec-kit2/framework.md` (research item only), `templates/research/report.md` and its examples; temporary scratch repositories outside the checkout.
- **Excluded authority:** roadmap writes; v1 kit or payload changes; pushing or publishing anything; acceptance, completion, archive or integration; any Windows host.
- **Requested sequence:** the workspace helper creates the branch and worktree from `main@001383614`. A continuation session (Opus 5.5 medium) then scaffolds the change, writes the plan with the `openspec-propose` cadence, checkpoints it and hands it to Plan Review. Execution follows when the plan is stable.

## Owner answers at Plan Review round 1 (2026-11-18)

Recorded in `plan-review.md`, round 1, "Owner decision".

- After an explanation of `kind` and `basis` and three options (keep the
  property renamed to `basis`; drop it and infer it from `outcome`; split
  the report into two entry kinds), the owner chose "Ok option 1": decision
  3 stands as confirmed.
- RF3: asked whether to widen the rename to the two phrases of F that name
  the value as a `kind` (line 288, `idea.intent` › `record-evidence`; line
  431, `research.execute`'s return) or record them as a gap, with widening
  recommended, the owner answered "Ok". The approved mutation surface
  "framework.md (research item only)" becomes "framework.md (research item,
  plus these two phrases)". Nothing else in the authority block changes.

## Owner answer at Plan Review round 3 (2026-11-18)

Recorded in `plan-review.md`, round 3, items E3 and E4.

- **Question.** "Do you approve A and B as recommended, along with running
  the corrected plan?"
  - **A:** derive a `withdrawn` change state from P's branch
    `archive/change/<name>`, and treat its open follow-ups as orphaned
    (gap G4).
  - **B:** find uncommitted idea and follow-up drafts in every registered
    worktree of the repository, through a new `record.mjs drafts`,
    `follow-up list` and `sequence-status`. This is gap G10 and the
    roadmap's proof line from `42d0bb2cb`. The question showed the simpler
    option of the primary and current checkouts only, and why it was not
    recommended.
- **Answer.** The owner answered "Approve".
- **Effect on the authority block.** It adds Automated Evidence 10 and
  the read-only reading of the registered worktrees' draft folders. The
  approved mutation surfaces do not change: the new code is under
  `openspec-kit2/bin/**`, and `README.md` and this change folder were
  already approved. The approval also covers Change Execute once Plan
  Review finds the corrected plan stable.
- **Merge of `origin/main` (task 10.1).** It falls under the operations
  standard and Plan Review's correction authority, not this answer. It
  adds no edit surface.

## Owner answer at Plan Review round 6 (2026-11-18)

Recorded in `plan-review.md`, round 6, question Q6-1.

- **Question.** After W1 was adopted, should this change edit F for the
  commands it builds? The question was asked twice, the second time in
  plain words at the owner's request. Three options were offered:
  - **Option 1 (recommended):**
    - (a) each of the six commands prints, at use, the part of its
      Definition that a card does not show;
    - (b) their "Not built yet" paragraphs are removed from F;
    - (c) the two sentences of F's `follow-up` that leave draft reading
      to A1d are replaced with the method this change built, closing
      G13.
  - **Option 2:** (a) and (b) only.
  - **Option 3:** (a) only, with F left untouched.
- **Answer.** The owner answered "1".
- **Effect on the authority block.** The approved mutation surface
  "framework.md (research item, plus these two phrases)" also covers the
  Definition and Kit source of six F commands: `record-header`,
  `sequence-status`, `follow-up`, `ledger-query`, `chain-reader` and
  `idea-state`. Design D10 gives the exact edits. The non-goal "any edit
  to adopted text other than the `basis` rename" is narrowed to match.
  Nothing else in the authority block changes. The approval of the
  meaning still covers Change Execute once Plan Review finds the corrected
  plan stable.
