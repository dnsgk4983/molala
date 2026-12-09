import StartSettings from '../components/StartSettings.jsx';

import { script_v11 } from '../data/script_v1_1.js';
import { useEffect, useRef, useState } from 'react';
import { load_game, save_game } from '../utils/save_game.js';
import { get_ending_type } from '../utils/ending_logic.js';

const image_modules = import.meta.glob(
    '../assets/images/**/*.{png,jpg,jpeg,webp}',
    {
        eager: true,
        query: '?url',
        import: 'default'
    }
);

const images = Object.fromEntries(
    Object.entries(image_modules).map(([path, url]) => [
        path.split('/').pop(),
        url
    ])
);

const required_oath = '언제나 공주님의 곁에서 함께 이야기를 써 내려갈 것을 맹세합니다.';

function BeachScenePage({
    on_complete,
    on_return_title,
    settings_open,
    on_open_settings,
    on_close_settings,
    on_confirm_settings,
    on_preview_volume,
    preferences
}) {
    const [saved_game] = useState(() => load_game() || {});
    const [ending_type] = useState(() => get_ending_type(saved_game));
    const lines = script_v11.endings[ending_type];
    const [position, set_position] = useState(() => {
        const saved_position = Math.max(0, Number(saved_game.beach_position) || 0);
        const oath_position = lines.findIndex((entry) => entry.type === 'oath');

        if (oath_position !== -1 && saved_position > oath_position && saved_game.oath !== required_oath && !saved_game.ending_confirmed) {
            return oath_position;
        }

        return saved_position;
    });
    const [player_name, set_player_name] = useState(() => typeof saved_game.player_name === 'string' && saved_game.player_name.trim() ? saved_game.player_name.trim().slice(0, 12) : String(saved_game.beach_name_draft || '').slice(0, 12));
    const [name_confirmed, set_name_confirmed] = useState(() => typeof saved_game.player_name === 'string' && Boolean(saved_game.player_name.trim()));
    const [name_error, set_name_error] = useState('');
    const [oath, set_oath] = useState(() => typeof saved_game.oath === 'string' ? saved_game.oath : '');
    const oath_matches = oath === required_oath;
    const [oath_transfer_blocked, set_oath_transfer_blocked] = useState(false);
    const home_dialog = useRef(null);
    const home_heading = useRef(null);
    const [home_error, set_home_error] = useState('');

    function block_oath_transfer(event) {
        event.preventDefault();
        set_oath_transfer_blocked(true);
    }
    const [visible, set_visible] = useState(false);

    const [beach_choices, set_beach_choices] = useState(() => saved_game.beach_choices || []);
    const [selected_reply, set_selected_reply] = useState(() => saved_game.beach_reply || []);
    const is_end = position >= lines.length;
    const line = selected_reply[0] || lines[position];
    const needs_name = line?.type === 'name' && !name_confirmed;
    const is_meeting = true;
    const advance = () => {
        if (line?.type === 'oath' && !oath_matches) {
            return;
        }

        if (selected_reply.length > 0) {
            set_selected_reply((previous) => previous.slice(1));
            if (selected_reply.length === 1) {
                set_position((previous) => previous + 1);
            }
        } else {
            set_position((previous) => previous + 1);
        }
    };
    // Keep the previous expression during the player's reply and after resuming a save.
    let expression = line?.expression;
    for (let index = Math.min(position, lines.length - 1); !expression && index >= 0; index -= 1) {
        expression = lines[index].expression;
    }
    const background = images['beach_evening.png'] || images['intro_beach.png'];
    const is_normal_ending = ending_type === 'normal';
    const character = images[is_normal_ending ? 'beach_molala_normal.png' : 'beach_molala.png'];
    const expression_layers = [
        { cue: 'composed', src: images['beach_molala_face_composed.webp'] },
        { cue: 'soft', src: images['beach_molala_face_soft.webp'] }
    ];

    useEffect(() => {
        const frame = requestAnimationFrame(() => set_visible(true));

        return () => cancelAnimationFrame(frame);
    }, []);

    const save_checkpoint = () => save_game({
        ...(load_game() || {}),
        current_page: 'beach',
        beach_started: true,
        beach_position: position,
        player_name: name_confirmed ? player_name : '',
        beach_name_draft: name_confirmed ? '' : player_name,
        beach_reply: selected_reply,
        beach_choices,
        oath,
        ending_type
    });

    useEffect(() => {
        save_checkpoint();
    }, [position, player_name, name_confirmed, ending_type, selected_reply, beach_choices, oath]);

    const ask_return_home = () => {
        set_home_error('');
        if (!home_dialog.current?.open) {
            home_dialog.current?.showModal();
            home_heading.current?.focus({ preventScroll: true });
        }
    };

    const return_home = () => {
        if (!save_checkpoint()) {
            set_home_error('진행 상황을 저장하지 못했어요. 이 화면에서 계속할 수 있어요.');
            return;
        }
        home_dialog.current?.close();
        on_return_title?.({ keep_beach_preview: true });
    };

    const confirm_name = () => {
        const name = player_name.trim();

        if (name.length < 1 || name.length > 12) {
            set_name_error('닉네임을 1~12자로 입력해 주세요.');
            return;
        }

        set_player_name(name);
        set_name_confirmed(true);
        set_position((previous) => previous + 1);
        set_name_error('');
    };

    const finish = () => {
        const previous = load_game() || {};

        save_game({
            ...previous,
            ending_confirmed: true,
            beach_started: false,
            player_name,
            ending_type
        });

        on_complete?.();
    };

    const display_text = (line?.text || '').replaceAll('{name}', player_name).replaceAll('{oath}', oath);
    const display_speaker = line?.speaker === 'player' ? (name_confirmed ? player_name : '나') : line?.speaker;

    return (
        <section className={`beach_scene ${visible ? 'beach_scene__visible' : ''}`}>
            {background && (
                <img
                    className="beach_scene__background"
                    src={background}
                    alt="노을빛 해변"
                />
            )}
            <div className="beach_scene__shade" />
            <div className="beach_scene__stage">
                {character && ending_type !== 'bad' && is_meeting && (
                    <div className="beach_scene__character" data-normal={is_normal_ending || undefined} role="img" aria-label="해변에 서 있는 모라라">
                        <img src={character} alt="" draggable="false" />
                        {!is_normal_ending && expression_layers.filter(({ src }) => src).map(({ cue, src }) => (
                            <img
                                key={cue}
                                className="beach_scene__character_face"
                                data-visible={cue === expression}
                                data-expression={cue}
                                src={src}
                                alt=""
                                draggable="false"
                            />
                        ))}
                    </div>
                )}
            </div>
            <button
                className="beach_scene__settings"
                type="button"
                onClick={on_open_settings}
                aria-label="게임 설정"
                aria-haspopup="dialog"
                aria-expanded={settings_open}
            >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M10 3h4l.6 2.4a8 8 0 0 1 2 1.1l2.3-.8 2 3.5-1.8 1.7a8 8 0 0 1 0 2.3l1.8 1.7-2 3.5-2.3-.8a8 8 0 0 1-2 1.1L14 21h-4l-.6-2.4a8 8 0 0 1-2-1.1l-2.3.8-2-3.5 1.8-1.7a8 8 0 0 1 0-2.3L3.1 9.2l2-3.5 2.3.8a8 8 0 0 1 2-1.1L10 3Z" />
                    <circle cx="12" cy="12" r="3" />
                </svg>
            </button>
            <div className="beach_scene__dialogue" aria-live="polite">
                {needs_name && (
                    <div className="beach_scene__choices">
                        <label className="beach_scene__name_label" htmlFor="beach_player_name">
                            이야기 속에 남길 닉네임
                        </label>
                        <input
                            id="beach_player_name"
                            className="beach_scene__name_input"
                            type="text"
                            maxLength={12}
                            autoComplete="nickname"
                            placeholder="닉네임 입력"
                            value={player_name}
                            aria-invalid={Boolean(name_error)}
                            aria-describedby={name_error ? 'beach_name_error' : undefined}
                            onChange={(event) => {
                                set_player_name(event.target.value);
                                set_name_error('');
                            }}
                            onKeyDown={(event) => {
                                if (event.key === 'Enter' && !event.nativeEvent.isComposing && event.keyCode !== 229) {
                                    event.preventDefault();
                                    confirm_name();
                                }
                            }}
                        />
                        {name_error && (
                            <p className="beach_scene__name_error" id="beach_name_error" role="alert">
                                {name_error}
                            </p>
                        )}
                        <button type="button" onClick={confirm_name}>
                            이 이름으로 계속하기
                        </button>
                    </div>
                )}
                {line?.type === 'oath' && (
                    <div className="beach_scene__choices beach_scene__oath">
                        <strong className="beach_scene__oath_title">새로운 기사단장의 맹세</strong>
                        <p className="beach_scene__oath_example" id="beach_required_oath" onCopy={block_oath_transfer}>{required_oath}</p>
                        <label htmlFor="oath_input">위 문장을 띄어쓰기와 마침표까지 그대로 써 주세요.</label>
                        <textarea
                            id="oath_input"
                            className="beach_scene__name_input"
                            aria-describedby="beach_required_oath beach_oath_status"
                            maxLength={200}
                            value={oath}
                            onPaste={block_oath_transfer}
                            onDrop={block_oath_transfer}
                            onChange={(event) => {
                                set_oath_transfer_blocked(false);
                                set_oath(event.target.value);
                            }}
                            placeholder="이곳에 맹세를 입력해 주세요."
                        />
                        <span className="beach_scene__oath_count" id="beach_oath_status" data-match={oath_matches} aria-live="polite">
                            {oath_transfer_blocked ? '복사·붙여넣기 대신 문장을 직접 써 주세요.' : oath_matches ? '맹세문이 일치해요.' : oath && !required_oath.startsWith(oath) ? '예문과 다른 부분이 있어요.' : '문장을 완성하면 계속할 수 있어요.'}
                        </span>
                        <button type="button" disabled={!oath_matches} onClick={advance}>맹세합니다</button>
                    </div>
                )}
                {line?.type === 'choice' && (
                    <div className="beach_scene__choices">
                        {line.options.map((option, index) => (
                            <button key={option.text} type="button" onClick={() => {
                                set_beach_choices((previous) => [...previous, [position, index]]);
                                set_selected_reply([
                                    { speaker: 'player', text: option.text },
                                    ...option.reply.map((reply) => ({
                                        speaker: reply.sender === 'molala' ? '모라라' : reply.sender === 'player' ? 'player' : '',
                                        text: reply.text
                                    }))
                                ]);
                            }}>{option.text}</button>
                        ))}
                    </div>
                )}
                {!needs_name && !is_end && line?.type !== 'choice' && line?.type !== 'oath' && (
                    <button className="beach_scene__dialogue_button" type="button" onClick={advance} aria-label="대화 계속하기">
                        <span className="beach_scene__reading" key={position}>
                            {display_speaker && (
                                <span className="beach_scene__speaker">
                                    {display_speaker}
                                </span>
                            )}
                            <span className="beach_scene__line" key={position}>
                                {display_text}
                            </span>
                        </span>
                        <span className="beach_scene__hint" aria-hidden="true">▾</span>
                    </button>
                )}
                {is_end && (
                    <button
                        className="beach_scene__finish"
                        type="button"
                        onClick={finish}
                    >
                        <span>우리의 이야기 계속하기</span>
                        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                            <path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                )}
            </div>
            {settings_open && (
                <StartSettings
                    initial_preferences={preferences}
                    on_confirm={on_confirm_settings}
                    on_back={on_close_settings}
                    on_preview_volume={on_preview_volume}
                    on_request_return_title={ask_return_home}
                />
            )}
            <dialog
                className="beach_scene__home_confirm ui_dialog_panel"
                ref={home_dialog}
                aria-labelledby="beach_home_heading"
                aria-describedby="beach_home_description"
                onKeyDown={(event) => event.stopPropagation()}
            >
                <h2 id="beach_home_heading" ref={home_heading} tabIndex={-1}>메인으로 돌아갈까요?</h2>
                <p id="beach_home_description">여기까지 저장돼요. ‘이어하기’를 누르면 이 장면부터 계속할 수 있어요.</p>
                {home_error && <p role="alert">{home_error}</p>}
                <div className="ui_dialog_actions">
                    <button className="ui_button" type="button" onClick={() => home_dialog.current?.close()}>계속하기</button>
                    <button className="ui_button ui_button_primary" type="button" onClick={return_home}>메인으로</button>
                </div>
            </dialog>
        </section>
    );
}

export default BeachScenePage;
