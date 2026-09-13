import { validateFrame, validateResult } from './contracts.mjs';

function line(label, value) { return `- **${label}:** ${value}`; }
function action(frame) { return `${frame.currentAction.id} (${frame.currentAction.status})`; }
function authority(frame) { return `${frame.authority.permission}; scope entries: ${frame.authority.scope.length}`; }
function sequence(frame) { return frame.authority.sequence.length ? frame.authority.sequence.map((item) => item.action ?? item.id ?? 'unnamed').join(' -> ') : 'None'; }
function observed(observations, id) { return observations.find((item) => item.definition === id)?.value; }

export function renderConfirmationHeader({ result, observations }) {
  validateResult(result);
  if (!Array.isArray(observations) || !observed(observations, 'git.head')) throw new Error('fresh-observations-required');
  const frame = result.resultingFrame;
  return [
    '### Governed frame confirmation',
    '',
    line('Confirmation result', `${result.outcome}; ${result.source} revision ${result.sourceRevision}`),
    line('Target', frame.target),
    line('Current action', action(frame)),
    line('Authority', authority(frame)),
    line('Authorized sequence', sequence(frame)),
    line('Observed workspace', `${observed(observations, 'git.branch') ?? 'detached'} at ${observed(observations, 'git.head')}`),
  ].join('\n');
}

export function renderControlReturnFooter({ frame, observations, disposition }) {
  validateFrame(frame);
  if (!disposition || !['Complete','Approval required','Blocked'].includes(disposition.kind)) throw new Error('control-return-disposition-invalid');
  if (!Array.isArray(observations) || !observed(observations, 'git.head')) throw new Error('fresh-observations-required');
  if (disposition.activeAction && frame.authority.permission === 'none') throw new Error('session-authority-contradiction');
  const compatibility = disposition.compatibility ?? {};
  return [
    '---',
    '',
    line('Phase', compatibility.phase ?? 'None'),
    line('Lifecycle position / gate', compatibility.lifecycleGate ?? 'unresolved'),
    line('Approval evidence', disposition.approvalEvidence ?? 'None'),
    line('Mode', compatibility.mode ?? 'prompt-driven'),
    line('Change / roadmap', disposition.changeRoadmap ?? frame.target),
    line('Branch', observed(observations, 'git.branch') || `none (detached HEAD at ${observed(observations, 'git.head')})`),
    line('Checkpoint / commit', `${compatibility.trustedCheckpoint ?? 'unresolved'}; observed HEAD ${observed(observations, 'git.head')}`),
    line('Next recommended action', disposition.recommendedNextAction ?? 'None'),
    '',
    `**Control returned because:** ${disposition.kind} — ${disposition.reason}`,
  ].join('\n');
}
