# Decisions: adoption of the remaining drafts (roadmap item A4b)

## Draft items not spliced

- Not spliced: `drafts/routing.md` › Preamble › `open-items`: the draft holds only the changed elements of the adopted preamble topic `open-items`. Routing held item H-R2 carries them as edits to that topic (register AD76), and OP-P116, OP-P117, OP-P118 make them. S2 compared the two: the operations carry the Statement's four paragraphs and the drafted Kit source, which H-R2 did not list and S2 added. The drafted Summary describes only the addition, and the topic keeps its own.
- Not spliced: `drafts/routing.md` › Actions › `idea.intent`: the draft holds only the changed elements of the adopted action `idea.intent`. Routing held item H-R1 carries them as edits to that action (register AD77), and OP-P106, OP-P107, OP-P108, OP-P109, OP-P110, OP-P111, OP-P112, OP-P113, OP-P114, OP-P115 make them. S2 compared the two: every drafted step addition, option, Ref, route and Notes paragraph is carried, in H-R1's words where the two differ (the Notes).
- Not spliced: `drafts/routing.md` › Information › `idea-ledger`: the draft holds only the Write rules passage "Disposition entry.". Routing held item H-R3 carries it, with its other edits, as edits to `idea-ledger` as `drafts/review.md` carries it (register AD89). OP-P42, OP-P43 and OP-P44 make them on that copy, which OP-P48 splices; the passage is in OP-P44, whole.
- Not spliced: `drafts/routing.md` › the opening paragraph "What the routing layer is": it is not an item. OP-P85 adds it to the opening text of `framework.md`, whole (register AD100).
- Not spliced: `drafts/review.md` › Information › `change-ledger`: `drafts/complete.md` holds the same item with two additions merged, and that copy is the one spliced (OP-P35). Every sentence of this copy is in it (register AD5, AD57).
- Not spliced: `drafts/routing.md` › Rules › `routing.focus-reminder`: the rule is held in reserve and is not adopted. Its Status says that it is adopted only if the live check fails without it and passes with it, and that check has not run. Its text stays in `history/adopted-drafts/routing.md` (register AD87).

## The sweep (S2)

One line for each sweep entry of `sweep.md`. `placed` names the item that carries the kit's statement. `outside` gives the class: `v1-only` (today's mechanism, which ends at cutover), `runtime` (machinery the runtime roadmap builds), `no-behaviour` or `project`. "Sessions row" means a row of `conversion/sessions/rows.md`. Row ids without a ledger name are rows of the section's own ledger.

### planning

- **SW1** · placed · The provisioning of the change's place stays with command `change.write` (R1222, as R47). The added launch of the continuation by name is command `session` › "`start`" of `drafts/sessions.md`, where the target is named in the call (sessions row DR6); a change planned in its idea's planner session needs no continuation launch (`sessions.planner-session`).
- **SW2** · placed · Only the way the owner's yes is passed changed. `sessions.launches` › "Record the approval once" carries the duty (sessions rows DR5, SD1). Rows R1223 and R1223a to R1223d keep the destinations of R61 and R61a to R61d.
- **SW3** · outside: v1-only · "Step 0 is local only" limits the external advisor task, which decision M7 replaced. Row R1224, `superseded:M7`.
- **SW4** · outside: no-behaviour · The added sentence points to another section of the same skill. What it points to is SW10 to SW12. Row R1225, `superseded:M10`.
- **SW5** · placed · The entry inventory of merged leftovers, listed for the owner and released by exact branch, is `sessions.cleanup` › "Listed with a recommendation" and "When the list is shown" (sessions row SD10). Row R1226, `rule:sessions.cleanup`, declared in the planning `catalogue-additions.md`.
- **SW6** · placed · Four paragraphs moved and did not change. Rows R1227 to R1230, with their pieces, keep the destinations of R129 to R132.
- **SW7** · placed · The added sentence puts the candidate list and the release request in the approval request: `sessions.cleanup` › "When the list is shown" (sessions row SD10). Rows R1231 and R1231a to R1231c keep the destinations of R133 and R133a to R133c.
- **SW8** · placed · Three paragraphs moved and did not change. Rows R1232 to R1234 keep the destinations of R134 to R136.
- **SW9** · placed · A review-only entry asks for the release separately. `sessions.cleanup` removes each listed leftover only on the owner's answer, and that answer releases exactly what it names ("Listed with a recommendation"; sessions row SD10). Row R1235.
- **SW10** · placed · No cleanup command runs inside the worktree it removes, and a kept local default branch is reported: `sessions.cleanup` › "From where" and "Report" (rows R1237, R1238). The release file is the helper's transport (row R1239, `command:branch-cleanup`). Sessions rows SD10 and SD11.
- **SW11** · placed · Only what the owner released is removed, whether or not anything is published: `sessions.cleanup` › "Listed with a recommendation" and "A later answer" (row R1244). The calls and the release file are `branch-cleanup`'s (rows R1241 to R1243).
- **SW12** · placed · The separate publication of a roadmap branch is replaced by decision M2 (rows R1246, R1247). What stays true of every integration is in command `integrate`: the paths come from `integrate-paths`, a manual merge or push never replaces the command, and `stopped` or `partial` is not success (rows R1248, R1250, R1252; sessions row SD11). The release file is `branch-cleanup`'s (rows R1249, R1251).
- **SW13** · placed · The return reports each cleanup candidate as removed or kept, and the local default's outcome: `sessions.cleanup` › "Report" (sessions row SD11). Rows R1253 and R1253a to R1253c keep the destinations of R155 and R155a to R155c.
- **SW14** · placed · As SW5: `sessions.cleanup` › "Listed with a recommendation" and "When the list is shown" (sessions row SD10). Row R1254.
- **SW15** · placed · As SW10 and SW11: `sessions.cleanup` › "From where" and "A later answer" (sessions row SD10). Row R1255.
- **SW16** · placed · As SW12: command `integrate` (sessions row SD11). Row R1256.
- **SW17** · placed · As SW13: `sessions.cleanup` › "Report" (sessions row SD11). Row R1257.

### frame

Most of these changes are the launch, session and cleanup changes that roadmap item A6b read when it drafted `drafts/sessions.md`. The line names the drafted item that carries each one.

