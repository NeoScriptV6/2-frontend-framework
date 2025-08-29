// Example of state management and element updates

import { Component } from "../framework/Component.js";
import { createVNode } from "../framework/virtualDom.js";

export default class PerformanceTest extends Component {
    constructor(props) {
        super(props);
        this.state = {
            message: "Hello from the Component!",
            count: 100,
        };
    }

    initiateUpdate() { }

    debug() {
        debugger;
        return false;
    }

    render() {
        return createVNode({
            tagName: "div",
            styles: {
                padding: "16px",
                border: "2px solid #ccc",
                borderRadius: "8px",
                width: "9999em",
            },
            children: [
                createVNode({
                    tagName: "h1",
                    attributes: { className: "app", id: "app-root", "data-demo": "app" },
                    children: [`Performance: using ${this.state.count} elements`],
                }),
                new SimpleRecurse({ count: this.state.count })
            ],
        });
    }

    componentDidMount() {
        console.log("App component mounted");
    }
}

class SimpleRecurse extends Component {
    constructor(props) {
        super(props);
        this.state = {
            count: props.count,
        };
    }

    increment = () => {
        this.setState({ count: this.state.count + 1 });
    }

    decrement = () => {
        this.setState({ count: this.state.count - 1 });
    }

    color(offset) {
        let rnd = (Math.sin(this.state.count / 10 + offset * Math.PI) + 1) / 2;
        return (rnd / 5 + 0.5) * 255;
    }

    render() {
        if (this.state.count <= 0) {
            return createVNode({
                tagName: "h2",
                attributes: {},
                styles: {
                    color: "#500",
                    borderRadius: "8px",
                    border: "1px solid #0004",
                    padding: "1em",
                    margin: "1em",
                },
                children: ["This is the end"],
            });
        }
        return createVNode({
            tagName: "div",
            attributes: {},
            styles: {
                background: `rgb(${this.color(0)}, ${this.color(0.666)}, ${this.color(1.333)})`,
                border: "1px solid #0004",
                padding: "0.1em",
                margin: "0.1em",
            },
            children: [
                createVNode({
                    tagName: "button",
                    children: ["remove node"],
                    events: { click: this.decrement },
                }),
                createVNode({
                    tagName: "button",
                    children: ["add node"],
                    events: { click: this.increment },
                }),
                createVNode({
                    tagName: "p",
                    attributes: {},
                    styles: {
                        color: "#000",
                        margin: "0.2em",
                    },
                    children: [`items left: ${this.state.count}`],
                }),
                new SimpleRecurse({ count: this.state.count - 1 })
            ],
        });
        // return new self.props = count
    }
}