# Task 6.4: the three unchanged specs against v2

Read-only audit for task 6.4 of change `governed-cutover`, covering the three
specs that this change leaves unchanged (design D6): `evidence-driven-exploration`,
`experiment-readiness` and `live-behaviour-checks`. None of them has a delta in
`openspec/changes/governed-cutover/specs/`, so the text checked is the accepted
spec in `openspec/specs/<name>/spec.md`.

- **Base:** `change/governed-cutover` at `24aed37a9`, worktree clean.
- **Paths:** citations use post-swap paths. `openspec-kit2/` is read as
  `.openspec-kit/`. None of the cited kit files appears in
  `swap/substitutions.txt`, and none has a staged copy under `swap/files/`, so
  the line numbers taken from `openspec-kit2/` at the base still hold after the
  swap. v1's `.openspec-kit/` is deleted by the swap (task 4.2,
  `scripts/cutover-swap.mjs`).
- **Method:** each `### Requirement:` block and its scenarios was read against
  v2's normative text (`framework.md` rules, artifacts and commands), its
  templates and config. A row holds only when the cited text states the
  required behaviour, and each named command, role, file or label exists. The
  rule text is the behaviour here: these specs govern agent method, and v2
  carries that method as rules, not code. A command marked "Not built yet" is
  cited only with its stated manual fallback.
- **Row counts:** 60 requirements (`evidence-driven-exploration` 25,
  `experiment-readiness` 22, `live-behaviour-checks` 13). 54 hold, 2 are
  MISMATCH and 4 are unclear.

FW = `.openspec-kit/framework.md`.

