import { validateFrame, validateResult } from './contracts.mjs';

function line(label, value) { return `- **${label}:** ${value}`; }
export function formatFrame(frame, { candidate = false } = {}) {
  validateFrame(frame);
  return [line(candidate ? 'Candidate target' : 'Target', `${frame.target.kind}: ${frame.target.identity}${frame.target.roadmap ? ` (${frame.target.roadmap})` : ''}`), line(candidate ? 'Candidate authorized workflow' : 'Authorized workflow', frame.authority.authorizedEntry ?? 'None')];
}

export function renderConfirmationHeader({ result }) {
  validateResult(result);
  const frame = result.frame;
  return [
    'Governed Frame',
    ...formatFrame(frame),
  ].join('\n');
}

export function renderUnresolvedHeader({ reason, question, historicalRecord = null }) {
  if (typeof reason !== 'string' || !reason) throw new Error('unresolved-render-input-invalid');
  return [
    'Governed Frame',
    line('Confirmation result', 'unresolved; no new authority accepted'),
    line('Reason', reason),
    ...(question ? [line('Owner decision', question)] : []),
    line('Permitted continuation', 'Stop dependent work and resolve the missing meaning.'),
    line('Historical accepted frame', historicalRecord?.frame ? 'Present; reassess before reliance' : 'None'),
  ].join('\n');
}

export function renderControlReturnFooter({ frame, disposition }) {
  validateFrame(frame);
  if (!disposition || !['Complete','Approval required','Blocked'].includes(disposition.kind)) throw new Error('control-return-disposition-invalid');
  const fields = ['phase','lifecycleGate','approvalEvidence','mode','changeRoadmap','branch','trustedCheckpoint','recommendedNextAction','reason'];
  if (fields.some((key) => typeof disposition[key] !== 'string' || !disposition[key])) throw new Error('control-return-disposition-incomplete');
  if (!['prompt-driven','change-driven','roadmap-driven'].includes(disposition.mode)) throw new Error('control-return-disposition-invalid');
  return [
    'Governed Frame', ...formatFrame(frame), '',
    '---', '', line('Phase', disposition.phase), line('Lifecycle position / gate', disposition.lifecycleGate),
    line('Approval evidence', disposition.approvalEvidence), line('Mode', disposition.mode),
    line('Change / roadmap', disposition.changeRoadmap),
    line('Branch', disposition.branch),
    line('Checkpoint / commit', disposition.trustedCheckpoint),
    line('Next recommended action', disposition.recommendedNextAction), '',
    `**Control returned because:** ${disposition.kind} — ${disposition.reason}`,
  ].join('\n');
}
