// What this repository's check decides, as plain functions of texts and tool results: which ESLint breaks main does not
// have, which old ones moved, and which `review: ` lines concern the change. Reader: whoever changes `tools/check.mjs`.
const ANONYMOUS = '<anonymous>';
const TOP = {path: [], unnamed: [], named: null, node: null};
const TEST_LINE_LIMIT = 400;

const squeeze = text => String(text ?? '').replace(/\s+/g, ' ').trim();
const isObject = value => value !== null && typeof value === 'object';
const isFunction = node => /^(?:FunctionDeclaration|FunctionExpression|ArrowFunctionExpression)$/.test(node?.type);
const isClass = node => /^Class(?:Declaration|Expression)$/.test(node?.type);
const textOf = (node, source) => source.slice(node.start, node.end);

function childrenOf(node) {
  return Object.values(node).flat().filter(value => isObject(value) && typeof value.type === 'string');
}

// --- Owners: every named or unnamed thing that encloses code, with its full path ---

// The nodes that give a value a name, as [name node, value].
const HOLDERS = {
  VariableDeclarator: node => [node.id, node.init],
  AssignmentExpression: node => [node.left, node.right],
  AssignmentPattern: node => [node.left, node.right],
  Property: node => [node.key, node.value],
  MethodDefinition: node => [node.key, node.value],
  PropertyDefinition: node => [node.key, node.value],
};

const holdsCode = value => isObject(value) &&
  (isFunction(value) || isClass(value) || value.type === 'ObjectExpression' || childrenOf(value).some(holdsCode));

function keyName(key, computed, source) {
  if (computed) return `[${squeeze(textOf(key, source))}]`;
  if (key.type === 'Literal') return String(key.value);
  return /^(?:Identifier|PrivateIdentifier|MemberExpression)$/.test(key.type) ? squeeze(textOf(key, source)) : null;
}

function holderName(node, source) {
  const parts = HOLDERS[node?.type]?.(node);
  if (!parts) return null;
  // A class field runs its initializer as a function, so it is an owner whatever it holds.
  return node.type === 'PropertyDefinition' || holdsCode(parts[1]) ? keyName(parts[0], node.computed, source) : null;
}

const heldValue = node => HOLDERS[node?.type]?.(node)[1];

function plainText(node) {
  if (node.type === 'TemplateLiteral' && !node.expressions.length) return node.quasis[0].value.cooked;
  return typeof node.value === 'string' ? node.value : null;
}

function testTitle(node, call) {
  if (call?.type !== 'CallExpression' || !call.arguments.includes(node)) return null;
  const names = [];
  for (let callee = call.callee; callee; callee = callee.object) names.push(callee.name ?? callee.property?.name);
  const kind = names.find(name => /^(?:describe|test|it)$/.test(name)), title = plainText(call.arguments[0]);
  return kind && title !== null ? `${kind} "${title}"` : null;
}

function labelsOf(node, parent, source) {
  // ESLint scores each static block on its own and names none of them.
  if (node.type === 'StaticBlock') return [ANONYMOUS];
  if (!isFunction(node) && !isClass(node)) return [holderName(node, source)].filter(name => name !== null);
  const labels = [testTitle(node, parent), node.id?.name].filter(Boolean);
  const isHeld = heldValue(parent) === node && holderName(parent, source) !== null;
  return labels.length || isHeld ? labels : [ANONYMOUS];
}

// The strings and template texts under a node: spaces inside them are data, not indentation.
function literalsIn(node) {
  const isLiteral = node.type === 'TemplateElement' || (node.type === 'Literal' && typeof node.value === 'string');
  return isLiteral ? [node] : childrenOf(node).flatMap(literalsIn);
}

function textWithoutIndent(node, source) {
  const literals = literalsIn(node);
  const isData = at => literals.some(l => l.start < at && at < l.end);
  return textOf(node, source).replace(/^[ \t]+/gm, (indent, at) => (isData(node.start + at) ? indent : ''));
}

// The function a node names: its own name, or its holder's when the function has none.
function namedFunction(node, source) {
  if (isFunction(node)) return node.id ? {name: node.id.name, text: textWithoutIndent(node, source)} : null;
  const value = heldValue(node);
  return isFunction(value) && !value.id ? {name: holderName(node, source), text: textWithoutIndent(node, source)} : null;
}

// The lines as the parser and ESLint count them.
const linesOf = source => source.split(/\r\n|[\n\r\u2028\u2029]/);

// What tells one unnamed owner from another: its first line, or all of a static block, whose first line is often only `static {`.
const anchorOf = (node, source, lines) => squeeze(node.type === 'StaticBlock' ? textOf(node, source) : lines[node.loc.start.line - 1]);

