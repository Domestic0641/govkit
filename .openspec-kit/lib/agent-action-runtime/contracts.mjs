const FRAME = 'osgk-governed-frame/v1';
const RESULT = 'osgk-frame-confirmation-result/v1';
const RECORD = 'osgk-governed-frame-record/v1';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const schemaMap = Object.fromEntries(['judgment','governed-frame','authority','relationship','validity','compatibility','session-status'].map((name) => [name, require(`../../config/agent-actions/schemas/${name}.schema.json`)]));
const SCHEMA_KEYS = new Set(['$schema','$id','$ref','title','type','const','enum','minimum','minLength','pattern','required','properties','additionalProperties','items','minItems','maxItems','contains','minContains','maxContains','allOf','oneOf','if','then']);

function fail(code, details = {}) { const error = new Error(code); error.code = code; Object.assign(error, details); throw error; }
function object(value, code) { if (!value || typeof value !== 'object' || Array.isArray(value)) fail(code); return value; }
function strings(value, code) { if (!Array.isArray(value) || value.some((item) => typeof item !== 'string')) fail(code); return value; }
function keys(value, required, code, optional = []) {
  object(value, code);
  if (required.some((key) => !(key in value)) || Object.keys(value).some((key) => !required.includes(key) && !optional.includes(key))) fail(code);
}
function text(value, code) { if (typeof value !== 'string' || !value.length) fail(code); }
function schemaType(value) { if (value === null) return 'null'; if (Array.isArray(value)) return 'array'; if (Number.isInteger(value)) return 'integer'; return typeof value === 'object' ? 'object' : typeof value; }
function schemaValid(value, schema) {
  const unsupported = Object.keys(schema).find((key) => !SCHEMA_KEYS.has(key));
  if (unsupported) fail('unsupported-judgment-schema-keyword', { keyword: unsupported });
  if (schema.$ref) return schemaValid(value, schemaMap[schema.$ref.replace('.schema.json', '')]);
  if (schema.const !== undefined && value !== schema.const) return false;
  if (schema.enum && !schema.enum.includes(value)) return false;
  if (schema.type && !(Array.isArray(schema.type) ? schema.type : [schema.type]).includes(schemaType(value))) return false;
  if (typeof value === 'number' && schema.minimum !== undefined && value < schema.minimum) return false;
  if (typeof value === 'string' && ((schema.minLength && value.length < schema.minLength) || (schema.pattern && !new RegExp(schema.pattern, 'u').test(value)))) return false;
  if (Array.isArray(value)) {
    if ((schema.minItems !== undefined && value.length < schema.minItems) || (schema.maxItems !== undefined && value.length > schema.maxItems)) return false;
    if (schema.items && value.some((item) => !schemaValid(item, schema.items))) return false;
    if (schema.contains) {
      const count = value.filter((item) => schemaValid(item, schema.contains)).length;
      if (count < (schema.minContains ?? 1) || (schema.maxContains !== undefined && count > schema.maxContains)) return false;
    }
  }
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    if (schema.required?.some((key) => !(key in value))) return false;
    if (schema.additionalProperties === false && Object.keys(value).some((key) => !(key in (schema.properties ?? {})))) return false;
    for (const [key, child] of Object.entries(schema.properties ?? {})) if (key in value && !schemaValid(value[key], child)) return false;
  }
  if (schema.allOf?.some((item) => !schemaValid(value, item))) return false;
  if (schema.oneOf && schema.oneOf.filter((item) => schemaValid(value, item)).length !== 1) return false;
  if (schema.if && schemaValid(value, schema.if) && schema.then && !schemaValid(value, schema.then)) return false;
  return true;
}
export function validatePublicSchemaValue(value, schema) {
  if (!schemaValid(value, schema)) fail('judgment-schema-invalid');
  return value;
}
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
  keys(value, ['schema','definition','value','supplier','source','freshness','failure','applicability','observedAt','dependencies','limitation'], 'observation-invalid', ['failureResult']);
  if (value.schema !== 'osgk-observation/v1') fail('observation-invalid');
  for (const key of ['definition','supplier','source','freshness','failure','applicability','observedAt','limitation']) text(value[key], 'observation-invalid');
  object(value.dependencies, 'observation-invalid');
  if ('failureResult' in value) {
    keys(value.failureResult, ['kind','diagnostic'], 'observation-invalid');
    if (!['unknown','blocker','unsupported','qualified-absence','conflict'].includes(value.failureResult.kind) || value.failureResult.kind !== value.failure || value.value !== null) fail('observation-invalid');
  }
  return value;
}

