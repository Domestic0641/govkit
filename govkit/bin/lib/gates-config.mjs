// Thin loader for govkit/config/gates.yaml from the trusted governing revision with SHA-256 digest binding.
import {createHash} from 'node:crypto';
import {existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {readAt, defaultResolution} from './git-store.mjs';
import {parseGatesConfig} from './gates-core.mjs';

export const GATES_CONFIG_FILE = 'govkit/config/gates.yaml';

/** Compute canonical SHA-256 digest string for gate policy text. */
export function sha256Digest(text) {
  const normalized = String(text ?? '').replace(/\r\n?/g, '\n');
  return `sha256:${createHash('sha256').update(Buffer.from(normalized, 'utf8')).digest('hex')}`;
}

/** Parse gates config text and bind its SHA-256 digest; fails closed on missing or invalid config. */
export function readGatesConfigFromText(text, where = GATES_CONFIG_FILE) {
  if (typeof text !== 'string' || text.trim() === '') {
    throw new Error(`Missing or empty gates config at ${where}`);
  }
  const config = parseGatesConfig(text);
  return {config, digest: sha256Digest(text), path: GATES_CONFIG_FILE};
}

/** Build a gate evaluation snapshot from a parsed plan (shared across CLI adapters). */
export function planGateSnapshot(plan, extra = {}) {
  const r = plan?.ratings ?? {};
  const files = extra.files ?? [...new Set((plan?.tasks ?? []).flatMap(t => t.write ?? []).filter(Boolean))];
  const capabilityDeltas = extra.capabilityDeltas ?? Boolean(plan?.items?.length && extra.hasCapabilityDeltas);
  return {
    files,
    capabilityDeltas,
    taskCount: extra.taskCount ?? (plan?.tasks ?? []).filter(t => t.n !== null).length,
    ratings: {
      risk: r.risk?.rating || 'high',
      openness: r.openness?.rating || 'high',
      reach: r.reach?.rating || 'high',
    },
    ...extra,
  };
}

/** Load govkit/config/gates.yaml from the trusted governing kit/default revision (never a change branch or working tree). */
export function loadGatesConfig(repo, opts = {}) {
  const resolution = opts.ref ? {ref: opts.ref, from: 'explicit-ref'} : defaultResolution(repo, opts);
  const ref = resolution.ref;
  const text = readAt(repo, ref, GATES_CONFIG_FILE);
  if (text !== null) {
    return {
      ...readGatesConfigFromText(text, `${GATES_CONFIG_FILE} (at ${String(ref).replace(/^refs\/heads\//, '')})`),
      ref,
      from: resolution.from,
    };
  }
  if (!opts.ref && opts.kitRoot) {
    const kitPath = join(opts.kitRoot, 'config', 'gates.yaml');
    if (existsSync(kitPath)) {
      return {
        ...readGatesConfigFromText(readFileSync(kitPath, 'utf8'), `${kitPath} (governing kit)`),
        ref: 'governing-kit',
        from: 'kit-root',
      };
    }
  }
  throw new Error(`Missing ${GATES_CONFIG_FILE} at trusted revision ${String(ref).replace(/^refs\/heads\//, '')}`);
}
