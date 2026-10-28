// Shared line-ending rule: CR LF is equivalent to LF when reading text.
// A lone CR is ordinary content and is left alone.
export function toLf(text) {
  return text.replaceAll('\r\n', '\n');
}

export function splitLines(text) {
  return toLf(text).split('\n');
}

export function stripFinalNewline(text) {
  return text.replace(/\r?\n$/u, '');
}

// Returns 'none', 'lf', 'crlf' or 'mixed'.
export function lineEndingKind(text) {
  const crlf = (text.match(/\r\n/gu) || []).length;
  const lf = (text.match(/\n/gu) || []).length - crlf;
  if (crlf && lf) return 'mixed';
  if (crlf) return 'crlf';
  return lf ? 'lf' : 'none';
}
