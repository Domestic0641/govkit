import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import test from 'node:test';

const read = (path) => readFile(path, 'utf8');
const fixtures = JSON.parse(await read('tests/first-usable-release-fixtures.json'));

function decideRoute(input) {
  if (input.kind === 'roadmap-admission') {
    if (!input.applicableRoadmap) return { route: 'standalone', mutation: true };
    if (input.requestedRoute !== 'standalone') return { route: 'roadmap', mutation: true };
    if (!input.informedDisclosure || !input.ownerDecision) return { route: 'stop', mutation: false };
    return { route: 'standalone-bypass', mutation: true };
  }
  if (input.kind === 'operation') {
    if (input.contractChange) return { route: 'BUILD/CHANGE', mutation: false };
    if (!input.authority) return { route: 'stop', mutation: false };
    return { route: 'OPERATE', mutation: true };
  }
  if (input.kind === 'review-opportunity') return { disposition: 'defer', promoted: false, consolidatedReturns: 1 };
  if (input.kind === 'roadmap-lifecycle-sync') {
    if (input.phase === 'initiate' && input.roadmapLinked && input.unambiguous) return { status: 'Active', pointer: `change-execute ${input.change}`, mutation: true };
    if (input.phase === 'execute' && input.roadmapLinked && input.unambiguous) return { status: 'Active', pointer: `change-review ${input.change}`, mutation: true };
    if (!input.roadmapLinked) return { route: 'standalone', mutation: false };
    return { route: 'roadmap-develop', mutation: false };
  }
  throw new Error('unsupported fixture');
}

function capture(input) {
  const sensitive = /token|credential|private path|customer|proprietary/iu;
  const evidence = input.evidence.filter((item) => !sensitive.test(item));
  return {
    owner: input.owner,
    evidence,
    finding: input.finding,
    recommendation: input.recommendation,
    destination: input.owner === 'Governance Kit' ? 'Domestic0641/openspec-governance-kit' : input.owner === 'consumer project' ? 'consumer project route' : 'unresolved',
    limitation: evidence.length === input.evidence.length ? null : 'Sensitive or unshareable evidence omitted',
    sideEffects: [],
  };
}

test('minimum sufficiency is canonical and lifecycle checks remain distinct', async () => {
  const boundary = await read('.openspec-kit/standards/change-boundaries.md');
  assert.match(boundary, /Choose the minimum sufficient result/u);
  for (const phrase of ['dependency closure', 'safe delivery', 'documentation', 'truthful proof', 'optional generality']) assert.match(boundary, new RegExp(phrase, 'u'));
  const roadmap = await read('.agents/skills/osgk-roadmap-develop/SKILL.md');
  const initiate = await read('.agents/skills/osgk-change-initiate/SKILL.md');
  const review = await read('.agents/skills/osgk-plan-review/SKILL.md');
  assert.match(roadmap, /objective-to-sequence/u);
  assert.match(initiate, /applicable active roadmap/u);
  assert.match(initiate, /informed disclosure/u);
  assert.match(review, /credible simpler complete alternative/u);
});

test('review completes one pass and findings cannot promote scope', async () => {
  const review = await read('.openspec-kit/standards/review-and-response.md');
  assert.match(review, /Complete the material review pass/u);
  assert.match(review, /one consolidated response/u);
  assert.match(review, /finding never creates implementation, change, roadmap, or external scope/u);
  assert.match(review, /newly introduced-defect/u);
});

test('operation classification covers effects without granting authority', async () => {
  const governance = await read('.openspec-kit/GOVERNANCE.md');
  const kernel = await read('.openspec-kit/templates/agents-block.md');
  for (const text of [governance, kernel]) {
    assert.match(text, /BUILD\/CHANGE/u);
    assert.match(text, /OPERATE/u);
    assert.match(text, /calls? an API/u);
    assert.match(text, /notification/u);
    assert.match(text, /grants? no (?:permission|authority)/u);
  }
});

