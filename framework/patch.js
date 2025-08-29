
// Patching function to apply changes to the real DOM
import { renderVNode } from './virtualDom.js';
export function patch(parent, realNode, patchObj, index = 0) {
  if (!patchObj) return realNode;

  if (patchObj.type === 'REPLACE') {
    const newEl = renderVNode(patchObj.newVNode);
    parent.replaceChild(newEl, realNode);
    return newEl;
  }

  if (patchObj.type === 'REMOVE') {
    parent.removeChild(realNode);
    return null;
  }

  if (patchObj.type === 'TEXT') {
    if (realNode.nodeType === Node.TEXT_NODE) {
      realNode.textContent = patchObj.text;
    } else {
      const newText = document.createTextNode(patchObj.text);
      parent.replaceChild(newText, realNode);
      return newText;
    }
  }

  if (patchObj.type === 'UPDATE') {
    // Attributes
    for (const key in patchObj.attributes) {
      if (patchObj.attributes[key] === null) {
        realNode.removeAttribute(key);
      } else {
        realNode.setAttribute(key, patchObj.attributes[key]);
      }
    }

    // Styles
    for (const key in patchObj.styles) {
      realNode.style[key] = patchObj.styles[key] || '';
    }

    // Events
    for (const key in patchObj.events) {
      if (patchObj.events[key] === null) {
        realNode.removeEventListener(key, realNode[`__${key}`]);
        realNode[`__${key}`] = null;
      } else {
        if (realNode[`__${key}`]) {
          realNode.removeEventListener(key, realNode[`__${key}`]);
        }
        realNode.addEventListener(key, patchObj.events[key]);
        realNode[`__${key}`] = patchObj.events[key];
      }
    }

    // Children
  for (let i = 0; i < patchObj.children.length; i++) {
      const childPatch = patchObj.children[i];
      if (!childPatch) continue;

      const existingChild = realNode.childNodes[i] || null;

      if (childPatch.type === 'REPLACE' && !existingChild) {
          const newEl = renderVNode(childPatch.newVNode);
          realNode.appendChild(newEl);
          continue;
      }

      patch(realNode, existingChild, childPatch, i);
  }
  }

  return realNode;
}
