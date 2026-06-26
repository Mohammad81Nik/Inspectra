export function isSSR() {
  if (typeof window === "undefined") {
    return true;
  } else {
    return false;
  }
}
