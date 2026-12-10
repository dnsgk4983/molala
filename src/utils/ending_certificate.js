export const ending_heart = {
    color: '#ff9baa',
    path: 'M12 20.5 4.3 13C-1 7.7 6.4 1.2 12 7.2c5.6-6 13 .5 7.7 5.8Z'
};

const traits = [
    { kind: 'correct', label: '충신 코랄단', color: '#ff9299' },
    { kind: 'joke', label: '짓궂은 야랄단', color: '#a7d5e9' },
    { kind: 'wrong', label: '뉴비 코랄단', color: '#ffd1be' }
];

export function get_traits({ counts }) {
    const total = traits.reduce((sum, trait) => sum + counts[trait.kind], 0);
    const rows = traits.map((trait) => ({
        ...trait,
        count: counts[trait.kind],
        percent: total ? Math.floor(100 * counts[trait.kind] / total) : 0
    }));
    if (total) {
        const remainder = 100 - rows.reduce((sum, row) => sum + row.percent, 0);
        const ranked = [...rows].sort((a, b) => (100 * b.count % total) - (100 * a.count % total));
        ranked.slice(0, remainder).forEach((row) => row.percent++);
    }
    const peak = Math.max(...rows.map((row) => row.count));
    const leaders = rows.filter((row) => row.count === peak);
    const label = !total ? '선택 기록 없음' : leaders.length === 1 ? leaders[0].label : '균형 잡힌 코랄단';
    return { rows, label };
}

export async function save_certificate({ ending, player_name, affection, traits: result }) {
    await document.fonts?.ready;
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1460;
    const ctx = canvas.getContext('2d');
    const light = '#fff4f3';
    const peach = '#ffc8c0';
    const muted = '#d6c3de';
    function box(x, y, w, h, radius, color, outline = false) {
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, Math.min(radius, w / 2));
        if (outline) {
            ctx.strokeStyle = color;
            ctx.stroke();
        } else {
            ctx.fillStyle = color;
            ctx.fill();
        }
    }
    function text(value, x, y, size, color, align = 'center', max = 890, serif = false) {
        ctx.font = '500 ' + size + 'px ' + (serif ? '"Noto Serif CJK KR", Batang, serif' : 'Pretendard, "Malgun Gothic", sans-serif');
        ctx.textAlign = align;
        ctx.textBaseline = 'middle';
        ctx.fillStyle = color;
        ctx.fillText(value, x, y, max);
    }
    box(0, 0, 1080, 1460, 42, '#49365d');
    ctx.lineWidth = 2;
    box(30, 30, 1020, 1400, 25, '#ab8ea9', true);
    box(43, 43, 994, 1374, 19, '#796280', true);
    for (const x of [78, 1002]) {
        for (const y of [87, 1380]) text('✦', x, y, 29, peach);
    }
    box(275, 102, 530, 69, 35, '#a188a6', true);
    text('✦   ' + ending.label + '   ✦', 540, 137, 32, peach);
    text(ending.title, 540, 277, 65, light, 'center', 900, true);
    text('✦     ✦     ✦', 540, 354, 25, '#ff969e');
    text(player_name || '코랄단', 540, 460, 62, peach);
    box(395, 508, 290, 2, 1, '#ad92a9');
    text('님께', 540, 550, 32, muted);
    const words = ending.epilogue.split(' ');
    text(words.slice(0, -1).join(' '), 540, 637, 39, light, 'center', 890, true);
    text(words.at(-1), 540, 699, 39, light, 'center', 890, true);
    box(365, 762, 350, 81, 40, '#594368');
    const score_label = '호감도 ' + affection + '점';
    ctx.font = '500 37px Pretendard, "Malgun Gothic", sans-serif';
    const icon_size = 38;
    const icon_gap = 12;
    const score_left = 540 - (icon_size + icon_gap + ctx.measureText(score_label).width) / 2;
    ctx.save();
    ctx.translate(score_left, 804 - icon_size / 2);
    ctx.scale(icon_size / 24, icon_size / 24);
    ctx.fillStyle = ending_heart.color;
    ctx.fill(new Path2D(ending_heart.path));
    ctx.restore();
    text(score_label, score_left + icon_size + icon_gap, 804, 37, light, 'left');
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.moveTo(95, 885);
    ctx.lineTo(985, 885);
    ctx.strokeStyle = '#977c9c';
    ctx.stroke();
    ctx.setLineDash([]);
    text('코랄단 성향', 95, 947, 31, muted, 'left');
    text(result.label, 985, 947, 39, light, 'right');
    result.rows.forEach((row, index) => {
        const y = 1020 + 59 * index;
        text(row.label, 95, y, 33, light, 'left', 237);
        box(350, y - 7, 520, 14, 7, '#6b5677');
        if (row.percent) box(350, y - 7, 5.2 * row.percent, 14, 7, row.color);
        text(row.percent + '%', 985, y, 32, muted, 'right');
    });
    text('산호왕국 공주 모라라', 95, 1326, 32, muted, 'left');
    ctx.save();
    ctx.translate(936, 1320);
    ctx.rotate(-0.12);
    box(-48, -48, 96, 96, 48, '#ff9a9d', true);
    ctx.beginPath();
    ctx.moveTo(-23, -11);
    ctx.lineTo(-10, 0);
    ctx.lineTo(0, -17);
    ctx.lineTo(10, 0);
    ctx.lineTo(23, -11);
    ctx.lineTo(18, 15);
    ctx.lineTo(-18, 15);
    ctx.closePath();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#ff9a9d';
    ctx.stroke();
    ctx.restore();
    return new Promise((resolve, reject) => canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error('PNG 생성 실패'));
    }, 'image/png'));
}
