//Cool thing: it accepts null values too, just skips if empty
export function createElement({ tagName, attributes = {}, styles = {}, events = {}, children = [] }) {
    const element = document.createElement(tagName);

    Object.entries(attributes).forEach(([key, value]) => {
        element.setAttribute(key, value);
    });

    Object.entries(styles).forEach(([key, value]) => {
        element.style[key] = value;
    });

    Object.entries(events).forEach(([event, handler]) => {
        element.addEventListener(event, handler);
    });

    // Filter out null/undefined children before appending
    children.filter(Boolean).forEach(child => {
        if (typeof child === 'string') {
            element.appendChild(document.createTextNode(child));
        } else {
            element.appendChild(child);
        }
    });

    return element;
}

// Function to update a DOM elements, coz its needed

export function updateElement(element, { attributes = {}, styles = {}, events = {}, children = [] }) {

    Object.entries(attributes).forEach(([key, value]) => {
        element.setAttribute(key, value);
    });


    Object.entries(styles).forEach(([key, value]) => {
        element.style[key] = value;
    });

    Object.entries(events).forEach(([event, handler]) => {
        element.addEventListener(event, handler);
    });

    while (element.firstChild) {
        element.removeChild(element.firstChild);
    }
    children.filter(Boolean).forEach(child => {
        if (typeof child === 'string') {
            element.appendChild(document.createTextNode(child));
        } else {
            element.appendChild(child);
        }
    });
}

// Helper to add event listeners with preventDefault and stopPropagation options
export function addEvent(element, eventType, handler, options = {}) {
    element.addEventListener(eventType, function(event) {
        if (options.preventDefault) event.preventDefault();
        if (options.stopPropagation) event.stopPropagation();
        handler.call(this, event);
    });
}

// Delegated event handling: attach a listener to parent, dispatch to children
export function delegateEvents(parent, eventType, selector, handler) {
    parent.addEventListener(eventType, function(event) {
        let target = event.target;
        // Traverse up from the event target to find a matching selector
        while (target && target !== parent) {
            if (target.matches && target.matches(selector)) {
                handler.call(target, event);
                break;
            }
            target = target.parentNode;
        }
    });
}


export function setupFormSubmission(form, callback) {
    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent page reload
        const formData = new FormData(form);
        callback(Object.fromEntries(formData.entries())); 
    });
}



export default { createElement, updateElement, setupFormSubmission, addEvent, delegateEvents };