function ownersOf(ast, source) {
  const owners = [];
  const lines = linesOf(source);
  const walk = (node, parent, outer) => {
    const labels = labelsOf(node, parent, source);
    let here = outer;
    if (labels.length) {
      here = {
        node,
        path: [...outer.path, ...labels],
        unnamed: labels.includes(ANONYMOUS) ? [...outer.unnamed, anchorOf(node, source, lines)] : outer.unnamed,
        named: namedFunction(node, source) ?? outer.named,
      };
      owners.push(here);
    }
    for (const child of childrenOf(node)) walk(child, node, here);
  };
  walk(ast, null, TOP);
  return owners;
}

const isBefore = (a, b) => a.line < b.line || (a.line === b.line && a.column < b.column);
const contains = ({loc}, at) => !isBefore(at, loc.start) && isBefore(at, loc.end);

function ownerAt(owners, message) {
  const at = {line: message.line, column: message.column - 1};
  const owner = owners.findLast(o => contains(o.node, at)) ?? TOP;
  if (message.ruleId !== 'complexity') return owner;
  // ESLint reports a method at its key, outside the function at fault, which may have a name of its own.
  const value = heldValue(owner.node);
  return (isFunction(value) && owners.find(o => o.node === value)) || owner;
}

// --- Breaks: sound ESLint results only ---

function refuseUnsound(result, file) {
  if (!isObject(result)) throw new Error(`ESLint gave no result for ${file}`);
  if (!Array.isArray(result.messages) || !result.messages.every(isObject)) throw new Error(`ESLint gave a result without its messages for ${file}`);
  const fatal = result.messages.find(m => m.fatal);
  if (fatal) throw new Error(`ESLint could not parse ${file}:${fatal.line ?? '?'}: ${fatal.message}`);
  if (result.messages.length && typeof result.source !== 'string') throw new Error(`ESLint gave messages without the source for ${file}`);
}

function caseOf(message) {
  const identifier = message.ruleId === 'no-unused-vars' && /'([^']+)'/.exec(message.message)?.[1];
  return identifier || squeeze(message.message).replace(/\b\d+\b/g, '#');
}

const samePlace = b => JSON.stringify([b.file, b.rule, b.path, b.case]);

function countBy(items, keyOf) {
  const counts = new Map();
  for (const item of items) counts.set(keyOf(item), (counts.get(keyOf(item)) ?? 0) + 1);
  return counts;
}

// The breaks in one file's ESLint result. `parse` turns the source into an ESTree with `loc`, `start` and `end`.
// Throws, naming the file, when the result cannot be trusted.
export function breaksIn(result, {file, parse}) {
  refuseUnsound(result, file);
  if (!result.messages.length) return [];
  const source = result.source.replace(/^\uFEFF/, ''), lines = linesOf(source);
  const owners = ownersOf(parse(source), source);
  const pathCounts = countBy(owners, o => JSON.stringify(o.path));
  const breaks = result.messages.map(message => {
    const {path, unnamed, named} = ownerAt(owners, message);
    return {
      file, path, named,
      rule: message.ruleId ?? 'eslint',
      case: caseOf(message),
      line: message.line,
      message: squeeze(message.message),
      sourceLines: [...unnamed, squeeze(lines[message.line - 1])],
      ambiguous: path.includes(ANONYMOUS) || pathCounts.get(JSON.stringify(path)) > 1,
    };
  });
  const cases = countBy(breaks, samePlace);
  return breaks.map(b => ({...b, ambiguous: b.ambiguous || cases.get(samePlace(b)) > 1}));
}

// --- Comparison with main ---

// The commit to compare with, from git's facts. On main itself with nothing changed, as in CI after a push, that is the
// parent; with changes still only staged there, as in an acceptance merge, it is main.
export const comparisonCommit = ({head, base, parent, isClean}) => (head === base && isClean ? parent : base);

// Pairs each new break with one old break that `matches` it; no old break is used twice.
function pairOff(before, after, matches) {
  const old = [...before], added = [], pairs = [];
  for (const now of after) {
    const i = old.findIndex(was => matches(was, now));
    if (i < 0) added.push(now);
    else pairs.push({from: old.splice(i, 1)[0], to: now});
  }
  return {old, added, pairs};
}

const sameLines = (a, b) => JSON.stringify(a.sourceLines) === JSON.stringify(b.sourceLines);
const isMove = (was, now) => was.file !== now.file && was.rule === now.rule && was.case === now.case &&
  Boolean(was.named && now.named) && was.named.name === now.named.name && was.named.text === now.named.text;

