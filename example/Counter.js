// Example of state management and element updates

import { Component } from '../framework/Component.js';
import store from '../framework/State.js';
import { createVNode } from '../framework/virtualDom.js';

export class Counter extends Component {
    constructor() {
        super();
        // Subscribe to global state changes and re-render this component
        this.unsubscribe = store.subscribe(() => this.update());
    }

    increment() {
        const state = store.getState();
        store.setState({ count: (state.count || 0) + 1 });
    }

    render() {
        const state = store.getState();
        const count = state.count || 0;
        return createVNode({
            tagName: 'div',
            attributes: { id: 'counter-root', 'data-demo': 'counter' },
            styles: { 
                border: '2px solid #4caf50',
                padding: '16px',
                background: '#e8f5e9',
                borderRadius: '8px',
                marginTop: '8px' },
            children: [
                `Count: ${count}`,
                {
                    tagName: 'button',
                    attributes: { id: 'increment-btn' },
                    styles: { marginLeft: '12px', background: '#4caf50', color: 'white', border: 'none', borderRadius: '4px', padding: '6px 12px' },
                    children: ['Increment'],
                    events: {
                        click: () => this.increment()
                    }
                }
            ]
        });
    }

    destroy() {
        if (this.unsubscribe) this.unsubscribe();
    }
}

export default { Counter };