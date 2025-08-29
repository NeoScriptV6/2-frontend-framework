// Virtuial DOM diffing function
export function diff(oldVNode, newVNode) {
  if (oldVNode === newVNode) return null;

  // Handle text nodes
  if (typeof oldVNode === 'string' || typeof oldVNode === 'number') {
    if (typeof newVNode === 'string' || typeof newVNode === 'number') {
      return oldVNode !== newVNode ? { type: 'TEXT', text: newVNode } : null;
    }
    return { type: 'REPLACE', newVNode };
  }
  if (typeof newVNode === 'string' || typeof newVNode === 'number') {
    return { type: 'TEXT', text: newVNode };
  }

  // If node types differ then replace whole node
  if (oldVNode.tagName !== newVNode.tagName) {
    return { type: 'REPLACE', newVNode };
  }

  // Otherwise UPDATE
  const patch = { type: 'UPDATE', attributes: {}, styles: {}, events: {}, children: [] };

  // Attributes
  if (newVNode.attributes) {
    for (const key in newVNode.attributes) {
      if (!oldVNode.attributes || newVNode.attributes[key] !== oldVNode.attributes[key]) {
        patch.attributes[key] = newVNode.attributes[key];
      }
    }
  }
  if (oldVNode.attributes) {
    for (const key in oldVNode.attributes) {
      if (!newVNode.attributes || !(key in newVNode.attributes)) {
        patch.attributes[key] = null;
      }
    }
  }

  // Styles
  if (newVNode.styles) {
    for (const key in newVNode.styles) {
      if (!oldVNode.styles || newVNode.styles[key] !== oldVNode.styles[key]) {
        patch.styles[key] = newVNode.styles[key];
      }
    }
  }
  if (oldVNode.styles) {
    for (const key in oldVNode.styles) {
      if (!newVNode.styles || !(key in newVNode.styles)) {
        patch.styles[key] = null;
      }
    }
  }

  // Events
  if (newVNode.events) {
    for (const key in newVNode.events) {
      if (!oldVNode.events || newVNode.events[key] !== oldVNode.events[key]) {
        patch.events[key] = newVNode.events[key];
      }
    }
  }
  if (oldVNode.events) {
    for (const key in oldVNode.events) {
      if (!newVNode.events || !(key in newVNode.events)) {
        patch.events[key] = null;
      }
    }
  }

  const oldChildren = (oldVNode.children || []).filter(Boolean);
  const newChildren = (newVNode.children || []).filter(Boolean);
  const maxLen = Math.max(oldChildren.length, newChildren.length);

  for (let i = 0; i < maxLen; i++) {
    if (newChildren[i] === undefined) {
      patch.children[i] = { type: 'REMOVE' };
    } else if (oldChildren[i] === undefined) {
      patch.children[i] = { type: 'REPLACE', newVNode: newChildren[i] };
    } else {
      patch.children[i] = diff(oldChildren[i], newChildren[i]);
    }
  }

  return patch;
}
