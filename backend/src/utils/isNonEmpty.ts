export function isNonEmpty<T>(
  value: T | undefined | null | '' | 'undefined' | 'null',
): value is T {
  if (
    value === '' ||
    value === 'undefined' ||
    value === 'null' ||
    value === null ||
    value === undefined
  ) {
    return false;
  } else {
    return true;
  }
}
