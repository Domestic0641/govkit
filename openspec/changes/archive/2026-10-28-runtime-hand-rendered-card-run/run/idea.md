version: 1
kind: intent
record: idea
idea: optimize-harness-context-compaction
action: idea.intent
route: pursue now
date: 2026-10-28
session: c207c1c0-3460-4c7d-9268-bc02eea97b88
source: improvements/features/optimize-harness-context-compaction/improvement.md and support-brief.md; specs governed-work, change-execution, roadmap-development, toolkit-installation; idea inventory; owner conversation
purpose: define and approve the owner's objective for compacting long OSGK harness sessions earlier, so research can settle its open questions
authority: owner, 2026-10-28: "Agree with your recommendations." (kit-wide reach; Codex and Pi together; at least 10% lower total usage with zero canary failures; only the Pi-extension fallback waits for the action-framework cutover; the three deferrals) and "Approve and pursue now." to the intent as presented
base: 4e09241630c21ea497401112ea1979fa19fc4e60
summary: Get more governed work from the same allowance by having OSGK sessions in Codex and Pi compact much earlier, at a first candidate of 150,000 active tokens. Each harness's own native setting does it (Codex `model_auto_compact_token_limit` with `total` scope; Pi `compaction.modelOverrides`), and OSGK setup prepares or checks it in every project without losing continuity. Concerns harness configuration and setup (toolkit-installation's rule on `.pi/settings.json`, project `.codex/config.toml`) and continuity after compaction (governed-work, change-execution). It adds no OSGK compaction machinery. State: intent approved, sent to research; no change exists.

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

## Evidence at hand
Supplied research report, entry 1 in `ideas/optimize-harness-context-compaction/research.md`.