- **SW18** · corrected · The usage line gains `--practice`: the helper may reuse the pass of the practice archive. The drafted `integration-check` said that a pass before the archive is never reused. Its Definition now gives the reuse and its four conditions (OP-P6, OP-P7). Row R2380.
- **SW19** · placed · The provisioning helper's usage line gains the branch prefix. Command `worktree`, Definition, last sentence, as held item H-S7 words it (OP-E56; sessions row SD13). Row R2381.
- **SW20** · placed · As SW19: `worktree`, Definition, last sentence (OP-E56; sessions row SD13). Row R2382.
- **SW21** · placed · Eight paragraphs moved and did not change. Rows R2383 to R2390 keep the destinations of R205 to R212.
- **SW22** · placed · `sessions.launches` › "The launch setting" and "Record the approval once" (sessions rows DR5, SD1). Row R2391.
- **SW23** · placed · `sessions.launches` › "The launch setting" (the original request alone is not the yes) and "Record the approval once" (sessions rows DR5, SD1). Rows R2392 to R2395, `rule:sessions.launches`, declared in the frame `catalogue-additions.md`.
- **SW24** · outside: no-behaviour · A new heading with no statement of its own. Row R2396.
- **SW25** · placed · `sessions.launches` › "Who approves which launch" (sessions row DR4). Row R2397.
- **SW26** · placed · `sessions.launches` › "Who approves which launch", with the sentence after its table, and "The model" for the escalation (sessions row DR4). Row R2398.
- **SW27** · placed · Three paragraphs moved to the new section and did not change. Rows R2399 to R2401 keep the destinations of R232, R233 and R2310.
- **SW28** · placed · Every session starts through the interface, and a limit is reported with the packet: `sessions.launches` › "Only through the interface" (sessions rows DR2, DR10). Rows R2402 and R2402a to R2402h keep the destinations of R2311 and its pieces; R2402b, R2402c and R2402h are held for the routing layer and have rows in `conversion/routing/held-rows.md`.
- **SW29** · placed · `sessions.launches` › "Who approves which launch", "The model" and "The launch setting" (sessions row DR4). Row R2403.
- **SW30** · placed · The removed paragraph forbade running `start` again. Its replacement is the retry rule of `sessions.launches` › "A refused or uncertain start" (sessions row DR10; SW32). No new row; R2313 is superseded.
- **SW31** · outside: v1-only · Today's helper's call syntax. Row R2404, `left-to:kit-mechanics`.
- **SW32** · placed · `sessions.launches` › "A refused or uncertain start"; what is checked before any effect is command `session` › "What `start` checks first" (sessions rows DR10, SD2, SD3). Row R2405.
- **SW33** · placed · The receiver gets only what it needs and takes no limit or authority from the sender: preamble `context-rules`, and `sessions.launches` › "The new session's label". Row R2406.
- **SW34** · placed · Command `session` › "The packet" and "`start`" (sessions row SD9). Rows R2407, R2407a and R2407b; R2407b is held for the routing layer and has its row in `held-rows.md`.
- **SW35** · outside: v1-only · Today's helper's call syntax. Row R2408.
- **SW36** · placed · `sessions.launches` › "The launch setting" (sessions row DR4). Row R2409, held for the routing layer, with its row in `held-rows.md`.
- **SW37** · placed · Command `session` › "`start`": the target is named in the call, from any checkout (sessions row DR6). Row R2410, `command:session`, declared in the frame `catalogue-additions.md`.
- **SW38** · outside: v1-only · Today's helper's call syntax; the duty is `sessions.another-repository` › "A qualified checkout on this host". Row R2411.
- **SW39** · placed · Command `session` › "The packet". Row R2412, held for the routing layer, with its row in `held-rows.md`.
- **SW40** · outside: v1-only · The literal text of today's packet header. What a packet holds is command `session` › "The packet" (sessions row SD9). Row R2413.
- **SW41** · placed · The two return routes are command `session` › "`return`" and `sessions.route-kinds`. Row R2414, `superseded:M3`.
- **SW42** · placed · The setting applies to a return as to a launch: `sessions.launches` › "The launch setting". Row R2415.
- **SW43** · placed · The added clause lets a work return reach a planner in any worktree of the repository. In the design a `return` goes to the session that started the work, wherever it runs: `sessions.orchestration` › "A project's own sessions". Row R2416.
- **SW44** · placed · The removed paragraph is replaced by `sessions.launches` › "Only through the interface" and "A session outside a route" (sessions rows DR7, SD5). No new row.
- **SW45** · placed · The offered direct launch is gone from the kit. `sessions.launches` › "A session outside a route" keeps the offer, through the interface only (sessions rows DR2, DR7). No new row.
- **SW46** · placed · `sessions.orchestration` › "A project's own sessions"; command `session` › "`return`" (sessions row DR8). Rows R2417 to R2420; the label names are the Paseo adapter's.
- **SW47** · outside: v1-only · Today's helper's call syntax. Row R2421.
- **SW48** · placed · `sessions.launches` › "The model" (ask once when the owner's choice is missing or unclear) and "A session outside a route" (sessions rows DR7, DR9). Row R2422.
- **SW49** · outside: v1-only · The list of today's helper operations. The design's operations are command `session`'s. Row R2423.
- **SW50** · placed · `sessions.launches` › "Limits" (sessions row DR3). Rows R2424, R2425.
- **SW51** · placed · The wait of up to sixty minutes, in calls of ten: `reviewer-dispatch`, Definition, as held item H-S12 words it (OP-P25), with `sessions.waiting` (sessions row SD7). Row R2426.
- **SW52** · placed · A stall or the ceiling gives no partial result: `sessions.waiting` › "When a short wait ends badly" (sessions row SD7). Row R2427.
- **SW53** · outside: v1-only · The command's call syntax. Row R2428.
- **SW54** · placed · `branch-cleanup`, Definition, the sentence on declared families, as held item H-S9 words it (OP-P40; sessions row SD12). Row R2429.
- **SW55** · placed · Four paragraphs moved and did not change. Rows R2430 to R2433 keep the destinations of R502 to R505.
- **SW56** · placed · As SW54 (OP-P40; sessions row SD12). Row R2434.
- **SW57** · placed · Command `integrate` takes its paths from `integrate-paths`; the roadmap-only publication itself is replaced by decision M2. Row R2435.
- **SW58** · placed · Command `integrate`: no other merge or push replaces it, and `stopped` or `partial` is not success (sessions row SD11). Row R2436.
- **SW59** · placed · The per-message frame is superseded by the owner's decision of 2026-11-15; `routing.focus` › "Static rules" and "No label" replace it (routing row DR1). Rows R2437, R2437a, R2437b, with rows in `held-rows.md`.
- **SW60** · placed · `sessions.launches` › "Only through the interface" and "Limits" (sessions rows DR2, DR3). Rows R2438, R2438a, R2438b; R2438b has its row in `held-rows.md`.
- **SW61** · placed · `sessions.waiting` › "When a short wait ends badly": neither a stall nor the ceiling gives a partial result (sessions row SD7). Row R2439.
- **SW62** · placed · As SW51: `reviewer-dispatch` as H-S12 words it (OP-P25). Row R2440.
- **SW63** · outside: v1-only · What today's instructions must say about the helper's time limits. Row R2441.
- **SW64** · placed · `sessions.waiting` › "A short session: wait in your turn" and "When a short wait ends badly" (sessions row SD7). Row R2442, `rule:sessions.waiting`, declared in the frame `catalogue-additions.md`.
- **SW65** · placed · `sessions.launches` › "Who approves which launch" and "Record the approval once" (sessions row DR4). Row R2443.
- **SW66** · placed · Command `session` › "The packet" (sessions row SD9). Row R2444.
- **SW67** · outside: v1-only · The operations that today's Paseo implementation exposes. Row R2445.
- **SW68** · placed · `sessions.launches` › "Limits" (sessions row DR3); where the limits are listed today is the kit's own document structure. Row R2446.
- **SW69** · placed · The choice among several workspace records is the Paseo adapter's layout (sessions row SD8). Row R2447.
- **SW70** · placed · `sessions.launches` › "A session outside a route" (sessions rows DR7, SD5). Row R2448.
- **SW71** · placed · The removed requirement is replaced by SW84: `sessions.launches` › "The model" (sessions row DR9). No new row.
- **SW72** · placed · `sessions.launches` › "The launch setting" and "Record the approval once" (sessions row SD1). Row R2449.
- **SW73** · outside: v1-only · The session title's format; the name carries no approval words and no note (command `session` › "`label`"; sessions row SD9). Row R2450.
- **SW74** · placed · What an agent may change between calls: `sessions.launches` › "A refused or uncertain start" (sessions row DR10). Row R2451.
- **SW75** · placed · As SW74: look for the session first, and run the call again only when there is none. Row R2452.
- **SW76** · outside: v1-only · Today's role labels. The design's label is command `session` › "`label`". Row R2453, `superseded:M3`.
- **SW77** · placed · `sessions.launches` › "Where a session runs"; the Paseo workspace is the adapter's layout (sessions row SD8). Row R2454, with its row in `held-rows.md`.
- **SW78** · placed · The removed requirement covered the direct launch, which is gone: `sessions.launches` › "Only through the interface" (sessions row DR2). No new row.
- **SW79** · placed · `sessions.launches` › "Who approves which launch", with the sentence after its table (sessions row DR4). Row R2455, with its row in `held-rows.md`.
- **SW80** · placed · As SW19 (OP-E56; sessions row SD13). Row R2456.
- **SW81** · placed · Command `session` › "`start`" (sessions row DR6). Row R2457.
- **SW82** · placed · Command `session` › "What `start` checks first" (sessions row SD6). Row R2458.
- **SW83** · placed · `sessions.launches` › "Only through the interface" (sessions rows DR2, SD5). Row R2459.
- **SW84** · placed · `sessions.launches` › "The model" (sessions row DR9). Row R2460.
- **SW85** · placed · Command `session` › "What `start` checks first" (sessions row SD2). Row R2461.
- **SW86** · outside: v1-only · The helper's help text. Row R2462.
- **SW87** · placed · Command `session` › "What `start` checks first": it derives only what it can prove (sessions rows SD2, SD8). Row R2463.
- **SW88** · placed · `sessions.launches` › "A refused or uncertain start" (sessions rows DR10, SD3). Row R2464.
- **SW89** · placed · Command `session` › "`return`" and "`close`" (sessions row SD4). The kit now finds the planner anywhere in the repository; the design's `return` goes to the session that started the work (SW43). Row R2465.
- **SW90** · placed · `sessions.orchestration` › "A project's own sessions"; the label names are the Paseo adapter's (sessions row DR8). Row R2466.
- **SW91** · placed · Command `session` › "`return`" (sessions row DR8). Row R2467.
- **SW92** · corrected · The practice archive's result now holds the checked tree, so that the later check can reuse the pass. The `integration-check` Definition now says what the second call is given (OP-P6). Row R2468.
- **SW93** · outside: v1-only · Today's helper's usage text. Rows R2469 to R2476.

### change

- **SW94** · outside: v1-only · The changed words name the argument that passes the owner's yes to today's helper. The launch approval itself is `sessions.launches` › "The launch setting" (SW2, SW22). Rows R449 and R449a to R449d keep the destinations of R62 and its pieces.
- **SW95** · placed · The new paragraph condenses the paragraphs that SW96 removes. Rule `verification.proportionate-tests` already carries each duty: "Tests earn their cost", "Expensive groups", "Cheap checks stay light" and "Retention and broad runs". Row R450.
- **SW96** · placed · The removed paragraphs were condensed into one (SW95), and no duty went with them. The rule keeps its fuller wording, which agrees with the kit. No new row.
- **SW97** · outside: project · The test-suite contract is guidance for a project's own testing: the standard says that the project's runner or check enforces it and that no kit workflow checks it. This includes "Only down", which lets an ordinary change lower a limit and never raise one. Rows R451 to R459.
- **SW98** · outside: project · The host test lock is guidance that a project's own runner enforces, and the lock script is not kit payload. This includes "Agents never wrap a command in `flock` by hand". Rows R460 to R465.
- **SW99** · corrected · Only Change Complete runs the check now. The drafts had Execute run it and Review verify its record: `change.execute` route `tasks done` (OP-P1), `review.delivery` step `review-delivery` (OP-P4) and command `integration-check` (OP-P6). Row R466.
- **SW100** · corrected · Complete may reuse the pass of its practice archive. The drafted step said that a pass before the archive never carries over: `integration-check` (OP-P6) and step `links-and-integration-check` (OP-P9). Row R467.
- **SW101** · corrected · Who runs the check: `change.execute` now runs the tests that cover what it changed, and the failing part after a recorded failure (OP-P1). Rows R468 and R468a to R468c.
- **SW102** · corrected · The reuse, its four conditions and the record `reused from <practice tree id>`: `integration-check` (OP-P6, OP-P7), step `links-and-integration-check` (OP-P9), step `record-completion` (OP-P10), the Notes (OP-P11). Row R469.
- **SW103** · corrected · A correction to an archived change appends a passing rerun of the failing part, not a fresh pass of the whole check: route `tasks done` (OP-P1) and step `review-delivery` (OP-P4). Row R470.
- **SW104** · corrected · Only Complete records `none declared`: `review-delivery` no longer reads that line from Execute (OP-P4), and `integration-check` says who calls it (OP-P6). Row R471.

### review

- **SW105** · corrected · An archived correction's record now holds a rerun of the failing part, not a fresh result of the whole check: `review.delivery` step `review-delivery` (OP-P4). Row R780.
- **SW106** · corrected · Review confirms the recorded rerun and runs no test. The drafted step compared a pass with the correction's tree: `review-delivery` (OP-P4). Row R781.
- **SW107** · corrected · The no-defect finding rests on the rerun: `review-delivery` (OP-P4). Row R782.
- **SW108** · placed · The wait across several calls: `reviewer-dispatch`, Definition, as held item H-S12 words it (OP-P25), with `sessions.waiting` › "A short session: wait in your turn" (sessions row SD7). Row R783.
- **SW109** · corrected · Step 9 of today's delivery review is gone: Review reads no pre-integration record. The drafted `read-delivery`, `review-delivery` and Notes still read and verified one (OP-P3, OP-P4, OP-P5). The flag on a declaration edit now applies only to an archived correction (OP-P4). No new row.
- **SW110** · placed · As SW108 (OP-P25). Row R784.
- **SW111** · outside: v1-only · Today's helper's call syntax. Row R785.
- **SW112** · placed · `sessions.launches` › "A refused or uncertain start" (sessions rows DR10, SD7). Row R786, `rule:sessions.launches`, declared in the review `catalogue-additions.md`.
- **SW113** · placed · The removed paragraph forbade running `start` again. `sessions.launches` › "A refused or uncertain start" replaces it (SW112). No new row.
- **SW114** · placed · `sessions.waiting` › "A short session: wait in your turn": call again while the review runs, never start a second reviewer, and change nothing in the worktree until the final result (sessions row SD7). Row R787, `rule:sessions.waiting`, declared in the review `catalogue-additions.md`.
- **SW115** · placed · A stall gives no partial result: `sessions.waiting` › "When a short wait ends badly", and the Effects of `reviewer-dispatch` (sessions row SD7). Row R788.
- **SW116** · placed · Sixty minutes in all, the five-minute stall and the reviewer that nobody waits for: `sessions.waiting` › "When a short wait ends badly", with `reviewer-dispatch` as H-S12 words it (OP-P25; sessions row SD7). Rows R789 and R789a to R789c.
- **SW117** · corrected · Review does not run the declared check on an archived correction: `review-delivery` (OP-P4). Row R790.
- **SW118** · corrected · The requirement that Review verify the recorded result is removed: `read-delivery` (OP-P3) and `review-delivery` (OP-P4). No new row.
- **SW119** · corrected · The requirement to flag every declaration edit is removed. The drafted step keeps the flag for an archived correction only, as the kit does (OP-P4). No new row.
- **SW120** · placed · As SW115. Row R791.
- **SW121** · placed · As SW116 (OP-P25). Row R792.
- **SW122** · outside: v1-only · What today's instructions must say about the helper's time limits. The duty itself is SW114's. Row R793.
- **SW123** · placed · `sessions.waiting` › "A short session: wait in your turn" and "When a short wait ends badly" (sessions row SD7). Row R794.

### execute

- **SW124** · corrected · Each task line is now one line of under 100 characters. The drafted start line asked for a separate sentence: `execute.worker` step `do-task` (OP-P26) and `change.execute` step `verify-units` (OP-P27). Row R440.
- **SW125** · corrected · The start line's form: `do-task` (OP-P26). Row R441.
- **SW126** · corrected · The completion line's form: `verify-units` (OP-P27). Row R442.
- **SW127** · corrected · The counts and the blocked suffix stay; the completion line that carries them changed form (OP-P27). Rows R443, R443a, R443b.
- **SW128** · corrected · The example shows the new form of both lines (OP-P26, OP-P27). Row R444 is an example and carries no duty.
- **SW129** · corrected · The archived correction appends a rerun of the failing part and never runs the full check: `change.execute` route `tasks done` (OP-P1). Row R445.
- **SW130** · corrected · After a failure that Complete recorded, Execute reruns the failing part: route `tasks done` (OP-P1) and the Blocked-if of `plan-executable` (OP-P2). Rows R446, R446a, R446b.
- **SW131** · corrected · Before its commit Execute runs the tests that cover what it changed, and not the declared check: route `tasks done` (OP-P1), the Notes of `review.delivery` (OP-P5), and the evidence template (OP-P14, OP-P15, OP-P16). Rows R447 and R447a to R447g.
- **SW132** · placed · As SW95: rule `verification.proportionate-tests` already carries the condensed paragraph. Row R448.
- **SW133** · placed · As SW96: no duty went with the removed paragraphs. No new row.
- **SW134** · outside: project · As SW97. Rows R449 to R457.
- **SW135** · outside: project · As SW98. Rows R458 to R463.
- **SW136** · corrected · As SW99 (OP-P1, OP-P4, OP-P6). Row R464.
- **SW137** · corrected · As SW100 (OP-P6, OP-P9). Row R465.
- **SW138** · corrected · As SW101 (OP-P1). Rows R466 and R466a to R466c.
- **SW139** · corrected · As SW102 (OP-P6, OP-P9, OP-P10, OP-P11). Row R467.
- **SW140** · corrected · As SW103 (OP-P1, OP-P4). Row R468.
- **SW141** · corrected · As SW104 (OP-P4, OP-P6). Row R469.
- **SW142** · corrected · The archived correction reruns the failing part: route `tasks done` (OP-P1). Rows R470, R470a, R470b.
- **SW143** · corrected · The requirement on a failing check before the checkpoint is removed with the check. Route `tasks done` keeps the same duty for a failing test (OP-P1). No new row.
- **SW144** · corrected · As SW130 (OP-P1, OP-P2). Row R471.
- **SW145** · corrected · As SW131 (OP-P1, OP-P5, OP-P14, OP-P15, OP-P16). Row R472.

### complete

- **SW146** · corrected · The last passing practice result is saved as one file, and its path is recorded once: `change.complete` step `ready-to-archive` (OP-P8) and `record-completion` (OP-P10). The other pieces of the paragraph did not change; their rows R328 and R328a to R328o keep the destinations of R66 and its pieces.
- **SW147** · corrected · The helper may reuse the practice pass, and only the helper decides: `integration-check` (OP-P6), step `links-and-integration-check` (OP-P9) and the Notes (OP-P11). Rows R329 and R329a to R329n; R329b is held for the routing layer and has its row in `conversion/routing/held-rows.md`.
- **SW148** · corrected · The call on the integrated tree names the saved practice result: `integration-check` (OP-P6) and `links-and-integration-check` (OP-P9). Rows R330, R330a, R330b.
- **SW149** · corrected · Every run ends `pass` or `reused`, or is exactly waived: `integration-check` (OP-P6) and `links-and-integration-check` (OP-P9). Rows R331, R331a, R331b.
- **SW150** · corrected · The practice run reports what the reuse needs, and Complete saves it outside the repository: `integration-check` (OP-P6) and `ready-to-archive` (OP-P8). Row R332.
- **SW151** · corrected · A pass before the archive may be reused as `reused`; a waiver never carries over: `integration-check` (OP-P6), `links-and-integration-check` (OP-P9) and the Notes (OP-P11). Row R333.
- **SW152** · corrected · A reused result is recorded as reused and never as a pass, and an unavailable saved result does not stop Complete: `links-and-integration-check` (OP-P9), `record-completion` (OP-P10), the Completion entry of `change-ledger` (OP-P12) and its template (OP-P13). This is one of the two accepted requirements that A6a recorded as "not in ledger". Row R334.

### segments

The segments add no ledger row. Each line says where the changed statement is carried.

- **SW153** · corrected · A project may set `reuse-practice-pass: false`. The `integration-check` Definition now names the key and when a project sets it (OP-P6).
- **SW154** · corrected · The status `reused`, which is never a pass on the new tree: `integration-check`, Definition (OP-P6).
- **SW155** · corrected · When the kit runs the check, and that the earlier pass may be reused: `integration-check`, Definition (OP-P6).
- **SW156** · outside: v1-only · The recovery text of today's Pi extension for a command that reached its time limit. In the design the agent calls `osgk session wait` again while a review runs, and never starts a second reviewer (`sessions.waiting` › "A short session: wait in your turn").
- **SW157** · corrected · The declaration's optional key `reuse-practice-pass`: `integration-check`, Definition (OP-P6).
- **SW158** · outside: runtime · How the helper validates the declaration file. The command's contract stays: an invalid declaration gives `invalid-declaration` with the reason. The list of allowed keys is the runtime's.
- **SW159** · corrected · The result record's statuses now include `reused`: `integration-check`, Definition (OP-P6).
- **SW160** · corrected · The helper reuses a matching practice pass under four conditions, and otherwise runs the check and names the first condition that failed: `integration-check`, Definition (OP-P6).
- **SW161** · outside: project · The specification `repository-test-limits` binds this repository's own test suite. A project that installs the kit gets none of it.
- **SW162** · outside: project · As SW161: the host lock that this repository's own test runner takes.
- **SW163** · outside: project · The specification says what the testing standard must contain. The standard's own text is SW97 and SW98, which the kit states as guidance that each project enforces.
- **SW164** · corrected · Execute and Review neither run nor check the declared check: `change.execute` route `tasks done` (OP-P1), `review.delivery` step `review-delivery` (OP-P4) and `integration-check` (OP-P6).
- **SW165** · corrected · An archived correction appends a passing rerun of the failing part: route `tasks done` (OP-P1) and `review-delivery` (OP-P4).
- **SW166** · corrected · Only Complete records `none declared`: `review-delivery` (OP-P4) and `integration-check` (OP-P6).
- **SW167** · corrected · As SW166 (OP-P6). The mechanics row K141 describes the helper, which did not change here.
- **SW168** · corrected · Only Change Complete runs the declared check: OP-P1, OP-P4, OP-P6 and OP-P7.
- **SW169** · outside: project · A reporting workflow for this repository's own tests. The requirement itself says that no governed step depends on its result.

## Entries left open (S2)

One line for each register entry that was marked `needs placing` or that P1 left, in the register's order. "Following AD<n>" means that the other entry was decided first. "agent wording" marks text that this sitting wrote because the record gives a decision and no words. Operation ids are those of `ops/20-placing.md` (`OP-P`) and `ops/10-exact.md` (`OP-E`).

- **AD5** · The copy of `change-ledger` in `drafts/review.md` is not spliced: `drafts/complete.md` holds the same text with the acceptance and completion additions merged, and that copy is spliced (OP-P35). The Template line that review H-I2 leaves to A4b is added to it (OP-P28), and its Kit source says what was merged (OP-P33, OP-P34).
- **AD6** · `idea-ledger` is spliced from `drafts/review.md` in place of the adopted item (OP-P48), with the Template line of the review disposition entry that review H-I4 leaves to A4b (OP-P46, OP-P47).
- **AD23** · The two explicit `blocked` routes are deleted (OP-P59, OP-P61), with the Notes sentence that announces the deletion (OP-P60, OP-P62). The default route of `blocked-route` applies; `read-plan` and `read-delivery` keep their `Blocked if`.
- **AD24** · no operation: the held words cannot be adopted as written. They make the Context of `idea.intent` and `change.propose` read `review disposition.coverage`, and the framework check refuses both lines, because its contingent form reads no entry name with a space in it ("is not one of same, fresh, fork or contingent"; "parser forms: two-record contingency" also fails). The checker is under `openspec-kit2/bin/`, which this sitting may not edit. The two Context lines and the Notes sentences that explain them stay as adopted. Listed in the handoff under "Return to planning"
- **AD25** · agent wording · The sequencing decision entry gains the optional property `of` (OP-P46) and its template line (OP-P49). The Write rules already say that a line resolved as a single change is resolved in this entry; one clause adds what `of` names (OP-P44). "A6 designs the routing side": the routing draft adds nothing to this entry.
- **AD26** · Following the choice above: the `blocker` entry is declared on `change-ledger` (OP-P29, OP-P32) and on `idea-ledger` (OP-P45, OP-P46, agent wording), with a template for each (OP-P41; OP-P55, OP-P56, agent wording), and `blocked-route` names the ledger (OP-P54).
- **AD27** · The item did not say whether its words replace the sentence "At completion it also runs the bounded whitespace policy …" or join it. They join it, before it, because they widen the policy to every run and the sentence keeps what is special to completion. Its opening becomes "At completion, under the same policy:" (agent wording), so that the two do not contradict each other. The source note "(R1, audit AF-1)" is left out of the text (OP-P200).
- **AD28** · The words go after the sentence that names the CLI command. The half that reaches `openspec-preflight` is one sentence there, after the sentence on Status (agent wording). The source note is left out of the text (OP-P202, OP-P203).
- **AD29** · Following AD31, which is decided first: the task standard goes in `write-plan` after "…from repository-local sources:" and before "each task names its proof", with the source note left out. The same operation adds the clause on the plan's marks (AD268) and the Ref to `work.delegation` (OP-P215, OP-P216).
- **AD30** · Following AD31: the words go after the quoted anchor, without the source note, and `work.delegation` goes last among the step's rules (OP-P217).
- **AD31** · The paragraph "One task, one worker." follows the Statement's one paragraph, and Applies becomes `linked`. The source note is left out. The rule's Status stays `owner` and it gets no Intent: the item leaves both for the owner, and part 4 of the owner sheet lists them (OP-P211, OP-P212, OP-P216).
- **AD36** · Following AD26: the drafted template is copied to `K/templates/change-ledger/blocker.md` (OP-P41). Its opening comment no longer says that the ledger is undecided (OP-P39).
- **AD37** · The template is copied to `K/templates/change/tasks.md`. That is the path the drafted file chose and says it shares with C1, and no other path is recorded; C1 may move it (OP-P313).
- **AD42** · The paragraph goes after "How to escalate". The record's numbering is kept, because the owner's leave to drop it is not recorded. Its lead says which sessions it covers, and its last sentence states the owner's words of item 4 as a rule (agent wording for both). The owner's quoted words and dates of items 4 and 5 go to Kit source. `work.delegation` gains nothing, as the item says (OP-P213, OP-P214).
- **AD43** · Joined to the copy of `change-ledger` that is spliced, the one in `drafts/complete.md`: the properties (OP-P29) and the sentence, after the sentence the held item names (OP-P30).
- **AD44** · Following AD26: the entry's content is the "Blocker entry." paragraph of `change-ledger` (OP-P32), with the properties `task`, `step`, `of` and `safety` (OP-P29).
- **AD45** · Joined to the copy of `change-ledger` that is spliced (OP-P31). The held sentence on the pre-integration check's entry is replaced, because `change.execute` no longer runs that check (SW131, SW145). The closing source note is left out of the text.
- **AD48** · The sentence goes after the one that names the `reviewer` keys, without its source note (OP-P204).
- **AD49** · The citation goes last among the step's rules, in the operation that carries AD29 (OP-P216).
- **AD50** · Following AD26: the explicit `blocked` route of `change.execute` is deleted (OP-P63), and its Information line is in the "Blocker entry." paragraph of `change-ledger` (OP-P32).
- **AD51** · The drafted route already lists only one evidence entry. That entry is no longer the pre-integration check's: OP-P1 rewrites the line.
- **AD52** · The Definition's anchor ends inside a sentence, so the words follow that whole sentence. The Effects clause "no repository write beyond that line" is replaced as given. The closing source note is left out of both (OP-P209, OP-P210).
- **AD57** · Spliced in place of the adopted item (OP-P35), after the held additions are written into it: OP-P28 to OP-P34.
- **AD65** · The words go last in the Definition, before "Never agent-facing.", in the operation that carries AD110. Their pointer "(H-D2)" is left out (OP-P136).
- **AD66** · The first part replaces the quoted clause. The second goes at the end of the Definition. The knock-on in `plan-readiness` is its own operation (OP-P200, OP-P201).
- **AD67** · The words go at the end of the Definition (OP-P205).
- **AD68** · agent wording · With AD150, which changes the same Definition: the sentence on declared families joins the Definition of sessions H-S9, and the replacement "or by `integrate` in its local-only mode" is applied to that text (OP-P40).
- **AD69** · Following AD26: the sentence joins the "Blocker entry." paragraph (OP-P32), and `stop` joins the entry's properties (OP-P29). The clause "which the adopted completion entry rule held" is history and is left out.
- **AD70** · The sentence on the round limit is the one that begins "The round: two correction rounds run unattended". The words follow it (OP-P179).
- **AD71** · The words go at the end of `correction-reach`, after AD70's, in the same operation. The Notes clause is added as given (OP-P179, OP-P180).
- **AD74** · The property line goes last among the property lines, after `safety` (OP-P36). The two additions follow the line each section already has (OP-P37, OP-P38).
- **AD76** · The first two parts have quoted anchors. The four paragraphs go at the end of the Statement, in the draft's order, with the sentence of AD203. The drafted item's Kit source joins the topic's Kit source, without its last sentence, which points to the held item. The drafted Summary describes only the addition and is not adopted: the topic keeps its own (OP-P116, OP-P117, OP-P118).
- **AD77** · Each part of routing H-R1 is applied as given. Where it names no position: the route **left for now** follows **pursue now** and **withdraw** follows **route elsewhere**, in the draft's order; the sentence "A route elsewhere that writes the disposition has nothing left to route …" follows the sentence it continues; the second Notes paragraph goes at the end of the Notes; a Ref addition goes last in its kind. The template line is withdrawn in the held item and is not added (OP-P106, OP-P107, OP-P108, OP-P109, OP-P110, OP-P111, OP-P112, OP-P113, OP-P114, OP-P115).
- **AD79** · Spliced after `routing.entry-action`, the last `routing.*` rule that `framework.md` holds, as design D4 places a new `routing.*` rule (OP-P64).
- **AD83** · Spliced after `routing.feedback`, in the draft's order (OP-P65).
- **AD84** · Spliced after `routing.primary-idea-first` (OP-P66).
- **AD85** · Spliced after `routing.close-with-a-trace` (OP-P67).
- **AD86** · Spliced after `routing.follow-up-outcomes` (OP-P68).
- **AD87** · no operation: the rule is held in reserve and its Status says "not adopted". It is adopted only if the live check fails without it and passes with it, and that check has not run. A "Not spliced" line records it.
- **AD88** · Spliced last among the Information items (OP-P80). The template is the block under the drafted item, written to `K/templates/follow-ups/follow-up.md` (OP-P57, OP-P58).
- **AD89** · The edits are made to the copy of `idea-ledger` in `drafts/review.md`, which is spliced: `superseded` in three places (OP-P42, OP-P43, OP-P44), and the passage "Disposition entry." after the sentence that lists the values of `outcome` (OP-P44).
- **AD90** · Spliced last among the Facts (OP-P81).
- **AD91** · Spliced after `execution-stop` (OP-P82).
- **AD92** · Spliced after `session` (OP-P84).
- **AD93** · The item is in the section that P1 copies whole to `docs/cutover-adapter.md`, as design D4 places it (OP-E36).
- **AD94** · The item is in the section that P1 copies whole to `docs/cutover-adapter.md`, as design D4 places it (OP-E36).
- **AD95** · The item is in the section that P1 copies whole to `docs/cutover-adapter.md`, as design D4 places it (OP-E36).
- **AD96** · The item is in the section that P1 copies whole to `docs/cutover-adapter.md`, as design D4 places it (OP-E36).
- **AD97** · The item is in the section that P1 copies whole to `docs/cutover-adapter.md`, as design D4 places it (OP-E36).
- **AD98** · The item is in the section that P1 copies whole to `docs/cutover-adapter.md`, as design D4 places it (OP-E36).
- **AD99** · The item is in the section that P1 copies whole to `docs/cutover-adapter.md`, as design D4 places it; AD158 replaces its text first (OP-E36).
- **AD100** · The paragraph joins the opening text of `framework.md` (OP-P85). The parser keeps no text between `# Rules` and its first rule, so the opening text is the nearest place a reader of the rules passes.
- **AD102** · `superseded` (OP-P50, OP-P53), who writes the entry (OP-P51), and the two sections after "How far it got", the template's last section (OP-P52). The block starts at the margin, as the held item says.
- **AD103** · Each part of routing H-R6 is applied as given. The text of `approve-meaning` goes at the end of the step's text. The added Notes sentence follows the sentences on the two escapes. A Ref addition goes last in its kind (OP-P123, OP-P125, OP-P126, OP-P127, OP-P128, OP-P129, OP-P130).
- **AD104** · The paragraph "Follow-ups" goes before "The acceptance entry", after the paragraph on routed owner questions, which gains its clause. The other parts have quoted anchors. Ref additions go last in their kind (OP-P151, OP-P155).
- **AD105** · With AD280, which is decided first: the action's explicit `blocked` route is dropped, so the two additions to that route go elsewhere. "Decided by: add `record-completion`" is met by the step's new "Blocked if", and the stop kind "an unanswered follow-up" joins the blocker entry's paragraph. The paragraph "The follow-ups" goes before "After a recorded stop". The pointer to `drafts/routing.md` in `record-completion` is dropped, because the topic is now in the same file (OP-P32, OP-P150, OP-P152, OP-P153, OP-P154, OP-P158).
- **AD106** · no operation: with AD107. The framework check refuses a return route that drafts `follow-ups` ("drafts `follow-ups`, but no caller commits it"), because no route of the caller lists the record. Routing H-R13 says the checker is to resolve it as it resolves a blocker entry, and that is C1's. The line on the return route and the Expects line are held together. The preamble topic `follow-ups`, "Workers", still tells a worker what to return. Listed in the handoff under "Return to planning"
- **AD107** · no operation: with AD106, for the same reason, for `research.execute` and `idea.research`
- **AD110** · Following AD129 and AD138 (the commands `session-label` and `session` are spliced): the Definition sentence is replaced as given, in one operation with the other edits to the same Definition (AD65, AD245, AD246, AD256), and the phrase in `record-header` is replaced as given (OP-P136, OP-P138).
- **AD111** · The two sentences go in §5 after the list of conditional records, which AD267 rewrites in the same operation. The clause for §6b joins its list after "any blocker that stopped this action" (OP-P309, OP-P310).
- **AD112** · The text goes at the end of each step's text. Ref additions go last in their kind (OP-P133, OP-P134).
- **AD113** · Following AD50: the action's explicit `blocked` route is dropped, so the two changes to its Information are made in the blocker entry's paragraph of `change-ledger`. The other parts are applied as given, and the Ref addition goes last in its kind (OP-P32, OP-P160, OP-P163).
- **AD114** · The anchor that is found three times is changed once, in the copy of `change-ledger` that is spliced (`drafts/complete.md`). The other parts have quoted anchors (OP-P177, OP-P178, OP-P181).
- **AD115** · The words go at the end of step `review-delivery`, the step that verifies the delivery, with the Ref (OP-P173).
- **AD116** · The step text is added at the quoted anchors, and the Ref additions go last in their kind. The sentence on an isolated review names no step: it goes at the end of `read-plan`, which sets the review up and already cites `review.isolation` (agent wording) (OP-P169, OP-P170, OP-P171).
- **AD117** · Following AD268 and AD162, which are decided first: the words are those of sessions H-S21 (a), Context `same` and Profile `executor` (OP-P166).
- **AD118** · agent wording · Following AD268: the `worker` profile says that `change.execute` has the `executor` profile, and that `execute.worker` runs at the level the plan marks. The level names themselves are C1's (execute mapping, Q7, "Owners"), so `model-roles` gains none here (OP-P220, OP-P221).
- **AD119** · no operation: an open point for S3, which adopts the DIRECT wording (routing H-A4b-3). The live proof is the later live sitting's
- **AD120** · no operation: an open point for S3, which states that the label write shows the label it replaces (routing H-A4b-4)
- **AD121** · no operation: an open point for S3, which decides each part of routing H-A4b-5
- **AD122** · no operation: an open point for S3, which decides each of the entries of routing H-A4b-6
- **AD124** · no operation: needs design. Moving an active change under a new sequence is not designed (open question O12), and no recorded decision gives a rule for it. Listed in the handoff under "Return to planning"
- **AD127** · The rule is spliced first of the `sessions.*` rules, after the last `routing.*` rule. No state line is added: design D5 says when one is proposed, and S3 checks the rule against the adopted routing rules (OP-P69).
- **AD128** · Spliced after `sessions.planner` (OP-P70).
- **AD129** · Spliced after `sessions.planner-session` (OP-P71).
- **AD130** · Spliced after `sessions.route-kinds` (OP-P72).
- **AD131** · Spliced after `sessions.context` (OP-P73).
- **AD132** · Spliced after `sessions.owner-questions` (OP-P74).
- **AD133** · Spliced after `sessions.launches` (OP-P75).
- **AD134** · Spliced after `sessions.from-a-follow-up` (OP-P76).
- **AD135** · Spliced after `sessions.waiting` (OP-P77).
- **AD136** · Spliced after `sessions.orchestration` (OP-P78).
- **AD137** · Spliced after `sessions.cleanup` (OP-P79).
- **AD138** · Spliced after `sequence-status` (OP-P83).
- **AD139** · The adapter is in the section that P1 copies whole to `docs/harness-adapters.md`, as design D4 places it (OP-E37).
- **AD140** · The adapter is in the section that P1 copies whole to `docs/harness-adapters.md`, as design D4 places it (OP-E37).
- **AD141** · The adapter is in the section that P1 copies whole to `docs/harness-adapters.md`, as design D4 places it (OP-E37).
- **AD142** · Following AD130 (`sessions.context` is spliced): both parts are applied as given (OP-P87, OP-P88).
- **AD143** · Following AD130 and AD138: the two trailer lines join the trailer block, and the paragraph on what they mean follows the paragraph on trailers (OP-P89, OP-P90).
- **AD145** · Following AD129 and AD138: the Definition is replaced whole (OP-P91).
- **AD146** · Following AD129 and AD138: the Effects are replaced whole (OP-P92).
- **AD147** · Following AD145 and AD146: the sentence joins the Kit source (OP-P93).
- **AD150** · Following AD136 (`sessions.cleanup` is spliced): the Definition is replaced whole, with AD68 (OP-P40).
- **AD151** · Following AD136: the Effects are replaced whole (OP-P86).
- **AD152** · Following AD138: the sentence is replaced as given (OP-P94).
- **AD153** · Following AD134 and AD138: the Definition sentence on waiting is replaced as given (OP-P25).
- **AD154** · Following AD131 (`sessions.owner-questions` is spliced): the sentence is added as given (OP-P95).
- **AD155** · Following AD131: part (a) is applied as given. The clause of part (b) was in the explicit `blocked` route, which AD50 drops, so it is changed where that route's Information now is, in the blocker entry's paragraph of `change-ledger` (OP-P32, OP-P96).
- **AD156** · Both parts are applied as given. The last sentence of "Where it is kept", on the stand-in file, is kept, because the command does not exist until the runtime builds it (OP-P97, OP-P98).
- **AD157** · Following AD85 and AD136: the four parts are applied as given (OP-P99, OP-P100, OP-P101, OP-P102).
- **AD158** · Following AD138: the item is replaced as given, in the draft, before the section is copied to `docs/cutover-adapter.md` (OP-P103).
- **AD159** · Both parts are applied as given (OP-P104, OP-P105).
- **AD162** · Following AD142: Context `same` and Profile `executor`, and the profile `executor` after `worker`, as given. The roadmap's outcome for this item still says "Context `fresh`" (the owner's decision of 2026-11-15). Sessions H-S21 is the later record, was answered yes by the owner, and says that it changes that clause: `same` with the profile `executor` starts the executor fresh at the first entry and resumes it later. Part 1 of the owner sheet says so (OP-P165, OP-P166, OP-P221).
- **AD163** · Following AD86 and AD127: both sentences are applied as given (OP-P300, OP-P301).
- **AD165** · no operation: the adopted card it edits is replaced by the spliced draft (OP-E1), and AD166 makes the same change on the drafted card (OP-E60, OP-E61)
- **AD175** · no operation: the four example files under `K/templates/examples/` are replaced by the drafted copies (the copy operations of AD12, AD14, AD16 and AD38), and AD176 makes the same changes in those copies. None of the old words is left in the built result
- **AD177** · Following AD130: each of the thirteen paragraphs goes at the end of its action's Notes. For `idea.intent`, whose drafted card is partial and not spliced, it goes in the adopted card (OP-P115, OP-P122, OP-P131, OP-P135, OP-P137, OP-P157, OP-P164, OP-P168, OP-P172, OP-P175, OP-P176, OP-P180, OP-P219).
- **AD179** · Following AD77: the Ref addition is made in the operation that carries AD77's Ref additions to the same step. The other lines of the item change nothing (OP-P109).
- **AD180** · Following AD138: the Ref addition is made. The other lines of the item change nothing (OP-P120).
- **AD184** · The item changes no field. The note "needs helper …, to build" is carried by the helper list of `docs/rule-mechanics.md`, which names the steps that wait for each helper (OP-P312).
- **AD185** · The Ref additions are made. The note "needs helper …, to build" is carried by the helper list of `docs/rule-mechanics.md`, which names the steps that wait for each helper (OP-P160, OP-P162, OP-P312).
- **AD186** · Following AD138: the Ref addition is made (OP-P167).
- **AD187** · The Ref additions are made, in the operations that carry AD104 and AD105. The note "needs helper …, to build" is carried by the helper list of `docs/rule-mechanics.md`, which names the steps that wait for each helper. The four facts the item says are "not yet in a catalogue" get no id here: the handoff lists them (OP-P151, OP-P152, OP-P153, OP-P312).
- **AD188** · The Ref addition is made. The note "needs helper …, to build" is carried by the helper list of `docs/rule-mechanics.md`, which names the steps that wait for each helper (OP-P170, OP-P312).
- **AD189** · The item changes no field. The note "needs helper …, to build" is carried by the helper list of `docs/rule-mechanics.md`, which names the steps that wait for each helper (OP-P312).
- **AD191** · The item changes no field. The note "needs helper …, to build" is carried by the helper list of `docs/rule-mechanics.md`, which names the steps that wait for each helper (OP-P312).
- **AD192** · The one sentence goes once, at the end of the Definition, with its subject named (agent wording for the subject). One operation carries it with AD199, on the copy of the item that is spliced (OP-P275).
- **AD193** · The one sentence goes once, at the end of the Definition, with its subject named (agent wording for the subject), with AD215. The note "needs helper …, to build" is carried by the helper list of `docs/rule-mechanics.md`, which names the steps that wait for each helper (OP-P276, OP-P312).
- **AD195** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number (OP-P250).
- **AD196** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number (OP-P251).
- **AD197** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number (OP-P252).
- **AD198** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number (OP-P253).
- **AD199** · With AD192: its sentence on writes is the second half of the same sentence (OP-P275).
- **AD202** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number. The note "needs helper …, to build" is carried by the helper list of `docs/rule-mechanics.md`, which names the steps that wait for each helper. The fact "Whether a checkout is another repository" gets no id here: the handoff lists it (OP-P254, OP-P312).
- **AD203** · The sentence joins the first of the four paragraphs that AD76 adds, with its subject named (agent wording for the subject) (OP-P117).
- **AD204** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number (OP-P255).
- **AD205** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number (OP-P256).
- **AD206** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number. The fact "Current branch" gets no id here: the handoff lists it (OP-P257).
- **AD207** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number. The fact "Current branch" gets no id here: the handoff lists it (OP-P258).
- **AD208** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number (OP-P259).
- **AD209** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number (OP-P260).
- **AD210** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number (OP-P261).
- **AD211** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number (OP-P262).
- **AD212** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number (OP-P263).
- **AD213** · no operation: the rule is not adopted (AD87), so its sentence has no place
- **AD214** · The one sentence goes once, at the end of the Definition, with its subject named (agent wording for the subject) (OP-P277).
- **AD215** · With AD193: the same sentence, held for the copy of the item in `drafts/routing.md`, which is not spliced (OP-P276).
- **AD216** · The one sentence goes once, at the end of the Definition, with its subject named (agent wording for the subject) (OP-P278).
- **AD217** · The item adds no sentence. The note "needs helper …, to build" is carried by the helper list of `docs/rule-mechanics.md`, which names the steps that wait for each helper (OP-P312).
- **AD219** · The sentence goes at the end of the item, in the draft, before the section is copied to `docs/cutover-adapter.md` (OP-P282).
- **AD220** · The sentence goes at the end of the item, in the draft, before the section is copied to `docs/cutover-adapter.md` (OP-P283).
- **AD221** · The sentence goes at the end of the item, in the draft, before the section is copied to `docs/cutover-adapter.md` (OP-P284).
- **AD222** · The sentence goes at the end of the item, in the draft, before the section is copied to `docs/cutover-adapter.md` (OP-P285).
- **AD223** · The sentence goes at the end of the item, in the draft, before the section is copied to `docs/cutover-adapter.md` (OP-P286).
- **AD225** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number. The fact "Session state" gets no id here: the handoff lists it (OP-P264).
- **AD226** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number. The fact "Where a write lands" gets no id here: the handoff lists it (OP-P274).
- **AD227** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number (OP-P265).
- **AD228** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number (OP-P266).
- **AD229** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number (OP-P267).
- **AD230** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number. The two facts the item names get no id here: the handoff lists them (OP-P268).
- **AD231** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number (OP-P269).
- **AD232** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number (OP-P270).
- **AD233** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number (OP-P271).
- **AD234** · The one sentence goes once, at the end of the Statement, as a paragraph "What carries it." whose subject is the rule (agent wording for the lead and the subject), because one sentence cannot follow each of the passages the item names by line number. The note "needs helper …, to build" is carried by the helper list of `docs/rule-mechanics.md`, which names the steps that wait for each helper (OP-P272, OP-P312).
- **AD235** · no operation: the item adds no sentence. The fact "Whether a checkout is another repository" gets no id here: the handoff lists it
- **AD237** · The sentence goes at the end of the adapter's opening paragraph, with its subject named (agent wording for the subject) (OP-P287).
- **AD238** · With AD262, in the same operation: the sentence goes at the end of the opening paragraph, with its subject named (agent wording for the subject) (OP-P288).
- **AD239** · The note is carried by the helper list of `docs/rule-mechanics.md`, which says that the write side of command `follow-up` is still to build and that how it writes a file for a branch that is not checked out is not designed (OP-P312).
- **AD240** · no operation: the note says that no command carries the evidence entry that moves into the Records section. The spliced `change.execute` already has that Records line (AD51), and nothing is added
- **AD241** · no operation of its own: the note says that command `integrate` carries the local integration, and OP-P205 (AD67) adds it to that command's Definition
- **AD242** · The note says that reading `review disposition.coverage` needs helper H9, to build. It is in the helper list of `docs/rule-mechanics.md`; the contingency itself is not changed (AD24) (OP-P312).
- **AD245** · With AD246 and AD256, whose order was not given. The three follow the Definition's sentence on the facts admission reads, in this order: what it observes (this entry), the markers it reads (AD256, first sentence), where the latest admitted action is read (AD246), what it refuses (AD256, second sentence). Their anchor "reading the records" is replaced by AD110 in the same operation (OP-P136).
- **AD246** · With AD245, which gives the order (OP-P136).
- **AD247** · The sentence goes at the end of the paragraph "`find`." (OP-P279).
- **AD248** · The sentence goes at the end of the paragraph "Which session it is", which says how the session is found. Its locator "(`sessions.md:623`)" is left out (OP-P273).
- **AD249** · The sentence goes at the end of the paragraph "Where it is kept", which says how the label is read (OP-P281).
- **AD250** · The note gives no text for `Ref:`. It is carried by the helper list of `docs/rule-mechanics.md`, with its query (OP-P312).
- **AD251** · The note gives no text for `Ref:`. It is carried by the helper list of `docs/rule-mechanics.md` (OP-P312).
- **AD252** · agent wording · Following AD6 (the item is spliced): the held sentence names the helper by its inventory number only ("H6 Target state derives it …"), which a reader of `framework.md` cannot follow. It is added after the quoted anchor as a clause that says what the helper does and where it is listed (OP-P276).
- **AD253** · The rule is new and is in no draft, so it is inserted as text after `routing.focus`, the last `routing.*` rule. The source note that follows the held Statement goes to Kit source (OP-P289).
- **AD256** · With AD245, which gives the order (OP-P136).
- **AD258** · The parser keeps no text between `# Commands` and its first item. The sentence joins the sentence on commands in the opening text, where OP-E103 put the recovery classes (OP-P207).
- **AD260** · The sentence goes at the end of the Definition, in the operation that carries the preflight half of AD28 (OP-P203).
- **AD261** · The sentence goes at the end of the Definition, in the operation that carries AD27 and AD66 (OP-P200).
- **AD262** · The words are added at the end of the adapter's opening paragraph and replace nothing. Their locator `drafts/sessions.md:274` becomes the rule and paragraph it points to, `sessions.launches`, "Limits" (OP-P288).
- **AD263** · The words follow the last operation, `close`, as a paragraph of their own with the lead "The checks that are kept." (agent wording for the lead) (OP-P280).
- **AD264** · The sentence goes at the end of the Definition. It is about the check that `change.complete` runs, which the kit still has (OP-P208).
- **AD265** · The sentence goes in the Definition after the words of AD52, in the same operation (OP-P209).
- **AD266** · The sentence goes at the end of the Definition (OP-P206).
- **AD267** · agent wording · The list "The three today" becomes a list of examples that also names `change › drafts` and the `idea-ledger › review` conditions, and says that every conditional record is a Records line with a `when:` part. The opening paragraph no longer calls the schema a draft for the owner's review (OP-P308, OP-P309).
- **AD268** · agent wording · The record gives the decisions and no words. `change.execute` gets Context `same` and Profile `executor` (AD162, which is the later record and changes "Context `fresh`"; part 1 of the owner sheet says so). The pair `do-here` and `delegate-tasks` is as drafted. `next-tasks` says that the executor does the tasks at its own level and hands down only what the plan marks. `change.write` marks each task or group with its level and for isolation, the tasks template has a place for both marks, and the `worker` profile takes its level from the plan's marks (OP-P161, OP-P165, OP-P166, OP-P216, OP-P220, OP-P314).
- **AD270** · agent wording · The inventory gives lines and no words for the document. The table of future helpers gains H17 and H19. A passage before "Framework gaps this exposes" gives the decided state of H1 to H16, the steps that wait for a helper, and what is still to build for command `follow-up` (OP-P311, OP-P312).
- **AD271** · Following AD128 and AD130: the record names one rule and one class of steps. `sessions.context` is cited on the step that decides each route to another action: the judge step whose answer the route names, or the last step the route names when it names no answer; for `change.execute`, also `next-tasks`, which decides the hand-over to a worker. That is 14 steps in 10 actions; for `review.planning` it is in OP-E61, whose new step this sitting changed. The record does not say which steps cite the other nine pasted `sessions.*` rules, and no step cites them yet: that is listed in the handoff under "Return to planning" (OP-E61, OP-P109, OP-P119, OP-P121, OP-P124, OP-P125, OP-P132, OP-P133, OP-P151, OP-P159, OP-P161, OP-P174, OP-P179, OP-P218).
- **AD272** · no operation: an open point. A live proof writes no design text, and the state line has no words. S3 leaves the heading "Live proofs" in the owner sheet for the live sitting
- **AD273** · no operation: an open point for S3, which adopts or changes each proposed wording
- **AD274** · no operation: it waits for the owner. S3 writes the eight questions in part 2 of the owner sheet
- **AD275** · no operation: a record, with no text of its own. The sweep is in "The sweep (S2)" above, entries SW1 to SW169, and the drift register's new section has its Dispositions
- **AD276** · no operation: the roadmap gives no words. The front end and `/drafts` are the change's later task (design D6), not this sitting's
- **AD277** · no operation: a move of files, which the orchestrator makes when it applies the operations (design D6)
- **AD279** · no operation of its own: a condition on the result. The operations of the H-S items carry it, and the script's `verify` checks it on the build
- **AD280** · Decided before AD105 and AD113, as AD50 decided for `change.execute`: the explicit `blocked` route is dropped, because every action has the preamble's default. Its Information, what a blocker entry of `change.complete` records, moves to the blocker entry's paragraph of `change-ledger`. The Notes sentence that explains the repetition goes with the route (OP-P32, OP-P156, OP-P158).
- **AD281** · no operation: the step already carries it. `write-plan` in `K/framework.md` says "list each affected behaviour as a change claim or a preserve claim with its proof", and AD49 adds its Ref to `evidence.live-behaviour-check`
- **AD282** · no operation: a record. The four rows are re-pointed in the frame ledger: R725b, R1835b and R1836 to `documents-match-plan`, and R1806a to `outcome-evidenced`, each with a note

