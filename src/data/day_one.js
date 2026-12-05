export const day_one = [
    {
        "type": "message",
        "sender": "molala",
        "text": "단자아아앙!!"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "아니 왜 연락이 안 되는 거야!!"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "무슨 일 생긴 거 아니지?"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "답장 좀 해봐아ㅏㅏ"
    },
    {
        "type": "message",
        "sender": "narration",
        "text": "(모라라 공주님? 단장? …이딴게 진짜라고?)"
    },
    {
        "type": "message",
        "sender": "narration",
        "text": "(엄… 일단 고용주인 것 같으니 답장이라도 해볼까.)"
    },
    {
        "type": "choice",
        "options": [
            {
                "text": "연락 좀 안 될 수도 있죠.",
                "affection": 0,
                "reply": [
                    {
                        "sender": "molala",
                        "text": "아니 그야 그렇지!"
                    },
                    {
                        "sender": "molala",
                        "text": "근데 아무 말도 없이 연락이 안 되면 걱정하잖아."
                    },
                    {
                        "sender": "molala",
                        "text": "바쁘면 바쁘다고 한마디라도 해주지 그랬어."
                    }
                ],
                "choice_kind": "wrong"
            },
            {
                "text": "충!성! 공주님의 안전을 위해 해변을 순찰하고 있었습니다!",
                "affection": 3,
                "reply": [
                    {
                        "sender": "molala",
                        "text": "뭐야 왜 이렇게 군기가 바짝 들었어ㅋㅋㅋ"
                    },
                    {
                        "sender": "molala",
                        "text": "누가 너한테 그렇게까지 하래!!"
                    }
                ],
                "choice_kind": "joke"
            },
            {
                "text": "휴대폰을 잠깐 잃어버렸었어요. 걱정 끼쳐서 죄송해요.",
                "affection": 5,
                "reply": [
                    {
                        "sender": "molala",
                        "text": "아 그래서 그랬구나!"
                    },
                    {
                        "sender": "molala",
                        "text": "무슨 일 생긴 줄 알았잖아."
                    },
                    {
                        "sender": "molala",
                        "text": "다음부터 폰은 꼭 붙잡고 다녀!"
                    }
                ],
                "choice_kind": "correct"
            }
        ]
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "아무튼 연락됐으니까 됐어!"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "안 그래도 공주절 준비 때문에 바쁜데 기사단장까지 없어지면 곤란하거든."
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "이제 딱 7일 남았잖아."
    },
    {
        "type": "message",
        "sender": "narration",
        "text": "(공주절? 무슨 기념일인가?)"
    },
    {
        "type": "message",
        "sender": "narration",
        "text": "(휴대폰 주인을 아는 사람 같으니 조금만 더 물어볼까.)"
    },
    {
        "type": "choice",
        "options": [
            {
                "text": "공주님 생일 아닌가요? 그냥 축하해 드리면 되는 거죠?",
                "affection": 0,
                "reply": [
                    {
                        "sender": "molala",
                        "text": "아니 내 생일이랑 공주절은 다르지!"
                    },
                    {
                        "sender": "molala",
                        "text": "그리고 그냥 축하만 해주면 어떡해."
                    },
                    {
                        "sender": "molala",
                        "text": "나랑 같이 준비하기로 했잖아!"
                    }
                ],
                "choice_kind": "wrong"
            },
            {
                "text": "공주님이라니, 진짜 공주였어요?",
                "affection": 3,
                "reply": [
                    {
                        "sender": "molala",
                        "text": "그럼 가짜 공주겠냐고ㅋㅋㅋ"
                    },
                    {
                        "sender": "molala",
                        "text": "코랄왕국의 공주 모라라입니다만?!"
                    },
                    {
                        "sender": "molala",
                        "text": "아니 너 맨날 공주님이라고 불렀잖아!!"
                    }
                ],
                "choice_kind": "joke"
            },
            {
                "text": "공주절에는 제가 뭘 하면 되는 거죠?",
                "affection": 5,
                "reply": [
                    {
                        "sender": "molala",
                        "text": "응? 작년이랑 비슷하지!"
                    },
                    {
                        "sender": "molala",
                        "text": "준비하는 것도 도와주고 당일에 나랑 같이 놀면 되잖아."
                    },
                    {
                        "sender": "molala",
                        "text": "아니 우리 얼마 전에도 준비 일정 얘기하지 않았어?"
                    },
                    {
                        "sender": "molala",
                        "text": "설마 벌써 다 까먹은 거야?"
                    }
                ],
                "choice_kind": "correct"
            }
        ]
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "…잠깐만."
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "너 공주절 준비 안 하고 농땡이 치려고 모른 척하는 거야?ㅋㅋㅋ"
    },
    {
        "type": "message",
        "sender": "narration",
        "text": "(아. 큰일 났다.)"
    },
    {
        "type": "message",
        "sender": "narration",
        "text": "(기사단장이라면 당연히 알아야 하는 거였나 보다.)"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "아무튼!"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "나 지금 공주절 오프닝 멘트 연습하려고 하거든."
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "올해 처음 공주절을 맞는 코랄단도 있을 테니까!"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "공주절이 어떻게 시작됐는지부터 이야기하려고 해."
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "너도 한번 들어보고 괜찮은지 봐줘!"
    },
    {
        "type": "message",
        "sender": "narration",
        "text": "(…어쩌다 행사 멘트까지 검토하게 된 거지?)"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "크흠."
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "코랄단 얘두라아아~!"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "오늘이 무슨 날인지 알겠느냐!"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "바로 일 년에 딱 한 번뿐인 공주절이다 이말이야!!"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "얘두라, 우리 처음 공주절 만들었던 날 기억나?"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "옛날에 내가 '나는 이 바다의 공주님이야!' 그랬잖아"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "그랬더니 코랄단이 뭐라고 했게?"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "공주님이면 티아라도 있어야 하는 거 아니냐면서 진짜로 티아라를 선물해 줬거든!"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "그날이 바로 공주절이야."
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "물론 난 원래부터 산호왕국 공주가 맞지만!"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "너희가 직접 티아라를 선물해 준 특별한 날이니까."
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "코랄왕국의 공주로서 코랄단에게 보답해주기로 했어!"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "매년 노래도 준비하고, 의상도 고르고, 이것저것 보여주면서 코랄단이랑 같이 노는 거지!"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "그래서 그날을 기념해서 매년 공주절을 보내게 된 거야!"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "…어때?"
    },
    {
        "type": "choice",
        "options": [
            {
                "text": "공주님이 귀여우셔서 멘트가 귀에 안 들어왔어요.",
                "affection": 3,
                "reply": [
                    {
                        "sender": "molala",
                        "text": "으아아악!!"
                    },
                    {
                        "sender": "molala",
                        "text": "나 지금 열심히 설명했잖아!!"
                    },
                    {
                        "sender": "molala",
                        "text": "코랄기사단장의 의무 제3조 몰라?"
                    },
                    {
                        "sender": "molala",
                        "text": "공주님을 귀엽다고 놀리지 말 것!"
                    },
                    {
                        "sender": "player",
                        "text": "놀리는 게 아닌데요."
                    },
                    {
                        "sender": "molala",
                        "text": "더 말하지 마."
                    },
                    {
                        "sender": "molala",
                        "text": "처음부터 다시 들어."
                    }
                ],
                "choice_kind": "joke"
            },
            {
                "text": "그럼 티아라를 받기 전까지는 왕권이 없는 가짜 공주님이셨군요.",
                "affection": 0,
                "reply": [
                    {
                        "sender": "molala",
                        "text": "아니 잠깐만."
                    },
                    {
                        "sender": "molala",
                        "text": "내가 분명 원래부터 공주였다고 했지?!"
                    },
                    {
                        "sender": "player",
                        "text": "코랄단의 지지를 받아 정식으로 즉위하신 거군요."
                    },
                    {
                        "sender": "molala",
                        "text": "아니 무슨 국민 투표로 공주가 됐냐고ㅋㅋㅋ"
                    }
                ],
                "choice_kind": "wrong"
            },
            {
                "text": "은혜 갚는 공주님이군요.",
                "affection": 5,
                "reply": [
                    {
                        "sender": "molala",
                        "text": "그렇지! 은혜를 아는 공주님이지."
                    },
                    {
                        "sender": "player",
                        "text": "티아라 하나 줬더니 매년 보답해 주시다니."
                    },
                    {
                        "sender": "molala",
                        "text": "아주 잘 투자했지?"
                    },
                    {
                        "sender": "molala",
                        "text": "이 정도 공주님이면 어디 가서 못 구한다구."
                    }
                ],
                "choice_kind": "correct"
            }
        ]
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "그럼 다음은 티아라 이야기!"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "얘두라, 너희가 선물해 준 이 티아라 있잖아."
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "사실 그냥 예쁜 장식이 아니라는 말씀!"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "여기에는 특별한 마법이 깃들어 있거든."
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "우리가 함께 웃고 떠들면서 만든 추억들이 달빛이 되어서 티아라에 조금씩 쌓이는 거야."
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "그렇게 일 년 동안 달빛을 모으면 딱 하루 동안 육지에서도 숨을 쉴 수 있게 돼!"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "그래서 공주절에는 내가 직접 육지로 나가서 코랄단을 만날 수 있는 거지!"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "하루밖에 없으니까 올해도 아주 알차게 놀아야겠지?"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "자, 여기까지!"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "설명 이해하기 쉬워?"
    },
    {
        "type": "choice",
        "options": [
            {
                "text": "뭐, 이 정도면 됐겠죠.",
                "affection": 0,
                "reply": [
                    {
                        "sender": "molala",
                        "text": "잘된 부분이든 아쉬운 부분이든 얘기를 해 줘야 내가 참고하지!"
                    },
                    {
                        "sender": "molala",
                        "text": "대충 끝내려고 하지 말."
                    }
                ],
                "choice_kind": "wrong"
            },
            {
                "text": "티아라 달빛은 보조배터리로 충전 안 되나요?",
                "affection": 3,
                "reply": [
                    {
                        "sender": "molala",
                        "text": "추억이 쌓이는 거라니까!!"
                    },
                    {
                        "sender": "molala",
                        "text": "마법을 무슨 휴대폰 취급해!"
                    },
                    {
                        "sender": "player",
                        "text": "매일 육지에 나올 수 있으면 좋잖아요."
                    },
                    {
                        "sender": "molala",
                        "text": "오… 그건 좀 좋은데?"
                    },
                    {
                        "sender": "molala",
                        "text": "근데 그러면 너도 매일 육지에서 나랑 놀아줘야 해."
                    },
                    {
                        "sender": "molala",
                        "text": "매일 출근할 자신 있어?"
                    },
                    {
                        "sender": "player",
                        "text": "충전기를 빼겠습니다."
                    },
                    {
                        "sender": "molala",
                        "text": "야ㅋㅋㅋㅋㅋ"
                    }
                ],
                "choice_kind": "joke"
            },
            {
                "text": "왜 공주절에만 육지로 나갈 수 있는지까지 설명돼서 이해하기 쉬워요.",
                "affection": 5,
                "reply": [
                    {
                        "sender": "molala",
                        "text": "그치?!"
                    },
                    {
                        "sender": "molala",
                        "text": "처음 듣는 코랄단도 이해할 수 있게 설명하고 싶었거든."
                    },
                    {
                        "sender": "molala",
                        "text": "역시 단장은 보는 눈이 있구만."
                    }
                ],
                "choice_kind": "correct"
            }
        ]
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "좋아, 멘트는 이 정도면 됐다."
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "내일부터 본격적으로 준비 도와줘야 해."
    },
    {
        "type": "message",
        "sender": "player",
        "text": "내일도요?"
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "공주절 주간은 기사단장 성수기잖아."
    },
    {
        "type": "message",
        "sender": "molala",
        "text": "그럼 내일 봐! 잘 자아~"
    },
    {
        "type": "message",
        "sender": "narration",
        "text": "(잠깐만.)"
    },
    {
        "type": "message",
        "sender": "narration",
        "text": "(나 지금 남의 휴대폰으로 남의 직장에 출근 확정된 거야?)"
    }
];

export const inner_thoughts = [
    '해변에서 주운 휴대폰의 잠금을 풀자 메모장이 나타났다.',
    '코랄기사단장? 공주님? 무슨 설정집이라도 되는 건가?',
    '대체 뭐하는 사람이길래 이런 걸 적어둔 거지?'
];
