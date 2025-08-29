import { Component } from '../framework/Component.js';
import { createVNode } from '../framework/virtualDom.js';
import { addEvent, delegateEvents } from '../framework/domFunctions.js';

export class ButtonDemos extends Component {
    constructor(props) {
        super(props);
        this.state = { 
            delegatedInfo: null,
            propagationInfo: null
        };
    }

    render() {
        const buttonStyle = {
            background: '#9c27b0',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            padding: '6px 12px',
            marginRight: '8px',
            cursor: 'pointer'
        };

        const redButtonStyle = {
            background: '#f44336',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            padding: '6px 12px',
            marginRight: '8px',
            cursor: 'pointer'
        };

        return createVNode({
            tagName: 'div',
            styles: { padding: '16px', border: '2px solid #ccc', borderRadius: '8px' },
            children: [
                // Delegation Demo
                createVNode({
                    tagName: 'div',
                    attributes: { id: 'delegation-demo' },
                    styles: {
                        border: '2px solid #9c27b0',
                        padding: '16px',
                        background: '#f3e5f5',
                        borderRadius: '8px',
                        marginBottom: '8px'
                    },
                    children: [
                        createVNode({ tagName: 'h2', children: ['Event Delegation Demo'] }),
                        ...['1','2','3'].map(num =>
                            createVNode({
                                tagName: 'button',
                                styles: buttonStyle,
                                attributes: { class: 'delegated-btn' },
                                children: [`Delegated Button ${num}`]
                            })
                        ),
                        createVNode({ 
                            tagName: 'p',
                            attributes: { id: 'delegated-info' },
                            children: [this.state.delegatedInfo || 'Click a delegated button!']
                        })
                    ]
                }),

                // Stop Propagation Demo
                createVNode({
                    tagName: 'div',
                    attributes: { id: 'propagation-demo' },
                    styles: {
                        border: '2px solid #f44336',
                        padding: '16px',
                        background: '#ffebee',
                        borderRadius: '8px'
                    },
                    children: [
                        createVNode({ tagName: 'h2', children: ['Stop Propagation Demo'] }),
                        createVNode({
                            tagName: 'button',
                            attributes: { id: 'outer-btn' },
                            styles: redButtonStyle,
                            children: ['Outer Button']
                        }),
                        createVNode({
                            tagName: 'button',
                            attributes: { id: 'inner-btn' },
                            styles: redButtonStyle,
                            children: ['Inner Button (stops propagation)']
                        }),
                        createVNode({
                            tagName: 'p',
                            attributes: { id: 'propagation-info' },
                            children: [this.state.propagationInfo || 'Click a propagation button!']
                        })
                    ]
                })
            ]
        });
    }

    componentDidMount() {
        const delegationContainer = this.base.querySelector('#delegation-demo');
        delegateEvents(delegationContainer, 'click', '.delegated-btn', (event) => {
            const info = `Delegated clicked: ${event.target.textContent}, classes: ${event.target.className}`;
            this.setState({ delegatedInfo: info });
        });

        const outerBtn = this.base.querySelector('#outer-btn');
        const innerBtn = this.base.querySelector('#inner-btn');

        addEvent(outerBtn, 'click', () => {
            const info = 'Outer button clicked (bubbled)';
            this.setState({ propagationInfo: info });
        });

        addEvent(innerBtn, 'click', () => {
            const info = 'Inner button clicked (stopped propagation)';
            this.setState({ propagationInfo: info });
        }, { stopPropagation: true });
    }
}

export default { ButtonDemos };
