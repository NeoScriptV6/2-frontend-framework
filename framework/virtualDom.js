import { createElement } from './domFunctions.js';
import { Component } from './Component.js';

// Function to create virtual DOM nodes

export function createVNode({ tagName, attributes = {}, styles = {}, events = {}, children = [] }) {

  const normalizedChildren = Array.isArray(children) ? children : [children];
  return {
    tagName,
    attributes,
    styles,
    events,
    children: normalizedChildren
  };
}
// Render a virtual DOM node to a real DOM element
export function renderVNode(vNode) {
    if (vNode instanceof Node) return vNode;

    
    if (vNode instanceof Component) {
        // If not mounted, mount to a temporary container
        if (!vNode.base) {
            const temp = document.createElement('div');
            vNode.mount(temp);
        }
        return vNode.base;
    }

    if (typeof vNode === 'string') {
        return document.createTextNode(vNode);
    }

    const children = (vNode.children || []).filter(Boolean).map(renderVNode);

    return createElement({
        tagName: vNode.tagName,
        attributes: vNode.attributes,
        styles: vNode.styles,
        events: vNode.events,
        children
    });
}



// Virtual DOM node structure example