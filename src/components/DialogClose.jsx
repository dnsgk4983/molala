export default function DialogClose({ on_close, disabled = false, button_ref }) {
    return (
        <button className="ui_dialog_close" type="button" ref={button_ref} aria-label="닫기" disabled={disabled} onClick={on_close}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" />
            </svg>
        </button>
    );
}
