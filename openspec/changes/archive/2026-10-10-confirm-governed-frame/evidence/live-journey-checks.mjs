import {readFileSync} from 'node:fs';
// Prospective checks only: do not rescore the preserved invalid generation.
export function readNativeEntries(file) {
  let text;
  try { text = readFileSync(file, 'utf8'); }
  catch (error) { if (error.code === 'ENOENT') return []; throw error; }
  if (!text.trim()) return [];
  const lines = text.split('\n').filter(line => line.trim());
  const entries = [];
  for (let i = 0; i < lines.length; i++) {
    try { entries.push(JSON.parse(lines[i])); }
    catch (error) {
      if (i === lines.length - 1 && !text.endsWith('\n')) break;
      throw error;
    }
  }
  return entries;
}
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