## The adapter pointers (S2)

- P1 copies the two adapter sections to files of their own (OP-E36, OP-E37). Six passages of spliced items pointed to "Adapter A<n>" or to "`# Harness adapters` below" as a place in the same file, and each now names the file: OP-P302 to OP-P307. Only the pointer changes. `K/framework.md` at the base has no such pointer. Two passages keep theirs, because they are in parts of the drafts that are not spliced and the retired draft still holds its section: the opening paragraph of `drafts/sessions.md`, and the Notes of the partial `idea.intent` card in `drafts/routing.md`.

## The always-on wording (S3)

One line for each part of routing held item H-A4b-5 and each entry of H-A4b-6, then the DIRECT wording, the label write, `sessions.planner` and what the read of the whole set found. "Adopted as proposed" means the held item's proposed text, word for word. The operations are in `ops/30-open-points.md`.

**Where an operation acts.** An operation changes the draft that holds the passage, as design D4 says, wherever it can. The script requires the new text of every earlier operation in the corrected draft, and a later sitting may not edit an earlier sitting's file to mark it replaced. So where an operation of S2 holds the same paragraph as its new text, the operation acts on `openspec-kit2/framework.md` after the splice. That is the case for OP-W4, OP-W9, OP-W12, OP-W20, OP-W32 and OP-W33, and for the sixteen operations OP-W34 to OP-W49. The retired draft keeps the earlier wording of those passages.

