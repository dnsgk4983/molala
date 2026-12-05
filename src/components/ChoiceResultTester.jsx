import { useEffect, useState } from 'react';
import { ending_data } from '../data/ending_data.js';
import { ending_image_templates, make_ending_image } from '../utils/ending_image.js';
import normal_art from '../assets/images/ending_normal.png';
import true_art from '../assets/images/ending_true.png';

const samples = [
    { id: 'mixed', label: '고르게 선택', correct: 10, joke: 7, wrong: 3, neutral: 4 },
    { id: 'joke', label: '개그 위주', correct: 4, joke: 16, wrong: 2, neutral: 2 },
    { id: 'perfect', label: '전부 정답', correct: 24, joke: 0, wrong: 0, neutral: 0 },
    { id: 'empty', label: '기록 없음', correct: 0, joke: 0, wrong: 0, neutral: 0 }
];

function ChoiceResultTester() {
    const [template, set_template] = useState('portrait');
    const [sample, set_sample] = useState('mixed');
    const [ending_type, set_ending_type] = useState('true');
    const [result, set_result] = useState(null);
    const key = `${template}:${sample}:${ending_type}`;
    const active = result?.key === key ? result : null;

    useEffect(() => {
        let current = true;
        let object_url;
        const { correct, joke, wrong, neutral } = samples.find((item) => item.id === sample);
        const counts = { correct, joke, wrong, neutral };
        make_ending_image({
            image: ending_type === 'true' ? true_art : normal_art,
            ending: ending_data[ending_type],
            ending_type,
            player_name: '테스터',
            affection: ending_type === 'true' ? 92 : 48,
            choice_summary: { counts, total: correct + joke + wrong + neutral },
            template
        })
            .then((blob) => {
                if (!current) return;
                if (!blob) throw new Error('preview');
                object_url = URL.createObjectURL(blob);
                set_result({ key, url: object_url });
            })
            .catch(() => {
                if (current) set_result({ key, error: true });
            });
        return () => {
            current = false;
            if (object_url) URL.revokeObjectURL(object_url);
        };
    }, [template, sample, ending_type, key]);

    const groups = [
        ['이미지 템플릿', ending_image_templates, template, set_template],
        ['선택 기록 예시', samples, sample, set_sample],
        ['엔딩 종류', [{ id: 'true', label: '진엔딩' }, { id: 'normal', label: '노멀 엔딩' }], ending_type, set_ending_type]
    ];

    return (
        <section className="choice_result_tester" aria-label="선택지 테스트">
            <p className="choice_result_tester__note">예시 기록으로 비교해요. 실제 플레이 기록과 기본 저장 디자인은 바뀌지 않아요.</p>
            {groups.map(([label, options, checked, select]) => (
                <fieldset className="start_settings__group" key={label}>
                    <legend>{label}</legend>
                    <div className="start_settings__options">
                        {options.map(({ id, label: name }) => (
                            <button
                                className={`start_settings__option ${id === checked ? 'start_settings__option_active' : ''}`}
                                key={id}
                                type="button"
                                aria-pressed={id === checked}
                                onClick={() => {
                                    if (id === checked) return;
                                    set_result(null);
                                    select(id);
                                }}
                            >
                                {name}
                            </button>
                        ))}
                    </div>
                </fieldset>
            ))}
            <div className="choice_result_tester__frame" aria-busy={!active}>
                {active?.url
                    ? <img src={active.url} alt={`${ending_image_templates.find(({ id }) => id === template).label} 결과 이미지`} />
                    : <span role={active?.error ? 'alert' : 'status'}>{active?.error ? '미리보기를 불러오지 못했어요.' : '이미지 만드는 중…'}</span>}
            </div>
            <button
                className="start_settings__back ui_button"
                type="button"
                disabled={!active?.url}
                onClick={() => {
                    const link = document.createElement('a');
                    link.href = active.url;
                    link.download = `molala_test_${ending_type}_${template}_${sample}.png`;
                    document.body.appendChild(link);
                    link.click();
                    link.remove();
                }}
            >
                테스트 이미지 저장
            </button>
        </section>
    );
}

export default ChoiceResultTester;
