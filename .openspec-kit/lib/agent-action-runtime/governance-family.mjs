import {posix} from 'node:path';
import {nestInstructionHeadings, renderConfirmationHeader} from './render.mjs';
import {readInstructionSource, instructionSection, resolveInstructionTemplate} from './template.mjs';

// Procedure/rule files use source-relative links. CLI delivery runs at the root;
// keep AGENTS locators usable there without copying policy or reading new state.
function repositoryEntryLinks(text, sourcePath) {
  return text.replace(/\]\(([^)]+)\)/gu, (match, href) => {
    const [file, ...anchor] = href.split('#');
    return posix.normalize(posix.join(posix.dirname(sourcePath), file)) === 'AGENTS.md'
      ? `](AGENTS.md${anchor.length ? '#' + anchor.join('#') : ''})` : match;
  });
}

export async function renderAction(root, action, values={}) {
  let body=await readInstructionSource(root,action.procedure);
  if(Object.keys(values).some(key=>!Object.hasOwn(action.inputs??{},key)))throw Error('action-input-unknown');
  body=body.replace(/\{\{([^}]+)\}\}/gu,(_,name)=>{
    if(!Object.hasOwn(action.inputs??{},name)||typeof values[name]!=='string')throw Error('action-input-missing');
    return values[name];
  });
  body=nestInstructionHeadings(repositoryEntryLinks(body,action.procedure));
  for(const rule of action.rules.filter(r=>r.delivery==='include')) {
    const text=instructionSection(await readInstructionSource(root,rule.path),rule.anchor,true);
    body+='\n\n'+nestInstructionHeadings(repositoryEntryLinks(text,rule.path));
  }
  const references = [...new Map(action.rules.filter(rule => rule.delivery === 'reference')
    .map(rule => [rule.path+'#'+rule.anchor, rule])).values()]
    .map(rule => ({label: rule.anchor.replaceAll('-', ' '), locator: rule.path === '.openspec-kit/templates/agents-block.md' ? 'AGENTS.md#'+rule.anchor : posix.relative(posix.dirname(action.procedure), rule.path)+'#'+rule.anchor}))
    .filter(rule => !body.includes(']('+rule.locator+')'));
  if (references.length) body += '\n\nReferenced rules:\n'+references.map(rule => `- [${rule.label}](${rule.locator})`).join('\n');
  return `${body.trim()}\n`;
}
export async function familyCatalog(root, definition, selected=null, factCatalog=null, effects=[]) {
  if(selected!==null&&!Object.hasOwn(definition.actions,selected))throw Error('catalog-action');
  const actions={};
  for(const [id,action] of Object.entries(definition.actions))if(selected===null||selected===id)actions[id]={...action,source:await readInstructionSource(root,action.procedure)};
  const {routes,operations,observations,guards,failures,purpose}=definition.command;
  const result={family:definition.id,command:{path:definition.commandPath,purpose,operations,observations,guards,failures,routes:routes.map(({id,description,action})=>({id,description,action}))},actions,factCatalog,effects,sourcePaths:definition.sourcePaths};
  Object.defineProperty(result,'renderedAgent',{value:JSON.stringify(result,null,2)+'\n',enumerable:false});
  return result;
}

export const withinTurnReminderSource = '.openspec-kit/config/agent-actions/governance/procedures/within-turn-reminder.md';
export async function renderWithinTurnReminder(root, {state, selectedAction, includeCandidateNotice = false}) {
  if (!state && selectedAction !== 'governance.establish-frame') return null;
  const source = await readInstructionSource(root, withinTurnReminderSource);
  const common = instructionSection(source, 'Common');
  const variant = instructionSection(source, state ? 'Established state' : 'Establish pending');
  // Preserve the reminder's existing field scope, not optional roadmap metadata.
  const header = state ? renderConfirmationHeader({result:{state}}).split('\n').filter(line => !line.startsWith('- **Roadmap:')).join('\n') : null;
  const body = resolveInstructionTemplate({text:common+'\n\n'+variant, anchors:state?['state-header']:[]}, state?{'state-header':header}:{}).trim();
  const text = body + (includeCandidateNotice ? '\n\n' + instructionSection(source, 'Candidate source edits').trim() : '');
  return repositoryEntryLinks(text, withinTurnReminderSource).replaceAll('](establish-frame.md)', '](.openspec-kit/config/agent-actions/governance/procedures/establish-frame.md)');
}
