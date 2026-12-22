import type { AppId } from '@dlenroc/roku-ecp';
import type { Driver } from '../Driver.ts';
import * as appiumUtils from '../helpers/appium.js';

export async function terminateApp(
  this: Driver,
  appId: string
): Promise<boolean> {
  const state = await appiumUtils.retrying({
    timeout: 1e4,
    validate: (state, error) => !error && state! <= 1,
    command: async () => {
      await this.sdk.ecp.exitApp({ appId: appId as AppId, terminate: true });
      return this.queryAppState(appId);
    },
  });

  return state === 1;
}
