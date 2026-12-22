import type { BaseDriver } from '@appium/base-driver';

export function isLogSubscribed(driver: BaseDriver<any>): boolean {
  const { bidiEventSubs } = driver;
  return 'log' in bidiEventSubs || 'log.entryAdded' in bidiEventSubs;
}
