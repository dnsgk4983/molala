import { useEffect, useState } from 'react';
import DialogClose from './DialogClose.jsx';

export default function DiaryDialog({ day, text, on_close, on_continue }) {
    const [visible_count, set_visible_count] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? Array.from(text).length : 0);
    const characters = Array.from(text);
    const fully_revealed = visible_count >= characters.length;

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        const started = performance.now();
        let frame;
        const reveal = (now) => {
            const count = Math.min(characters.length, Math.floor((now - started) / 34));
            set_visible_count((previous) => Math.max(previous, count));
            if (count < characters.length) {
                frame = requestAnimationFrame(reveal);
            }
        };

        frame = requestAnimationFrame(reveal);
        return () => cancelAnimationFrame(frame);
    }, [characters.length]);

    return (
        <div className="chat_page__diary_overlay ui_dialog_backdrop">
            <section
                className="chat_page__diary_panel ui_dialog_panel"
                role="dialog"
                aria-modal="true"
                aria-labelledby="diary_title"
                onKeyDown={(event) => {
                    if (event.key === 'Escape') {
                        event.stopPropagation();
                        on_close();
                    }
                }}
            >
                <DialogClose on_close={on_close} />
                <span className="chat_page__diary_date">1월 {day + 2}일 · DAY {day}</span>
                <h2 id="diary_title">오늘의 일기</h2>
                <p className="chat_page__diary_text" tabIndex={0} onClick={() => set_visible_count(characters.length)} onKeyDown={(event) => {
                    if (event.key !== 'Enter' && event.key !== ' ') return;
                    event.preventDefault();
                    set_visible_count(characters.length);
                }}>
                    {characters.slice(0, visible_count).join('')}
                    <span className="chat_page__diary_unrevealed">{characters.slice(visible_count).join('')}</span>
                </p>
                <div className="ui_dialog_actions">
                    <button className="ui_button ui_button_primary chat_page__diary_next" type="button" disabled={!fully_revealed} onClick={on_continue}>
                        <span>
                            DAY {day + 1} 시작하기
                            <svg viewBox="0 0 20 20" aria-hidden="true" fill="none">
                                <path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </span>
                    </button>
                </div>
            </section>
        </div>
    );
}
