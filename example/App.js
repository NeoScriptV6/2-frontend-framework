import { Component } from '../framework/Component.js';

export class App extends Component {
    constructor(props) {
        super(props);
        this.state = {
            message: 'Hello from the Component!'
        };
    }

    initiateUpdate() {}

    render() {
        return {
            tagName: 'div',
            attributes: { className: 'app', id: 'app-root', 'data-demo': 'app' },
            styles: {
                border: '2px solid #ffeb3b', 
                padding: '16px',
                background: '#fffde7',      
                borderRadius: '8px',
                marginTop: '8px'
            },
            children: [
                `Component says: ${this.state.message}`,
                {
                    tagName: 'button',
                    attributes: { id: 'change-message-btn' },
                    styles: {
                        marginLeft: '12px',
                        background: '#ffeb3b',
                        color: '#333',
                        border: 'none',
                        borderRadius: '4px',
                        padding: '6px 12px'
                    },
                    children: ['Change Message'],
                    events: {
                        click: () => this.setState({ message: 'Message Changed!' })
                    }
                }
            ]
        };
    }

    componentDidMount() {
        console.log('App component mounted');
    }
}

export default { App };