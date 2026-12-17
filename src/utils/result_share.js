
import { story_data } from '../data/story_data.js';
import { ending_scripts } from '../data/ending_scripts.js';
import { get_ending_type } from './ending_logic.js';

import { script_v11 } from '../data/script_v1_1.js';

const prefix = 'MOLALA2.';
const legacy_prefix = 'MOLALA1.';
const get_choice_events = (story) => Object.entries(story).flatMap(([day, events]) => events.flatMap((event, step) => (
    event.type === 'choice' ? [{ day: Number(day), step, options: event.options }] : []
)));
const choice_events = get_choice_events(story_data);
const revised_choice_events = get_choice_events(script_v11.story);
const get_max_affection = (events) => events.reduce((sum, { options }) => sum + Math.max(0, ...options.map((option) => Number(option.affection) || 0)), 0);
const event_index = new Map(revised_choice_events.map(({ day, step }, index) => [day + ':' + step, index]));

export function get_choice_history(saved) {
    if (Array.isArray(saved?.choice_history)) {
        return saved.choice_history;
    }

    // Earlier saves kept the selected reply in the ordered chat transcript.
    // Step through the authored choices to avoid capturing unrelated player dialogue.
    const message_list = Array.isArray(saved?.messages) ? saved.messages : [];
    let previous = -1;

    return message_list.flatMap((message) => {
        if (message.sender !== 'player') {
            return [];
        }

        const index = choice_events.findIndex(({ day, options }, order) => (
            order > previous && day === Number(message.day) && options.some((option) => option.text === message.text)
        ));
        if (index < 0) {
            return [];
        }

        previous = index;
        const { day, step, options } = choice_events[index];
        return [[day, step, options.findIndex((option) => option.text === message.text)]];
    });
}

export function make_result_code(saved) {
    if (saved?.ending_confirmed !== true) {
        return '';
    }

    const choices = get_choice_history(saved).map(([day, step, option]) => ([event_index.get(day + ':' + step), option]));
    const score = Math.round(Number(saved?.affection) || 0);
    const ending_type = get_ending_type({ affection: score });
    const code = prefix + btoa(JSON.stringify([ending_type === 'true' ? 1 : 0, score, choices, saved.beach_choices || []]))
        .replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
    return read_result_code(code) ? code : '';
}

export function read_result_code(raw) {
    const code = String(raw || '').trim();
    if (code.length > 4096 || !/^MOLALA[12]\.[A-Za-z0-9_-]+$/.test(code)) {
        return null;
    }

    try {
        const legacy = code.startsWith(legacy_prefix);
        const code_events = legacy ? choice_events : revised_choice_events;
        const max_affection = get_max_affection(code_events);
        const payload = JSON.parse(atob(code.slice(prefix.length).replaceAll('-', '+').replaceAll('_', '/')));
        if (!Array.isArray(payload) || payload.length !== 4) {
            return null;
        }

        const [ending, affection, path, beach_path] = payload;
        if ((ending !== 0 && ending !== 1) || !Number.isInteger(affection) || affection < 0 || affection > max_affection
            || (get_ending_type({ affection }) === 'true') !== (ending === 1)
            || !Array.isArray(beach_path) || !Array.isArray(path) || path.length > code_events.length) {
            return null;
        }

        let previous = -1;
        const choices = [];

        for (const entry of path) {
            if (!Array.isArray(entry) || entry.length !== 2) {
                return null;
            }

            const [index, option] = entry;
            const event = code_events[index];
            if (!Number.isInteger(index) || index <= previous || !event || !Number.isInteger(option) || !event.options[option]) {
                return null;
            }

            choices.push({ day: event.day, text: event.options[option].text });
            previous = index;
        }

        const ending_type = ending ? 'true' : 'normal';
        let previous_beach_step = -1;

        for (const entry of beach_path) {
            if (!Array.isArray(entry) || entry.length !== 2) {
                return null;
            }

            const [step, option] = entry;
            const event = (legacy ? ending_scripts : script_v11.endings)[ending_type]?.[step];
            if (!Number.isInteger(step) || step <= previous_beach_step || event?.type !== 'choice'
                || !Number.isInteger(option) || !event.options[option]) {
                return null;
            }

            choices.push({ day: 8, scene: '해변', text: event.options[option].text });
            previous_beach_step = step;
        }

        return { ending_type, affection, choices };
    } catch {
        return null;
    }
}
