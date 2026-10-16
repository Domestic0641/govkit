import {loadAction, serveAction} from '../../../lib/agent-action-runtime/action.mjs';
import {renderAction} from '../../../lib/agent-action-runtime/governance-family.mjs';
import {createObservationContext, observationValue} from '../../../lib/agent-action-runtime/facts.mjs';
import {validateWorkingStateInput, validateWorkingResult} from '../../../lib/agent-action-runtime/contracts.mjs';
import {nativeContext} from '../../../lib/agent-action-runtime/session.mjs';
import {projectHistory} from '../../../lib/agent-action-runtime/working-session.mjs';
import {qualifySelectedTarget, classifyPlacement, SLUG} from '../../../lib/agent-action-runtime/targets.mjs';
import {resolveRoute} from '../../../lib/agent-action-runtime/routes.mjs';
import {renderFacts} from '../../../lib/agent-action-runtime/template.mjs';
import {renderConfirmationHeader, renderActionDelivery, nestInstructionHeadings} from '../../../lib/agent-action-runtime/render.mjs';

const modes = ['governed', 'operate', 'direct', 'read-only'];
const baseFacts = ['repository.identity', 'worktree.identity', 'git.branch'];
const fail = code => { throw Object.assign(new Error(code), {code}); };
const route = (id, description, match, action) => ({id, description, match, action});

// These same ordered entries select instructions and supply the owner projection.
export const command = Object.freeze({
  id: 'governance.confirm-frame',
  purpose: 'Select confirmation instructions from current observations and optional native context.',
  operations: {
    retrieve: {options: [], effects: ['native-action-entry-append']},
    establish: {options: ['--mode', '--target', '--entry', '--provenance', '--roadmap'], effects: ['native-action-entry-append']},
  },
  observations: baseFacts,
  guards: [
    {id:'sources', description:'Safe current family, procedure, rule, schema and command sources are required.'},
    {id:'binding', description:'Verified native session/worktree/ancestry and visible terminal results are required only for history reuse.'},
    {id:'input', description:'Submission requires strict complete mode and non-null compatible GOVERNED entry.'},
    {id:'current', description:'Known preparation, source identity, selected target and consequential current-fact checks must agree.'},
  ],
  routes: [
    ...modes.map(mode => route('validated-'+mode, 'Submitted '+mode.toUpperCase()+' determination passed current checks.', c => c.status === 'established' && c.state.workingMode === mode, 'governance.after-validation')),
    route('fresh', 'No reusable current determination; establish fresh.', c => c.status === 'observed' && c.state === null, 'governance.establish-frame'),
    ...modes.map(mode => route('continue-'+mode, 'Reusable '+mode.toUpperCase()+' determination is available as context.', c => c.status === 'observed' && c.state?.workingMode === mode, 'governance.continue-frame')),
  ],
  failures: {
    'working-source-context-changed':'Retrieve fresh confirmation before submitting changed sources.',
    'current-facts-changed':'Stop dependent work; retrieve current confirmation before a new submission.',
    'selected-target-source-changed':'Retrieve current target evidence before submitting again.',
    'frame-target-invalid':'List valid targets with ./osgk actions facts --fact target.catalog. Correct the identity and resubmit once; this counts as new evidence.',
    'target-entry-incompatible':'List valid targets with ./osgk actions facts --fact target.catalog. Correct the identity and resubmit once; this counts as new evidence.',
    'required-fact-unavailable':'Resolve the reported repository/worktree/branch observation before dependent work.',
    'establishment-schema-invalid':'Submit only the complete semantic mode/frame fields shown by establishment instructions, with a non-null governed entry.',
    'obsolete-confirm-frame-operation':'Use retrieve or establish; old operations and compatibility are retired.',
    'unsupported-agent-action-operation':'Use ./osgk governance.confirm-frame --help; inspection is ./osgk actions catalog --json and formatting is ./osgk presentation render-footer.',
  },
});
export function selectRoute(context) {
  const selected = command.routes.find(item => item.match(context));
  if (!selected) fail('unsupported-confirmation-result');
  return selected;
}
export function commandFailure(error) {
  const code=error.code??'internal-error';
  const rejected = error.inputRejectedBeforeServing === true && !error.invocation && !error.effects;
  return {status:'error',code,diagnostic:error.message??code,knownOutcome:rejected ? 'This CLI input was rejected before semantic serving: no determination validated, action served, invocation record created or native append requested by this attempt. Prior turn delivery or question effects are not covered.' : 'No new semantic determination was validated or successfully served; this alone does not establish that no effects occurred.',fix:error.fix??command.failures[code]??'Report the failure and stop dependent work. Narrow diagnostic inspection is permitted. Do not retry blindly, replay effects or loosen file protections.',effects:error.effects??[]};
}
export function confirmationPresentation({state,sourceChangeReset,body,visible,presentations,recording,action,validated=false,placement}) {
  const reset=sourceChangeReset&&!state?`\nWorking state was cleared because the kit source changed (\`${sourceChangeReset.from.slice(0,8)}\` → \`${sourceChangeReset.to.slice(0,8)}\`). Re-establish from the owner's still-applicable authority; the change grants no permission.`:'';
  const summary=state?renderConfirmationHeader({result:{state}}):'- **Working mode:** not established'+reset;
  const checks=validated?'\nDetermination semantically validated; session recording is separate.':'';
  const location=placement?`\nPlacement check: ${placement.status}; current branch ${placement.currentBranch??'detached'}, expected ${placement.requiredBranch??'workflow-qualified'}. Checkout admission belongs to the receiving workflow.`:'';
  return {commandResult:summary+checks+location,action,instructions:body+(visible.length?'\n'+nestInstructionHeadings('## Facts\n\n'+renderFacts(visible,[],presentations)):''),recording:{historyRecorded:recording.historyRecorded,reason:recording.reason}};
}
export function renderConfirmationInstructions(options) {return renderActionDelivery(confirmationPresentation(options));}

