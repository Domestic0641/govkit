## Why

Two recent experiments failed for technical reasons after substantial work had
already been spent. Parts of their test setups worked, but the complete route
used to run and interpret the experiments had not been checked well enough.
The failures therefore produced useful technical lessons but no trustworthy
answer about whether the ideas being tested were valuable.

Roadmap Item 1 already decides whether an experiment is worth its total cost.
This change covers the next question: once an experiment is worth doing, how do
we make sure a technical failure cannot be mistaken for a real result?

## What Changes

- Add one shared, proportional experiment-readiness method. It checks only the
  parts of the real experiment route that can affect the claim, safety, or
  interpretation.
- Require known-answer checks and selected failure tests before real
  observations start. A simplified test qualifies only what it actually uses.
- Give every setup and every run a clear identity. Record assignments before
  dispatch and allow a comparison only after the complete planned schedule has
  finished safely.
- End every run as `complete`, `invalid`, or `failed-safety`. Only `complete`
  can support a comparison about the tested idea.
- Keep invalid runs unchanged. If a broken run already produced a summary,
  quarantine it as invalid evidence instead of deleting it or presenting it as
  a conclusion.
- Let an owner approve a finite number of technical recovery attempts in the
  plan. Each attempt is a new, requalified run. The approval ends if the repair
  changes what is being tested, responds to the observed result, or exceeds a
  declared cost, time, privacy, safety, or attempt limit.
- Add small responsibilities to Change Initiate, Plan Review, Change Execute,
  and Change Review. The full method remains in one shared standard.
- Add an installed, plain-language walkthrough showing the complete flow and
  when the process is too costly and should stop.
- Prove the rules with a small apparatus used only to test this repository.
  That apparatus, its fixtures, deliberately injected failures, diagnostics,
  and evidence must not be installed into consumer projects.

This change does not build a universal experiment platform, repair or rerun a
historical experiment, start Roadmap Item 3, or grant permission to run an
experiment.

## Capabilities

### New Capabilities

- `experiment-readiness`: Define how a worthwhile experiment checks its real
  evidence route, records runs, handles technical failures, limits recovery
  attempts, and prevents invalid evidence from becoming a conclusion.

### Modified Capabilities

- `evidence-driven-exploration`: Pass a worthwhile experiment's question,
  expected value, limits, and stopping rule into readiness planning without
  granting experiment authority.
- `change-initiation`: Require an experiment plan to describe the checks,
  failure handling, evidence boundaries, documentation, and any finite recovery
  approval.
- `plan-review`: Require review to challenge whether the checks are sufficient,
  understandable, and proportionate.
- `change-execution`: Require execution to use the checked setup, preserve each
  run, and stop when a recovery approval no longer applies.
- `change-review`: Require review to distinguish technical proof from evidence
  about the tested idea and reject invalid or unauthorized results.

## Impact

Implementation will update two shared standards, make small changes to four
existing Governance Kit skills, add the installed walkthrough, and add focused
maintenance tests and fixtures. It will also add the new behavior specification
and update the five existing specifications listed above.

The installed package will contain only the reusable written method, lifecycle
guidance, and walkthrough. Installation tests must prove that the repository's
example apparatus, fixtures, injected failures, diagnostics, roadmap, OpenSpec
records, and evidence are absent.

This plan implements Item 2 of the
[Evidence-driven experimentation roadmap](../../../../roadmaps/archive/2026-08-24-evidence-driven-experimentation/evidence-driven-experimentation-roadmap.md).
The roadmap remains the source for the objective, sequence, dependencies, and
item boundaries. This change becomes the source for Item 2's detailed behavior,
design, tasks, documentation, and proof.

The owner confirmed this planning scope on 2026-08-22 and later approved a
finite recovery-envelope option and a required plain-language walkthrough.
Those decisions authorize planning only. They do not authorize implementation,
an experiment, acceptance, completion, publication, or Item 3.

## Evidence and Acceptance Plan

### Automated Evidence 1: The written method is complete but remains proportional

- **Check:** Inspect the two standards, four lifecycle skills, six changed
  capabilities, and walkthrough, then run focused examples for both simple and
  high-risk experiments.
- **Expected result:** `testing-and-evidence.md` owns the complete method after
  experiment selection. Other files link to it and state only their local
  responsibility. Simple experiments need only relevant checks. No universal
  platform, fixed checklist, open-ended retry loop, new authority, registry, or
  score is introduced.

### Automated Evidence 2: Technical failures cannot become experiment conclusions

- **Check:** Run the maintenance-only example with known answers and selected
  failures, including malformed responses, missing or duplicate results, lost
  diagnostics, containment failures, premature summaries, redaction failures,
  and recovery attempts both inside and outside an approved envelope.
- **Expected result:** A valid run reaches `complete` and may produce its planned
  comparison. Other runs end as `invalid` or `failed-safety`, expose no
  comparison, and quarantine any premature summary. An allowed recovery uses a
  new identity and repeats affected checks; an unauthorized recovery stops.

### Automated Evidence 3: Consumer installations exclude the example apparatus

- **Check:** Install the include-only package into an empty test project and
  inspect every installed file. Run distribution, documentation, OpenSpec,
  focused, full-project, and formatting checks.
- **Expected result:** The installation contains the reusable method, skill
  guidance, and walkthrough, but none of this repository's apparatus, fixtures,
  injected failures, diagnostics, roadmap, change records, or evidence.

### Human Acceptance 1: An owner can understand and apply the boundary

- **Observation or decision:** After delivery review, the owner follows the
  installed walkthrough and reviews the evidence summary.
- **Expected result:** The owner can explain when an experiment is worth doing,
  what must be checked, what each terminal result means, how finite technical
  recovery works, why the example apparatus is not installed, and when the
  process is too burdensome and should stop. A negative or uncertain judgment
  remains pending and triggers correction rather than acceptance.
- **Timing:** After Automated Evidence 1–3 pass and before acceptance or
  completion.