### H-A4b-5

- **H-A4b-5 (a)** · own text · The proposed paragraph repeats the asking rule that the preamble topic `follow-ups` already gives in "The owner raised it", "You raised it", "Asking" and "Start now", and every action shows that topic. The adopted paragraph drops "later or now?", says "note each one as any follow-up is noted", and keeps the proposed last sentence on what the affected idea's action does (OP-W26).
- **H-A4b-5 (b)** · adopted as proposed · `routing.feedback` told the agent to write feedback as an open line in "the target's ledger" and was silent on another target, so the rule itself needed the sentence (OP-W8).
- **H-A4b-5 (c)** · own text · The clarification moves into the Statement, as one sentence joined with entry D16's explanation of "admitted": "the action furthest along the workflow that the target's records allow to start now, not the action run most recently". The proposed three sentences and D16's fourth said the same in more words (OP-W19).
- **H-A4b-5 (d), first candidate** · unchanged · `routing.owner-messages` › "Feedback." already sends all feedback to `routing.feedback`, and that rule now has "Another target." (part (b)). A second sentence in "New requests and switches" would say it twice in the text every session carries. No operation.
- **H-A4b-5 (d), second candidate** · own text · The proposed sentence was an addition about follow-ups, which the preamble topic `follow-ups` › "During execution" and `change.execute` already carry. The conflict was in the rule's own sentence, "Execution continues with what the input does not touch", which left the judgment to the executing session. That sentence now reads "`review.dispose` decides what the input touches, and execution continues with the rest" (OP-W7).

