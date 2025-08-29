import { Counter } from './Counter.js';
import { FormExample } from './FormExample.js';
import { Component } from '../framework/Component.js';
import { ButtonDemos } from './ButtonDemos.js';

export class Dashboard extends Component {
    constructor(props) {
        super(props);
        this.counter = new Counter();
        this.form = new FormExample();
        this.buttonDemos = new ButtonDemos();
    }
    render() {
        return {
            tagName: 'div',
            children: [
                { tagName: 'h2', children: ['Dashboard'] },
                this.counter,
                this.form,
                this.buttonDemos
            ]
        };
    }
}