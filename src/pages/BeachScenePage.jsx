import { useEffect, useState } from 'react';
import { load_game, save_game } from '../utils/save_game.js';
import { get_ending_type } from '../utils/ending_logic.js';

const image_modules = import.meta.glob(
    '../assets/images/**/*.{png,jpg,jpeg,webp}',
    {
        eager: true,
        query: '?url',
        import: 'default'
    }
);

const images = Object.fromEntries(
    Object.entries(image_modules).map(([path, url]) => [
        path.split('/').pop(),
        url
    ])
);

const ending_scripts = {
    "normal": [
        {
            "speaker": "모라라",
            "text": "움직이지 마세요."
        },
        {
            "speaker": "player",
            "text": "…네?"
        },
        {
            "speaker": "모라라",
            "text": "산호왕국 특별수사대입니다."
        },
        {
            "speaker": "모라라",
            "text": "기사단장 사칭 혐의로 체포하겠습니다."
        },
        {
            "speaker": "",
            "text": "(…)"
        },
        {
            "speaker": "",
            "text": "(진짜 체포 엔딩이 있다고?)"
        },
        {
            "speaker": "모라라",
            "text": "ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "아니 표정 봐ㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "찾았다 이말이야!!"
        },
        {
            "speaker": "모라라",
            "text": "모라라 공주님 등장~!"
        },
        {
            "speaker": "player",
            "text": "…공주님?"
        },
        {
            "speaker": "모라라",
            "text": "응, 나야ㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "아니 근데 직접 만나서 공주님이라고 하니까 좀 부끄럽네."
        },
        {
            "speaker": "모라라",
            "text": "오~"
        },
        {
            "speaker": "모라라",
            "text": "개복치도 잘 데려왔구만!"
        },
        {
            "speaker": "",
            "text": "(모라라가 휴대폰에 달린 개복치 키링을 가리켰다.)"
        },
        {
            "speaker": "모라라",
            "text": "역시 내가 아는 단장은 아니네."
        },
        {
            "speaker": "player",
            "text": "…네?!"
        },
        {
            "speaker": "모라라",
            "text": "아니ㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "내가 원래 단장 얼굴도 모를 줄 알았어?"
        },
        {
            "speaker": "모라라",
            "text": "오래 알고 지낸 사람인데 당연히 알지!!"
        },
        {
            "speaker": "player",
            "text": "그럼 제가 다른 사람이라는 걸 알고 계셨어요?"
        },
        {
            "speaker": "모라라",
            "text": "처음에는 그냥 장난치는 줄 알았지."
        },
        {
            "speaker": "모라라",
            "text": "근데 공주절도 모르고."
        },
        {
            "speaker": "모라라",
            "text": "말투도 완전히 달라지고."
        },
        {
            "speaker": "모라라",
            "text": "갑자기 급여 얘기만 엄청 하잖아ㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "그래서 특별 감사도 했었구!"
        },
        {
            "speaker": "player",
            "text": "그게 진짜 조사였어요?"
        },
        {
            "speaker": "모라라",
            "text": "어느 정도는?"
        },
        {
            "speaker": "모라라",
            "text": "ㅋㅋㅋㅋㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "며칠 전에 내가 처음 기사단장으로 임명했을 때 얘기 물어봤잖아."
        },
        {
            "speaker": "player",
            "text": "아…"
        },
        {
            "speaker": "모라라",
            "text": "기사단장의 의무는 잘 알고 있는데 정작 그때 얘기는 모르더라고."
        },
        {
            "speaker": "모라라",
            "text": "그래서 아~ 다른 사람이구나 했지."
        },
        {
            "speaker": "player",
            "text": "그때부터 알고도 모르는 척하신 거예요?"
        },
        {
            "speaker": "모라라",
            "text": "응ㅋㅋㅋ"
        },
        {
            "speaker": "player",
            "text": "…그럼 왜 계속 저랑 이야기하셨어요?"
        },
        {
            "speaker": "모라라",
            "text": "처음에는 원래 단장한테 무슨 일이 생겼나 싶었지."
        },
        {
            "speaker": "모라라",
            "text": "근데 너랑 얘기하다 보니까 재밌더라고."
        },
        {
            "speaker": "모라라",
            "text": "무슨 말을 해도 내가 예상한 답장이 안 돌아오는 거야ㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "대체 어떤 사람이길래 이런가 싶기도 했고."
        },
        {
            "speaker": "모라라",
            "text": "그래서 한번 만나보고 싶었어."
        },
        {
            "speaker": "player",
            "text": "…죄송해요."
        },
        {
            "speaker": "player",
            "text": "처음에 해변에서 이 휴대폰을 주웠는데."
        },
        {
            "speaker": "player",
            "text": "돌려줘야 한다고 생각하면서도 계속 답장하게 됐어요."
        },
        {
            "speaker": "모라라",
            "text": "응."
        },
        {
            "speaker": "모라라",
            "text": "그래도 다음부터는 남의 휴대폰으로 답장하고 그러면 안 돼."
        },
        {
            "speaker": "player",
            "text": "네…"
        },
        {
            "speaker": "모라라",
            "text": "근데 나도 알고서 계속 연락한 거잖아."
        },
        {
            "speaker": "모라라",
            "text": "너무 그렇게 울상 짓고 있지는 마ㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "나 오늘 재밌게 놀러 온 거거든?!"
        },
        {
            "speaker": "player",
            "text": "…네."
        },
        {
            "speaker": "모라라",
            "text": "아 그리구 원래 단장 말이야."
        },
        {
            "speaker": "모라라",
            "text": "오늘 아침에 다른 코랄단을 통해서 연락 왔어."
        },
        {
            "speaker": "모라라",
            "text": "일단 무사하대!"
        },
        {
            "speaker": "모라라",
            "text": "어디서 뭘 하고 있었는지는 나중에 제대로 물어봐야겠지만ㅋㅋㅋ"
        },
        {
            "speaker": "player",
            "text": "정말 다행이네요."
        },
        {
            "speaker": "모라라",
            "text": "그 휴대폰은 내가 받아서 돌려줄게."
        },
        {
            "speaker": "player",
            "text": "네. 부탁드릴게요."
        },
        {
            "speaker": "",
            "text": "(개복치 키링이 달린 휴대폰을 공주님에게 건넸다.)"
        },
        {
            "speaker": "",
            "text": "(이걸로 일주일간의 기사단장 생활도 끝이구나.)"
        },
        {
            "speaker": "모라라",
            "text": "아 근데 나 오늘 코랄단이랑 하기로 한 게 아직 잔뜩 남아 있거든."
        },
        {
            "speaker": "모라라",
            "text": "육지에 하루밖에 못 나오는데 일정을 엄청 잡아버렸어ㅋㅋㅋ"
        },
        {
            "speaker": "player",
            "text": "아… 그렇군요."
        },
        {
            "speaker": "모라라",
            "text": "그래도 일주일 동안 너랑 이야기하는 거 되게 재밌었어."
        },
        {
            "speaker": "모라라",
            "text": "덕분에 새로운 코랄단도 알게 됐구!"
        },
        {
            "speaker": "player",
            "text": "저도 정말 즐거웠어요."
        },
        {
            "speaker": "모라라",
            "text": "앞으로도 내 방송 보러 와줄 거지?"
        },
        {
            "speaker": "player",
            "text": "물론이죠."
        },
        {
            "speaker": "모라라",
            "text": "쪼아요!!"
        },
        {
            "speaker": "모라라",
            "text": "아 맞다!"
        },
        {
            "speaker": "모라라",
            "text": "생각해 보니까 아직 네 이름도 모르잖아."
        },
        {
            "speaker": "모라라",
            "text": "이제 기사단장이라고 부르면 안 되니까."
        },
        {
            "speaker": "모라라",
            "text": "이름 알려줘!"
        },
        {
            "type": "name",
            "text": ""
        },
        {
            "speaker": "player",
            "text": "제 이름은 {name}이에요."
        },
        {
            "speaker": "모라라",
            "text": "{name}?"
        },
        {
            "speaker": "모라라",
            "text": "오~"
        },
        {
            "speaker": "모라라",
            "text": "일주일 만에 제대로 자기소개하네ㅋㅋㅋ"
        },
        {
            "speaker": "player",
            "text": "늦어서 죄송합니다."
        },
        {
            "speaker": "모라라",
            "text": "ㅋㅋㅋㅋㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "이제 방송에서 {name}이라는 닉네임 보이면 반갑겠다."
        },
        {
            "speaker": "player",
            "text": "열심히 채팅 치겠습니다."
        },
        {
            "speaker": "모라라",
            "text": "아 근데 와가지고 메이드 미연시 추천하고 그러면 안 된다?"
        },
        {
            "speaker": "player",
            "text": "노력해 보겠습니다."
        },
        {
            "speaker": "모라라",
            "text": "노력 말고!!!!"
        },
        {
            "speaker": "모라라",
            "text": "하여간ㅋㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "아무튼 앞으로 잘 부탁해, {name}!"
        },
        {
            "speaker": "모라라",
            "text": "다음에 또 만나자!"
        },
        {
            "speaker": "player",
            "text": "네."
        },
        {
            "speaker": "player",
            "text": "공주절 축하드려요, 공주님."
        },
        {
            "speaker": "모라라",
            "text": "고마워!!"
        },
        {
            "speaker": "모라라",
            "text": "또 보쟈구~"
        },
        {
            "speaker": "",
            "text": "(공주님이 환하게 웃으며 손을 흔들었다.)"
        },
        {
            "speaker": "",
            "text": "(처음에는 그저 우연히 주운 휴대폰이었다.)"
        },
        {
            "speaker": "",
            "text": "(그리고 오늘, 나는 공주님의 새로운 코랄단이 되었다.)"
        },
        {
            "speaker": "",
            "text": "(비록 기사단장으로 남지는 못했지만.)"
        },
        {
            "speaker": "",
            "text": "(앞으로 함께할 시간은 아직 많으니까.)"
        }
    ],
    "true": [
        {
            "speaker": "모라라",
            "text": "움직이지 마세요."
        },
        {
            "speaker": "player",
            "text": "…네?"
        },
        {
            "speaker": "모라라",
            "text": "산호왕국 특별수사대입니다."
        },
        {
            "speaker": "모라라",
            "text": "기사단장 사칭 혐의로 체포하겠습니다."
        },
        {
            "speaker": "",
            "text": "(…)"
        },
        {
            "speaker": "",
            "text": "(진짜 체포 엔딩이 있다고?)"
        },
        {
            "speaker": "모라라",
            "text": "ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "아니 표정 봐ㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "찾았다 이말이야!!"
        },
        {
            "speaker": "모라라",
            "text": "모라라 공주님 등장~!"
        },
        {
            "speaker": "player",
            "text": "…공주님?"
        },
        {
            "speaker": "모라라",
            "text": "응, 나야ㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "아니 근데 직접 만나서 공주님이라고 하니까 좀 부끄럽네."
        },
        {
            "speaker": "모라라",
            "text": "오~"
        },
        {
            "speaker": "모라라",
            "text": "개복치도 잘 데려왔구만!"
        },
        {
            "speaker": "",
            "text": "(모라라가 휴대폰에 달린 개복치 키링을 가리켰다.)"
        },
        {
            "speaker": "모라라",
            "text": "역시 내가 아는 단장은 아니네."
        },
        {
            "speaker": "player",
            "text": "…네?!"
        },
        {
            "speaker": "모라라",
            "text": "아니ㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "내가 원래 단장 얼굴도 모를 줄 알았어?"
        },
        {
            "speaker": "모라라",
            "text": "오래 알고 지낸 사람인데 당연히 알지!!"
        },
        {
            "speaker": "player",
            "text": "그럼 제가 다른 사람이라는 걸 알고 계셨어요?"
        },
        {
            "speaker": "모라라",
            "text": "처음에는 그냥 장난치는 줄 알았지."
        },
        {
            "speaker": "모라라",
            "text": "근데 공주절도 모르고."
        },
        {
            "speaker": "모라라",
            "text": "말투도 완전히 달라지고."
        },
        {
            "speaker": "모라라",
            "text": "갑자기 급여 얘기만 엄청 하잖아ㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "그래서 특별 감사도 했었구!"
        },
        {
            "speaker": "player",
            "text": "그게 진짜 조사였어요?"
        },
        {
            "speaker": "모라라",
            "text": "어느 정도는?"
        },
        {
            "speaker": "모라라",
            "text": "ㅋㅋㅋㅋㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "며칠 전에 내가 처음 기사단장으로 임명했을 때 얘기 물어봤잖아."
        },
        {
            "speaker": "player",
            "text": "아…"
        },
        {
            "speaker": "모라라",
            "text": "기사단장의 의무는 잘 알고 있는데 정작 그때 얘기는 모르더라고."
        },
        {
            "speaker": "모라라",
            "text": "그래서 아~ 다른 사람이구나 했지."
        },
        {
            "speaker": "player",
            "text": "그때부터 알고도 모르는 척하신 거예요?"
        },
        {
            "speaker": "모라라",
            "text": "응ㅋㅋㅋ"
        },
        {
            "speaker": "player",
            "text": "…그럼 왜 계속 저랑 이야기하셨어요?"
        },
        {
            "speaker": "모라라",
            "text": "처음에는 원래 단장한테 무슨 일이 생겼나 싶었지."
        },
        {
            "speaker": "모라라",
            "text": "근데 너랑 얘기하다 보니까 재밌더라고."
        },
        {
            "speaker": "모라라",
            "text": "무슨 말을 해도 내가 예상한 답장이 안 돌아오는 거야ㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "대체 어떤 사람이길래 이런가 싶기도 했고."
        },
        {
            "speaker": "모라라",
            "text": "그래서 한번 만나보고 싶었어."
        },
        {
            "speaker": "player",
            "text": "…죄송해요."
        },
        {
            "speaker": "player",
            "text": "처음에 해변에서 이 휴대폰을 주웠는데."
        },
        {
            "speaker": "player",
            "text": "돌려줘야 한다고 생각하면서도 계속 답장하게 됐어요."
        },
        {
            "speaker": "모라라",
            "text": "응."
        },
        {
            "speaker": "모라라",
            "text": "그래도 다음부터는 남의 휴대폰으로 답장하고 그러면 안 돼."
        },
        {
            "speaker": "player",
            "text": "네…"
        },
        {
            "speaker": "모라라",
            "text": "근데 나도 알고서 계속 연락한 거잖아."
        },
        {
            "speaker": "모라라",
            "text": "너무 그렇게 울상 짓고 있지는 마ㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "나 오늘 재밌게 놀러 온 거거든?!"
        },
        {
            "speaker": "player",
            "text": "…네."
        },
        {
            "speaker": "모라라",
            "text": "아 그리구 원래 단장 말이야."
        },
        {
            "speaker": "모라라",
            "text": "오늘 아침에 다른 코랄단을 통해서 연락 왔어."
        },
        {
            "speaker": "모라라",
            "text": "일단 무사하대!"
        },
        {
            "speaker": "모라라",
            "text": "어디서 뭘 하고 있었는지는 나중에 제대로 물어봐야겠지만ㅋㅋㅋ"
        },
        {
            "speaker": "player",
            "text": "정말 다행이네요."
        },
        {
            "speaker": "모라라",
            "text": "그 휴대폰은 내가 받아서 돌려줄게."
        },
        {
            "speaker": "player",
            "text": "네. 부탁드릴게요."
        },
        {
            "speaker": "",
            "text": "(개복치 키링이 달린 휴대폰을 공주님에게 건넸다.)"
        },
        {
            "speaker": "",
            "text": "(이걸로 일주일간의 기사단장 생활도 끝이구나.)"
        },
        {
            "speaker": "모라라",
            "text": "근데 있잖아."
        },
        {
            "speaker": "모라라",
            "text": "생각해 보니까 너도 일주일 동안 참 많은 걸 해줬더라고."
        },
        {
            "speaker": "player",
            "text": "제가요?"
        },
        {
            "speaker": "모라라",
            "text": "응."
        },
        {
            "speaker": "모라라",
            "text": "공주절 멘트도 봐줬지."
        },
        {
            "speaker": "모라라",
            "text": "내 노래도 들어줬지."
        },
        {
            "speaker": "모라라",
            "text": "어제는 준비하느라 정신없었는데 응원도 해주고."
        },
        {
            "speaker": "모라라",
            "text": "가끔 진짜 말도 안 되는 소리로 나를 웃겨준 것도 그렇고ㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "덕분에 공주절 준비하는 동안 나도 되게 재밌었거든."
        },
        {
            "speaker": "player",
            "text": "…저도 정말 즐거웠어요."
        },
        {
            "speaker": "모라라",
            "text": "히히 고마워."
        },
        {
            "speaker": "player",
            "text": "이제 기사단장 업무도 끝났네요."
        },
        {
            "speaker": "모라라",
            "text": "그러게?"
        },
        {
            "speaker": "모라라",
            "text": "근데 그걸로 끝내기에는 좀 아쉬운데."
        },
        {
            "speaker": "모라라",
            "text": "움…"
        },
        {
            "speaker": "모라라",
            "text": "아!"
        },
        {
            "speaker": "모라라",
            "text": "그럼 이렇게 하면 되겠다."
        },
        {
            "speaker": "player",
            "text": "…네?"
        },
        {
            "speaker": "모라라",
            "text": "앞으로도 내 기사단장이 되어줄래?"
        },
        {
            "speaker": "player",
            "text": "…네?!"
        },
        {
            "speaker": "player",
            "text": "근데 이미 기사단장이 있잖아요?"
        },
        {
            "speaker": "모라라",
            "text": "아니!"
        },
        {
            "speaker": "모라라",
            "text": "기사단장이 꼭 한 명이어야 한다는 법 있어?!"
        },
        {
            "speaker": "player",
            "text": "…없나요?"
        },
        {
            "speaker": "모라라",
            "text": "내가 공주인데!!"
        },
        {
            "speaker": "모라라",
            "text": "내가 정하면 되는 거 아니야아ㅏㅏ!!"
        },
        {
            "speaker": "player",
            "text": "산호왕국은 입법 절차가 상당히 간소하군요."
        },
        {
            "speaker": "모라라",
            "text": "ㅋㅋㅋㅋㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "아무튼!"
        },
        {
            "speaker": "모라라",
            "text": "기사단장 일은 이미 일주일이나 해봤잖아."
        },
        {
            "speaker": "모라라",
            "text": "이제 굳이 다른 사람인 척할 필요도 없고."
        },
        {
            "speaker": "모라라",
            "text": "그냥 지금처럼 나랑 같이 놀고 얘기하면 되는 거지."
        },
        {
            "speaker": "모라라",
            "text": "어때?"
        },
        {
            "type": "choice",
            "options": [
                {
                    "text": "기꺼이 공주님의 기사단장이 되겠습니다.",
                    "affection": 0,
                    "reply": [
                        {
                            "sender": "molala",
                            "text": "오~"
                        },
                        {
                            "sender": "molala",
                            "text": "쪼아요!!"
                        },
                        {
                            "sender": "molala",
                            "text": "역시 말이 잘 통하는구만ㅋㅋㅋ"
                        }
                    ]
                },
                {
                    "text": "앞으로도 공주님과 함께하고 싶어요.",
                    "affection": 0,
                    "reply": [
                        {
                            "sender": "molala",
                            "text": "히히"
                        },
                        {
                            "sender": "molala",
                            "text": "나도!"
                        },
                        {
                            "sender": "molala",
                            "text": "앞으로 같이 재밌는 거 많이 하자."
                        },
                        {
                            "sender": "molala",
                            "text": "아직 해보고 싶은 게 엄청 많거든!"
                        }
                    ]
                },
                {
                    "text": "정규직 전환인가요?",
                    "affection": 0,
                    "reply": [
                        {
                            "sender": "molala",
                            "text": "응ㅋㅋㅋ"
                        },
                        {
                            "sender": "molala",
                            "text": "축하합니다!"
                        },
                        {
                            "sender": "molala",
                            "text": "일주일간의 수습 기간을 성공적으로 마치셨습니다."
                        },
                        {
                            "sender": "player",
                            "text": "급여는 어떻게 되나요?"
                        },
                        {
                            "sender": "molala",
                            "text": "추후 협의."
                        },
                        {
                            "sender": "player",
                            "text": "…"
                        },
                        {
                            "sender": "molala",
                            "text": "ㅋㅋㅋㅋㅋㅋㅋㅋ"
                        }
                    ]
                }
            ]
        },
        {
            "speaker": "모라라",
            "text": "자 그럼!"
        },
        {
            "speaker": "모라라",
            "text": "새로운 기사단장 임명식을 진행하도록 하겠습니다."
        },
        {
            "speaker": "모라라",
            "text": "크흠."
        },
        {
            "speaker": "모라라",
            "text": "아 잠깐만ㅋㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "생각해 보니까 나 아직 네 이름도 모르잖아!"
        },
        {
            "speaker": "player",
            "text": "아."
        },
        {
            "speaker": "모라라",
            "text": "일주일이나 얘기했는데 이제 자기소개를 하네ㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "자, 산호왕국의 새로운 기사단장이 될 자여!"
        },
        {
            "speaker": "모라라",
            "text": "그대의 이름을 밝히시오!"
        },
        {
            "type": "name",
            "text": ""
        },
        {
            "speaker": "player",
            "text": "제 이름은 {name}입니다."
        },
        {
            "speaker": "모라라",
            "text": "{name}!"
        },
        {
            "speaker": "모라라",
            "text": "쪼아요!!"
        },
        {
            "speaker": "모라라",
            "text": "그럼 다시 제대로 할게."
        },
        {
            "speaker": "모라라",
            "text": "오늘부로!"
        },
        {
            "speaker": "모라라",
            "text": "{name}을 산호왕국의 새로운 코랄기사단장으로 임명합니다!"
        },
        {
            "speaker": "",
            "text": "(공주님이 작은 산호 왕관을 내 머리 위에 올려주었다.)"
        },
        {
            "speaker": "모라라",
            "text": "오~ 잘 어울리네ㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "이제 진짜 기사단장이다 이말이야!!"
        },
        {
            "speaker": "player",
            "text": "감사합니다, 공주님."
        },
        {
            "speaker": "모라라",
            "text": "아 맞다!"
        },
        {
            "speaker": "모라라",
            "text": "새 기사단장이면 맹세도 해야지!"
        },
        {
            "speaker": "player",
            "text": "맹세요?"
        },
        {
            "speaker": "모라라",
            "text": "응!"
        },
        {
            "speaker": "모라라",
            "text": "원래 단장도 처음 임명할 때 했었잖아."
        },
        {
            "speaker": "모라라",
            "text": "이번에는 네가 하고 싶은 말로 해봐."
        },
        {
            "speaker": "",
            "text": "(나만의 맹세라…)"
        },
        {
            "speaker": "player",
            "text": "앞으로도 공주님의 이야기를 열심히 듣겠습니다."
        },
        {
            "speaker": "player",
            "text": "그리고 제가 하고 싶은 이야기도 많이 들려드릴게요."
        },
        {
            "speaker": "모라라",
            "text": "오~"
        },
        {
            "speaker": "모라라",
            "text": "제6조도 잘 기억하고 있구만?"
        },
        {
            "speaker": "모라라",
            "text": "쪼아요!!"
        },
        {
            "speaker": "모라라",
            "text": "아 근데 제3조도 잊으면 안 된다?"
        },
        {
            "speaker": "player",
            "text": "그 조항은 아직도 폐지되지 않았나요?"
        },
        {
            "speaker": "모라라",
            "text": "당연하지!!!!"
        },
        {
            "speaker": "모라라",
            "text": "너 때문에라도 절대 폐지 안 해."
        },
        {
            "speaker": "player",
            "text": "아쉽군요."
        },
        {
            "speaker": "모라라",
            "text": "ㅋㅋㅋㅋㅋㅋㅋ"
        },
        {
            "speaker": "모라라",
            "text": "아무튼 앞으로 잘 부탁해, {name}!"
        },
        {
            "speaker": "모라라",
            "text": "나의 새로운 기사단장!"
        },
        {
            "speaker": "",
            "text": "(일주일 전, 우연히 주운 휴대폰에서 시작된 이야기.)"
        },
        {
            "speaker": "",
            "text": "(이제는 누군가의 자리를 대신하는 것이 아니라.)"
        },
        {
            "speaker": "",
            "text": "(내 이름으로 새로운 이야기를 시작할 수 있게 되었다.)"
        },
        {
            "speaker": "모라라",
            "text": "앞으로도 내 얘기 잘 들어주고."
        },
        {
            "speaker": "모라라",
            "text": "답장도 잘 해줄 거지?"
        },
        {
            "speaker": "player",
            "text": "물론이죠."
        },
        {
            "speaker": "player",
            "text": "공주님, 답장은 제가 할게요."
        }
    ]
};

