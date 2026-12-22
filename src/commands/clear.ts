import type { Driver } from '../Driver.ts';
import * as appiumUtils from '../helpers/appium.js';
import * as domUtils from '../helpers/dom.js';

export async function clear(this: Driver, elementId: string): Promise<void> {
  const fields = appiumUtils.odcFields.elementTextFields;
  const document = await appiumUtils.getSource.call(this, fields, elementId);
  const element = appiumUtils.getElement({ elementId, document });
  // ignore labels of the keys
  const text = domUtils.getText(domUtils.getTextBox(element) ?? element);
  await this.setValue('\uE003'.repeat(text.length), elementId);
}
