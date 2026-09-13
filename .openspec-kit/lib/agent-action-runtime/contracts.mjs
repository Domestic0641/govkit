const FRAME = 'osgk-governed-frame/v1';
const RESULT = 'osgk-frame-confirmation-result/v1';
const RECORD = 'osgk-governed-frame-record/v1';

function fail(code, details = {}) { const error = new Error(code); error.code = code; Object.assign(error, details); throw error; }
function object(value, code) { if (!value || typeof value !== 'object' || Array.isArray(value)) fail(code); return value; }
function strings(value, code) { if (!Array.isArray(value) || value.some((item) => typeof item !== 'string')) fail(code); return value; }

export function validateFrame(frame) {
  object(frame, 'frame-invalid');
  if (frame.schema !== FRAME || typeof frame.target !== 'string' || !frame.target || !frame.currentAction) fail('frame-invalid');
  if (!['candidate','admitted','active','complete','unresolved'].includes(frame.currentAction.status) || typeof frame.currentAction.id !== 'string') fail('action-state-invalid');
  object(frame.authority, 'authority-invalid'); strings(frame.authority.scope, 'authority-scope-invalid'); strings(frame.authority.provenance, 'authority-provenance-invalid');
  if (!['read-only','bounded-mutation','exact-correction','none','unresolved'].includes(frame.authority.permission) || !Array.isArray(frame.authority.sequence)) fail('authority-invalid');
  if ('authorizedSequence' in frame) fail('duplicate-authority-owner');
  if (!Array.isArray(frame.relationships)) fail('relationships-invalid');
  for (const relationship of frame.relationships) {
    if (!relationship || !['unknown','absent','qualified'].includes(relationship.status)) fail('relationship-invalid');
    if (relationship.status === 'qualified' && !relationship.identity) fail('relationship-identity-required');
    if (relationship.status !== 'qualified' && 'identity' in relationship) fail('relationship-identity-forbidden');
  }
  object(frame.validity, 'validity-invalid'); if (!Array.isArray(frame.validity.dependencies)) fail('validity-invalid');
  return frame;
}

export function validateResult(result) {
  object(result, 'confirmation-result-invalid');
  if (result.schema !== RESULT || !['inherited','requalified','unresolved'].includes(result.outcome) || typeof result.source !== 'string' || !Number.isInteger(result.sourceRevision)) fail('confirmation-result-invalid');
  validateFrame(result.resultingFrame);
  if (result.outcome !== 'unresolved' && result.contradictions?.length) fail('confirmation-result-contradiction');
  return result;
}

export function validateRecord(record) {
  object(record, 'record-invalid');
  if (record.schema !== RECORD || !Number.isInteger(record.revision) || record.revision < 1) fail('record-invalid');
  validateFrame(record.frame); validateResult(record.semanticResult);
  if (JSON.stringify(record.frame) !== JSON.stringify(record.semanticResult.resultingFrame)) fail('record-result-frame-contradiction');
  for (const name of ['binding','compatibility','sessionStatus']) object(record[name], `${name}-invalid`);
  if (!Array.isArray(record.observations)) fail('observations-invalid');
  if ('authorizedSequence' in record.compatibility && JSON.stringify(record.compatibility.authorizedSequence) !== JSON.stringify(record.frame.authority.sequence)) fail('sequence-projection-contradiction');
  for (const key of ['outstandingDecisions','blockers','recommendedNextAction','controlReturnReason']) if (!(key in record.sessionStatus)) fail('session-status-incomplete');
  return record;
}

export const schemas = { frame: FRAME, result: RESULT, record: RECORD };
