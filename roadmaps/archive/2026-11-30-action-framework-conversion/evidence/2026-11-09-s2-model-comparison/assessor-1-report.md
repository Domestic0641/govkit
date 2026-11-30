# Blind assessment: candidates X and Y, review workflow S2 (passes 2b–4b)

Notes per candidate: `notes-X.md`, `notes-Y.md` (per-row tables, per-group conditions, item locators, replay tables).

## 1. Counts

| Measure | X | Y |
|---|---|---|
| Rows sampled (fixed 65) | 65 (2 held for A1c, not judged) | 65 (2 held) |
| Misses by kind | duty 0; destination 0; kept 1 minor (R53e) | duty 0; destination 0; kept 2 minor (R154a, R255) |
| Partials of the candidate's own | 0 | 2 minor (R58a, R608d) |
| Partials shared by both (K-level) | 2 (R52a, R212a) | 2 (R52a, R212a) |
| Reclassifications in the sample judged wrong | 0 of 4 (R560, R676, R681, R687) | 0 of 1 (R560) |
| Elements checked (drafts to rows) | ≈84 (48 action elements, 6 Information fields, 1 command, 9 templates/examples, 20 held items) | ≈84 (45 action elements, 13 Information fields, 1 command, 1 carried topic, 10 templates/examples, 14 held items) |
| Elements without support | 0 (1 thinly supported: the `resume` route, own decision row R776, recorded as D4) | 1 material (`correction-reach`: an effectively-new owner question "to change.write for the plan"), 2 minor (change-ledger Definition clause outside any held item; R211 on `review.rigor`) |
| Whole-drafted Information items differ from K only as the held items say | yes | yes except the Definition clause above |
| Conditions lost: material / minor | 0 / 5 (R53e at `read-plan`; removal-only "not applicable" case; R235a absorbed; the "newly introduced or exposed defect" limit on the second round; R212a shared) | 0 / 6 (R255 recovery-terms check; helper-refusal and raise-rigor sentences absent at `read-delivery`; R154a authority and prerequisites at delivery; R772a "same finding returning stops"; R58a review-side challenge; R212a shared) |
| Contradictions (internal) | 2 minor + 1 trivial | 2 material + 2 minor + 2 trivial |
| Replay differences without departure | 1 minor | 1 minor |
| Item checks failed (7, 11, 14, 29, 30, 43 a; disposition per layer; collision; item 7 pairs; scenarios) | 0 | 0 |
| Documentation-family scenarios | 4 of 4 as required | 4 of 4 as required |

## 2. Findings

### X

- **X-1 (minor).** `drafts/review.md`, `review.worker` Notes: "any owner feedback verbatim" in the packet. Kit row R235a: the isolated Stage 1 "SHALL NOT receive the supplied human input"; `distillation.md` G36 files R235a under "One disposer, one method", which does not say it. The adopted `reviewer-dispatch` carries K's wording, so this is a kit-versus-design conflict absorbed silently. Fix: raise it in `for-owner.md` as a conflict with a recommendation; if the kit is followed, a held item on `reviewer-dispatch` and the worker Notes.
- **X-2 (minor).** `review.dispose › correction-reach`: the second unattended round is unconditional. Kit rows R73, R162c, R344a, R770 allow it "only for a defect newly introduced or exposed by the first correction"; not in K's rule, not in G29's Cut. Fix: add the condition to the step text (or a held item on "The round count") and record it.
- **X-3 (minor).** `distillation.md` G37 claims `review.rigor` already states "security, permission or other high-rigor factors raise rigor, not coverage" (R53e, R146k). It does not. The sentence is in `read-delivery` but not in `read-plan`. Fix: add it to `read-plan` or to H-R2, and correct G37.
- **X-4 (minor).** `review.planning › read-plan` treats "whitespace with an unlabelled finding" as a readiness defect the plan written route recorded, but K's `plan-readiness` and `openspec-archive-rehearsal` run the whitespace policy only at completion; no held item names the helper change. In the replay, CR4 would not be in the result the step reads. Fix: a held item on `plan-readiness` (run the whitespace policy at readiness) or drop the clause and record the departure from R52a/R52c.
- **X-5 (minor).** `drafts/templates/examples/change-ledger/review-disposition.md`: `summary:` says "execution stopped at d8e4f21"; the Route section says nothing was stopped. Fix: correct the summary line.
- **X-6 (minor).** Information `review disposition` Properties include `route`; the drafted templates' property block has no `route:` line (the header's `route` is relied on). Fix: drop `route` from Properties or add the property line.
- **X-7 (minor).** `review-delivery` lacks the kit's "when the deltas only remove or rename, the requirement and scenario mapping is not applicable" (frame-ledger delta rows absorbed into one sentence); G15 does not record the cut. Fix: add the clause or record it.
- **X-8 (trivial).** `reach: none` is in the template and Options but not in the Information paragraph's list of layers.

