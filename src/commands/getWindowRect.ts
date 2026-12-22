import type { Rect } from '@appium/types';
import type { Driver } from '../Driver.ts';
import * as domUtils from '../helpers/dom.js';

const resolutions: Record<string, { width: number; height: number }> = {
  '480p': { width: 720, height: 480 },
  '720p': { width: 1280, height: 720 },
};

/**
 * Returns the size of the coordinate space used by the elements.
 */
export async function getWindowRect(this: Driver): Promise<Rect> {
  if (this.hasODC) {
    const field = 'currentDesignResolution';
    const xml = await this.sdk.odc.getAppUI({ fields: { '*': [field] } });
    const scene = domUtils.parse(xml).documentElement.firstChild;
    const value =
      scene && domUtils.isTag(scene) && domUtils.getAttribute(scene, field);

    if (value) {
      const { width, height } = JSON.parse(value);
      return { x: 0, y: 0, width, height };
    }
  }

  const deviceInfo = await this.sdk.ecp.queryDeviceInfo();
  const size = resolutions[deviceInfo['ui-resolution']];
  return { x: 0, y: 0, ...(size ?? { width: 1920, height: 1080 }) };
}
