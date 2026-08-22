import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = (path) => readFile(path, 'utf8');

test('the complete research method leads into one project-evidence rule', async () => {
  const research = await read('.openspec-kit/standards/research-and-decisions.md');
  const methodStart = research.indexOf('## Research proportionally');
  const evidenceStart = research.indexOf('## Consult project evidence');
  const rule = research.slice(research.indexOf('## Consult project evidence'));

  assert.ok(methodStart >= 0 && methodStart < evidenceStart);
  assert.match(research.slice(methodStart, evidenceStart), /smallest research course/u);
  assert.match(research.slice(methodStart, evidenceStart), /project inspection or\s+evidence, external research, comparing alternatives, asking consequential\s+questions, or no further research/u);
  assert.match(research.slice(methodStart, evidenceStart), /\[project operational and governed-work evidence\]\(#consult-project-evidence-when-it-can-change-the-decision\)/u);

  for (const pattern of [
    /decision question/u,
    /applicable project\s+instructions and documentation/u,
    /available and\s+authorized/u,
    /do not assume access or require an inventory/u,
    /Project operational\s+evidence/u,
    /Governed-work evidence/u,
    /Review traces are one optional source/u,
    /counterevidence/u,
    /Evidence informs recommendations and decisions but does not\s+approve them/u,
    /privacy, consent, access,\s+retention, and authorization rules/u,
  ]) assert.match(rule, pattern);

  assert.match(rule, /Stop when more searching is unlikely to change\s+the decision/u);
  assert.match(rule, /grants no permission to access, collect, retain,\s+disclose, or combine/u);
});

test('Explore remains thin and Change Initiate applies the complete method', async () => {
  const planning = await read('.openspec-kit/standards/planning-and-exploration.md');
  const initiate = await read('.agents/skills/osgk-change-initiate/SKILL.md');
  const upstreamExplore = await read('.agents/skills/openspec-explore/SKILL.md');

  assert.match(planning, /skill owns ordinary exploratory interaction/u);
  assert.match(planning, /Apply research, evidence, and decision rules throughout Explore/u);
  assert.match(planning, /research-and-decisions\.md#research-and-decisions/u);
  assert.match(planning, /does not edit or expand the\s+installed upstream skill/u);
  assert.match(initiate, /research-and-decisions\.md#research-and-decisions/u);
  assert.match(initiate, /materially uncertain or evidence-dependent plan/u);
  assert.match(initiate, /frozen claims and evidence-reuse limits/u);
  assert.doesNotMatch(initiate, /standard's project-evidence rule/u);
  assert.doesNotMatch(upstreamExplore, /research-and-decisions\.md/u);
});

test('settled update preserves packet evidence without reopening research', async () => {
  const update = await read('.agents/skills/osgk-change-update/SKILL.md');
  const review = await read('.agents/skills/osgk-plan-review/SKILL.md');
  assert.match(update, /research-and-decisions\.md#research-and-decisions/u);
  assert.match(update, /only to preserve and apply the packet's established evidence meaning/u);
  assert.match(update, /Return\s+new investigation or a new consequential choice to Review/u);
  assert.match(review, /research-and-decisions\.md#research-and-decisions/u);
  assert.match(review, /against that shared\s+standard/u);

  for (const path of [
    '.agents/skills/osgk-improvement-capture/SKILL.md',
    '.agents/skills/osgk-roadmap-develop/SKILL.md',
  ]) {
    const consumer = await read(path);
    assert.match(consumer, /research-and-decisions\.md/u);
  }
});
