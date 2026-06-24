export function transformer<T>(data: T, message?: string) {
  return {
    data,
    message: message ?? 'success',
  };
}
