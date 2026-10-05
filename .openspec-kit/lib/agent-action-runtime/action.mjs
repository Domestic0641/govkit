import { validateFamily, familyReferences } from './governance-family.mjs';
import { readFile, realpath } from 'node:fs/promises';
import { dirname, resolve, relative, isAbsolute } from 'node:path';
import { createHash } from 'node:crypto';
import { parseReadableYaml } from './yaml.mjs';
import { factValueIsFresh, validateFactDefinition, validateFactValue, supplierImplementations } from './facts.mjs';
import { factPresenters } from './template.mjs';
import { actionRegistry as defaultActionRegistry } from './interfaces.mjs';
import { validateSchemaDefinition } from './contracts.mjs';

const SUPPLIERS = new Set(['git','environment','caller','osgk-preflight','openspec','openspec-status','openspec-apply']);
const VALUE_CONTRACTS = new Set(['absolute repository-root path string','canonical absolute worktree path string','branch-name string or null for detached HEAD','40-character lowercase hexadecimal commit ID','array of Git porcelain-v1 status lines','qualified Pi adapter status and nullable native session/call identities','repository/worktree and nullable native Pi session/call object','compact governed target and placement inventory','structured OpenSpec version and compatibility status','structured Doctor health status','selected schema identity and source','matching selected change identity and root','ordered structured artifact inventory','structured total complete remaining tasks and state']);
const FRESHNESS = new Set(['session-binding','every-confirmation','head-bound','invocation']);
const FAILURES = new Set(['unknown','blocker','unsupported','qualified-absence','conflict']);
const APPLICABILITY = new Set(['always','openspec-target','openspec-change']);
const TEMPLATE_ANCHOR = /\{\{([a-z][a-z0-9-]*)\}\}/gu;
const LINK = /\[[^\]]+\]\(([^)\s]+)#([a-z0-9-]+)\)/gu;

