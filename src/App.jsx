import chat_wallpaper from './assets/images/chat_wallpaper_coral.png';
import profile_sunfish from './assets/images/profile_sunfish.png';
import selfie from './assets/images/day03_selfie.png';
import beach_background from './assets/images/beach_evening.png';
import beach_character from './assets/images/beach_molala.png';
import beach_face_composed from './assets/images/beach_molala_face_composed.webp';
import beach_face_soft from './assets/images/beach_molala_face_soft.webp';
import ending_normal from './assets/images/ending_normal.png';
import ending_true from './assets/images/ending_true.png';
import ending_bad from './assets/images/ending_bad.png';
import { get_ending_type } from './utils/ending_logic.js';
import DialogClose from './components/DialogClose.jsx';

import { useCallback, useEffect, useRef, useState } from 'react';
import LoadingPage from './pages/LoadingPage.jsx';
import TitlePage from './pages/TitlePage.jsx';
import ProloguePage from './pages/ProloguePage.jsx';
import ChatPage from './pages/ChatPage.jsx';
import EndingPage from './pages/EndingPage.jsx';
import BeachScenePage from './pages/BeachScenePage.jsx';
import CookiePage from './pages/CookiePage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import { load_game, delete_save, start_preview, stop_preview, is_preview } from './utils/save_game.js';
import { script_revision, script_v11 } from './data/script_v1_1.js';
import StartSettings from './components/StartSettings.jsx';
import { load_preferences, save_preferences } from './utils/preferences.js';
import bgm_source from './assets/audio/molala_paper_stars.wav';
import winter_bgm_source from './assets/audio/molala_warm_snow.wav';
import ending_bgm_source from './assets/audio/molala_ending_letter.wav';

const ending_images = { normal: ending_normal, true: ending_true, bad: ending_bad };

const PAGE = {
    LOADING: 'loading',
    TITLE: 'title',
    PROLOGUE: 'prologue',
    CHAT: 'chat',
    BEACH: 'beach',
    ENDING: 'ending',
    COOKIE: 'cookie',
    GALLERY: 'gallery'
};

function get_initial_page() {
    return PAGE.LOADING;
}

