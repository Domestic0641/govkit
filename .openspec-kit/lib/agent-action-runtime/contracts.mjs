const FRAME = 'osgk-governed-frame/v2';
const RESULT = 'osgk-frame-confirmation-result/v1';
const RECORD = 'osgk-governed-frame-record/v1';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const schemaMap = Object.fromEntries(['judgment','governed-frame','authority','compatibility','session-status'].map((name) => [name, require(`../../config/agent-actions/schemas/${name}.schema.json`)]));
const SCHEMA_KEYS = new Set(['$schema','$id','$ref','title','type','const','enum','minimum','minLength','pattern','required','properties','additionalProperties','items','minItems','maxItems','contains','minContains','maxContains','allOf','oneOf','if','then']);

function fail(code, details = {}) { const error = new Error(code); error.code = code; Object.assign(error, details); throw error; }
function object(value, code) { if (!value || typeof value !== 'object' || Array.isArray(value)) fail(code); return value; }
function strings(value, code) { if (!Array.isArray(value) || value.some((item) => typeof item !== 'string')) fail(code); return value; }
function keys(value, required, code, optional = []) {
  object(value, code);
  if (required.some((key) => !Object.prototype.hasOwnProperty.call(value, key)) || Object.keys(value).some((key) => !required.includes(key) && !optional.includes(key))) fail(code);
}
function text(value, code) { if (typeof value !== 'string' || !value.length) fail(code); }
function schemaType(value) { if (value === null) return 'null'; if (Array.isArray(value)) return 'array'; if (Number.isInteger(value)) return 'integer'; return typeof value === 'object' ? 'object' : typeof value; }
function own(value, key) { return Object.prototype.hasOwnProperty.call(value, key); }
function schemaTypesMatch(value, declared) {
  const actual = schemaType(value);
  return declared.includes(actual) || (actual === 'integer' && declared.includes('number'));
}
function schemaEqual(left, right) {
  if (left === right) return true;
  if (Array.isArray(left) || Array.isArray(right)) return Array.isArray(left) && Array.isArray(right) && left.length === right.length && left.every((item, index) => schemaEqual(item, right[index]));
  if (!left || !right || typeof left !== 'object' || typeof right !== 'object') return false;
  const leftKeys = Object.keys(left); const rightKeys = Object.keys(right);
  return leftKeys.length === rightKeys.length && leftKeys.every((key) => own(right, key) && schemaEqual(left[key], right[key]));
}
function schemaTarget(reference) {
  if (typeof reference !== 'string' || !reference.endsWith('.schema.json')) fail('unsupported-judgment-schema-reference', { reference });
  const target = schemaMap[reference.replace('.schema.json', '')];
  if (!target) fail('unsupported-judgment-schema-reference', { reference });
  return target;
}
function admitSchema(schema, active = new Set()) {
  if (typeof schema === 'boolean') return;
  if (!schema || typeof schema !== 'object' || Array.isArray(schema)) fail('unsupported-judgment-schema');
  if (active.has(schema)) fail('unsupported-judgment-schema-reference');
  active.add(schema);
  const unsupported = Object.keys(schema).find((key) => !SCHEMA_KEYS.has(key));
  if (unsupported) fail('unsupported-judgment-schema-keyword', { keyword: unsupported });
  for (const keyword of ['$schema','$id','title']) if (keyword in schema && typeof schema[keyword] !== 'string') fail('unsupported-judgment-schema');
  if ('$schema' in schema && schema.$schema !== 'https://json-schema.org/draft/2020-12/schema') fail('unsupported-judgment-schema');
  if ('type' in schema) {
    const types = Array.isArray(schema.type) ? schema.type : [schema.type];
    if (!types.length || types.some((type) => !['null','boolean','object','array','number','integer','string'].includes(type)) || new Set(types).size !== types.length) fail('unsupported-judgment-schema');
  }
  if ('enum' in schema && (!Array.isArray(schema.enum) || !schema.enum.length || schema.enum.some((candidate, index) => schema.enum.slice(0, index).some((prior) => schemaEqual(prior, candidate))))) fail('unsupported-judgment-schema');
  if ('minimum' in schema && (typeof schema.minimum !== 'number' || !Number.isFinite(schema.minimum))) fail('unsupported-judgment-schema');
  for (const keyword of ['minLength','minItems','maxItems','minContains','maxContains']) if (keyword in schema && (!Number.isInteger(schema[keyword]) || schema[keyword] < 0)) fail('unsupported-judgment-schema');
  if ('pattern' in schema) {
    if (typeof schema.pattern !== 'string') fail('unsupported-judgment-schema');
    try { new RegExp(schema.pattern, 'u'); } catch { fail('unsupported-judgment-schema'); }
  }
  if ('required' in schema && (!Array.isArray(schema.required) || schema.required.some((key) => typeof key !== 'string') || new Set(schema.required).size !== schema.required.length)) fail('unsupported-judgment-schema');
  if ('properties' in schema && (!schema.properties || typeof schema.properties !== 'object' || Array.isArray(schema.properties))) fail('unsupported-judgment-schema');
  if ('additionalProperties' in schema && typeof schema.additionalProperties !== 'boolean') fail('unsupported-judgment-schema');
  if ('$ref' in schema) admitSchema(schemaTarget(schema.$ref), active);
  if ('items' in schema) admitSchema(schema.items, active);
  if ('contains' in schema) admitSchema(schema.contains, active);
  for (const child of Object.values(schema.properties ?? {})) admitSchema(child, active);
  for (const keyword of ['allOf','oneOf']) if (keyword in schema) {
    if (!Array.isArray(schema[keyword]) || !schema[keyword].length) fail('unsupported-judgment-schema');
    for (const child of schema[keyword]) admitSchema(child, active);
  }
  for (const keyword of ['if','then']) if (keyword in schema) admitSchema(schema[keyword], active);
  active.delete(schema);
}
function schemaValid(value, schema) {
  if (typeof schema === 'boolean') return schema;
  if (schema.$ref && !schemaValid(value, schemaTarget(schema.$ref))) return false;
  if ('const' in schema && !schemaEqual(value, schema.const)) return false;
  if (schema.enum && !schema.enum.some((candidate) => schemaEqual(value, candidate))) return false;
  if (schema.type && !schemaTypesMatch(value, Array.isArray(schema.type) ? schema.type : [schema.type])) return false;
  if (typeof value === 'number' && schema.minimum !== undefined && value < schema.minimum) return false;
  if (typeof value === 'string' && ((schema.minLength && [...value].length < schema.minLength) || (schema.pattern && !new RegExp(schema.pattern, 'u').test(value)))) return false;
  if (Array.isArray(value)) {
    if ((schema.minItems !== undefined && value.length < schema.minItems) || (schema.maxItems !== undefined && value.length > schema.maxItems)) return false;
    if ('items' in schema && value.some((item) => !schemaValid(item, schema.items))) return false;
    if ('contains' in schema) {
      const count = value.filter((item) => schemaValid(item, schema.contains)).length;
      if (count < (schema.minContains ?? 1) || (schema.maxContains !== undefined && count > schema.maxContains)) return false;
    }
  }
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    if (schema.required?.some((key) => !own(value, key))) return false;
    if (schema.additionalProperties === false && Object.keys(value).some((key) => !own(schema.properties ?? {}, key))) return false;
    for (const [key, child] of Object.entries(schema.properties ?? {})) if (own(value, key) && !schemaValid(value[key], child)) return false;
  }
  if (schema.allOf?.some((item) => !schemaValid(value, item))) return false;
  if (schema.oneOf && schema.oneOf.filter((item) => schemaValid(value, item)).length !== 1) return false;
  if ('if' in schema && schemaValid(value, schema.if) && 'then' in schema && !schemaValid(value, schema.then)) return false;
  return true;
}
export function validatePublicSchemaValue(value, schema) {
  admitSchema(schema);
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
  if (JSON.stringify(value.authorizedSequence) !== JSON.stringify(frame.authority.authorizedSequence)) fail('sequence-projection-contradiction');
  return value;
}
export function validateSessionStatus(value) {
  keys(value, ['outstandingDecisions','blockers','recommendedNextAction','controlReturnReason'], 'session-status-incomplete');
  if (!Array.isArray(value.outstandingDecisions) || !Array.isArray(value.blockers) || !(value.recommendedNextAction === null || typeof value.recommendedNextAction === 'string') || typeof value.controlReturnReason !== 'string') fail('session-status-invalid');
  return value;
}
export function validateObservation(value) {
  keys(value, ['schema','definition','definitionDigest','value','supplier','source','freshness','failure','applicability','observedAt','dependencies','limitation'], 'observation-invalid', ['failureResult']);
  if (value.schema !== 'osgk-observation/v1') fail('observation-invalid');
  for (const key of ['definition','supplier','source','freshness','failure','applicability','observedAt','limitation']) text(value[key], 'observation-invalid');
  if (!/^[a-f0-9]{64}$/u.test(value.definitionDigest)) fail('observation-invalid');
  object(value.dependencies, 'observation-invalid');
  if ('failureResult' in value) {
    keys(value.failureResult, ['kind','diagnostic'], 'observation-invalid');
    if (!['unknown','blocker','unsupported','qualified-absence','conflict'].includes(value.failureResult.kind) || value.failureResult.kind !== value.failure || value.value !== null) fail('observation-invalid');
  }
  return value;
}

