# Findings: allow-proof-neutral-setup-repairs

## Change Review round 2

- **Reviewed checkpoint:** `62c456da` (remediation delivery `55f36e6d..62c456da` against the stable plan `4df690c2`).
- **Entry:** human, at the owner's direction ("receive it and dispition as stage 2"). Coverage: effectively new for the eight delivered files.
- **Stage 1:** external advisor. The External Governed Work Packet was returned manually into the presiding conversation and was not published.
- **Stage 2:** presiding local agent. Each claim below was checked locally at `62c456da`; see `evidence.md`, "Change Review round 2".

| Item | Summary | Class | Disposition |
| --- | --- | --- | --- |
| CR2-1 (material) | Terminal experiments conflict with "no retry without a named risk" | Plan defect | Accepted; option A recommended |
| CR2-2 (minor) | The `workflow-rules.md` summary drops conditions that Decision 1 says it must keep; the evidence overstates the comparison | Plan defect and evidence gap | Accepted; option A recommended |
| O1 | `planning-and-exploration.md` links to a missing `external-advisory.md#adopt-validated-advisory-substance` anchor | Pre-existing, out of scope | No change here; candidate for separate Improvement Capture |
| O2 | `evidence.md` cites `git diff --cached --check` and drafts that are not in the repository | Evidence wording | No change; independently reproduced with `git diff --check 55f36e6d 62c456da` and design-diff reconstruction |

### CR2-1: terminal recovery versus the named-risk rule

**Confirmed conflict:**
- `recovery.md:84` allows a zero allowance only "for a named risk".
- The Plan Review skill (lines 279–281) blocks "terms that allow no retry without a named risk". R1 removed the skill's earlier sentence allowing a terminal experiment.
- `testing-and-evidence.md:338`, the `experiment-readiness` delta and the `change-initiation` delta all still let an experiment make a failure terminal with no named risk.
- **Effect:** a valid terminal-failure experiment plan could be blocked at Plan Review. The case check never tests this.

**Correction (option A):**
1. In N1, "Limit retries where cost, time or effects are real", replace "…a shared production system, or privacy or safety exposure." with "…a shared production system, privacy or safety exposure, or the integrity of a controlled scored comparison."
2. Add this row to the design case check: "Experiment plan makes failure terminal, naming comparison integrity | — | — | Plan Review verifies the terminal stop and does not block it as over-restrictive".
3. Add the case to Automated Evidence 3 and task 3.2.

**Rejected alternative (option B):** an exemption in R1 and the `plan-review` delta. It touches a skill and a spec instead of one standard sentence, and it leaves `recovery.md` itself inconsistent with the experiment rules.

**Affected surfaces:** N1 in the design, the case check, Automated Evidence 3 and task 3.2.

**Preserved surfaces:** W1, T1, P1, X1, R1, D1 and all six deltas.

### CR2-2: the summary drops conditions

**Confirmed gap:** Decision 1 says "The summary must not drop any condition of the full rule". The `governed-work` delta requires the workflow rules to "summarize it faithfully". The delivered summary leaves out:
- keeping effect targets, limits and material risk unchanged;
- "Do not repeat a correction already tried";
- the escalation triggers: responding to an unwelcome result, needing effects beyond approval, and failures of privacy, permission, safety or containment;
- the cumulative run, spend and wall-clock limits.

It also says "2 by default" rather than "at most 2 additional attempts". `evidence.md` claims only that the summary "drops no condition from the stops or the fast check". That claim is true but doesn't mention these omissions.

**Correction (option A):** replace the W1 "Recover proportionately" paragraph with the following text, wrapped at 80 columns:

> When an attempt fails, keep correcting while correction is working and escalate as soon as it is not. A correction rests on a known cause, stays within existing scope and permissions, and leaves unchanged the approved result, its effect limits and material risk, and anything a run deliberately holds fixed. Give each retry a new reason, and never repeat a correction already tried. When a faster faithful check can exercise the correction, confirm it before repeating a slow run. Stop and escalate when the same failure returns after a correction aimed at it, or two consecutive corrections leave the failure at the same point. Also escalate before a correction that responds to an unwelcome result or needs effects beyond approval, and whenever privacy, permission, safety or containment fails. Runs that touch real systems, cost money or take a long time get at most 2 additional attempts by default, within cumulative run, spend and wall-clock limits. Apply the [recovery standard](recovery.md) for the complete rule.

The new evidence record must compare the summary with `recovery.md` condition by condition.

**Rejected alternative (option B):** narrow Decision 1 to "every stop and the conditional fast check". The excluded triggers are safety and permission stops that every workflow should see, and narrowing the decision would change already-reviewed meaning.

**Affected surfaces:** the W1 paragraph hunk in the design, and Automated Evidence 3's summary comparison.

**Preserved surfaces:** the W1 stop-clause hunk, `recovery.md` apart from CR2-1, every other file and every delta.

### Minimum sufficiency

Each correction edits one paragraph or sentence in an existing surface and adds one evidence case. It adds no new surface, tool, test or effect. The architecture, the default of 2 retries with owner-approved increases, cumulative limits, fast-loop priority, the experiment integrity rules, the Initiate restoration and static proof are preserved.

### Preserved as settled

- Automated Evidence 1–2;
- restoration fidelity;
- archive applicability of the six deltas;
- delivery of the round 1 items and of Plan Review round 3 A1–A2;
- the absence of other canonical conflicts.

### Route

Both corrections change protected plan meaning (design diffs, Decision 1 conformance and the evidence plan). The route is Change Update, then bounded Plan Review, then Change Execute remediation of W1 and N1, then Change Review round 3. Change Update needs the owner's confirmation of the correction meaning. Human Acceptance 1 is not opened.

## Change Review round 3

- **Reviewed checkpoint:** `bdf07cc7` (Execute remediation of the Round 5 plan `f527b702`).
- **Entry and coverage:** automatic entry, bounded to W1, N1 and their dependent proof. Stage 1 was context-integrated.
- **CR2-1: resolved.** The `recovery.md` named-risk list includes comparison integrity. A terminal experiment that names this risk now passes the R1 check and agrees with T1 and the experiment deltas. The new case is recorded in Evidence 3.
- **CR2-2: resolved.** The `workflow-rules.md` summary matches the stable W1 exactly. Evidence 3 maps every stop, permission and escalation condition to the text that carries it. It lists the remaining items as linked detail.
- **Preserved, as Round 2 recorded:**
  - the other six files are byte-identical to `62c456da`;
  - archive applicability;
  - delivery of the round 1 items.
- **Checks:**
  - strict change validation and strict spec validation (23 passed);
  - `git diff --check` is clean;
  - Apply instructions report 6 of 6 tasks complete;
  - both changed link anchors resolve.
- **New findings:** none. Stage 2 is stable.
- **Acceptance readiness:** Human Acceptance 1 is open for the owner. Automated Evidence 1–3 are supported within tested conditions.

## Change Review round 4 (bounded, after Plan Review round 6)

- **Reviewed checkpoint:** the spec-wording Update `44faf752`, with records.
- **Execute:** no delivery work was needed. No implementation file changed; `git diff --quiet c181db25 -- .openspec-kit .agents docs` passes.
- **Result:** the delta wording keeps every requirement and scenario. The added scenarios restate obligations that were moved out of requirement text. No new findings.
- **Human Acceptance 1:** remains accepted. The owner accepted the delivered standards and skills, and they are unchanged.
