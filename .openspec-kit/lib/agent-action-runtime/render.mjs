import { validateFrame, validateObservation, validateResult } from './contracts.mjs';

function line(label, value) { return `- **${label}:** ${value}`; }
function observed(observations, id) { return observations.find((item) => item.definition === id)?.value; }
function workspace(observations) {
  const dirt = observed(observations, 'git.changes');
  return `${observed(observations, 'git.branch') ?? 'detached'} at ${observed(observations, 'git.head')}; dirt ${Array.isArray(dirt) ? dirt.length : 'unknown'}`;
}
function validateWorkspaceObservations(observations) {
  if (!Array.isArray(observations)) throw new Error('fresh-observations-required');
  observations.forEach(validateObservation);
  if (!['git.head','git.branch','git.changes'].every((id) => observations.some(({ definition }) => definition === id))) throw new Error('fresh-observations-required');
}

export function renderConfirmationHeader({ result, observations, entry }) {
  validateResult(result); validateWorkspaceObservations(observations);
  const frame = result.frame;
  return [
    'Governed Frame',
    line('Confirmation result', `${result.outcome}; source revision ${result.sourceRevision}`),
    line('Target', frame.target.roadmap ? `${frame.target.identity} (${frame.target.roadmap})` : frame.target.identity),
    line('Authority', frame.authority.grant),
    line('Observed workspace', workspace(observations)),
    line('Next', entry?.instruction ?? `Route ${result.route}; apply its own admission gate. This result grants no further authority.`),
  ].join('\n');
}

export function renderUnresolvedHeader({ acceptedRevision, reason, question, observations, historicalRecord = null }) {
  validateWorkspaceObservations(observations);
  if (!Number.isInteger(acceptedRevision) || acceptedRevision < 0 || typeof reason !== 'string' || !reason) throw new Error('unresolved-render-input-invalid');
  return [
    'Governed Frame',
    line('Confirmation result', `unresolved; accepted revision unchanged at ${acceptedRevision}`),
    line('Reason', reason),
    ...(question ? [line('Owner decision', question)] : []),
    line('Permitted continuation', 'Read-only work that does not rely on the unresolved meaning.'),
    line('Historical accepted frame', historicalRecord ? `revision ${historicalRecord.revision}; not current qualification` : 'None'),
    line('Observed workspace', workspace(observations)),
  ].join('\n');
}

export function renderControlReturnFooter({ frame, observations, disposition }) {
  validateFrame(frame); validateWorkspaceObservations(observations);
  if (!disposition || !['Complete','Approval required','Blocked'].includes(disposition.kind)) throw new Error('control-return-disposition-invalid');
  const fields = ['phase','lifecycleGate','approvalEvidence','mode','changeRoadmap','trustedCheckpoint','recommendedNextAction','reason'];
  if (fields.some((key) => typeof disposition[key] !== 'string' || !disposition[key])) throw new Error('control-return-disposition-incomplete');
  if (!['prompt-driven','change-driven','roadmap-driven'].includes(disposition.mode)) throw new Error('control-return-disposition-invalid');
  return [
    '---', '', line('Phase', disposition.phase), line('Lifecycle position / gate', disposition.lifecycleGate),
    line('Approval evidence', disposition.approvalEvidence), line('Mode', disposition.mode),
    line('Change / roadmap', disposition.changeRoadmap),
    line('Branch', observed(observations, 'git.branch') || `none (detached HEAD at ${observed(observations, 'git.head')})`),
    line('Checkpoint / commit', `${disposition.trustedCheckpoint}; observed ${workspace(observations)}`),
    line('Next recommended action', disposition.recommendedNextAction), '',
    `**Control returned because:** ${disposition.kind} — ${disposition.reason}`,
  ].join('\n');
}
