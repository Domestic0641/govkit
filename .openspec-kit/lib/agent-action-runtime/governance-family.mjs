import { readInstructionSource as safeSource, instructionSection as slice, renderDeclaredAction } from './template.mjs';
import { readFile, realpath } from 'node:fs/promises';
import { resolve, relative, isAbsolute } from 'node:path';

function fail(detail) { throw Object.assign(new Error(`governance-family-invalid:${detail}`), { code: 'governance-family-invalid' }); }
function keys(value, expected, label) {
  if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).some(key => !expected.includes(key)) || expected.some(key => !Object.hasOwn(value, key))) fail(label);
}
export function profileFor(definition, state) {
  const routeName = state ? stateVariant(state) : 'empty';
  const action = definition.actions[definition.routes[routeName].action];
  return { action: definition.routes[routeName].action, facts: [...new Set([...action.mechanicalFacts,...action.visibleFacts])], factPurpose: state ? 'Prior determination is context, not permission.' : 'For target selection and compatible entry: compare matching existing targets or propose a new target. Coverage limits cannot prove absence. Branch supports placement, not intent.' };
}
function stateVariant(state) {
  if (!state) fail('state');
  return state.workingMode === 'governed' ? (state.frame.authority.authorizedEntry === null ? 'governed-discussion' : 'governed-entry') : state.workingMode;
}
// Finite mechanical classification only: no intent, scope or workflow judgment.
export function classifyResult(result) {
  if (result.status === 'prepared') return 'prepared';
  if (result.status === 'established') return `established-${stateVariant(result.state)}`;
  if (!['observed', 'cleared', 'no-op'].includes(result.status)) fail('result-status');
  return result.state === null ? 'empty' : stateVariant(result.state);
}
export async function validateFamily(root, definition) {
  for (const key of ['actions','routes','predicates','effectContracts']) if (!definition[key] || typeof definition[key] !== 'object' || Array.isArray(definition[key])) fail(key);
  const destinations = new Set([...Object.keys(definition.actions), ...Object.keys(definition.operations), 'current-workflow-or-discussion','owner-question','healthy-continuation','selected-entry-skill','target-discussion-only','owner-started-fresh-session']);
  const sources = {};
  for (const [id, action] of Object.entries(definition.actions)) {
    if (!/^governance\.[a-z]+(?:-[a-z]+)*$/u.test(id)) fail('action-id');
    keys(action, ['purpose','path','sections','variants','inputs','rules','visibleFacts','mechanicalFacts','outgoing','handler','boundary'], id);
    if (typeof action.purpose !== 'string' || !action.purpose || typeof action.boundary !== 'string' || !action.boundary || !action.path.startsWith('.openspec-kit/config/agent-actions/procedures/')) fail(id);
    for (const field of ['sections','rules','visibleFacts','mechanicalFacts','outgoing']) if (!Array.isArray(action[field])) fail(`${id}:${field}`);
    for (const field of ['inputs','variants']) if (!action[field] || typeof action[field] !== 'object' || Array.isArray(action[field])) fail(`${id}:${field}`);
    const text = await safeSource(root, action.path);
    if (!Array.isArray(action.sections) || new Set(action.sections).size !== action.sections.length || JSON.stringify(text.split('\n').flatMap(line=>/^## (.+)$/u.exec(line)?.slice(1)??[])) !== JSON.stringify(action.sections)) fail(`${id}:sections`);
    for (const name of action.sections) slice(text, name);
    for (const [variant, sections] of Object.entries(action.variants)) if (!/^[a-z]+(?:-[a-z]+)*$/u.test(variant) || !Array.isArray(sections) || !sections.length || new Set(sections).size !== sections.length || sections.some(name=>!action.sections.includes(name))) fail(`${id}:variant`);
    const placeholders = [...text.matchAll(/\{\{([^}]+)\}\}/gu)].map(m=>m[1]);
    if (placeholders.some(name => !Object.hasOwn(action.inputs, name) || action.inputs[name].type === 'agent-context')) fail(`${id}:placeholder`);
    for (const [name, input] of Object.entries(action.inputs)) {
      keys(input,['type','provenance'],`${id}:input:${name}`);
      if (!['validated-working-state-or-null','nullable-string','safe-skill-path-or-null','string','finite-result','agent-context'].includes(input.type) || !['validated result','git.branch observation','validated route metadata','actual placement result','actual handler error','actual handler result','latest authentic message; never caller input','owning workflow evidence; never caller input','authentic direction; never caller input'].includes(input.provenance)) fail(`${id}:input`);
    }
    for (const rule of action.rules) {
      keys(rule,['path','anchor','delivery'],`${id}:rule`);
      if (!['include','reference'].includes(rule.delivery)) fail(`${id}:rule-delivery`);
      slice(await safeSource(root, rule.path), rule.anchor, true);
    }
    for (const facts of [action.visibleFacts,action.mechanicalFacts]) if (!Array.isArray(facts) || facts.some(fact=>!definition.facts.includes(fact))) fail(`${id}:facts`);
    for (const edge of action.outgoing) { keys(edge,['condition','destination'],`${id}:edge`); if (typeof edge.condition !== 'string' || !edge.condition || !destinations.has(edge.destination)) fail(`${id}:edge`); }
    const [handler, symbol] = action.handler.split('#'); if (!symbol || !(await safeSource(root,handler)).includes(`function ${symbol}(`)) fail(`${id}:handler`);
    sources[id] = text;
  }
  for (const [name, route] of Object.entries(definition.routes)) {
    keys(route,['operation','predicate','action','variant'],`route:${name}`);
    if (!Object.hasOwn(definition.predicates,route.predicate) || !Object.hasOwn(definition.actions,route.action) || !Object.hasOwn(definition.actions[route.action].variants,route.variant) || route.operation.split('/').some(op=>!Object.hasOwn(definition.operations,op))) fail(`route:${name}`);
  }
  for (const [name, predicate] of Object.entries(definition.predicates)) {
    keys(predicate,['criteria','handler'],`predicate:${name}`);
    const [path,symbol] = predicate.handler.split('#'); if (!predicate.criteria || !symbol || !(await safeSource(root,path)).includes(`function ${symbol}(`)) fail(`predicate:${name}`);
  }
  for (const [name, effect] of Object.entries(definition.effectContracts)) {
    keys(effect,['preconditions','reads','writes','fields','noOp','postconditions','failure','handler'],`effect:${name}`);
    const [path,symbol] = effect.handler.split('#'); if (!symbol || !(await safeSource(root,path)).includes(`function ${symbol}(`) || !Array.isArray(effect.reads) || !Array.isArray(effect.writes) || ['preconditions','fields','noOp','postconditions','failure'].some(k=>typeof effect[k] !== 'string' || !effect[k])) fail(`effect:${name}`);
  }
  for (const [name, operation] of Object.entries(definition.operations)) if (!Object.hasOwn(definition.effectContracts,operation.effectContract)) fail(`operation:${name}:effect-contract`);
  return sources;
}
export async function renderFamilyAction(root, definition, routeName, values = {}) {
  const route = definition.routes[routeName]; if (!route) fail('route-selection');
  if (Object.keys(values).some(name => name !== 'placement') || ('placement' in values && typeof values.placement !== 'string')) fail('input-value');
  const action = definition.actions[route.action];
  const text = await safeSource(root,action.path);
  const sections = [...action.variants[route.variant]];
  if (values.placement && route.action === 'governance.after-establishment') sections.push('Placement');
  return renderDeclaredAction(root,action,route.action,sections,values);
}
export async function familyCatalog(root, definition, selected = null, factCatalog = null) {
  const sources = await validateFamily(root,definition);
  if (selected !== null && !Object.hasOwn(definition.actions,selected)) fail('catalog-action');
  const actions = Object.fromEntries(Object.entries(definition.actions).filter(([id])=>selected===null||id===selected).map(([id,action])=>[id,{...action,source:sources[id],incoming:Object.entries(definition.routes).filter(([,route])=>route.action===id).map(([name,route])=>({name,...route})),incomingActions:Object.entries(definition.actions).flatMap(([from,value])=>value.outgoing.filter(edge=>edge.destination===id).map(edge=>({from,...edge})))}]));
  const result = {family:definition.id,inputSchema:definition.inputSchema,resultSchema:definition.resultSchema,factCatalog,actions,operations:definition.operations,routes:definition.routes,predicates:definition.predicates,effectContracts:definition.effectContracts,sourcePaths:definition.sourcePaths};
  Object.defineProperty(result,'renderedAgent',{value:`# Governance family catalog\n\n${JSON.stringify(result,null,2)}\n`,enumerable:false});
  return result;
}

export async function familyReferences(root, definition) {
  const stages = {}, rules = new Map();
  for (const [letter, action] of Object.entries(definition.actions)) {
    const selected = [];
    for (const reference of action.rules) {
      const id = `${reference.path}#${reference.anchor}`;
      const text = slice(await safeSource(root,reference.path), reference.anchor, true);
      const rule = { id, ...reference, text, applicability: 'always' };
      rules.set(id,rule); selected.push(rule);
    }
    stages[letter] = {rules:selected,facts:action.visibleFacts.filter(id=>!definition.mechanicalFacts.includes(id))};
  }
  return {stages,rules:[...rules.values()]};
}
