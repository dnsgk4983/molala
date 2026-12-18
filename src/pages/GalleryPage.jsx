import { useEffect, useRef, useState } from 'react';
import { gallery_photos } from '../data/gallery_photos.js';
import { get_unlocks } from '../utils/unlocks.js';

const images = import.meta.glob('../assets/images/**/*.{png,jpg,jpeg,webp}', {
    eager: true,
    query: '?url',
    import: 'default'
});

const image_map = Object.fromEntries(Object.entries(images).map(([path, url]) => [path.split('/').pop(), url]));
const endings = [
    { type: 'normal', label: '첫 번째 추억', title: '노멀 엔딩', image: 'ending_normal.png' },
    { type: 'true', label: '두 번째 추억', title: '진 엔딩', image: 'ending_true.png' }
];

function SealedPhoto() {
    return (
        <div className="gallery_page__sealed" aria-hidden="true">
            <svg viewBox="0 0 48 40" fill="none">
                <rect x="3" y="5" width="42" height="30" rx="4" />
                <path d="m5 9 16 12a5 5 0 0 0 6 0L43 9M6 32l10-9m26 9-10-9" />
                <path d="M24 16.3c-4-4-8 1.5 0 7.2 8-5.7 4-11.2 0-7.2Z" />
            </svg>
        </div>
    );
}

export default function GalleryPage({ on_back }) {
    const [zoomed_photo, set_zoomed_photo] = useState(null);
    const dialog_ref = useRef(null);
    const trigger_ref = useRef(null);
    const unlocked = get_unlocks();
    const received_photos = gallery_photos.filter((photo) => (
        unlocked.illustrations.includes(photo.image) && image_map[photo.image]
    ));

    useEffect(() => {
        if (zoomed_photo && dialog_ref.current && !dialog_ref.current.open) {
            dialog_ref.current.showModal();
        }
    }, [zoomed_photo]);

    const open_photo = (event, photo) => {
        trigger_ref.current = event.currentTarget;
        set_zoomed_photo(photo);
    };

    const clear_photo = () => {
        set_zoomed_photo(null);
        trigger_ref.current?.focus({ preventScroll: true });
    };

    const collected = endings.filter((ending) => unlocked.endings.includes(ending.type)).length;

    return (
        <section className="gallery_page">
            <header className="gallery_page__header">
                <button type="button" onClick={on_back} aria-label="메인으로 돌아가기">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5-7 7 7 7" /></svg>
                    메인
                </button>
                <span>추억 {collected} / {endings.length}</span>
            </header>

            <div className="gallery_page__intro">
                <h1>추억 갤러리</h1>
                <p>이야기의 끝에서 만난 추억을 모아보세요.</p>
            </div>

            <section className="gallery_page__album" aria-labelledby="gallery_chat_photos">
                <h2 id="gallery_chat_photos">채팅 사진 <span>{received_photos.length}</span></h2>
                {received_photos.length ? (
                    <div className="gallery_page__grid">
                        {received_photos.map((photo) => (
                            <article key={photo.image} className="gallery_page__item">
                                <button
                                    type="button"
                                    className="gallery_page__photo gallery_page__photo_button"
                                    aria-label={`${photo.title} 확대`}
                                    onClick={(event) => open_photo(event, photo)}
                                >
                                    <img src={image_map[photo.image]} alt="" loading="lazy" />
                                </button>
                                <div className="gallery_page__caption">
                                    <strong>{photo.title}</strong>
                                    <small>DAY {photo.day}</small>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <p className="gallery_page__empty">채팅에서 받은 사진이 여기에 모여요.</p>
                )}
            </section>

            <section className="gallery_page__album" aria-labelledby="gallery_endings">
                <h2 id="gallery_endings">엔딩 추억</h2>
                <div className="gallery_page__grid">
                    {endings.map((ending) => {
                        const available = unlocked.endings.includes(ending.type);
                        return (
                            <article key={ending.type} className="gallery_page__item" data-locked={!available}>
                                <div className="gallery_page__photo">
                                    {available && image_map[ending.image] ? <img src={image_map[ending.image]} alt={ending.title} /> : <SealedPhoto />}
                                </div>
                                <div className="gallery_page__caption">
                                    <div>
                                        <strong>{available ? ending.title : ending.label}</strong>
                                        <small>{available ? '해금 완료' : '아직 잠겨 있어요'}</small>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>

            {zoomed_photo && (
                <dialog
                    ref={dialog_ref}
                    className="molala_image_viewer"
                    aria-label={zoomed_photo.title}
                    onClose={clear_photo}
                    onClick={(event) => {
                        if (event.target === event.currentTarget) {
                            event.currentTarget.close();
                        }
                    }}
                >
                    <div className="molala_image_viewer__media">
                        <button type="button" aria-label="닫기" onClick={() => dialog_ref.current?.close()}>
                            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                            </svg>
                        </button>
                        <img src={image_map[zoomed_photo.image]} alt={zoomed_photo.title} draggable="false" />
                    </div>
                </dialog>
            )}

            <footer className="gallery_page__footnote">
                <p>{unlocked.cookie_unlocked ? '특별 후일담 해금 완료' : '특별 후일담은 이야기를 더 진행하면 열려요.'}</p>
                <p>새 게임을 시작해도 모은 추억은 남아요.</p>
            </footer>
        </section>
    );
}
