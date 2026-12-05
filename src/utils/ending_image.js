import { story_data } from '../data/story_data.js';
import { ending_scripts } from '../data/ending_scripts.js';
import { get_choice_history } from './result_share.js';

const card_width = 1080;
const card_height = 1440;

const palettes = {
    true: {
        dusk: '#633c57',
        base: '#34263c',
        night: '#281e34',
        light: '#f9ddb6',
        rose: '#f9cbc6',
        soft: '#f1dce2'
    },
    normal: {
        dusk: '#574360',
        base: '#332941',
        night: '#272137',
        light: '#efdbba',
        rose: '#e8c9dc',
        soft: '#f0dee9'
    }
};

function rounded_rect(context, x, y, width, height, radius) {
    context.beginPath();
    context.moveTo(x + radius, y);
    context.arcTo(x + width, y, x + width, y + height, radius);
    context.arcTo(x + width, y + height, x, y + height, radius);
    context.arcTo(x, y + height, x, y, radius);
    context.arcTo(x, y, x + width, y, radius);
    context.closePath();
}

function center_line(context, text, y, width, size, weight, color) {
    context.fillStyle = color;
    context.textAlign = 'center';
    context.textBaseline = 'middle';

    do {
        context.font = `${weight} ${size}px Pretendard, "Malgun Gothic", sans-serif`;
        if (context.measureText(text).width <= width || size <= 20) break;
        size -= 2;
    } while (true);

    context.fillText(text, card_width / 2, y, width);
}

function tracked_label(context, label, center, y, spacing, color) {
    const letters = Array.from(label);
    context.font = '650 25px Pretendard, sans-serif';
    context.textBaseline = 'middle';
    context.textAlign = 'left';
    context.fillStyle = color;
    const widths = letters.map((letter) => context.measureText(letter).width);
    let x = center - (widths.reduce((sum, width) => sum + width, 0) + spacing * (letters.length - 1)) / 2;

    letters.forEach((letter, index) => {
        context.fillText(letter, x, y);
        x += widths[index] + spacing;
    });
}

function small_star(context, x, y, size, color) {
    context.beginPath();
    context.moveTo(x, y - size);
    context.quadraticCurveTo(x + size * .28, y - size * .28, x + size, y);
    context.quadraticCurveTo(x + size * .28, y + size * .28, x, y + size);
    context.quadraticCurveTo(x - size * .28, y + size * .28, x - size, y);
    context.quadraticCurveTo(x - size * .28, y - size * .28, x, y - size);
    context.fillStyle = color;
    context.fill();
}

const choice_types = [
    { kind: 'correct', label: '정답', ink: '#f4bfc1' },
    { kind: 'joke', label: '개그', ink: '#f5d59a' },
    { kind: 'wrong', label: '오답', ink: '#cbb4e6' },
    { kind: 'neutral', label: '중립', ink: '#cec3c9' }
];

export function get_ending_choice_summary(saved, ending_type) {
    const selected = new Map();

    function record(key, event, option_index) {
        if (event?.type !== 'choice' || !Number.isInteger(option_index)) return;
        const option = event.options?.[option_index];
        if (!option) return;
        const kind = choice_types.some((type) => type.kind === option.choice_kind) ? option.choice_kind : 'neutral';
        selected.set(key, kind);
    }

    for (const row of get_choice_history(saved)) {
        if (!Array.isArray(row)) continue;
        const [day, step, option] = row;
        if (!Number.isInteger(day) || !Number.isInteger(step)) continue;
        record(`chat:${day}:${step}`, story_data[day]?.[step], option);
    }

    if (Array.isArray(saved?.beach_choices)) {
        for (const row of saved.beach_choices) {
            if (!Array.isArray(row)) continue;
            const [step, option] = row;
            if (Number.isInteger(step)) {
                record(`beach:${step}`, ending_scripts[ending_type]?.[step], option);
            }
        }
    }

    const counts = { correct: 0, joke: 0, wrong: 0, neutral: 0 };
    for (const kind of selected.values()) counts[kind]++;
    return { counts, total: selected.size };
}

export const ending_image_templates = [
    { id: 'portrait', label: '기념 사진' },
    { id: 'journal', label: '선택 일지' },
    { id: 'postcard', label: '산호 엽서' }
];

function draw_cover(context, art, x, y, width, height, palette) {
    const scale = Math.min(width / art.naturalWidth, height / art.naturalHeight);
    const artwork_width = art.naturalWidth * scale;
    const artwork_height = art.naturalHeight * scale;
    const left = x + (width - artwork_width) / 2;
    const top = y + (height - artwork_height) / 2;

    rounded_rect(context, left - 3, top - 3, artwork_width + 6, artwork_height + 6, 16);
    context.fillStyle = palette.light + '99';
    context.fill();
    context.save();
    rounded_rect(context, left, top, artwork_width, artwork_height, 13);
    context.clip();
    context.drawImage(art, left, top, artwork_width, artwork_height);
    context.restore();
}

function draw_choice_rail(context, x, y, width, count, total, ink, track) {
    rounded_rect(context, x, y, width, 7, 3.5);
    context.fillStyle = track;
    context.fill();
    if (!count || !total) return;
    const fill_width = Math.max(3.5, width * count / total);
    rounded_rect(context, x, y, fill_width, 7, Math.min(3.5, fill_width / 2));
    context.fillStyle = ink;
    context.fill();
}

