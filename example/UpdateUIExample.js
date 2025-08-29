// Example of state management and element updates

import { Component } from '../framework/Component.js';
import store from '../framework/State.js';
import { createVNode } from '../framework/virtualDom.js';

export class UpdateUIExample extends Component {
    constructor() {
        super();
        // Subscribe to global state changes and re-render this component
        this.unsubscribe = store.subscribe(() => this.update());
    }

    handleButtonClick() {
        // Update global state with new message and color
        store.setState({ 
            message: 'Button clicked!', 
            color: 'blue' 
        });
    }

    render() {
        const state = store.getState();
        const message = state.message || 'Click the button!';
        const color = state.color || 'black';

        return createVNode({
            tagName: 'div',
            attributes: { id: 'update-ui-root', 'data-demo': 'update-ui' },
            styles: { border: '2px solid #2196f3', padding: '16px', background: '#e3f2fd', borderRadius: '8px', marginTop: '8px' },
            children: [
                {
                    tagName: 'p',
                    attributes: { style: `color: ${color}` },
                    children: [message]
                },
                {
                    tagName: 'button',
                    attributes: { id: 'update-btn' },
                    styles: { background: '#2196f3', color: 'white', border: 'none', borderRadius: '4px', padding: '6px 12px' },
                    children: ['Click me'],
                    events: {
                        click: () => this.handleButtonClick()
                    }
                }
            ]
        });
    }

    destroy() {
        if (this.unsubscribe) this.unsubscribe();
    }
}

export default { UpdateUIExample };