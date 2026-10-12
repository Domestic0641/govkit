export const MINIMUM_PI_VERSION = '0.84.4';

// Only stable numeric releases are eligible; API/source/session checks remain
// independent of this floor comparison.
export function isSupportedPiVersion(value) {
  if (typeof value !== 'string' || !/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/u.test(value)) return false;
  const actual = value.split('.').map(BigInt);
  const minimum = MINIMUM_PI_VERSION.split('.').map(BigInt);
  for (let index = 0; index < minimum.length; index++) {
    if (actual[index] !== minimum[index]) return actual[index] > minimum[index];
  }
  return true;
}