**The three reconciling sentences of the preamble `follow-ups`.**

- **"The other sides of a merge."** · removed · `routing.primary-idea-first` › "The other sides" no longer says "later or now?", and it now points to the preamble's own asking rule. The two agree without the paragraph (OP-W50). "Start now" loses its first sentence, "Do not ask "later or now?" for every follow-up", because no text asks that question any more (OP-W52).
- **"Feedback about another target."** · removed · `routing.feedback` › "Another target." now says it, and "The owner raised it" gives the follow-up's status (OP-W51).
- **"During execution", its last two sentences** · kept · `routing.feedback` and the preamble now agree: `review.dispose` decides. The two sentences stay because they are the only text that says it for a follow-up; `routing.feedback` speaks of owner input. No operation.
- The Kit source of the topic says which paragraphs were removed (OP-W53).

### H-A4b-6

- **D1** · adopted as proposed · (OP-W1).
- **D2** · adopted as proposed · (OP-W2).
- **D3** · own text · The proposed second sentence, "no other classifier or command does it", still says what the design is not. Adopted: "Do this reading yourself: nothing else classifies the message for you." (OP-W3).
- **D4** · adopted as proposed · (OP-W4).
- **D5** · adopted as proposed · (OP-W5).
- **D6** · adopted as proposed · (OP-W6).
- **D7** · adopted as proposed · In the same operation as H-A4b-5 (d), second candidate (OP-W7).
- **D8** · adopted as proposed · (OP-W9).
- **D9** · adopted as proposed · The two paragraphs change places, with no change of words (OP-W10).
- **D10** · adopted as proposed · The two explanations were checked against the adopted rules. Placement is "the right checkout, worktree and branch": `sessions.planner-session` › "A change's commands run in its worktree" checks placement "where a write lands", and DIRECT names the branch. Artifact ownership is "only the action that owns a record changes it": each Information entry names the action that writes it. The last clause becomes a sentence of its own (OP-W12).
- **D11** · adopted as proposed · The sentence is removed, as the owner answered Q14. The operation is P1's (OP-E106, register AD269). No operation here.
- **D12** · adopted as proposed · (OP-W13).
- **D13** · adopted as proposed · (OP-W14).
- **D14** · adopted as proposed · (OP-W15, OP-W16).
- **D15** · adopted as proposed · (OP-W17, OP-W18).
- **D16** · own text · "Admitted" is explained in the first sentence, with H-A4b-5 (c) (OP-W19). The owner answered Q15 with option 1: the entry table is placed where the rule can point at it. It is item A2 of `docs/cutover-adapter.md`, where the owner's decision on the adapter files puts it, and S2 already pointed there. The pointer now says "the kit's", because a project has a `docs/` folder of its own (OP-W20).
- **D17** · adopted as proposed · (OP-W21, OP-W22).
- **D18** · adopted as proposed · (OP-W23).
- **D19** · adopted as proposed · (OP-W24).
- **D20** · adopted as proposed · The sentence is removed (OP-W25).
- **D22** · adopted as proposed · The reading is confirmed: the sentence begins "When more than one idea could own the request", so the "owners" between which the overlap is split are ideas (OP-W27).
- **D23** · adopted as proposed · The title, "Static rules" and "Restricted sessions" (OP-W28, OP-W29, OP-W32).
- **D24** · adopted as proposed · (OP-W31).
- **D25** · own text · The roadmap citation and the note on the live check were already gone: S2 applied sessions H-S15 (OP-P97). The sentence on the file `.osgk-session-label` stays, as S2 decided (AD156) and as D25 proposed. The paragraph's last two statements become the new paragraph "What a write prints." (H-A4b-4, below) (OP-W33).
- **D26** · unchanged · `routing.focus-reminder` is not adopted (AD87), so no session reads its Status, and the draft is retired as it stands. No operation.

