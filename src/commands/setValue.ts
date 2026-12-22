import { util } from '@appium/support';
import type { KeyDownAction, KeyUpAction } from '@appium/types';
import type { Driver } from '../Driver.ts';
import * as appiumUtils from '../helpers/appium.js';
import * as domUtils from '../helpers/dom.js';

export async function setValue(
  this: Driver,
  text: string,
  elementId: string
): Promise<void> {
  const keyActions: (KeyDownAction | KeyUpAction)[] = [];

  for (const char of text) {
    keyActions.push(
      { type: 'keyDown', value: char },
      { type: 'keyUp', value: char }
    );
  }

  const fields = appiumUtils.odcFields.activeElementFields;
  const document = await appiumUtils.getSource.call(this, fields, elementId);
  const element = appiumUtils.getElement({ elementId, document });
  const activeElement = domUtils.getActiveElement(document);

  // text box cannot be focused, but is ready for input if its keyboard is
  if (domUtils.getActiveTextBox(activeElement) !== element) {
    await this.performActions([
      {
        id: 'remote',
        type: 'pointer',
        actions: [
          {
            type: 'pointerMove',
            origin: util.wrapElement(elementId),
            x: 0,
            y: 0,
          },
        ],
      },
    ]);
  }

  await this.performActions([
    {
      id: 'remote',
      type: 'key',
      actions: keyActions,
    },
  ]);
}
