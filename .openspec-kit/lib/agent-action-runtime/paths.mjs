// Absolute filesystem identities may originate on POSIX or native Windows.
// Drive-relative and Windows root-relative paths are not qualified identities.
export const ABSOLUTE_PATH_PATTERN = '^(?:/|[A-Za-z]:[\\\\/]|\\\\\\\\[^\\\\/]+[\\\\][^\\\\/]+(?:[\\\\]|$))';
const absolutePath = new RegExp(ABSOLUTE_PATH_PATTERN, 'u');
export const isAbsoluteIdentity = value => typeof value === 'string' && absolutePath.test(value);