async function targetRecoveryFix(observations) {
  let hint;
  try {
    await observations.ensure(['git.branch-target']);
    const fact=observations.get('git.branch-target');
    if(!fact.failureResult && fact.value)hint=`Current branch target: change ${fact.value.identity} (use --target ${fact.value.identity})`;
  } catch { /* Optional guidance must not replace the original target error. */ }
  return [hint,'List valid targets with ./osgk actions facts --fact target.catalog.',
    'Correct the identity and resubmit once; this counts as new evidence.'].filter(Boolean).join('\n');
}

export async function runConfirmFrame(args, root, input, options={}) {
  const operation=args[0]??'retrieve';
  const loaded=options.loaded??await loadAction(root);
  const native=options.native??await nativeContext(root,options.env);
  const observationOptions={...options,definitions:new Map(loaded.catalog.facts.map(f=>[f.id,f])),native};
  const observations=createObservationContext(root,observationOptions);
  return serveAction({root,loaded,operation,native,initialSourceIdentity:options.sourceIdentity,resolveResult:async({sourceIdentity,recording,effects})=>{
    const core=await observations.ensure(command.observations);
    for(const id of ['repository.identity','worktree.identity','git.branch'])if(core.find(f=>f.definition===id)?.failureResult)fail('required-fact-unavailable');
    const prior=native.verified&&native.history?projectHistory(native.history.entries,{sessionId:native.sessionId,worktree:observationValue(core,'worktree.identity'),resultCallIds:native.history.resultCallIds,deliveryIds:native.history.deliveryIds??[],ancestorIds:native.ancestors,sourceIdentity,forceFreshContext:native.forceFreshContext}):projectHistory(null);
    let state=prior.determination,determination=null,placement,entry;
    if(operation==='establish') {
      try { determination=validateWorkingStateInput(await input()); }
      catch(error) {
        if(['judgment-schema-invalid','invalid-state-json'].includes(error.code)) {
          error.code='establishment-schema-invalid';error.message=error.code;
        }
        throw error;
      }
      if(determination.workingMode==='governed' && !SLUG.test(determination.frame.target.identity)) {
        const error=Object.assign(new Error('frame-target-invalid'),{code:'frame-target-invalid'});
        error.fix=await targetRecoveryFix(observations);throw error;
      }
      // Target evidence is independently collected for every GOVERNED submission.
      if(determination.workingMode==='governed') { observationOptions.selectedTarget=determination.frame.target; await observations.ensure(['target.selected']); }
      if(prior.instructionSourceChanged)fail('working-source-context-changed');
      if(determination.workingMode==='governed') {
        const selected=observations.get('target.selected');
        if (selected.failureResult) fail('selected-target-source-unavailable');
        let qualification;
        try { qualification=qualifySelectedTarget(determination.frame.target,selected.value,determination.frame.authority.authorizedEntry); }
        catch(error) {
          if(error.code==='target-entry-incompatible')error.fix=await targetRecoveryFix(observations);
          throw error;
        }
        try { await observations.recheck(['target.selected'],'Selected target sources and placement must remain stable before semantic validation.'); }
        catch (error) { if (error.code === 'current-facts-changed') { error.code='selected-target-source-changed'; error.message=error.code; } throw error; }
        entry=await resolveRoute(root,determination.frame.authority.authorizedEntry);
        placement=classifyPlacement(determination.frame.target,selected.value,observations.get('git.branch').value,qualification);
      }
      await observations.recheck(['repository.identity','worktree.identity','git.branch'],'Current location must remain stable before semantic validation.');
      state=determination;
    }
    const status=determination?'established':'observed';
    const selected=selectRoute({status,state});
    const action=loaded.action.actions[selected.action];
    await observations.ensure(action.facts);
    const result=validateWorkingResult({schema:'osgk-working-confirmation-result/v2',status,kind:determination?'determination-validated':'instructions-served',state,determination,candidateMode:state?.workingMode??null,semanticApplicability:determination?'agent-determination':'not-recorded',effects,historyRecorded:recording.historyRecorded,historyReason:recording.reason,historyDurability:recording.durability,...(prior.sourceChangeReset?{sourceChangeReset:prior.sourceChangeReset}:{}),...(placement?{placement}:{})});
    const body=await renderAction(root,action);
    const visible=observations.values().filter(f=>action.facts.includes(f.definition));
    const presentations=Object.fromEntries(loaded.catalog.facts.map(f=>[f.id,f]));
    const presentation=confirmationPresentation({state,sourceChangeReset:prior.sourceChangeReset,body,visible,presentations,recording,action:selected.action,validated:!!determination,placement});
    const renderedAgent=renderActionDelivery(presentation);
    return {result,renderedAgent,presentation,action:selected.action,route:{id:selected.id,action:selected.action,observations:observations.values().map(f=>f.definition)},rechecks:observations.rechecks,facts:observations.values(),inputs:determination?{determination}:{},priorDeterminationRef:prior.priorDeterminationRef};
  },renderFailure:error=>JSON.stringify(commandFailure(error),null,2)+'\n'});
}
