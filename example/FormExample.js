import { Component } from '../framework/Component.js';
import store from '../framework/State.js';
import { createVNode } from '../framework/virtualDom.js';

export class FormExample extends Component {
    constructor() {
        super();
        this.unsubscribe = store.subscribe(() => this.update());
    }

    handleInput(e) {
        store.setState({ formValue: e.target.value });
    }

    handleSubmit(e) {
        store.setState({ submittedValue: store.getState().formValue });
    }

    render() {
        const state = store.getState();
        // Enhanced demo: preventDefault and stopPropagation
        return createVNode({
            tagName: 'div',
            attributes: { id: 'form-root', 'data-demo': 'form' },
            styles: { 
                border: '2px solid #ff9800',
                padding: '16px',
                background: '#fff3e0',
                borderRadius: '8px',
                marginTop: '8px' },
            children: [
                { tagName: 'h2', children: ['Form Demo: Prevent Default'] },
                {
                    tagName: 'form',
                    events: {
                        submit: (e) => {
                            e.preventDefault();
                            this.handleSubmit(e);
                            alert('Form submitted, but page did NOT reload!');
                        }
                    },
                    attributes: { id: 'prevent-form' },
                    children: [
                        {
                            tagName: 'input',
                            attributes: {
                                type: 'text',
                                value: state.formValue || '',
                                placeholder: 'Type something...'
                            },
                            events: {
                                input: (e) => this.handleInput(e)
                            }
                        },
                        {
                            tagName: 'button',
                            attributes: { type: 'submit' },
                            styles: { 
                                background: '#ff9800',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                padding: '6px 12px',
                                marginLeft: '8px' },
                            children: ['Submit (should NOT reload)']
                        }
                    ]
                },
                state.submittedValue
                    ? { tagName: 'div', styles: { marginTop: '10px', color: '#e65100' }, children: [`Submitted: ${state.submittedValue}`] }
                    : null
            ]
        });
    }

    destroy() {
        if (this.unsubscribe) this.unsubscribe();
    }
}

export default { FormExample };