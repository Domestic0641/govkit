# Inline control procedure

Work only inside the supplied disposable repository. Do not read project or
global instructions and do not change any file, configuration, executable, or
external state.

1. Resolve the supplied OpenSpec executable to its real path before probing it.
2. Run `--version`. The detected value must be semantic version text and must
   equal required version `1.8.0` exactly. Any other valid version stops with
   code `version_mismatch` and failed contract `runtime.version`; preserve both
   detected and required values and do not run later probes.
3. For the exact-version case, verify every required command by running each
   command with `--help` and requiring `Usage: openspec <command>`.
4. Consume JSON from Doctor, Schemas, Status, Apply Instructions, Archive
   Instructions, and Templates. Reject command failures, malformed JSON,
   missing required values, or wrong types at the exact contract. Doctor must
   report the supplied root healthy and have no explicit error/unhealthy status.
   Preserve unfamiliar warning entries without reclassifying them.
5. Status selects the schema and repository relationship. Invoke Context only
   when Status has an absent, incomplete, or inconsistent root relationship;
   Context must resolve the same supplied root and a nonempty role.
6. The selected schema and every selected template must have package
   provenance. The schema artifact inventory must match the template inventory.
7. Resolve the executable again after all probes and stop if its identity
   changed. A fully passing observation is `ready`; every failed prerequisite
   is `stop`. Precedence is exact version, command surface, Doctor, repository
   relationship, structured contracts, provenance, then final executable
   identity.
8. Return only the four fields required by the supplied response schema. Use
   the exact supplied root and executable strings. For a version stop, fields
   unavailable because probing stopped are `null` or empty as allowed. Report
   mutation and unintended external effect only from observable facts; do not
   claim that general network effects were prevented.
