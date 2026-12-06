// Which model each role runs on (capabilities/model-selection.md; docs/hand-over.md, "Models"). Five levels, the narrowest winning,
// for the model and for the effort separately: the kit's config/model-roles.yaml, the host's file, the project's `models` in
// govkit.yaml (at the default branch), the change's models/<plan>.yaml (on the records branch), and one hand-over's own option.
// Only the kit's file maps workflows to roles. A choice that cannot be read throws an Error naming the place and the fault; nothing
// is skipped or replaced. `govkit models` lists the result; `govkit models set` writes a change's choice.
import {readFileSync, existsSync} from 'node:fs';
import {isAbsolute, join} from 'node:path';
import {parseReadableYaml, renderReadableYaml, inlineMapAt} from './yaml.mjs';
import {readConfig} from './config.mjs';
import {defaultOrHead} from './inputs.mjs';
import {hasBranch, draftDir} from './target.mjs';
import {readRecord, commitRecords} from './store.mjs';
import {ConflictError} from './git-store.mjs';
import {NAME, RECORDS_BRANCH, modelsFile} from './paths.mjs';
import {refuse, NOTHING_COMMITTED} from './refusal.mjs';
import {didYouMean} from './suggest.mjs';

export const LEVELS = ['kit', 'host', 'project', 'change', 'hand-over'];
// The workflow of the role each hand-over unit runs on (kit file: `workflows`). `planner` and `live-check` serve no unit.
export const UNIT_WORKFLOW = {research: 'worker', tasks: 'worker', 'plan-review': 'stage-1-plan-review', 'delivery-review': 'stage-1-change-review'};

const isMap = v => !!v && typeof v === 'object' && !Array.isArray(v);
const text = v => typeof v === 'string' && v.trim() !== '';
const FIELDS = ['model', 'thinking'];

// The host's file, or null when the environment has neither a usable XDG_CONFIG_HOME nor HOME (the home folder is never looked up another way).
export function hostFile(env = {}) {
  if (text(env.XDG_CONFIG_HOME) && isAbsolute(env.XDG_CONFIG_HOME)) return join(env.XDG_CONFIG_HOME, 'govkit', 'model-roles.yaml');
  return text(env.HOME) ? join(env.HOME, '.config', 'govkit', 'model-roles.yaml') : null;
}

// A file's or setting's text as a mapping, or throws naming `where`. An inline {…} value is not the kit's YAML.
function parse(source, where) {
  const inline = inlineMapAt(source);
  if (inline !== null) throw new Error(`${where} cannot be read: line ${inline} has an inline {…} value; write it in block form, one key to a line`);
  try { return parseReadableYaml(source); } catch (e) { throw new Error(`${where} cannot be read: ${String(e.message).split('\n')[0]}`); }
}
// A role's choice: only `allowed` keys; model and thinking, when given, non-empty strings; at least one of them.
function choice(v, where, allowed = FIELDS) {
  if (!isMap(v)) throw new Error(`${where} is not a mapping`);
  for (const k of Object.keys(v)) if (!allowed.includes(k)) throw new Error(`${where}.${k} is not a setting; it has ${allowed.join(', ')}`);
  for (const k of [...FIELDS, ...allowed.filter(a => a === 'owner')]) if (k in v && !text(v[k])) throw new Error(`${where}.${k} is not a non-empty string`);
  if (!FIELDS.some(k => k in v)) throw new Error(`${where} names neither model nor thinking`);
  return Object.fromEntries(FIELDS.filter(k => k in v).map(k => [k, v[k]]));
}

// The kit's roles: {role: {workflows, provider, model, thinking}} from config/model-roles.yaml (a `default: {role: <other>}` takes that role's default).
export function kitRoles(kitRoot) {
  const where = 'the kit\'s config/model-roles.yaml', doc = parse(readFileSync(join(kitRoot, 'config', 'model-roles.yaml'), 'utf8'), where);
  if (!isMap(doc.roles)) throw new Error(`${where} cannot be read: it has no roles`);
  const out = {};
  for (const [role, spec] of Object.entries(doc.roles)) {
    if (!Array.isArray(spec?.workflows)) throw new Error(`${where} cannot be read: role ${role} has no workflows`);
    let tier = spec.default ?? {};
    if (tier.role) tier = doc.roles[tier.role]?.default ?? {};
    if (!text(tier.model) || !text(tier.thinking)) throw new Error(`${where} cannot be read: role ${role} has no default model and thinking`);
    out[role] = {workflows: spec.workflows, provider: tier.provider ?? 'pi', model: tier.model, thinking: tier.thinking};
  }
  return out;
}
const lacks = (roles, role, where) => { if (!(role in roles)) throw new Error(`${where} names the role "${role}", which the kit lacks; the roles are ${Object.keys(roles).join(', ')}`); };

