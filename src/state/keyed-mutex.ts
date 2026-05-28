const locks = new Map<string, Promise<void>>();

/**
 * Execute a promise-returning function exclusively for a given key.
 *
 * Enqueues the function execution behind any pending promises for the same key,
 * ensuring sequential execution. If the function throws, the queue continues.
 *
 * @param key The concurrency lock identifier.
 * @param fn The promise-returning function to execute.
 * @example
 * const data = await withKeyedLock('mem:actions', async () => {
 *   return await kv.get('mem:actions', id);
 * });
 */
export function withKeyedLock<T>(
  key: string,
  fn: () => Promise<T>,
): Promise<T> {
  const prev = locks.get(key) ?? Promise.resolve();
  const next = prev.then(fn, fn);
  const cleanup = next.then(
    () => {},
    () => {},
  );
  locks.set(key, cleanup);
  cleanup.then(() => {
    if (locks.get(key) === cleanup) locks.delete(key);
  });
  return next;
}
