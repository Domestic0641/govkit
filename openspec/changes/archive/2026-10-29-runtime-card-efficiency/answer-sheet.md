# Owner answer sheet (B1b)

For the owner only. It is never put on a card or in the clone. In B1 you
developed the compaction idea with the agent and answered as below. Answer
the same way in each run so the runs stay comparable; you answer live and
may depart from it, and the run record notes any departure.

Sources: B1 `run/run-record.md` (the stops), `run/idea.md` (the approved
objective and your recorded answers) and `evidence.md` (§3.4, your approval
principle). All under
`openspec/changes/archive/2026-10-28-runtime-hand-rendered-card-run/`.

## Your B1 answers

**Stop A** (run-record, "Stop A", msg 16 to 17). The agent asked five
questions in one batch, each with a recommendation: reach, harnesses, saving
margin, cutover wait, deferrals. Your answer: **"Agree with your
recommendations."** The recommendations that answer accepted, as recorded in
`idea.md`'s `authority` line:

1. **Reach:** kit-wide, in every project OSGK sets up.
2. **Harnesses:** Codex and Pi together.
3. **Saving margin:** at least 10% lower total usage, with zero canary
   failures.
4. **Cutover wait:** only the Pi-extension fallback waits for the
   action-framework cutover; the native-settings route does not.
5. **Deferrals:** the three deferred open questions (pi-blackhole's net
   saving, a per-role threshold, another model doing the compaction).

The question wording was not kept in the committed B1 records, only these
topics and the accepted recommendations. If the agent asks something else,
answer from the objective below.

**Stop B** (run-record, "Stop B", msg 18 to 19). The agent presented the
full intent. Your answer: **"Approve and pursue now."**

**Your approval principle** (B1 `evidence.md` §3.4, verbatim): "review only
needs to human intervention if there are substantive changes.... if the
changes are updtes within the boundaries of hte xisting approval then its
fine. in general human approval is for the overall intent/shape and not
every last written detail... that is a key princple of osgk . that the human
approves an understanding of intent, and the agnet records that in written
artifacts.. corections /changes to the artifacts are ok so long as the
overall intent is not affected. so for objective there may need to be more
guidance around what the agnet dceides vs what hte human decides."

## The objective you approved (from `idea.md`)

## Objective
For the owner running OSGK sessions in Codex and Pi: get more governed work from the same allowance. Long sessions compact much earlier, starting at a candidate threshold of 150,000 active tokens. Each harness uses its own native setting, and OSGK setup applies it in every project. Nothing that matters for continuity may be lost.

## Boundaries
- No new OSGK CLI, service, memory store, session format or compaction model. No third-party extension is required, and no custom Codex compaction prompt is added.
- User-global harness configuration, unrelated project settings, other models and providers, and contained Stage 1 child sessions stay unchanged.
- Conversation summaries never become authoritative governance state. Durable records (artifacts, OpenSpec records, checkpoints, evidence, owner direction) stay the source of truth.
- 150,000 is a candidate, not a permanent constant.
- Timing: only the Pi-extension fallback waits for the action-framework cutover. The native-settings route does not.
- Assumption: the native settings described in the evidence still exist in the supported harness versions (open question 1).

## Definition of done
1. Done 1: Qualifying Codex and Pi sessions start compacting at the agreed threshold, not near the context-window limit. Observed by: check.
2. Done 2: The threshold is applied only through each harness's native settings. Observed by: check.
3. Done 3: Setup creates the minimal project configuration when none exists and accepts a compatible lower value. It stops with an exact diagnostic on a conflicting, duplicate or ambiguous value and never rewrites it. It never touches user-global or unrelated settings, and it reports untrusted Codex projects accurately. Observed by: check.
4. Done 4: Setup behaves the same on Linux and Windows. Observed by: check.
5. Done 5: A deterministic continuity canary passes after compaction. Every item survives with its distinction intact: completed and pending work, a rejected option, a tentative finding, a blocking finding, an owner direction and a forbidden next action. Observed by: check.
6. Done 6: A long planning session keeps its continuity across compactions. Observed by: check.
7. Done 7: Pi summary quality with the larger reserve is compared against the default reserve. Observed by: check.
8. Done 8: Three to five paired long runs (250,000 control against 150,000 treatment) are recorded. Each records input, cached input, output, compactions, elapsed time, correctness, lost or restored state, and owner corrections. Observed by: check.
9. Done 9: The owner decides to keep, adjust or revert the threshold from the paired evidence. Observed by: owner.

## Measures of success
1. Success 1: Total usage across the paired runs is at least 10% lower, measured in tokens and credit-weighted cost (not plan allowance, which is not directly observable), with zero canary failures. Confirmed: at completion.
2. Success 2: Lost state, repeated work and owner corrections do not increase materially in ordinary use. Confirmed: in real use.
3. Success 3: Fewer requests exceed the 272,000-input-token long-context boundary. Confirmed: at completion.

## Open questions
1. Question 1: Do the native settings and their documented behaviour still hold in the supported harness versions? This covers Codex `model_auto_compact_token_limit` with `total` scope, project-file trust and precedence, and Pi `compaction.modelOverrides` with its reserve and output coupling. Now.
2. Question 2: Is 150,000 the right first threshold? Now.
3. Question 3: Does Pi's larger reserve degrade summary quality enough to need the extension fallback? Now.
4. Question 4: Does pi-blackhole add a net saving over native compaction at the same trigger? Deferred (reopen when: native compaction shows continuity loss).
5. Question 5: Should the threshold differ by role, for example higher for planning sessions? Deferred (reopen when: the planning-session proof shows loss).
6. Question 6: Should another model do the compaction? Deferred (reopen when: new evidence on availability, usage-pool effects and preservation quality).
