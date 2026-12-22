import type { Driver } from '../Driver.ts';

export async function back(this: Driver): Promise<void> {
  await this.sdk.ecp.keypress({ key: 'Back' });
}
