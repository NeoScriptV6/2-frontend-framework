import { Component } from '../framework/Component.js';
import { http } from '../framework/http.js';

export class HttpDemo extends Component {
    constructor() {
        super();
        this.state = {
            data: null,
            loading: false,
            error: null
        };
    }

    async fetchData() {
        this.setState({ loading: true, error: null });
        try {
            // Example: public API
            const data = await http.get('https://jsonplaceholder.typicode.com/todos/1');
            this.setState({ data, loading: false });
        } catch (error) {
            this.setState({ error: error.message, loading: false });
        }
    }

    render() {
        const { data, loading, error } = this.state;
        return {
            tagName: 'div',
            children: [
                { tagName: 'h2', children: ['HTTP Request Demo'] },
                { tagName: 'button', attributes: { id: 'fetch-btn' }, children: ['Fetch Data'], events: {
                    click: () => this.fetchData()
                }},
                loading ? { tagName: 'div', children: ['Loading...'] } : null,
                error ? { tagName: 'div', children: [`Error: ${error}`] } : null,
                data ? { tagName: 'pre', children: [JSON.stringify(data, null, 2)] } : null
            ]
        };
    }
}

export default { HttpDemo };
