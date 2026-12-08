import ChoiceResultTester from './ChoiceResultTester.jsx';
import DialogClose from '../components/DialogClose.jsx';
import { useEffect, useRef, useState } from 'react';

const size_options = [
    { value: 0.85, label: '작게' },
    { value: 1, label: '보통' },
    { value: 1.15, label: '크게' },
    { value: 1.3, label: '아주 크게' }
];

function StartSettings({ initial_preferences, on_confirm, on_back, on_return_title, on_request_return_title, on_preview_volume, on_preview }) {
    const [preview_open, set_preview_open] = useState(false);
    const [choice_test_open, set_choice_test_open] = useState(false);
    const [message_speed, set_message_speed] = useState(initial_preferences.message_speed);
    const [font_scale, set_font_scale] = useState(initial_preferences.font_scale);
    const [chat_mode, set_chat_mode] = useState(initial_preferences.chat_mode || 'manual');
    const [bgm_enabled, set_bgm_enabled] = useState(initial_preferences.bgm_enabled);
    const [bgm_volume, set_bgm_volume] = useState(initial_preferences.bgm_volume ?? 100);
    const [show_return_confirm, set_show_return_confirm] = useState(false);
    const panel_ref = useRef(null);
    const title_ref = useRef(null);

    useEffect(() => {
        const previous_focus = document.activeElement;
        title_ref.current?.focus({ preventScroll: true });

        return () => {
            if (previous_focus instanceof HTMLElement && previous_focus.isConnected) {
                previous_focus.focus({ preventScroll: true });
            }
        };
    }, []);

    const keep_focus_inside = (event) => {
        if (event.key !== 'Tab') {
            return;
        }

        const controls = Array.from(panel_ref.current?.querySelectorAll('button:not([disabled]), input:not([disabled])') || [])
            .filter((control) => control.getClientRects().length > 0);
        const first = controls[0];
        const last = controls.at(-1);
        if (event.shiftKey && (event.target === first || event.target === title_ref.current)) {
            event.preventDefault();
            last?.focus({ preventScroll: true });
        } else if (!event.shiftKey && event.target === last) {
            event.preventDefault();
            first?.focus({ preventScroll: true });
        }
    };

    useEffect(() => {
        const handle_keydown = (event) => {
            if (event.key === 'Escape') {
                if (show_return_confirm) {
                    set_show_return_confirm(false);
                } else {
                    on_back();
                }
            }
        };

        window.addEventListener('keydown', handle_keydown);

        return () => {
            window.removeEventListener('keydown', handle_keydown);
        };
    }, [on_back, show_return_confirm]);

    return (
        <div
            className="start_settings ui_dialog_backdrop"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    if (show_return_confirm) {
                        set_show_return_confirm(false);
                    } else {
                        on_back();
                    }
                }
            }}
        >
            <div className="start_settings__panel ui_dialog_panel ui_dialog_panel_wide" role="dialog" aria-modal="true" aria-label="게임 설정" ref={panel_ref} onKeyDown={keep_focus_inside}>
                <DialogClose on_close={on_back} />
                <div className="start_settings__body">
                    <span className="start_settings__eyebrow">GAME SETTINGS</span>
                    <h1 ref={title_ref} tabIndex={-1}>게임 설정</h1>
                    <p className="start_settings__description">편안한 속도와 글씨 크기를 골라주세요.</p>

                    <fieldset className="start_settings__group">
                        <legend>대화 속도</legend>
                        <div className="start_settings__options">
                            {[
                                { value: 'slow', label: '느리게' },
                                { value: 'normal', label: '보통' },
                                { value: 'fast', label: '빠르게' }
                            ].map((option) => (
                                <button
                                    key={option.value}
                                    type="button"
                                    className={`start_settings__option ${message_speed === option.value ? 'start_settings__option_active' : ''}`}
                                    aria-pressed={message_speed === option.value}
                                    onClick={() => set_message_speed(option.value)}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    </fieldset>

                    <fieldset className="start_settings__group">
                        <legend>대화 진행 방식</legend>
                        <div className="start_settings__options">
                            <button
                                type="button"
                                className={`start_settings__option ${chat_mode === 'manual' ? 'start_settings__option_active' : ''}`}
                                aria-pressed={chat_mode === 'manual'}
                                onClick={() => set_chat_mode('manual')}
                            >
                                직접 터치
                            </button>
                            <button
                                type="button"
                                className={`start_settings__option ${chat_mode === 'auto' ? 'start_settings__option_active' : ''}`}
                                aria-pressed={chat_mode === 'auto'}
                                onClick={() => set_chat_mode('auto')}
                            >
                                자동 진행
                            </button>
                        </div>
                        <p className="start_settings__description">
                            {chat_mode === 'manual'
                                ? '화면을 터치하면 대사가 하나씩 나타납니다.'
                                : '대사가 자동으로 나타나며 선택지에서는 멈춥니다.'}
                        </p>
                    </fieldset>

                    <fieldset className="start_settings__group">
                        <legend>글씨 크기</legend>
                        <div className="start_settings__options">
                            {size_options.map((option) => (
                                <button
                                    key={option.value}
                                    type="button"
                                    className={`start_settings__option ${font_scale === option.value ? 'start_settings__option_active' : ''}`}
                                    aria-pressed={font_scale === option.value}
                                    onClick={() => set_font_scale(option.value)}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                        <p className="start_settings__preview" style={{ fontSize: `calc(var(--settings_control_size, 14px) * ${font_scale})` }}>
                            공주님, 오늘도 좋은 하루예요 ♡
                        </p>
                    </fieldset>

                    <fieldset className="start_settings__group">
                        <legend>배경 음악</legend>
                        <div className="start_settings__options">
                            {[
                                { value: true, label: '켜기' },
                                { value: false, label: '끄기' }
                            ].map((option) => (
                                <button
                                    key={option.label}
                                    type="button"
                                    className={`start_settings__option ${bgm_enabled === option.value ? 'start_settings__option_active' : ''}`}
                                    aria-pressed={bgm_enabled === option.value}
                                    onClick={() => set_bgm_enabled(option.value)}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                        <div className="start_settings__volume">
                            <label htmlFor="molala_bgm_volume">배경음 볼륨</label>
                            <output htmlFor="molala_bgm_volume">{bgm_volume}%</output>
                            <input
                                id="molala_bgm_volume"
                                type="range"
                                min="0"
                                max="100"
                                step="1"
                                value={bgm_volume}
                                style={{ '--settings_range_position': `${bgm_volume}%` }}
                                aria-valuetext={`${bgm_volume}%`}
                                onChange={(event) => {
                                    const volume = event.currentTarget.valueAsNumber;
                                    set_bgm_volume(volume);
                                    on_preview_volume?.(volume);
                                }}
                            />
                        </div>
                    </fieldset>

                    {on_preview && (
                        <div className="start_settings__test">
                            <button className="start_settings__back ui_button" type="button" onClick={() => set_preview_open(!preview_open)} aria-expanded={preview_open}>테스터 도구 · 화면 미리보기</button>
                            {preview_open && (
                                <>
                                    <button
                                        className="start_settings__back ui_button"
                                        type="button"
                                        aria-expanded={choice_test_open}
                                        onClick={() => set_choice_test_open(!choice_test_open)}
                                    >
                                        선택지 테스트 · 결과 이미지
                                    </button>
                                    {choice_test_open && <ChoiceResultTester />}
                                    <div className="start_settings__test_grid">
                                        {[
                                            ['prologue', '프롤로그'],
                                            ...Array.from({ length: 8 }, (_, index) => [`day_${index + 1}`, `DAY ${index + 1}`]),
                                            ['diary', '일기'], ['death', '개복치 돌연사'],
                                            ['beach_normal', '노멀 엔딩 대화'], ['beach_true', '진엔딩 대화'],
                                            ['ending_normal', '노멀 결과'], ['ending_true', '진엔딩 결과'], ['cookie', '쿠키 화면']
                                        ].map(([target, label]) => (
                                            <button key={target} className="start_settings__option" type="button" onClick={() => on_preview(target)}>{label}</button>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    )}
                </div>
                <div className="start_settings__actions ui_dialog_actions">
                    <button
                        type="button"
                        className="start_settings__confirm ui_button ui_button_primary"
                        onClick={() => on_confirm({ message_speed, font_scale, chat_mode, bgm_enabled, bgm_volume })}
                    >
                        설정 저장
                    </button>
                    {(on_request_return_title || on_return_title) && (
                        <button
                            type="button"
                            className="start_settings__return_title ui_button"
                            onClick={on_request_return_title || (() => set_show_return_confirm(true))}
                        >
                            메인으로 돌아가기
                        </button>
                    )}
                </div>
            </div>
            {show_return_confirm && (
                <div className="start_settings__return_overlay ui_dialog_backdrop" role="presentation">
                    <div
                        className="start_settings__return_panel ui_dialog_panel"
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby="return_title_heading"
                        aria-describedby="return_title_description"
                    >
                        <DialogClose on_close={() => set_show_return_confirm(false)} />
                        <h2 id="return_title_heading">메인으로 돌아갈까요?</h2>
                        <p id="return_title_description">
                            현재 진행 기록은 유지됩니다. 메인에서 이어하기로 돌아올 수 있어요.
                        </p>
                        <div className="start_settings__return_actions ui_dialog_actions">
                            <button
                                type="button"
                                className="start_settings__confirm ui_button ui_button_primary"
                                onClick={on_return_title}
                            >
                                메인으로 돌아가기
                            </button>
                            <button
                                type="button"
                                className="start_settings__back ui_button"
                                onClick={() => set_show_return_confirm(false)}
                            >
                                취소
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default StartSettings;
