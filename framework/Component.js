import { renderVNode } from './virtualDom.js';
import { diff } from './diff.js';
import { patch } from './patch.js';

export class Component {
    constructor(props = {}) {
        this.props = props;
        this.state = {};
        this.base = null;       
        this.oldVNode = null;   
        this.parentNode = null;  
        this._eventHandlers = []; // Store events for cleanup
        this._childComponents = []; // Store child component instances
    }

  
    setState(newState) {
        this.state = { ...this.state, ...newState };
        this.update();
    }

    _renderBaseElement() {
        const vNode = this.render();
        const realNode = renderVNode(vNode);
        this.base = realNode;
        this.oldVNode = vNode;
        return realNode;
    }

    ensureParentNodeAvailable() {
        if (!this.parentNode) {
            console.error("Parent node missing during update attempt.");
            return false;
        }
        return true;
    }

    // Mount component to a parent node
    mount(parentNode) {
        this.parentNode = parentNode;
        const realNode = this._renderBaseElement();
        parentNode.appendChild(realNode);
        this.componentDidMount();
    }

    // Update component: diff and patch
    update() {
        if (!this.ensureParentNodeAvailable()) return;
        if (!this.base) return this.mount(this.parentNode);

        const newVNode = this.render();
        const patchObject = diff(this.oldVNode, newVNode);

        if (patchObject) {
            patch(this.base.parentNode, this.base, patchObject);
            this.oldVNode = newVNode;
        }

        this.componentDidUpdate();
    }

    // Unmount component: remove from DOM and cleanup
    unmount() {
        if (!this.base || !this.parentNode) return;

        this.componentWillUnmount();

        this._childComponents.forEach(child => {
            if (child.unmount) child.unmount();
        });
        this._childComponents = [];

        this.parentNode.removeChild(this.base);

        this._eventHandlers.forEach(({ element, type, handler }) => {
            element.removeEventListener(type, handler);
        });
        this._eventHandlers = [];

        this.base = null;
        this.oldVNode = null;
        this.parentNode = null;
    }

    addEvent(element, type, handler, options = {}) {
        const wrappedHandler = (event) => {
            if (options.preventDefault) event.preventDefault();
            if (options.stopPropagation) event.stopPropagation();
            handler.call(element, event);
        };
        element.addEventListener(type, wrappedHandler);
        this._eventHandlers.push({ element, type, handler: wrappedHandler });
    }


    registerChildComponent(childComponent) {
        this._childComponents.push(childComponent);
    }

    // Lifecycle hooks
    componentDidMount() {}
    componentDidUpdate() {}
    componentWillUnmount() {}

    render() {
        return null;
    }
}

export default { Component };
