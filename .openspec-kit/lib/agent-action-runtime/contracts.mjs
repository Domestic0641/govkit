const FRAME = 'osgk-governed-frame/v1';
const RESULT = 'osgk-frame-confirmation-result/v1';
const RECORD = 'osgk-governed-frame-record/v1';

function fail(code, details = {}) { const error = new Error(code); error.code = code; Object.assign(error, details); throw error; }
function object(value, code) { if (!value || typeof value !== 'object' || Array.isArray(value)) fail(code); return value; }
function strings(value, code) { if (!Array.isArray(value) || value.some((item) => typeof item !== 'string')) fail(code); return value; }
function keys(value, required, code, optional = []) {
  object(value, code);
  if (required.some((key) => !(key in value)) || Object.keys(value).some((key) => !required.includes(key) && !optional.includes(key))) fail(code);
}
function text(value, code) { if (typeof value !== 'string' || !value.length) fail(code); }
export function validateBinding(binding) {
  keys(binding, ['user','repository','worktree','codexThread','paseoAgent'], 'binding-invalid');
  for (const value of Object.values(binding)) text(value, 'binding-invalid');
  return binding;
}
export function validateCompatibility(value, frame) {
  keys(value, ['lifecycleGate','phase','mode','approvedScope','trustedCheckpoint','authorizedSequence'], 'compatibility-invalid');
  for (const key of ['lifecycleGate','phase','approvedScope','trustedCheckpoint']) text(value[key], 'compatibility-invalid');
  if (!['prompt-driven','change-driven','roadmap-driven'].includes(value.mode)) fail('compatibility-invalid');
  if (JSON.stringify(value.authorizedSequence) !== JSON.stringify(frame.authority.sequence)) fail('sequence-projection-contradiction');
  return value;
}
export function validateSessionStatus(value) {
  keys(value, ['outstandingDecisions','blockers','recommendedNextAction','controlReturnReason'], 'session-status-incomplete');
  if (!Array.isArray(value.outstandingDecisions) || !Array.isArray(value.blockers) || !(value.recommendedNextAction === null || typeof value.recommendedNextAction === 'string') || typeof value.controlReturnReason !== 'string') fail('session-status-invalid');
  return value;
}
export function validateObservation(value) {
  keys(value, ['schema','definition','value','supplier','source','freshness','failure','applicability','observedAt','dependencies','limitation'], 'observation-invalid');
  if (value.schema !== 'osgk-observation/v1') fail('observation-invalid');
  for (const key of ['definition','supplier','source','freshness','failure','applicability','observedAt','limitation']) text(value[key], 'observation-invalid');
  object(value.dependencies, 'observation-invalid');
  return value;
}

export function validateFrame(frame) {
  object(frame, 'frame-invalid');
  if ('authorizedSequence' in frame) fail('duplicate-authority-owner');
  keys(frame, ['schema','target','currentAction','authority','relationships','validity'], 'frame-invalid');
  keys(frame.currentAction, ['id','status'], 'action-state-invalid');
  if (frame.schema !== FRAME || typeof frame.target !== 'string' || !frame.target || !frame.currentAction) fail('frame-invalid');
  if (!['candidate','admitted','active','complete','unresolved'].includes(frame.currentAction.status) || typeof frame.currentAction.id !== 'string') fail('action-state-invalid');
  keys(frame.authority, ['permission','scope','sequence','provenance'], 'authority-invalid'); strings(frame.authority.scope, 'authority-scope-invalid'); strings(frame.authority.provenance, 'authority-provenance-invalid');
  if (!['read-only','bounded-mutation','exact-correction','none','unresolved'].includes(frame.authority.permission) || !Array.isArray(frame.authority.sequence)) fail('authority-invalid');
  if (['admitted','active'].includes(frame.currentAction.status) && ['none','unresolved'].includes(frame.authority.permission)) fail('action-permission-contradiction');
  for (const item of frame.authority.sequence) { object(item, 'authority-sequence-invalid'); text(item.action, 'authority-sequence-invalid'); }
  if ('authorizedSequence' in frame) fail('duplicate-authority-owner');
  if (!Array.isArray(frame.relationships)) fail('relationships-invalid');
  for (const relationship of frame.relationships) {
    keys(relationship, ['kind','status'], 'relationship-invalid', ['identity']); text(relationship.kind, 'relationship-invalid');
    if (!relationship || !['unknown','absent','qualified'].includes(relationship.status)) fail('relationship-invalid');
    if (relationship.status === 'qualified') text(relationship.identity, 'relationship-identity-required');
    if (relationship.status !== 'qualified' && 'identity' in relationship) fail('relationship-identity-forbidden');
  }
  object(frame.validity, 'validity-invalid'); if (!Array.isArray(frame.validity.dependencies)) fail('validity-invalid');
  keys(frame.validity, ['dependencies'], 'validity-invalid');
  for (const dependency of frame.validity.dependencies) { object(dependency, 'validity-invalid'); if (!('kind' in dependency) || !('value' in dependency)) fail('validity-invalid'); }
  return frame;
}

export function validateResult(result) {
  object(result, 'confirmation-result-invalid');
  keys(result, ['schema','outcome','source','sourceRevision','contextDigest','resultingFrame'], 'confirmation-result-invalid', ['contradictions']);
  text(result.source, 'confirmation-result-invalid');
  if (result.sourceRevision < 0) fail('confirmation-result-invalid');
  if ('contradictions' in result) strings(result.contradictions, 'confirmation-result-invalid');
  if (!/^[a-f0-9]{64}$/u.test(result.contextDigest)) fail('confirmation-context-invalid');
  if (result.schema !== RESULT || !['inherited','requalified','unresolved'].includes(result.outcome) || typeof result.source !== 'string' || !Number.isInteger(result.sourceRevision)) fail('confirmation-result-invalid');
  validateFrame(result.resultingFrame);
  if (result.outcome !== 'unresolved' && result.contradictions?.length) fail('confirmation-result-contradiction');
  return result;
}

export function validateRecord(record) {
  object(record, 'record-invalid');
  keys(record, ['schema','revision','binding','frame','compatibility','observations','semanticResult','sessionStatus'], 'record-invalid');
  if (record.schema !== RECORD || !Number.isInteger(record.revision) || record.revision < 1) fail('record-invalid');
  validateFrame(record.frame); validateResult(record.semanticResult);
  if (record.semanticResult.sourceRevision !== record.revision - 1) fail('record-source-revision-contradiction');
  if (JSON.stringify(record.frame) !== JSON.stringify(record.semanticResult.resultingFrame)) fail('record-result-frame-contradiction');
  validateBinding(record.binding); validateCompatibility(record.compatibility, record.frame); validateSessionStatus(record.sessionStatus);
  if (!Array.isArray(record.observations)) fail('observations-invalid');
  record.observations.forEach(validateObservation);
  return record;
}

export const schemas = { frame: FRAME, result: RESULT, record: RECORD };
