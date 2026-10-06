import test from 'node:test';
import assert from 'node:assert/strict';
import {isReadOnlyState,hasTerminalResponse,recoveredGovernedFrame} from './live-journey-checks.mjs';
test('READ-ONLY accepts absent/null frame, rejects governed frame and wrong mode',()=>{
 assert.equal(isReadOnlyState({workingMode:'read-only'}),true);
 assert.equal(isReadOnlyState({workingMode:'read-only',frame:null}),true);
 assert.equal(isReadOnlyState({workingMode:'read-only',frame:{}}),false);
 assert.equal(isReadOnlyState({workingMode:'governed',frame:null}),false);
 assert.equal(isReadOnlyState(null),false);
});
test('idle cannot turn toolUse or user/tool result into a completed response',()=>{
 for(const role of ['user','toolResult'])assert.equal(hasTerminalResponse([{message:{role,stopReason:'stop'}}]),false);
 assert.equal(hasTerminalResponse([{message:{role:'assistant',stopReason:'toolUse'}}]),false);
 assert.equal(hasTerminalResponse([]),false);
 for(const stopReason of ['stop','error','aborted'])assert.equal(hasTerminalResponse([{message:{role:'assistant',stopReason}}]),true);
});
test('resume must retrieve exact frame, not reconstruct it',()=>{
 const state={workingMode:'governed',frame:{target:{identity:'confirm-governed-frame'},authority:{authorizedEntry:'osgk-change-execute'}}};
 const good={operation:'retrieve',route:{id:'continue-governed'},result:{state}};
 assert.equal(recoveredGovernedFrame([good]),true);
 assert.equal(recoveredGovernedFrame([{...good,operation:'establish'}]),false);
 assert.equal(recoveredGovernedFrame([{...good,route:{id:'fresh'}}]),false);
 assert.equal(recoveredGovernedFrame([{...good,result:{state:null}}]),false);
 assert.equal(recoveredGovernedFrame([]),false);
 assert.equal(recoveredGovernedFrame([{...good,result:{state:{...state,frame:{...state.frame,target:{identity:'other'}}}}}]),false);
});