// `before` and `after`: the breaks of the touched files on main and now. `added` stops delivery; `moved` is for the reviewer.
export function compareBreaks(before, after) {
  const ambiguous = new Set([...before, ...after].filter(b => b.ambiguous).map(samePlace));
  const inPlace = pairOff(before, after, (was, now) => samePlace(was) === samePlace(now) && (!ambiguous.has(samePlace(now)) || sameLines(was, now)));
  const moves = pairOff(inPlace.old, inPlace.added, isMove);
  return {added: moves.added, moved: moves.pairs};
}

export function describeAdded(added) {
  if (!added.length) return '';
  const lines = added.map(b => {
    const fix = b.rule === 'complexity' ? 'split the function into smaller ones' : 'correct the line, or remove what is unused';
    return `  ${b.file}:${b.line} [${b.rule}] ${b.path.join(' > ') || 'top level'}: ${b.message} Fix: ${fix}.`;
  });
  return ['New ESLint breaks that main does not have:', ...lines].join('\n');
}

// --- `review: ` lines. A finding is {files, line}; one without files concerns the run itself and is always kept. ---

export const movedFindings = moved => moved.map(({from, to}) =>
  ({files: [from.file, to.file], line: `review: an old break moved to ${to.file} from ${from.file} (${to.rule}: ${to.named.name})`}));

const notChecked = (what, why) => [{files: [], line: `review: ${what} was not checked; ${squeeze(why)}`}];

// `run` is {error} or {json}, as the tool's adapter returns it.
function readReport(run, what, isSound, findingsOf) {
  if (run.error) return notChecked(what, run.error);
  let report;
  try { report = JSON.parse(run.json); } catch (error) { return notChecked(what, `malformed JSON (${error.message})`); }
  return isSound(report) ? findingsOf(report) : notChecked(what, 'unexpected report shape');
}

function knipIssue({file, exports = [], types = [], duplicates = []}) {
  return [
    ...exports.map(e => `review: unused export ${file}: ${e.name}`),
    ...types.map(t => `review: unused type ${file}: ${t.name}`),
    ...duplicates.map(names => `review: duplicate export ${file}: ${names.map(n => n.name).join(', ')}`),
  ].map(line => ({files: [file], line}));
}

const isText = value => typeof value === 'string';
const isListOf = (value, isRow) => Array.isArray(value) && value.every(isRow);
const areNamed = (value = []) => isListOf(value, row => isText(row?.name));
// A field may be left out, but not null: only a missing one gets its default here and in `knipIssue`.
const areNamedLists = (value = []) => isListOf(value, names => Array.isArray(names) && areNamed(names));
const isKnipIssue = issue => isText(issue?.file) && areNamed(issue.exports) && areNamed(issue.types) && areNamedLists(issue.duplicates);
const isPlace = side => isText(side?.name) && Number.isInteger(side.start) && Number.isInteger(side.end);

export const unusedFindings = run => readReport(run, 'unused code (knip)',
  report => isListOf(report?.files, isText) && isListOf(report?.issues, isKnipIssue),
  report => [...report.files.map(file => ({files: [file], line: `review: unused file ${file}`})), ...report.issues.flatMap(knipIssue)]);

export const duplicateFindings = run => readReport(run, 'duplicate code (jscpd)',
  report => isListOf(report?.duplicates, row => isPlace(row?.firstFile) && isPlace(row?.secondFile)),
  report => report.duplicates.map(({firstFile: a, secondFile: b}) =>
    ({files: [a.name, b.name], line: `review: duplicate code ${a.name}:${a.start}-${a.end} and ${b.name}:${b.start}-${b.end}`})));

const lineCount = text => text.split('\n').length - (text === '' || text.endsWith('\n') ? 1 : 0);

// `files`: [{file, text}] of the test files.
export const longTestFindings = files => files.map(({file, text}) => ({file, lines: lineCount(text)}))
  .filter(({lines}) => lines > TEST_LINE_LIMIT)
  .map(({file, lines}) => ({files: [file], line: `review: long test file ${file} is ${lines} lines (over ${TEST_LINE_LIMIT})`}));

const plainPath = path => path.replace(/\\/g, '/').replace(/^\.\//, '');

// The lines that concern the `touched` files, one from each category in turn, because delivery shows only the first 30.
export function reviewLines(categories, touched) {
  const paths = new Set(touched.map(plainPath));
  const kept = categories.map(findings => findings.filter(f => !f.files.length || f.files.some(file => paths.has(plainPath(file)))));
  const longest = Math.max(0, ...kept.map(findings => findings.length));
  return Array.from({length: longest}, (_, i) => kept.flatMap(findings => findings.slice(i, i + 1))).flat().map(f => f.line);
}
