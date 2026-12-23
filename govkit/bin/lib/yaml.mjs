function scalar(text) {
  const value = text.trim();
  if (value === 'null') return null;
  if (value === 'true') return true;
  if (value === 'false') return false;
  if (/^-?\d+$/u.test(value)) return Number(value);
  if (value.startsWith('"') && value.endsWith('"')) return JSON.parse(value);
  if (value.startsWith("'") && value.endsWith("'")) return value.slice(1, -1).replaceAll("''", "'");
  if (value.startsWith('[') || value.startsWith('{')) return JSON.parse(value);
  if (/^[!&*|>]/u.test(value)) throw new Error('unsupported-yaml-syntax');
  return value;
}

function withoutInlineComment(raw) {
  let single = false; let double = false; let square = 0; let curly = 0;
  for (let index = 0; index < raw.length; index += 1) {
    const character = raw[index]; const previous = raw[index - 1];
    if (character === '"' && !single && previous !== '\\') double = !double;
    else if (character === "'" && !double) single = !single;
    else if (!single && !double) {
      if (character === '[') square += 1; else if (character === ']') square -= 1;
      else if (character === '{') curly += 1; else if (character === '}') curly -= 1;
      else if (character === '#' && square === 0 && curly === 0 && (index === 0 || /\s/u.test(previous))) return raw.slice(0, index).trimEnd();
    }
  }
  return raw;
}

export function parseReadableYaml(text) {
  const root = {}; const stack = [{ indent: -1, value: root }];
  for (const [index, sourceLine] of text.split(/\r?\n/u).entries()) {
    const raw = withoutInlineComment(sourceLine);
    if (!raw.trim() || raw.trimStart().startsWith('#')) continue;
    const indent = raw.length - raw.trimStart().length;
    if (indent % 2) throw new Error(`unsafe-yaml-indent:${index + 1}`);
    while (stack.at(-1).indent >= indent) stack.pop();
    const parent = stack.at(-1).value; const line = raw.trim();
    if (line.startsWith('- ')) {
      if (!Array.isArray(parent)) throw new Error(`unsafe-yaml-list:${index + 1}`);
      const body = line.slice(2);
      if (/^(?:["'\[{]|null$|true$|false$|-?\d+$)/u.test(body)) { parent.push(scalar(body)); continue; }
      const pair = /^([^:]+):(?:\s+(.*))?$/u.exec(body);
      if (!pair) { parent.push(scalar(body)); continue; }
      const item = {}; parent.push(item); item[pair[1]] = pair[2] === undefined ? {} : scalar(pair[2]); stack.push({ indent, value: item });
      continue;
    }
    const pair = /^([^:]+):(?:\s+(.*))?$/u.exec(line);
    if (!pair || Array.isArray(parent) || ['__proto__','prototype','constructor'].includes(pair[1])) throw new Error(`unsafe-yaml:${index + 1}`);
    if (pair[1] in parent) throw new Error(`duplicate-yaml-key:${pair[1]}`);
    if (pair[2] !== undefined) parent[pair[1]] = scalar(pair[2]);
    else {
      const next = text.split(/\r?\n/u).slice(index + 1).find((candidate) => candidate.trim() && !candidate.trimStart().startsWith('#'));
      const child = next?.trimStart().startsWith('- ') ? [] : {};
      parent[pair[1]] = child; stack.push({ indent, value: child });
    }
  }
  return root;
}

function quote(value) { return JSON.stringify(value); }
export function renderReadableYaml(value, indent = 0) {
  const pad = ' '.repeat(indent); const lines = [];
  for (const [key, item] of Object.entries(value)) {
    if (Array.isArray(item)) {
      if (!item.length) { lines.push(`${pad}${key}: []`); continue; }
      lines.push(`${pad}${key}:`);
      for (const entry of item) {
        if (entry && typeof entry === 'object' && !Array.isArray(entry) && Object.keys(entry).length) {
          const [[firstKey, firstValue], ...rest] = Object.entries(entry);
          lines.push(`${pad}  - ${firstKey}: ${quote(firstValue)}`);
          for (const [subKey, subValue] of rest) lines.push(`${pad}    ${subKey}: ${quote(subValue)}`);
        } else lines.push(`${pad}  - ${quote(entry)}`);
      }
    } else if (item && typeof item === 'object') {
      if (!Object.keys(item).length) lines.push(`${pad}${key}: {}`);
      else { lines.push(`${pad}${key}:`); lines.push(renderReadableYaml(item, indent + 2).trimEnd()); }
    } else lines.push(`${pad}${key}: ${quote(item)}`);
  }
  return `${lines.join('\n')}\n`;
}

// The number of the first line that gives a key an inline `{…}` value (the kit's YAML has no such form; it is written in
// block form, one key to a line), or null. Comments and quoted text are not looked into.
export function inlineMapAt(text) {
  for (const [index, sourceLine] of String(text).split(/\r?\n/u).entries()) {
    const raw = withoutInlineComment(sourceLine).trim();
    if (/^(?:- )?[^:"'\[{]+:\s+\{/u.test(raw)) return index + 1;
  }
  return null;
}
