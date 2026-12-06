import ResultShareDialog from '../components/ResultShareDialog.jsx';
import DialogClose from '../components/DialogClose.jsx';
import { gallery_photos } from '../data/gallery_photos.js';
import { get_unlocks, remember_chat_photos } from '../utils/unlocks.js';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import title_text from '../assets/images/title_text.png';
import phone_background_src from '../assets/images/intro_phone.png';

function TitlePage({
    on_start,
    on_unlock_new,
    on_settings,
    on_continue,
    on_gallery,
    has_beach_preview,
    on_continue_beach_preview,
    has_save
}) {
    const page_ref = useRef(null);
    const track_ref = useRef(null);
    const drag_ref = useRef(null);
    const unlock_timer = useRef(null);
    const choice_heading_ref = useRef(null);
    const tap_ref = useRef(null);
    const tap_timer_ref = useRef(null);

    useEffect(() => () => {
        window.clearTimeout(unlock_timer.current);
        window.clearTimeout(tap_timer_ref.current);
    }, []);

    const choice_action = (run) => ({
        onPointerDown: (event) => {
            if (event.pointerType === 'touch' && event.isPrimary) {
                tap_ref.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
            }
        },
        onPointerCancel: () => {
            tap_ref.current = null;
        },
        onPointerUp: (event) => {
            const start = tap_ref.current;
            tap_ref.current = null;
            if (!start || start.id !== event.pointerId ||
                Math.hypot(event.clientX - start.x, event.clientY - start.y) > 9) {
                return;
            }

            const control = event.currentTarget;
            window.clearTimeout(tap_timer_ref.current);
            // Some mobile browsers swallow the compatibility click immediately after a swipe.
            tap_timer_ref.current = window.setTimeout(() => {
                if (control.isConnected) {
                    run();
                }
            }, 340);
        },
        onClick: () => {
            window.clearTimeout(tap_timer_ref.current);
            run();
        }
    });
    const [results_open, set_results_open] = useState(false);
    const [choice_open, set_choice_open] = useState(false);
    const [is_transitioning, set_is_transitioning] = useState(false);
    const [is_dragging, set_is_dragging] = useState(false);
    const [track_progress, set_track_progress] = useState(0);
    const [pressed_utility, set_pressed_utility] = useState(null);
    const unlocks = get_unlocks();
    const ending_seen = unlocks.endings.some((ending) => ending === 'normal' || ending === 'true');
    const gallery_available = ending_seen || gallery_photos.some((photo) => unlocks.illustrations.includes(photo.image));

    useEffect(() => {
        remember_chat_photos();
    }, []);

    useEffect(() => {
        if (choice_open) {
            choice_heading_ref.current?.focus({ preventScroll: true });
        }
    }, [choice_open]);

    const close_choice = () => {
        set_choice_open(false);
        set_track_progress(0);
        track_ref.current?.querySelector('button')?.focus({ preventScroll: true });
    };

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return undefined;
        }

        const context = gsap.context(() => {
            gsap.fromTo(
                '.title_phone__content',
                {
                    opacity: 0,
                },
                {
                    opacity: 1,
                    duration: 0.75,
                    ease: 'power2.out'
                }
            );
        }, page_ref);

        return () => context.revert();
    }, []);

    const get_slide_limit = () => {
        const track = track_ref.current;
        const thumb = track?.querySelector('button');

        if (!track || !thumb) {
            return 0;
        }

        const inset = parseFloat(getComputedStyle(track).paddingLeft);
        return Math.max(0, track.clientWidth - thumb.getBoundingClientRect().width - 2 * inset);
    };

    const open_game = () => {
        if (unlock_timer.current !== null || is_transitioning || choice_open || results_open) {
            return;
        }

        if (!has_save && !has_beach_preview) {
            on_unlock_new?.();
        }

        set_is_transitioning(true);
        set_track_progress(100);

        unlock_timer.current = window.setTimeout(() => {
            unlock_timer.current = null;
            if (has_save || has_beach_preview) {
                set_choice_open(true);
                set_is_transitioning(false);
                return;
            }

            on_start();
        }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 285);
    };

    const handle_pointer_down = (event) => {
        if (choice_open || is_transitioning || drag_ref.current || event.button !== 0) {
            return;
        }

        const track = track_ref.current;
        const inset = parseFloat(getComputedStyle(track).paddingLeft) + track.clientLeft;
        const live_distance = Math.max(0, event.currentTarget.getBoundingClientRect().left - track.getBoundingClientRect().left - inset);
        const slide_limit = get_slide_limit();
        set_track_progress(slide_limit > 0 ? Math.min(100, live_distance / slide_limit * 100) : 0);
        set_is_dragging(true);
        drag_ref.current = {
            pointer_id: event.pointerId,
            start_x: event.clientX,
            start_distance: live_distance
        };

        event.currentTarget.setPointerCapture(event.pointerId);
    };

    const get_pointer_progress = (event) => {
        const max_distance = get_slide_limit();
        if (!max_distance) return 0;
        const distance = drag_ref.current.start_distance + event.clientX - drag_ref.current.start_x;
        return Math.min(100, Math.max(0, distance / max_distance * 100));
    };

    const handle_pointer_move = (event) => {
        if (drag_ref.current?.pointer_id === event.pointerId) {
            set_track_progress(get_pointer_progress(event));
        }
    };

    const cancel_drag = (event) => {
        if (drag_ref.current?.pointer_id !== event.pointerId) return;
        drag_ref.current = null;
        set_is_dragging(false);
        set_track_progress(0);
    };

    const handle_pointer_up = (event) => {
        if (drag_ref.current?.pointer_id !== event.pointerId) return;
        const should_start = get_pointer_progress(event) >= 72;
        drag_ref.current = null;
        set_is_dragging(false);
        if (should_start) {
            open_game();
        } else {
            set_track_progress(0);
        }
    };

    return (
        <section className="title_page title_page_phone" ref={page_ref}>
            <div className="title_phone">
                <img
                    className="title_phone__background_art"
                    src={phone_background_src}
                    alt=""
                    aria-hidden="true"
                    draggable="false"
                />
                <div className="title_phone__screen">
                    <div className="title_phone__content">
                        <h1 className="title_phone__sr_only">공주님, 답장은 제가 할게요 — 기사단장 대타 뛰겠습니다!</h1>
                        <button className="title_phone__settings" type="button" onClick={on_settings}>
                            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m10.2 3-.6 2.3-2 .9-2-.9-1.9 3.3 1.5 1.6v2.3l-1.5 1.6 1.9 3.3 2-.9 2 .9.6 2.3h3.6l.6-2.3 2-.9 2 .9 1.9-3.3-1.5-1.6v-2.3l1.5-1.6-1.9-3.3-2 .9-2-.9-.6-2.3z"/><circle cx="12" cy="11.4" r="2.8"/></svg>
                            <span>게임 설정</span>
                        </button>
                        <img className="title_phone__logo" src={title_text} alt="" draggable="false" />
                        <div className="title_phone__bottom">
                            <div
                                className={`title_phone__slide_track ${is_transitioning || choice_open ? 'title_phone__slide_track_complete' : ''} ${is_dragging ? 'title_phone__slide_track_dragging' : ''}`}
                                style={{ '--slide_ratio': track_progress / 100 }}
                                ref={track_ref}
                            >
                                <div className="title_phone__slide_fill" aria-hidden="true" />
                                <span className="title_phone__slide_label" aria-hidden="true" style={{ opacity: Math.max(0, 1 - track_progress / 65) }}>
                                    밀어서 잠금 해제
                                </span>
                                <button
                                    type="button"
                                    className="title_phone__slide_thumb"
                                    aria-label="오른쪽으로 밀어 잠금 해제"
                                    onPointerDown={handle_pointer_down}
                                    onPointerMove={handle_pointer_move}
                                    onPointerUp={handle_pointer_up}
                                    onLostPointerCapture={cancel_drag}
                                    onPointerCancel={cancel_drag}
                                    onClick={(event) => {
                                        if (event.detail === 0) {
                                            open_game();
                                        }
                                    }}
                                    onKeyDown={(event) => {
                                        if (event.key === 'Enter' || event.key === ' ') {
                                            event.preventDefault();
                                            open_game();
                                        }
                                    }}
                                >
                                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true"><path d="M5 12h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                </button>
                            </div>

                            <div
                                className="title_phone__utilities"
                                role="group"
                                aria-label="엔딩 보너스"
                                aria-describedby={!gallery_available ? 'title_unlock_hint' : undefined}
                                data-locked={!gallery_available || undefined}
                                data-pressed={pressed_utility}
                                onPointerDown={(event) => {
                                    if (event.button === 0) {
                                        set_pressed_utility(event.target.closest('button')?.dataset.utility ?? null);
                                    }
                                }}
                                onPointerUp={() => set_pressed_utility(null)}
                                onPointerCancel={() => set_pressed_utility(null)}
                                onPointerLeave={() => set_pressed_utility(null)}
                                onLostPointerCapture={() => set_pressed_utility(null)}
                            >

                                <button type="button" data-utility="gallery" disabled={!gallery_available} onClick={on_gallery}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="9" r="1.5"/><path d="m4 17 5-5 4 4 3-3 5 5"/></svg><span>갤러리</span></button>
                                <button type="button" data-utility="results" disabled={!ending_seen} onClick={() => set_results_open(true)}>
                                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9 9h6m-6 4h6m-6 4h3"/></svg>
                                    <span>친구 결과</span>
                                </button>
                            </div>
                            <p id="title_unlock_hint" className="title_phone__unlock_hint" data-unlocked={gallery_available || undefined}>
                                채팅 사진을 받거나 엔딩을 보면 열려요
                            </p>
                            <span className="title_phone__home_indicator" aria-hidden="true" />
                        </div>
                    </div>
                </div>
            </div>

            {results_open && <ResultShareDialog on_close={() => set_results_open(false)} />}
            {choice_open && (
                <div className="title_phone__modal_backdrop" onClick={(event) => {
                    if (event.target === event.currentTarget) {
                        close_choice();
                    }
                }}>
                    <div
                        className="title_phone__modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="title_phone_choice_heading"
                        onKeyDown={(event) => {
                            if (event.key === 'Escape') {
                                close_choice();
                            }
                            if (event.key === 'Tab') {
                                const buttons = event.currentTarget.querySelectorAll('button');
                                const first = buttons[0];
                                const last = buttons[buttons.length - 1];
                                if (event.shiftKey && (event.target === first || event.target === choice_heading_ref.current)) {
                                    event.preventDefault();
                                    last?.focus();
                                } else if (!event.shiftKey && event.target === last) {
                                    event.preventDefault();
                                    first?.focus();
                                }
                            }
                        }}
                    >
                        <DialogClose on_close={close_choice} />
                        <header className="title_phone__modal_copy">
                            <h2 id="title_phone_choice_heading" tabIndex={-1} ref={choice_heading_ref}>{has_save ? '진행 중인 이야기가 있어요' : '테스트 중인 장면이 있어요'}</h2>
                            <p>{has_beach_preview ? '테스트 진행은 실제 저장과 별개예요.' : '이어서 진행할까요, 처음부터 시작할까요?'}</p>
                        </header>
                        <div className="title_phone__modal_actions">
                        {has_save && (
                            <button className="title_phone__modal_primary" type="button" {...choice_action(on_continue)}>
                                이어하기
                            </button>
                        )}
                        {has_beach_preview && (
                            <button className="title_phone__modal_secondary" type="button" {...choice_action(on_continue_beach_preview)}>
                                테스트 이어하기
                            </button>
                        )}
                        <button
                            className="title_phone__modal_secondary"
                            type="button"
                            {...choice_action(on_start)}
                        >
                            새로하기
                        </button>
                        <button
                            className="title_phone__modal_cancel"
                            type="button"
                            {...choice_action(close_choice)}
                        >
                            취소
                        </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default TitlePage;
