import type { Driver } from '../Driver.ts';

/**
 * Roku has a single window, some clients need its handle for navigation.
 */
export async function getWindowHandle(this: Driver): Promise<string> {
  return 'main';
}
