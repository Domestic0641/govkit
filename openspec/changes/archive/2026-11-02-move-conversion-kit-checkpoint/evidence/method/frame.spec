HW#Model roles ¶1	command:model-roles	as R217; an owner-named pair needs both model and reasoning, and a missing level is asked for (profile:user-selected, as new GW row "An owner-named model overrides the profile")	R217
HW#Configure and resolve a role ¶1	left-to:kit-mechanics	layer order for role resolution; as R219	R219
HW#Configure and resolve a role ¶2	profile:user-selected	the owner-named pair is the highest layer and covers one launch; as R2269	R219
HW#Configure and resolve a role ¶3	left-to:kit-mechanics	change overlay layer; as R219	R219
HW#Configure and resolve a role ¶4	left-to:kit-mechanics	project overlay layer (R219's overlay sentence); as R219	R219
HW#Configure and resolve a role ¶5	left-to:kit-mechanics	host file layer and its seeding by the updater; as R219, R403	R219
HW#Configure and resolve a role ¶6	left-to:kit-mechanics	Kit default layer; as R219	R219
HW#Configure and resolve a role ¶7	left-to:kit-mechanics	R219's no-authority sentence, now for all three overlays; config files grant nothing (owner.authority unchanged); as R219	R219
HW#Configure and resolve a role ¶8	left-to:kit-mechanics	file format, now for every layer file; as R220	R220
HW#Configure and resolve a role ¶9	left-to:kit-mechanics	seeded host file contents and refresh; as R219
HW#Configure and resolve a role ¶10	left-to:kit-mechanics	merge rules now per overlay layer; as R221	R221
HW#Configure and resolve a role ¶14	left-to:kit-mechanics	as R225; malformed file at any layer; profile-invalid asks the owner for a pair (profile:user-selected)	R225
HW#Confirm the launch ¶6	command:model-roles	the preview names the supplying layer; as R232
HW#Owner-approved session launch ¶1	out-of-scope:split	split into the sub-rows below	R238,R238a,R238b,R238c
> Use `.openspec-kit/bin/session-handoff.mjs`	command:session-launch	as R238a
> and for Roadmap Develop and Improvement Capture launches	review:command:session-launch	reverses R238c ("remain manual", superseded:M2): M2 merged roadmap and improvement into the idea.* actions but does not say whether a planning session may be launched; sitting 2 decides (alt. superseded:M2)
> When the helper cannot start a needed session, an approved direct	routing-layer:owner-messages	an owner-approved direct run names its workspace and is checked; as R274
> Apply the configured `launch-approval` policy	command:session-launch	as R238a
> A fresh session is used on entry	superseded:M3	as R238b
> When the owner has approved the transition	command:session-launch	as R238a
> A request for an independent Plan or Change Review	superseded:M3	as R238b
> A Roadmap Develop or Improvement Capture launch is a side launch	review:command:session-launch	the non-change launch's approval, workspace and report; same question as the second piece
HW#Owner-approved session launch ¶11	left-to:kit-mechanics	harness time limit for the helper call; as R247
HW#Owner-approved session launch ¶12	review:command:session-launch	never rerun a returned start; inspect or ask the owner; alt. rule:recovery.bounded
HW#Owner-approved session launch ¶15	review:command:session-launch	non-change launch form; same question as the non-change sub-row of ¶1
HW#Owner-approved session launch ¶16	left-to:kit-mechanics	command template; as R247
HW#Owner-approved session launch ¶17	review:command:session-launch	approval source for a non-change launch; as R243; same question as ¶15
HW#Owner-approved session launch ¶18	review:command:session-launch	launch in another governed project; same question as ¶15
HW#Owner-approved session launch ¶19	left-to:kit-mechanics	command template; as R247
HW#Owner-approved session launch ¶20	review:command:session-launch	helper first for another project; as R273; same question as ¶15
HW#Owner-approved session launch ¶21	review:command:session-launch	non-change packet; as R249; same question as ¶15
HW#Owner-approved session launch ¶23	left-to:kit-mechanics	as R251; adds the brief report after a non-change launch (as R2253)	R251
HW#Work transitions inside a stage ¶3	left-to:kit-mechanics	harness time limit for the helper call; as R271
HW#Work transitions inside a stage ¶5	command:session-launch	as R273; adds non-change launches	R273
HW#Work transitions inside a stage ¶6	routing-layer:owner-messages	as R274; adds naming the workspace and checking the launched cwd before sending	R274
HW#Work transitions inside a stage ¶7	left-to:kit-mechanics	as R275; adds the non-change --target	R275
.openspec-kit/bin/integration-check.mjs	review:left-to:kit-mechanics	new helper for the declared pre-integration check (change ledger testing-and-evidence rows); candidate new command:integration-check whose result change.complete observes
.openspec-kit/bin/openspec-archive-rehearsal.mjs	command:openspec-archive-rehearsal	as R399; adds --run-integration-check (the declared check on the merged tree; change ledger testing-and-evidence rows)	R399
.openspec-kit/bin/osgk-updater.mjs	left-to:kit-mechanics	as R403; the extracted line changed because a line-ending comment now comes first; the helper's role is unchanged and it now seeds the host file (new GW row "The updater seeds the host file")	R403
OH#Apply bounded completion whitespace checks ¶1	command:openspec-archive-rehearsal	as R543; ordinary edits now need the checkpoint whitespace check, which is tool:one-commit (new "Check staged whitespace" rows)	R543
OH#Apply bounded completion whitespace checks ¶4	command:openspec-archive-rehearsal	as R546; wording only	R546
OH#Apply bounded completion whitespace checks ¶5	command:openspec-archive-rehearsal	as R547; adds the change's Markdown outside evidence/ for surplus terminal blank lines	R547
OH#Use the ordinary, inspectable Git procedure ¶5	tool:one-commit	as R603; git diff --check moved to step 5	R603
OH#Use the ordinary, inspectable Git procedure ¶6	tool:one-commit	as R604; adds the checkpoint whitespace check after staging	R604
OH#Use the ordinary, inspectable Git procedure ¶16	superseded:M4	as R614	R614
OH#Check staged whitespace against the base	out-of-scope:no duty	section heading
OH#Check staged whitespace against the base ¶1	tool:one-commit	the route commit's whitespace check replaces bare git diff --check
OH#Check staged whitespace against the base ¶2	tool:one-commit	the immutable base, as R602
OH#Check staged whitespace against the base ¶3	tool:one-commit
OH#Check staged whitespace against the base ¶4	tool:one-commit	captured outputs are never trimmed (rule:evidence.reuse-truthfully unchanged)
OH#Check staged whitespace against the base ¶5	tool:one-commit
OH#Check staged whitespace against the base ¶6	tool:one-commit	findings in unstaged paths are reported, not blocking
OH#Check staged whitespace against the base ¶7	tool:one-commit	the commit report, as R617
OH#Check staged whitespace against the base ¶8	command:openspec-archive-rehearsal	completion's bounded policy stays separate; as R543
OH#Hand off exact state between agents or environments ¶2	review:command:session-launch	as R621; the roadmap and improvement part (was superseded:M2) now launches through the helper; same question as harness-workspaces Owner-approved session launch ¶15	R621
GR#Requirement: Automatic Change Review isolates only the first delivery	out-of-scope:split	requirement; split into the sub-rows below	R1755,R1755a,R1755b
> Automatic Change Review SHALL use one isolated	rule:review.isolation	as R1755a, whose C1 decision and departure D1 (isolated only at Focused, Deep or Adversarial rigor) carry unchanged; adds the explicit owner question (new GR row "Effectively new coverage needs an explicit owner question")
> `Unbounded` coverage SHALL stop	preamble:blocked-route	as R1755b; text unchanged
GR#Requirement: The review helper starts a reviewer only for isolated coverage	command:reviewer-dispatch	as R1866; the guard now precedes option errors	R1866
GR#Requirement: Effectively new coverage needs an explicit owner question	rule:review.isolation	the owner's yes must answer the coverage question; alt. rule:owner.authority
GR#Requirement: Review-helper refusals never change coverage	rule:review.isolation	helper output is not owner authority; bounded rounds need no helper call; alt. command:reviewer-dispatch
GR#Requirement: The review helper names malformed options	left-to:kit-mechanics	helper option errors
GR#Requirement: Session-handoff start instructions state its time limit	left-to:kit-mechanics	harness time limit for the helper call
GW#Requirement: Action finish reviews changed paths and runs focused validation	tool:one-commit	as R1972; the staged whitespace check against the base	R1972
GW#Requirement: Covered lifecycle handoffs launch a Paseo session only with owner approval	review:command:session-launch	as R2236; the Roadmap Develop and Improvement Capture part (was superseded:M2) is the same question as harness-workspaces Owner-approved session launch ¶15	R2236
GW#Requirement: A launched handoff ends with a short launch report	left-to:kit-mechanics	as R2253; adds the brief report after a non-change launch	R2253
GW#Requirement: Agents use the helper first and offer approved direct launches	command:session-launch	as R2256; adds non-change launches	R2256
GW#Requirement: Launch models come from layered owner-configured role profiles	left-to:kit-mechanics	as R2262; four layers	R2262
GW#Requirement: An owner-named model overrides the profile	profile:user-selected	as R2269; adds asking for a missing reasoning level	R2269
GW#Requirement: A launch-approval setting from the managed Kit default decides when the agent asks	command:session-launch	as R2282; highest layer that carries the setting	R2282
GW#Requirement: The helper keeps Paseo stderr off its output	left-to:kit-mechanics	helper output
GW#Requirement: Non-change governed entries launch into the default workspace	review:command:session-launch	same question as harness-workspaces Owner-approved session launch ¶15
GW#Requirement: Non-change launches reuse the lifecycle launch safeguards	review:command:session-launch	same question as harness-workspaces Owner-approved session launch ¶15
GW#Requirement: Direct launches name the workspace and verify the cwd	routing-layer:owner-messages	an owner-approved direct run; as R274
GW#Requirement: Non-change launches need an explicit owner request or offer yes	review:command:session-launch	approval source, as R2237; same question as harness-workspaces Owner-approved session launch ¶15
GW#Requirement: Optional profile layers are skipped when absent and fail closed when malformed	left-to:kit-mechanics	as R2264
GW#Requirement: The updater seeds the host file and never overwrites it	left-to:kit-mechanics	updater, as R403
GW#Requirement: The profile preview names the supplying layer	command:model-roles	as R232
