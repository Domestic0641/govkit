# Adopt the planning, frame and change drafts

## Why

The conversion roadmap's item A4a makes `openspec-kit2/framework.md` the one
design text for the planning, frame and change workflows. The drafts for
those workflows are reviewed and checked, but they sit beside
`framework.md` in the conversion workspace, so the runtime items C1 and C3
have no single text to build from. Several decided points also still lack
schema wording. This change adopts the drafts, writes that wording, and
retires the drafts to history.

## What Changes

The governing text is `drafts/settled-realization.md` (SR) in this change.
W is `roadmaps/action-framework-conversion/workspace/`; K is `openspec-kit2/`.

- **Adoption (SR §9).** A script in this change, `tools/assemble.mjs`,
  copies every draft item verbatim into `K/framework.md`:
  - the 32 rules of `W/drafts/rules.md`, with Intent and Statement style;
  - the facts, the 20 commands, the profiles and the seven preamble topics;
  - the five planning actions and `change.write`;
  - the `idea`, `research`, `idea-ledger`, `change-ledger` and `change`
    Information items.
  The `routing.*` rules and `work.delegation` stay as they are (A6 and A1
  own them). Ten rules whose `framework.md` text is marked `owner` are
  replaced by merged drafts marked `draft`, because the agent merged kit
  text into them: `planning.protected-meaning`,
  `planning.minimum-sufficiency`, `planning.unique-meaning`,
  `planning.compose-existing`, `research.sources-and-depth`,
  `recovery.bounded`, `owner.requests`, `docs.one-owner`, `docs.quality`
  and `docs.agent-instructions` (design D2). The review, execute and complete actions keep their current
  cards (A1, A4b).
- **Retired names fixed first (SR §1).** Frame G62 and planning Part A G17
  and G21 stop naming retired steps and actions (audit-rerun PA35).
- **Schema wording (SR §3 to §8), written in one Fable 5.1 sitting:**
  1. an invariant that a route's `Command` names a catalogued route command,
     and what `when:` on Records is (HANDOFF §c items 23, 24, 27; audit PA10);
  2. a step stops for the owner only where its `Stop` field permits
     (item 42). Elsewhere, a needed owner decision or direction is a
     blocker (owner, after Change Review; SR §13). The `blocked` route
     carries it to `review.dispose`, which
     does not stop for it but routes it to the earliest action whose
     approval stop can ask it, upstream when it bears on protected meaning.
     That stop asks it even when the approval is otherwise unchanged, the
     one exception to "an approval stop is not re-asked when unchanged"
     (schema §6b, `open-items`). A worker returns the need to its caller.
     Schema §4 states the rule; `blocked-route`, `findings-route`,
     `owner.continue-or-stop` and `recovery.bounded` are reconciled with
     it;
  3. declarations for what the adopted rules name and nothing declares, as
     Write rules on the `change-ledger` and `research` items: the evidence
     result vocabulary, the origin entry's planning-only exception, the
     experiment gate record, a source's date or version and the exploratory
     or confirmatory label (item 14, the shared-rule part);
  4. the schema's draft wording marked adopted, and the §11 points now
     closed cleared (item 27);
  5. the Context contingency form that names the routed entry in either
     ledger (left to A4a by A3, PA20); `idea.intent`'s field keeps the
     one-record form the parser reads, and its Notes say the parser follows
     in C1;
  6. the single change route's writes when a correction leaves one item and
     the sequence entry is replaced: the route's own write on `idea`
     (left to A4a by A3).
- **One template fix (SR §2).** The `change › drafts` entry loses a Template
  value that names no template, so the framework server reports 0 problems.
- **Drafts retired (SR §10).** The four drafts and their mapping files move
  to `W/history/adopted-drafts/`. The workspace and `openspec-kit2` READMEs
  say so, and three requirement lines in
  `K/docs/infrastructure-requirements.md` that name a draft as a preamble
  topic's home point to `framework.md` instead.
- **Records (SR §10.1, §11).** One A4a line in each of the four mapping
  files; HANDOFF §a, §b and §c marks and a STATUS section
  record the adoption. The sitting's open points become HANDOFF §c item 43,
  each with the roadmap item that takes it (A1a, A1b, C1, A4b).

## Origin

