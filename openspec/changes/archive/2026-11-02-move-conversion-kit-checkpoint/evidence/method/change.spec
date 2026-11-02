.agents/skills/osgk-change-initiate/SKILL.md#Writes, validation, and checkpoint ¶2	out-of-scope:split	split into the sub-rows below	R76
> - Run strict OpenSpec validation	command:plan-readiness	as R76; plan coherence is the writer's review-plan-fidelity
> and the [checkpoint whitespace check]	tool:one-commit	replaces git diff --check; the route commit's staged whitespace check (frame "Check staged whitespace" rows)
.agents/skills/osgk-change-update/SKILL.md#Writes, validation, and checkpoint ¶2	out-of-scope:split	split into the sub-rows below	R56,R56a,R56b
> - Re-read affected plan coherence	action:change.write/step:review-plan-fidelity	as R56a; text unchanged
> and run strict OpenSpec validation	command:plan-readiness	as R56b
> and the [checkpoint whitespace check]	tool:one-commit	replaces git diff --check; the route commit's staged whitespace check (frame "Check staged whitespace" rows)
TE#Run the project's declared pre-integration check	out-of-scope:no duty	section heading
TE#Run the project's declared pre-integration check ¶1	out-of-scope:pointer	ownership and adoption pointer
TE#Run the project's declared pre-integration check ¶2	left-to:project	the project's optional declaration; its format is the helper's
TE#Run the project's declared pre-integration check ¶3	left-to:kit-mechanics	declaration format
TE#Run the project's declared pre-integration check ¶4	left-to:kit-mechanics	declaration format
TE#Run the project's declared pre-integration check ¶5	left-to:kit-mechanics	declaration format
TE#Run the project's declared pre-integration check ¶6	left-to:kit-mechanics	declaration validation
TE#Run the project's declared pre-integration check ¶7	review:left-to:kit-mechanics	the helper's result record; candidate new command:integration-check (frame row for integration-check.mjs)
TE#Run the project's declared pre-integration check ¶8	left-to:kit-mechanics	run mode
TE#Run the project's declared pre-integration check ¶9	left-to:kit-mechanics	run mode
TE#Run the project's declared pre-integration check ¶10	left-to:kit-mechanics	run mode
TE#Run the project's declared pre-integration check ¶11	review:left-to:kit-mechanics	pass/fail semantics; would be the candidate command's observation
TE#Run the project's declared pre-integration check ¶12	review:action:change.complete/step:*	Complete gates the archive on the check; held for A1c
TE#Run the project's declared pre-integration check ¶13	review:action:change.complete/step:*	the pre-archive run on the merged tree (command:openspec-archive-rehearsal --run-integration-check); held for A1c
TE#Run the project's declared pre-integration check ¶14	review:action:change.complete/step:*	the rerun on the integrated tree; held for A1c
TE#Run the project's declared pre-integration check ¶15	review:action:change.execute/step:verify-units	Execute runs and records it; Complete gates; Review confirms the record (alt. action:review.delivery/step:review-delivery); held for A1a, A1b, A1c
TE#Run the project's declared pre-integration check ¶16	review:action:change.complete/route:blocked	a failing check makes no effect and is recorded; held for A1c
TE#Run the project's declared pre-integration check ¶17	review:action:change.complete/route:blocked	held for A1c
TE#Run the project's declared pre-integration check ¶18	review:action:change.complete/route:not-accepted	a change-side defect returns to Execute; a T-only invalid declaration is a blocked cause for the owner; held for A1c
TE#Run the project's declared pre-integration check ¶19	review:action:change.complete/route:blocked	pointer to the recovery paragraph; held for A1c
TE#Run the project's declared pre-integration check ¶20	review:action:change.complete/step:*	held for A1c
TE#Run the project's declared pre-integration check ¶21	review:rule:owner.authority	an exact owner waiver recorded "waived", never a pass
TE#Run the project's declared pre-integration check ¶22	review:action:change.complete/route:blocked	recovery after an archive; held for A1c
TE#Run the project's declared pre-integration check ¶23	review:action:change.complete/step:record-completion	the "none declared" record by Execute and Complete; held for A1a, A1c
TE#Run the project's declared pre-integration check ¶24	left-to:project	the project keeps its command self-contained and proportionate
