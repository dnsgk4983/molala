
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './assets/scss/main.scss';

const game_root = document.getElementById('root');

game_root.dataset.input_mode = 'pointer';
game_root.addEventListener('pointerdown', () => {
    game_root.dataset.input_mode = 'pointer';
}, true);
game_root.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
        game_root.dataset.input_mode = 'keyboard';
    }
}, true);

game_root.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const control = target?.closest('button, a[href], [tabindex]');
    if (game_root.dataset.input_mode === 'pointer' && event.detail > 0 &&
        control instanceof HTMLElement && control === document.activeElement &&
        !control.matches('textarea, input, select, [contenteditable="true"]')) {
        control.blur();
    }
}, true);

ReactDOM.createRoot(game_root).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
