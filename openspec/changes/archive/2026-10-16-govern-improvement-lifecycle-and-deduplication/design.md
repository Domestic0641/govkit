# Design

## Context

See [proposal.md](proposal.md#why) for motivation. Today the shared
[improvement standard](../../../../.openspec-kit/standards/improvement-proposals.md)
tells planning to inspect only "linked or clearly relevant" packets, tells
Capture to *recommend* an enhancement for an overlapping packet, and archives a
packet only on a separate owner adoption decision. An enhancement is a new
commit but has no rule about reconciling old content. Integration, the
isolated improvement branch and cleanup are already delivered by item 1 and
are not touched.

The change is instruction-only. All behavior lives in Markdown owned by the
Kit: one standard, three skills, one owner guide and one template.

## Goals / Non-Goals

**Goals:** put the scan, overlap, full-reconciliation and used-packet
disposition rules in one canonical owner, and give each consuming skill only
its timing, its record location and its stops.

**Non-goals:** no classifier, script, checker, command, schema or test
harness; no change to the integration or cleanup sequence; no change to
packet identity, privacy or archive-path rules; no cleanup of existing packets.

## Decisions

### 1. The improvement standard owns every new rule

Alternatives: putting the rules in each skill (rejected: three copies drift)
or in Operations (rejected: Operations owns Git sequences, not packet meaning).
The standard already owns relevance and disposition for all three consumers.

Settled edits to `.openspec-kit/standards/improvement-proposals.md`:

- **`## Inspect relevant proposals and roadmaps`** is rewritten:
  1. Scan the title and summary (opening paragraph) of *every* active packet
     in both class directories, plus active roadmap items and active changes.
  2. Read in full only packets whose meaning plausibly overlaps.
  3. Decide by meaning, not by name: *overlaps* (same problem or outcome, or
     one would materially strengthen the other), *related but separate*, or
     *unrelated*. This is agent judgment; no similarity classifier is used.
  4. Record the compared candidates and the reason for each conclusion
     (Capture: in the packet's `Related proposals and roadmap fit` section;
     planning: see Decision 3).
  5. For Capture, overlap means enhance the existing packet under the new
     reconciliation section; creating a competing packet is not an option.
     Unclear overlap stops for an owner decision with the record above and no
     write. An overlap with an active roadmap item or change is reported for
     Roadmap Develop or that change, not captured as a competitor.
     When the observation clearly overlaps more than one owner and those
     routes conflict, name each part and its owner, recommend one route
     (split, consolidate, or one owner) with reasons and the main
     alternative, and stop for the owner or Roadmap Develop; write nothing.
     An unclear-overlap stop, and the roadmap-fit stop below, include a
     recommended route when the evidence supports one.
  6. The existing bounded portfolio-request and roadmap-fit paragraphs stay.
- **New `## Reconcile an enhanced or partly used packet`**, placed after
  `## Inspect relevant proposals and roadmaps`. One procedure for both cases:
  1. Re-read the whole packet (`improvement.md` and any `evidence.md` or
     `support-brief.md`) against the current repository.
  2. For each claim, evidence item, option and recommendation: keep if still
     true, correct if changed, remove if obsolete or delivered elsewhere.
  3. Integrate new substance into the existing sections where it belongs;
     never append it as a separate dated or "update" section.
  4. For a partly used packet, add or update the template's `Taken on
     elsewhere` section listing each roadmap item (linked by its roadmap
     anchor) or change (named by its change identity, not a bare
     `openspec/changes/<name>/` path, which moves at archive) and what it
     took on; the rest of the packet describes only what remains.
  6. Apply the standard's existing privacy, written-versus-approved fidelity
     and meaning-change stop rules to the rewrite by linking to them.
  5. Keep the active slug and path. The result must read as one current
     proposal.
- **`## Adopt or disposition a packet intact`** gains a lead subsection
  **`### Disposition packets used in planning`**:
  - Fully used → the existing intact archive, `disposition.md`, plan link
    and exact-source closure rules, unchanged.
  - Partly used → stays active and is reconciled by the section above.
  - Related, deferred or unrelated → unchanged.
  - The confirmed protected plan names each used packet and its intended
    result; that confirmation is the authority. A packet whose use was not in
    the confirmation returns to confirmation first.
  - For each partly used packet the confirmation preview summarizes what is
    taken on, removed and corrected.
  - The effect rides on the planning workflow's own checkpoint.
  - Before the planning work integrates, compare each used packet on the
    default branch with the planning base; if it changed, stop and reconcile
    again. No tooling is added.
- **`## Preserve advisory state and non-promotion`**: change "Adoption
  requires the owning roadmap or change workflow and its exact authority" to
  say the owning workflow's confirmed plan supplies that authority for packets
  it names.
- **`## Consumer responsibilities`**: update the three bullets. Remove
  "Roadmap-linked adoption remains with Roadmap Develop" from Change Initiate;
  replace with "dispositions packets its change plan uses; strategy-level
  substance routes to Roadmap Develop".
- **`## Validate the result`**: add for a reconciled packet: no appended
  update section, a `Taken on elsewhere` entry with working links when partly
  used, and unchanged unrelated packets.

### 2. Consumers keep only timing, record location and stops

- **`osgk-improvement-capture` §4** (`Check related proposals and roadmap
  fit`): replace "Recommend enhancing a duplicate or materially reinforced
  packet instead of creating a competitor" with: on overlap, propose a fully
  reconciling enhancement under the standard; on unclear or split-ownership
  overlap, stop for the owner with the standard's recommended route. §7 confirmation already states "creates or enhances"; add that an
  enhancement preview summarizes what is corrected or removed. §8 fidelity
  checks the reconciliation result.
- **`osgk-roadmap-develop` step 4**: replace "Inspect and compare only linked
  or clearly relevant packets" with the standard's full scan; the protected
  roadmap preview names each used packet and its intended result; the
  roadmap checkpoint carries the archive or the reconciled remainder; the
  scan record goes in `review.md`. "adoption remains an owner decision"
  becomes "the roadmap confirmation decides adoption for the packets it
  names". The step's enumerated packet effects add the rewritten remainder
  path of a partly used packet. Existing unique-source, destination and
  source-removal checks stay.
- **`osgk-change-initiate`**, `Develop the intended planning meaning` step 1
  and `Create the OpenSpec plan` step 3 packet paragraph: full scan; the
  protected-meaning preview names each used packet and its result; the
  planning checkpoint carries the archive or reconciled remainder; the scan
  record goes in the proposal's origin section. Drop "Roadmap adoption routes
  through Roadmap Develop" for packets the change plan itself uses; keep it
  for strategy-level substance.
- The `Consult when applicable` links in each skill keep pointing at the
  standard; add a link to the new reconciliation section.

### 3. Where scan records live

Capture: the packet's existing `Related proposals and roadmap fit` section.
Change Initiate: the proposal's origin section, as this change's own
proposal does. Roadmap Develop: the roadmap's `review.md`. No new file.

### 4. Template and owner guide

- `.openspec-kit/docs/templates/improvement-proposal.md`: add an optional
  `## Taken on elsewhere` section after `Related proposals and roadmap fit`,
  used only for partly used packets, and a one-line note in `Related
  proposals and roadmap fit` asking for the compared candidates.
- `.openspec-kit/docs/improvement-proposals.md` `## What the agent does
  before writing` and `## What can happen later`: owner-level explanation of
  overlap → reconcile, unclear or split → asked with a recommendation, full use → archived, partial use →
  remainder; remove "A roadmap-linked adoption stays with Roadmap Develop".
  Link to the standard; do not restate the procedure.

### 5. Specification deltas

See `specs/`. Reconciled against accepted owners:

- `improvement-reporting`: two ADDED requirements (used-packet disposition;
  full reconciliation) and four MODIFIED (disposition, capture inspection,
  Roadmap Develop shortlist, Change Initiate reuse). "Intake identity and
  enhancement history remain exact" and "Active packet slugs are unique" are
  unchanged-compatible: enhancement still uses a new commit and exact
  identity. Duplicate scenario copies elsewhere in the spec ("Disposition
  archives the intact packet under a dated archive path", "Roadmap fit is
  recommended") are unchanged-compatible.
- `change-initiation`: two MODIFIED requirements ("Initiation reuses linked
  or clearly relevant improvement support"; "Direct packet adoption archives
  the packet…"). "Initiation consumes packet support as advisory input" is
  unchanged-compatible.
- `roadmap-development`: five MODIFIED requirements ("Direct roadmap
  publication verifies merge parents and scope"; "Roadmap development
  considers and preserves relevant improvement packets"; "Irrelevant packets
  stay unchanged and packet review stays bounded"; "Roadmap Develop may
  perform authorized packet adoption with exact enumeration"; "Only stable
  reviewed strategy and authorized packet effects are eligible for
  integration"), so that the scan record, plan-confirmation authority and the
  rewritten remainder are allowed.
- `governed-work`: two MODIFIED requirements ("Roadmap-only scope enumerates
  authorized packet effects"; "Roadmap-only placement is a narrow
  default-based exception") for the same reason.
- `default-branch-integration` is unaffected: no integration or cleanup
  behavior changes.

## Documentation Plan

| Target | Scope | Governing decision | Kind |
| --- | --- | --- | --- |
| `.openspec-kit/standards/improvement-proposals.md` | sections named in Decision 1 | Decision 1 | canonical procedure |
| `.agents/skills/osgk-improvement-capture/SKILL.md` | §4, §7, §8 | Decision 2 | thin consumer |
| `.agents/skills/osgk-roadmap-develop/SKILL.md` | step 4 and its consult links | Decision 2 | thin consumer |
| `.agents/skills/osgk-change-initiate/SKILL.md` | planning-meaning step 1, plan step 3 packet paragraph, consult links | Decision 2 | thin consumer |
| `.openspec-kit/docs/templates/improvement-proposal.md` | new optional section, note | Decision 4 | template |
| `.openspec-kit/docs/improvement-proposals.md` | two named sections | Decision 4 | owner guide |

Consumers state when the rule applies, where the record goes, and their
stops; they link to the standard and do not repeat its steps. Apply the
[documentation requirements](../../../../.openspec-kit/standards/documentation.md#documentation-requirements)
and the same-context rewrite to each revised target. No root README or
`docs/` change is needed: no command or entry point changes.

## Risks / Trade-offs

- [Scanning all packets costs context as the portfolio grows] → only title
  and summary are scanned; full reads are limited to plausible overlaps.
- [A reconciled remainder on a change branch is invisible on the default
  branch until completion] → the same holds for planning-time archives, which
  the packet already accepted; concurrent capture still sees the packet and
  enhances or stops.
- [Judgment-based overlap can be wrong] → the recorded comparison makes it
  checkable in review, and unclear cases stop for the owner.
- [Full reconciliation can lose useful history] → Git history keeps prior
  versions; enhancement still uses a new commit.

## Migration Plan

No data migration. Existing active packets stay as they are until a capture,
roadmap or change next touches them. Rollback is a revert of the delivery
commit.

## 6. Carry the approved rules through placement and integration

This correction realizes Change Review Findings 1–5; it does not change the
outcome in Decisions 1–4. The missed consumers are thin invocations of the
improvement standard, not additional owners of packet rules.

- `.openspec-kit/standards/roadmaps.md`, packet inspection paragraph: replace
  narrow inspection/archive-only wording with canonical scan and planning-use
  references. Keep bounded detailed reads and portfolio requests.
- `.openspec-kit/standards/harness-workspaces.md`, isolated roadmap workspace
  steps 2–3, and `osgk-roadmap-develop/SKILL.md`, Placement and conditional
  publication: admit exactly confirmed-plan packet effects. Enumerate full-use
  source/archive/disposition/reference or partial-use remainder paths. Retain
  unique source, collision, absent destination, source-removal and link checks
  where applicable; a branch grants no authority.
- `.openspec-kit/standards/operations-and-handoffs.md`, roadmap publication
  and accompanying-history checks: admit only the confirmed plan's enumerated
  packet effects, including remainders, and invoke canonical reconciliation,
  validation and changed-default stop rules. Preserve B/R/T/P parents,
  unrelated content, explicit publication authority and all existing guards.
- `.openspec-kit/docs/governed-git-lineage.md`, roadmap publication summary:
  align the description with those enumerated effects, linking the owner.
- `.agents/skills/osgk-change-complete/SKILL.md`, before-integration step 11,
  and Operations' accepted-change integration paragraph: invoke the used-packet
  comparison against the planning base on qualified T before integration.
  A changed packet stops for reconciliation and affected review, not overwrite.
  Resolve base and used paths from the change's origin/confirmation records;
  missing or ambiguous evidence stops the affected integration. Reuse existing
  exact-scope/history/tree checks for confirmed archive or remainder paths;
  add no script or integration mechanism. Inspect these checks and record why
  they admit the enumerated effects; an actual need for code returns to Review.

### Documentation Plan extension

The additional standards and two skill sections above are agent-facing thin
consumers: their readers need admission, exact scope and stop conditions at
placement/publication/integration. The lineage guide is an owner-facing
summary. Canonical scan/reconciliation/disposition rules remain in the
improvement standard. Link rather than duplicate their steps. Proof is the
extended Manual Check 1 and direct scope-guard inspection, plus Automated
Evidence 1. Apply the same-context rewrite to each revised target.

### Preserved specification classification

The four existing delta files already require confirmed-plan packet effects
and partial remainders; no accepted behavior or requirement is added by this
correction. Their operations and scenarios remain unchanged. `skip_specs`
remains absent because the overall change modifies accepted behavior.

## 7. Recommend a route for split-ownership overlap

This correction realizes the owner-approved split-ownership finding
(`findings.md`). Decision 1 step 5 and its roadmap-fit stop now require a
recommended route; Decisions 2 and 4 update the Capture consumer and owner
guide accordingly. Affected targets:

- `.openspec-kit/standards/improvement-proposals.md`,
  `## Inspect relevant proposals and roadmaps`: add the split-ownership step
  between steps 5 and 6; make step 6 and the roadmap-fit stop carry a
  recommendation when supportable.
- `.agents/skills/osgk-improvement-capture/SKILL.md` §4: the stop names
  unclear or split-ownership overlap and links the standard; it does not
  restate the routes.
- `.openspec-kit/docs/improvement-proposals.md`, `## What the agent does
  before writing`: one owner-level sentence on split ownership.

Preserved: single-packet overlap still enhances; roadmap or change overlap is
reported, not captured; agent judgment, no classifier; no write before
approval; Capture makes no roadmap, change or other-packet effect. The
`improvement-reporting` delta gains one scenario under the existing MODIFIED
capture-inspection requirement; `skip_specs` stays absent. Proof: Manual
Check 1 case 6, Automated Evidence 1 repeated, then the live case 5 rerun.
