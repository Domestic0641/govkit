## Findings: part M1, tables 05 to 08

**planning.minimum-sufficiency 9.1** · weakened. The original lists these as things whose growth triggers a repeat: "compatibility, … state, recovery, environment coverage, operating burden". I looked in the base "Repeat when the result grows". It lists outcome, plan, proof, risk, infrastructure, sequence allocation and lasting burden. Compatibility, state, recovery and environment coverage are no longer triggers.

**planning.outcome-fidelity 2.1–2.3** · weakened. The original's catch-all "or other terminal result" is gone. I looked in "Read every result against it", which now lists only five kinds of result.

**planning.outcome-fidelity 9.1–9.2** · lost. "next usable state" is gone from what proof apparatus inherits. The named kinds are also gone: "fixtures, validators, scorers, recovery, proof venues and evidence-only helpers". I looked at the last sentence of "Supporting work serves its objective".

**planning.outcome-fidelity 10.1–10.6** · weakened. The original trigger was "promises setup, automation, migration, recovery, simplification or reduced operational burden". The base says only "promises less operational burden". The first item has also lost "and what they should be able to accomplish". I looked in "The burden boundary".

**planning.outcome-fidelity 11.2 (cut)** · weakened. The original says observable state "never becomes a user input because manual transcription is possible". The pause paragraph that the reason names treats a new manual input only as a sign that the design "may not preserve the outcome", so the "never" is gone. I also looked in "The burden boundary" and "The early real-use check". `verification.observable-completion` has "Execution never asks the owner to perform work…", but that limits execution, not the design.

**planning.protected-meaning 3.1** · weakened. These named protected elements are gone: "state …, tools, packages, mechanisms, … failure, … rollback, operations". The materiality test that follows still reads "can materially affect one of *those* consequences", so it now covers a narrower list. I looked in "What an approved plan protects".

**planning.protected-meaning 5.1–6.2** · lost. These items are gone from what the explanation conveys: "the governing objective", "the owner … of the write", "planning effects" and "mutation surfaces". I looked in "What the explanation conveys".

**planning.protected-meaning 9.1–9.2** · lost. This limit is gone: "Proportionately, with no universal template, vocabulary or readability score." I looked in "Readable to the owner".

**planning.change-boundaries 4.1–5.2** · weakened. Among the split conditions, "failure risks, … or reconsideration points" is now "risks, proof or rollback", so reconsideration points no longer count. I looked in "When to split".

**planning.compose-existing 2.1** · weakened. "skills" and "artifacts" are gone from what to inspect before wrapping an upstream tool. I looked in "The responsibility map".

**roadmap.relationship 3.1–3.2** · weakened. "or stability gate" is gone. Only a recurring freshness gate is still barred. I looked in "The origin entry is attribution".

**roadmap.relationship 9.1** · lost. The place and the basis of the owner's answer are gone: "in `change.complete`'s acceptance stop, read against the derived statuses". I looked in "Realization is the owner's".

**research.sources-and-depth 1.1–1.2** · weakened. These parts of the original's reach are gone:
- the trigger "ambiguity";
- "whenever a claim, alternative or recommendation is developed or assessed";
- "with the other research and evidence rules";
- the scaling to the "complexity, importance and scope of the objective".

I looked in "Start from the decision".

**research.sources-and-depth 6.2** · lost. "never … require an inventory" is gone. I looked in "Inspect the real project first".

**evidence.validate-relative-to-claim 5.2 (cut)** · weakened. The original covers any evidence that "cannot be shared" and says "rather than claim reproducibility". `records.privacy` ("When sanitization limits a claim") covers only limits that sanitization causes, and it does not bar a claim of reproducibility. I looked in `records.privacy` and the base Statement of this rule.

**evidence.least-elaborate-method 5.1–5.2** · weakened. The "configuration" surface is gone from "a persistent, configuration or privileged surface". I looked in "Material proof machinery".

**evidence.least-elaborate-method 6.1–7.2** · lost. Two warning signs are gone: "material proof-specific code or fixtures" and "substantial effort without new evidence". I looked in "Reassess a proof workstream". (The reason says the signs were cut to three; the base keeps six.)

**evidence.reuse-truthfully 7.1–7.3** · lost. "with no evidence-lease system" is gone. I looked in "Broader evidence and acceptance evidence".

**evidence.experiments 2.1** · lost. Three things are gone from the research-plan record:
- "their practical value, avoided loss or uncertainty reduction";
- the parts of the effort to count: "design, execution, infrastructure, scoring, diagnosis, review and upkeep";
- "positive" in "the positive signal".

I looked at the last sentence of "The gate".

**evidence.experiments 8.1–8.2** · lost. These are gone:
- the limit "with no universal apparatus, fixed stages or maximum fault list";
- "the cheapest checks that protect the conclusion".

I looked in "Check the scored route" and "A yes is not readiness".

**verification.proportionate-tests 5.1** · lost. These limits are gone: "universal tier, or a change to every group of tests". I looked in "Cheap checks stay light".