export function validateJudgment(value) {
  admitSchema(schemaMap.judgment);
  keys(value, ['classification','request','sections','outcome','rationale'], 'judgment-schema-invalid', ['frame','compatibility','sessionStatus','contradictions']);
  if (value.classification !== 'build-change' || !['inherited','requalified','unresolved'].includes(value.outcome)) fail('judgment-schema-invalid');
  text(value.rationale, 'judgment-schema-invalid');
  if (!/^[a-f0-9]{64}$/u.test(value.request)) fail('judgment-schema-invalid');
  if (!Array.isArray(value.sections) || value.sections.length !== 3) fail('judgment-schema-invalid');
  const names = ['target','currentAction','authority'];
  if (new Set(value.sections.map(({ section }) => section)).size !== names.length) fail('judgment-schema-invalid');
  for (const decision of value.sections) {
    keys(decision, ['section','decision'], 'judgment-schema-invalid', ['rationale','ownerDecision','value']);
    if (!names.includes(decision.section) || !['retain','replace','unresolved'].includes(decision.decision)) fail('judgment-schema-invalid');
    if ('rationale' in decision) text(decision.rationale, 'judgment-schema-invalid');
    if ('ownerDecision' in decision) text(decision.ownerDecision, 'judgment-schema-invalid');
    if (decision.decision === 'retain' && !('rationale' in decision)) fail('judgment-schema-invalid');
    if (decision.decision === 'replace' && !('value' in decision)) fail('judgment-schema-invalid');
    if (decision.decision === 'unresolved' && (!('rationale' in decision) || !('ownerDecision' in decision))) fail('judgment-schema-invalid');
    if (decision.decision === 'replace') {
      if (decision.section === 'target' && (!decision.value || typeof decision.value.identity !== 'string' || !decision.value.identity || Object.keys(decision.value).some((key) => !['identity','roadmap'].includes(key)))) fail('judgment-schema-invalid');
      if (decision.section === 'currentAction' && (!decision.value || typeof decision.value.id !== 'string' || !decision.value.id || !['candidate','admitted','active','complete','unresolved'].includes(decision.value.status))) fail('judgment-schema-invalid');
      if (decision.section === 'authority') validatePublicSchemaValue(decision.value, schemaMap.authority);
    }
  }
  if ('frame' in value) validateFrame(value.frame);
  if ('compatibility' in value) {
    keys(value.compatibility, ['lifecycleGate','phase','mode','approvedScope','trustedCheckpoint','authorizedSequence'], 'judgment-schema-invalid');
    for (const key of ['lifecycleGate','phase','approvedScope','trustedCheckpoint']) text(value.compatibility[key], 'judgment-schema-invalid');
    if (!['prompt-driven','change-driven','roadmap-driven'].includes(value.compatibility.mode) || !Array.isArray(value.compatibility.authorizedSequence) || value.compatibility.authorizedSequence.some((item) => !item || typeof item !== 'object' || Array.isArray(item))) fail('judgment-schema-invalid');
  }
  validateSessionStatus(value.sessionStatus);
  if ('contradictions' in value) strings(value.contradictions, 'judgment-schema-invalid');
  return value;
}

