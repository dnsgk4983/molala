import ResultShareDialog from '../components/ResultShareDialog.jsx';
import { make_result_code } from '../utils/result_share.js';
import { ending_data } from '../data/ending_data.js';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { load_game } from '../utils/save_game.js';
import { unlock_ending } from '../utils/unlocks.js';
import { get_ending_type } from '../utils/ending_logic.js';

const image_modules = import.meta.glob(
    '../assets/images/**/*.{png,jpg,jpeg,webp}',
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

function EndingPage({ on_restart, on_return_title }) {
    const page_ref = useRef(null);
    const content_ref = useRef(null);
    const share_ref = useRef(null);
    const [scrollable, set_scrollable] = useState(false);
    const [ending_type] = useState(() => get_ending_type(load_game()));
    const ending = ending_data[ending_type];

    useEffect(() => {
        unlock_ending(ending_type);
    }, [ending_type]);

    useEffect(() => {
        const page = page_ref.current;
        const content = content_ref.current;
        if (!page || !content) return;

        const update = () => set_scrollable(page.scrollHeight > page.clientHeight + 1);
        update();
        const observer = new ResizeObserver(update);
        observer.observe(page);
        observer.observe(content);
        return () => observer.disconnect();
    }, []);

    const ending_image = image_map[ending.image];
    const [share_error, set_share_error] = useState('');
    const [saving, set_saving] = useState(false);
    const [share_open, set_share_open] = useState(false);
    const [result_code] = useState(() => make_result_code(load_game()));
    const close_share = () => {
        set_share_open(false);
        requestAnimationFrame(() => share_ref.current?.focus({ preventScroll: true }));
    };

    const save_result_image = async () => {
        if (saving || !ending_image) return;
        set_share_error('');
        set_saving(true);
        try {
            const canvas = document.createElement('canvas');
            canvas.width = 1080;
            canvas.height = 1440;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#30243f';
            ctx.fillRect(0, 0, 1080, 1440);
            const art = new Image();
            art.src = ending_image;
            await art.decode();
            const scale = Math.min(900 / art.width, 880 / art.height);
            ctx.drawImage(art, (1080 - art.width * scale) / 2, 70, art.width * scale, art.height * scale);
            const saved = load_game() || {};
            ctx.textAlign = 'center';
            ctx.fillStyle = '#fff0f6';
            ctx.font = '36px sans-serif';
            ctx.fillText(ending.label, 540, 1010);
            ctx.font = 'bold 58px sans-serif';
            ctx.fillText(ending.title, 540, 1090);
            ctx.font = '40px sans-serif';
            ctx.fillText(saved.player_name || '코랄단', 540, 1170);
            ctx.font = '30px sans-serif';
            ctx.fillText(ending.epilogue, 540, 1240, 960);
            ctx.fillText(`호감도 ${saved.affection || 0}점`, 540, 1310);
            const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
            if (!blob) throw new Error('image');
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = 'molala_ending.png';
            document.body.appendChild(link);
            link.click();
            link.remove();
            setTimeout(() => URL.revokeObjectURL(url), 3000);
        } catch {
            set_share_error('결과 이미지를 저장하지 못했습니다. 다시 시도해 주세요.');
        } finally {
            set_saving(false);
        }
    };

    useEffect(() => {
        if (!content_ref.current) {
            return;
        }

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        const context = gsap.context(() => {
            const timeline = gsap.timeline({
                defaults: {
                    ease: 'power2.out'
                }
            });

            timeline
                .from('.ending_page__eyebrow', {
                    autoAlpha: 0,
                    duration: 0.55
                })
                .from('.ending_page__artwork', {
                    autoAlpha: 0,
                    duration: 1.05
                }, '-=0.2')
                .from([
                    '.ending_page__label',
                    '.ending_page__title',
                    '.ending_page__divider',
                    '.ending_page__description',
                    '.ending_page__epilogue'
                ], {
                    autoAlpha: 0,
                    stagger: 0.12,
                    duration: 0.5
                }, '-=0.4')
                .from('.ending_page__footer', {
                    autoAlpha: 0,
                    duration: 0.5
                }, '-=0.2');
        }, content_ref);

        return () => context.revert();
    }, []);

    return (
        <>
        <section
            className="ending_page"
            ref={page_ref}
            tabIndex={scrollable ? 0 : undefined}
            aria-labelledby="ending_heading"
            inert={share_open || undefined}
        >
            <div className="ending_page__content" ref={content_ref}>
                <span className="ending_page__eyebrow">
                    THE END
                </span>

                <div className="ending_page__artwork">
                    {ending_image ? (
                        <img
                            src={ending_image}
                            alt={ending.title}
                        />
                    ) : (
                        <span className="ending_page__artwork_placeholder">
                            ✧
                        </span>
                    )}
                </div>

                <div className="ending_page__center">
                    <span className="ending_page__label">
                        {ending.label}
                    </span>

                    <h1 className="ending_page__title" id="ending_heading">
                        {ending.title}
                    </h1>

                    <div className="ending_page__divider" aria-hidden="true">
                        <span>✦</span>
                    </div>

                    <p className="ending_page__description">
                        {ending.description}
                    </p>

                    <p className="ending_page__epilogue">
                        {ending.epilogue}
                    </p>
                </div>

                <div className="ending_page__footer">
                    <p className="ending_page__thanks">
                        {ending_type === 'true' ? '모라라 공주님과 함께할 모든 날' : '모라라 공주님과 함께한 7일'}
                    </p>

                    <div className="ending_page__actions">
                        <button className="ending_page__button" type="button" onClick={save_result_image} disabled={saving || !ending_image}>
                            {saving ? '이미지 준비 중…' : '이미지로 저장'}
                        </button>
                        <button className="ending_page__button" ref={share_ref} type="button" onClick={() => set_share_open(true)} disabled={!result_code}>
                            결과 코드 공유
                        </button>
                        <button
                            className="ending_page__button ending_page__button_primary"
                            type="button"
                            onClick={ending_type === 'true' && typeof on_restart === 'function' ? on_restart : on_return_title}
                        >
                            {ending_type === 'true' && typeof on_restart === 'function' ? '비밀 후일담 보기' : '메인으로 돌아가기'}
                        </button>
                    </div>
                    {share_error && <p className="ending_page__error" role="alert">{share_error}</p>}

                    <span className="ending_page__credit">
                        Thank you for playing
                    </span>
                </div>
            </div>
        </section>
        {share_open && <ResultShareDialog code={result_code} on_close={close_share} />}
        </>
    );
}

export default EndingPage;