const STAGE_ANCHORS = {
  stage1: ['submission', 'accepted-frame', 'facts', 'rules', 'completion-marker'],
  stage2: ['submission', 'target-candidate', 'accepted-frame', 'facts', 'rules', 'completion-marker'],
};
async function loadProcedures(root, action) {
  if (action.procedures) {
    const result = {};
    for (const [name, definition] of Object.entries(action.procedures)) {
      const path = definition.path;
      const text = await readFile(await containedFile(root, path), 'utf8');
      result[name] = { path, text, anchors: [], sha256: createHash('sha256').update(text).digest('hex') };
    }
    return result;
  }
  if (action.procedureSource) {
    const path = action.procedureSource;
    const text = await readFile(await containedFile(root, path), 'utf8');
    return { single: { path, text, anchors: [], sha256: createHash('sha256').update(text).digest('hex') } };
  }
  if (!action.stage1Procedure && !action.stage2Procedure) return null;
  const result = {};
  for (const stage of ['stage1', 'stage2'].filter((name) => action[`${name}Procedure`])) {
    const path = action[`${stage}Procedure`];
    const text = await readFile(await containedFile(root, path), 'utf8');
    const anchors = [...text.matchAll(TEMPLATE_ANCHOR)].map((match) => match[1]);
    if (new Set(anchors).size !== anchors.length) throw new Error('duplicate-template-anchor');
    if (anchors.some((anchor) => !STAGE_ANCHORS[stage].includes(anchor))) throw new Error('unknown-template-anchor');
    if (STAGE_ANCHORS[stage].some((anchor) => !anchors.includes(anchor))) throw new Error('missing-template-anchor');
    if ([...text.matchAll(/^# .+$/gmu)].length !== 1 || JSON.stringify([...text.matchAll(/^## (.+)$/gmu)].map((m) => m[1])) !== JSON.stringify(['Procedure','Facts','Rules'])) throw new Error(`procedure-structure-invalid:${stage}`);
    result[stage] = { path, text, anchors, sha256: createHash('sha256').update(text).digest('hex') };
  }
  return result;
}

function headingsOutsideFences(source) {
  const headings = []; let fence = null; let offset = 0;
  for (const line of source.split(/(?<=\n)/u)) {
    const marker = /^\s*(`{3,}|~{3,})/u.exec(line)?.[1];
    if (marker) {
      if (!fence) fence = marker;
      else if (marker[0] === fence[0] && marker.length >= fence.length) fence = null;
    } else if (!fence) {
      const match = /^(#{1,6}) (.+?)\s*$/u.exec(line.trimEnd());
      if (match) headings.push({ level: match[1].length, title: match[2], start: offset });
    }
    offset += line.length;
  }
  return headings;
}

function headingSlug(title) { return title.toLowerCase().replace(/<[^>]*>/gu, '').replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s+/gu, '-'); }

async function referencedInstructions(root, procedures, catalog, action) {
  const known = new Set(catalog.facts.map(({ id }) => id));
  const mechanical = new Set(action.mechanicalFacts);
  const stages = {}; const allRules = new Map();
  for (const [stage, procedure] of Object.entries(procedures ?? {})) {
    const rules = []; const seen = new Set();
    for (const match of procedure.text.matchAll(LINK)) {
      const path = relative(root, resolve(root, dirname(procedure.path), match[1])).replaceAll('\\', '/');
      if (!path.startsWith('.openspec-kit/')) throw new Error('unsafe-canonical-rule-path');
      const content = await readFile(await containedFile(root, path), 'utf8');
      const headings = headingsOutsideFences(content);
      const candidates = headings.map((heading, index) => ({ ...heading, index })).filter(({ title }) => headingSlug(title) === match[2]);
      if (candidates.length !== 1) throw new Error('canonical-rule-anchor-missing');
      const heading = candidates[0];
      const next = headings.slice(heading.index + 1).find((item) => item.level <= heading.level);
      const text = content.slice(heading.start, next?.start ?? content.length).trim();
      const id = `${path}#${match[2]}`;
      if (seen.has(id)) continue;
      const rule = { id, path, anchor: match[2], applicability: 'always', sha256: createHash('sha256').update(text).digest('hex'), text };
      seen.add(id); rules.push(rule); allRules.set(id, rule);
    }
    for (const match of procedure.text.matchAll(/`(\.openspec-kit\/[^`#\s]+\.md)#([a-z0-9-]+)`/gu)) {
      const content = await readFile(await containedFile(root, match[1]), 'utf8');
      if (headingsOutsideFences(content).filter(({ title }) => headingSlug(title) === match[2]).length !== 1) throw new Error('conditional-rule-anchor-missing');
    }
    const facts = [...procedure.text.matchAll(/`([a-z][a-z0-9-]*\.[a-z][a-z0-9-]*)`/gu)].map((match) => match[1]);
    if (facts.some((id) => !known.has(id))) throw new Error('unknown-referenced-fact');
    if (facts.some((id) => mechanical.has(id))) throw new Error('mechanical-fact-referenced');
    stages[stage] = { rules, facts: [...new Set(facts)] };
  }
  const shown = new Set(Object.values(stages).flatMap(({ facts }) => facts));
  if (procedures && action.facts.some((id) => !mechanical.has(id) && !shown.has(id))) throw new Error('shown-fact-unreferenced');
  return { stages, rules: [...allRules.values()] };
}

async function localSchemaClosure(root, entryPaths, validate = false) {
  const pending = [...entryPaths]; const result = {};
  while (pending.length) {
    const schemaPath = pending.shift();
    if (result[schemaPath]) continue;
    const bytes = await readFile(await containedFile(root, schemaPath), 'utf8');
    const schema = JSON.parse(bytes); if (validate) validateSchemaDefinition(schema); result[schemaPath] = { path: schemaPath, sha256: createHash('sha256').update(bytes).digest('hex') };
    const refs = JSON.stringify(schema).match(/[^"\\]+\.schema\.json/g) ?? [];
    for (const ref of refs) {
      if (ref.includes('/') || ref.includes('\\')) throw new Error('unsupported-schema-reference');
      pending.push(`${dirname(schemaPath)}/${ref}`.replaceAll('\\', '/'));
    }
  }
  return Object.fromEntries(Object.entries(result).sort(([left], [right]) => left.localeCompare(right)));
}

export function parseActionYaml(text, contract = defaultActionRegistry.get('governance.confirm-frame')) {
  const actionKeys = new Set(contract.definitionKeys); const listKeys = new Set(contract.listDefinitionKeys);
  const result = parseReadableYaml(text);
  if (Object.keys(result).some((key) => !actionKeys.has(key))) throw new Error('unsafe-action-yaml');
  if ([...actionKeys].some((key) => !(key in result))) throw new Error('action-definition-incomplete');
  if ([...listKeys].some((key) => !Array.isArray(result[key]) || result[key].some((item) => typeof item !== 'string'))) throw new Error('action-list-invalid');
  return result;
}

async function contained(root, path) {
  if (isAbsolute(path) || path.includes('\\') || path.includes('\0')) throw new Error('unsafe-canonical-rule-path');
  const full = resolve(root, path); const rel = relative(root, full);
  if (rel === '..' || rel.startsWith('../')) throw new Error('unsafe-canonical-rule-path');
  return full;
}
export async function containedFile(root, path) {
  const full = await contained(root, path); const [actualRoot, actual] = await Promise.all([realpath(root), realpath(full)]); const rel = relative(actualRoot, actual);
  if (rel === '..' || rel.startsWith('../')) throw new Error('unsafe-canonical-rule-path');
  return actual;
}

export async function loadAction(root, id = 'governance.confirm-frame', options = {}) {
  const actions = options.actionRegistry ?? defaultActionRegistry; const contract = actions.get(id);
  if (!contract) throw new Error('unknown-action');
  if (typeof contract.buildSubmission !== 'function' || typeof contract.validateInput !== 'function' || typeof contract.validateResult !== 'function' || !contract.render || Object.values(contract.render).some((renderer) => typeof renderer !== 'function')) throw new Error('action-runtime-contract-incomplete');
  const path = await containedFile(root, `.openspec-kit/config/agent-actions/${id}.yaml`);
  const action = parseActionYaml(await readFile(path, 'utf8'), contract);
  if (action.schema !== 'osgk-agent-action/v1' || action.id !== id || action.inputSchema !== contract.inputSchema || action.resultSchema !== contract.resultSchema || action.failureRoute !== contract.failureRoute) throw new Error('unsupported-action-contract');
  const sourcePaths = [`.openspec-kit/config/agent-actions/${id}.yaml`];
  if (id === 'governance.confirm-frame') {
    const operationSource = action.operationSource;
    if (operationSource !== '.openspec-kit/config/agent-actions/governance/operations.yaml') throw new Error('unsafe-operation-source');
    const declarations = parseReadableYaml(await readFile(await containedFile(root, operationSource), 'utf8'));
    if (Object.keys(declarations).sort().join(',') !== 'effectContracts,failureFixes,obsoleteOptions,operations') throw new Error('action-operation-contract-invalid');
    Object.assign(action, declarations);
    sourcePaths.push(operationSource);
    for (const [childId, childPath] of Object.entries(action.actions)) {
      if (!childPath.startsWith('.openspec-kit/config/agent-actions/governance/') || !childPath.endsWith('.yaml')) throw new Error('unsafe-action-child');
      const child = parseReadableYaml(await readFile(await containedFile(root, childPath), 'utf8'));
      if (child.id !== childId || child.resultSchema !== action.resultSchema) throw new Error('action-child-family-mismatch');
      const { id: ignored, instructionSource, resultSchema, ...declaration } = child;
      action.actions[childId] = { ...declaration, path: instructionSource };
      sourcePaths.push(childPath);
    }
  }
  if (action.permittedEffects.some((effect) => !contract.permittedEffects.includes(effect))) throw new Error('unsupported-action-effect');
  if (!action.operations || typeof action.operations !== 'object' || !action.failureFixes || typeof action.failureFixes !== 'object') throw new Error('action-operation-contract-invalid');
  if (Object.entries(action.failureFixes).some(([code, fix]) => !/^[a-z]+(?:-[a-z]+)*$/u.test(code) || typeof fix !== 'string' || !fix.trim())) throw new Error('action-fix-contract-invalid');
  for (const [operation, details] of Object.entries(action.operations)) {
    if (!/^[a-z]+(?:-[a-z]+)*$/u.test(operation) || !Array.isArray(details.options) || details.options.some((option) => typeof option !== 'string' || !/^--[a-z]+(?:-[a-z]+)*$/u.test(option)) || new Set(details.options).size !== details.options.length || !Array.isArray(details.effects) || details.effects.some((effect) => !action.permittedEffects.includes(effect)) || (details.facts !== undefined && (!Array.isArray(details.facts) || details.facts.some((fact) => typeof fact !== 'string')))) throw new Error('action-operation-contract-invalid');
    if (operation !== 'requalify' && details.effects.includes('qualification-packet-write')) throw new Error('undeclared-qualification-packet-write');
  }
  if (action.operations.requalify && !action.operations.requalify.effects.includes('qualification-packet-write')) throw new Error('qualification-packet-effect-missing');
  if (id === 'governance.confirm-frame') await localSchemaClosure(root, contract.schemaPaths, true);
  const catalog = parseReadableYaml(await readFile(await containedFile(root, '.openspec-kit/config/agent-actions/facts.yaml'), 'utf8'));
  const factIds = new Set(catalog.facts.map(({ id: fact }) => fact));
  if (factIds.size !== catalog.facts.length) throw new Error('duplicate-fact-identity');
  for (const definition of catalog.facts) {
    const requiredFactKeys = id === 'governance.confirm-frame' ? ['id','label','presenter','implementation','valueContract','supplier','source','freshness','failure','applicability','limitation'] : ['id','implementation','valueContract','supplier','source','freshness','failure','applicability','limitation'];
    for (const key of requiredFactKeys) if (typeof definition[key] !== 'string' || !definition[key]) throw new Error(`fact-definition-incomplete:${definition.id ?? 'unknown'}:${key}`);
    if (!SUPPLIERS.has(definition.supplier) || catalog.supplierImplementations?.[definition.supplier] !== supplierImplementations[definition.supplier]) throw new Error(`unknown-fact-supplier:${definition.id}:${definition.supplier}`);
    if (!VALUE_CONTRACTS.has(definition.valueContract)) throw new Error(`unsupported-fact-value-contract:${definition.id}`);
    if (!FRESHNESS.has(definition.freshness)) throw new Error(`unsupported-fact-freshness:${definition.id}`);
    if (!FAILURES.has(definition.failure)) throw new Error(`unsupported-fact-failure:${definition.id}`);
    if (!APPLICABILITY.has(definition.applicability)) throw new Error(`unsupported-fact-applicability:${definition.id}`);
    if (definition.presenter && !Object.hasOwn(factPresenters, definition.presenter)) throw new Error(`unknown-fact-presenter:${definition.id}`);
    validateFactDefinition(definition, options.factRegistry);
  }
  if (catalog.schema !== 'osgk-fact-catalog/v1' || !Array.isArray(catalog.baseSelection) || action.facts.some((fact) => !factIds.has(fact) || (contract.requireBaseSelection && !catalog.baseSelection.includes(fact)))) throw new Error('unknown-or-inapplicable-fact');
  if (action.mechanicalFacts.some((fact) => !factIds.has(fact))) throw new Error('unknown-mechanical-fact');
  for (const details of Object.values(action.operations)) if (details.facts?.some((fact) => !factIds.has(fact))) throw new Error('unknown-or-inapplicable-fact');
  const procedures = await loadProcedures(root, action);
  if (id === 'governance.confirm-frame') await validateFamily(root, action);
  const references = id === 'governance.confirm-frame' ? await familyReferences(root, action) : await referencedInstructions(root, procedures, catalog, action);
  Object.defineProperty(action,'sourcePaths',{value:sourcePaths,enumerable:false});
  return { action, catalog, canonicalRules: references.rules, stages: references.stages, procedures, source: await realpath(path), sourcePaths };
}

export async function assembleContext({ root, priorRecord = null, observations, targetFacts = [], candidateHint = null, actionId = 'governance.confirm-frame', actionRegistry, factRegistry }) {
  const loaded = await loadAction(root, actionId, { actionRegistry, factRegistry });
  const selectedFacts = [...loaded.action.facts, ...targetFacts];
  if (!Array.isArray(observations) || JSON.stringify(observations.map(({ definition }) => definition)) !== JSON.stringify(selectedFacts)) throw new Error('observation-selection-mismatch');
  const definitions = new Map(loaded.catalog.facts.map((definition) => [definition.id, definition]));
  for (const observation of observations) {
    const definition = definitions.get(observation.definition);
    if (!definition || observation.supplier !== definition.supplier || observation.source !== definition.source || observation.freshness !== definition.freshness || observation.failure !== definition.failure || observation.applicability !== definition.applicability || observation.limitation !== definition.limitation) throw new Error('observation-provenance-mismatch');
    if (observation.failureResult) {
      if (observation.value !== null || observation.failureResult.kind !== definition.failure) throw new Error('observation-failure-mismatch');
    } else validateFactValue(observation.definition, observation.value, factRegistry);
    const previous = priorRecord?.observations?.find(({ definition: id }) => id === observation.definition);
    if (previous && previous.observedAt === observation.observedAt && !factValueIsFresh(observation.definition, previous.dependencies, observation.dependencies, factRegistry)) throw new Error(`stale-fact-observation:${observation.definition}`);
  }
  const contract = (actionRegistry ?? defaultActionRegistry).get(actionId);
  if (!contract) throw new Error('unknown-action');
  const contractSchemas = await localSchemaClosure(root, contract.schemaPaths);
  const boundSubmission = contract.buildSubmission(loaded.action, contractSchemas);
  const applicability = Object.fromEntries(loaded.canonicalRules.map((rule) => [rule.id, 'applicable']));
  const selectedRules = loaded.canonicalRules;
  const conditionalRules = [];
  const values = { procedure: loaded.action.procedure, action: loaded.action, 'prior-record': priorRecord, observations, 'canonical-rules': selectedRules, submission: boundSubmission };
  const order = loaded.action.contextOrder ?? ['action','prior-record','observations','canonical-rules','submission'];
  const sections = order.map((id) => ({ id, value: values[id] }));
  const procedureIdentity = Object.fromEntries(Object.entries(loaded.procedures ?? {}).map(([stage, value]) => [stage, { path: value.path, sha256: value.sha256 }]));
  const presentations = Object.fromEntries(loaded.catalog.facts.map(({ id: fact, label, presenter, limitation, source, freshness }) => [fact, { label: label ?? fact, presenter: presenter ?? 'fields', limitation, source, freshness }]));
  const instructionContract = loaded.procedures ? { procedures: loaded.procedures, presentations, rules: selectedRules, conditionalRules, applicability, stages: loaded.stages } : null;
  const presentationSource = createHash('sha256').update(await readFile(await containedFile(root, '.openspec-kit/lib/agent-action-runtime/template.mjs'))).digest('hex');
  const qualificationInput = { presentationSource, action: loaded.action, procedures: procedureIdentity, presentations, applicability, canonicalRules: loaded.canonicalRules.map(({ text, ...identity }) => identity), submission: boundSubmission };
  const digestInput = { ...qualificationInput, candidateHint, priorGeneration: priorRecord?.generation ?? 0, observations: observations.map(({ observedAt, ...observation }) => observation) };
  return { schema: contract.contextSchema, action: loaded.action.id, candidateHint, order, sections, instructionContract, qualificationDigest: createHash('sha256').update(JSON.stringify(qualificationInput)).digest('hex'), contextDigest: createHash('sha256').update(JSON.stringify(digestInput)).digest('hex'), complete: true, completionMarker: contract.completionMarker };
}

// One serving boundary for finite families. Policy and semantic determination
// stay with the family callback; native persistence stays with the host adapter.
export async function serveAction({ root, loaded, operation, native, resolveResult, renderFailure }) {
  const { randomUUID } = await import('node:crypto');
  const startedAt = new Date().toISOString();
  const sourceIdentity = await actionSourceIdentity(root,loaded);
  const invocationId = randomUUID();
  const recording = { historyRecorded: native.verified ? 'unknown' : false, reason: native.verified ? 'Native append pending; disk durability is not established.' : native.reason, durability: native.verified ? 'unknown' : 'unavailable' };
  const { validateActionInvocation } = await import('./contracts.mjs');
  const makeRecord = ({ result, renderedAgent, action, variant, facts = [], inputs = {}, priorDeterminationRef = null }) => validateActionInvocation({
    schema:'osgk-action-invocation/v1',invocationId,family:loaded.action.id,operation,action,variant,sourceIdentity,startedAt,completedAt:new Date().toISOString(),
    native:{sessionId:native.verified?native.sessionId:null,toolCallId:native.verified?native.toolCallId:null,resultRef:native.verified?{toolCallId:native.toolCallId}:null},
    paseoAgent:native.paseoAgent??null,worktree:root,inputs,
    facts:facts.map(fact=>{
      const raw=JSON.stringify(fact.value), inline=Buffer.byteLength(raw)<=4096;
      return {definition:fact.definition,definitionDigest:fact.definitionDigest,source:fact.source,supplier:fact.supplier,observedAt:fact.observedAt,capture:inline?'inline':'digest-only',value:inline?fact.value:null,bytes:Buffer.byteLength(raw),sha256:createHash('sha256').update(raw).digest('hex')};
    }),priorDeterminationRef,result,
    output:{bytes:Buffer.byteLength(renderedAgent),sha256:createHash('sha256').update(renderedAgent).digest('hex'),capture:'digest-only',scope:'runtime-rendered-instructions'},
    effects:result.effects??[],recording,
  });
  try {
    const resolved = await resolveResult({ sourceIdentity, recording });
    let invocation;
    try { invocation = makeRecord(resolved); }
    catch (error) {
      if (error.code !== 'action-entry-too-large') throw error;
      resolved.result.historyRecorded=false;
      resolved.result.historyReason='Compact entry exceeds its contract or 64 KiB limit; current determination remains valid.';
      resolved.result.historyDurability='unavailable';
    }
    Object.defineProperty(resolved.result,'renderedAgent',{value:resolved.renderedAgent,enumerable:false});
    return { ...resolved.result, renderedAgent:resolved.renderedAgent, invocation };
  } catch (error) {
    const renderedAgent = error.fix ?? (renderFailure ? await renderFailure(error) : `Diagnostic: ${error.code??error.message}. Stop dependent work; no semantic determination was made.`);
    error.fix = renderedAgent;
    error.invocation = makeRecord({ result:{kind:'error',code:error.code??error.message,determination:null},renderedAgent,action:'governance.recover-result',variant:'unchanged' });
    throw error;
  }
}
function frameSchemaPaths() {
  return ['working-state-input','working-confirmation-result'].map(name=>`.openspec-kit/config/agent-actions/schemas/${name}.schema.json`);
}

// Optional outward observation only. No service, queue or current-context input.
export async function telemetryProjection(record) {
  try {
    const {validateActionInvocation}=await import('./contracts.mjs');
    validateActionInvocation(record);
    const hash=value=>createHash('sha256').update(String(value)).digest('hex');
    return {
      schema:'osgk-action-telemetry/v1',available:true,invocationId:record.invocationId,
      family:record.family,operation:record.operation,action:record.action,variant:record.variant,
      sourceIdentity:record.sourceIdentity,startedAt:record.startedAt,completedAt:record.completedAt,
      correlation:{session:record.native.sessionId?hash(record.native.sessionId):null,toolCall:record.native.toolCallId,worktree:hash(record.worktree),paseo:record.paseoAgent?hash(record.paseoAgent):null},
      result:{kind:record.result.kind,mode:record.result.determination?.workingMode??null,semanticApplicability:record.result.semanticApplicability??'not-recorded'},
      output:record.output,recording:record.recording,
      facts:record.facts.map(fact=>({definition:fact.definition,sha256:fact.sha256,capture:fact.capture})),
    };
  } catch { return {schema:'osgk-action-telemetry/v1',available:false,reason:'Invocation projection unavailable.'}; }
}

export async function actionSourceIdentity(root,loaded) {
  const paths = [...new Set([
    ...loaded.sourcePaths,
    '.openspec-kit/config/agent-actions/facts.yaml',
    ...Object.values(loaded.action.actions).map(action => action.path),
    ...Object.values(loaded.action.actions).flatMap(action => action.rules.map(rule => rule.path)),
    ...['action','contracts','facts','interfaces','template','render','governance-family','working-confirm','working-session','session','routes','targets'].map(name => `.openspec-kit/lib/agent-action-runtime/${name}.mjs`),
    '.openspec-kit/pi/package/extensions/index.ts',
    ...Object.values(await localSchemaClosure(root, [...frameSchemaPaths(),'.openspec-kit/config/agent-actions/schemas/action-invocation.schema.json','.openspec-kit/config/agent-actions/schemas/action-history-context.schema.json'])).map(item => item.path),
  ])].sort();
  const digest = createHash('sha256');
  for (const path of paths) digest.update(path).update(await readFile(await containedFile(root,path))).update('\0');
  return digest.digest('hex');
}
