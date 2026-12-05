
import { useEffect, useRef, useState } from 'react';
import DialogClose from './DialogClose.jsx';
import { ending_data } from '../data/ending_data.js';
import { read_result_code } from '../utils/result_share.js';

export default function ResultShareDialog({ code = '', on_close }) {
    const panel = useRef(null);
    const input = useRef(null);
    const notice_timer = useRef(null);
    const notice_count = useRef(0);
    const [entry, set_entry] = useState('');
    const [result, set_result] = useState(null);
    const [error, set_error] = useState('');
    const [notice, set_notice] = useState(null);

    useEffect(() => {
        const previous = document.activeElement;
        return () => {
            if (previous instanceof HTMLElement && previous.isConnected) {
                previous.focus({ preventScroll: true });
            }
        };
    }, []);

    useEffect(() => {
        const frame = requestAnimationFrame(() => panel.current?.focus({ preventScroll: true }));
        return () => cancelAnimationFrame(frame);
    }, [code, result]);

    useEffect(() => () => window.clearTimeout(notice_timer.current), []);

    const announce_copy = (text, failed = false) => {
        window.clearTimeout(notice_timer.current);
        notice_count.current += 1;
        set_notice({ text, id: notice_count.current, failed });
        notice_timer.current = window.setTimeout(() => set_notice(null), failed ? 4200 : 2300);
    };

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(code);
            announce_copy('결과 코드를 복사했어요.');
        } catch {
            input.current?.focus({ preventScroll: true });
            input.current?.select();
            announce_copy('선택된 코드를 길게 누르거나 Ctrl+C로 복사해 주세요.', true);
        }
    };

    const open_result = (event) => {
        event.preventDefault();
        const decoded = read_result_code(entry);
        set_error(decoded ? '' : '결과 코드를 읽을 수 없어요. 받은 코드를 처음부터 끝까지 다시 붙여넣어 주세요.');
        set_result(decoded);
    };

    const heading = code ? '결과 코드 공유' : result ? '친구의 플레이 기록' : '친구 결과 보기';
    return (
        <div className="result_share ui_dialog_backdrop" onClick={(event) => event.target === event.currentTarget && on_close()}>
            <section
                ref={panel}
                className="result_share__panel ui_dialog_panel"
                role="dialog"
                aria-modal="true"
                aria-labelledby="result_share_heading"
                tabIndex={-1}
                onKeyDown={(event) => {
                    if (event.key === 'Escape') {
                        event.stopPropagation();
                        on_close();
                    }
                    if (event.key === 'Tab') {
                        const controls = Array.from(panel.current.querySelectorAll('button:not([disabled]), textarea, a[href], [tabindex="0"]'));
                        const first = controls[0];
                        const last = controls.at(-1);
                        if (event.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) {
                            event.preventDefault();
                            last?.focus();
                        } else if (!event.shiftKey && document.activeElement === last) {
                            event.preventDefault();
                            first?.focus();
                        }
                    }
                }}
            >
                <DialogClose on_close={on_close} />
                <p className="result_share__eyebrow">CORAL ARCHIVE</p>
                <h2 id="result_share_heading">{heading}</h2>

                {code ? (
                    <div className="result_share__form">
                        <p>코드를 보내면 상대가 시작 화면의 ‘친구 결과’에서 선택지와 엔딩을 볼 수 있어요.</p>
                        <textarea ref={input} aria-label="내 결과 코드" readOnly rows={3} value={code} onFocus={(event) => event.target.select()} />
                        <button className="ui_button ui_button_primary" type="button" onClick={copy}>결과 코드 복사</button>
                    </div>
                ) : result ? (
                    <>
                        <div className="result_share__outcome">
                            <small>{ending_data[result.ending_type].label}</small>
                            <strong>{ending_data[result.ending_type].title}</strong>
                            <span>호감도 {result.affection}점</span>
                        </div>
                        <div className="result_share__choices" tabIndex={0} aria-label="선택한 답변 순서">
                            {result.choices.length ? (
                                <ol>
                                    {result.choices.map(({ day, scene, text }, index) => (
                                        <li key={index}><small>{scene || 'DAY ' + day}</small><span>{text}</span></li>
                                    ))}
                                </ol>
                            ) : <p>이 기록에는 저장된 선택지가 없어요.</p>}
                        </div>
                        <button className="ui_button" type="button" onClick={() => set_result(null)}>다른 코드 보기</button>
                    </>
                ) : (
                    <form className="result_share__form" onSubmit={open_result}>
                        <p>받은 코드를 붙여넣어 주세요. 내 게임 진행 기록은 바뀌지 않아요.</p>
                        <label htmlFor="friend_result_code">친구의 결과 코드</label>
                        <textarea
                            ref={input}
                            id="friend_result_code"
                            rows={3}
                            maxLength={4096}
                            autoCapitalize="none"
                            spellCheck={false}
                            value={entry}
                            onChange={(event) => {
                                set_entry(event.target.value);
                                set_error('');
                            }}
                        />
                        {error && <p role="alert">{error}</p>}
                        <button className="ui_button ui_button_primary" type="submit" disabled={!entry.trim()}>결과 확인</button>
                    </form>
                )}
            </section>
            {code && (
                <div className="result_share__toast_lane" role="status" aria-live="polite" aria-atomic="true">
                    {notice && (
                        <p className="result_share__toast" key={notice.id} data-failed={notice.failed}>
                            {notice.text}
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}
