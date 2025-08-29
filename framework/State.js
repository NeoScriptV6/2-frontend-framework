// StateStore class manages global application state with persistence and subscriptions
class StateStore {
  constructor() {
    // Load state from localStorage if available, otherwise start with an empty object
    this.state = JSON.parse(localStorage.getItem('appState')) || { currentRoute: '/' };
    this.listeners = [];
  }

  getState() {
    return this.state;
  }

  // Updates the state with new values, persists to localStorage, and notifies subscribers
  setState(newState) {
    this.state = { ...this.state, ...newState };
    localStorage.setItem('appState', JSON.stringify(this.state));
    this.listeners.forEach(fn => fn(this.state));
    console.log("application state updated!!!")
  }

  // Subscribe to state changes. Returns an unsubscribe function.
  subscribe(fn) {
    this.listeners.push(fn);
    return () => {
      this.listeners = this.listeners.filter(listener => listener !== fn);
    };
  }
}

// Create a single instance of StateStore to be used throughout the app
// a singleton, nice
const store = new StateStore();
export default store;