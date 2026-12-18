import { get_choice_history } from '../utils/result_share.js';
import DiaryDialog from '../components/DiaryDialog.jsx';
import DialogClose from '../components/DialogClose.jsx';
import sunfish_crown from '../assets/images/death_crown_display.png';
import sunfish_body from '../assets/images/death_body_display.png';
import sunfish_spirit from '../assets/images/death_spirit_display.png';
import sunfish_still from '../assets/images/death_still_display.png';
import sunfish_sand from '../assets/images/death_beach_display.webp';
import PhoneStatusBar from '../components/PhoneStatusBar.jsx';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';

import { script_revision, script_v11 } from '../data/script_v1_1.js';

const YOUTUBE_EMBED_URL = 'https://www.youtube.com/embed/vGSh5jVzS2o';

const last_day = Math.max(...Object.keys(script_v11.story).map(Number));
const max_affection = Object.values(script_v11.story).reduce((total, events) => {
    return total + events.reduce((day_total, event) => {
        if (event.type !== 'choice' || !Array.isArray(event.options)) {
            return day_total;
        }

        return day_total + Math.max(0, ...event.options.map((option) => Number(option.affection) || 0));
    }, 0);
}, 0);
import { load_game, save_game } from '../utils/save_game.js';
import { remember_chat_photos } from '../utils/unlocks.js';
import { load_preferences, speed_options } from '../utils/preferences.js';

const image_modules = import.meta.glob(
    '../assets/images/**/*.{png,jpg,jpeg,webp,svg}',
    {
        eager: true,
        query: '?url',
        import: 'default'
    }
);

const image_map = Object.fromEntries(
    Object.entries(image_modules).map(([path, url]) => [
        path.split('/').pop(),
        url
    ])
);

const reaction_art = {
    correct: 'reaction_heart.svg',
    joke: 'reaction_laugh.svg',
    wrong: 'reaction_sad.svg',
    neutral: 'reaction_spark.svg'
};

const chat_image_dimensions = {
    'chat_wallpaper.png': [941, 1672],
    'day01_kingdom.png': [1448, 1086],
    'day02_room.png': [1448, 1086],
    'day03_beach.png': [1448, 1086],
    'day03_selfie.png': [1186, 2048],
    'day04_scrapbook.png': [1448, 1086],
    'day04_tiara.png': [1448, 1086],
    'day05_singing.png': [1086, 1448],
    'day05_stars.png': [1672, 941],
    'day06_invitation.png': [1448, 1086],
    'day06_outfit.png': [1086, 1448],
    'day07_festival.png': [1672, 941],
    'day07_meeting.png': [1086, 1448],
    'ending_bad.png': [1086, 1448],
    'ending_normal.png': [3840, 2400],
    'ending_true.png': [3840, 2400],
    'extra_seagull.png': [1448, 1086],
    'gallery_cover.png': [1448, 1086],
    'intro_beach.png': [941, 1672],
    'intro_hand.png': [941, 1671],
    'intro_phone.png': [932, 1688],
    'moon_empty.png': [1254, 1254],
    'moon_full.png': [1254, 1254],
    'moon_icon_base.png': [1254, 1254],
    'profile_molala.png': [1254, 1254],
    'profile_sunfish.png': [1254, 1254],
    'tiara_empty.png': [1024, 560],
    'tiara_full.png': [1024, 560],
    'title_bg.png': [941, 1672],
};

const sunfish_layers = [sunfish_body, sunfish_crown, sunfish_spirit];
const sunfish_prepared = new Map();
const sunfish_motion = () => window.matchMedia('(prefers-reduced-motion: reduce)');

function prepare_sunfish(src) {
    if (sunfish_prepared.has(src)) return sunfish_prepared.get(src);
    const image = new Image();
    image.decoding = 'async';
    image.src = src;
    const task = image.decode().then(() => image, (error) => {
        sunfish_prepared.delete(src);
        throw error;
    });
    sunfish_prepared.set(src, task);
    return task;
}

