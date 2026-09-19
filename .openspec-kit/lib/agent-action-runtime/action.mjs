import { readFile, realpath } from 'node:fs/promises';
import { dirname, resolve, relative, isAbsolute } from 'node:path';
import { createHash } from 'node:crypto';
import { parseReadableYaml } from './yaml.mjs';
import { factValueIsFresh, validateFactDefinition, validateFactValue, supplierImplementations } from './facts.mjs';
import { actionRegistry as defaultActionRegistry } from './interfaces.mjs';

const SUPPLIERS = new Set(['git','environment','caller','osgk-preflight','openspec','openspec-status','openspec-apply']);
const VALUE_CONTRACTS = new Set(['absolute repository-root path string','canonical absolute worktree path string','branch-name string or null for detached HEAD','40-character lowercase hexadecimal commit ID','array of Git porcelain-v1 status lines','status plus nullable Codex-thread and Paseo-agent identifiers','repository/worktree and nullable Codex-thread/Paseo-agent object','qualified absent status or committed UTF-8 snapshot content','structured OpenSpec version and compatibility status','structured Doctor health status','selected schema identity and source','matching selected change identity and root','ordered structured artifact inventory','structured total complete remaining tasks and state']);
const FRESHNESS = new Set(['session-binding','every-confirmation','head-bound','invocation']);
const FAILURES = new Set(['unknown','blocker','unsupported','qualified-absence','conflict']);
const APPLICABILITY = new Set(['always','openspec-target','openspec-change']);
const RULE_APPLICABILITY = new Set(['always','owner-override-triggered','substantial-communication-triggered']);
const TEMPLATE_ANCHOR = /\{\{([a-z][a-z0-9-]*)\}\}/gu;

function mapping(value, label) {
  const match = /^([^@]+)@([a-z][a-z0-9-]*)$/u.exec(value);
  if (!match) throw new Error(`${label}-mapping-invalid`);
  return { id: match[1], anchor: match[2] };
}

async function loadTemplates(root, action) {
  if (!action.stage1Template && !action.stage2Template && !action.anchors) return null;
  const declared = new Set(action.anchors);
  if (declared.size !== action.anchors.length) throw new Error('duplicate-template-anchor');
  const result = {};
  for (const [stage, path] of [['stage1', action.stage1Template], ['stage2', action.stage2Template]]) {
    const text = await readFile(await containedFile(root, path), 'utf8');
    const found = [...text.matchAll(TEMPLATE_ANCHOR)].map((match) => match[1]);
    if (new Set(found).size !== found.length) throw new Error('duplicate-template-anchor');
    if (found.some((anchor) => !declared.has(anchor))) throw new Error('unknown-template-anchor');
    result[stage] = { path, text, anchors: found, sha256: createHash('sha256').update(text).digest('hex') };
  }
  const used = new Set([...result.stage1.anchors, ...result.stage2.anchors]);
  if ([...declared].some((anchor) => !used.has(anchor))) throw new Error('unused-template-anchor');
  return result;
}

async function loadProcedures(root, action) {
  if (!action.stage1Procedure && !action.stage2Procedure && !action.stage1Order && !action.stage2Order) return null;
  const allowed = new Set(['procedure','frame','selected-observations','selected-rules','changes','submission']);
  const result = {};
  for (const [stage, path, order] of [['stage1', action.stage1Procedure, action.stage1Order], ['stage2', action.stage2Procedure, action.stage2Order]]) {
    if (!path || !Array.isArray(order) || new Set(order).size !== order.length || order.some((unit) => !allowed.has(unit))) throw new Error(`procedure-order-invalid:${stage}`);
    for (const required of ['procedure','frame','selected-observations','selected-rules','changes','submission']) if (!order.includes(required)) throw new Error(`procedure-unit-missing:${stage}:${required}`);
    const text = await readFile(await containedFile(root, path), 'utf8');
    if (!text.trim()) throw new Error(`procedure-empty:${stage}`);
    result[stage] = { path, text, order, sha256: createHash('sha256').update(text).digest('hex') };
  }
  return result;
}

