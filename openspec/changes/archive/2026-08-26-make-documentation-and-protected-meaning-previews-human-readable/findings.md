# Change Review findings

## Review Finding 1: The production evaluation does not check required meaning

- **Source:** isolated Stage 1 review of frozen delivery `ed9cc12`.
- **Evidence:** `readability-evaluation.json` records outputs and self-asserted
  booleans but no exact prompt or per-output producer/source. In
  `tests/documentation-human-readability.test.mjs`, `checks.fidelity === true`
  bypasses the required-meaning text check. The reviewer replaced an output
  with unrelated text and the scorer still returned true. The known-answer
  cases flip asserted booleans instead of detecting a defect in output text.
- **Affected claims:** Automated Evidence 4 is inconclusive. Tasks 6.1–6.4 and
  7.4 are not truthfully complete. The existing `complete` run cannot be
  admitted as the planned checked generation.
- **Stage 2 disposition:** `accept`; `plan correction`; pending owner decision.
  The reviewed plan permits only one pre-score JSON-format repair. Correcting
  prompts, provenance, and the scorer after scoring is outside that exact
  recovery pair. Preserve the unsuccessful result and route a corrected
  successor protocol through Change Update and Plan Review before execution.

## Review Finding 2: The managed kernel exceeds its retained word limit

- **Source:** isolated Stage 1 review of the complete governed-work delta and
  delivered managed template.
- **Evidence:** The retained modified requirement says the managed block is no
  more than 450 words. The delivered template is 659 words, up from 626 at the
  reviewed baseline. Managed-copy identity passes, but no test protects the
  retained limit.
- **Affected claims:** Delivery correctness and Automated Evidence 3 are
  blocked. Strict validation and scenario preservation do not make the
  delivered behavior satisfy the retained requirement.
- **Stage 2 disposition:** `accept`; `plan correction`; pending owner decision.
  A 209-word reduction could change protected governance meaning and cannot be
  treated as a bounded implementation-only edit. Change Update must reconcile
  the plan with the retained requirement, then Plan Review must assess the
  proposed safe reduction and proof before execution resumes.

## Consolidated Stage 2 route

The practical correction is to revise the plan before changing delivery:

1. preserve the current evaluation result as inadmissible and specify a
   trustworthy successor with exact prompts, producer provenance, independently
   defined expected meaning, an executable scorer that rejects unrelated or
   distorted text, known-answer checks, and unchanged privacy and claim limits;
2. add a protected managed-kernel reduction that reaches 450 words or fewer
   without losing any required frame, authority, routing, declaration, stop,
   handoff, documentation trigger, or footer behavior; and
3. return through Change Update -> Plan Review -> Change Execute -> Change
   Review, repeating only invalidated proof.

Stable meaning remains unchanged: the prospective documentation outcome,
practical-result-first communication, producer-before-first-presentation
duty, conditional Fresh Reader, thin consumer ownership, standalone route,
permissions, no-audit boundary, prohibited mechanical writing controls,
separate Human Acceptance, and absence of external effects.

No roadmap effect applies. Human Acceptance 1 remains pending. General
execution authority does not authorize these plan corrections.

## Remediation disposition

The owner approved the consolidated Change Update. The corrected plan passed
Plan Review and bounded Change Execute remediation resolved both findings:

- **Finding 1 resolved:** v1 is preserved unchanged and explicitly
  inadmissible. Successor v2 records exact prompts and per-output provenance;
  its scorer derives results from response content, rejects unrelated and
  meaning-distorting text, rejects missing provenance, and cannot trust a
  self-recorded pass field. All eight unchanged assignments passed within the
  recorded conditions.
- **Finding 2 resolved:** the managed template and root copy are byte-identical
  at 449 words. Focused semantic tracing and the 130-test fast suite protect
  the retained intake, authority, frame, routing, declaration, stop, handoff,
  documentation, and footer behaviors.

The invalidated proof was repeated: focused tests passed 29/29, the full fast
suite passed 130/130, integration passed 37/37, strict OpenSpec validation and
`git diff --check` passed. Human Acceptance 1 remains pending Change Review.

## Review Finding 3: Canonical ownership is named but consumers remain too thick

- **Source:** owner Human Acceptance review of published checkpoint `58ea275`.
- **Evidence:** Change Initiate links the protected-planning owner and then
  repeats its generic field list. Review Stage 2 repeats most of the same
  payload after its canonical link. The kernel adds protected-meaning and
  terminology method details and reaches its limit partly through compressed
  field and trigger sentences. Governance retains adjacent overlapping
  communication bullets, the guide does not immediately identify its
  normative owner, and the focused test treats the literal `thin` label as
  evidence without rejecting copied method content.
- **Affected claims:** Human Acceptance 1 is withheld. Automated Evidence 1 and
  the managed-kernel readability portion of Automated Evidence 3 require
  correction and repeat proof. V2's bounded semantic result, its limitations,
  distribution, and unrelated evidence remain preserved.
- **Stage 2 disposition:** `accept`; bounded plan correction. Remove duplicated
  method detail, improve rather than compress the kernel, make guide authority
  explicit, and test canonical ownership structurally. Preserve behavior,
  requirements, the six untouched lifecycle skills, and the no-audit,
  producer/Fresh Reader, standalone, permission, and acceptance boundaries.
- **Authorized route:** owner-approved Change Update -> Plan Review -> Change
  Execute -> originating Change Review. No implementation, acceptance,
  completion, archive, or additional publication authority is inferred.

### Finding 3 remediation disposition

Resolved in bounded delivery. Change Initiate and Review now retain only their
canonical links and local timing, emphasis, application, consequence, and
route. The kernel drops copied method detail, replaces compressed field chains
with sentences, remains byte-identical to root, and is 440 words including
boundary comments. Governance is consolidated, the prospective section
delegates its method, and the guide names the documentation standard as
normative. Positive and negative ownership assertions pass. A context-isolated
Fresh Reader found no material comprehension failure in the stable packet.
Human Acceptance 1 remains withheld pending the originating Change Review.

### Finding 3 Change Review result

Bounded context-integrated Stage 1 and presiding Stage 2 found no remaining
material issue. The corrected consumers preserve their local duties and links
without the identified payload copies; the 440-word kernel remains complete
and more scannable; guide ownership is explicit; and negative ownership tests
protect the architecture. Finding 3 is resolved. Human Acceptance 1 remains an
explicit owner decision.
