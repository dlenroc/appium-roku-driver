import type { Rect } from '@appium/types';
import { getAttribute } from './getAttribute.js';
import { isDisplayed } from './isDisplayed.js';
import { isTag } from './isTag.js';

export function getRect(element: Element): Rect {
  if (!isDisplayed(element)) {
    return { x: 0, y: 0, width: 0, height: 0 };
  }

  // root element of ODC page source
  if (element.ownerDocument.documentElement.tagName === 'xml') {
    return getSceneRect(element);
  }

  let rect: Rect | null = null;

  for (
    let node: Node | null = element;
    node && isTag(node);
    node = node.parentNode
  ) {
    const inheritParentTransform =
      getAttribute(node, 'inheritParentTransform') !== 'false';

    if (!rect) {
      let bounds = getAttribute(node, 'bounds');
      if (bounds) {
        rect = parseBounds(bounds);
      }

      if (inheritParentTransform) {
        continue;
      }
    }

    if (rect) {
      let translation = getAttribute(node, 'translation');
      if (translation) {
        const [x, y] = parseNumbers(translation);
        rect.x += Math.floor(x!);
        rect.y += Math.floor(y!);
      }
    }

    if (!inheritParentTransform) {
      break;
    }
  }

  return rect || { x: 0, y: 0, width: 0, height: 0 };
}

/**
 * ODC bounds are relative to the scene, but Roku includes in them translation of
 * all ancestors, even if some of them do not inherit the transform.
 */
function getSceneRect(element: Element): Rect {
  const bounds = getAttribute(element, 'bounds');
  const rect = parseBounds(bounds ?? '[0,0,0,0]');

  if (getAttribute(element, 'inheritParentTransform') === 'false') {
    const [x, y] = parseNumbers(
      getAttribute(element, 'translation') ?? '[0,0]'
    );
    rect.x += Math.floor(x!);
    rect.y += Math.floor(y!);
    return rect;
  }

  let isInherited = true;
  for (
    let node: Node | null = element.parentNode;
    node && isTag(node);
    node = node.parentNode
  ) {
    if (!isInherited) {
      const [x, y] = parseNumbers(getAttribute(node, 'translation') ?? '[0,0]');
      rect.x -= Math.floor(x!);
      rect.y -= Math.floor(y!);
    }

    isInherited &&= getAttribute(node, 'inheritParentTransform') !== 'false';
  }

  return rect;
}

function parseBounds(value: string): Rect {
  const [x, y, width, height] = parseNumbers(value);
  return {
    x: Math.floor(x!),
    y: Math.floor(y!),
    width: Math.ceil(width!),
    height: Math.ceil(height!),
  };
}

function parseNumbers(value: string): number[] {
  return JSON.parse(`[${value.slice(1, -1)}]`);
}
