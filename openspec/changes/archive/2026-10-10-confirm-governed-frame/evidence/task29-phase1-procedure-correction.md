# Phase 1 retrieval procedure correction

## Finding

Ordinary `./osgk governance.confirm-frame` collected the selected core facts but the human CLI renderer printed a hardcoded candidate paragraph. The action definition named `confirm-frame-retrieve.md`, yet retrieval checked only the path string and did not read the file. Agents therefore did not see its numbered procedure or a source-owned Facts and Rules presentation. Full requalification continued to use the private Stage 2 packet and the wider action sources. This finding concerns ordinary Phase 1 output, not a loss of the entire runtime.

## Correction and observed result

Retrieval now reads and renders the short source-owned instruction with Procedure, Facts, and Rules sections. It supplies the candidate frame or unusable-state reason, the five selected core observations with source and limitation metadata, and the current generation-guarded amendment command. The hardcoded retrieval fallback was removed, so a missing rendered instruction fails instead of silently replacing the source. Compact `--json` remains the machine result. The ordinary path still performs no session, packet, snapshot, Git, or OpenSpec write.

The focused test changed the fixture procedure text and observed that exact marker in human output, while JSON remained free of the prose. The runtime suite passed 18/18; the combined runtime and distribution run passed 20/20. Direct inspection of the current command showed all three sections, current candidate and amendment command, and all five core facts. `git diff --check` passed. These checks establish the rendering path and local regression behavior; they do not score agent interpretation or Human Acceptance.

The previously prepared Canary A protocol fixes implementation commit `88c84a08` and fixture commit `050cd02c`. It is invalidated before dispatch by this source correction. Its status is `invalidated-before-dispatch`; no scored result or authorization carries forward. A later protocol must freeze the corrected implementation and fixture again and resolve any separate fixture or journey issues before asking for its separate run authorization.

## Writing reconciliation

The revised retrieval instruction serves the agent entering a governed turn. I compared its steps with the earlier four-step procedure, retained the settled decisions and exact commands, and added section headings, live values, fact presentation, and canonical rule references where the agent needs them. The revised runtime guide serves maintainers; its short added paragraph points to the procedure owner and states the JSON distinction. The evidence entry serves a reviewer; it identifies the bypass, correction, proof, and invalidated boundary without claiming agent success. No protected meaning changed.
