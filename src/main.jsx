
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './assets/scss/main.scss';

const game_root = document.getElementById('root');

const focus_control_selector = 'button, a[href], [tabindex], summary';
const form_control_selector = 'input, textarea, select, label, [contenteditable]:not([contenteditable="false"])';

document.documentElement.dataset.input_mode = 'pointer';
game_root.dataset.input_mode = 'pointer';

document.addEventListener('pointerdown', () => {
    document.documentElement.dataset.input_mode = 'pointer';
    game_root.dataset.input_mode = 'pointer';
}, true);

document.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
        document.documentElement.dataset.input_mode = 'keyboard';
        game_root.dataset.input_mode = 'keyboard';
    }
}, true);

function get_pointer_control(event) {
    const target = event.target instanceof Element ? event.target : null;

    if (!target || target.closest(form_control_selector)) {
        return null;
    }

    return target.closest(focus_control_selector);
}

document.addEventListener('mousedown', (event) => {
    if (event.button === 0 && get_pointer_control(event)) {
        // Only block the browser's mouse focus; pointer gestures and click stay intact.
        event.preventDefault();
    }
}, true);

document.addEventListener('click', (event) => {
    if (event.detail === 0 || document.documentElement.dataset.input_mode !== 'pointer') {
        return;
    }

    const control = get_pointer_control(event);

    if (control instanceof HTMLElement && control === document.activeElement) {
        control.blur();
    }
}, true);

ReactDOM.createRoot(game_root).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
