# Item 5 — govern Apply for sustained incremental execution

**Status: newly developed advisory support.** No execution packet existed before this archive. This brief preserves the developed conversation, supplies candidate realization, and identifies unresolved design choices. It is not an approved change plan or a claim that current OSGK already implements the proposed behaviour. The roadmap must not contain a task ledger for this item.

Sources: G07, G12, G14, G17–G20, R12, U02/U03/U10 in the [source register](../sources/source-register.md). Candidate short-form wording is in [the draft](../drafts/item-5-candidate-execute-sections.md).

## 1. Outcome and minimum-sufficient scope

An agent executing an approved change should complete small verified increments, repair ordinary defects within the retained plan and authority, and continue until the result is ready for the normal independent review or a genuine unresolved boundary prevents further work. It should not repeatedly ask for permissions already granted, treat every test failure as a planning defect, or keep improving proof machinery after it stops serving the result.

The smallest implementation is a coherent instruction-composition correction at the existing OSGK Execute owner and necessary shared boundaries. OpenSpec continues to supply tasks, context paths, progress and the implementation loop. There is no new executor, task database, scheduler, delegated-agent manager, retry service, approval ledger, CLI action or model-routing system in this item.

## 2. Responsibility division

| Responsibility | Native OpenSpec | OSGK owner |
|---|---|---|
| Artifact/task discovery and progress | Status and Apply instructions; schema-owned files and task locations | Consume returned state and preserve approved meaning |
| Implement pending work and update checkboxes | Existing Apply procedure | Supervise the procedure under the reviewed plan |
| Evidence quality and truthful closure | Native task descriptions assist | Require the approved claim’s actual sufficient proof |
| Authority and sensitive/external effects | Does not supply OSGK authority | Qualify authentic grants, effects and exclusions |
| Ordinary failed method or fixture | Upstream has broad pause wording | Classify and resolve within the qualified execution boundary |
| Consequential plan or scope defect | Suggest artifact update | Use the proper OSGK plan correction and approval route |
| Independent review/acceptance/archive | Native completion guidance is not OSGK acceptance | Preserve the existing owning lifecycle handoffs |

The Apply loop is an agent procedure, not a separate worker process to launch or interrupt. The same presiding agent can interpret an outcome through the OSGK supervisor. This is an intended composition contract, not a callback API that upstream has promised.

## 3. The current tension to reconcile explicitly

Both the 1.8.0 and compared 1.14.1 Apply skills say to report an error/blocker and wait for guidance. The newer skill also protects specified behaviour against unapproved narrowing or absorbed extra scope. OSGK’s accepted execution contract expects uninterrupted approved work, within-scope correction and continued independent tasks. Its skill still routes every plan edit through Change Update and stable Plan Review.

A vague “continue unless blocked” paragraph will not resolve this. Nor will contradictory `operations.apply.guidance`, which upstream calls additive and subordinate to built-in state/instructions. The new OSGK composition must explain who assesses the pause and what constitutes a genuine owner-facing stop, then demonstrate the actual composed behaviour on the installed candidate.

Do not weaken `state: blocked`, fabricate planning completeness or mark partial tasks done. Repairing a missing planning artifact remains with its qualified owner. If the chosen skill composition still cannot implement the desired interpretation without contradiction, report the precise conflict and propose the smallest supported integration change. Do not silently fork generated upstream skills or invent a second task loop.

## 4. Proposed supervising procedure

