import { story_data } from '../data/story_data.js';
import { ending_scripts } from '../data/ending_scripts.js';
import { script_revision, script_v11 } from '../data/script_v1_1.js';
import { get_choice_history } from './result_share.js';
import { get_ending_type } from './ending_logic.js';

function event_key(event, count) {
    if (event.type === 'choice') {
        return 'choice:' + count;
    }
    if (event.type === 'oath' || event.type === 'name') {
        return event.type;
    }
    if (event.image) {
        return 'image:' + event.image;
    }
    if (!event.text) {
        return event.type + ':' + (event.title || '');
    }
    return (event.sender || event.speaker || event.type || '') + ':' +
        event.text.normalize('NFC').replace(/[^\p{L}\p{N}]/gu, '');
}

function keyed_events(events) {
    let count = 0;
    return events.map((event) => event_key(event, event.type === 'choice' ? count++ : count));
}

function step_mapper(previous, current) {
    const before = keyed_events(previous);
    const after = keyed_events(current);
    const rows = Array.from({ length: before.length + 1 }, () => new Uint16Array(after.length + 1));
    for (let a = before.length - 1; a >= 0; a--) {
        for (let b = after.length - 1; b >= 0; b--) {
            rows[a][b] = before[a] === after[b]
                ? rows[a + 1][b + 1] + 1
                : Math.max(rows[a + 1][b], rows[a][b + 1]);
        }
    }

    const anchors = [[-1, -1]];
    for (let a = 0, b = 0; a < before.length && b < after.length;) {
        if (before[a] === after[b]) {
            anchors.push([a++, b++]);
        } else if (rows[a + 1][b] >= rows[a][b + 1]) {
            a++;
        } else {
            b++;
        }
    }
    anchors.push([before.length, after.length]);

    return (step) => {
        if (step <= 0) return 0;
        if (step >= before.length) return after.length;

        // Choice ordinals are stable across the two scripts. Never replay a scored choice.
        if (previous[step]?.type === 'choice') {
            return after.indexOf(before[step]);
        }

        const upper = anchors.findIndex(([old_step]) => old_step >= step);
        const [high_old, high_new] = anchors[upper];
        if (high_old === step) return high_new;
        const [low_old, low_new] = anchors[upper - 1];
        return Math.min(high_new, low_new + Math.max(1, Math.round(
            (step - low_old) * (high_new - low_new) / (high_old - low_old)
        )));
    };
}

function option_replies(event, index) {
    const reply = event?.options?.[index]?.reply;
    return Array.isArray(reply) ? reply : typeof reply === 'string' ? reply.split('\n') : [];
}

function migrate_replies(old_replies, new_replies, queue) {
    const consumed = Math.max(0, old_replies.length - queue.length);
    return new_replies.slice(consumed);
}

export function migrate_script_save(saved) {
    if (!saved || saved.script_revision === script_revision) {
        return saved;
    }

    if (saved.script_revision === '1.1') {
        // The five restored messages start immediately after the last DAY 7 choice.
        // A save at the join still sees them; later saves keep their exact next line.
        const day_seven_join = 70;
        const restored_messages = 5;
        const step = Number(saved.day) === 7 && saved.step > day_seven_join
            ? saved.step + restored_messages
            : saved.step;
        return { ...saved, script_revision, step };
    }

    const day = Number(saved.day) || 1;
    const old_day = story_data[day] || [];
    const new_day = script_v11.story[day] || [];
    const lookup = new Map();
    const get_step = (entry_day, step) => {
        if (!lookup.has(entry_day)) {
            lookup.set(entry_day, step_mapper(story_data[entry_day] || [], script_v11.story[entry_day] || []));
        }
        return lookup.get(entry_day)(step);
    };
    const old_step = saved.step || 0;
    const choice_history = get_choice_history(saved);
    const option = choice_history.findLast(([entry_day, step]) => entry_day === day && step === old_step)?.[2];
    const old_queue = Array.isArray(saved.reply_queue) ? saved.reply_queue
        : typeof saved.pending_reply === 'string' ? saved.pending_reply.split('\n') : [];
    const next_step = get_step(day, old_step);
    const choice_pending = Boolean((saved.choice_pending || old_queue.length) && Number.isInteger(option) && new_day[next_step]?.type === 'choice');
    const queue = choice_pending ? migrate_replies(
        option_replies(old_day[old_step], option), option_replies(new_day[next_step], option), old_queue
    ) : [];

    const ending = get_ending_type(saved);
    const old_ending = ending_scripts[ending];
    const new_ending = script_v11.endings[ending];
    const get_beach_step = step_mapper(old_ending, new_ending);
    const old_position = Number(saved.beach_position) || 0;
    const new_position = get_beach_step(old_position);
    const beach_choices = Array.isArray(saved.beach_choices) ? saved.beach_choices : [];
    const beach_option = beach_choices.findLast(([step]) => step === old_position)?.[1];
    const beach_queue = Array.isArray(saved.beach_reply) ? saved.beach_reply : [];
    const next_beach_queue = beach_queue.length ? migrate_replies(
        option_replies(old_ending[old_position], beach_option), option_replies(new_ending[new_position], beach_option), beach_queue
    ) : [];

    return {
        ...saved,
        script_revision,
        step: next_step,
        // Remove the retired version's repeating scream lines from imported chat history only.
        messages: (Array.isArray(saved.messages) ? saved.messages : []).filter((message) => message?.sender !== 'molala' || !/끼야+아*악/u.test(message.text)),
        choice_history: choice_history.map(([entry_day, step, index]) => [entry_day, get_step(entry_day, step), index]),
        choice_pending,
        reply_queue: queue,
        pending_reply: null,
        beach_position: beach_queue.length && !next_beach_queue.length ? new_position + 1 : new_position,
        beach_reply: next_beach_queue,
        beach_choices: beach_choices.map(([step, index]) => [get_beach_step(step), index])
    };
}

