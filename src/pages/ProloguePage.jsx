import { script_v11 } from '../data/script_v1_1.js';
import { useEffect, useRef, useState } from 'react';
import PhoneStatusBar from '../components/PhoneStatusBar.jsx';
import profile_sunfish from '../assets/images/profile_sunfish.png';
import { knight_memo_title } from '../data/knight_memo.js';

const { memo: knight_memo_lines, thoughts: inner_thoughts } = script_v11;
export default function ProloguePage({ on_complete }) {
    const [memo_count, set_memo_count] = useState(0);
    const [thought_count, set_thought_count] = useState(0);
    const [notification_visible, set_notification_visible] = useState(false);

    const [read_ready, set_read_ready] = useState(false);
    const sheet_ref = useRef(null);
    const thought_time = useRef(0);

    useEffect(() => {
        if (memo_count < knight_memo_lines.length) {
            const timer = window.setTimeout(() => {
                set_memo_count((previous) => previous + 1);
            }, 760);

            return () => window.clearTimeout(timer);
        }

        // The last line has a 480ms entrance; allow 600ms of reading time.
        const timer = window.setTimeout(() => set_read_ready(true), 1080);
        return () => window.clearTimeout(timer);
    }, [memo_count]);

    useEffect(() => {
        const sheet = sheet_ref.current;
        const revealed_line = Array.from(sheet?.querySelectorAll('[data-revealed="true"]') || []).at(-1);
        if (!revealed_line) {
            return;
        }

        const visible_bottom = sheet.getBoundingClientRect().top + sheet.clientTop + sheet.clientHeight;
        const reading_gap = Math.max(8, parseFloat(window.getComputedStyle(sheet).paddingBottom) || 0);
        const overflow = revealed_line.getBoundingClientRect().bottom + reading_gap - visible_bottom;
        if (overflow > 0) {
            sheet.scrollTo({
                top: sheet.scrollTop + Math.ceil(overflow),
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
            });
        }
    }, [memo_count]);

    const advance_thought = () => {
        if (notification_visible || thought_count === 0 || performance.now() - thought_time.current < 450) {
            return;
        }

        thought_time.current = performance.now();
        if (thought_count < inner_thoughts.length) {
            set_thought_count((previous) => previous + 1);
            return;
        }

        set_notification_visible(true);
    };

    return (
        <section className="prologue_page prologue_page--full_memo">
            <div className="prologue_page__full_memo">
                <PhoneStatusBar date_label="1월 3일 · DAY 1" />
                <div className="prologue_page__memo_heading">메모</div>
                <div className="prologue_page__memo_sheet" ref={sheet_ref}>
                    <h2 className="prologue_page__memo_title">{knight_memo_title}</h2>
                    {knight_memo_lines.map((line, index) => (
                        <p
                            className="prologue_page__memo_line"
                            data-revealed={index < memo_count}
                            aria-hidden={index >= memo_count}
                            key={line}
                        >{line}</p>
                    ))}
                </div>
                <footer className="prologue_page__actions">
                    <button
                        className="prologue_page__read_complete"
                        type="button"
                        disabled={!read_ready || thought_count > 0}
                        onClick={() => {
                            thought_time.current = performance.now();
                            set_thought_count(1);
                        }}>메모 읽기 완료</button>
                </footer>
            </div>
            {thought_count > 0 && !notification_visible && (
                <div
                    className="prologue_page__thought_overlay"
                    aria-live="polite"
                >
                    <div className="prologue_page__thought_backdrop" aria-hidden="true" />
                    <button
                        className="prologue_page__thought_dialog"
                        type="button"
                        onClick={(event) => {
                            event.stopPropagation();
                            advance_thought();
                        }}
                        aria-label="다음 독백 보기"
                        key={thought_count}
                    >
                        <p className="prologue_page__thought_text">
                            ({inner_thoughts[thought_count - 1].replace(/ (?=메모장이|무슨 설정집|대체 뭐 하는)/u, '\n')})
                        </p>
                        <span className="prologue_page__thought_hint" aria-hidden="true">⌄</span>
                    </button>
                </div>
            )}
            {notification_visible && (
                <>
                    <button
                        type="button"
                        className="prologue_page__notification"
                        onClick={on_complete}
                        aria-label="모라라 공주님의 메시지 확인하기"
                    >
                        <img src={profile_sunfish} alt="" />
                        <span className="prologue_page__notification_copy">
                            <span className="prologue_page__notification_heading">
                                <strong>모라라 공주님♡</strong>
                                <span>지금</span>
                            </span>
                            <span className="prologue_page__notification_message">
                                단장아아앙!! 어디야? 연락이 안 돼서 걱정했잖아!
                            </span>
                        </span>
                    </button>
                </>
            )}
        </section>
    );
}