export function validateFrame(frame) {
  object(frame, 'frame-invalid');
  if ('authorizedSequence' in frame) fail('duplicate-authority-owner');
  keys(frame, ['schema','target','currentAction','authority'], 'frame-invalid');
  keys(frame.currentAction, ['id','status'], 'action-state-invalid');
  if (frame.schema !== FRAME || !frame.currentAction) fail('frame-invalid');
  keys(frame.target, ['identity'], 'target-invalid', ['roadmap']); text(frame.target.identity, 'target-invalid'); if ('roadmap' in frame.target) text(frame.target.roadmap, 'target-invalid');
  if (!['candidate','admitted','active','complete','unresolved'].includes(frame.currentAction.status) || typeof frame.currentAction.id !== 'string' || !frame.currentAction.id) fail('action-state-invalid');
  keys(frame.authority, ['authorizedEffect','scope','authorizedSequence','provenance'], 'authority-invalid'); strings(frame.authority.scope, 'authority-scope-invalid'); strings(frame.authority.provenance, 'authority-provenance-invalid');
  if (!['read-only','bounded-mutation','exact-correction','none','unresolved'].includes(frame.authority.authorizedEffect) || !Array.isArray(frame.authority.authorizedSequence)) fail('authority-invalid');
  if (['admitted','active'].includes(frame.currentAction.status) && ['none','unresolved'].includes(frame.authority.authorizedEffect)) fail('action-permission-contradiction');
  for (const item of frame.authority.authorizedSequence) { object(item, 'authority-sequence-invalid'); text(item.action, 'authority-sequence-invalid'); }
  if ('authorizedSequence' in frame) fail('duplicate-authority-owner');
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
  keys(record, ['schema','revision','binding','frame','compatibility','observations','semanticResult','sessionStatus'], 'record-invalid', ['qualificationDigest','submissionDigest']);
  if (record.schema !== RECORD || !Number.isInteger(record.revision) || record.revision < 1) fail('record-invalid');
  validateFrame(record.frame); validateResult(record.semanticResult);
  if (record.semanticResult.sourceRevision !== record.revision - 1) fail('record-source-revision-contradiction');
  if (JSON.stringify(record.frame) !== JSON.stringify(record.semanticResult.resultingFrame)) fail('record-result-frame-contradiction');
  validateBinding(record.binding); validateCompatibility(record.compatibility, record.frame); validateSessionStatus(record.sessionStatus);
  if (!Array.isArray(record.observations)) fail('observations-invalid');
  record.observations.forEach(validateObservation);
  if ('submissionDigest' in record && !/^[a-f0-9]{64}$/u.test(record.submissionDigest)) fail('record-invalid');
  if ('qualificationDigest' in record && !/^[a-f0-9]{64}$/u.test(record.qualificationDigest)) fail('record-invalid');
  return record;
}

export const schemas = { frame: FRAME, result: RESULT, record: RECORD };