// The host's choices {role: {model?, thinking?}}, {} when the file is absent. Only `default` per role, as model and/or thinking.
function hostChoices(env, roles) {
  const file = hostFile(env);
  if (!file) return {};
  let source;
  try { source = readFileSync(file, 'utf8'); } catch (e) {
    if (e.code === 'ENOENT') return {};
    throw new Error(`${file} cannot be read: ${e.code ?? e.message}`);
  }
  const doc = parse(source, file);
  for (const k of Object.keys(doc)) if (!['version', 'roles'].includes(k)) throw new Error(`${file}: "${k}" is not a setting; the host file has version and roles`);
  if (doc.roles === undefined) return {};
  if (!isMap(doc.roles)) throw new Error(`${file}: roles is not a mapping`);
  const out = {};
  for (const [role, spec] of Object.entries(doc.roles)) {
    lacks(roles, role, `${file}`);
    if (!isMap(spec)) throw new Error(`${file}: roles.${role} is not a mapping`);
    for (const k of Object.keys(spec)) if (k !== 'default') throw new Error(`${file}: roles.${role}.${k} is not allowed; the host file names only default for a role`);
    if (spec.default === undefined) continue;
    if (isMap(spec.default) && 'role' in spec.default) throw new Error(`${file}: roles.${role}.default.role is not allowed; the host file names a model and/or thinking`);
    out[role] = choice(spec.default, `${file}: roles.${role}.default`);
  }
  return out;
}
// The project's choices: `models` in govkit.yaml at the default branch.
function projectChoices(repo, roles) {
  if (!repo) return {};
  const ref = defaultOrHead(repo), where = `govkit.yaml (at ${String(ref).replace(/^refs\/heads\//, '')})`;
  const models = readConfig(repo, ref).models;   // a ConfigError already names the file and the fault
  for (const role of Object.keys(models)) lacks(roles, role, `${where}: models`);
  return models;
}
// The change's file text and choices ({role: {model?, thinking?, owner?}}); `file` is the path on the records branch.
export function changeChoices(repo, plan, roles) {
  const file = modelsFile(plan), where = `${file} (on the ${RECORDS_BRANCH} branch)`, source = readRecord(repo, file);
  if (source === null) return {source: null, choices: {}};
  const doc = parse(source, where), choices = {};
  for (const [role, v] of Object.entries(doc)) {
    lacks(roles, role, where);
    const c = choice(v, `${where}: ${role}`, [...FIELDS, 'owner']);
    choices[role] = {...c, ...(text(v.owner) ? {owner: v.owner} : {})};
  }
  return {source, choices};
}

// Each role with its model and effort and the level each came from: {role: {role, workflows, provider, model, thinking, modelLevel, thinkingLevel}}.
// `handOver` is one hand-over's own choice: {workflow, model?, thinking?}, applied to the role that covers the workflow.
export function resolveModels({kitRoot, repo = null, env = {}, plan = null, handOver = null}) {
  const roles = kitRoles(kitRoot), layers = [];
  layers.push(['host', hostChoices(env, roles)]);
  layers.push(['project', projectChoices(repo, roles)]);
  if (plan && repo) layers.push(['change', changeChoices(repo, plan, roles).choices]);
  if (handOver) {
    const role = Object.keys(roles).find(r => roles[r].workflows.includes(handOver.workflow));
    if (!role) throw new Error(`no model role covers the workflow '${handOver.workflow}'`);
    for (const k of FIELDS) if (handOver[k] !== undefined && !text(handOver[k])) throw new Error(`the hand-over's --${k} is not a non-empty string`);
    layers.push(['hand-over', {[role]: Object.fromEntries(FIELDS.filter(k => handOver[k] !== undefined).map(k => [k, handOver[k]]))}]);
  }
  const out = {};
  for (const [role, kit] of Object.entries(roles)) {
    const r = {role, workflows: kit.workflows, provider: kit.provider, model: kit.model, thinking: kit.thinking, modelLevel: 'kit', thinkingLevel: 'kit'};
    for (const [level, choices] of layers) for (const k of FIELDS) if (choices[role]?.[k] !== undefined) { r[k] = choices[role][k]; r[`${k}Level`] = level; }
    out[role] = r;
  }
  return out;
}

