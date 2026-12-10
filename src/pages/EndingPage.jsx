import { ending_data } from '../data/ending_data.js';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { is_preview, load_game } from '../utils/save_game.js';
import { unlock_ending } from '../utils/unlocks.js';
import { get_ending_type } from '../utils/ending_logic.js';
import { get_ending_choice_summary } from '../utils/ending_image.js';

import { ending_heart, get_traits, save_certificate } from '../utils/ending_certificate.js';
import '../assets/scss/pages/_ending_result.scss';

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
    const [saved] = useState(() => load_game() || {});
    const ending_type = get_ending_type(saved);
    const preview_counts = ending_type === 'true'
        ? { correct: 7, joke: 2, wrong: 1 }
        : { correct: 4, joke: 3, wrong: 3 };
    const traits = get_traits(is_preview() && saved.ending_result_preview
        ? { counts: preview_counts }
        : get_ending_choice_summary(saved, ending_type));
    const affection = Math.max(0, Math.min(100, Math.round(Number(saved.affection) || 0)));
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
        if (saving) return;
        set_share_error('');
        set_saving(true);
        try {
            const blob = await save_certificate({ ending, player_name: saved.player_name, affection, traits });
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
                delay: 0.28,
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
                    '.ending_page__title',
                    '.ending_page__divider',
                    '.ending_page__description',
                    '.ending_page__epilogue'
                ], {
                    autoAlpha: 0,
                    stagger: 0.32,
                    duration: 0.76,
                    ease: 'sine.inOut'
                }, '-=0.1')
                .from('.ending_result__stats', {
                    autoAlpha: 0,
                    duration: 0.45
                }, '-=0.12')
                .from('.ending_page__footer', {
                    autoAlpha: 0,
                    duration: 0.5
                }, '-=0.2');

            const meters = content_ref.current.querySelectorAll('[data_result_meter]');
            meters.forEach((meter) => {
                const fill = meter.querySelector('.ending_result__fill');
                const number = meter.querySelector('.ending_result__number');
                const target = Number(meter.getAttribute('data_result_meter'));
                const counter = { value: 0 };
                const render = () => {
                    fill.style.transform = 'scaleX(' + counter.value / 100 + ')';
                    number.textContent = Math.round(counter.value);
                };
                render();
                if (target <= 0) return;

                timeline.to(counter, {
                    value: target,
                    duration: meter.classList.contains('ending_result__score') ? 1.12 : 0.86,
                    ease: 'sine.inOut',
                    onUpdate: render
                }, '+=0.17');
            });
        }, content_ref);

        return () => context.revert();
    }, []);

    return (
        <section
            className="ending_page ending_result"
            ref={page_ref}
            tabIndex={scrollable ? 0 : undefined}
            aria-labelledby="ending_heading"
        >
            <div className="ending_page__content" ref={content_ref}>
                <span className="ending_page__eyebrow">
                    ✦ {ending.label} ✦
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


                    <h1 className="ending_page__title" id="ending_heading">
                        {ending_type === 'true' ? '새로운 코랄기사단장' : ending.title}
                    </h1>

                    <div className="ending_page__divider" aria-hidden="true">
                        <span>✦</span>
                    </div>

                    <p className="ending_page__description">
                        {ending_type === 'true'
                            ? '우연히 주운 휴대폰에서 시작된 일곱 날.\n오늘부로 코랄기사단장에 임명되었습니다.\n이제는 내 이름으로 공주님께 답장합니다.'
                            : '기사단장으로 보낸 일곱 날은 여기까지.\n산호왕국에 새로운 코랄단으로 입국하였습니다.\n이제는 채팅창에서, 내 이름으로 공주님을 만납니다.'}
                    </p>
                    <p className="ending_page__epilogue">
                        {ending_type === 'true' ? '모라라 공주님과 함께할 모든 날.' : '모라라 공주님과 함께한 7일.'}
                    </p>
                </div>
                <section className="ending_result__stats" aria-label="플레이 결과">
                    <div className="ending_result__score" data_result_meter={affection}>
                        <div className="ending_result__score_heading">
                            <span>모라라 공주님 호감도</span>
                            <strong aria-label={affection + '점 / 100점'}>
                                <span className="ending_result__score_value" aria-hidden="true">
                                    <svg className="ending_result__heart" viewBox="0 0 24 24" focusable="false">
                                        <path d={ending_heart.path} fill={ending_heart.color} />
                                    </svg>
                                    <span className="ending_result__number">{affection}</span>
                                    <small>/ 100점</small>
                                </span>
                            </strong>
                        </div>
                        <span className="ending_result__track ending_result__track_score" aria-hidden="true">
                            <i className="ending_result__fill" style={{ transform: 'scaleX(' + affection / 100 + ')' }} />
                        </span>
                    </div>
                    <div>나의 코랄단 성향은?</div>
                    <strong>{traits.label}</strong>
                    <ul>{traits.rows.map((row) => (
                        <li key={row.kind} data_result_meter={row.percent}>
                            <span>{row.label}</span>
                            <span className="ending_result__track" aria-hidden="true">
                                <i className="ending_result__fill" style={{ transform: 'scaleX(' + row.percent / 100 + ')', backgroundColor: row.color }} />
                            </span>
                            <span aria-label={row.percent + '퍼센트'}><span aria-hidden="true"><span className="ending_result__number">{row.percent}</span>%</span></span>
                        </li>
                    ))}</ul>
                </section>
                <div className="ending_page__footer">
                    <div className="ending_page__actions">
                        <button className="ending_page__button" type="button" onClick={save_result_image} disabled={saving}>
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
