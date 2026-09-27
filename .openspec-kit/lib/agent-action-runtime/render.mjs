import { validateFrame, validateResult } from './contracts.mjs';

function line(label, value) { return `- **${label}:** ${value}`; }
export function formatFrame(frame, { candidate = false } = {}) {
  validateFrame(frame);
  return [line(candidate ? 'Candidate target' : 'Target', frame.target.roadmap ? `${frame.target.identity} (${frame.target.roadmap})` : frame.target.identity), line(candidate ? 'Candidate authority' : 'Authority', frame.authority.grant)];
}

export function renderConfirmationHeader({ result, entry }) {
  validateResult(result);
  const frame = result.frame;
  return [
    'Governed Frame',
    ...formatFrame(frame),
    line('Next', result.route ? entry?.instruction ?? `Enter ${result.route} through its own admission gate.` : 'None; continue the authorized discussion without workflow admission.'),
  ].join('\n');
}

export function renderUnresolvedHeader({ acceptedRevision, reason, question, historicalRecord = null }) {
  if (!Number.isInteger(acceptedRevision) || acceptedRevision < 0 || typeof reason !== 'string' || !reason) throw new Error('unresolved-render-input-invalid');
  return [
    'Governed Frame',
    line('Confirmation result', `unresolved; accepted revision unchanged at ${acceptedRevision}`),
    line('Reason', reason),
    ...(question ? [line('Owner decision', question)] : []),
    line('Next', 'Stop dependent work and resolve the missing meaning.'),
    line('Historical accepted frame', historicalRecord ? `revision ${historicalRecord.revision}; not current qualification` : 'None'),
  ].join('\n');
}

export function renderControlReturnFooter({ frame, disposition }) {
  validateFrame(frame);
  if (!disposition || !['Complete','Approval required','Blocked'].includes(disposition.kind)) throw new Error('control-return-disposition-invalid');
  const fields = ['phase','lifecycleGate','approvalEvidence','mode','changeRoadmap','branch','trustedCheckpoint','recommendedNextAction','reason'];
  if (fields.some((key) => typeof disposition[key] !== 'string' || !disposition[key])) throw new Error('control-return-disposition-incomplete');
  if (!['prompt-driven','change-driven','roadmap-driven'].includes(disposition.mode)) throw new Error('control-return-disposition-invalid');
  return [
    'Governed Frame', ...formatFrame(frame), line('Next', disposition.recommendedNextAction), '',
    '---', '', line('Phase', disposition.phase), line('Lifecycle position / gate', disposition.lifecycleGate),
    line('Approval evidence', disposition.approvalEvidence), line('Mode', disposition.mode),
    line('Change / roadmap', disposition.changeRoadmap),
    line('Branch', disposition.branch),
    line('Checkpoint / commit', disposition.trustedCheckpoint),
    line('Next recommended action', disposition.recommendedNextAction), '',
    `**Control returned because:** ${disposition.kind} — ${disposition.reason}`,
  ].join('\n');
}
