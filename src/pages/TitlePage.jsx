import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import intro_phone_src from '../assets/images/intro_phone.png';
import title_text_src from '../assets/images/title_text.png';

function TitlePage({
    on_start,
    on_settings,
    on_continue,
    on_gallery,
    has_save
}) {
    const page_ref = useRef(null);
    const track_ref = useRef(null);
    const drag_ref = useRef(null);
    const distance_ref = useRef(0);
    const motion_ref = useRef(null);
    const busy_ref = useRef(false);
    const timer_ref = useRef(null);

    const get_max_distance = () => {
        const track = track_ref.current;
        const thumb = track?.querySelector('button');

        if (!track || !thumb) {
            return 0;
        }

        const style = window.getComputedStyle(track);
        return Math.max(0, track.clientWidth - thumb.offsetWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight));
    };
    const [choice_open, set_choice_open] = useState(false);
    const [is_transitioning, set_is_transitioning] = useState(false);
    const [is_dragging, set_is_dragging] = useState(false);

    const paint_slide = (distance) => {
        const track = track_ref.current;
        if (!track) {
            return;
        }
        const max = get_max_distance();
        const progress = max ? Math.min(1, Math.max(0, distance / max)) : 0;
        distance_ref.current = distance;
        track.style.setProperty('--slide_x', `${distance}px`);
        track.style.setProperty('--slide_progress', progress);
        track.style.setProperty('--slide_label_opacity', Math.max(0, 1 - progress * 5));
    };

    const animate_slide = (target, duration, ease, complete) => {
        motion_ref.current?.kill();
        const motion = { distance: distance_ref.current };
        motion_ref.current = gsap.to(motion, {
            distance: target,
            duration: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : duration,
            ease,
            onUpdate: () => paint_slide(motion.distance),
            onComplete: complete
        });
    };

    useEffect(() => {
        const context = gsap.context(() => {
            gsap.fromTo(
                '.title_phone__content',
                {
                    opacity: 0,
                    y: 18
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.75,
                    ease: 'power2.out'
                }
            );
        }, page_ref);

        return () => {
            motion_ref.current?.kill();
            context.revert();
            window.clearTimeout(timer_ref.current);
        };
    }, []);

    const open_game = () => {
        if (busy_ref.current || choice_open) {
            return;
        }
        busy_ref.current = true;
        set_is_transitioning(true);
        animate_slide(get_max_distance(), 0.24, 'power3.out', () => {
            timer_ref.current = window.setTimeout(() => {
                paint_slide(0);
                busy_ref.current = false;
                set_is_transitioning(false);
                if (has_save) {
                    set_choice_open(true);
                } else {
                    on_start();
                }
            }, 160);
        });
    };

    const handle_pointer_down = (event) => {
        if (choice_open || busy_ref.current || drag_ref.current || event.button !== 0) {
            return;
        }
        motion_ref.current?.kill();
        set_is_dragging(true);
        drag_ref.current = {
            pointer_id: event.pointerId,
            start_x: event.clientX,
            start_distance: distance_ref.current
        };
        event.currentTarget.setPointerCapture(event.pointerId);
    };

    const handle_pointer_move = (event) => {
        const drag = drag_ref.current;
        if (!drag || drag.pointer_id !== event.pointerId) {
            return;
        }
        const max = get_max_distance();
        paint_slide(Math.min(max, Math.max(0, drag.start_distance + event.clientX - drag.start_x)));
    };

    const finish_drag = (event, cancelled = false) => {
        if (drag_ref.current?.pointer_id !== event.pointerId) {
            return;
        }
        if (!cancelled) {
            handle_pointer_move(event);
        }
        drag_ref.current = null;
        set_is_dragging(false);
        const max = get_max_distance();
        if (!cancelled && max > 0 && distance_ref.current >= max * 0.72) {
            open_game();
        } else {
            animate_slide(0, 0.42, 'power3.out');
        }
    };

    return (
        <section className="title_page" ref={page_ref}>

            <div className="title_phone">
                <img
                    className="title_phone__background_art"
                    src={intro_phone_src}
                    alt=""
                    aria-hidden="true"
                    draggable="false"
                />
                <div className="title_phone__screen">
                    <div className="title_phone__content">
                        <h1 className="title_phone__sr_only">공주님, 답장은 제가 할게요 — 기사단장 대타 뛰겠습니다!</h1>
                        <img className="title_phone__logo" src={title_text_src} alt="" draggable="false" />
                        <div className="title_phone__bottom">
                            <div className={`title_phone__slide_track ${is_transitioning ? 'title_phone__slide_track_complete' : ''} ${is_dragging ? 'title_phone__slide_track_dragging' : ''}`} ref={track_ref}>
                                <div
                                    className="title_phone__slide_fill"
                                    aria-hidden="true"
                                />
                                <span className="title_phone__slide_label" aria-hidden="true">
                                    {is_transitioning ? 'UNLOCKED' : 'SWIPE TO START'}
                                </span>
                                <button
                                    type="button"
                                    className="title_phone__slide_thumb"
                                    aria-label="오른쪽으로 밀어 게임 시작"
                                    onPointerDown={handle_pointer_down}
                                    onPointerMove={handle_pointer_move}
                                    onPointerUp={(event) => finish_drag(event)}
                                    onPointerCancel={(event) => finish_drag(event, true)}
                                    onLostPointerCapture={(event) => finish_drag(event, true)}
                                    onKeyDown={(event) => {
                                        if (event.key === 'Enter' || event.key === ' ') {
                                            event.preventDefault();
                                            open_game();
                                        }
                                    }}
                                >
                                    <svg width="50%" height="50%" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                        <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                            </div>

                            <div className="title_phone__utilities">
                                <button type="button" onClick={on_settings}>⚙ 게임 설정</button>
                                <button type="button" onClick={on_gallery}>▧ 갤러리</button>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {choice_open && (
                <div className="title_phone__modal_backdrop ui_dialog_backdrop">
                    <div
                        className="title_phone__modal ui_dialog_panel"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="title_phone_choice_heading"
                    >
                        <h2 id="title_phone_choice_heading">진행 중인 이야기가 있어요</h2>
                        <p>이어서 진행할까요, 처음부터 시작할까요?</p>
                        <button
                            className="title_phone__modal_primary ui_button ui_button_primary"
                            type="button"
                            onClick={() => {
                                set_choice_open(false);
                                on_continue();
                            }}
                        >
                            이어하기
                        </button>
                        <button
                            className="title_phone__modal_secondary ui_button"
                            type="button"
                            onClick={() => {
                                set_choice_open(false);
                                on_start();
                            }}
                        >
                            새로하기
                        </button>
                        <button
                            className="title_phone__modal_cancel ui_button ui_button_text"
                            type="button"
                            onClick={() => set_choice_open(false)}
                        >
                            취소
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
}

export default TitlePage;
