import { is_preview, load_game } from './save_game.js';
import { get_received_photo_names } from '../data/gallery_photos.js';

const UNLOCK_KEY = 'molala_gallery_v1';

function read_unlocks() {
    try {
        const saved = JSON.parse(localStorage.getItem(UNLOCK_KEY) || '{}');
        return {
            endings: Array.isArray(saved.endings) ? saved.endings : [],
            illustrations: Array.isArray(saved.illustrations) ? saved.illustrations : [],
            cookie_unlocked: saved.cookie_unlocked === true
        };
    } catch {
        return { endings: [], illustrations: [], cookie_unlocked: false };
    }
}

export function get_unlocks() {
    const saved = read_unlocks();
    const received = is_preview() ? [] : get_received_photo_names(load_game()?.messages);

    return {
        ...saved,
        illustrations: [...new Set([...saved.illustrations, ...received])]
    };
}

export function remember_chat_photos(messages = load_game()?.messages) {
    if (is_preview()) {
        return;
    }

    const received = get_received_photo_names(messages);
    if (!received.length) {
        return;
    }

    const saved = read_unlocks();
    const illustrations = [...new Set([...saved.illustrations, ...received])];
    if (illustrations.length === saved.illustrations.length) {
        return;
    }

    try {
        localStorage.setItem(UNLOCK_KEY, JSON.stringify({ ...saved, illustrations }));
    } catch {
        // The current save can still supply photos when gallery storage is unavailable.
    }
}

export function unlock_ending(type) {
    const previous = get_unlocks();
    const endings = [...new Set([...previous.endings, type])];
    const illustrations = [...new Set([...previous.illustrations, `ending_${type}.png`])];
    const next = {
        endings,
        illustrations,
        cookie_unlocked: previous.cookie_unlocked || type === 'true'
    };
    if (!is_preview()) {
        localStorage.setItem(UNLOCK_KEY, JSON.stringify(next));
    }
    return next;
}