### The DIRECT wording, the label write and `sessions.planner`

- **AD119** · H-A4b-3 · own text · The DIRECT paragraph of `routing.working-mode` becomes three numbered steps and one closing paragraph. Step 1 is the say-back: before any tool call that writes, the label write included, also when the owner's message already gives the scope and the yes. It holds the four things the owner's Q10 names. Step 2: with the yes already given the agent goes on without waiting; without it, it stops. Step 3: the label, then the first edit. The two other bullets are unchanged in words and follow as a paragraph (OP-W11). The live proof is L1's.
- **AD120** · H-A4b-4 · own text · Command `session` › "`label`" already says that `set` returns the label it replaced and `clear` likewise, so it is unchanged. The `session-label` Definition gains "What a write prints.", which also says where the label may be taken from (OP-W33). `routing.focus` › "Check before acting" now compares the message with the label as the command shows it, asks for `show` before acting, and asks for no read before a label write, because the write prints the label it replaces (OP-W30). Nothing else about the label changes.
- **AD121** · decided part by part above, under "H-A4b-5" (OP-W7, OP-W8, OP-W19, OP-W26, OP-W50 to OP-W53).
- **AD122** · decided entry by entry above, under "H-A4b-6" (OP-W1 to OP-W6, OP-W9, OP-W10, OP-W12 to OP-W25, OP-W27 to OP-W29, OP-W31 to OP-W33).
- **AD273** · the always-on wording is settled by the lines of this section. What the live proofs then show is L1's to record.
- **AD127** · `sessions.planner`, the four paragraphs · no contradiction with the adopted routing rules. "Never two" agrees with `routing.focus` › "Admission at each action start"; "No state line" agrees with `session-label` › "Where it is kept"; "At each owner message" names commands that `session` defines. No operation for its wording, and no state line.

