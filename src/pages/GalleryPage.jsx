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
    const unlocked = get_unlocks();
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

            <footer className="gallery_page__footnote">
                <p>{unlocked.cookie_unlocked ? '특별 후일담 해금 완료' : '특별 후일담은 이야기를 더 진행하면 열려요.'}</p>
                <p>새 게임을 시작해도 모은 추억은 남아요.</p>
            </footer>
        </section>
    );
}