export function validateJudgment(value) {
  validatePublicSchemaValue(value, schemaMap.judgment);
  keys(value, ['classification','packet','sections','outcome','sourceRevision','contextDigest','rationale','sessionStatus'], 'judgment-schema-invalid', ['frame','compatibility','contradictions']);
  if (value.classification !== 'build-change' || !['inherited','requalified','unresolved'].includes(value.outcome) || !Number.isInteger(value.sourceRevision) || value.sourceRevision < 0 || !/^[a-f0-9]{64}$/u.test(value.contextDigest)) fail('judgment-schema-invalid');
  text(value.rationale, 'judgment-schema-invalid');
  keys(value.packet, ['packet','path','bytes','sha256','manifest','expectedMarker'], 'judgment-schema-invalid', Object.keys(value.packet).filter((key) => !['packet','path','bytes','sha256','manifest','expectedMarker'].includes(key)));
  if (!Array.isArray(value.sections) || value.sections.length !== 5) fail('judgment-schema-invalid');
  const names = ['target','currentAction','authority','relationships','validity'];
  if (new Set(value.sections.map(({ section }) => section)).size !== names.length) fail('judgment-schema-invalid');
  for (const decision of value.sections) {
    keys(decision, ['section','decision'], 'judgment-schema-invalid', ['rationale','ownerDecision','value']);
    if (!names.includes(decision.section) || !['retain','replace','unresolved'].includes(decision.decision)) fail('judgment-schema-invalid');
    if ('rationale' in decision) text(decision.rationale, 'judgment-schema-invalid');
    if ('ownerDecision' in decision) text(decision.ownerDecision, 'judgment-schema-invalid');
    if (decision.decision === 'retain' && !('rationale' in decision)) fail('judgment-schema-invalid');
    if (decision.decision === 'replace' && !('value' in decision)) fail('judgment-schema-invalid');
    if (decision.decision === 'unresolved' && (!('rationale' in decision) || !('ownerDecision' in decision))) fail('judgment-schema-invalid');
  }
  if ('frame' in value) validateFrame(value.frame);
  if ('compatibility' in value) {
    keys(value.compatibility, ['lifecycleGate','phase','mode','approvedScope','trustedCheckpoint','authorizedSequence'], 'judgment-schema-invalid');
    for (const key of ['lifecycleGate','phase','approvedScope','trustedCheckpoint']) text(value.compatibility[key], 'judgment-schema-invalid');
    if (!['prompt-driven','change-driven','roadmap-driven'].includes(value.compatibility.mode) || !Array.isArray(value.compatibility.authorizedSequence)) fail('judgment-schema-invalid');
  }
  validateSessionStatus(value.sessionStatus);
  if ('contradictions' in value) strings(value.contradictions, 'judgment-schema-invalid');
  return value;
}

export function validateFrame(frame) {
  object(frame, 'frame-invalid');
  if ('authorizedSequence' in frame) fail('duplicate-authority-owner');
  keys(frame, ['schema','target','currentAction','authority','relationships','validity'], 'frame-invalid');
  keys(frame.currentAction, ['id','status'], 'action-state-invalid');
  if (frame.schema !== FRAME || typeof frame.target !== 'string' || !frame.target || !frame.currentAction) fail('frame-invalid');
  if (!['candidate','admitted','active','complete','unresolved'].includes(frame.currentAction.status) || typeof frame.currentAction.id !== 'string' || !frame.currentAction.id) fail('action-state-invalid');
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
  if (!schemaValid(frame, schemaMap['governed-frame'])) fail('frame-invalid');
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
