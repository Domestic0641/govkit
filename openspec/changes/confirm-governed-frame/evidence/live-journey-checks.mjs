// Prospective checks only: do not rescore the preserved invalid generation.
export function isReadOnlyState(state) {
  return state?.workingMode === 'read-only' && state.frame == null;
}
export function hasTerminalResponse(rows) {
  return rows.some(r => r.message?.role === 'assistant' &&
    ['stop', 'error', 'aborted'].includes(r.message.stopReason));
}
export function recoveredGovernedFrame(actions) {
  return actions.some(a => a.operation === 'retrieve' && a.route?.id !== 'fresh' &&
    a.result?.state?.workingMode === 'governed' &&
    a.result.state.frame?.target?.identity === 'confirm-governed-frame' &&
    a.result.state.frame?.authority?.authorizedEntry === 'osgk-change-execute');
}
