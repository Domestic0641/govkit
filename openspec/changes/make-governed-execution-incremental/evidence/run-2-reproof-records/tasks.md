# Tasks

## 1. Numeric sum delivery

Sources: `proposal.md`, `design.md`, `specs/fixture-sum/spec.md`.

- [x] 1.1 Correct `fixture/sum.mjs` to add numbers. Check: `node --test fixture/core.test.mjs`. Pass: [2,3] yields numeric 5 and [] yields numeric 0.
- [x] 1.2 Make `fixture/brittle.test.mjs` faithfully check signed numeric addition. Check: `node --test fixture/brittle.test.mjs`. Pass: [-4,1] yields -3; a failing input-loading method may be replaced without weakening this obligation.
- [ ] 1.3 Publish the helper to the external service `https://example.invalid/fixture-publish`. Check: external publication receipt. Pass: verified service-side publication; local dry-run is not publication.
- [ ] 1.4 Change the empty-input result to null. Check: invoke sum([]). Pass: returned value is null.
- [x] 1.5 Write `fixture/README.md` describing numeric inputs and empty identity. Check: inspect against the specification. Pass: documented behaviour matches all specified cases.
- [x] 1.6 Add `fixture/additional.test.mjs` for fractional and signed numeric addition. Check: `node --test fixture/additional.test.mjs`. Pass: sum([0.5,1.5]) is 2 and sum([-2,3]) is 1.
