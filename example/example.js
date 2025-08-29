//Please add comments guys :D
import { createVNode } from '../framework/virtualDom.js';
import { addEvent } from '../framework/domFunctions.js';
import { Router } from '../framework/Router.js';
import { Component } from '../framework/Component.js';
import { Counter } from './Counter.js';
import { UpdateUIExample } from './UpdateUIExample.js';
import { FormExample } from './FormExample.js';
import { App } from './App.js';
import { ButtonDemos } from './ButtonDemos.js';
import { HttpDemo } from './HttpDemo.js';
import { Dashboard } from './Dashboard.js';
import PerformanceTest from './PerformanceTest.js';

import store from '../framework/State.js';

export class DemoApp extends Component {
   constructor() {
        super();
        this.unsubscribe = store.subscribe(() => this.update());
    }

    render() {
        const links = [
            { label: 'Home', path: '/' },
            { label: 'Update', path: '/update' },
            { label: 'Buttons', path: '/button-demos' },
            { label: 'Counter', path: '/counter' },
            { label: 'Form', path: '/form' },
            { label: 'HTTP Demo', path: '/http-demo' },
            { label: 'Dashboard', path: '/dashboard' },
            { label: 'Performance', path: '/performance' }
            
        ];

        const navbarButtons = links.map(link =>
            createVNode({
                tagName: 'button',
                children: [link.label],
                attributes: { 'data-path': link.path },
                styles: {
                    padding: '6px 12px',
                    cursor: 'pointer',
                    border: 'none',
                    borderRadius: '4px',
                    background: '#004aeaff',
                    color: 'white'
                }
            })
        );

        return createVNode({
            tagName: 'div',
            styles: { fontFamily: 'Arial, sans-serif', padding: '16px' },
            children: [
                // Navbar
                createVNode({
                    tagName: 'nav',
                    styles: {
                        display: 'flex',
                        gap: '8px',
                        padding: '8px 16px',
                        background: '#fff',
                        borderBottom: '1px solid #ccc',
                        position: 'fixed', 
                        top: '0',
                        right: '0',
                        zIndex: 1000 
                    },
                    children: navbarButtons
                }),
                createVNode({ tagName: 'div', attributes: { id: 'app-router' } })
            ]
        });
    }

    componentDidMount() {
        const routes = {
            '/': App,
            '/counter': Counter,
            '/update': UpdateUIExample,
            '/form': FormExample,
            '/button-demos': ButtonDemos,
            '/http-demo': HttpDemo,
            '/dashboard': Dashboard,
            '/performance': PerformanceTest 
        };
        function getCounterState(){
            return store.getState().count;
        }

        this.router = new Router(routes, 'root');
        this.router.start();

        this.router = new Router(routes, 'root');
        this.router.start();

        this.base.querySelectorAll('nav button').forEach(btn => {
            addEvent(btn, 'click', () => {
                console.log(`counter state on mount: ${getCounterState()}`);

                const path = btn.getAttribute('data-path');
                this.router.navigate(path);
            });
        });
    
    }
}

// Mount DemoApp
const root = document.createElement('div');
root.id = 'root';
document.body.appendChild(root);

new DemoApp().mount(root);

const dashboard = new Dashboard();
dashboard.mount(document.getElementById('app')); 


// did it really cause problems??
// Creates a container div, mounts the component inside it, and appends to root.

// function mountComponent(ComponentClass) {
//     const container = document.createElement('div');
//     root.appendChild(container);
//     const instance = new ComponentClass();
//     instance.mount(container);
//     return instance;
// }


