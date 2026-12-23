// An in-memory fake Paseo launcher for everyday tests: answers commands by longest matching argv prefix and records every call without spawning a process.
const KEEP_ENV = k => k === 'GOVKIT_TEST_KEEP' || k === 'PASEO_AGENT_ID' || k === 'PASEO_WORKSPACE_ID' || k.startsWith('PI_');

function lookup(answers, args) {
  for (let n = args.length; n > 0; n--) {
    const key = args.slice(0, n).join(' ');
    if (Object.hasOwn(answers, key)) return answers[key];
  }
  return null;
}

export function fakePaseo(initial = {}, {cli = '/fake/paseo', onCall = null} = {}) {
  let answers = {...initial};
  const callLog = [], envLog = [], probeLog = [];
  const set = next => { answers = {...next}; };
  const update = patch => { answers = {...answers, ...patch}; };

  const run = (_cmd, args, opts = {}) => {
    const env = opts.env ?? {};
    callLog.push([...args]);
    envLog.push(env.PASEO_AGENT_ID ?? null);
    probeLog.push(Object.fromEntries(Object.entries(env).filter(([k]) => KEEP_ENV(k))));
    if (onCall) onCall(args, callLog, {set, update});
    const raw = lookup(answers, args);
    const a = typeof raw === 'function' ? raw(args, opts, {calls: callLog, set, update}) : raw;
    if (!a) return {status: 2, stdout: '', stderr: `fake paseo: no answer for ${args.join(' ')}\n`};
    if (a.error) return {status: null, stdout: '', stderr: '', error: a.error};
    const stdout = a.out === undefined ? '' : (typeof a.out === 'string' ? a.out : JSON.stringify(a.out));
    return {status: a.code ?? 0, stdout, stderr: a.err ?? ''};
  };

  return {
    l: {kind: 'paseo', cli, run},
    calls: () => callLog,
    envs: () => envLog,
    probe: () => probeLog,
    set,
    update,
  };
}