function App() {
    const [current_page, set_current_page] = useState(get_initial_page);
    const [pending_scene, set_pending_scene] = useState(null);
    const [preferences, set_preferences] = useState(load_preferences);
    const [beach_preview, set_beach_preview] = useState(null);
    const [preview_revision, set_preview_revision] = useState(0);
    const [settings_open, set_settings_open] = useState(false);
    const [has_save, set_has_save] = useState(() => load_game() !== null);
    const [show_new_confirm, set_show_new_confirm] = useState(false);
    const bgm_ref = useRef(null);
    const [bgm_day, set_bgm_day] = useState(1);
    const active_bgm_source = current_page === PAGE.ENDING || current_page === PAGE.COOKIE
        ? ending_bgm_source
        : current_page === PAGE.BEACH || (current_page === PAGE.CHAT && bgm_day >= 6)
            ? winter_bgm_source
            : bgm_source;
    const bgm_requested_ref = useRef(false);
    const music_video_open_ref = useRef(false);
    const page_active_ref = useRef(true);

    const sync_bgm = useCallback(() => {
        if (bgm_requested_ref.current && !music_video_open_ref.current && page_active_ref.current && !document.hidden && document.hasFocus()) {
            bgm_ref.current?.play()?.catch(() => {});
        } else {
            bgm_ref.current?.pause();
        }
    }, []);

    // Changing the source resets the media element. Reapply the existing play gate
    // after React has committed the new source; the beach never plays both tracks.
    useEffect(() => {
        sync_bgm();
    }, [active_bgm_source, sync_bgm]);

    const set_bgm_playing = (enabled) => {
        bgm_requested_ref.current = enabled;
        sync_bgm();
    };

    const handle_music_video = (is_open) => {
        music_video_open_ref.current = is_open;
        sync_bgm();
    };

    useEffect(() => {
        function suspend_bgm() {
            page_active_ref.current = false;
            bgm_ref.current?.pause();
        }

        function resume_bgm() {
            page_active_ref.current = true;
            sync_bgm();
        }

        document.addEventListener('visibilitychange', sync_bgm);
        window.addEventListener('blur', suspend_bgm);
        window.addEventListener('pagehide', suspend_bgm);
        window.addEventListener('focus', resume_bgm);
        window.addEventListener('pageshow', resume_bgm);

        return () => {
            document.removeEventListener('visibilitychange', sync_bgm);
            window.removeEventListener('blur', suspend_bgm);
            window.removeEventListener('pagehide', suspend_bgm);
            window.removeEventListener('focus', resume_bgm);
            window.removeEventListener('pageshow', resume_bgm);
            bgm_ref.current?.pause();
        };
    }, [sync_bgm]);

    useEffect(() => {
        document.documentElement.style.setProperty(
            '--molala_font_scale',
            String(preferences.font_scale)
        );
    }, [preferences.font_scale]);

    const handle_loading_complete = useCallback(() => {
        set_has_save(load_game() !== null);
        set_current_page(PAGE.TITLE);
    }, []);

    const handle_start = () => {
        if (has_save) {
            set_show_new_confirm(true);
            return;
        }

        start_new_game();
    };

    const start_new_game = () => {
        set_bgm_day(1);
        set_bgm_playing(preferences.bgm_enabled);
        delete_save();
        set_has_save(false);
        set_show_new_confirm(false);
        set_settings_open(false);
        set_current_page(PAGE.PROLOGUE);
    };

    const set_bgm_volume = useCallback((volume) => {
        if (bgm_ref.current) {
            bgm_ref.current.volume = volume / 100;
        }
    }, []);

    useEffect(() => {
        set_bgm_volume(preferences.bgm_volume);
    }, [preferences.bgm_volume, active_bgm_source, set_bgm_volume]);

    const close_settings = () => {
        set_bgm_volume(preferences.bgm_volume);
        set_settings_open(false);
    };

    const handle_settings_confirm = (next_preferences) => {
        save_preferences(next_preferences);
        set_bgm_volume(next_preferences.bgm_volume);
        if (current_page === PAGE.CHAT || current_page === PAGE.BEACH) {
            set_bgm_playing(next_preferences.bgm_enabled);
        }
        set_preferences(next_preferences);
        set_settings_open(false);
    };

    const enter_scene = (page) => {
        const saved = load_game() || {};
        const images = page === PAGE.CHAT
            ? [chat_wallpaper, profile_sunfish, ...(Number(saved.day) > 3 ? [selfie] : [])]
            : page === PAGE.BEACH
                ? [beach_background, beach_character, beach_face_composed, beach_face_soft]
                : page === PAGE.ENDING
                    ? [ending_images[get_ending_type(saved)]].filter(Boolean)
                    : [];
        if (images.length === 0) {
            set_current_page(page);
            return;
        }
        set_pending_scene({ page, images });
    };

    const finish_scene = useCallback(() => {
        if (!pending_scene) return;
        set_current_page(pending_scene.page);
        set_pending_scene(null);
    }, [pending_scene]);

    useEffect(() => {
        if (current_page !== PAGE.PROLOGUE) return;
        const image = new Image();
        image.fetchPriority = 'low';
        image.src = chat_wallpaper;
    }, [current_page]);

    const continue_game = () => {
        set_bgm_playing(preferences.bgm_enabled);
        const game_data = load_game();
        set_bgm_day(Number(game_data?.day) || 1);

        if (game_data?.ending_confirmed === true) {
            enter_scene(PAGE.ENDING);
            return;
        }

        if (game_data?.beach_started === true) {
            enter_scene(PAGE.BEACH);
            return;
        }

        const has_progress = (
            Number(game_data?.day) > 1 ||
            Number(game_data?.step) > 0 ||
            (
                Array.isArray(game_data?.messages) &&
                game_data.messages.length > 0
            )
        );

        if (has_progress) {
            enter_scene(PAGE.CHAT);
            return;
        }

        set_current_page(PAGE.PROLOGUE);
    };

    const handle_return_title = (options) => {
        set_bgm_playing(false);
        music_video_open_ref.current = false;
        if (options?.keep_beach_preview && is_preview()) {
            set_beach_preview(load_game());
        }
        stop_preview();
        set_has_save(load_game() !== null);
        set_settings_open(false);
        set_current_page(PAGE.TITLE);
    };

    const handle_prologue_complete = () => {
        enter_scene(PAGE.CHAT);
    };

    const handle_enter_ending = () => {
        set_settings_open(false);
        enter_scene(PAGE.BEACH);
    };

    const handle_beach_complete = () => {
        enter_scene(PAGE.ENDING);
    };

    const handle_ending_complete = () => {
        set_current_page(PAGE.COOKIE);
    };

    const handle_cookie_complete = () => {
        if (is_preview()) {
            handle_return_title();
            return;
        }
        set_bgm_playing(false);
        delete_save();
        set_has_save(false);
        set_current_page(PAGE.TITLE);
    };

    const resume_beach_preview = () => {
        if (!beach_preview) return;
        start_preview(beach_preview);
        set_beach_preview(null);
        set_bgm_playing(preferences.bgm_enabled);
        set_preview_revision((previous) => previous + 1);
        set_current_page(PAGE.BEACH);
    };

    const handle_preview = (target) => {
        set_beach_preview(null);
        set_bgm_playing(preferences.bgm_enabled);
        const day = target.startsWith('day_') ? Number(target.slice(4)) : 1;
        const diary = target === 'diary';
        const death = target === 'death';
        const ending = target.startsWith('ending_');
        const beach = target.startsWith('beach_');
        const preview_day = diary ? 1 : day;
        set_bgm_day(preview_day);
        start_preview({
            script_revision,
            current_page: 'chat',
            day: preview_day,
            step: diary ? script_v11.story[preview_day].length : 0,
            affection: ending
                ? (target.endsWith('_true') ? 88 : 56)
                : (target.endsWith('_true') ? 100 : 0),
            ending_result_preview: ending,
            wrong_count: death ? 3 : 0,
            player_name: ending ? '테스터' : '',
            messages: []
        });
        set_settings_open(false);
        set_preview_revision((previous) => previous + 1);
        set_current_page(ending ? PAGE.ENDING : beach ? PAGE.BEACH : target === 'cookie' ? PAGE.COOKIE : target === 'prologue' ? PAGE.PROLOGUE : PAGE.CHAT);
    };

    const render_page = () => {
        switch (current_page) {
            case PAGE.LOADING:
                return (
                    <LoadingPage
                        on_complete={handle_loading_complete}
                    />
                );

            case PAGE.TITLE:
                return (
                    <>
                        <TitlePage
                            on_start={handle_start}
                            on_unlock_new={() => set_bgm_playing(preferences.bgm_enabled)}
                            on_continue={continue_game}
                            has_save={has_save}
                            has_beach_preview={Boolean(beach_preview)}
                            on_continue_beach_preview={resume_beach_preview}
                            on_settings={() => set_settings_open(true)}
                            on_gallery={() => set_current_page(PAGE.GALLERY)}
                        />
                        {show_new_confirm && (
                            <div className="start_settings ui_dialog_backdrop" role="presentation">
                                <div className="start_settings__panel ui_dialog_panel" role="dialog" aria-modal="true" aria-labelledby="new_game_title">
                                    <DialogClose on_close={() => set_show_new_confirm(false)} />
                                    <h2 id="new_game_title">새로 시작할까요?</h2>
                                    <p>기존 진행 기록이 삭제되고 처음부터 시작해요.<br />게임 설정은 유지됩니다.</p>
                                    <div className="start_settings__actions ui_dialog_actions">
                                        <button className="start_settings__confirm ui_button ui_button_primary" type="button" onClick={start_new_game}>새로 시작하기</button>
                                        <button className="start_settings__back ui_button" type="button" onClick={() => set_show_new_confirm(false)}>취소</button>
                                    </div>
                                </div>
                            </div>
                        )}
                        {settings_open && (
                            <StartSettings
                                initial_preferences={preferences}
                                on_preview={handle_preview}
                                on_confirm={handle_settings_confirm}
                                on_back={close_settings}
                                on_preview_volume={set_bgm_volume}
                            />
                        )}
                    </>
                );

            case PAGE.PROLOGUE:
                return (
                    <ProloguePage
                        on_complete={handle_prologue_complete}
                    />
                );

            case PAGE.CHAT:
                return (
                    <>
                        <ChatPage
                            key={preview_revision}
                            paused={settings_open}
                            on_return_title={handle_return_title}
                            on_enter_ending={handle_enter_ending}
                            on_open_settings={() => set_settings_open(true)}
                            on_music_video_change={handle_music_video}
                            on_day_change={set_bgm_day}
                            message_speed_preference={preferences.message_speed}
                            chat_mode_preference={preferences.chat_mode}
                        />
                        {settings_open && (
                            <StartSettings
                                initial_preferences={preferences}
                                on_preview={handle_preview}
                                on_confirm={handle_settings_confirm}
                                on_back={close_settings}
                                on_preview_volume={set_bgm_volume}
                                on_return_title={handle_return_title}
                            />
                        )}
                    </>
                );

            case PAGE.BEACH:
                return (
                    <BeachScenePage
                        on_complete={handle_beach_complete}
                        on_return_title={handle_return_title}
                        settings_open={settings_open}
                        on_open_settings={() => set_settings_open(true)}
                        on_close_settings={close_settings}
                        on_confirm_settings={handle_settings_confirm}
                        on_preview_volume={set_bgm_volume}
                        preferences={preferences}
                    />
                );

            case PAGE.ENDING:
                return (
                    <EndingPage
                        on_restart={handle_ending_complete}
                        on_return_title={handle_return_title}
                    />
                );

            case PAGE.GALLERY:
                return <GalleryPage on_back={handle_return_title} />;

            case PAGE.COOKIE:
                return (
                    <CookiePage
                        on_complete={handle_cookie_complete}
                    />
                );

            default:
                return (
                    <LoadingPage
                        on_complete={handle_loading_complete}
                    />
                );
        }
    };

    return (
        <>
            <audio ref={bgm_ref} src={active_bgm_source} loop preload="none" hidden />
            {render_page()}
            {pending_scene && <LoadingPage on_complete={finish_scene} resources={pending_scene.images} overlay />}
            {is_preview() && (
                <button className="start_settings__preview_exit" type="button" onClick={handle_return_title}>TEST · 종료</button>
            )}
        </>
    );
}

export default App;