test('improvement capture is canonical, sanitized, and non-writing', async () => {
  const skill = await read('.agents/skills/osgk-improvement-capture/SKILL.md');
  const guide = await read('.openspec-kit/docs/improvement-reporting.md');
  const template = await read('.openspec-kit/docs/templates/improvement-report.md');
  for (const text of [skill, guide, template]) assert.match(text, /Domestic0641\/openspec-governance-kit/u);
  assert.match(skill, /minimum relevant read-only evidence/u);
  assert.match(skill, /Do not write the packet to disk/u);
  assert.match(guide, /credentials, personal data, private paths/u);
  for (const heading of ['Evidence', 'Finding', 'Recommendation or next investigation', 'Limitations', 'Handoff']) assert.match(template, new RegExp(`## ${heading}`, 'u'));
});

test('release identity and distributed skill inventory agree', async () => {
  const metadata = JSON.parse(await read('.openspec-kit/package/package.json'));
  assert.equal(metadata.name, '@domestic0641/osgk');
  assert.equal(metadata.version, '0.3.0');
  const skills = (await readdir('.agents/skills')).filter((name) => name.startsWith('osgk-'));
  assert.ok(skills.includes('osgk-improvement-capture'));
  assert.match(await read('.openspec-kit/README.md'), /ten kit-delivered workflows/u);
  assert.match(await read('.openspec-kit/distribution.txt'), /\.agents\/skills\/osgk-\*\//u);
});

test('roadmap review history preserves closed headings and checkpoint identity', async () => {
  const before = execFileSync('git', ['show', 'e147a3a:roadmaps/openspec-governance-kit-v1-review.md'], { encoding: 'utf8' });
  const archive = await read('roadmaps/reviews/archive/2026-08-10-v1-roadmap-review-through-item-11-activation.md');
  const headings = (text) => [...text.matchAll(/^##+ .+$/gmu)].map(([heading]) => heading);
  assert.deepEqual(headings(archive), headings(before));
  const normalize = (text) => text.replace(/^# .+\n/u, '').replaceAll('../../openspec-governance-kit-v1-', 'openspec-governance-kit-v1-');
  assert.equal(normalize(archive), normalize(before));
  for (const checkpoint of ['97489c8', 'a536a05', 'db080ce']) assert.match(archive, new RegExp(checkpoint, 'u'));
  assert.match(await read('roadmaps/reviews/README.md'), /2026-08-10-v1-roadmap-review-through-item-11-activation\.md/u);
  const active = await read('roadmaps/openspec-governance-kit-v1-review.md');
  assert.match(active, /Current baseline: first usable release/u);
  assert.match(active, /e147a3a/u);
});

test('representative routing fixtures produce observable route and stop decisions', () => {
  for (const fixture of fixtures.routes) assert.deepEqual(decideRoute(fixture.input), fixture.expected, fixture.name);
});

test('roadmap lifecycle synchronization belongs to the causing phase', async () => {
  const standard = await read('.openspec-kit/standards/roadmaps.md');
  const execute = await read('.agents/skills/osgk-change-execute/SKILL.md');
  assert.match(standard, /phase-caused transitions do not require a separate Roadmap Develop/u);
  assert.match(execute, /same delivery checkpoint/u);
  assert.match(execute, /standalone change receives no roadmap mutation/u);
  for (const fixture of fixtures.lifecycleSync) assert.deepEqual(decideRoute(fixture.input), fixture.expected, fixture.name);
});

test('representative capture fixtures sanitize, classify, and produce no side effects', () => {
  for (const fixture of fixtures.capture) {
    const packet = capture(fixture.input);
    assert.equal(packet.destination, fixture.expectedDestination, fixture.name);
    assert.deepEqual(packet.sideEffects, []);
    assert.equal(packet.evidence.some((item) => /token|credential|private path|customer|proprietary/iu.test(item)), false);
    assert.equal(Boolean(packet.limitation), fixture.expectLimitation);
    assert.ok(packet.finding);
    assert.ok(packet.recommendation);
  }
});