function render_choice_summary(context, palette, summary, layout, top) {
    if (!summary?.total) {
        center_line(context, '선택 기록 없음', top + (layout === 'journal' ? 128 : 64), 760, 28, 600, palette.soft);
        return;
    }

    const { total, counts } = summary;
    center_line(context, `선택 기록 · 총 ${total}회`, top, 800, 26, 650, palette.soft);

    choice_types.forEach(({ kind, label, ink }, index) => {
        const count = counts[kind] || 0;
        const color = palette.choice_inks?.[index] || ink;
        const journal = layout === 'journal';
        const x = journal ? 136 + index % 2 * 412 : 128 + index * 206;
        const y = journal ? top + 42 + Math.floor(index / 2) * 101 : top + 44;
        const width = journal ? 396 : 188;

        if (journal) {
            rounded_rect(context, x, y, width, 85, 13);
            context.fillStyle = palette.rose + '12';
            context.fill();
        }

        context.textBaseline = 'middle';
        context.textAlign = journal ? 'left' : 'center';
        context.fillStyle = color;
        context.font = '710 34px Pretendard, "Malgun Gothic", sans-serif';
        context.fillText(`${count}회`, journal ? x + 113 : x + width / 2, y + (journal ? 29 : 17));
        context.fillStyle = palette.soft;
        context.font = '620 25px Pretendard, "Malgun Gothic", sans-serif';
        context.fillText(label, journal ? x + 24 : x + width / 2, y + (journal ? 29 : 55));
        const inset = journal ? 24 : 22;
        draw_choice_rail(context, x + inset, y + (journal ? 61 : 82), width - inset * 2, count, total, color, palette.track || '#fff6f72a');
    });
}

export async function make_ending_image({ image, ending, ending_type, player_name, affection, choice_summary, template = 'portrait' }) {
    const art = new Image();
    art.src = image;
    await Promise.all([art.decode(), document.fonts?.ready]);

    const canvas = document.createElement('canvas');
    canvas.width = card_width;
    canvas.height = card_height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('canvas');

    const journal = template === 'journal';
    const postcard = template === 'postcard';
    const palette = postcard ? {
        base: '#fbebe1', night: '#f5dcd7', dusk: '#fff8ed',
        light: '#85404e', rose: '#9b425c', soft: '#5b3c4e',
        track: '#743d5727', choice_inks: ['#a54460', '#88520f', '#684da2', '#675762']
    } : (palettes[ending_type] || palettes.normal);
    const base = context.createLinearGradient(0, 0, 0, card_height);
    base.addColorStop(0, palette.base);
    base.addColorStop(.78, palette.base);
    base.addColorStop(1, palette.night);
    context.fillStyle = base;
    context.fillRect(0, 0, card_width, card_height);

    const glow = context.createRadialGradient(540, 415, 0, 540, 415, 670);
    glow.addColorStop(0, palette.dusk);
    glow.addColorStop(1, palette.dusk + '00');
    context.fillStyle = glow;
    context.fillRect(0, 0, card_width, card_height);

    rounded_rect(context, 58, 54, 964, 1332, postcard ? 18 : 27);
    context.strokeStyle = palette.light + '64';
    context.lineWidth = 2;
    context.stroke();

    const score = `호감도 ${Number.isFinite(affection) ? affection : 0}점`;
    const main_ink = postcard ? '#462638' : '#fff4ed';
    tracked_label(context, ending.label, 540, 112, 6, palette.light);

    if (journal) {
        center_line(context, ending.title, 186, 840, 57, 780, main_ink);
        draw_cover(context, art, 120, 239, 840, 600, palette);
        center_line(context, player_name || '코랄단', 895, 810, 39, 690, palette.rose);
        center_line(context, ending.epilogue, 950, 840, 29, 500, palette.soft);
        center_line(context, score, 1018, 300, 27, 720, palette.light);
        render_choice_summary(context, palette, choice_summary, template, 1090);
    } else if (postcard) {
        small_star(context, 353, 112, 10, palette.rose);
        small_star(context, 727, 112, 10, palette.rose);
        rounded_rect(context, 241, 160, 598, 752, 12);
        context.fillStyle = '#fff8ef';
        context.fill();
        draw_cover(context, art, 268, 187, 544, 698, palette);
        center_line(context, ending.title, 970, 850, 57, 780, main_ink);
        center_line(context, player_name || '코랄단', 1035, 810, 37, 690, palette.rose);
        center_line(context, ending.epilogue, 1090, 840, 29, 500, palette.soft);
        center_line(context, score, 1148, 300, 27, 720, palette.light);
        render_choice_summary(context, palette, choice_summary, template, 1206);
    } else {
        small_star(context, 315, 112, 10, palette.rose);
        small_star(context, 765, 112, 10, palette.rose);
        draw_cover(context, art, 120, 160, 840, 704, palette);
        center_line(context, ending.title, 932, 840, 61, 780, main_ink);
        center_line(context, player_name || '코랄단', 1005, 810, 41, 690, palette.rose);
        center_line(context, ending.epilogue, 1063, 840, 29, 500, palette.soft);
        rounded_rect(context, 428, 1101, 224, 48, 24);
        context.fillStyle = palette.light + '16';
        context.fill();
        center_line(context, score, 1125, 194, 26, 720, palette.light);
        render_choice_summary(context, palette, choice_summary, template, 1192);
    }

    return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
}
