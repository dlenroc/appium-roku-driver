import { errors } from '@appium/base-driver';
import type { Driver } from '../../Driver.ts';
import * as appiumUtils from '../../helpers/appium.js';

/**
 * ODC starts together with the first scene. Until then the channel is reported
 * as active, but UI queries block for several seconds.
 */
export async function waitForODC(this: Driver): Promise<void> {
  try {
    await appiumUtils.retrying({
      timeout: 1e4,
      validate: (_, error) => !error,
      command: () => this.sdk.odc.getRegistry(),
    });
  } catch {
    if (this.opts.context === 'ODC') {
      throw new errors.UnknownError(
        'On-Device Component did not start in time, ' +
          'remove the installed channel and try again'
      );
    }

    this.log.warn('On-Device Component did not start in time');
  }
}
