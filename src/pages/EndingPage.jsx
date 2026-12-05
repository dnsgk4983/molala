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

const ending_data = {
    true: {
        label: 'TRUE ENDING',
        title: '새로운 기사단장',
        description: '우연히 주운 휴대폰에서 시작된 일곱 날.\n이제는 누군가의 대신이 아닌, 내 이름으로 답장합니다.',
        epilogue: '오늘부로 코랄기사단장에 임명되었습니다.',
        image: 'ending_true.png'
    },
    normal: {
        label: 'NORMAL ENDING',
        title: '새로운 코랄단',
        description: '기사단장으로 보낸 일곱 날은 여기까지.\n이제는 채팅창에서, 내 이름으로 공주님을 만납니다.',
        epilogue: '산호왕국에 새로운 코랄단이 입국하였습니다.',
        image: 'ending_normal.png'
    }
};

function EndingPage({ on_restart, on_return_title }) {
    const content_ref = useRef(null);
    const [ending_type] = useState(() => get_ending_type(load_game()));
    const ending = ending_data[ending_type];

    useEffect(() => {
        unlock_ending(ending_type);
    }, [ending_type]);

    const ending_image = image_map[ending.image];
    const [share_error, set_share_error] = useState('');
    const share_result = async () => {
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
            const file = new File([blob], 'molala_ending.png', { type: 'image/png' });
            if (navigator.canShare?.({ files: [file] })) {
                await navigator.share({ files: [file], title: ending.title });
            } else {
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = file.name;
                link.click();
                setTimeout(() => URL.revokeObjectURL(url), 1000);
            }
        } catch (error) {
            if (error.name !== 'AbortError') set_share_error('결과 이미지를 저장하지 못했습니다. 다시 시도해 주세요.');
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
                    y: -12,
                    duration: 0.55
                })
                .from('.ending_page__artwork', {
                    autoAlpha: 0,
                    y: 18,
                    scale: 0.97,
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
                    y: 12,
                    stagger: 0.12,
                    duration: 0.5
                }, '-=0.4')
                .from('.ending_page__footer', {
                    autoAlpha: 0,
                    y: 10,
                    duration: 0.5
                }, '-=0.2');
        }, content_ref);

        return () => context.revert();
    }, []);

    return (
        <section className="ending_page">
            <div className="ending_page__background" />
            <div className="ending_page__overlay" />

            <div className="ending_page__content" ref={content_ref}>
                <span className="ending_page__eyebrow">
                    THE END
                </span>

                <div className="ending_page__center">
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

                    <span className="ending_page__label">
                        {ending.label}
                    </span>

                    <h1 className="ending_page__title">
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
                    <button className="ending_page__restart ending_page__share" type="button" onClick={share_result}>결과 공유하기</button>
                    {share_error && <p role="alert">{share_error}</p>}
                    <p className="ending_page__thanks">
                        {ending_type === 'true' ? '모라라 공주님과 함께할 모든 날' : '모라라 공주님과 함께한 7일'}
                    </p>

                    {ending_type === 'true' && typeof on_restart === 'function' && (
                        <button className="ending_page__restart" type="button" onClick={on_restart}>
                            비밀 후일담 보기
                        </button>
                    )}
                    {ending_type !== 'true' && (
                        <button className="ending_page__restart" type="button" onClick={on_return_title}>
                            메인으로 돌아가기
                        </button>
                    )}

                    <span className="ending_page__credit">
                        Thank you for playing
                    </span>
                </div>
            </div>
        </section>
    );
}

export default EndingPage;
