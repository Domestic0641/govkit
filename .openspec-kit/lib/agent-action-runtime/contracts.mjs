const FRAME = 'osgk-governed-frame/v5';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const schemaMap = Object.fromEntries(['governed-frame','working-state','working-state-input','working-confirmation-result','action-invocation','action-invocation-result','action-history-context'].map((name) => [name, require(`../../config/agent-actions/schemas/${name}.schema.json`)]));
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
export function validateFrame(frame) {
  admitSchema(schemaMap['governed-frame']);
  if (!schemaValid(frame, schemaMap['governed-frame'])) fail('frame-invalid');
  return frame;
}
export function validateObservation(value) {
  if (value?.schema === 'osgk-observation/v1') {
    keys(value, ['schema','definition','definitionDigest','value','supplier','source','freshness','failure','applicability','observedAt','dependencies','limitation'], 'observation-invalid', ['failureResult']);
    if (!/^[a-f0-9]{64}$/u.test(value.definitionDigest)) fail('observation-invalid');
    return value;
  }
  keys(value, ['schema','definition','definitionDigest','value','dependencies'], 'observation-invalid', ['failureResult']);
  if (value.schema !== 'osgk-observation/v2' || !/^[a-f0-9]{64}$/u.test(value.definitionDigest)) fail('observation-invalid');
  text(value.definition, 'observation-invalid'); object(value.dependencies, 'observation-invalid');
  if ('failureResult' in value) {
    keys(value.failureResult, ['kind','diagnostic'], 'observation-invalid');
    if (!['unknown','blocker','unsupported','qualified-absence','conflict'].includes(value.failureResult.kind) || value.value !== null) fail('observation-invalid');
  }
  return value;
}
export const schemas = { frame: FRAME, state: 'osgk-working-state/v1', invocation: 'osgk-action-invocation/v1', result: 'osgk-working-confirmation-result/v2' };

export function validateWorkingState(value) { validatePublicSchemaValue(value, schemaMap['working-state']); return value; }
export function validateWorkingStateInput(value) {
  validatePublicSchemaValue(value, schemaMap['working-state-input']);
  return validateWorkingState({ schema: 'osgk-working-state/v1', ...value, ...(value.workingMode === 'governed' ? {frame: {schema: FRAME, ...value.frame}} : {}) });
}
export function validateWorkingResult(value) {
  validatePublicSchemaValue(value, schemaMap['working-confirmation-result']);
  if (value.determination !== null) validateWorkingState(value.determination);
  if (value.state !== null) validateWorkingState(value.state);
  if (value.status === 'established' && (value.determination === null || !schemaEqual(value.state,value.determination))) fail('confirmation-result-invalid');
  if (value.status !== 'established' && value.determination !== null) fail('confirmation-result-invalid');
  if (value.candidateMode !== (value.state?.workingMode??null) || (value.status==='established' ? !['determination-validated','determination-recorded'].includes(value.kind) || value.semanticApplicability!=='agent-determination' : value.kind!=='instructions-served' || value.semanticApplicability!=='not-recorded')) fail('confirmation-result-invalid');
  return value;
}

