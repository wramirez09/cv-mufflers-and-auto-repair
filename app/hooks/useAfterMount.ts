import { useSyncExternalStore } from 'react';

const never = () => () => undefined;

/**
 * Reads a browser-only value after hydration. The prerendered page and the first client render
 * both get null, so they always match. `read` must return a primitive.
 */
export function useAfterMount<T extends string | number | boolean>(read: () => T): T | null {
  return useSyncExternalStore<T | null>(never, read, () => null);
}
