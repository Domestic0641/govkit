import { validateCompatibility, validateFrame, validateObservation, validateResult } from './contracts.mjs';

function line(label, value) { return `- **${label}:** ${value}`; }
function action(frame) { return `${frame.currentAction.id} (${frame.currentAction.status})`; }
function authority(frame) { return `${frame.authority.authorizedEffect}; ${frame.authority.scope.length ? frame.authority.scope.join("; ") : "no permitted scope"}`; }
function sequence(frame) {
  return frame.authority.authorizedSequence.length ? frame.authority.authorizedSequence.map((item) => {
    const details = Object.entries(item).filter(([key]) => key !== 'action').map(([key, value]) => `${key}=${typeof value === 'string' ? value : JSON.stringify(value)}`);
    return details.length ? `${item.action} [${details.join('; ')}]` : item.action;
  }).join(' -> ') : 'None';
}
function observed(observations, id) { return observations.find((item) => item.definition === id)?.value; }
function workspace(observations) { const dirt = observed(observations, 'git.changes'); return `${observed(observations, 'git.branch') ?? 'detached'} at ${observed(observations, 'git.head')}; dirt ${Array.isArray(dirt) ? dirt.length : 'unknown'}`; }
function validateWorkspaceObservations(observations) {
  if (!Array.isArray(observations)) throw new Error('fresh-observations-required');
  observations.forEach(validateObservation);
  if (!['git.head','git.branch','git.changes'].every((id) => observations.some(({ definition }) => definition === id))) throw new Error('fresh-observations-required');
}

export function renderConfirmationHeader({ result, observations }) {
  validateResult(result);
  validateWorkspaceObservations(observations);
  const frame = result.resultingFrame;
  return [
    'Governed Frame',
    line('Confirmation result', `${result.outcome}; ${result.source} revision ${result.sourceRevision}`),
    line('Target', frame.target.roadmap ? `${frame.target.identity} (${frame.target.roadmap})` : frame.target.identity),
    line('Current action', action(frame)),
    line('Authority', authority(frame)),
    line('Authorized sequence', sequence(frame)),
    line('Observed workspace', workspace(observations)),
  ].join('\n');
}

export function renderUnresolvedHeader({ acceptedRevision, unresolved, permittedContinuation, observations, historicalRecord = null }) {
  validateWorkspaceObservations(observations);
  if (!Number.isInteger(acceptedRevision) || acceptedRevision < 0 || !Array.isArray(unresolved) || !unresolved.length) throw new Error('unresolved-render-input-invalid');
  const decisions = unresolved.map(({ section, reason, ownerDecision }) => `${section}: ${reason}; owner decision: ${ownerDecision}`).join(' | ');
  return [
    'Governed Frame',
    line('Confirmation result', `unresolved; non-admitted; accepted revision unchanged at ${acceptedRevision}`),
    line('Current action', 'Not currently qualified; confirmation is unresolved'),
    line('Applicable authority', 'Not currently qualified by this submission'),
    line('Authorized sequence', 'Not currently qualified by this submission'),
    line('Unresolved decisions', decisions),
    line('Permitted continuation', permittedContinuation),
    line('Historical accepted frame', historicalRecord ? `revision ${historicalRecord.revision}; not current qualification` : 'None'),
    line('Observed workspace', workspace(observations)),
  ].join('\n');
}

export function renderControlReturnFooter({ frame, observations, disposition }) {
  validateFrame(frame);
  if (!disposition || !['Complete','Approval required','Blocked'].includes(disposition.kind)) throw new Error('control-return-disposition-invalid');
  validateWorkspaceObservations(observations);
  if (disposition.activeAction && frame.authority.authorizedEffect === 'none') throw new Error('session-authority-contradiction');
  const compatibility = validateCompatibility(disposition.compatibility, frame);
  for (const key of ['approvalEvidence','changeRoadmap','recommendedNextAction','reason']) if (typeof disposition[key] !== 'string' || !disposition[key]) throw new Error('control-return-disposition-incomplete');
  return [
    '---',
    '',
    line('Phase', compatibility.phase),
    line('Lifecycle position / gate', compatibility.lifecycleGate),
    line('Approval evidence', disposition.approvalEvidence),
    line('Mode', compatibility.mode),
    line('Change / roadmap', disposition.changeRoadmap),
    line('Branch', observed(observations, 'git.branch') || `none (detached HEAD at ${observed(observations, 'git.head')})`),
    line('Checkpoint / commit', `${compatibility.trustedCheckpoint}; observed ${workspace(observations)}`),
    line('Next recommended action', disposition.recommendedNextAction),
    '',
    `**Control returned because:** ${disposition.kind} — ${disposition.reason}`,
  ].join('\n');
}