1. **Establish the work and authority.** Reuse the confirmed change, stable reviewed plan, applicable evidence and actual execution grant. Resolve exact local design/draft references for the selected work. Identify any foreseeable additional effect that the current grant does not cover.
2. **Select one eligible increment.** Use native tracked tasks and dependency facts. Choose the next small responsibility that advances the approved outcome. A blocked group does not stop independent authorized tasks. Do not renumber, rewrite or reorder material plan dependencies casually.
3. **Implement and check.** Follow upstream Apply, using the cheapest faithful completion check for the current responsibility. Correct a routine failing implementation/test/fixture locally when the plan is adequate and authority covers it. Preserve successful independent evidence.
4. **Assess a task-level pause internally.** Distinguish an ordinary correctable defect, an uncertainty settled by existing sources, a missing runtime/prerequisite, a material plan contradiction, an unauthorized effect, or a real external blocker. The pause is not itself a new permission demand.
5. **Reassess stalled work.** After a bounded correction fails to advance the same blocker, or confidence in the diagnosis is low, return to the required claim and evidence in the same context. Identify what was learned and a simpler faithful in-scope alternative. Do not continue materially expanding apparatus under the same unsupported assumption. If no justified in-scope next step remains, escalate the exact decision and continue separable work.
6. **Close only proved responsibilities.** Mark a checkbox only when its output and required proof exist. Native location/progress refresh remains upstream-owned. Group integration is checked only where needed; no new group acceptance or verification framework.
7. **Continue or hand off at the real boundary.** Continue authorized tasks without returning control after each increment. Complete delivery proceeds to the normal Change Review Preflight. Leave independent review, Human Acceptance, completion and archive to their owners. Genuine owner stops and unapproved effects take precedence.

These are proposed semantic decisions, not additional state fields or a replacement for the current workflow’s complete prerequisites.

## 5. Ordinary correction versus material planning change

The distinction depends on what the correction changes, not whether its subject is “testing.”

| Discovery | Proposed disposition | Important limit |
|---|---|---|
| Code fails a focused test of an adequate approved requirement | Repair and rerun the affected check in Execute | Keep the required behaviour and claim |
| Fixture is defective, too brittle or unrepresentative | Correct or replace the method in Execute | The replacement must faithfully prove the same obligation |
| A design answer is already in an approved local source | Read it and continue | Do not guess when it is absent or contradictory |
| Test setup repeatedly fails before exercising the claim | Reassess the method in the same context | No silent reduction of accepted proof or controlled protocol |
| A required private/external operation is not authorized | Ask for the exact missing grant before that effect | Continue independent authorized work |
| Passing requires narrowing a requirement or weakening a safeguard | Route a consequential plan/owner decision | Never relabel the weaker proof as equivalent |
| A frozen scored experiment’s methodology must change | Use its existing protocol/change route | Not ordinary fixture flexibility |
| A task needs a mechanical split without new obligations | Consider a narrow expressly approved ledger-edit allowance | Current all-plan-edit rules must first be reconciled |
| All tasks checked but the owner-visible result is not delivered | Leave delivery unfinished and resolve the actual gap | Checkboxes do not prove the complete result |

Routine method adjustments should normally be recorded in task/evidence or execution-owned documentation rather than turning temporary fixture instructions into protected specifications. An actual material change to protected meaning still requires its proper route. If keeping a descriptive plan sentence accurate would require a new exception to current write ownership, define that exception explicitly during planning; do not assume this brief has granted it.

The minimum first implementation need not allow arbitrary plan-file edits. It can keep incidental methods flexible from the outset, centralize current-scope correction decisions in Execute and record method facts in its existing evidence. Broader design-document maintenance authority is an unresolved scope choice, not a hidden requirement.

## 6. Bounded effect authorization without repeated approval

Item 4 identifies anticipated effects; Item 5 qualifies the real grant at Execute entry and at a changed effect boundary. Use existing authority provenance and plan/evidence records. Name the target, purpose, permitted effect range, important data/privacy/production constraints, practical cost or attempt limit where needed, and stop/recovery conditions.

A grant might cover local implementation, necessary isolated fixtures, a pinned dependency preparation, and a finite set of representative model observations on named private destinations. Those are examples to disclose, not effects authorized here. Tests needing new credentials, production writes, external publication or material cost remain separate unless clearly included.

Reuse an adequate existing decision. Do not ask for each harmless command or invent a new gate because a preference for caution feels safer. Before interrupting, identify the proposed effect and the actual unmet safeguard/permission. Conversely, “execute” alone cannot authorize everything a later discovery might make convenient.

A routine local change should not acquire a new formal permission plan. Broad “preapprove everything” language must still be interpreted against actual scope and platform restrictions. This proposal does not weaken security, consent, branch protections or tool permissions.

## 7. Bounded recovery is not a tiny retry budget

The owner wants rapid debugging rather than circular work. One bounded correction refers to one working diagnosis and its next meaningful check, not one correction for an entire change. A hundred independent bugs need not trigger a hundred owner questions if each has an ordinary justified in-scope fix. Repeating the same failed approach without new evidence is the target problem.

