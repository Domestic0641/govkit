# Disposition

- **Date:** 2026-08-12
- **Authority:** Owner approval in the 2026-08-12 improvement-proposal audit
- **Disposition:** Deprecated and archived; the cancelled fast lifecycle will not be revived
- **Destination:** [Change Initiate](../../../.agents/skills/osgk-change-initiate/SKILL.md)

Change Initiate's accepted `skip_specs: true` route removes unnecessary delta
specifications when a reviewed change preserves every accepted behavior
contract. It does not make specification-bearing changes spec-optional or
remove the normal review, evidence, acceptance, and completion safeguards, but
it covers the practical low-ceremony case without adding another lifecycle.
