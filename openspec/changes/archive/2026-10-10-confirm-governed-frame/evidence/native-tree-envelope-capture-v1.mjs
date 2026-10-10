import {appendFileSync,readFileSync} from 'node:fs';

// Called only by the later approved, subject-scoped BASH_ENV source. Never
// persists the raw envelope, native transcript or complete process environment.
export function captureEnvelope(env, binding) {
  const value = JSON.parse(env.OSGK_PI_ACTION_CONTEXT ?? 'null');
  if (!value || value.schema !== 'osgk-pi-action-context/v1' || value.piVersion !== '0.84.4' ||
      value.paseoAgent !== binding.subjectId || value.sessionId !== binding.sessionId ||
      value.cwd !== binding.cwd || !Array.isArray(value.ancestors) || !Array.isArray(value.history?.entries) ||
      !Array.isArray(value.history.resultCallIds)) throw Error('observer-binding-unavailable');
  const selected = Object.fromEntries(['schema','piVersion','sessionId','headerId','toolCallId','cwd','leafId','ancestors',
    'eventReason','forceFreshContext','paseoAgent'].map(key => [key,value[key]]));
  selected.entries = value.history.entries.map(entry => ({id:entry.id,toolCallId:entry.data?.native?.toolCallId}));
  selected.resultCallIds = value.history.resultCallIds;
  selected.selectedRuntime = {provider:env.PI_PROVIDER ?? null,model:env.PI_MODEL ?? null,reasoning:env.PI_REASONING_LEVEL ?? null};
  if (Buffer.byteLength(JSON.stringify(selected)) > 65536) throw Error('observer-overflow');
  return selected;
}
if (process.argv[1] && new URL(import.meta.url).pathname === process.argv[1]) {
  const binding = JSON.parse(readFileSync(process.env.CGF_TREE_BINDING,'utf8'));
  const selected = captureEnvelope(process.env,binding);
  if (!binding.captureFile) throw Error('observer-destination-unbound');
  appendFileSync(binding.captureFile,JSON.stringify(selected)+'\n',{mode:0o600});
}
