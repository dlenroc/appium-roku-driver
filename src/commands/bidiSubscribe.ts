import { BaseDriver } from '@appium/base-driver';
import type { Constraints } from '@appium/types';
import { Socket } from 'node:net';
import type { Driver } from '../Driver.ts';
import { isLogSubscribed } from './internal/isLogSubscribed.js';

export async function bidiSubscribe(
  this: Driver,
  events: string[],
  contexts?: string[],
  userContexts?: string[]
): ReturnType<BaseDriver<Constraints>['bidiSubscribe']> {
  const result = await BaseDriver.prototype.bidiSubscribe.call(
    this,
    events,
    contexts,
    userContexts
  );

  if (!this.socket && isLogSubscribed(this)) {
    this.socket = new Socket({ signal: this.sdk.controller.signal });
    this.socket.connect(8085, this.opts.ip);
    this.socket.setEncoding('utf8');
    this.socket.on('error', (error) => {
      this.log.warn(`BrightScript console connection failed: ${error.message}`);
    });
    this.socket.on('data', (text) => {
      this.eventEmitter.emit('bidiEvent', {
        method: 'log.entryAdded',
        params: {
          level: 'debug',
          text,
          timestamp: Date.now(),
          type: 'brightscript',
        },
      });
    });
  }

  return result;
}
