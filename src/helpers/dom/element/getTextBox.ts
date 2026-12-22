import { getTagName } from './getTagName.js';

/**
 * Returns the only text box (`TextEditBox`, `VoiceTextEditBox`) of the element.
 */
export function getTextBox(element: Element): Element | null {
  if (isTextBox(element)) {
    return element;
  }

  const textBoxes = Array.from(element.getElementsByTagName('*')).filter(
    isTextBox
  );
  return textBoxes.length === 1 ? textBoxes[0]! : null;
}

function isTextBox(element: Element): boolean {
  return getTagName(element).endsWith('TextEditBox');
}
