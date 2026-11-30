// The owner-intent → entry-action table of cutover-adapter A2, kept as data so that `osgk help` prints it and
// check-interface compares it with the document (routing-adapter D6). An action is "built" when it is in `built`.
export const ENTRY_ROWS = [
  ['Record or develop an objective: a new idea, defect, enhancement or strategy, or a return to one', 'new or existing idea', 'idea.intent'],
  ['Research an idea\'s open questions', 'existing idea', 'idea.research'],
  ['Develop or revise a sequence: priorities, order, dependencies', 'existing idea', 'idea.propose-sequence'],
  ['Propose the solution for one change, standalone or a sequence item', 'existing idea', 'change.propose'],
  ['Review a complete plan', 'existing change', 'review.planning'],
  ['Execute or resume a reviewed plan', 'existing change', 'change.execute'],
  ['Review a completed delivery', 'existing change', 'review.delivery'],
  ['Accept and archive', 'existing change', 'change.complete'],
];
export const NOT_OWNER_ENTRIES = ['change.write', 'review.dispose', 'research.execute', 'execute.worker', 'review.worker'];
export function entryTable(built) {
  return ['Owner intent → entry action:',
    ...ENTRY_ROWS.map(([intent, target, action]) => `  ${action.padEnd(22)} ${built.includes(action) ? 'built    ' : 'not built'}  ${target}: ${intent}`),
    `  Not entered on owner direction: ${NOT_OWNER_ENTRIES.join(', ')}`].join('\n');
}