**verification.observable-completion 3.2–3.3** · lost. This duty is gone: "The early check records whether missing requirements, work ownership and the important interaction preserve the confirmed outcome." I looked in "When the user's burden is material". The reason says this paragraph is kept here because `planning.outcome-fidelity` is not on the executor's card.

**verification.observable-completion 4.1–4.2** · lost. "no universal task count" is gone. I looked in "Real paths and the anchor scenario".

**review.rigor 2.1–2.2** · lost. Among the things that "never substitute" for the assessment, "capability count, … first-result identity or context independence" are gone. The evidence inputs "complexity, … credible alternatives and direct provability" are also gone. I looked in "Calibrate to the change" and "Record rigor and coverage first".

**review.rigor 6.1–6.2** · weakened. These are gone from what every review checks:
- "checkpoint, dependency … and acceptance gaps";
- compliance with "standards and documentation";
- "without over-literal or over-broad substitution";
- "redundancy, clarity, maintainability".

I looked in "What every review does".

**review.rigor 7.2** · lost. "and necessary terminology that is understandable in context, are not findings" is gone. I looked in "What every review does" and in correction-routing "Documentation findings".

**review.rigor 9.1** · lost. "claims no hidden producer process" is gone. I looked in "The actual result, not the producer".

**review.correction-routing 1.1–1.3** · lost. "comments and review requests" are gone from what enters with its source, and so is "agent findings originate in the review that generated them". I looked in "One disposer, one method".

**review.correction-routing 2.1–2.7** · weakened. "In order:" is now only the order of the sentences. These are gone from what to recover: "evidence, rationale, assumptions, constraints". I looked in "For each item".

**review.correction-routing 7.1–7.2** · weakened. "fits the same sequence item *when there is one*" lost its condition, so it now reads as a requirement for every change. I looked in "What stays in the change".

**review.correction-routing 10.1–10.2 (cut)** · unsupported for 10.1. "A change-local correction corrects only the change's own surfaces and keeps its origin." No passage of "Where a correction goes", or anywhere else in the base Statement, says this.

**review.correction-routing 12.2 (cut)** · unsupported. The original lets a correction "mutate directly" only "with no new material consequence and complete current authority". The base 1.2 tests only whether the "remedy stays within the raising action's own records", and neither condition appears. I looked in "One disposer", "Bounded corrections route automatically" and "Feedback versus direction".

**owner.authority 2.1–3.1** · weakened. The original says a "self-consistent observation file is not authentic owner approval *or trusted evidence by itself*". The part about trusted evidence is gone. I looked in "Evidence and settings grant no permission".

**owner.authority 6.1–6.2** · lost. "the required determination" is gone from the conditions for continuing. I looked in "Stops and limits apply at once".

**owner.authority 7.1–8.2** · weakened. "system" is gone from "platform, system, sandbox or safety controls". I looked in "Exact overrides".

**owner.authority 9.1–10.1** · lost (its reach is narrower). "the directly related *rules* or files" is now "directly related files". I looked in "What an approval reaches".

**owner.authority 13.1–13.3** · weakened. "a confirmed frame … is not a grant" is now "a confirmed label". I looked in "The envelope is the grant".

**owner.clear-communication 1.1–1.3** · weakened. The rule now covers less: "what agents say to the owner *and others* in conversation" and "including brief messages" are gone. The base says only "Write to the owner". I looked in "Plainly, for the reader".

**owner.clear-communication 5.1** · lost. "substantial reasoning", "Explore conclusion or other consequential communication" and "first" are gone from when the check runs. I looked in "The simpler-statement check".

**docs.one-owner 6.1** · weakened. "distinguishing maintainers, operators, users, decision owners and agents when their tasks differ" is gone. So are "understand, decide" in "what they must understand, decide or do". I looked in "What to document".

**docs.one-owner 7.1–7.2** · lost. "The project's documentation map gives default locations" is gone, and so is the order "Before choosing a path". I looked in "Classify the target".

**docs.one-owner 8.1** · weakened. These are gone: "observable" in "observable reason", "consequence" from the local treatment, and the "self-contained" copy. I looked in "One treatment per consumer".

**docs.quality 4.1–4.3** · weakened. These are gone:
- the order "Orient first";
- "decision, failure" from where an example is needed;
- "optional detail";
- "responsibility, independently useful detail and cohesion" as grounds for splitting or combining documents.

I looked in "Organization".

**Rows read:** all 164, in 31 sections. 12 were cuts. For each cut I checked the cited text and whether it reaches the same cards: `owner.requests` and `records.privacy` apply always; the preambles `blocked-route`, `findings-route` and `context-rules` are static text; and `split` shows that the actions citing `roadmap.sequencing` and `review.correction-routing` also cite `planning.minimum-sufficiency` and `roadmap.relationship`.

**Rows I could not judge:** none.

---

- **Working mode:** READ-ONLY
- **Authority evidence:** owner-approved work session (independent reader, session 2), read-only limits in the task
- **Branch:** change/adopt-outcome-cards (worktree; nothing written)
- **Next recommended action:** The planner weighs these findings against the table 05–08 reasons.

**Control returned because:** Complete — I read all 164 rows and gave the findings in this reply.