function SunfishCutin() {
    const art_ref = useRef(null);
    const [reduced, set_reduced] = useState(() => sunfish_motion().matches);
    const [art_state, set_art_state] = useState('loading');

    useEffect(() => {
        const preference = sunfish_motion();
        const change = () => {
            set_art_state('loading');
            set_reduced(preference.matches);
        };
        preference.addEventListener('change', change);
        return () => preference.removeEventListener('change', change);
    }, []);

    useEffect(() => {
        if (reduced) return;
        let active = true;
        const layers = Array.from(art_ref.current.querySelectorAll('.chat_page__death_layer'));
        Promise.all(layers.map((layer) => layer.decode())).then(() => {
            if (active) set_art_state('ready');
        }).catch(() => {
            if (active) set_art_state('fallback');
        });
        return () => {
            active = false;
        };
    }, [reduced]);

    return (
        <div className="chat_page__death_cutin" aria-hidden="true">
            <div className="chat_page__death_art" ref={art_ref} data-art-state={reduced ? 'fallback' : art_state}>
                {reduced || art_state === 'fallback' ? (
                    <img className="chat_page__death_still" src={sunfish_still} alt="" />
                ) : (
                    <>
                        <img className="chat_page__death_layer chat_page__death_body" src={sunfish_body} alt="" />
                        <img className="chat_page__death_layer chat_page__death_crown" src={sunfish_crown} alt="" />
                        <div className="chat_page__death_soul">
                            <img className="chat_page__death_layer chat_page__death_spirit" src={sunfish_spirit} alt="" />
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

function get_profile_image(has_selfie) {
    return image_map[has_selfie ? 'day03_selfie.png' : 'profile_sunfish.png'];
}

function get_initial_state() {
    const saved_data = load_game();

    if (saved_data?.current_page === 'chat') {
        const saved_story = script_v11.story;
        const saved_day = Number.isInteger(saved_data.day)
            ? Math.min(Math.max(saved_data.day, 1), last_day)
            : 1;

        const saved_messages = Array.isArray(saved_data.messages)
            ? saved_data.messages.filter(
                (message) => (
                    message &&
                    typeof message.text === 'string' &&
                    [
                        'molala',
                        'player',
                        'system',
                        'narration',
                        'image',
                        'music'
                    ].includes(message.sender)
                )
            )
            : [];

        const saved_step = Number.isInteger(saved_data.step)
            ? Math.min(
                Math.max(saved_data.step, 0),
                saved_story[saved_day].length
            )
            : 0;

        let saved_reply_queue = [];

        if (Array.isArray(saved_data.reply_queue)) {
            saved_reply_queue = saved_data.reply_queue.filter(
                (text) => typeof text === 'string' || (text && typeof text.text === 'string')
            );
        } else if (typeof saved_data.pending_reply === 'string') {
            saved_reply_queue = saved_data.pending_reply.split('\n');
        }

        return {
            script_revision,
            day: saved_day,
            wrong_count: saved_data.wrong_count || 0,
            day_start_affection: saved_data.day_start_affection || 0,
            step: saved_step,
            messages: saved_messages,
            affection: Number.isFinite(saved_data.affection)
                ? saved_data.affection
                : 0,
            key_choices: saved_data.key_choices || {},
            choice_history: get_choice_history(saved_data),
            message_speed: load_preferences().message_speed,
            reply_queue: saved_reply_queue,
            choice_pending: (
                saved_data.choice_pending === true ||
                saved_reply_queue.length > 0
            )
        };
    }

    return {
        script_revision,
        day: 1,
        wrong_count: 0,
        day_start_affection: 0,
        step: 0,
        messages: [],
        affection: 0,
        key_choices: {},
        choice_history: [],
        message_speed: load_preferences().message_speed,
        reply_queue: [],
        choice_pending: false
    };
}

function ChatPage({ on_return_title, on_enter_ending, on_open_settings, on_music_video_change, on_day_change, message_speed_preference, chat_mode_preference = 'manual', paused = false }) {
    const initial_state_ref = useRef(null);

    if (initial_state_ref.current === null) {
        initial_state_ref.current = get_initial_state();
    }

    const [game_state, set_game_state] = useState(
        initial_state_ref.current
    );

    const pressed_control_ref = useRef(null);
    const release_control = () => {
        if (pressed_control_ref.current) {
            pressed_control_ref.current.removeAttribute('data-pressed');
            pressed_control_ref.current = null;
        }
    };
    const press_control = (event) => {
        if (event.button !== 0) {
            return;
        }

        release_control();
        const button = event.target.closest('button:not([disabled])');
        if (button && event.currentTarget.contains(button)) {
            button.setAttribute('data-pressed', 'true');
            pressed_control_ref.current = button;
        }
    };
    const surface_press_handlers = {
        onPointerDown: press_control,
        onPointerUp: release_control,
        onPointerLeave: release_control,
        onPointerCancel: release_control,
        onLostPointerCapture: release_control
    };

    const [zoom_image, set_zoom_image] = useState(null);
    const zoom_dialog_ref = useRef(null);
    const zoom_trigger_ref = useRef(null);
    const zoom_title_ref = useRef(null);

    const open_zoom = (event, src, alt) => {
        event.stopPropagation();
        if (!src) {
            return;
        }

        zoom_trigger_ref.current = event.currentTarget;
        set_zoom_image({ src, alt });
    };

    const close_zoom = () => {
        zoom_dialog_ref.current?.close();
        set_zoom_image(null);
        zoom_trigger_ref.current?.focus({ preventScroll: true });
    };

    useEffect(() => {
        const dialog = zoom_dialog_ref.current;
        if (zoom_image && dialog && !dialog.open) {
            dialog.showModal();
            zoom_title_ref.current?.focus({ preventScroll: true });
        }
    }, [zoom_image]);
    const [easter_open, set_easter_open] = useState(false);
    const rapid_ref = useRef([]);
    const easter_time = useRef(0);
    const easter_opened_at = useRef(0);
    const [easter_can_close, set_easter_can_close] = useState(false);
    const tap_origin_ref = useRef(null);
    const tap_moved_ref = useRef(false);
    useEffect(() => {
        if (!easter_open) return;
        const timer = window.setTimeout(() => set_easter_can_close(true), 1200);
        return () => window.clearTimeout(timer);
    }, [easter_open]);
    const close_easter = () => {
        if (Date.now() - easter_opened_at.current >= 1200) {
            set_easter_open(false);
        }
    };
    const [opened_diary_day, set_opened_diary_day] = useState(null);
    const [show_profile, set_show_profile] = useState(false);
    const [profile_closing, set_profile_closing] = useState(false);
    const profile_close_timer = useRef(null);
    const profile_title_ref = useRef(null);
    const profile_trigger_ref = useRef(null);

    const open_profile = (event) => {
        profile_trigger_ref.current = event.currentTarget;
        set_show_profile(true);
    };
    const close_profile = () => {
        if (profile_close_timer.current !== null) return;
        const finish = () => {
            profile_close_timer.current = null;
            set_profile_closing(false);
            set_show_profile(false);
            profile_trigger_ref.current?.focus({ preventScroll: true });
        };
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            finish();
        } else {
            set_profile_closing(true);
            profile_close_timer.current = window.setTimeout(finish, 180);
        }
    };

    useEffect(() => () => window.clearTimeout(profile_close_timer.current), []);
    useEffect(() => {
        if (show_profile) profile_title_ref.current?.focus({ preventScroll: true });
    }, [show_profile]);
    const [reaction, set_reaction] = useState(null);
    const [choice_reaction_pending, set_choice_reaction_pending] = useState(false);
    const [show_return_confirm, set_show_return_confirm] = useState(false);
    const [day_transition, set_day_transition] = useState(null);
    const [show_tiara_dialog, set_show_tiara_dialog] = useState(false);
    const [show_music_video, set_show_music_video] = useState(false);

    const video_title_ref = useRef(null);
    const video_trigger_ref = useRef(null);
    const toggle_music_video = (is_open, trigger) => {
        if (is_open) {
            video_trigger_ref.current = trigger;
        } else {
            video_trigger_ref.current?.focus({ preventScroll: true });
        }
        on_music_video_change?.(is_open);
        set_show_music_video(is_open);
    };

    useEffect(() => {
        if (show_music_video) {
            video_title_ref.current?.focus({ preventScroll: true });
        }
    }, [show_music_video]);

    const [loaded_selfie_ids, set_loaded_selfie_ids] = useState(() => new Set());

    const scroll_ref = useRef(null);
    const follow_latest_ref = useRef(true);
    const last_scrolled_message_ref = useRef(initial_state_ref.current.messages.at(-1) ?? null);
    const restored_messages_ref = useRef(null);

    if (restored_messages_ref.current === null) {
        restored_messages_ref.current = new Set(initial_state_ref.current.messages);
    }

    const restored_count = restored_messages_ref.current.size;
    const image_scroll_ref = useRef(null);
    const tiara_light_ref = useRef(null);
    const tiara_progress_ref = useRef(null);
    const timer_ref = useRef(null);
    const transition_timer_ref = useRef([]);
    const pending_action_ref = useRef(null);
    const choice_locked_ref = useRef(false);
    const state_ref = useRef(game_state);

    const message_id_ref = useRef(
        game_state.messages.reduce(
            (maximum, message) => Math.max(
                maximum,
                Number(message.id) || 0
            ),
            0
        ) + 1
    );

    state_ref.current = game_state;

    const {
        day,
        step,
        messages,
        affection,
        message_speed,
        reply_queue,
        choice_pending
    } = game_state;

    useEffect(() => {
        remember_chat_photos(messages);
    }, [messages]);

    const selfie_message_index = messages.findIndex((message) => (
        message.sender === 'image' && message.image === 'day03_selfie.png'
    ));
    const selfie_message = selfie_message_index >= 0
        ? messages[selfie_message_index]
        : null;
    const selfie_is_visible = Boolean(
        selfie_message && loaded_selfie_ids.has(selfie_message.id)
    );

    useEffect(() => {
        on_day_change?.(day);
    }, [day, on_day_change]);

    const current_story = script_v11.story[day] ?? [];
    const current_step = current_story[step];
    const start_first_line = day === 1 && step === 0 && messages.length === 0 &&
        current_step?.type === 'message' && !choice_pending;

    const day_progress = current_story.length > 0
        ? Math.min(step / current_story.length, 1)
        : 0;
    const tiara_progress = Math.min(
        Math.max(((day - 1) + day_progress) / last_day, 0),
        1
    );

    useEffect(() => {
        const tiara_light = tiara_light_ref.current;

        if (!tiara_light) {
            return;
        }

        const previous_progress = tiara_progress_ref.current;
        const next_progress = tiara_progress;
        const mask_at = (progress) => {
            const top = Math.max(0, Math.min(100, 110 * progress - 5));
            const bottom = Math.max(0, Math.min(100, 110 * progress + 5));

            return `polygon(0 0, ${top}% 0, ${bottom}% 100%, 0 100%)`;
        };

        if (previous_progress === null) {
            gsap.set(tiara_light, {
                clipPath: mask_at(next_progress)
            });
        } else {
            gsap.fromTo(
                tiara_light,
                {
                    clipPath: mask_at(previous_progress)
                },
                {
                    clipPath: mask_at(next_progress),
                    duration: 1.4,
                    ease: 'power2.inOut',
                    overwrite: true
                }
            );
        }

        tiara_progress_ref.current = next_progress;


        return () => {
            gsap.killTweensOf(tiara_light);
        };
    }, [tiara_progress]);

    const wrong_count = game_state.wrong_count || 0;
    const is_dead = wrong_count >= 3;

    useEffect(() => {
        if (wrong_count !== 2) return;
        const files = sunfish_motion().matches ? [sunfish_still] : sunfish_layers;
        for (const src of [sunfish_sand, ...files]) {
            prepare_sunfish(src).catch(() => {});
        }
    }, [wrong_count]);
    const is_choice = current_step?.type === 'choice';
    const restored_choice = restored_count > 0 &&
        step === initial_state_ref.current.step &&
        day === initial_state_ref.current.day &&
        messages === initial_state_ref.current.messages;
    const [ready_choice_messages, set_ready_choice_messages] = useState(null);
    const choices_visible = is_choice && !choice_pending &&
        (restored_choice || ready_choice_messages === messages);

    useEffect(() => {
        if (!is_choice || choice_pending || restored_choice) {
            return;
        }

        const timer = window.setTimeout(() => set_ready_choice_messages(messages), 500);

        return () => window.clearTimeout(timer);
    }, [day, step, is_choice, choice_pending, restored_choice, messages]);
    const is_day_complete = !current_step && !choice_pending;
    const is_game_complete = is_day_complete && day === last_day;
    const completed_days = Math.max(0, day - Number(!is_day_complete || is_dead));

    const clear_pending = useCallback(() => {
        if (timer_ref.current !== null) {
            clearTimeout(timer_ref.current);
            timer_ref.current = null;
        }

        pending_action_ref.current = null;
    }, []);

    const run_pending = useCallback(() => {
        const action = pending_action_ref.current;

        if (!action) {
            return;
        }

        clear_pending();
        action();
    }, [clear_pending]);

    const schedule_action = useCallback((action, delay, start_immediately = false) => {
        clear_pending();

        pending_action_ref.current = action;

        if (start_immediately || chat_mode_preference === 'auto') {
            timer_ref.current = setTimeout(() => {
                run_pending();
            }, delay);
        }
    }, [clear_pending, run_pending, chat_mode_preference]);

    const update_game = useCallback((updater) => {
        const next_state = updater(state_ref.current);

        state_ref.current = next_state;

        save_game({
            ...next_state,
            current_page: 'chat',
            pending_reply: null,
            is_finished: next_state.ending_confirmed === true
        });

        set_game_state(next_state);
    }, []);

    useEffect(() => {
        if (!message_speed_preference || state_ref.current.message_speed === message_speed_preference) {
            return;
        }

        update_game((previous) => ({
            ...previous,
            message_speed: message_speed_preference
        }));
    }, [message_speed_preference, update_game]);

    useEffect(() => {
        return () => {
            clear_pending();
            transition_timer_ref.current.forEach(clearTimeout);
        };
    }, [clear_pending]);

    useEffect(() => {
        save_game({
            ...state_ref.current,
            current_page: 'chat',
            pending_reply: null,
            is_finished: state_ref.current.ending_confirmed === true
        });
    }, [is_game_complete]);

    useEffect(() => {
        if (day_transition || is_day_complete || is_dead || paused || zoom_image || easter_open || show_profile || show_tiara_dialog || show_music_video || show_return_confirm) {
            return;
        }

        if (choice_pending) {
            if (choice_reaction_pending) {
                return;
            }

            if (reply_queue.length === 0) {
                update_game((previous) => ({
                    ...previous,
                    choice_pending: false,
                    step: previous.step + 1
                }));

                choice_locked_ref.current = false;
                return;
            }

            schedule_action(() => {
                update_game((previous) => ({
                    ...previous,
                    messages: [
                        ...previous.messages,
                        {
                            id: message_id_ref.current++,
                            sender: previous.reply_queue[0]?.sender || 'molala',
                            text: previous.reply_queue[0]?.text ?? previous.reply_queue[0],
                            day: previous.day
                        }
                    ],
                    reply_queue: previous.reply_queue.slice(1)
                }));
            }, speed_options[message_speed]);

            return clear_pending;
        }

        if (current_step?.type === 'choice') {
            return;
        }

        if (current_step) {
            schedule_action(() => {
                update_game((previous) => ({
                    ...previous,
                    messages: [
                        ...previous.messages,
                        {
                            id: message_id_ref.current++,
                            sender: current_step.type === 'message'
                                ? current_step.sender
                                : current_step.type,
                            text: current_step.text ?? '',
                            image: current_step.image ?? null,
                            title: current_step.title ?? null,
                            day: previous.day
                        }
                    ],
                    step: previous.step + 1
                }));
            }, start_first_line ? 170 : speed_options[message_speed], start_first_line);

            return clear_pending;
        }
    }, [
        day,
        step,
        choice_pending,
        choice_reaction_pending,
        reply_queue,
        message_speed,
        current_step,
        start_first_line,
        is_day_complete,
        day_transition,
        is_dead,
        paused,
        zoom_image,
        easter_open,
        show_profile,
        show_tiara_dialog,
        show_music_video,
        show_return_confirm,
        schedule_action,
        clear_pending,
        update_game
    ]);

    useLayoutEffect(() => {
        const conversation = scroll_ref.current;
        const latest_message = messages.at(-1);
        if (!conversation || !latest_message || !follow_latest_ref.current) return;

        const is_new = last_scrolled_message_ref.current !== latest_message;
        last_scrolled_message_ref.current = latest_message;

        if (is_new && latest_message.sender === 'image') {
            const image_event = Array.from(conversation.querySelectorAll('.chat_page__image_event')).at(-1);
            if (image_event) {
                image_scroll_ref.current = latest_message.id;
                const top = conversation.scrollTop + image_event.getBoundingClientRect().top - conversation.getBoundingClientRect().top;
                conversation.scrollTo({ top: Math.max(0, top - 16), behavior: 'instant' });
            }
            return;
        }

        if (latest_message.sender === 'image' && !is_choice && !is_day_complete) return;
        const top = Math.max(0, conversation.scrollHeight - conversation.clientHeight);
        if (Math.abs(conversation.scrollTop - top) > 1) {
            conversation.scrollTo({ top, behavior: 'instant' });
        }
    }, [messages, restored_count, is_choice, choice_pending, choice_reaction_pending, is_day_complete, choices_visible]);

    const record_chat_scroll = (event) => {
        const conversation = event.currentTarget;
        follow_latest_ref.current = conversation.scrollHeight - conversation.clientHeight - conversation.scrollTop <= 32;
    };

    useEffect(() => {
        if (!reaction) {
            return;
        }

        // CSS 애니메이션 완료 여부와 무관하게 다음 대화 진행을 보장한다.
        const timeout_id = window.setTimeout(() => {
            set_reaction(null);
            set_choice_reaction_pending(false);
        }, 1600);

        return () => {
            window.clearTimeout(timeout_id);
        };
    }, [reaction]);

    const handle_skip = () => {
        if (day_transition || is_day_complete || is_dead || paused || zoom_image || easter_open || show_profile || show_tiara_dialog || show_music_video || show_return_confirm) {
            return;
        }

        follow_latest_ref.current = true;
        const now = Date.now();
        rapid_ref.current = [...rapid_ref.current.filter((time) => now - time < 1200), now];
        if (rapid_ref.current.length >= 7 && now - easter_time.current > 30000) {
            easter_time.current = now;
            rapid_ref.current = [];
            easter_opened_at.current = now;
            set_easter_can_close(false);
            set_easter_open(true);
            return;
        }
        run_pending();
    };

    const can_tap_advance = !start_first_line && chat_mode_preference === 'manual' && (!is_choice || choice_pending) && !is_day_complete && !is_dead && !choice_reaction_pending && !day_transition;
    const handle_message_tap = (event) => {
        if (event.target.closest('button, a, input, [role="button"]') || tap_moved_ref.current) return;
        handle_skip();
    };

    const handle_choice = (option) => {
        if (
            day_transition ||
            choice_locked_ref.current ||
            !choices_visible
        ) {
            return;
        }

        choice_locked_ref.current = true;
        follow_latest_ref.current = true;

        const replies = Array.isArray(option.reply)
            ? option.reply
            : String(option.reply ?? '').split('\n');

        const valid_replies = replies.filter(
            (text) => (typeof text === 'string' && text.length > 0) || Boolean(text?.text)
        );

        update_game((previous) => ({
            ...previous,
            wrong_count: (previous.wrong_count || 0) + (option.choice_kind === 'wrong' ? 1 : 0),
            affection: Math.min(max_affection, Math.max(0, previous.affection + (Number(option.affection) || 0))),
            key_choices: option.key_choice
                ? {
                    ...(previous.key_choices || {}),
                    [previous.day]: option.key_choice
                }
                : (previous.key_choices || {}),
            messages: [
                ...previous.messages,
                {
                    id: message_id_ref.current++,
                    sender: 'player',
                    text: option.text,
                    day: previous.day
                }
            ],
            choice_history: [...previous.choice_history, [previous.day, previous.step, current_step.options.indexOf(option)]],
            reply_queue: valid_replies,
            choice_pending: true
        }));

        set_choice_reaction_pending(true);
        set_reaction({

            id: message_id_ref.current++,
            kind: option.choice_kind,
            description: ({ correct: '좋아해요', joke: '빵 터졌어요', wrong: '아쉬워해요' })[option.choice_kind] || '반응',
            emoji: ({ correct: '💗', joke: '😆', wrong: '😞', neutral: '✨' })[option.choice_kind] || '✨',
            value: Number(option.affection || 0)
        });
    };

    const handle_return_title = () => {
        clear_pending();
        set_choice_reaction_pending(false);
        set_reaction(null);
        transition_timer_ref.current.forEach(clearTimeout);
        transition_timer_ref.current = [];
        set_show_return_confirm(false);
        on_return_title?.();
    };

    const handle_enter_ending = () => {
        if (!is_game_complete || choice_reaction_pending || day_transition) {
            return;
        }

        clear_pending();
        update_game((previous) => ({
            ...previous,
            beach_started: true
        }));
        on_enter_ending?.();
    };

    const can_show_diary = is_day_complete && !is_game_complete && !is_dead && !day_transition;
    const diary_open = can_show_diary && opened_diary_day === day && !paused && !show_profile &&
        !zoom_image && !easter_open && !show_tiara_dialog && !show_music_video && !show_return_confirm;

    const handle_next_day = () => {
        if (!diary_open || transition_timer_ref.current.length || day_transition || !is_day_complete || is_game_complete) {
            return;
        }

        clear_pending();
        const next_day = day + 1;
        set_day_transition({ day: next_day, phase: 'enter' });

        const change_timer = window.setTimeout(() => {
            update_game((previous) => ({
                ...previous,
                day: next_day,
                wrong_count: 0,
                day_start_affection: previous.affection,
                step: 0,
                reply_queue: [],
                choice_pending: false,
                messages: [
                    ...previous.messages,
                    {
                        id: message_id_ref.current++,
                        sender: 'system',
                        text: `1월 ${next_day + 2}일 DAY ${next_day}`,
                        day: next_day
                    }
                ]
            }));
            set_day_transition({ day: next_day, phase: 'leave' });
        }, 1550);

        const finish_timer = window.setTimeout(() => {
            set_day_transition(null);
            transition_timer_ref.current = [];
        }, 2150);

        transition_timer_ref.current = [change_timer, finish_timer];
    };

    const handle_chat_image_load = (event, message_id) => {
        if (event.currentTarget.getAttribute('src') === image_map['day03_selfie.png']) {
            set_loaded_selfie_ids((previous) => {
                if (previous.has(message_id)) {
                    return previous;
                }

                const next = new Set(previous);
                next.add(message_id);
                return next;
            });
        }

        const container = scroll_ref.current;

        if (!container || image_scroll_ref.current !== message_id) {
            return;
        }

        // 이미지의 공간은 원본 비율로 미리 확보되어 있으므로
        // 로드 완료 후에는 스크롤을 다시 이동시키지 않는다.
        image_scroll_ref.current = null;
    };

    const render_message = (message, history_day, message_index) => {
        const restored = restored_messages_ref.current.has(message);
        if (message.sender === 'system') {
            return (
                <div
                    className="chat_page__date"
                    key={message.id ?? message_index}
                    data-restored={restored || undefined}
                >
                    {message.text}
                </div>
            );
        }

        if (message.sender === 'narration') {
            return (
                <div
                    className="chat_page__narration"
                    key={message.id ?? message_index}
                    data-restored={restored || undefined}
                >
                    {message.text}
                </div>
            );
        }

        if (message.sender === 'music') {
            return (
                <button
                    type="button"
                    className="chat_page__music_event"
                    key={message.id ?? message_index}
                    data-restored={restored || undefined}
                    aria-label={`${message.title || '백일몽'} 영상 재생 팝업 열기`}
                    onClick={(event) => toggle_music_video(true, event.currentTarget)}
                >
                    <span className="chat_page__music_icon" aria-hidden="true">♫</span>
                    <div className="chat_page__music_details">
                        <strong>{message.title || '백일몽'}</strong>
                        <span>터치하여 영상 보기</span>
                        <div className="chat_page__music_wave" aria-hidden="true">
                            <span />
                            <span />
                            <span />
                            <span />
                            <span />
                            <span />
                            <span />
                        </div>
                    </div>
                    <span className="chat_page__music_play" aria-hidden="true">▶</span>
                </button>
            );
        }

        if (message.sender === 'image') {
            const image_url = image_map[message.image];

            return (
                <div
                    className="chat_page__image_event"
                    key={message.id ?? message_index}
                    data-restored={restored || undefined}
                >
                    {image_url ? (
                        <button
                            type="button"
                            className="chat_page__image_button"
                            aria-label={`${message.text || '모라라가 보낸 사진'} 확대`}
                            onClick={(event) => open_zoom(event, image_url, message.text || '모라라가 보낸 사진')}
                        >
                            <img
                                src={image_url}
                                alt={message.text || '모라라가 보낸 사진'}
                                loading="eager"
                                decoding="async"
                                width={chat_image_dimensions[message.image]?.[0]}
                                height={chat_image_dimensions[message.image]?.[1]}
                                onLoad={(event) => handle_chat_image_load(event, message.id)}
                            />
                        </button>
                    ) : (
                        <div className="chat_page__image_placeholder">
                            이미지를 찾을 수 없습니다: {message.image}
                        </div>
                    )}
                </div>
            );
        }

        return (
            <div
                className={`chat_page__message chat_page__message_${message.sender}`}
                key={message.id ?? message_index}
                data-restored={restored || undefined}
            >
                {message.sender === 'molala' && (
                    <div className="chat_page__message_avatar">
                        <img
                            src={get_profile_image(selfie_is_visible && message_index > selfie_message_index)}
                            alt="모라라 공주님♡ 프로필"
                            style={{
                                display: 'block',
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                borderRadius: '50%'
                            }}
                        />
                    </div>
                )}

                <div className="chat_page__bubble">
                    {message.text}
                </div>
            </div>
        );
    };

    return (
        <section className="chat_page" data-restored-chat={restored_count > 0 || undefined} style={{ position: 'relative' }}>
            <header className="chat_page__header">
                <PhoneStatusBar date_label={`1월 ${day + 2}일 · DAY ${day}`} />
                <div className="chat_page__header_main">
                <div className="chat_page__avatar_reaction_wrap">
                    <button type="button" className="chat_page__avatar chat_page__profile_trigger" aria-label="모라라 프로필 보기" onClick={open_profile}>
                    <img
                        src={get_profile_image(selfie_is_visible)}
                        alt="모라라 공주님♡ 프로필"
                        style={{
                            display: 'block',
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            borderRadius: '50%'
                        }}
                    />
                    </button>
                    {reaction && (
                        <div className="chat_page__profile_burst" data-kind={reaction.kind} key={reaction.id} aria-hidden="true">
                            {['small', 'main', 'side'].map((size) => (
                                <img
                                    key={size}
                                    className={`chat_page__burst_emoji chat_page__burst_emoji_${size}`}
                                    src={image_map[reaction_art[reaction.kind] || reaction_art.neutral]}
                                    alt=""
                                    draggable={false}
                                />
                            ))}
                        </div>
                    )}

                </div>

                <button type="button" className="chat_page__profile chat_page__profile_trigger" onClick={open_profile}>
                    <strong>모라라 공주님♡</strong>
                    <small>산호왕국 · 프로필 보기</small>
                </button>

                <button
                    type="button"
                    className="chat_page__tiara_progress"
                    onClick={() => set_show_tiara_dialog(true)}
                    aria-label="달빛 충전도 확인"
                    title="달빛 충전도 확인"
                >
                    <span className="tiara_pictogram" aria-hidden="true" />
                    <div className="chat_page__tiara_light_mask" ref={tiara_light_ref}>
                        <span className="tiara_pictogram tiara_pictogram_lit" aria-hidden="true" />
                    </div>
                </button>

                <div className="chat_page__affection">
                    <span>💕</span>
                    <strong>{affection}</strong>
                </div>
                <button
                    type="button"
                    className="chat_page__settings_button"
                    onClick={on_open_settings}
                    aria-label="게임 설정"
                    title="게임 설정"
                >
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M10 2h4l.6 2.4a8 8 0 0 1 2 1.1l2.3-.8 2 3.5-1.8 1.7a8 8 0 0 1 0 2.3l1.8 1.7-2 3.5-2.3-.8a8 8 0 0 1-2 1.1L14 20h-4l-.6-2.4a8 8 0 0 1-2-1.1l-2.3.8-2-3.5 1.8-1.7a8 8 0 0 1 0-2.3L3.1 8.1l2-3.5 2.3.8a8 8 0 0 1 2-1.1L10 2Z" />
                        <circle cx="12" cy="11" r="3" />
                    </svg>
                </button>


                </div>
            <div className="chat_page__affection_progress">
                <div className="chat_page__affection_progress_label">
                    <span>모라라와의 관계</span>
                    <strong>{affection} / {max_affection}점</strong>
                </div>
                <div
                    className="chat_page__affection_progress_track"
                    role="progressbar"
                    aria-label="호감도"
                    aria-valuemin={0}
                    aria-valuemax={max_affection}
                    aria-valuenow={Math.min(max_affection, Math.max(0, affection))}
                >
                    <div
                        className="chat_page__affection_progress_fill"
                        style={{ width: `${max_affection > 0 ? Math.min(100, Math.max(0, affection / max_affection * 100)) : 0}%` }}
                    />
                </div>
            </div>

            </header>

            <span className="chat_page__reaction_announcement" role="status" aria-atomic="true">{reaction?.description || ''}</span>

            <div className="chat_page__conversation">

            <div
                className={`chat_page__messages${choices_visible ? ' chat_page__messages_has_choices' : ''}`}
                ref={scroll_ref}
                onScroll={record_chat_scroll}
                tabIndex={can_tap_advance ? 0 : -1}
                aria-label="대화 기록"
                aria-describedby={can_tap_advance ? 'molala_tap_hint' : undefined}
                onPointerDown={(event) => {
                    tap_origin_ref.current = [event.clientX, event.clientY];
                    tap_moved_ref.current = false;
                }}
                onPointerMove={(event) => {
                    const origin = tap_origin_ref.current;
                    if (origin && Math.hypot(event.clientX - origin[0], event.clientY - origin[1]) > 9) tap_moved_ref.current = true;
                }}
                onPointerCancel={() => { tap_moved_ref.current = true; tap_origin_ref.current = null; }}
                onPointerUp={() => { tap_origin_ref.current = null; }}
                onClick={handle_message_tap}
                onKeyDown={(event) => {
                    if (!can_tap_advance || event.target !== event.currentTarget || event.repeat || !['Enter', ' '].includes(event.key)) return;
                    event.preventDefault();
                    handle_skip();
                }}
            >
                {messages.map((message, index) => {
                    const previous_day_markers = messages
                        .slice(0, index + 1)
                        .filter((item) => (
                            item.sender === 'system' &&
                            /^DAY \d+$/.test(item.text)
                        ));

                    const latest_marker = previous_day_markers.at(-1);
                    const history_day = latest_marker
                        ? Number(latest_marker.text.replace('DAY ', ''))
                        : 1;

                    return render_message(message, history_day, index);
                })}

            </div>
                {can_tap_advance && (
                    <button id="molala_tap_hint" className="chat_page__tap_hint" type="button" onClick={handle_skip}>
                        대화창을 터치해 계속
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                            <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                )}
            </div>

            <footer className="chat_page__footer" {...surface_press_handlers}>
                {choices_visible && (
                    <div className="chat_page__choice_reveal" data-restored={restored_choice || undefined}>
                    <div className="chat_page__choices">
                        {current_step.options.map((option) => (
                            <button
                                className="chat_page__choice"
                                type="button"
                                key={option.text}
                                onClick={() => handle_choice(option)}
                            >
                                <span>{option.text}</span>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                                    <path d="M4 12h14m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                        ))}
                    </div>
                    </div>
                )}

                {can_show_diary && !diary_open && (
                    <button
                        className="chat_page__choice chat_page__next_day_button"
                        type="button"
                        onClick={() => set_opened_diary_day(day)}
                    >
                        오늘의 일기 보기
                    </button>
                )}

                {is_game_complete && !choice_reaction_pending && (
                    <button
                        className="chat_page__choice chat_page__ending_button"
                        type="button"
                        onClick={handle_enter_ending}
                    >
                        바다로 가자
                    </button>
                )}

                {(!is_choice || choice_pending) && !is_day_complete && chat_mode_preference === 'auto' && (
                    <div className="chat_page__waiting" role="status">
                        자동으로 대화가 진행됩니다.
                    </div>
                )}
            </footer>

            {diary_open && (
                <DiaryDialog
                    key={day}
                    day={day}
                    text={script_v11.diaries[day] || ''}
                    on_close={() => set_opened_diary_day(null)}
                    on_continue={handle_next_day}
                />
            )}

            {is_dead && (
                <div className="chat_page__return_overlay chat_page__death_overlay ui_dialog_backdrop">
                    <div className="chat_page__return_dialog ui_dialog_panel" role="dialog" aria-modal="true" aria-labelledby="sunfish_death_title">
                        <SunfishCutin />
                        <strong id="sunfish_death_title">개복치 돌연사!</strong>
                        <p>오늘의 이야기를 다시 시작해 볼까요?</p>
                        <div className="chat_page__return_actions ui_dialog_actions">
                        <button className="ui_button ui_button_primary" type="button" onClick={() => {
                            clear_pending();
                            choice_locked_ref.current = false;
                            set_reaction(null);
                            set_choice_reaction_pending(false);
                            update_game((previous) => ({
                                ...previous,
                                step: 0,
                                affection: previous.day_start_affection || 0,
                                wrong_count: 0,
                                messages: previous.messages.filter((message) => message.day < previous.day),
                                choice_history: previous.choice_history.filter(([choice_day]) => choice_day < previous.day),
                                key_choices: Object.fromEntries(Object.entries(previous.key_choices).filter(([choice_day]) => Number(choice_day) < previous.day)),
                                reply_queue: [],
                                choice_pending: false
                            }));
                        }}>오늘 다시 시작하기</button>
                        </div>
                    </div>
                </div>
            )}

            {day_transition && (
                <div
                    className={`chat_page__day_transition chat_page__day_transition_${day_transition.phase}`}
                    role="status"
                    aria-live="polite"
                >
                    <div className="chat_page__day_transition_content">
                        <span className="chat_page__day_transition_star" aria-hidden="true">✦</span>
                        <span className="chat_page__day_transition_caption">THE NEXT DAY</span>
                        <strong className="chat_page__day_transition_title">DAY {day_transition.day}</strong>
                        <span className="chat_page__day_transition_date">1월 {day_transition.day + 2}일</span>
                        <span className="chat_page__day_transition_line" aria-hidden="true" />
                    </div>
                </div>
            )}

            {zoom_image && (
                <dialog
                    ref={zoom_dialog_ref}
                    className="molala_image_viewer"
                    aria-label="이미지 확대"
                    onCancel={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        close_zoom();
                    }}
                    onClick={(event) => {
                        event.stopPropagation();
                        if (event.target === event.currentTarget) {
                            close_zoom();
                        }
                    }}
                >
                    <span className="molala_image_viewer__focus" tabIndex={-1} ref={zoom_title_ref}>이미지 확대</span>
                    <div className="molala_image_viewer__media">
                        <button type="button" aria-label="닫기" onClick={close_zoom}>
                            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                            </svg>
                        </button>
                        <img src={zoom_image.src} alt={zoom_image.alt} draggable="false" />
                    </div>
                </dialog>
            )}
            {easter_open && (
                <div className="molala_media_overlay" role="dialog" aria-modal="true" aria-label="이스터 에그">
                    <div className="molala_easter ui_dialog_panel" onClick={(event) => event.stopPropagation()}>
                        <DialogClose on_close={close_easter} disabled={!easter_can_close} />
                        <img src={image_map['eastegg.png']} alt="이스터 에그 일러스트" />
                        <p>아니 단장아!! 답장 좀 천천히 읽으라고!!</p>
                        <button className="molala_easter__confirm ui_button ui_button_primary" type="button" disabled={!easter_can_close} onClick={close_easter}>알겠습니다, 공주님.</button>
                    </div>
                </div>
            )}
            {show_profile && (
                <section
                    className={`messenger_profile${profile_closing ? ' messenger_profile_closing' : ''}`}
                    role="dialog"
                    aria-modal="true"
                    aria-label="모라라 프로필"
                    onClick={(event) => event.stopPropagation()}
                    onKeyDown={(event) => {
                        if (event.key === 'Escape' && !zoom_image) close_profile();
                    }}
                >
                    <DialogClose on_close={close_profile} />
                    <div className="messenger_profile__identity">
                        <button type="button" className="messenger_profile__photo" aria-label="프로필 사진 확대" onClick={(event) => open_zoom(event, get_profile_image(selfie_is_visible), '모라라 프로필')}>
                            <img src={get_profile_image(selfie_is_visible)} alt="모라라 프로필" />
                        </button>
                        <h2 tabIndex={-1} ref={profile_title_ref}>모라라 공주님♡</h2>
                        <p>산호왕국의 공주님</p>
                    </div>
                    <div className="messenger_profile__details">
                        <div><small>함께한 시간</small><strong>{completed_days}일</strong></div>
                        <div><small>호감도</small><strong>{affection}점</strong></div>
                        <div><small>달빛</small><strong>{Math.round(tiara_progress * 100)}%</strong></div>
                    </div>
                    <button type="button" className="messenger_profile__chat" onClick={close_profile}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20 11a8 8 0 0 1-8 8H8l-4 2 1-5a8 8 0 1 1 15-5Z" /></svg>
                        대화하기
                    </button>
                </section>
            )}
            {show_music_video && (
                <div
                    className="chat_page__video_overlay ui_dialog_backdrop"
                    role="presentation"
                    onClick={() => toggle_music_video(false)}
                >
                    <div
                        className="chat_page__video_dialog ui_dialog_panel ui_dialog_panel_media"
                        role="dialog"
                        aria-modal="true"
                        aria-label="백일몽 영상 재생"
                        onKeyDown={(event) => {
                            if (event.key === 'Escape') {
                                event.stopPropagation();
                                toggle_music_video(false);
                            }
                        }}
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="chat_page__video_header">
                            <strong tabIndex={-1} ref={video_title_ref}>백일몽</strong>
                            <button
                                type="button"
                                aria-label="영상 닫기"
                                onClick={() => toggle_music_video(false)}
                            >
                                ×
                            </button>
                        </div>
                        <div className="chat_page__video_player">
                            <iframe
                                src={`${YOUTUBE_EMBED_URL}?playsinline=1&rel=0`}
                                title="백일몽 YouTube 영상"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            />
                        </div>
                    </div>
                </div>
            )}

            {show_tiara_dialog && (
                <div className="chat_page__moon_overlay ui_dialog_backdrop" onClick={() => set_show_tiara_dialog(false)} role="presentation">
                    <div className="chat_page__moon_dialog ui_dialog_panel" role="dialog" aria-modal="true" aria-labelledby="moon_dialog_title" onClick={(event) => event.stopPropagation()}>
                        <DialogClose on_close={() => set_show_tiara_dialog(false)} />
                        <span className="chat_page__moon_eyebrow">MOONLIGHT</span>
                        <h2 id="moon_dialog_title">달빛 충전도</h2>
                        <div className="chat_page__moon_art" aria-hidden="true">
                            <span className="tiara_pictogram" />
                            <div
                                className="chat_page__moon_art_light"
                                style={{
                                    clipPath: `polygon(0 0, ${Math.max(0, Math.min(100, 110 * tiara_progress - 5))}% 0, ${Math.max(0, Math.min(100, 110 * tiara_progress + 5))}% 100%, 0 100%)`
                                }}
                            >
                                <span className="tiara_pictogram tiara_pictogram_lit" />
                            </div>
                        </div>
                        <strong className="chat_page__moon_percent">{Math.round(tiara_progress * 100)}%</strong>
                        <div className="chat_page__moon_track" role="progressbar" aria-label="달빛 충전도" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(tiara_progress * 100)}>
                            <div className="chat_page__moon_track_fill" style={{ width: `${Math.round(tiara_progress * 100)}%` }} />
                        </div>
                        <p>이야기가 이어질수록 티아라에 달빛이 차올라요.</p>
                    </div>
                </div>
            )}

            {show_return_confirm && (
                <div className="chat_page__return_overlay ui_dialog_backdrop" role="presentation" onClick={() => set_show_return_confirm(false)}>
                    <div className="chat_page__return_dialog ui_dialog_panel" role="dialog" aria-modal="true" aria-labelledby="return_title" onClick={(event) => event.stopPropagation()}>
                        <DialogClose on_close={() => set_show_return_confirm(false)} />
                        <strong id="return_title">처음으로 돌아갈까요?</strong>
                        <p>지금까지의 대화는 저장되어 있어요.</p>
                        <div className="chat_page__return_actions ui_dialog_actions">
                            <button className="ui_button" type="button" onClick={() => set_show_return_confirm(false)}>계속하기</button>
                            <button className="ui_button ui_button_primary" type="button" onClick={handle_return_title}>타이틀로</button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default ChatPage;
