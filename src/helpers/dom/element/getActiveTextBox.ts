import { getTagName } from './getTagName.js';
import { getTextBox } from './getTextBox.js';
import { isTag } from './isTag.js';

/**
 * Returns the text box edited by the active element.
 *
 * Text box never receives focus, the key grid next to it does. Structure is the
 * same for all keyboards, including those that are part of custom components.
 */
export function getActiveTextBox(activeElement: Element): Element | null {
  let isKeyboard = false;

  for (
    let node: Node | null = activeElement;
    node && isTag(node);
    node = node.parentNode
  ) {
    isKeyboard ||= /^(VKBGrid|DynamicKeyGrid)$/.test(getTagName(node));

    const textBox = isKeyboard && getTextBox(node);
    if (textBox) {
      return textBox;
    }
  }

  return null;
}
