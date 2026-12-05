import { ending_scripts } from '../data/ending_scripts.js';
import { useEffect, useState } from 'react';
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

function BeachScenePage({ on_complete, on_return_title }) {
    const [saved_game] = useState(() => load_game() || {});
    const [ending_type] = useState(() => get_ending_type(saved_game));
    const [position, set_position] = useState(() => Math.max(0, Number(saved_game.beach_position) || 0));
    const [player_name, set_player_name] = useState(() => typeof saved_game.player_name === 'string' ? saved_game.player_name.trim().slice(0, 12) : '');
    const [name_confirmed, set_name_confirmed] = useState(() => typeof saved_game.player_name === 'string' && Boolean(saved_game.player_name.trim()));
    const [name_error, set_name_error] = useState('');
    const [oath, set_oath] = useState(saved_game.oath || '');
    const [visible, set_visible] = useState(false);

    const [beach_choices, set_beach_choices] = useState(() => saved_game.beach_choices || []);
    const [selected_reply, set_selected_reply] = useState(() => saved_game.beach_reply || []);
    const lines = ending_scripts[ending_type];
    const is_end = position >= lines.length;
    const line = selected_reply[0] || lines[position];
    const needs_name = line?.type === 'name' && !name_confirmed;
    const is_meeting = true;
    const advance = () => {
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
    const character = images['beach_molala.png'];
    const expression_layers = [
        { cue: 'composed', src: images['beach_molala_face_composed.webp'] },
        { cue: 'soft', src: images['beach_molala_face_soft.webp'] }
    ];

    useEffect(() => {
        const frame = requestAnimationFrame(() => set_visible(true));

        return () => cancelAnimationFrame(frame);
    }, []);

    useEffect(() => {
        const previous = load_game() || {};

        save_game({
            ...previous,
            current_page: 'beach',
            beach_started: true,
            beach_position: position,
            player_name: name_confirmed ? player_name : '',
            beach_reply: selected_reply,
            beach_choices,
            oath,
            ending_type
        });
    }, [position, player_name, name_confirmed, ending_type, selected_reply, beach_choices, oath]);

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
            {character && ending_type !== 'bad' && is_meeting && (
                <div className="beach_scene__character" role="img" aria-label="해변에 서 있는 모라라">
                    <img src={character} alt="" draggable="false" />
                    {expression_layers.filter(({ src }) => src).map(({ cue, src }) => (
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
            <button
                className="beach_scene__home"
                type="button"
                onClick={on_return_title}
                aria-label="메인으로 돌아가기"
            >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="m4 10 8-6 8 6v9H4z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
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
                        <p className="beach_scene__oath_example">언제나 공주님의 곁에서 함께 이야기를 써 내려갈 것을 맹세합니다.</p>
                        <label htmlFor="oath_input">새로운 기사단장으로서의 맹세를 직접 입력해 주세요.</label>
                        <textarea id="oath_input" className="beach_scene__name_input" maxLength={200} value={oath} onChange={(event) => set_oath(event.target.value)} placeholder="이곳에 맹세를 입력해 주세요." />
                        <span className="beach_scene__oath_count">{oath.length} / 200</span>
                        <button type="button" disabled={!oath.trim()} onClick={advance}>맹세합니다</button>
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
        </section>
    );
}

export default BeachScenePage;