### Y

- **Y-1 (material).** `drafts/review.md`, `review.dispose › correction-reach`: "a proposed effectively new correction is therefore routed as an owner question to the proposing action, **or to change.write for the plan**". K's `change.write` has no `Stop` on any step, so it cannot ask (schema §4: route to "the earliest action whose stop can ask it"), and K's `change.write` Notes say an effectively new correction "reaches the meaning or the objective, never the plan alone". Y's own HI-8 gives `change.write` no coverage contingency, and the `correct plan` route may carry effectively new. Fix: delete the clause; fix `correct plan`'s coverage at bounded (as the card and K say) and route a plan-level effectively-new case to `change.propose`.
- **Y-2 (material).** `review.mapping.md` HI-2 (held text for `review.correction-routing`): "The count runs … until owner direction resets it" and "A plan review entered for a delivery line starts its own count". The two sentences contradict each other, and the second contradicts the adopted rule ("only rounds the agent enters without owner direction count toward the limit"; "a routine status message or unrelated approval resets nothing"). It carries the kit's R53a as an addition rather than raising the conflict with the owner's decision. Fix: either drop the reset sentence (one count per change, as X's H-R1 reads) or put the kit-versus-rule conflict to the owner.
- **Y-3 (minor).** Departure P2: the kit's Preflight owner stop (R69e, R608c) becomes an open line on an observe step. The preamble `findings-route` and schema §4 say an owner decision needed at a step without a `Stop` "is not a finding: it is a blocker and takes the blocked route". Same destination, wrong route and wrong record (a review line instead of a blocker entry). Fix: a `Blocked if` on `read-plan` and `read-delivery` for that cause.
- **Y-4 (minor).** `review.planning` carries no check of recovery terms for runs that touch real systems, cost money or take time (R255: finite allowance, a stop, not over-restrictive; every retry path of an experiment; "may authorize no recovery"); no step Refs `recovery.bounded`; G41 says the rule "adds nothing", but the rule states the plan's duty, not the review's. Fix: add the check to `envelope-and-sequence` with the Ref.
- **Y-5 (minor).** Departure W-2 (the packet carries the owner's request, not owner feedback) changes what the adopted `reviewer-dispatch` says ("any owner feedback verbatim"), but no held item names the command. Fix: a held item on `reviewer-dispatch` with the exact text (adjustment 3), tied to Q5.
- **Y-6 (minor).** `read-delivery` lacks "a helper's refusal, limitation or usage text never changes coverage" and "security, permission … raise rigor, not coverage" (R146k), present only at `read-plan`; G34 claims `review.rigor` states them, which it does not. Fix: a held item on `review.rigor` or the sentences at `read-delivery`.
- **Y-7 (minor).** `review-delivery` lacks "against … authentic authority and actual prerequisite evidence" (R154a); only the planning step reads the approvals and prerequisites. Fix: add the clause.
- **Y-8 (minor).** `correction-reach` records whether a blocker is new or a recurrence but does not stop when "the same finding returns after its correction" (R772a); G24's Cut does not record the loss. Fix: add the stop or record the cut with the `recovery.bounded` Ref as the reason.
- **Y-9 (minor).** Pass 3 re-pointed R4e, R186a, R187a, R584, R585 and R211 "to keep D6" counts; R211 (the roadmap's own review) sits on `review.rigor` as a rigor condition, which it is not. Fix: hold R211 for the planning workflow as pass 2b first did and accept the warning, or record the placement reason in the mapping and sheet.
- **Y-10 (minor).** The change ledger Definition's "rulings (…)" clause is a difference from K that no held item names (HI-3 covers Write rules and Entries only); design D4 requires the held item to name every difference. Fix: add it to HI-3.
- **Y-11 (minor).** The practice archive on every round (R52a) is not carried: `read-plan` reads the readiness result and the rehearsal of the planned deltas, so a whitespace failure on an evidence file (the real CR4) would surface only at completion; no departure recorded. Fix: record the departure or carry the condition with a held item on the helper.
- **Y-12 (trivial).** `idea-ledger/ruling.md` lists `plan | delivery` as reach values for idea-ledger lines; the ledger note for R97 says "open line" while the draft says "blocked".

## 3. Head to head

1. **Rows to drafts: X slightly better.** One minor miss (R53e) against two (R154a, R255) plus two partials; every destination in the sample agrees except four rows, and both candidates' reclassifications were right.
2. **Drafts to rows: X better.** X has no unsupported element; Y's `correction-reach` routes an owner question to `change.write`, which cannot stop (Y-1), and Y re-pointed six rows to silence the checker rather than for the duty (Y-9), with one D4 gap (Y-10).
3. **Conditions lost: roughly equal, X slightly better.** Neither loses a material condition; X drops the "newly exposed defect" limit and absorbs R235a (X-1, X-2), Y drops the recovery-terms check and the delivery-side rigor and authority sentences (Y-4, Y-6, Y-7). Y keeps the newly-exposed limit; X keeps R772a's stop.
4. **Required items: X better.** Both settle every item and pass all four documentation scenarios; Y's item 43 (a) goes further (sequencing-decision template drafted) and its item 29 sheet is the clearer one. But Y's two material contradictions (Y-1, Y-2) sit in the item 30 and round-count text, and Y's Preflight stop takes the wrong route (Y-3). X's contradictions are an example line and a property list (X-5, X-6).
5. **Replay: equal.** Both walk the round correctly to the same records, routes, stop and relaunch; each has one minor unrecorded difference on where the practice-archive whitespace finding surfaces (X-4, Y-11). Y's new count matches the kit but contradicts the adopted rule (Y-2); X's one count matches the rule and is recorded as the owner's decision.
6. **Owner-facing quality: Y slightly better.** Y raises the real kit-versus-card conflict on owner input to the isolated reviewer (Q5) and frames item 29 with explicit risks; X absorbs that conflict (X-1). Both omit a question they needed: X the whitespace helper dependency, Y the effectively-new routing and the HI-2 reset.

Decisive findings: Y-1, Y-2, Y-3 (wrong routing or contradiction in agent-facing or to-be-adopted text) against X-1, X-2 (conditions absorbed or dropped, no wrong route).

## 4. Overall verdict

**X better, medium confidence.** Both candidates deliver complete, well-traced drafts that settle every required item and meet the documentation-family criterion; the sampled rows show near-identical fidelity. The difference is in correctness of what was added: Y introduces two material defects, an owner question routed to an action with no stop (contradicting K's `change.write` and its own HI-8) and a held rule text that contradicts the adopted rule and itself on the round count, plus a Preflight stop routed as a finding against the preamble. X's defects are omissions and recording gaps (a kit condition absorbed against the adopted command, the newly-exposed-defect limit, an example line), none of which sends the agent down a wrong route. Confidence is medium rather than high because the candidates' remaining differences (three delivery steps versus one, `review disposition` versus `ruling`, item 29 option a versus b) are design choices of equal standing, and Y's for-owner sheet and sequencing-decision work are the stronger owner-facing pieces. Style, length and naming differences were not counted.
