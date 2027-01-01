const form = document.querySelector('form');
const error = form.querySelector('[role="alert"]');
const button = form.querySelector('button');
form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    button.disabled = true;
    error.hidden = true;
    try {
        const body = new URLSearchParams(new FormData(form));
        form.reset();
        const response = await fetch('https://molala-admin.pastelbridge.workers.dev/MolalaAdmin', {
            method: 'POST', body, redirect: 'error', credentials: 'omit', cache: 'no-store'
        });
        if (!response.ok) {
            if (response.status === 401) return showError('로그인 번호를 확인해 주세요.');
            throw Error();
        }
        const { script, count, history } = await response.json();
        const root = document.getElementById('root');
        root.dataset.visitors = count;
        root.dataset.history = JSON.stringify(history ?? []);
        const url = URL.createObjectURL(new Blob([script], { type: 'text/javascript' }));
        try {
            await import(url);
        } finally {
            URL.revokeObjectURL(url);
        }
    } catch {
        showError('잠시 후 다시 시도해 주세요.');
    } finally {
        button.disabled = false;
    }
});
function showError(message) {
    error.textContent = message;
    error.hidden = false;
}