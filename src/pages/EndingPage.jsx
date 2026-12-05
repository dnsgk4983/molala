import { ending_data } from '../data/ending_data.js';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { load_game } from '../utils/save_game.js';
import { unlock_ending } from '../utils/unlocks.js';
import { get_ending_type } from '../utils/ending_logic.js';
import { get_ending_choice_summary, make_ending_image } from '../utils/ending_image.js';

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

function EndingPage({ on_return_title }) {
    const page_ref = useRef(null);
    const content_ref = useRef(null);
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

    const save_result_image = async () => {
        if (saving || !ending_image) return;
        set_share_error('');
        set_saving(true);
        try {
            const saved = load_game() || {};
            const blob = await make_ending_image({
                image: ending_image,
                ending,
                ending_type,
                player_name: saved.player_name,
                affection: saved.affection,
                choice_summary: get_ending_choice_summary(saved, ending_type)
            });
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
        <section
            className="ending_page"
            ref={page_ref}
            tabIndex={scrollable ? 0 : undefined}
            aria-labelledby="ending_heading"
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
                        <button className="ending_page__button ending_page__button_primary" type="button" onClick={on_return_title}>
                            메인으로 돌아가기
                        </button>
                    </div>
                    {share_error && <p className="ending_page__error" role="alert">{share_error}</p>}

                    <span className="ending_page__credit">
                        Thank you for playing
                    </span>
                </div>
            </div>
        </section>
    );
}

export default EndingPage;