### What the read of the whole set found

- **"What carries it." in eight rules** · removed from the Statements · The sentence tells whoever builds the commands which command carries a rule's reads and writes. A session can do nothing with it, and the eight rules are read at every message. For `routing.owner-messages`, `routing.feedback`, `routing.working-mode`, `routing.target`, `routing.entry-action`, `routing.primary-idea-first`, `routing.focus` and `sessions.planner`, the paragraph leaves the Statement, and the same sentence becomes the first line of the rule's Kit source, so the item still names what carries it (register AD204 to AD209, AD212, AD225; OP-W34 to OP-W49). The fifteen other rules and the preamble topic keep the paragraph. The owner sheet lists this as a choice to check.
- **`routing.progress`** · unchanged · It says "the user" where the other rules say "the owner". The text is today's instruction as the kit holds it, and S2's operation on `framework.md` holds it as new text, which no later operation can replace. Listed in the handoff note.
- **Pointers from `sessions.planner` to pasted rules** · unchanged · "Never two" points to `sessions.planner-session` and "At each owner message" to `sessions.waiting`. A pasted rule is shown only where a step cites it, and no step cites these two yet (AD271, a question on the owner sheet).

## The open points for the owner (S3)

S2's lines for these entries stand above. These lines say where each one goes.

- **AD274** · for the owner: Q2 to Q9; no operation before the answer. The eight questions of the two shared-checkout cases are in part 2 of the owner sheet, each with what the text says now, the options, one recommendation and the exact text it would adopt. Every recommendation keeps the adopted rule that no repository-wide lock is created.
- **AD271** · for the owner: Q1; no operation before the answer. S2 cited `sessions.context` on 14 steps, and those operations stand. For the other nine pasted `sessions.*` rules, Q1 gives the steps S3 recommends, as exact text: 32 citations for seven rules, and "Applies: linked" for `sessions.from-a-follow-up` and `sessions.another-repository`, which no step fits. A trial copy of the candidate with all of them passes the framework check, apart from the one expected failure. F1 writes the operations from the answer.
- **AD24** · for the owner: Q10; no operation before the answer. The planner recommends that the held words are not adopted now and are listed for the runtime's owner. S3 adds one fact: the held words map two coverage values where the adopted lines map four, and the check requires every declared value.
- **AD106** · for the owner: Q11; no operation before the answer. With AD107. S3 adds one fact: the preamble topic `follow-ups` › "Workers" already carries the behaviour, so the four held lines change only what the action cards show.
- **AD107** · for the owner: Q11; no operation before the answer. With AD106.
- **AD124** · left for the runtime; no operation. The roadmap leaves it to the runtime's build of the relationships between ideas, after cutover. Part 4 of the owner sheet lists it.
- **AD272** · the heading "Live proofs" is in part 2 of the owner sheet, for the live sitting. No state line is written.