async function localSchemaClosure(root, entryPaths) {
  const pending = [...entryPaths]; const result = {};
  while (pending.length) {
    const schemaPath = pending.shift();
    if (result[schemaPath]) continue;
    const bytes = await readFile(await containedFile(root, schemaPath), 'utf8');
    const schema = JSON.parse(bytes); result[schemaPath] = { path: schemaPath, sha256: createHash('sha256').update(bytes).digest('hex') };
    const refs = JSON.stringify(schema).match(/[^"\\]+\.schema\.json/g) ?? [];
    for (const ref of refs) {
      if (ref.includes('/') || ref.includes('\\')) throw new Error('unsupported-schema-reference');
      pending.push(`${dirname(schemaPath)}/${ref}`.replaceAll('\\', '/'));
    }
  }
  return Object.fromEntries(Object.entries(result).sort(([left], [right]) => left.localeCompare(right)));
}

function parseScalar(value) { return value.trim(); }
export function parseActionYaml(text, contract = defaultActionRegistry.get('governance.confirm-frame')) {
  const actionKeys = new Set(contract.definitionKeys); const listKeys = new Set(contract.listDefinitionKeys);
  const result = {}; let list = null;
  for (const [index, raw] of text.split(/\r?\n/u).entries()) {
    if (!raw.trim() || raw.trimStart().startsWith('#')) continue;
    const item = /^  - ([^#]+)$/u.exec(raw);
    if (item && list) { result[list].push(parseScalar(item[1])); continue; }
    const pair = /^([A-Za-z][A-Za-z0-9]*):(?: (.*))?$/u.exec(raw);
    if (!pair || !actionKeys.has(pair[1])) throw Object.assign(new Error(`unsafe-action-yaml:${index + 1}`), { code: 'unsafe-action-yaml' });
    if (pair[1] in result) throw Object.assign(new Error('duplicate-action-key'), { code: 'duplicate-action-key' });
    if (listKeys.has(pair[1])) { if (pair[2]) throw new Error('action-list-must-be-block'); result[pair[1]] = []; list = pair[1]; }
    else { if (!pair[2]) throw new Error('action-scalar-required'); result[pair[1]] = parseScalar(pair[2]); list = null; }
  }
  if ([...actionKeys].some((key) => !(key in result))) throw new Error('action-definition-incomplete');
  return result;
}

async function contained(root, path) {
  if (isAbsolute(path) || path.includes('\\') || path.includes('\0')) throw new Error('unsafe-canonical-rule-path');
  const full = resolve(root, path); const rel = relative(root, full);
  if (rel === '..' || rel.startsWith('../')) throw new Error('unsafe-canonical-rule-path');
  return full;
}
async function containedFile(root, path) {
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
  if (action.schema !== 'osgk-agent-action/v1' || action.id !== id || action.inputSchema !== contract.inputSchema || action.resultSchema !== contract.resultSchema || action.failureRoute !== contract.failureRoute || action.safetyFallback !== contract.safetyFallback) throw new Error('unsupported-action-contract');
  if (action.permittedEffects.some((effect) => !contract.permittedEffects.includes(effect))) throw new Error('unsupported-action-effect');
  const catalog = parseReadableYaml(await readFile(await containedFile(root, '.openspec-kit/config/agent-actions/facts.yaml'), 'utf8'));
  const rules = parseReadableYaml(await readFile(await containedFile(root, '.openspec-kit/config/agent-actions/rules.yaml'), 'utf8'));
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
    validateFactDefinition(definition, options.factRegistry);
  }
  if (catalog.schema !== 'osgk-fact-catalog/v1' || !Array.isArray(catalog.baseSelection) || action.facts.some((fact) => !factIds.has(fact) || (contract.requireBaseSelection && !catalog.baseSelection.includes(fact)))) throw new Error('unknown-or-inapplicable-fact');
  const ruleMap = new Map(rules.rules.map((rule) => [rule.id, rule]));
  if (ruleMap.size !== rules.rules.length || new Set(action.rules).size !== action.rules.length || (contract.requiredRules && JSON.stringify(action.rules) !== JSON.stringify(contract.requiredRules))) throw new Error('canonical-rule-inventory-invalid');
  const canonicalRules = [];
  for (const id2 of action.rules) {
    const rule = ruleMap.get(id2); if (!rule) throw new Error('unknown-canonical-rule');
    const sourcePath = await containedFile(root, rule.path); const content = await readFile(sourcePath, 'utf8');
    if (!RULE_APPLICABILITY.has(rule.applicability)) throw new Error(`unsupported-rule-applicability:${id2}`);
    if (!rule.endAnchor || !content.includes(rule.anchor) || (rule.endAnchor !== 'EOF' && !content.includes(rule.endAnchor))) throw new Error('canonical-rule-anchor-missing');
    const start = content.indexOf(rule.anchor); const end = rule.endAnchor === 'EOF' ? content.length : content.indexOf(rule.endAnchor, start + rule.anchor.length);
    if (end <= start) throw new Error('canonical-rule-boundary-invalid');
    const text = content.slice(start, end).trim();
    canonicalRules.push({ id: id2, path: rule.path, anchor: rule.anchor, endAnchor: rule.endAnchor, applicability: rule.applicability, sha256: createHash('sha256').update(text).digest('hex'), text });
  }
  contract.validateRules?.(canonicalRules);
  const templates = await loadTemplates(root, action);
  const procedures = await loadProcedures(root, action);
  const factMappings = (action.factMappings ?? []).map((value) => mapping(value, 'fact'));
  const ruleMappings = (action.ruleMappings ?? []).map((value) => mapping(value, 'rule'));
  if (!templates) return { action, catalog, canonicalRules, source: await realpath(path) };
  if (new Set(action.factMappings).size !== action.factMappings.length || factMappings.some(({ id, anchor }) => !factIds.has(id) || !action.anchors.includes(anchor))) throw new Error('fact-mapping-invalid');
  if (new Set(action.ruleMappings).size !== action.ruleMappings.length || ruleMappings.some(({ id, anchor }) => !action.rules.includes(id) || !action.anchors.includes(anchor))) throw new Error('rule-mapping-invalid');
  if (new Set(action.automaticConditions).size !== action.automaticConditions.length || action.automaticConditions.some((condition) => !contract.automaticConditions.includes(condition))) throw new Error('automatic-condition-invalid');
  if (new Set(action.stage1Facts).size !== action.stage1Facts.length || action.stage1Facts.some((id) => !factIds.has(id) || !factMappings.some((mapping2) => mapping2.id === id))) throw new Error('stage-one-fact-selection-invalid');
  return { action, catalog, canonicalRules, templates, procedures, factMappings, ruleMappings, source: await realpath(path) };
}

export async function assembleContext({ root, priorRecord = null, observations, targetFacts = [], actionId = 'governance.confirm-frame', actionRegistry, factRegistry }) {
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
  const values = { procedure: loaded.action.procedure, action: loaded.action, 'prior-record': priorRecord, observations, 'canonical-rules': loaded.canonicalRules, submission: boundSubmission };
  const order = loaded.action.contextOrder;
  const sections = order.map((id) => ({ id, value: values[id] }));
  const templateIdentity = Object.fromEntries(Object.entries(loaded.templates ?? {}).map(([stage, value]) => [stage, { path: value.path, sha256: value.sha256 }]));
  const procedureIdentity = Object.fromEntries(Object.entries(loaded.procedures ?? {}).map(([stage, value]) => [stage, { path: value.path, order: value.order, sha256: value.sha256 }]));
  const presentations = Object.fromEntries(loaded.catalog.facts.map(({ id: fact, label, presenter, limitation }) => [fact, { label: label ?? fact, presenter: presenter ?? 'fields', limitation }]));
  const instructionContract = loaded.templates ? { templates: loaded.templates, procedures: loaded.procedures, presentations, factMappings: loaded.factMappings, ruleMappings: loaded.ruleMappings, automaticConditions: loaded.action.automaticConditions, stage1Facts: loaded.action.stage1Facts } : null;
  const digestInput = { action: loaded.action, templates: templateIdentity, procedures: procedureIdentity, priorRevision: priorRecord?.revision ?? 0, observations: observations.map(({ observedAt, ...observation }) => observation), canonicalRules: loaded.canonicalRules.map(({ text, ...identity }) => identity), submission: boundSubmission };
  const qualificationInput = { action: loaded.action, templates: templateIdentity, procedures: procedureIdentity, presentations, canonicalRules: loaded.canonicalRules.map(({ text, ...identity }) => identity), submission: boundSubmission };
  return { schema: contract.contextSchema, action: loaded.action.id, order, sections, instructionContract, qualificationDigest: createHash('sha256').update(JSON.stringify(qualificationInput)).digest('hex'), contextDigest: createHash('sha256').update(JSON.stringify(digestInput)).digest('hex'), complete: true, completionMarker: contract.completionMarker };
}