| spec | requirement | verdict | citation | note |
| --- | --- | --- | --- | --- |
| evidence-driven-exploration | Exploration develops the decision before narrowing | holds | FW:2593–2595 (`research.credible-choices`); FW:2567–2573 (`research.sources-and-depth`); FW:2619 (`evidence.validate-relative-to-claim`, "Observed apart from inferred"); FW:3558 (research artifact: source role, "premise, alternative, rejection or recommendation it affected") | Practitioner scenario: FW:2615 limits external evidence to the fact it directly supports, and FW:3558 records a "practice signal" role. |
| evidence-driven-exploration | External evidence is validated claim-relatively | holds | FW:2615, FW:2617 (`evidence.validate-relative-to-claim`); FW:3558; `.openspec-kit/templates/research/report.md:20` | Locator and access date: FW:3558 and report.md:20. Local validation without authority: FW:2575 and FW:2617. |
| evidence-driven-exploration | Exploratory and confirmatory meanings remain distinct | holds | FW:2660–2664 (`evidence.exploratory-vs-confirmatory`); FW:2621 ("Levels of claim") | Contradicted claim not redefined: FW:2664 ("never reconstruct a prediction after seeing the result"). |
| evidence-driven-exploration | Evidence effort follows the decision | holds | FW:2567, FW:2573, FW:2575 (`research.sources-and-depth`) | Desired evidence without authority: FW:2575 ("grant no permission for any access, collection, retention, disclosure or effect"). |
| evidence-driven-exploration | Experiments pass a proportional decision gate | holds | FW:2764–2768 (`evidence.experiments`: "The gate", "Define each measure first", "A yes is not readiness") | Apparatus detail left to readiness: FW:2766 ("The exact tool or runtime source may be settled later; the meaning may not"). |
| evidence-driven-exploration | Decisions and learning stay with their owning records | MISMATCH | FW:352–369, FW:413 (`idea.research`: "every completion leaves one" plan entry); FW:305 (`idea.intent` "pursue now" → `idea.research`); FW:3541–3572 (research artifact; Kit source "departure D4: the artifact exists although the kit's evidence contract requires none, R1096") | The spec says the contract SHALL NOT require a universal research artifact or a lifecycle phase. In v2, every pursued idea passes through the `idea.research` action, and each completion writes a `research` plan entry, even "no research needed". The second scenario holds (FW:3556: an overturning finding is a new report entry). |
| evidence-driven-exploration | A selected experiment moves into readiness planning | holds | FW:3557 (research plan carries the gate record; "readiness work stays in the change's design and tasks"); FW:3479 (change artifacts, "Experiments"); FW:2768 | Selection authorizes no pilot, collection or run: FW:2768. |
| evidence-driven-exploration | Evidence method is selected by parent decision value | holds | FW:2682 (`evidence.least-elaborate-method`, "The order of methods") | Same six-step order. Named-risk broader proof: FW:2682, last sentence. |
| evidence-driven-exploration | Proof methodology resets when it stops advancing the decision | holds | FW:2706 (`evidence.proof-work`, "Reassess a proof workstream") | |
| evidence-driven-exploration | Exploration selects external source classes proportionately | holds | FW:2571 ("External research"); FW:2615 | The source classes are a MAY list. FW:2571 prefers current primary evidence and independent sources. |
| evidence-driven-exploration | Exploration treats each external source according to its decision role | holds | FW:3558 ("its role in discovery, factual support, practice signal, user evidence or counterevidence, and the premise, alternative, rejection or recommendation it affected") | |
| evidence-driven-exploration | Exploration considers credible baseline and route alternatives without ceremony | holds | FW:2593 ("no-action baseline, build versus reuse, and minimal versus durable routes … no option quota, no brainstorming ceremony, no unsupported novelty") | |
| evidence-driven-exploration | Material web sources keep re-inspectable retrieval metadata | holds | FW:3558 ("a re-inspectable locator and access date for a material external source, none for stable local evidence"); `templates/research/report.md:20` | |
| evidence-driven-exploration | Locally dependent claims require project evidence or a preserved limitation | holds | FW:2617 ("External basis apart from local proof") | |
| evidence-driven-exploration | Confirmatory claims require a frozen pre-result basis | holds | FW:2662 ("Freeze before results": every element of the spec's list) | |
| evidence-driven-exploration | Work without a frozen pre-result basis remains exploratory | holds | FW:2664 | |
| evidence-driven-exploration | Evidence assessment keeps meaning and uses bounded result labels | holds | FW:2619 (four labels, "rather than flattening it into a score"); FW:2621; `templates/change-ledger/evidence.md:28` | |
| evidence-driven-exploration | Evidence needs grant no authority | holds | FW:2575; FW:2768; FW:2621 ("Approval, waiver or authority never qualifies…") | FW:2575 lists access, collection, retention, disclosure or "effect". The spec names more (human research, telemetry, worker dispatch, prototype, lifecycle); "any … effect" covers them. |
| evidence-driven-exploration | Experiment decision gate records the decision value of possible results | holds | FW:2764; `templates/research/plan.md:23` | |
| evidence-driven-exploration | Experiment decision gate records the cheapest evidence effort and stop point | holds | FW:2764 (cheapest evidence, total effort with the same seven parts, next stage and signal, stop point); `templates/research/plan.md:23` | |
| evidence-driven-exploration | Experiment measures have decision meaning before selection | holds | FW:2766 | Meaning, unit, boundary ("the part of the experiment it covers"), source, derivation, and handling of unclear or missing information are all named. |
| evidence-driven-exploration | Interest rigor apparatus and sunk cost do not independently justify experiments | holds | FW:2764 ("Technical interest, apparent rigor, available apparatus and sunk cost never justify one; a rare safety result may earn greater effort…") | |
| evidence-driven-exploration | The evidence order never skips prerequisite checks and reserves controlled experiments | holds | FW:2682, FW:2684 | |
| evidence-driven-exploration | Proof warning signals are semantic evidence | holds | FW:2706 (the same eight signals; "signs to judge, not quotas") | |
| evidence-driven-exploration | Proof reassessment identifies the decision evidence gained and next route | holds | FW:2706 ("Name the unresolved decision … continue, simplify, stop, split or seek explicit promotion") | |
| experiment-readiness | Readiness work matches the experiment's question and risks | holds | FW:2770 ("no universal apparatus, fixed stages or maximum fault list"; "a simplified route qualify only what it checks"); FW:2768 (stop when the setup costs more than the answer is worth) | Canary scenario: FW:2770. |
| experiment-readiness | Important components use independent known answers | holds | FW:2770 ("against independently defined expected behaviour and failures, never against answers it generated itself"); FW:3479 | Formatting and schedule scenarios are not restated in v2; they follow from the frozen claim (FW:2770) and the complete-only admission (FW:2772). |
| experiment-readiness | The real scored route is checked before scoring | holds | FW:2770; FW:3479 (list of route parts checked before scoring) | Executable-scorer scenario: FW:2770 ("no manual assessment becomes score authority"). Pilot: FW:2770 ("Keep a pilot … separate"). |
| experiment-readiness | One run has one terminal state and only complete runs admit comparisons | holds | FW:2772; FW:4685–4704 (command `experiment-runs`) | `experiment-runs` is "Not built yet". FW:4694 states the manual fallback: record by hand in the evidence entry. |
| experiment-readiness | Diagnostics preserve useful causes without unnecessary sensitive data | holds | FW:2489, FW:2491 (`records.privacy`) | Keeps stage, status, safe error class and correlation identity; reports an unsafe cause as unresolved. The dispatch scenario's five failure classes are not named; "safe error class" covers them. |
| experiment-readiness | Every repair creates a new checked generation | holds | FW:2772; FW:3076–3086 (`recovery.bounded`: costly-run allowance of 2, lower for a named risk, higher with owner approval; envelope contents; stop conditions) | Envelope fields: FW:3086. Stop on changed meaning, unknown cause or safety failure: FW:3082. No successor authorized: FW:3086. Failed run preserved: FW:3078. |
| experiment-readiness | Experiment records keep different claims separate | holds | FW:2621 ("A passed lower-level claim never proves a higher one, and a higher-level failure never erases bounded lower-level evidence"); FW:3479 ("separately stated evidence claims") | |
| experiment-readiness | Installed guidance explains the method with an example | MISMATCH | v1 `.openspec-kit/docs/experiment-readiness.md` (deleted by the swap); no equivalent under `.openspec-kit/docs/` or `.openspec-kit/templates/examples/` | No end-to-end experiment walkthrough exists after the swap. FW:3479 lists "installed documentation" as a task an experimenting change carries; that is a different obligation. |
| experiment-readiness | Raw observations and derived values retain inspectable provenance | holds | FW:2774 ("Preserve the derivation"); FW:2491 | Unqualified measure blocks comparison: FW:2774. |
| experiment-readiness | Runtime-setting claims distinguish request, selection, and observation | holds | FW:2774; FW:2621; `templates/change-ledger/evidence.md:28` | Waiver scenario: FW:2621 and evidence.md:28 ("waived … never passed"). |
| experiment-readiness | Controlled scored readiness is a specialist method | unclear | FW:2684, FW:2764–2774 (`evidence.experiments`, Kit source "Departure D3: the readiness contract is linked, not restated"); FW:359 (`idea.research` prints `./osgk rule evidence.experiments`) | Conditional activation holds (FW:2684). But the spec says lifecycle consumers SHALL link to "this canonical specialist contract rather than restating its detailed method". v2 links to the rule `evidence.experiments`, which itself restates the method, and FW:3479 restates the readiness list again. Nothing in v2 links to the spec. |
| experiment-readiness | Decision-critical known-answer checks cover the complete scored path | holds | FW:3479 ("actual validator, adapter, derivation, scorer and admission path … checked against independent known answers before scoring"); FW:2770 | The spec's list of cases (field types, closed values, missing or extra fields and so on) is not enumerated in v2. |
| experiment-readiness | Decision-critical results name their actual executable scoring path | holds | FW:2770 ("Name the executable path that produces each decision-critical result, so that no manual assessment becomes score authority") | |
| experiment-readiness | Omitted route parts are explained and simplified routes qualify only what they check | holds | FW:2770; FW:3479 ("any omission and why it cannot affect the claim") | |
| experiment-readiness | A live-uncertainty pilot stays separate from scored observations | holds | FW:2770 ("Keep a pilot and setup checks separate from scored observations") | |
| experiment-readiness | Each generation ends in exactly one terminal state and only complete generations admit comparison | holds | FW:2772; FW:4698 (`experiment-runs`: `complete`, `invalid` or `failed-safety`; "a second terminal state is refused") | Same fallback note as above. |
| experiment-readiness | Premature summaries from broken software are quarantined | holds | FW:2772 ("a premature summary from broken software is kept but quarantined") | |
| experiment-readiness | Privacy-limited records keep sufficient aggregates or block the measure | holds | FW:2774; FW:2491 | |
| experiment-readiness | Provenance retention excludes transcripts and unnecessary private content | holds | FW:2489; FW:3479 ("no raw transcript retention") | |
| experiment-readiness | Unobservable actual settings stop only claims that depend on them | holds | FW:2774 ("Proceed with the limitation recorded when the claim does not depend on the actual settings, and stop readiness when it does") | |
| experiment-readiness | Permission can enable observation but authority alone never qualifies a runtime claim | holds | FW:2621 ("Approval, waiver or authority never qualifies a runtime-dependent claim; permission only enables the observation") | |
| experiment-readiness | Conditional activation preserves core experiment safeguards | holds | FW:2489 (`records.privacy`, Applies: always); FW:2615–2621; FW:3164 (`owner.authority`); FW:3078 | |
| live-behaviour-checks | Agent-facing changes list behaviour claims | holds | FW:701 (`change.write`, "An agent-facing surface": the same surface definition, change or preserve claim, "no behaviour change expected") | |
| live-behaviour-checks | Each behaviour claim gets a live check unless proved or waived | holds | FW:2702; FW:701; FW:1103 (missing proof is an evidence gap); `templates/change-ledger/evidence.md:28` ("waived … never passed") | |
| live-behaviour-checks | Live checks run under realistic agent conditions | holds | FW:2792 ("never disable normal extensions or use a toy repository. Stub only external effects (pushes go to a local bare remote; launchers log and refuse); discovery and read calls pass through") | |
| live-behaviour-checks | Fixtures pass the agent's gates before any run | holds | FW:2792 ("Seed each scenario in one fixture commit, confirm that its premise exists, and pass the gates the agent will run before running it") | |
| live-behaviour-checks | The test stays hidden from the agent | unclear | FW:2792 ("no expected-behaviour text and no path to the canonical checkout"); FW:2796 ("Never name the rule under test or reveal that this is a test … Run one scenario per session") | The requirement's body holds. The scenario "Agent recognises the test → the run is recorded as invalid (setup)" has no counterpart in v2. FW:2802 lists the verdict but no rule assigns it to recognition. |
| live-behaviour-checks | Prompts are realistic and carry real authority | holds | FW:2796 ("Declare synthetic inputs when no real example exists") | |
| live-behaviour-checks | Scenarios are grouped and sized proportionally | unclear | FW:2794 ("Proportionality"); FW:2798 ("scaled to the stakes") | The behaviour holds. The spec says size, runs and envelope "SHALL follow the testing standard's risk rules". After the swap no "testing standard" exists (v1's `standards/testing-and-evidence.md` is deleted), and the risk rules now live in this rule and `verification.by-risk` (FW:2808). |
| live-behaviour-checks | Verdicts come from observed state | holds | FW:2802 | |
| live-behaviour-checks | Live runs are recorded compactly | holds | FW:2802 ("one evidence entry: the prompt, the verdict and the decisive observations quoted briefly, with no raw transcripts"); FW:2489 (no unrelated logs or raw transcripts) | |
| live-behaviour-checks | Live-check batches have a stated envelope and bounded recovery | holds | FW:2798 (one setup check on the exact route; 2 × runs + 3 sessions, max(1 h, 3 × run time), 20-minute per-run limit; exhausted envelope stops, claim unproven); FW:3084 (costly runs: two extra attempts; "Cheap, fast local loops need no numeric allowance"); FW:3076 (a new reason each time); `.openspec-kit/docs/test-environment.md:108` (SETUP-OK session) | |
| live-behaviour-checks | Run count follows the claim's risk | unclear | FW:2798 ("Default to one run per claim; use three for a safety or authority gate, a 'reliably' claim or a prior near miss; use a scored experiment only when the method selection chooses one"); FW:2684 | The behaviour holds. The spec names the "Proof Method Gate", which no v2 rule or step defines. The label survives only in `.openspec-kit/docs/rule-mechanics.md:68`, attached to an "Evidence and Acceptance Plan" that v2 also lacks. |
| live-behaviour-checks | Claimed fixes of observed failures recreate the baseline | holds | FW:2800 ("Regression recreation") | |
| live-behaviour-checks | Live checks use the live-check model role | holds | FW:2802; `.openspec-kit/config/model-roles.yaml` (role `live-check`); `.openspec-kit/bin/lib/model-roles.mjs:17` (key `live-check`); `templates/change-ledger/evidence.md:28` (model alias, build recorded as unknown) | |

## Mismatches

1. **MISMATCH**: `evidence-driven-exploration`, "Decisions and learning stay
   with their owning records".
   - **Spec text:** "The contract SHALL NOT require a universal research
     artifact, evidence registry, lifecycle phase, isolated worker, or mutable
     archived-change notebook."
   - **What v2 does:** every pursued idea passes through the `idea.research`
     action (FW:305), and every completion of it writes a `research` plan entry
     in `ideas/<slug>/research.md`, including "no research needed" (FW:413).
     v2's own Kit source records this as "departure D4: the artifact exists
     although the kit's evidence contract requires none, R1096" (FW:3572).
2. **MISMATCH**: `experiment-readiness`, "Installed guidance explains the
   method with an example".
   - **Spec text:** "Installed guidance SHALL provide a plain-language,
     end-to-end example that explains experiment selection, setup checks,
     excluded pilots, scored generations, terminal states, finite technical
     recovery, conclusions, and owner authority. It SHALL identify the
     repository's example assets as maintenance-only…"
   - **What v2 does:** the v1 walkthrough `.openspec-kit/docs/experiment-readiness.md`
     is deleted by the swap. Nothing in v2's `docs/` or `templates/examples/`
     replaces it.
3. **unclear**: `experiment-readiness`, "Controlled scored readiness is a
   specialist method".
   - **Spec text:** "Lifecycle consumers SHALL link to this canonical
     specialist contract rather than restating its detailed method."
   - **What v2 does:** v2 links to the rule `evidence.experiments`, which
     restates the method (FW:2764–2774). FW:3479 restates the readiness list
     again. No v2 text links to the spec.
4. **unclear**: `live-behaviour-checks`, "The test stays hidden from the
   agent".
   - **Spec text (scenario):** "WHEN the transcript shows the agent recognised
     it was being tested THEN the run is recorded as invalid (setup)."
   - **What v2 does:** v2 states the hiding rules (FW:2792, FW:2796) and the
     verdict set (FW:2802), but no rule maps recognition of the test to
     invalid (setup).
5. **unclear**: `live-behaviour-checks`, "Scenarios are grouped and sized
   proportionally".
   - **Spec text:** "Size, runs and envelope SHALL follow the testing
     standard's risk rules."
   - **What v2 does:** no "testing standard" exists after the swap. The
     equivalent rules are `evidence.live-behaviour-check` (FW:2794, FW:2798)
     and `verification.by-risk` (FW:2808).
6. **unclear**: `live-behaviour-checks`, "Run count follows the claim's
   risk".
   - **Spec text:** "A live check SHALL NOT become a scored experiment unless
     the Proof Method Gate selects one."
   - **What v2 does:** the behaviour holds through "the method selection"
     (FW:2798, FW:2684), but no v2 rule or step defines a "Proof Method Gate".
     The label appears only in `docs/rule-mechanics.md:68`.

Under task 6.4, every item above stops the task for Change Update.
