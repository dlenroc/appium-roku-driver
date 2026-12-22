import type { Driver } from '../../Driver.ts';
import * as domUtils from '../dom.js';
import { fromWebDriverElement } from './fromWebDriverElement.js';
import { getSelectorFields } from './getSelectorFields.js';

export async function getSource(
  this: Driver,
  fields?: Record<string, string[]>,
  elementId?: string
): Promise<Document> {
  let xml: string;

  if (this.opts.context === 'ODC') {
    fields = fields && elementId ? addElementFields(fields, elementId) : fields;
    xml = await this.sdk.odc.getAppUI(fields && { fields });
  } else {
    xml = await this.sdk.ecp.queryAppUI();
  }

  const dom = domUtils.parse(xml);
  generateIds(dom);
  return dom;
}

/**
 * Adds the fields required to locate the element.
 */
function addElementFields(
  fields: Record<string, string[]>,
  elementId: string
): Record<string, string[]> | undefined {
  const result = new Set(fields['*']);

  for (const { using, value } of fromWebDriverElement(elementId)) {
    const selectorFields = getSelectorFields(using, value);
    if (!selectorFields) return undefined;
    selectorFields.forEach((field) => result.add(field));
  }

  return { ...fields, '*': [...result] };
}

function generateIds(node: Node): void {
  if (domUtils.isTag(node) && !node.hasAttribute('id')) {
    const id = node.getAttribute('uiElementId') || node.getAttribute('name');
    if (id) {
      node.setAttribute('id', id);
    }
  }

  if (node.hasChildNodes()) {
    for (let i = 0, n = node.childNodes.length; i < n; i++) {
      generateIds(node.childNodes[i]!);
    }
  }
}