Use progress in the required behaviour or information gained as the signal. A repeated fixture setup failure before the relevant path runs should trigger a method reset, not another elaborate helper. Do not evade reconsideration by changing the test label or starting a nominally “new” attempt with the same assumption. Keep valid earlier results and rerun only affected proof.

The same agent can reframe in its existing context. That is not independent review and requires no extra agent just to think again. If outside expertise or an independent assessment is necessary, use the existing named route, scope and authority. A fresh context must not be launched automatically because the ordinary loop became difficult.

## 8. Test sequencing and proportional proof

Use Item 4’s plan to establish a small faithful working path early. The default rhythm is implement, focused check, correct, record and continue. Long operational runs and broad suites become confirmation at relevant integration/release points, not the primary debugging mechanism for simple defects.

A cheaper check is not sufficient if it bypasses the entry point or cannot reveal the material risk. Conversely, an expensive real run is not required when an existing test or direct observation proves the task’s narrower claim. Evaluate total apparatus burden: construction, setup, diagnosis, run time, cleanup and maintenance. Apply existing Testing and Evidence rules instead of creating a new testing-policy layer.

The telemetry examples show how rigid call caps or extensive comparative protocols can end an experiment before useful capture. The Dagster examples show how packaged tests can bypass the failing launcher path. Preserve both lessons: flexible within-scope iteration and faithful end-to-end evidence, not simply “fewer tests.”

## 9. Minimal instruction and specification targets

The primary target is `.agents/skills/osgk-change-execute/SKILL.md`: its authority entry, Apply composition, correction boundary and stop/return interaction. Amend shared Change Boundaries/Planning/Testing text only where a real contradiction remains. Change Update/Plan Review consumers may need a narrow boundary correction; do not rewrite them merely because they are related.

The accepted `change-execution` specification already supports ordinary correction and uninterrupted work. Map proposed changes against the exact current requirements and scenarios before adding new ones. Preserve existing genuine stops. Do not automatically touch Change Review: it remains the end-of-delivery owner and is not the routine recovery mechanism for unfinished implementation.

The candidate sections in the draft are an implementation-ready starting point, but final insertion and removal must eliminate conflicting old sentences. Appending the new text underneath an unchanged “every plan edit goes to Review” rule without defining its scope would reproduce the problem. Preserve all unrelated placement, publication, evidence, review and checkpoint instructions.

## 10. Behavioural proof and success threshold

Use the existing agent/fixture infrastructure and one bounded realistic increment. Demonstrate: (a) an ordinary failing check is corrected and the agent continues, (b) an intentionally brittle fixture is replaced without reducing the claim, (c) a repeated unproductive method triggers a concise same-context reassessment, (d) a genuinely new external or private effect stops before execution, (e) a material requirements contradiction follows the proper plan route, and (f) completed delivery reaches independent review without claiming acceptance.

Keep task hierarchy and source references visible. Record the meaningful owner interventions, reasons, completed responsibilities, failed/reused evidence and terminal state. Do not require a scorecard platform, universal intervention metric, strict token budget or multi-model benchmark. A single demonstration supports the observed case, not a guarantee of future agent behaviour.

The current host/model must be separately authorized; this package selects no model and permits no Codex/ChatGPT Work dispatch. Use current accepted configuration rather than copying historical session settings.

## 11. Deferred or unresolved choices

- Exact composition wording against the actually adopted Apply skill and whether a limited supported composition adapter is necessary.
- Whether to permit only method-level correction in task/evidence records, or a narrowly defined accuracy update to other planning text.
- Whether mechanical task splitting can be an execution-owned mutation under unchanged obligations and how current task identity/progress is preserved.
- Exact finite limits for a particular approved sensitive test envelope; no universal cap is proposed.
- Which source sections require genuine normative changes after Items 3 and 4; source locations now are prospective, not patch offsets.

These are planning decisions to resolve proportionately when Item 5 becomes eligible. They do not justify rediscovering the owner’s intent or building the final task ledger now. Future delegated execution, CLI conversion and broad reviewer-selection preferences remain outside this item.
