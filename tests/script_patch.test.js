
import assert from 'node:assert/strict';
import { script_v11, script_revision } from '../src/data/script_v1_1.js';
import { script_v111_resume } from '../src/data/script_v1_1_resume.js';
import { migrate_script_save } from '../src/utils/script_migration.js';
import { make_result_code, read_result_code } from '../src/utils/result_share.js';
import { get_ending_type } from '../src/utils/ending_logic.js';

const chapters=Object.values(script_v11.story);
assert.equal(chapters.length,8);
assert.equal(chapters.flat().length,599);
const choices=chapters.flat().filter(x=>x.type==='choice');
assert.equal(choices.length,22);
assert(choices.every(x=>x.options.length===3&&x.options.every(o=>o.reply.length&&o.reply.every(r=>r.sender&&r.text))));
const max=choices.reduce((s,x)=>s+Math.max(...x.options.map(o=>o.affection)),0);
const comic=choices.reduce((s,x)=>s+(x.options.find(o=>o.choice_kind==='joke')?.affection??Math.min(...x.options.map(o=>o.affection))),0);
assert.equal(max,100);
assert.equal(get_ending_type({affection:max}),'true');
assert.equal(get_ending_type({affection:comic}),'normal');
const songs=script_v11.story[6].filter(x=>x.type==='choice')[1].options;
assert(songs.every(o=>o.choice_kind==='correct'&&o.affection>0));
assert.equal(script_v11.story[6].filter(x=>x.type==='image').length,1);
assert.equal(script_v11.story[6].filter(x=>x.type==='music').length,1);
assert.equal(script_v11.story[8].length,34);
assert.equal(script_v11.endings.normal.length,84);
assert.equal(script_v11.endings.true.length,124);
assert.deepEqual(script_v11.endings.normal.filter(x=>x.type).map(x=>x.type),['name']);
assert.deepEqual(script_v11.endings.true.filter(x=>x.type).map(x=>x.type),['choice','name','oath']);
assert(script_v11.endings.true.some(x=>x.text==='언제나 공주님의 곁에서 함께 이야기를 써 내려갈 것을 맹세합니다.'));
assert(script_v11.endings.true.find(x=>x.type==='choice').options[2].reply.some(x=>x.speaker==='player'));

const saved = {script_revision:'1.1.1',affection:27,wrong_count:1,messages:[{text:'saved'}]};
let snapshots=0;
for (const [day,before] of Object.entries(script_v111_resume.story)) {
    const after=script_v11.story[day];
    let prior=-1;
    for (let step=0;step<=before.length;step++) {
        const migrated=migrate_script_save({...saved,day:Number(day),step});
        snapshots++;
        assert.equal(migrated.script_revision,script_revision);
        assert.strictEqual(migrated.messages,saved.messages);
        assert.equal(migrated.affection,saved.affection);
        assert.equal(migrated.wrong_count,1);
        assert(migrated.step>=prior&&migrated.step<=after.length,day+':'+step+' '+prior+' -> '+migrated.step);
        if (before[step]?.type==='choice') assert.equal(after[migrated.step].type,'choice');
        if (before[step-1]?.type==='choice') assert(migrated.step>prior);
        prior=migrated.step;
    }
    assert.equal(prior,after.length);
}
for(const [ending,before] of Object.entries(script_v111_resume.endings)){
    const after=script_v11.endings[ending];
    let prior=-1;
    for(let index=0;index<=before.length;index++){
        const migrated=migrate_script_save({...saved,day:8,step:24,affection:ending==='true'?100:0,beach_position:index});
        snapshots++;
        assert(migrated.beach_position>=prior&&migrated.beach_position<=after.length);
        if(before[index]?.type)assert.equal(after[migrated.beach_position].type,before[index].type);
        if(before[index-1]?.type)assert(migrated.beach_position>prior);
        prior=migrated.beach_position;
    }
    assert.equal(prior,after.length);
}
const old_choice=script_v111_resume.story[7].findIndex(x=>x.type==='choice');
const reply_queue=[{sender:'molala',text:'아직 읽지 않은 답장'}];
const pending=migrate_script_save({...saved,day:7,step:old_choice,choice_history:[[7,old_choice,2]],choice_pending:true,reply_queue});
assert.equal(pending.choice_pending,true);
assert.strictEqual(pending.reply_queue,reply_queue);
assert.deepEqual(pending.choice_history,[[7,pending.step,2]]);
const mid_beach=script_v111_resume.endings.true.findIndex(x=>x.type==='choice');
const beach_reply=[{speaker:'모라라',text:'아직 읽지 않은 대사'}];
const beach=migrate_script_save({...saved,day:8,step:24,affection:100,beach_position:mid_beach,beach_reply,beach_choices:[[mid_beach,2]]});
assert.strictEqual(beach.beach_reply,beach_reply);
assert.deepEqual(beach.beach_choices,[[beach.beach_position,2]]);
console.log({chatEvents:chapters.flat().length,choices:choices.length,max,comic,snapshots});

assert.equal(script_revision, '1.1.3');
for (const [ending, controls, previous_length] of [
    ['normal', [[49, 'name']], 74],
    ['true', [[66, 'choice'], [74, 'name'], [84, 'oath']], 115]
]) {
    let previous = -1;
    for (let position = 0; position <= previous_length; position++) {
        const old_save = { ...saved, script_revision: '1.1.2', day: 8, step: 34,
            affection: ending === 'true' ? 100 : 0, beach_position: position };
        const migrated = migrate_script_save(old_save);
        assert.equal(migrated.step, old_save.step);
        assert.equal(migrated.affection, old_save.affection);
        assert(migrated.beach_position >= previous);
        const control = controls.find(([at]) => at === position);
        if (control) assert.equal(script_v11.endings[ending][migrated.beach_position]?.type, control[1]);
        if (controls.some(([at]) => at + 1 === position)) assert(migrated.beach_position > previous);
        previous = migrated.beach_position;
    }
    assert.equal(previous, script_v11.endings[ending].length);
}
const first_choice = script_v11.story[1].findIndex((event) => event.type === 'choice');
const legacy_code = 'MOLALA1.' + Buffer.from(JSON.stringify([0, 0, [[0, 0]], []])).toString('base64url');
assert.equal(read_result_code(legacy_code).choices.length, 1);
const result_code = make_result_code({ ending_confirmed: true, affection: 0, choice_history: [[1, first_choice, 0]] });
assert.match(result_code, /^MOLALA2\./);
assert.equal(read_result_code(result_code).choices.length, 1);

const tiara = script_v11.story[1].find(scene =>
    scene.options?.some(option => option.text === '코랄단이 매년 기다릴 만한 날이네요')
);
assert.deepEqual(tiara.options.map(o => [o.text, o.choice_kind, o.affection]), [
    ['내용은 잘 모르겠고, 귀여우시네요', 'wrong', 0],
    ['그럼 티아라를 받기 전까지는 왕권이 없는 가짜 공주님이셨군요', 'joke', 3],
    ['코랄단이 매년 기다릴 만한 날이네요', 'correct', 5],
]);
for (const affection of [69, 70, 71]) {
    assert.equal(get_ending_type({affection}), affection < 70 ? 'normal' : 'true');
}