function BeachScenePage({ on_complete, on_return_title }) {
    const [saved_game] = useState(() => load_game() || {});
    const [ending_type] = useState(() => get_ending_type(saved_game));
    const [position, set_position] = useState(() => Math.max(0, Number(saved_game.beach_position) || 0));
    const [player_name, set_player_name] = useState(() => saved_game.player_name || '');
    const [name_confirmed, set_name_confirmed] = useState(() => Boolean(saved_game.player_name));
    const [name_error, set_name_error] = useState('');
    const [visible, set_visible] = useState(false);

    const [selected_reply, set_selected_reply] = useState(() => saved_game.beach_reply || []);
    const lines = ending_scripts[ending_type];
    const is_end = position >= lines.length;
    const line = selected_reply[0] || lines[position];
    const needs_name = line?.type === 'name' && !name_confirmed;
    const is_meeting = position >= 3;
    const advance = () => {
        if (selected_reply.length > 0) {
            set_selected_reply((previous) => previous.slice(1));
            if (selected_reply.length === 1) {
                set_position((previous) => previous + 1);
            }
        } else {
            set_position((previous) => previous + 1);
        }
    };
    const expression = line?.expression || 'default';
    const background = images['beach_evening.png'] || images['intro_beach.png'];
    const character = images[`beach_molala_${expression}.png`] || images['beach_molala.png'];

    useEffect(() => {
        const frame = requestAnimationFrame(() => set_visible(true));

        return () => cancelAnimationFrame(frame);
    }, []);

    useEffect(() => {
        const previous = load_game() || {};

        save_game({
            ...previous,
            current_page: 'beach',
            beach_started: true,
            beach_position: position,
            player_name: name_confirmed ? player_name : '',
            beach_reply: selected_reply,
            ending_type
        });
    }, [position, player_name, name_confirmed, ending_type, selected_reply]);

    const confirm_name = () => {
        const name = player_name.trim();

        if (name.length < 1 || name.length > 12) {
            set_name_error('닉네임을 1~12자로 입력해 주세요.');
            return;
        }

        set_player_name(name);
        set_name_confirmed(true);
        set_position((previous) => previous + 1);
        set_name_error('');
    };

    const finish = () => {
        const previous = load_game() || {};

        save_game({
            ...previous,
            ending_confirmed: true,
            beach_started: false,
            player_name,
            ending_type
        });

        on_complete?.();
    };

    const display_text = (line?.text || '').replaceAll('{name}', player_name);
    const display_speaker = line?.speaker === 'player' ? (name_confirmed ? player_name : '나') : line?.speaker;

    return (
        <section className={`beach_scene ${visible ? 'beach_scene__visible' : ''}`}>
            {background && (
                <img
                    className="beach_scene__background"
                    src={background}
                    alt="노을빛 해변"
                />
            )}
            <div className="beach_scene__shade" />
            {character && ending_type !== 'bad' && is_meeting && (
                <img
                    className="beach_scene__character"
                    src={character}
                    alt="해변에 서 있는 모라라"
                />
            )}
            <button
                className="beach_scene__home"
                type="button"
                onClick={on_return_title}
                aria-label="메인으로 돌아가기"
            >
                ⌂
            </button>
            <div className="beach_scene__dialogue" aria-live="polite">
                {needs_name && (
                    <div className="beach_scene__choices">
                        <label className="beach_scene__name_label" htmlFor="beach_player_name">
                            이야기 속에 남길 닉네임
                        </label>
                        <input
                            id="beach_player_name"
                            className="beach_scene__name_input"
                            type="text"
                            maxLength={12}
                            autoComplete="nickname"
                            placeholder="닉네임 입력"
                            value={player_name}
                            onChange={(event) => {
                                set_player_name(event.target.value);
                                set_name_error('');
                            }}
                            onKeyDown={(event) => {
                                if (event.key === 'Enter') {
                                    confirm_name();
                                }
                            }}
                        />
                        {name_error && (
                            <p className="beach_scene__name_error" role="alert">
                                {name_error}
                            </p>
                        )}
                        <button type="button" onClick={confirm_name}>
                            이 이름으로 계속하기
                        </button>
                    </div>
                )}
                {line?.type === 'choice' && (
                    <div className="beach_scene__choices">
                        {line.options.map((option) => (
                            <button key={option.text} type="button" onClick={() => set_selected_reply([
                                { speaker: 'player', text: option.text },
                                ...option.reply.map((reply) => ({
                                    speaker: reply.sender === 'molala' ? '모라라' : reply.sender === 'player' ? 'player' : '',
                                    text: reply.text
                                }))
                            ])}>{option.text}</button>
                        ))}
                    </div>
                )}
                {!needs_name && !is_end && line?.type !== 'choice' && (
                    <button
                        className="beach_scene__dialogue_button"
                        type="button"
                        onClick={advance}
                    >
                        {display_speaker && (
                            <strong className="beach_scene__speaker">
                                {display_speaker}
                            </strong>
                        )}
                        <span className="beach_scene__line" key={position}>
                            {display_text}
                        </span>
                        <span className="beach_scene__hint">
                            터치하여 계속 ▾
                        </span>
                    </button>
                )}
                {is_end && (
                    <button
                        className="beach_scene__finish"
                        type="button"
                        onClick={finish}
                    >
                        우리의 이야기 계속하기 →
                    </button>
                )}
            </div>
        </section>
    );
}

export default BeachScenePage;