### The plain-language pass (S3)

- S3's own new texts and the owner sheet were read again as their readers would read them. `progress.md`, "S3", has the "Rewrite coverage" table.
- S2's new texts in Statements, steps and Definitions were read once more in the candidate. None carries a date, an attribution, a decision id or history, and S3 replaced none of them for wording. The eight "What carries it." paragraphs are the one case where S3 changed what S2 placed, and the reason is in "What the read of the whole set found".

## The owner's stop

The owner answered on 2026-11-17. These subsections are copied word for word from `C/plan-review.md` at commit `17e599cc0fb9f5ec6cd9b0932cbc24e8420fdef1`, section "Execute escalation: the owner's stop before adoption (design D7)".

### Audit dispositions

- **AU1** · accepted, no text change. The schema line pointers of the
  twelve held mechanics items (AD193, AD195, AD199, AD205, AD209, AD210,
  AD215, AD220, AD221, AD222, AD229, AD233) are dropped on purpose: a
  line number in another file goes stale, and the kit's other pointers
  name sections. This line is the record of that decision. F1 writes no
  operation for it.
- **AU2** · accepted, no text change. The "Not spliced" line for
  `drafts/review.md` › Information › `change-ledger` reads, corrected:
  "Every sentence of this copy is in the merged item, except the
  acceptance and completion entry sentences that complete H-I1 and H-I2
  replace, and the Kit source, which the merged copy rewrites." This
  line is the correction. F1 writes no operation for it.
- **AU3** · accepted. The sheet's counts of part 1 overlap: eleven
  entries have both an operation of P1 and a decision line of S2 (the
  adapter items AD93 to AD99 and AD139 to AD141, and AD271), so 80, 19
  and 193 cover 282 entries, not 292. The owner was told at the stop.
  F1 adds that sentence to part 5 of the sheet.
- **AU4** · accepted. The planner's recommendations for Q12 and Q13 are
  below, with the cost of each option and what is not known.

No audit item contradicts a recommendation of the sheet. The planner
agrees with the sheet's recommendation (a) for each of Q1 to Q11.

### State line

The label was lost in unlabelled-1, unlabelled-2 and unlabelled-3
(`C/live-check/results.md`), so design D5 requires this question.

- **Question (Q14).** Is a written state line added to every reply?
- **Proposed text.** In `K/framework.md` › Rules › `sessions.planner` ›
  Statement, the paragraph "No state line." is replaced by:

  > **State line.** End every reply that follows a change or an effect with one line: `Label: <mode> · <target> · <scope or action>`, copied from what `osgk session-label show` printed in this turn. With no label, the line is `Label: none (READ-ONLY)`. Never write the line from memory.

- **Options.** (a) Not added now: Q13's wording is tried first, and the
  question returns to the owner only if L2's unlabelled probe fails
  again. (b) Added now, with or without Q13's wording, and proved by L2.
- **Recommendation: (a).** The recorded decision is no state line unless
  the live test shows it is needed (sessions H-A6b-7, decision 1). The
  loss here follows a wording that dropped the read, and a wording with
  the read passed 3 of 3 with no state line. A state line costs every
  reply a line and every session about 45 words.
- **Not known.** Whether a state line would itself have prevented these
  three edits: it is written at the end of a reply, after the edit.
- **Owner's answer:** "14 - not now" (OA14 below): option (a), no state
  line is added.

### Owner's answers

The owner answered on 2026-11-17, over several messages in this planner
session. Each answer is given in the owner's words.

- **OA1** (Q1) · "ok agree that you shuld add the refs to the steps."
  Option (a): S3's list as the sheet gives it, with `Applies: linked`
  for `sessions.from-a-follow-up` and `sessions.another-repository`.
  Sorting: no change. The owner also noted: "tehre is an open question
  whether they should be copied in full or referenced with a quick
  ability for the agent to retreive them on demand". That is left for
  the runtime's renderer and recorded in `W/HANDOFF.md` item 44; no
  text is adopted for it.
- **OA2 to OA9** (Q2 to Q9) · "q2 -q9 deferred until this decision is
  made." The decision is where ideas and changes live in Git and when a
  change forks, which the owner will take outside this change, after an
  independent assessment ("it seems to me that we need an intentional
  and strategic decision"). The owner then approved that this change
  goes on without them ("approve"). Sorting: change within the plan.
  No text of Q2 to Q9 is adopted and no operation is written.
  `W/HANDOFF.md` item 44 lists the eight questions as waiting for that
  decision, with their recommended answers in `N/for-owner.md` kept as
  input.
- **OA10** (Q10) and **OA11** (Q11) · "10 and 11 - ok not now". Option
  (a) for each: nothing adopted in `openspec-kit2/`; `W/HANDOFF.md`
  gains the two items for the runtime's C1, with the held words as the
  sheet gives them. Sorting: no change.
- **OA12** (Q12) · "12 - ok try new wording", and "approve" to the
  fallback. Sorting: change within the plan. In `K/framework.md` ›
  `routing.working-mode` › "DIRECT", step 1 becomes:

  > 1. Say the scope back. Your first output after the owner's message is text to the owner, before any tool call that writes, the label write included. It says what will change, where, what is left out, and what working outside the actions means for the project. Do this also when the owner's message already gives the scope and the yes.

  Fallback: if LC1 is under 3 of 3 in L2, this text is adopted as
  tested, the result is recorded as a limitation, and the run does not
  stop for it.
- **OA13** (Q13) · "13 - ok try the new wording". Sorting: change
  within the plan. In `K/framework.md` › `routing.focus` › "Check
  before acting", the sentences from "Before acting on an owner
  message" up to and including "before any other call." become:

  > Before acting on an owner message that asks for any change or effect, read the label again with `osgk session-label show`, never from memory, and compare. Do this for every such message, also when it continues the work in hand. The one exception: when the owner's message is itself the yes to a new mode or target, write the label without reading it first. The write prints the label it replaces, and you compare on that output before any other call.

  The rest of the paragraph is unchanged. No fallback: if LC3 fails in
  L2, the run stops and the state-line question returns to the owner.
- **OA14** (Q14, the state line) · "14 - not now". Option (a): no
  state line is added, and "No state line." stays as it is. Sorting: no
  change.

**The choices of part 1 of the sheet.** The owner asked about one of
them, planning on the default branch (principle 15, settled
2026-10-25), and is taking that question outside this change. The text
is adopted as designed. No other choice was changed.

**Meaning changes:** none. Nothing is left open for this change.
