const OPERATIONS = new Set(['profile', 'start', 'wait', 'collect', 'end', 'detach', 'close-source', 'mark-planner', 'return', 'review-poll']);

/** Every unsuccessful operation preserves the caller's complete fallback packet, except a change executor's refused `return` (`return-from-change-executor`), which passes an empty packet so no owner fallback exists. */
export function handoffResult(implementation, status, reason, packet, details = {}) {
  return {
    ...details,
    implementation,
    status,
    reason,
    ...(['launched', 'completed', 'returned', 'queued', 'pending'].includes(status) && reason !== 'review-collected-with-warnings' ? {} : { manualHandoff: packet }),
  };
}

/** The manual adapter has no process, filesystem, network or session effects. */
export async function sessionHandoff(operation, options = {}) {
  const { implementation = 'manual', packet = '' } = options;
  if (typeof packet !== 'string') {
    return handoffResult(implementation, 'refused', 'packet-must-be-text', packet);
  }
  if (!OPERATIONS.has(operation)) {
    return handoffResult(implementation, 'refused', 'unknown-operation', packet);
  }
  if (operation === 'profile') return (await import('./profiles.mjs')).inspectProfiles(options);
  if (implementation === 'manual' && ['close-source', 'mark-planner', 'return'].includes(operation)) {
    return handoffResult(implementation, 'fallback', 'manual-unsupported', packet);
  }
  if (implementation === 'manual') {
    return handoffResult(implementation, 'fallback', 'manual-handoff', packet);
  }
  if (implementation === 'paseo' && operation === 'close-source') {
    return (await import('./paseo.mjs')).closeSource(options);
  }
  if (implementation === 'paseo' && operation === 'return') {
    return (await import('./paseo.mjs')).returnToWorkPlanner(options);
  }
  if (implementation === 'paseo' && operation === 'mark-planner') {
    return (await import('./paseo.mjs')).markPlanner(options);
  }
  if (implementation === 'paseo-review' && operation === 'review-poll') {
    return (await import('./review.mjs')).pollReview(options);
  }
  if (['paseo', 'paseo-review'].includes(implementation) && operation !== 'start') {
    return handoffResult(implementation, 'refused', 'paseo-start-only', packet);
  }
  // Paseo packets are composed from request fields only; free caller text could restate or contradict the plan.
  if (['paseo', 'paseo-review'].includes(implementation) && packet) {
    return handoffResult(implementation, 'refused', 'free-packet-text-refused', packet);
  }
  if (implementation === 'paseo' && operation === 'start') {
    return (await import('./paseo.mjs')).startLifecycle(options);
  }
  if (implementation === 'paseo-review' && operation === 'start') {
    return (await import('./review.mjs')).startReview(options);
  }
  return handoffResult(implementation, 'refused', 'implementation-unavailable', packet);
}
