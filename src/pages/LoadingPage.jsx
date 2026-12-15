
import { useEffect, useRef, useState } from 'react';
import phone_background from '../assets/images/intro_phone.png';
import title_logo from '../assets/images/title_text.png';
import profile_sunfish from '../assets/images/profile_sunfish.png';

const title_images = [phone_background, title_logo];

function LoadingPage({ on_complete, resources = title_images, overlay = false }) {
    const layer_ref = useRef(null);
    const [progress, set_progress] = useState(0);
    const [retry_visible, set_retry_visible] = useState(false);
    const [attempt, set_attempt] = useState(0);

    useEffect(() => {
        let active = true;
        let completed = 0;
        let finish_timer;
        const finish = () => {
            if (!active || finish_timer !== undefined) return;
            finish_timer = window.setTimeout(() => {
                if (active) on_complete?.();
            }, 0);
        };
        const deadline = window.setTimeout(() => { if (active) set_retry_visible(true); }, 3600);
        const pending_images = resources.map((src) => {
            const image = new Image();
            const reveal_retry = () => { if (active) set_retry_visible(true); };
            const settle = () => {
                if (!active || finish_timer !== undefined) return;
                completed += 1;
                set_progress(Math.round(completed * 100 / resources.length));
                if (completed === resources.length) finish();
            };
            image.fetchPriority = 'high';
            image.onload = () => image.decode().then(settle, reveal_retry);
            image.onerror = reveal_retry;
            image.src = src;
            return image;
        });

        if (!resources.length) finish();
        if (resources === title_images) {
            const first_notification = new Image();
            first_notification.fetchPriority = 'low';
            first_notification.src = profile_sunfish;
        }

        return () => {
            active = false;
            window.clearTimeout(deadline);
            window.clearTimeout(finish_timer);
            pending_images.forEach((image) => {
                image.onload = null;
                image.onerror = null;
            });
        };
    }, [on_complete, resources, attempt]);

    useEffect(() => {
        const layer = layer_ref.current;
        if (!overlay || !layer?.parentElement) return undefined;
        const stage = layer.parentElement;
        const blocked = new Set();
        const lock_siblings = () => {
            Array.from(stage.children).forEach((element) => {
                if (element === layer || element.inert) return;
                blocked.add(element);
                element.inert = true;
            });
        };
        lock_siblings();
        const observer = new MutationObserver(lock_siblings);
        observer.observe(stage, { childList: true });
        return () => {
            observer.disconnect();
            blocked.forEach((element) => { element.inert = false; });
        };
    }, [overlay]);

    const retry_load = () => {
        set_progress(0);
        set_retry_visible(false);
        set_attempt((previous) => previous + 1);
    };

    return (
        <section ref={layer_ref} className={overlay ? 'loading_page loading_page--transition' : 'loading_page loading_page--initial'} aria-label="화면 준비 중">
                <div className="loading_page__content">
                <p className="loading_page__status" role="status">
                    {retry_visible ? '화면을 불러오는 데 시간이 걸리고 있어요.' : '화면을 준비하는 중…'}
                </p>
                <div
                    className="loading_page__progress"
                    role="progressbar"
                    aria-label="화면 준비"
                    aria-valuenow={progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                >
                    <span style={{ '--loading_progress': progress / 100 }} />
                </div>
                {retry_visible && (
                    <button className="loading_page__retry" type="button" onClick={retry_load}>
                        다시 불러오기
                    </button>
                )}
            </div>
        </section>
    );
}

export default LoadingPage;