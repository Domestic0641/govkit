import {posix} from 'node:path';
import {readInstructionSource, instructionSection} from './template.mjs';

export async function renderAction(root, action, values={}) {
  let body=await readInstructionSource(root,action.procedure);
  if(Object.keys(values).some(key=>!Object.hasOwn(action.inputs??{},key)))throw Error('action-input-unknown');
  body=body.replace(/\{\{([^}]+)\}\}/gu,(_,name)=>{
    if(!Object.hasOwn(action.inputs??{},name)||typeof values[name]!=='string')throw Error('action-input-missing');
    return values[name];
  });
  for(const rule of action.rules.filter(r=>r.delivery==='include')) {
    const text=instructionSection(await readInstructionSource(root,rule.path),rule.anchor,true);
    if(rule.anchor==='clarification-reminder') {
      const paragraphs=body.trim().split('\n\n');paragraphs.splice(2,0,text.split('\n').slice(1).join('\n').trim());body=paragraphs.join('\n\n');
    } else body+='\n\n'+text;
  }
  const references = [...new Map(action.rules.filter(rule => rule.delivery === 'reference')
    .map(rule => [rule.path+'#'+rule.anchor, rule])).values()]
    .map(rule => ({label: rule.anchor.replaceAll('-', ' '), locator: posix.relative(posix.dirname(action.procedure), rule.path)+'#'+rule.anchor}))
    .filter(rule => !body.includes(']('+rule.locator+')'));
  if (references.length) body += '\n\nReferenced rules:\n'+references.map(rule => `- [${rule.label}](${rule.locator})`).join('\n');
  return `Action: ${action.id}\n\n${body.trim()}\n`;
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
