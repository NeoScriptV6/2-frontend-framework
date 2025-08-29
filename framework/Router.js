import store from './State.js';

export class Router {
    constructor(routes, rootId = 'root', base = '/') {
        this.routes = routes;
        this.root = document.getElementById(rootId);
        this.currentComponent = null;
        this.base = base.endsWith('/') ? base.slice(0, -1) : base;

        // Listen to hash changes
        window.addEventListener('hashchange', () => this.renderRoute());
    }

    

    navigate(path) {
        // Use hash-based navigation
        let hash = path;
        if (!hash.startsWith('/')) hash = '/' + hash;
        window.location.hash = hash;
        this.renderRoute(hash);
    }

    renderRoute(path) {
        const routePath = this.normalizeRoute(path || this.getPath());
        const ComponentClass = this.routes[routePath] || this.routes['/'];
        if (!ComponentClass) return;

        store.setState({ currentRoute: routePath });

        if (this.currentComponent && typeof this.currentComponent.destroy === 'function') {
            this.currentComponent.destroy();
        }

        this.root.innerHTML = '';
        this.currentComponent = new ComponentClass();
        this.currentComponent.mount(this.root);
    }

    normalizeRoute(path) {
        // For hash-based routing, remove leading # and normalize
        let route = path;
        if (route.startsWith('#')) route = route.slice(1);
        if (!route.startsWith('/')) route = '/' + route;
        if (route.length > 1 && route.endsWith('/')) {
            route = route.slice(0, -1);
        }
        return route;
    }


    
    getPath() {
        // Get current hash route
        let hash = window.location.hash;
        return this.normalizeRoute(hash);
    }

    start() {
        const initialRoute = store.getState().currentRoute || this.getPath() || '/';
        this.renderRoute(initialRoute);
    }
}

export default { Router };