Roadmap `action-framework-conversion` item A4a ("Adopt the planning, frame
and change drafts"). The owner said "Ok start it" in planner session
`01a19f53-23b1-733d-8ee3-2be6975c4cc2`, approved the model strategy and an
unattended run ("I approve this and I'd like you to please move through the
sessions yourself orchestrating and passing off to the next agent without
my intervention"), restated item 2 ("a non blocking stop is only possible
when the action itself requires or allows user input"), and confirmed the
plan meaning with "Approve" (2026-11-03).

The adopted improvement
[documentation family authoring in planning](../../../../improvements/archive/2026-10-28-documentation-family-authoring-in-planning/disposition.md)
lands here through the drafts: its rules (`docs.one-owner`, `docs.quality`,
`docs.agent-instructions`) and `change.write`'s `plan-documentation` step
with the `change › drafts` entry. Its tasks-template part lands as the
documentation duties of `change.write`'s `plan-documentation` and
`write-specs-and-tasks` steps; no tasks template exists under
`K/templates/`, so one is recorded for C1's template work (HANDOFF item 43).
Its enforcement criteria are A1a's and A1b's.

Items 5 and 6 above were not among the four wording items the owner
confirmed with "Approve". Their authority is the roadmap's A4a outcome
("the schema wording that decided items still lack") and A3's accepted
design D4, which assigned both to A4a; item 6 realizes the owner's A3
decision on a correction that leaves one item. The Fable threshold is a
stop rule for model use, not authority. Leaving them out would adopt Notes
that point to A4a for wording it never wrote. Human Acceptance 1 names them
for the owner's acceptance.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`. `openspec-kit2/` and the workspace are
non-normative and govern nothing, so every accepted behaviour contract is
preserved. No delta files are created.

## Boundaries and non-goals

- Write only:
  - `K/framework.md` and `K/schema/action-schema.md`;
  - `K/README.md` (the `/drafts` bullet) and
    `K/docs/infrastructure-requirements.md` (three pointers, SR §10.5);
  - `W/drafts/` (SR §2 to §8 edits before assembly, then the move);
  - `W/history/adopted-drafts/` (the moved files and a README);
  - `W/conversion/planning/distillation.md` and
    `W/conversion/frame/distillation.md` (SR §1 only);
  - `W/README.md`, `W/HANDOFF.md`, `W/STATUS.md`;
  - this change folder.
- Do not touch:
  - parser, checker or server code (`K/bin/`, `W/bin/`), which is C1's;
  - `K/templates/`, unless an SR section names a template file;
  - the review, execute and complete cards in `framework.md` (A1, A4b);
  - routing (A6);
  - the roadmap files;
  - the distributed kit (`.openspec-kit/`, `.agents/`);
  - any Windows host.
- No new design beyond SR §3 to §8. Anything SR cannot place exactly goes
  back to the planner through Change Update.

## Impact

Only `openspec-kit2/`, the conversion workspace and this change folder are
affected. No agent behaviour changes, because no installed agent reads
these files. After integration, the owner's framework site shows the
adopted framework.

## Evidence and Acceptance Plan

Results go in `evidence.md`, and command outputs under `evidence/`. The
before-counts were taken at base `f5900359` (design D6). No change in agent
behaviour is expected and no live check is planned.

### Automated Evidence

#### Automated Evidence 1: The framework text checks clean

- **Check:** from `K/`, run the `framework.mjs` `check()` on
  `framework.md`, and `node bin/check-server.mjs`, which also prints the
  problems `/api/data` and `/api/drafts` report.
- **Expected result:** `check()` reports 0 problems; `check-server` reports
  0 problems; its `/api/data` line reports 0 problems and its `/api/drafts`
  line 0 actions and 0 problems (1 problem at base, the Template value SR §2
  removes).

#### Automated Evidence 2: Every draft item was adopted, verbatim

- **Check:** T's report (`evidence/assembly.txt`), and a script that, for
  every `##` item in the four drafts as they stood just before assembly,
  finds the same text once in `framework.md` (allowing only the pointer
  rewrite of SR §9).
- **Expected result:** every item is found once; T reported no errors; the
  report lists which `framework.md` item each draft item went to.
- **After the SR §12 corrections:** the check runs again with SR §12.1 and
  §12.3 applied to a scratch copy of the drafts in
  `W/history/adopted-drafts/`. The same result is expected, and the only
  items whose text changed are `owner.continue-or-stop` and
  `change.propose`.

#### Automated Evidence 3: The mapping checkers are no worse

- **Check:** from W, `node bin/check-mapping.mjs <ledger>` and `--strict`,
  for planning, frame and change, before (drafts present) and after
  (drafts retired, so the checker reads `framework.md`).
- **Expected result:** each after problem count is no higher than design
  D6's before count; every changed warning count is named and explained by
  an SR item in `evidence.md`. The after run skips the checker's
  drafts-only checks (design D3), so the run with the drafts still in place
  (task 2.4), after every SR edit, is the traceability proof of the adopted
  text; `evidence.md` says so.

#### Automated Evidence 4: The settled text landed

- **Check:**
  - each SR NEW string by `grep -cF` in its target, multi-line blocks by
    their first line;
  - each REPLACEd OLD string returns 0;
  - `grep -c "review\.sequence" ` on the G17 and G21 surviving statements
    (lines beginning `**Surviving statement.**` under those headings) is 0;
  - `grep -c "review-chain\`'s\|\`review-plan\` leave"` on
    `W/conversion/frame/distillation.md` is 0;
  - `grep -n "A4a's\|for A4a" K/framework.md K/schema/action-schema.md`
    returns nothing;
  - `grep -c "an action without a route asks the owner\|is a stop in the action, not the blocked route\|distinct from a stop, where one named" K/framework.md`
    is 0;
  - `grep -c "drafts/change.md\|drafts/frame.md" K/docs/infrastructure-requirements.md`
    is 0;
  - no escaped backtick was inserted: `grep -c '\\`'` is 1 on
    `K/schema/action-schema.md` (as at base) and 0 on `K/framework.md`, the
    two distillations, `W/HANDOFF.md`, `W/STATUS.md`, both READMEs,
    `K/docs/infrastructure-requirements.md` and the moved files in
    `W/history/adopted-drafts/`.
- **Expected result:** every count as stated; each exception returned to
  the planner.

#### Automated Evidence 5: Boundaries held and validation passes

- **Check:** `git diff --name-only $(git merge-base HEAD main)`;
  `openspec validate adopt-planning-frame-change-drafts --strict`; the
  staged whitespace check against the base.
- **Expected result:** only paths under Boundaries appear, validation
  passes, and the whitespace check exits 0.

### Human Acceptance

#### Human Acceptance 1: The new wording says what was decided

- **Observation or decision:** read SR §3 to §8 as landed in
  `action-schema.md` and `framework.md`, including items 5 and 6, and
  decide that each says what the owner decided, no more and no less. Three
  points need the owner's explicit yes:
  - item 2: `review.dispose` routes an owner need to the earliest approval
    stop that can ask it and gets no stop of its own for it
    (`wording-sitting.md` gives the reasoning), and that stop asks even
    when the approval is otherwise unchanged, a narrowing of AU2 ("not
    re-asked when unchanged"). Also under item 2: the need is a blocker on
    the `blocked` route (SR §13, the owner's direction after Change Review
    round 2); and a step that develops
    content with the owner in conversation asks within that work, which is
    not a stop (SR §12.2);
  - items 5 and 6, written on the authority named in Origin;
  - the ten rules that change from `owner` to `draft` (What Changes): accept
    the merged wording as it is, or name the rules to restore as `owner`
    in a later change. This
  is the owner's approval of the Fable wording (audit PA10: the owner, or
  Fable with the owner's leave, writes it).
- **Expected result:** the owner accepts, or names corrections.
- **Timing:** After independent review.

#### Human Acceptance 2: Spot-check of the front end

- **Observation or decision:** open the framework site's `/` and `/drafts`
  views and spot-check a few adopted items (a rule, a command, a preamble
  topic, `idea.intent`).
- **Expected result:** the adopted items show; `/drafts` works and lists
  no conversion drafts, only the templates.
- **Timing:** After independent review; the public site shows the change
  only after integration, so a local server run serves before then.

### Pending real-use proof

The roadmap's real-use proof, C1's renderer rendering `idea.intent` from
the adopted text and reproducing B1's card, is C1's. This change records it
as pending.
