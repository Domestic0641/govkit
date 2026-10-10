import { execFile } from 'node:child_process';
import { readFile } from 'node:fs/promises';

function command(binary, args, { signal, timeout = 15000 } = {}) {
  return new Promise((resolve, reject) => {
    execFile(binary, args, { encoding: 'utf8', signal, timeout, maxBuffer: 8 * 1024 * 1024 }, (error, stdout, stderr) => {
      if (error) return reject(new Error(`${args[0]} failed: ${error.code ?? error.message}; ${stderr.trim()}`));
      try { resolve(JSON.parse(stdout)); }
      catch { reject(new Error(`${args[0]} returned invalid JSON`)); }
    });
  });
}

export function paseoWatchdogAdapter({ workspaceId, cwd, provider = 'codex', model, thinking, mode = 'default', title, binary = process.env.PASEO_CLI || 'paseo' }) {
  if (!workspaceId || !cwd || !title || !model || !thinking) throw new Error('paseo-watchdog-input-incomplete');
  let agentId = null; let waitAbort = null; let cancelled = false;
  const inspect = async () => {
    if (!agentId) return { status: 'unknown', source: 'no-agent-id' };
    const result = await command(binary, ['inspect', '--json', agentId]);
    return { status: String(result.Status ?? '').toLowerCase(), source: 'paseo inspect --json', agentId, cwd: result.Cwd };
  };
  const cancel = async () => {
    cancelled = true;
    waitAbort?.abort();
    await command(binary, agentId ? ['stop', '--json', agentId] : ['stop', '--json', '--cwd', cwd]);
  };
  const dispatch = async ({ promptFile }) => {
    if (!promptFile) throw new Error('prompt-file-required');
    if (!agentId) {
      const prompt = await readFile(promptFile, 'utf8');
      const result = await command(binary, ['run', '--background', '--json', '--workspace', workspaceId, '--cwd', cwd, '--provider', provider, '--model', model, '--thinking', thinking, '--mode', mode, '--title', title, prompt]);
      agentId = result.agentId;
      if (!agentId) throw new Error('paseo-run-agent-id-missing');
      if (cancelled) await command(binary, ['stop', '--json', agentId]);
      return { agentId, status: result.status };
    }
    const result = await command(binary, ['send', '--no-wait', '--json', agentId, '--prompt-file', promptFile]);
    return { agentId, status: result.status };
  };
  const wait = async ({ agentId: expected }) => {
    if (!expected || expected !== agentId) throw new Error('paseo-agent-id-changed');
    waitAbort = new AbortController();
    try { return await command(binary, ['wait', '--json', agentId], { signal: waitAbort.signal, timeout: 3600000 }); }
    finally { waitAbort = null; }
  };
  return { dispatch, wait, cancel, inspect, agentId: () => agentId };
}
