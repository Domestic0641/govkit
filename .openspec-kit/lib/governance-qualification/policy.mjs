import { collectNeutralFacts } from './neutral-probes.mjs';

// The policy selects the one admitted operation. Supplier normalization,
// compatibility, provenance, and exact structural observations remain neutral
// and reusable behind collectNeutralFacts.
export async function evaluatePolicy({ manifest, request, observations }) {
  if (request.action !== manifest.operation.action || request.operation !== manifest.operation.operation) {
    throw new Error('unsupported policy selection');
  }
  return collectNeutralFacts({ manifest, request, observations });
}
