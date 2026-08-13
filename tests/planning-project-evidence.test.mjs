import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = (path) => readFile(path, 'utf8');

test('project evidence has one proportional canonical rule', async () => {
  const research = await read('.openspec-kit/standards/research-and-decisions.md');
  const rule = research.slice(research.indexOf('## Consult project evidence'));

  for (const pattern of [
    /decision question/u,
    /Project operational\s+evidence/u,
    /Governed-work evidence/u,
    /Review traces are one optional source/u,
    /counterevidence/u,
    /Evidence informs the result but does not approve it/u,
    /privacy, consent, access, retention, and\s+authorization rules/u,
  ]) assert.match(rule, pattern);

  assert.match(rule, /Stop when more searching is unlikely to change\s+the decision/u);
  assert.match(rule, /grants no permission to access, collect, retain, disclose, or combine/u);
});

test('Explore and Change Initiate remain thin consumers of the rule', async () => {
  const planning = await read('.openspec-kit/standards/planning-and-exploration.md');
  const initiate = await read('.agents/skills/osgk-change-initiate/SKILL.md');
  const upstreamExplore = await read('.agents/skills/openspec-explore/SKILL.md');

  assert.match(planning, /Ordinary use of upstream OpenSpec Explore/u);
  assert.match(planning, /research-and-decisions\.md#consult-project-evidence-when-it-can-change-the-decision/u);
  assert.match(planning, /does not edit or expand the\s+installed upstream skill/u);
  assert.match(initiate, /research-and-decisions\.md#consult-project-evidence-when-it-can-change-the-decision/u);
  assert.match(initiate, /Alongside the selected route, apply the research/u);
  assert.doesNotMatch(upstreamExplore, /research-and-decisions\.md/u);
});

test('settled update and review owners gain no copied research duty', async () => {
  for (const path of [
    '.agents/skills/osgk-change-update/SKILL.md',
    '.agents/skills/osgk-plan-review/SKILL.md',
  ]) {
    const consumer = await read(path);
    assert.doesNotMatch(consumer, /research-and-decisions\.md/u);
  }

  for (const path of [
    '.agents/skills/osgk-improvement-capture/SKILL.md',
    '.agents/skills/osgk-roadmap-develop/SKILL.md',
  ]) {
    const consumer = await read(path);
    assert.match(consumer, /research-and-decisions\.md/u);
  }
});
