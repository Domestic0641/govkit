import { validateFrame, validateWorkingState } from './contracts.mjs';

function line(label, value) { return `- **${label}:** ${value}`; }
export function formatFrame(frame, { candidate = false } = {}) {
  validateFrame(frame);
  return [line(candidate ? 'Candidate target' : 'Target', `${frame.target.kind} / ${frame.target.identity}${frame.target.roadmap ? ` (${frame.target.roadmap})` : ''}`), line(candidate ? 'Candidate authorized workflow' : 'Authorized workflow', frame.authority.authorizedEntry ?? 'none — discussion/inspection only')];
}

export function renderConfirmationHeader({ result }) {
  const state = result.state;
  validateWorkingState(state);
  return [line('Working mode', state.workingMode.toUpperCase()), ...(state.frame ? formatFrame(state.frame) : [])].join('\n');
}

export function renderControlReturnFooter({ frame = null, disposition }) {
  if (!disposition || !['Complete', 'Approval required', 'Blocked'].includes(disposition.kind)) throw new Error('control-return-disposition-invalid');
  const required = ['workingMode', 'recommendedNextAction', 'reason'];
  const optional = ['authorityEvidence', 'workflowGate', 'branch', 'trustedCheckpoint'];
  if (Object.keys(disposition).some(key => !['kind', ...required, ...optional].includes(key))) throw new Error('control-return-disposition-invalid');
  if (required.some(key => typeof disposition[key] !== 'string' || !disposition[key].trim()) || optional.some(key => key in disposition && (typeof disposition[key] !== 'string' || !disposition[key].trim()))) throw new Error('control-return-disposition-incomplete');
  const mode = disposition.workingMode;
  if (!['governed', 'operate', 'direct', 'read-only'].includes(mode)) throw new Error('control-return-disposition-invalid');
  if (mode === 'governed') validateFrame(frame);
  else if (frame !== null) throw new Error('control-return-frame-invalid');
  const evidence = [...new Set([...(frame?.authority.provenance ?? []), ...(disposition.authorityEvidence ? [disposition.authorityEvidence] : [])])].join('; ');
  if (!evidence.trim()) throw new Error('control-return-disposition-incomplete');
  return [
    '---', '', line('Working mode', mode.toUpperCase()),
    ...(frame ? formatFrame(frame) : []), line('Authority evidence', evidence),
    ...(disposition.workflowGate ? [line('Current workflow / gate', disposition.workflowGate)] : []),
    ...(disposition.branch ? [line('Branch', disposition.branch)] : []),
    ...(disposition.trustedCheckpoint ? [line('Checkpoint / commit', disposition.trustedCheckpoint)] : []),
    line('Next recommended action', disposition.recommendedNextAction), '',
    `**Control returned because:** ${disposition.kind} — ${disposition.reason}`,
  ].join('\n');
}

// Typed presentation is separate from persisted invocation contracts. The adapter
// replaces recording metadata after append; it never scrapes procedure text.
export function renderActionDelivery(presentation, recording=presentation.recording) {
  if(!presentation||typeof presentation.commandResult!=='string'||typeof presentation.instructions!=='string'||!/^governance\.[a-z]+(?:-[a-z]+)*$/u.test(presentation.action)||!recording||![true,false,'unknown'].includes(recording.historyRecorded)||typeof recording.reason!=='string')throw Error('action-presentation-invalid');
  return `## Command result\n\n${presentation.commandResult}\nHistory recorded: ${recording.historyRecorded}. ${recording.reason}\n\n## Selected action\n\n${presentation.action}\n\n## Agent instructions\n\n${presentation.instructions.trim()}\n`;
}