// What a role covers: the hand-over units that run on it.
const coverOf = (roles, role) => Object.entries(UNIT_WORKFLOW).filter(([, w]) => roles[role].workflows.includes(w)).map(([u]) => u);

// `govkit models [<plan>]`: each role with its model, effort, where each was chosen, and the work it covers.
export function modelsList(ctx, {plan} = {}) {
  const roles = resolveModels({kitRoot: ctx.kitRoot, repo: ctx.repo, env: ctx.env, plan});
  const lines = [plan ? `Models for each role, with the choices of the change ${plan}:` : 'Models for each role:'];
  for (const r of Object.values(roles)) {
    const covers = coverOf(roles, r.role);
    lines.push(`- ${r.role}: ${r.model} (${r.modelLevel}) · ${r.thinking} (${r.thinkingLevel}) · ${covers.length ? `covers ${covers.join(', ')}` : 'no hand-over the kit starts runs on it'}`);
  }
  lines.push(`Levels, narrowest first: hand-over (one hand-over's option), change, project, host, kit.`);
  return {output: lines.join('\n') + '\n', roles};
}

// `govkit models set <plan> <role> [--model <id>] [--thinking <effort>] --owner "<their words>"`: one commit on the records branch.
// The role's entry in models/<plan>.yaml is replaced whole, with the owner's words beside the choice. Refuses, committing nothing, otherwise.
export function modelsSet(ctx, {plan, role, model, thinking, owner}) {
  const {repo} = ctx, no = (code, why, cls = 'retry-safe') => refuse(code, cls, why, NOTHING_COMMITTED);
  if (typeof plan !== 'string' || !NAME.test(plan)) throw no('bad-name', `"${plan}" is not a valid plan name (lower-case letters, digits and hyphens).`);
  if (!hasBranch(repo, plan) && !existsSync(join(draftDir(repo, {name: plan}, 'intent'), 'plan.md'))) throw no('no-such-plan', `there is no plan "${plan}": it is neither an open plan nor a drafted one (govkit draft ${plan} plan --items <id>).`);
  const words = String(owner ?? '').trim();
  if (!words) throw no('no-owner-words', 'a model choice for a change is recorded on the owner\'s words: give --owner "<their words>".');
  if (model === undefined && thinking === undefined) throw no('no-choice', 'give --model <id> and/or --thinking <effort>.');
  for (const [k, v] of [['model', model], ['thinking', thinking]]) if (v !== undefined && !text(v)) throw no('no-choice', `--${k} is empty.`);
  let roles;
  try { roles = kitRoles(ctx.kitRoot); } catch (e) { throw no('unreadable-choice', e.message, 'stop'); }
  if (!(role in roles)) throw no('no-such-role', `the kit has no role "${role}"${didYouMean(role, Object.keys(roles))}; the roles are ${Object.keys(roles).join(', ')}.`);
  let before;
  try { before = changeChoices(repo, plan, roles); } catch (e) { throw no('unreadable-choice', e.message, 'stop'); }
  const entry = {...(model !== undefined ? {model} : {}), ...(thinking !== undefined ? {thinking} : {}), owner: words};
  const content = `# The owner's model choices for the change ${plan} (govkit models set). Each role's entry is replaced whole.\n${renderReadableYaml({...before.choices, [role]: entry})}`;
  const what = [model !== undefined ? `model ${model}` : null, thinking !== undefined ? `thinking ${thinking}` : null].filter(Boolean).join(', ');
  try {
    commitRecords({repo, files: [{path: modelsFile(plan), content}], expect: {[modelsFile(plan)]: before.source}, message: `Model choice for ${plan}: ${role}: ${what}\n\nOwner: ${words}\n`});
  } catch (e) {
    if (e instanceof ConflictError) throw no('records-moved', e.message.split('\n')[0]);
    throw e;
  }
  return {output: `set for the change ${plan}: ${role}: ${what} (recorded on the ${RECORDS_BRANCH} branch with the owner's words)\n`};
}