export function validateActionInvocation(value) {
  keys(value, ['schema','invocationId','family','operation','action','route','rechecks','sourceIdentity','startedAt','completedAt','native','paseoAgent','worktree','inputs','facts','priorDeterminationRef','result','output','effects','recording'], 'action-invocation-invalid');
  if (value.schema !== 'osgk-action-invocation/v1') fail('action-invocation-invalid');
  if (Buffer.byteLength(JSON.stringify(value)) > 64*1024) fail('action-entry-too-large');
  for (const k of ['invocationId','family','operation','startedAt','completedAt','worktree']) text(value[k], 'action-invocation-invalid');
  if (!/^[a-f0-9]{64}$/u.test(value.sourceIdentity) || !value.worktree.startsWith('/') || !Number.isFinite(Date.parse(value.startedAt)) || !Number.isFinite(Date.parse(value.completedAt)) || Date.parse(value.completedAt) < Date.parse(value.startedAt)) fail('action-invocation-invalid');
  keys(value.native, ['sessionId','toolCallId','resultRef'], 'action-invocation-invalid');
  for (const k of ['sessionId','toolCallId']) if (value.native[k] !== null) text(value.native[k], 'action-invocation-invalid');
  if (value.native.resultRef !== null) keys(value.native.resultRef,['toolCallId'],'action-invocation-invalid');
  if (value.native.resultRef && value.native.resultRef.toolCallId !== value.native.toolCallId) fail('action-invocation-invalid');
  if (value.paseoAgent !== null) text(value.paseoAgent,'action-invocation-invalid');
  object(value.inputs,'action-invocation-invalid'); if (Object.keys(value.inputs).some(k=>k!=='determination')) fail('action-invocation-invalid');
  if (value.inputs.determination) validateWorkingState(value.inputs.determination);
  if (!Array.isArray(value.facts)) fail('action-invocation-invalid');
  for (const fact of value.facts) {
    keys(fact,['definition','definitionDigest','source','supplier','observedAt','capture','value','bytes','sha256'],'action-invocation-invalid');
    for (const k of ['definition','source','supplier','observedAt']) text(fact[k],'action-invocation-invalid');
    if (!['inline','digest-only'].includes(fact.capture) || !/^[a-f0-9]{64}$/u.test(fact.sha256) || !/^[a-f0-9]{64}$/u.test(fact.definitionDigest) || !Number.isSafeInteger(fact.bytes) || fact.bytes<0 || fact.capture==='digest-only' && fact.value!==null) fail('action-invocation-invalid');
  }
  if (value.action !== null) text(value.action,'action-invocation-invalid');
  if (value.route !== null) { keys(value.route,['id','action','observations'],'action-invocation-invalid'); if(value.route.action!==value.action) fail('action-invocation-invalid'); strings(value.route.observations,'action-invocation-invalid'); }
  if (!Array.isArray(value.rechecks) || !Array.isArray(value.effects)) fail('action-invocation-invalid');
  for (const check of value.rechecks) { keys(check,['definition','reason','before','after','beforeObservedAt','afterObservedAt'],'action-invocation-invalid'); for (const k of ['definition','reason','beforeObservedAt','afterObservedAt']) text(check[k],'action-invocation-invalid'); if(!/^[a-f0-9]{64}$/u.test(check.before)||!/^[a-f0-9]{64}$/u.test(check.after)) fail('action-invocation-invalid'); }
  if (value.family==='governance.confirm-frame' && !['error','incomplete'].includes(value.result?.kind) && (value.action===null || value.route===null)) fail('action-invocation-invalid');
  for (const effect of value.effects) { keys(effect,['id','attempted','outcome','durability','reason'],'action-invocation-invalid'); if(effect.id!=='native-action-entry-append'||typeof effect.attempted!=='boolean'||!['performed','failed','unavailable','uncertain'].includes(effect.outcome)||!['known','unknown'].includes(effect.durability)) fail('action-invocation-invalid'); }
  if (['error','incomplete'].includes(value.result?.kind) && (value.action!==null || value.route!==null)) fail('action-invocation-invalid');
  if (value.priorDeterminationRef !== null) { keys(value.priorDeterminationRef,['entryId','invocationId'],'action-invocation-invalid'); for (const v of Object.values(value.priorDeterminationRef)) text(v,'action-invocation-invalid'); }
  keys(value.output,['bytes','sha256','capture','scope'],'action-invocation-invalid');
  if (!Number.isSafeInteger(value.output.bytes) || value.output.bytes<0 || !/^[a-f0-9]{64}$/u.test(value.output.sha256) || value.output.capture !== 'digest-only' || value.output.scope !== 'runtime-rendered-instructions') fail('action-invocation-invalid');
  keys(value.recording,['historyRecorded','reason','durability'],'action-invocation-invalid');
  if (![true,false,'unknown'].includes(value.recording.historyRecorded) || typeof value.recording.reason !== 'string' || !['unavailable','unknown','native-owned'].includes(value.recording.durability)) fail('action-invocation-invalid');
  if (['error','incomplete'].includes(value.result?.kind)) { keys(value.result,['kind','code','determination'],'action-invocation-invalid'); if (value.result.determination !== null) fail('action-invocation-invalid'); text(value.result.code,'action-invocation-invalid'); }
  else if (value.result?.schema === 'osgk-action-invocation-result/v1') {
    keys(value.result,['schema','kind','determination','effects'],'action-invocation-invalid');
    if (value.result.kind !== 'instructions-served' || value.result.determination !== null) fail('action-invocation-invalid');
    if (!Array.isArray(value.result.effects)) fail('action-invocation-invalid');
  } else validateWorkingResult(value.result);
  return value;
}

export function validateSchemaDefinition(schema) { admitSchema(schema); return schema; }
