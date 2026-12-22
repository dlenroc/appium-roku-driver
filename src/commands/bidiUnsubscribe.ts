import { BaseDriver } from '@appium/base-driver';
import type { Driver } from '../Driver.ts';
import { isLogSubscribed } from './internal/isLogSubscribed.js';

export async function bidiUnsubscribe(
  this: Driver,
  events?: string[],
  contexts?: string[],
  subscriptions?: string[]
): Promise<void> {
  await BaseDriver.prototype.bidiUnsubscribe.call(
    this,
    events,
    contexts,
    subscriptions
  );

  if (this.socket && !isLogSubscribed(this)) {
    this.socket.end();
    this.socket = undefined;
  }
}
