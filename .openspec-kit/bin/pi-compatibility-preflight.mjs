#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import process from 'node:process';

export async function inspectPiCompatibility({ cwd = process.cwd(), run = spawnSync } = {}) {
  let protocol;
  try {
    protocol = JSON.parse(await readFile(resolve(cwd, '.openspec-kit/config/pi-isolated-review-protocol.json'), 'utf8'));
  } catch {
    return result('incompatible', null, 'compatible-osgk-protocol-unavailable');
  }
  if (protocol?.schema !== 'osgk-pi-isolated-review-protocol/v1' || !protocol?.plugin?.installSpec || !protocol?.plugin?.source || !protocol?.plugin?.tag) {
    return result('incompatible', protocol, 'compatible-osgk-protocol-invalid');
  }
  const versionRun = run('pi', ['--version'], { cwd, encoding: 'utf8' });
  if (versionRun.status !== 0) return result('missing', protocol, 'pi-unavailable');
  const piVersion = String(versionRun.stdout ?? '').trim();
  if (piVersion !== protocol.piVersion) return result('incompatible', protocol, 'pi-version-mismatch', piVersion);
  const listRun = run('pi', ['list', '--no-approve'], { cwd, encoding: 'utf8' });
  if (listRun.status !== 0) return result('incompatible', protocol, 'pi-package-list-unavailable', piVersion);
  const lines = String(listRun.stdout ?? '').split(/\r?\n/u).map((line) => line.trim()).filter(Boolean);
  if (!lines.some((line) => line === protocol.plugin.installSpec || line.includes(protocol.plugin.installSpec))) {
    return result('missing', protocol, 'plugin-missing-or-incompatible', piVersion);
  }
  return result('ready', protocol, null, piVersion);
}

function result(status, protocol, reason, piVersion = null) {
  const installSpec = protocol?.plugin?.installSpec ?? 'git:github.com/Domestic0641/openspec-governance-kit@v1.5.3';
  return {
    schema: 'osgk-pi-compatibility-preflight/v1',
    status,
    reason,
    piVersion,
    requiredPiVersion: protocol?.piVersion ?? null,
    plugin: protocol?.plugin ? { source: protocol.plugin.source, tag: protocol.plugin.tag, installSpec } : null,
    protocolRevision: protocol?.contractRevision ?? null,
    cwdQualified: Boolean(protocol),
    instruction: status === 'ready' ? null : `pi install ${installSpec}`,
    removeInstruction: `pi remove git:github.com/Domestic0641/openspec-governance-kit`,
  };
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(new URL(import.meta.url).pathname)) {
  const value = await inspectPiCompatibility();
  process.stdout.write(`${JSON.stringify(value, null, 2)}\n`);
  process.exitCode = value.status === 'ready' ? 0 : 1;
}
