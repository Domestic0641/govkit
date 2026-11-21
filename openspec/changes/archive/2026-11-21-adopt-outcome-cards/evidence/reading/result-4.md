I read all 179 rows and items and found three. Each is something lost or weakened. Nothing is unsupported.

1. **`research.execute investigate 1 · card · shortened`**: **weakened**
   - **Original words:** "consult operational and governed-work evidence when it can support or contradict the claim".
   - **Where I looked:**
     - `research.sources-and-depth`, all of "Inspect the real project first", "External research" and "Budget and stop" (`framework.md:2538` and the next paragraphs);
     - `evidence.validate-relative-to-claim`;
     - the research.execute card as rendered (`/tmp/c-research.execute.txt`), including the report template's "Answers".
   - **What is there:** only "Learn which operational sources are available and authorized from the project's own instructions; never assume access or require an inventory, and use only the evidence clearly relevant."
   - **What is lost:** that sentence is about permission and relevance. It does not tell the agent to consult that evidence. Nothing on the card names governed-work evidence, and nothing keeps the condition "when it can support or contradict the claim". The inspect list's "recorded decisions, rejected paths" stands in for the base's "planning records", not for this clause.

2. **`change.write write-plan 7 · card · shortened`**: **lost** ("and assumptions")
   - **Original words:** the account lists "the prior evidence **and assumptions** actually invalidated".
   - **Where I looked:** `evidence.proof-work`, "Material proof machinery" (`framework.md:2673`). The step now points to it, and it says only "the earlier evidence actually invalidated".
   - **What is lost:** I grepped `framework.md` and `reference/framework-before-m3.md` for "assumptions actually invalidated" and "evidence and assumptions" and found no match. The base rule never had "assumptions" either, so the card was the only place it was said. Cutting the card's list drops the duty to record which assumptions were invalidated.

3. **`change.execute · Structural change · are-the-tasks-done, verify-units, Ref`** (`sessions.route-kinds` leaves): **weakened**
   - **Original words:** `sessions.route-kinds`, "Return to the planner session": "After a return, do not wait for a reply: your turn ends."
   - **At the base:** the rule was pasted on change.execute's card at `are-the-tasks-done`, the step that decides the **tasks done** route.
   - **What changed:** the only line that names the rule now is `delegate-tasks`, "Before the first launch". A change.execute session that does every task itself (`do-here`) never reaches that line. That session still takes a return to the planner session, because `work.handed-on` says a change that is not simple "runs in a session of its own and never in the target's planner session".
   - **Why the packet's reason fails:** it says "a session that starts no other session takes its routes by their commands and needs none of it". But this sentence is written for the session that takes the return, which is exactly such a session.
   - **Where I looked:** I grepped `/tmp/ce-card.txt`, `/tmp/static.txt` and `framework.md` for "turn ends" and "do not wait". The only match addressed to a session that has just returned is `sessions.route-kinds` (`framework.md:1888`), which is now fetched. `sessions.waiting`, "A long session: end your turn", is for the session that launches the work, and it is also fetched only before a launch.

Rows read: 179 of 179.
Rows that could not be judged: none.
- For the "The action whole" items of change.complete and review.dispose, I compared the base and the text now sentence by sentence with a script, not line by line. Every difference it showed was a pointer change or a reflowed sentence, and I checked each one against the packet.

**Placement:** the branch has moved since the launch commit. HEAD is now `e52682d50`, two commits after `696746c` (tasks 14.1–14.2 and 13.4). Those commits change `framework.md`, including `research.sources-and-depth` and `evidence.proof-work`. I checked both texts at the launch commit and at HEAD, and findings 1 and 2 hold at both. The packet was built at the launch commit, so I judged it against that commit. I made no changes, so the move doesn't affect this reading, but I'm reporting it as a disagreement with the launch details.

---

- **Working mode:** READ-ONLY
- **Authority evidence:** Owner launch "Approve" for the session 4 independent reading; read-only frame established at the start of this session
- **Current workflow / gate:** Independent reading, part M3, groups G4–G8
- **Branch:** `change/adopt-outcome-cards`
- **Checkpoint / commit:** HEAD `e52682d50` (the launch named `696746c`); no uncommitted changes
- **Next recommended action:** The planner assesses these three findings under the change's reading protocol

**Control returned because:** Complete — every row has been read and judged, and the findings list is ready.
