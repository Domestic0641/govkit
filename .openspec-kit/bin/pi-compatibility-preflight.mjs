#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { findExecutable, spawnPortableCommand } from './openspec-preflight.mjs';

export async function inspectPiCompatibility({ cwd = process.cwd(), run = spawnSync, resolvePi = findExecutable, runResolved = spawnPortableCommand } = {}) {
  let protocol;
  try {
    protocol = JSON.parse(await readFile(resolve(cwd, '.openspec-kit/config/pi-isolated-review-protocol.json'), 'utf8'));
  } catch {
    return result('indeterminate', null, 'compatible-osgk-protocol-unavailable');
  }
  if (protocol?.schema !== 'osgk-pi-isolated-review-protocol/v2' || protocol?.contractRevision !== 'osgk-isolated-review-v2' || !protocol?.plugin?.installSpec || !protocol?.plugin?.source || !protocol?.plugin?.tag || JSON.stringify(protocol.profiles) !== JSON.stringify(['stage-1-reviewer'])) {
    return result('indeterminate', protocol, 'compatible-osgk-protocol-invalid');
  }
  let command = 'pi';
  let versionRun = run(command, ['--version'], { cwd, encoding: 'utf8' });
  if (versionRun.error?.code === 'ENOENT') {
    command = await resolvePi('pi');
    if (!command) return result('skipped', protocol, 'pi-unavailable');
    versionRun = runResolved(command, ['--version'], { cwd });
    if (versionRun.error?.code === 'ENOENT') return result('skipped', protocol, 'pi-unavailable');
  }
  if (versionRun.status !== 0) return result('indeterminate', protocol, 'pi-version-unavailable');
  const piVersion = String(versionRun.stdout ?? '').trim();
  if (piVersion !== protocol.piVersion) return result('indeterminate', protocol, 'pi-version-mismatch', piVersion);
  const listRun = command === 'pi'
    ? run(command, ['list', '--no-approve'], { cwd, encoding: 'utf8' })
    : runResolved(command, ['list', '--no-approve'], { cwd });
  if (listRun.status !== 0) return result('indeterminate', protocol, 'pi-package-list-unavailable', piVersion);
  const lines = String(listRun.stdout ?? '').split(/\r?\n/u).map((line) => line.trim()).filter(Boolean);
  const canonical = lines.filter((line) => line.includes(protocol.plugin.source));
  if (!canonical.length) return result('action-required', protocol, 'plugin-absent', piVersion, 'install');
  if (canonical.length !== 1 || !canonical[0].startsWith(`${protocol.plugin.source}@`)) return result('indeterminate', protocol, 'plugin-state-ambiguous', piVersion);
  const installedTag = canonical[0].slice(protocol.plugin.source.length + 1);
  if (!isReleaseTag(installedTag)) return result('indeterminate', protocol, 'plugin-state-invalid', piVersion);
  const floorTag = protocol.plugin.tag;
  const recommendedTag = protocol.plugin.installSpec.startsWith(`${protocol.plugin.source}@`) ? protocol.plugin.installSpec.slice(protocol.plugin.source.length + 1) : null;
  if (!isReleaseTag(floorTag) || !isReleaseTag(recommendedTag) || compareReleaseTags(floorTag, recommendedTag) > 0) return result('indeterminate', protocol, 'compatible-osgk-protocol-invalid', piVersion);
  if (compareReleaseTags(installedTag, floorTag) < 0) return result('action-required', protocol, 'plugin-below-compatibility-floor', piVersion, 'upgrade');
  if (compareReleaseTags(installedTag, recommendedTag) < 0) return result('ready', protocol, 'plugin-upgrade-available', piVersion, 'upgrade');
  if (compareReleaseTags(installedTag, recommendedTag) === 0) return result('ready', protocol, null, piVersion, 'none');
  return result('indeterminate', protocol, 'plugin-newer-than-recommended', piVersion);
}

function isReleaseTag(value) {
  return typeof value === 'string' && /^v[0-9]+\.[0-9]+\.[0-9]+$/u.test(value);
}

function compareReleaseTags(left, right) {
  const [a, b] = [left, right].map((value) => value.slice(1).split('.').map(Number));
  for (let index = 0; index < 3; index += 1) if (a[index] !== b[index]) return a[index] < b[index] ? -1 : 1;
  return 0;
}

function result(status, protocol, reason, piVersion = null, recommendation = 'indeterminate') {
  if (status === 'skipped') recommendation = null;
  const installSpec = protocol?.plugin?.installSpec ?? null;
  return {
    schema: 'osgk-pi-compatibility-preflight/v1',
    status,
    reason,
    recommendation,
    piVersion,
    requiredPiVersion: protocol?.piVersion ?? null,
    plugin: protocol?.plugin ? { source: protocol.plugin.source, tag: protocol.plugin.tag, installSpec } : null,
    protocolRevision: protocol?.contractRevision ?? null,
    cwdQualified: Boolean(protocol),
    instruction: ['install', 'upgrade'].includes(recommendation) && installSpec ? `pi install ${installSpec}` : null,
    removeInstruction: `pi remove git:github.com/Domestic0641/openspec-governance-kit`,
  };
}

export function renderPiCompatibility(value) {
  if (value.recommendation === 'install') return `Pi extension installation recommended.\nRun:\n${value.instruction}`;
  if (value.status === 'ready' && value.recommendation === 'upgrade') return `Pi extension is compatible; a newer extension is available.\nUpgrade recommended.\nRun:\n${value.instruction}`;
  if (value.recommendation === 'upgrade') return `Pi extension upgrade required.\nInstalled package is below the supported compatibility generation ${value.plugin?.tag ?? 'version'}.\nRun:\n${value.instruction}`;
  if (value.recommendation === 'none') return 'Pi extension is current.\nNo action required.';
  if (value.status === 'skipped') return 'Pi extension check skipped: Pi is not installed or unavailable.';
  if (value.reason === 'plugin-newer-than-recommended') return 'Pi extension is newer than this Kit knows about.\nCompatibility is indeterminate and no package action is recommended.';
  return `Pi extension compatibility could not be determined${value.reason ? `: ${value.reason}` : '.'}`;
}

export function formatPiCompatibility(value, { structured = false } = {}) {
  return structured ? JSON.stringify(value, null, 2) : renderPiCompatibility(value);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const value = await inspectPiCompatibility();
  if (process.argv.length > 3 || (process.argv[2] && process.argv[2] !== '--json')) throw new Error('usage: pi-compatibility-preflight.mjs [--json]');
  process.stdout.write(`${formatPiCompatibility(value, { structured: process.argv[2] === '--json' })}\n`);
  process.exitCode = ['ready', 'skipped'].includes(value.status) ? 0 : 1;
}
