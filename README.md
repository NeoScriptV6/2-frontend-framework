# Custom JavaScript Framework Documentation

A lightweight JavaScript framework for building SPA (Single Page Applications) with a virtual DOM, reusable components, state management, and routing.

---

## Table of Contents

1. [Introduction](#introduction)
2. [Architecture & Design Principles](#architecture--design-principles)
3. [Installation](#installation)
4. [Getting Started](#getting-started)
5. [Components](#components)
6. [Virtual DOM](#virtual-dom)
7. [State Management](#state-management)
8. [Routing](#routing)
9. [Event Handling](#event-handling)
10. [Example Application](#example-application)

---

## Introduction

This framework provides a minimalistic SPA architecture:

* **Component-based architecture** similar to React.
* **Virtual DOM diffing and patching** for efficient DOM updates.
* **State management** with subscriptions and persistence.
* **Routing** for client-side navigation without page reloads.
* **DOM utilities** for event handling, forms, and element creation.

It is designed to be small, understandable, and flexible.

---

## Architecture & Design Principles

The framework is built around a few core ideas:

1. **Components**: Encapsulate state, lifecycle methods, and rendering logic.
2. **Virtual DOM**: Abstract representation of the DOM used for diffing and efficient updates.
3. **Diffing and Patching**: Compare virtual DOM nodes and update only the changed parts.
4. **Global State Management**: Central store to share state across components with subscriptions.
5. **Routing**: Map URLs to components, allowing SPA navigation.
6. **Event Delegation & Utility Functions**: Simplifies DOM manipulation and event handling.

---

## Installation

This framework does not require NPM or external libraries. Just include your framework files:

```
/framework/
├── Component.js
├── diff.js
├── domFunctions.js
├── patch.js
├── Router.js
├── State.js
├── virtualDom.js
```

Then import in your application files:

```js
import { Component } from './framework/Component.js';
import { createVNode } from './framework/virtualDom.js';
import { addEvent } from './framework/domFunctions.js';
import { Router } from './framework/Router.js';
import store from './framework/State.js';
```

---

## Getting Started

### Step 1: Create a Root Container

```js
const root = document.createElement('div');
root.id = 'root';
document.body.appendChild(root);
```

### Step 2: Create a Component

```js
class MyComponent extends Component {
    constructor() {
        super();
        this.state = { count: 0 };
    }

    increment() {
        this.setState({ count: this.state.count + 1 });
    }

    render() {
        return createVNode({
            tagName: 'div',
            children: [
                `Count: ${this.state.count}`,
                createVNode({
                    tagName: 'button',
                    children: ['Increment'],
                    events: { click: () => this.increment() }
                })
            ]
        });
    }
}
```

### Step 3: Mount Component

```js
const myComp = new MyComponent();
myComp.mount(root);
```

---

## Components

Components are the core building blocks:

```js
class Component {
    constructor(props = {}) { /*...*/ }
    setState(newState) { /*...*/ }
    mount(parentNode) { /*...*/ }
    update() { /*...*/ }
    unmount() { /*...*/ }
    render() { return null; }
}
```

### Lifecycle Methods

* **componentDidMount**: Called after the component is mounted.
* **componentDidUpdate**: Called after state changes and DOM is patched.
* **componentWillUnmount**: Cleanup before the component is removed.

---

## Virtual DOM

Virtual DOM nodes are plain JS objects:

```js
{
    tagName: 'div',
    attributes: { id: 'my-div' },
    styles: { color: 'red' },
    events: { click: () => console.log('clicked') },
    children: ['Hello World']
}
```

### Creating a Virtual Node

```js
import { createVNode } from './framework/virtualDom.js';

const vNode = createVNode({
    tagName: 'button',
    children: ['Click me'],
    styles: { padding: '10px' },
    events: { click: () => alert('Clicked') }
});
```

### Rendering to DOM

```js
import { renderVNode } from './framework/virtualDom.js';

const realNode = renderVNode(vNode);
document.body.appendChild(realNode);
```

---

## State Management

A global state store:

```js
import store from './framework/State.js';

// Update state
store.setState({ currentRoute: '/home' });

// Subscribe to changes
const unsubscribe = store.subscribe(state => console.log(state));
```

* Persistent in `localStorage`.
* Allows components to react to shared state.

---

## Routing

Simple SPA routing:

```js
import { Router } from './framework/Router.js';
import { App } from './App.js';
import { Counter } from './Counter.js';

const routes = {
    '/': App,
    '/counter': Counter
};

const router = new Router(routes, 'root');
router.start();

// Navigate programmatically
router.navigate('/counter');
```

* Uses browser history API.
* Updates components without reloading the page.
* Works with the global state (`currentRoute`) automatically.

---

## Event Handling

Utility functions for DOM events:

```js
import { addEvent, delegateEvents } from './framework/domFunctions.js';

addEvent(button, 'click', () => console.log('Clicked'), { preventDefault: true });

delegateEvents(parent, 'click', 'button', (event) => console.log(event.target));
```

* Supports `preventDefault` and `stopPropagation`.
* Supports delegated events.

---

## Example Application

The framework comes with a fully working demo illustrating all its features:

- **Navbar:** Top navigation with buttons for all pages.
- **Routing:** Client-side routing for `Home`, `Counter`, `Update UI`, `Form`, and `Button Demos`.
- **Components:** Interactive components demonstrating state updates and lifecycle hooks.
- **Counter Example:** Shows reactive state updates.
- **Form Example:** Demonstrates form submission and controlled inputs.
- **Button Demos:** Illustrates event handling and dynamic updates.
- **Global State:** Shows how components react to shared application state.

### Running the Example

1. **Clone the repository**:

```bash
git clone <repository_url>
cd <repository_folder>
npm install
npm run dev
```

2. **install the dependencies**

```bash
npm install
```

3. **Run the application**

```bash
npm run dev
```

4. **Visit the URL provided by the dev server.**


---

This documentation serves as a complete reference for building applications with this framework.
