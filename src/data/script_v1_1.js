// Source: revised script_v1.1 PDF. Choice ordering and scores remain stable.
export const script_revision = '1.1.3';

export const script_v11 = {
    "story": {
        "1": [
            {
                "type": "message",
                "sender": "molala",
                "text": "단자아아앙!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아니 왜 이렇게 연락이 안 돼!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "무슨 일 있는 거 아니지?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "답장 좀 해봐아ㅏㅏ"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(…이게 컨셉이 아니라고?)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(음… 일단 고용주인 것 같으니 답장이라도 해볼까.)"
            },
            {
                "type": "choice",
                "options": [
                    {
                        "text": "연락 좀 안 될 수도 있죠",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "아니 그야 그렇지!"
                            },
                            {
                                "sender": "molala",
                                "text": "근데 갑자기 연락이 안 되니까 걱정되잖아!"
                            },
                            {
                                "sender": "molala",
                                "text": "바쁘면 바쁘다고 얘기라도 해주라구"
                            }
                        ],
                        "affection": 0,
                        "choice_kind": "wrong"
                    },
                    {
                        "text": "충!성! 공주님의 안전을 위해 해변을 순찰하고 있었습니다!",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "?"
                            },
                            {
                                "sender": "molala",
                                "text": "아니 너 언제부터 그런 것도 했어ㅋㅋㅋㅋ"
                            },
                            {
                                "sender": "molala",
                                "text": "누가 해변까지 순찰하래!!"
                            }
                        ],
                        "affection": 3,
                        "choice_kind": "joke"
                    },
                    {
                        "text": "휴대폰을 잠깐 잃어버려서요. 걱정 끼쳐서 죄송해요.",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "아 그래서 그랬구나!"
                            },
                            {
                                "sender": "molala",
                                "text": "무슨 일 생긴 줄 알았잖아ㅜㅜ"
                            },
                            {
                                "sender": "molala",
                                "text": "그래도 폰 찾아서 다행이구만"
                            }
                        ],
                        "affection": 5,
                        "choice_kind": "correct"
                    }
                ]
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "뭐 아무 일 없으면 됐어!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "안 그래도 공주절 준비하느라 정신없는데"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "기사단장까지 없어지는 줄 알았잖아"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이제 딱 일주일 남았는데 말이야"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(공주절? 무슨 기념일인가?)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(휴대폰 주인을 아는 사람 같으니 조금만 더 물어보자.)"
            },
            {
                "type": "choice",
                "options": [
                    {
                        "text": "공주님 생일 아닌가요? 그냥 축하해 드리면 되는 거죠?",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "아니 내 생일이랑 공주절은 다르지!"
                            },
                            {
                                "sender": "molala",
                                "text": "그리고 그냥 축하만 해주면 어떡해"
                            },
                            {
                                "sender": "molala",
                                "text": "나랑 같이 준비하기로 했잖아!"
                            }
                        ],
                        "affection": 0,
                        "choice_kind": "wrong"
                    },
                    {
                        "text": "잠깐만요. 여기가 진짜 왕정국가였어요?",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "그럼 내가 가짜 공주겠냐고ㅋㅋㅋ"
                            },
                            {
                                "sender": "molala",
                                "text": "산호왕국의 공주 모라라라구?!"
                            },
                            {
                                "sender": "molala",
                                "text": "아니 네가 맨날 공주님이라고 불렀잖아!!"
                            },
                            {
                                "sender": "player",
                                "text": "제가 왕실 소속이었군요"
                            },
                            {
                                "sender": "molala",
                                "text": "이제 알았냐고ㅋㅋㅋ"
                            }
                        ],
                        "affection": 3,
                        "choice_kind": "joke"
                    },
                    {
                        "text": "공주절 준비는 어디서부터 도와드리면 될까요?",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "오~ 아주 의욕적이구만"
                            },
                            {
                                "sender": "molala",
                                "text": "작년처럼 준비도 같이 하고 당일에 나랑 놀면 되지!"
                            },
                            {
                                "sender": "molala",
                                "text": "근데 우리 얼마 전에도 준비 일정 얘기하지 않았어?"
                            },
                            {
                                "sender": "molala",
                                "text": "벌써 까먹은 거야?!"
                            }
                        ],
                        "affection": 5,
                        "choice_kind": "correct"
                    }
                ]
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "잠깐만"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "설마 벌써부터 공주절 준비 안 하려고 밑밥 까는 거야?ㅋㅋㅋ"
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
                "text": "그럼 일단 이것부터 좀 도와주라"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나 지금 공주절 오프닝 멘트 짜고 있거든"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "올해 처음 공주절을 맞는 코랄단도 있을 테니까"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "공주절이 어떻게 시작됐는지부터 얘기해 보려구"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "한번 들어보고 괜찮은지 봐줘!"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(…어쩌다 행사 멘트까지 검토하게 된 거지?)"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "크흠"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "코랄단 얘두라아아~!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "오늘이 무슨 날인지 알고 있느냐!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "바로바로~ 일 년에 딱 한 번뿐인 공주절!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "자자, 우리 처음 공주절이 생겼던 날 기억나는 사람?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그 때 내가 '나는 이 바다의 공주님이야!' 그랬잖아"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그랬더니 코랄단이 뭐라고 했게?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "공주님이라면 티아라 정도는 있어야 하는 거 아니냐면서 진짜로 티아라를 선물해 줬거든!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그날이 바로 공주절의 시작이었다는 말씀!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "물론 나는 원래부터 산호왕국의 공주님이 맞지만"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "너희가 직접 티아라를 선물해 준 아주 특별한 날이니까!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이 모라라 공주님도 코랄단에게 보답해 주기로 했지"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "노래도 준비하고 의상도 고르고!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그렇게 이것저것 열심히 준비해서 코랄단이랑 아주 야무지게 노는 거야!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그게 바로 매년 우리가 공주절을 보내는 이유랍니다!"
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
                        "text": "내용은 잘 모르겠고, 귀여우시네요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "아니ㅣㅣㅣ"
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
                                "text": "공주님이 귀엽다고 너무 놀리지 말랬지!!"
                            },
                            {
                                "sender": "player",
                                "text": "놀리는 게 아닌데요"
                            },
                            {
                                "sender": "molala",
                                "text": "됐어"
                            },
                            {
                                "sender": "molala",
                                "text": "이번엔 제대로 들으세요"
                            }
                        ],
                        "affection": 3,
                        "choice_kind": "joke"
                    },
                    {
                        "text": "그럼 티아라를 받기 전까지는 왕권이 없는 가짜 공주님이셨군요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "아니 잠깐만"
                            },
                            {
                                "sender": "molala",
                                "text": "내가 분명 원래부터 공주였다고 했지?!"
                            },
                            {
                                "sender": "player",
                                "text": "코랄단의 지지를 받아 정식으로 즉위하신 거군요"
                            },
                            {
                                "sender": "molala",
                                "text": "아니 무슨 국민 투표로 공주가 됐냐고ㅋㅋㅋ"
                            }
                        ],
                        "affection": 0,
                        "choice_kind": "wrong"
                    },
                    {
                        "text": "코랄단이 매년 기다릴 만한 날이네요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "그치?!"
                            },
                            {
                                "sender": "molala",
                                "text": "나만큼 코랄단도 매년 기다리는 날이 됐으면 좋겠거든"
                            },
                            {
                                "sender": "player",
                                "text": "티아라 하나에도 이렇게 매년 보답을 해주시다니"
                            },
                            {
                                "sender": "molala",
                                "text": "아주 잘 투자했지?"
                            },
                            {
                                "sender": "molala",
                                "text": "이 정도 공주님이면 어디 가서 못 찾는다구"
                            }
                        ],
                        "affection": 5,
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
                "text": "얘두라, 너희가 선물해 준 이 티아라 있잖아"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이게 그냥 예쁘기만 한 티아라가 아니거든?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "여기에는 아주 특별한 마법이 깃들어 있답니다!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "우리가 같이 웃고 떠들면서 만든 추억들이 있지?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그 추억들이 달빛이 되어서 이 티아라에 조금씩 쌓이는 거야"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그렇게 일 년 동안 열심히 달빛을 모으면?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "무려 딱 하루 동안 육지에서도 숨을 쉴 수 있게 된다는 사실!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그래서 공주절에는 이 모라라 공주님이 직접 육지로 행차하신다 이말이야!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "일 년에 딱 하루밖에 없으니까 올해도 아주 야무지게 놀아야겠지?!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "자, 여기까지!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "어떤 거 같아?"
            },
            {
                "type": "choice",
                "options": [
                    {
                        "text": "뭐, 이 정도면 됐겠죠",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "아니 뭐가 괜찮은지 얘기를 해줘야 내가 참고하지!!"
                            },
                            {
                                "sender": "molala",
                                "text": "대충 넘어가려고 하지 마라아아"
                            },
                            {
                                "sender": "molala",
                                "text": "제대로 검토해주십쇼"
                            }
                        ],
                        "affection": 0,
                        "choice_kind": "wrong"
                    },
                    {
                        "text": "티아라 달빛은 보조배터리로 충전 안 되나요?",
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
                                "text": "매일 육지에 나올 수 있으면 좋잖아요"
                            },
                            {
                                "sender": "molala",
                                "text": "오… 그건 좀 좋은데?"
                            },
                            {
                                "sender": "molala",
                                "text": "근데 그러면 너도 매일 육지에서 나랑 놀아줘야 해"
                            },
                            {
                                "sender": "molala",
                                "text": "매일 출근할 자신 있어?"
                            },
                            {
                                "sender": "player",
                                "text": "충전기를 빼겠습니다"
                            },
                            {
                                "sender": "molala",
                                "text": "야ㅋㅋㅋㅋㅋ"
                            }
                        ],
                        "affection": 3,
                        "choice_kind": "joke"
                    },
                    {
                        "text": "공주절이 처음인 코랄단도 쉽게 이해할 수 있을 것 같아요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "그치?!"
                            },
                            {
                                "sender": "molala",
                                "text": "안 그래도 처음 듣는 코랄단한테 어디서부터 설명해야 하나 고민 좀 했거든"
                            },
                            {
                                "sender": "molala",
                                "text": "이대로 하면 되겠다!"
                            },
                            {
                                "sender": "molala",
                                "text": "역시 단장한테 물어보길 잘해써"
                            }
                        ],
                        "affection": 5,
                        "choice_kind": "correct"
                    }
                ]
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "좋아, 멘트는 이 정도면 됐다!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내일부터 본격적으로 준비 도와줘야 해"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "내일도요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "공주절 주간은 기사단장 성수기잖아ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "올해도 잘 부탁할게!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내일 보쟈!"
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
        ],
        "2": [
            {
                "type": "message",
                "sender": "molala",
                "text": "방종해따아아"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "오늘도 열심히 일한 몰랄라야"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "칭찬해주시오"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(휴대폰 주인을 찾으려고 했는데… 결국 오늘도 내가 메시지를 읽어 버렸다.)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(그보다 공주가 방송도 한다고?)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(산호왕국도 재정이 어렵나?)"
            },
            {
                "type": "choice",
                "options": [
                    {
                        "text": "쓰담쓰담. 잘하셨어요, 공주님",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "??????"
                            },
                            {
                                "sender": "molala",
                                "text": "미친거아니야!!!!!!!"
                            },
                            {
                                "sender": "molala",
                                "text": "누가 칭찬을 그렇게 해달랬어!!"
                            },
                            {
                                "sender": "player",
                                "text": "쓰담쓰담"
                            },
                            {
                                "sender": "molala",
                                "text": "하지 마!!!!!"
                            },
                            {
                                "sender": "molala",
                                "text": "평범하게 수고했다고 하면 되잖아!!!"
                            }
                        ],
                        "affection": 0,
                        "choice_kind": "wrong"
                    },
                    {
                        "text": "공주님도 출근은 하셔야 하는군요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "아니 공주라고 놀고먹는 줄 알아?!"
                            },
                            {
                                "sender": "molala",
                                "text": "산호왕국의 공주는 오늘도 열심히 일한다 이말이야"
                            },
                            {
                                "sender": "player",
                                "text": "부지런한 고용주를 만나 영광입니다"
                            },
                            {
                                "sender": "molala",
                                "text": "단장도 부지런히 일하도록 해"
                            }
                        ],
                        "affection": 3,
                        "choice_kind": "joke"
                    },
                    {
                        "text": "오늘도 산호왕국 최고의 공주님이셨습니다",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "오 기분이 좋구만"
                            },
                            {
                                "sender": "molala",
                                "text": "근데 잠깐만"
                            },
                            {
                                "sender": "molala",
                                "text": "최고라는 건 비교 대상이 있다는 거 아니야?"
                            },
                            {
                                "sender": "molala",
                                "text": "너 다른 공주님도 모시니??"
                            },
                            {
                                "sender": "player",
                                "text": "제 공주님은 모라라님뿐입니다"
                            },
                            {
                                "sender": "molala",
                                "text": "히히"
                            },
                            {
                                "sender": "molala",
                                "text": "그럼 됐어"
                            }
                        ],
                        "affection": 5,
                        "choice_kind": "correct"
                    }
                ]
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "근데 오늘 방송 끝나고 나니까"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "벌써 다음에 뭐 할지 고민되네ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "한번 시작하면 시간 가는 줄 모르는 고런 게임 없으려나"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "단장도 뭐 하나 추천해 봐"
            },
            {
                "type": "choice",
                "options": [
                    {
                        "text": "갑툭튀가 잔뜩 나오는 고어 공포 게임을 추천드립니다",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "싫어ㅓㅓㅓ"
                            },
                            {
                                "sender": "molala",
                                "text": "갑자기 놀라는 것도 싫고 잔인한 건 더 싫어!"
                            },
                            {
                                "sender": "molala",
                                "text": "어떻게 싫어하는 걸 야무지게 두개 다 골라왔니"
                            },
                            {
                                "sender": "player",
                                "text": "코랄단은 좋아할 것 같은데요"
                            },
                            {
                                "sender": "molala",
                                "text": "내가 좋아하는 게임을 추천하라고!!"
                            },
                            {
                                "sender": "molala",
                                "text": "너희가 좋아하는 내 모습을 추천하지 말고!"
                            }
                        ],
                        "affection": 0,
                        "choice_kind": "wrong"
                    },
                    {
                        "text": "메이드가 되어 주인님을 모시는 미연시!",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "?"
                            },
                            {
                                "sender": "molala",
                                "text": "안 해"
                            },
                            {
                                "sender": "player",
                                "text": "아직 게임 설명도 안 했는데요"
                            },
                            {
                                "sender": "molala",
                                "text": "네가 무슨 의도로 추천했는지 너무 잘 알겠거든?"
                            },
                            {
                                "sender": "player",
                                "text": "몰입감 있는 풀더빙 플레이 부탁드립니다"
                            },
                            {
                                "sender": "molala",
                                "text": "절대 안 해!!!!!"
                            }
                        ],
                        "affection": 3,
                        "choice_kind": "joke"
                    },
                    {
                        "text": "공장 자동화 게임이나 마인크래프트 어때요?",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "오 좋지!!"
                            },
                            {
                                "sender": "molala",
                                "text": "처음에는 내가 하나하나 하다가 나중에는 알아서 착착 돌아가는 거 있잖아"
                            },
                            {
                                "sender": "molala",
                                "text": "고런거 보고 있으면 진짜 뿌듯해"
                            },
                            {
                                "sender": "molala",
                                "text": "정신 차리면 아침이고ㅋㅋㅋ"
                            },
                            {
                                "sender": "molala",
                                "text": "역시 내 취향을 좀 아는구만"
                            }
                        ],
                        "affection": 5,
                        "choice_kind": "correct"
                    }
                ]
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "근데 나 코랄단한테 게임 추천받을 때마다 좀 긴장돼ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "저번에도 코랄단이 재밌는 게임 있다고 해서 봤더니"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "무슨 메이드 미연시를 가져온 거야"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "게임이 재밌다는 게 아니라 내가 대사 읽는 게 보고 싶대!!!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그러고 또 귀신같이 클립으로 따 가겠지……"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "그럼 게임 없이 직접 애교를 해주시는 건 어떨까요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "결론이 왜 그쪽으로 가는건데!!!"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "불필요한 게임 구매 비용을 절감할 수 있습니다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아니 그걸 왜 합리적인 소비처럼 설명해!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그 돈 안 아껴도 돼요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "됐다 내가 고를게ㅋㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "차라리 오랜만에 코랄단이랑 마크나 할까"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "안 그래도 시참 서버 한번 열어보고 싶었거든"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "다 같이 건축하면 재밌을 것 같은데"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "단장은 뭐 만들고 싶어?"
            },
            {
                "type": "choice",
                "options": [
                    {
                        "text": "저는 구경할 테니까 공주님이 알아서 지어주세요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "아니 시참 방송이라니까?!"
                            },
                            {
                                "sender": "molala",
                                "text": "내가 혼자 건축하는 거 구경할 거면 평소 방송이랑 다를 게 없잖아ㅋㅋㅋ"
                            },
                            {
                                "sender": "molala",
                                "text": "잘 못 만들어도 괜찮으니까 같이 하자구"
                            },
                            {
                                "sender": "molala",
                                "text": "최소한 자재라도 캐 와!!"
                            }
                        ],
                        "affection": 0,
                        "choice_kind": "wrong"
                    },
                    {
                        "text": "공주님 동상은 어떠세요? 높이는 100블록 정도로요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "아니 왜 하필 내 동상이야!!"
                            },
                            {
                                "sender": "player",
                                "text": "산호왕국 어디에서든 공주님을 볼 수 있도록 하겠습니다"
                            },
                            {
                                "sender": "molala",
                                "text": "안 그래도 방송 켜면 볼 수 있잖아!"
                            },
                            {
                                "sender": "player",
                                "text": "방종 후에도 감상하실 수 있습니다"
                            },
                            {
                                "sender": "molala",
                                "text": "누가 보면 내가 지어달라고 한 줄 알 거 아니야!"
                            }
                        ],
                        "affection": 3,
                        "choice_kind": "joke"
                    },
                    {
                        "text": "코랄단이 다 같이 지낼 수 있는 산호왕국을 지어볼까요?",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "오 좋은데?!"
                            },
                            {
                                "sender": "molala",
                                "text": "각자 집도 짓고 가운데에 광장도 만들고"
                            },
                            {
                                "sender": "molala",
                                "text": "코랄단은 집을 어떻게 꾸며놓을지도 궁금하다"
                            },
                            {
                                "sender": "player",
                                "text": "필요한 자재부터 모아두겠습니다"
                            },
                            {
                                "sender": "molala",
                                "text": "오 든든하구만!"
                            },
                            {
                                "sender": "molala",
                                "text": "재밌게따 벌써"
                            }
                        ],
                        "affection": 5,
                        "choice_kind": "correct"
                    }
                ]
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그럼 다음에 서버 열면 단장도 같이 하는 거다?"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "견적서와 계약서를 보내드리겠습니다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아니 코랄단이 나한테 견적서를 보내?!"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "부가세는 별도입니다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 됐어요 다른 업체 알아볼게요"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "고객님 잠시만요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "너 원래 이렇게 장난을 많이 쳤나?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "예전에는 마크 얘기만 나오면"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "효율이 어떻고 동선이 어떻고 엄청 진지했잖아"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "요새는 나 놀리는 데 더 진심인 거 같은데ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(…원래 기사단장은 꽤 진지한 사람이었나 보다.)"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "뭐 이런 것도 재밌네ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나 방종하고도 한참 수다 떨었잖아"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이제 진짜 쉬러 가야징"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "단장도 늦게까지 놀지 말고"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "ZARA!!"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(다음에 같이 게임이라니.)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(그때까지 이 휴대폰을 가지고 있을 생각은 아니었는데.)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(…그나저나 방송 한번 찾아볼까?)"
            }
        ],
        "3": [
            {
                "type": "message",
                "sender": "molala",
                "text": "단장!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나 빨리 육지 가고 싶어ㅠㅠ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이제 공주절까지 5일밖에 안 남았잖아"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 하고 싶은 게 너무 많은데"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "하루 안에 다 할 수 있으려나ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "시간표를 작성해 드릴까요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "오 좋아!!"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "오전 6시 기상"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "취소"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "오전 7시 조식"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "취소한다고ㅋㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아침 여섯시부터 뭘 하겠다는 거야"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나 놀러 가는 거라구요……"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "그럼 꼭 하고 싶은 것부터 정해보시죠"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "뮤지컬!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "뮤지컬은 꼭 보고 싶어"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그러고 보니 단장"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내가 방송에서 추천했던 뮤지컬은 봤어?"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(추천받은 뮤지컬이라니.)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(기사단장이 되려면 공부할 것도 많구나.)"
            },
            {
                "type": "choice",
                "options": [
                    {
                        "text": "스위니 토드요. 공주절에 같이 보고 파이 먹으러 데이트 가실래요?",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "?"
                            },
                            {
                                "sender": "molala",
                                "text": "아니 그걸 보고 파이를 먹으러 간다고?"
                            },
                            {
                                "sender": "player",
                                "text": "여운을 오래 간직하고 싶어서요"
                            },
                            {
                                "sender": "molala",
                                "text": "ㅋㅋㅋㅋㅋㅋㅋㅋ"
                            },
                            {
                                "sender": "molala",
                                "text": "여운을 왜 그렇게 간직하냐구"
                            },
                            {
                                "sender": "molala",
                                "text": "먹을 거면 제발 공연 전에 먹자"
                            }
                        ],
                        "affection": 3,
                        "choice_kind": "joke"
                    },
                    {
                        "text": "레베카 봤어요. 왜 추천하셨는지 알겠더라고요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "오오 레베카!!!!"
                            },
                            {
                                "sender": "molala",
                                "text": "그치 좋지!!!"
                            },
                            {
                                "sender": "molala",
                                "text": "노래 이미 다 알고 가도 직접 들으면 진짜 다르다니까"
                            },
                            {
                                "sender": "molala",
                                "text": "아 단장이랑 감상 얘기하고 싶다"
                            },
                            {
                                "sender": "molala",
                                "text": "나중에 만나면 한참 수다 떨겠구만"
                            }
                        ],
                        "affection": 5,
                        "choice_kind": "correct"
                    },
                    {
                        "text": "줄거리 요약 영상으로 봤어요. 굳이 직접 볼 필요는 없겠던데요?",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "아니 그걸 요약본으로 보면 어떡해!!!!"
                            },
                            {
                                "sender": "molala",
                                "text": "뮤지컬을 줄거리만 보려고 보는 게 아니잖아"
                            },
                            {
                                "sender": "molala",
                                "text": "배우마다 노래나 연기하는 것도 다 다르구"
                            },
                            {
                                "sender": "molala",
                                "text": "무대 보는 재미도 있는데 말이야"
                            },
                            {
                                "sender": "molala",
                                "text": "직접 보고 나서 얘기하시오"
                            }
                        ],
                        "affection": 0,
                        "choice_kind": "wrong"
                    }
                ]
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이따 공연 시간 좀 알아봐야겠다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 공연 보러 가기 전에 맛있는 것도 먹어야지"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "초밥도 먹고 싶고 디저트도 먹고 싶고……"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 또 배고파졌어"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그러고 보니 나 오늘도 맛있는 거 먹었다?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "뭐 먹었게"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "힌트는 빨간색!"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(빨간색이라…)"
            },
            {
                "type": "choice",
                "options": [
                    {
                        "text": "산호왕국 특산물이라면 역시 산호겠군요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "?"
                            },
                            {
                                "sender": "molala",
                                "text": "너 지금 나보고 코랄단 먹었다는 거야?"
                            },
                            {
                                "sender": "player",
                                "text": "신선한 현지 식재료를 사용하셨군요"
                            },
                            {
                                "sender": "molala",
                                "text": "코랄단은 식재료가 아니야!!!!!!"
                            },
                            {
                                "sender": "molala",
                                "text": "딸기라고 딸기ㅠㅠ"
                            }
                        ],
                        "affection": 3,
                        "choice_kind": "joke"
                    },
                    {
                        "text": "떡볶이요. 그것도 아주 매운 걸로",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "?"
                            },
                            {
                                "sender": "molala",
                                "text": "내가 매운 걸 얼마나 잘 먹는다구ㅋㅋㅋ"
                            },
                            {
                                "sender": "molala",
                                "text": "그냥 떡볶이도 아니고 아주 매운 떡볶이라니"
                            },
                            {
                                "sender": "molala",
                                "text": "나는 맛있는 거 먹었다고 했어요……"
                            },
                            {
                                "sender": "molala",
                                "text": "딸기 디저트 먹었서"
                            }
                        ],
                        "affection": 0,
                        "choice_kind": "wrong"
                    },
                    {
                        "text": "딸기 디저트 드셨어요?",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "오 정답!!"
                            },
                            {
                                "sender": "molala",
                                "text": "요즘 딸기가 진짜 맛있더라"
                            },
                            {
                                "sender": "molala",
                                "text": "아주 야무지게 먹었지롱"
                            }
                        ],
                        "affection": 5,
                        "choice_kind": "correct"
                    }
                ]
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "근데 오늘 먹은 딸기 디저트가 진짜 예뻤거든?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그래서 사진도 찍었어!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이따 카페에 자랑하려구 하는데"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "단장한테 먼저 보여주께"
            },
            {
                "type": "image",
                "image": "day03_selfie.png",
                "text": "딸기 디저트와 함께 찍은 모라라의 셀카"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(아, 이 사람이 모라라 공주님이구나.)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(…생각보다 예쁜데?)"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "쨔란!!!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나 오늘 좀 잘 나왔지"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "어때욥 ㅇ0ㅇ"
            },
            {
                "type": "choice",
                "options": [
                    {
                        "text": "음식 사진은 따로 없나요? 공주님 때문에 잘 안 보여요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "?"
                            },
                            {
                                "sender": "molala",
                                "text": "아니 내가 메인이잖아!!!!"
                            },
                            {
                                "sender": "molala",
                                "text": "음식이 배경이고 내가 메인이라구"
                            },
                            {
                                "sender": "player",
                                "text": "딸기를 자랑하신다고 하셨잖아요"
                            },
                            {
                                "sender": "molala",
                                "text": "딸기 먹는 나를 자랑하는 거야!!!!!"
                            },
                            {
                                "sender": "player",
                                "text": "아, 자랑하고 싶으셨던 게 본인이었군요"
                            },
                            {
                                "sender": "molala",
                                "text": "아니ㅣㅣㅣ"
                            },
                            {
                                "sender": "molala",
                                "text": "그렇게 정리하지 마ㅋㅋㅋㅋㅋ"
                            }
                        ],
                        "affection": 3,
                        "choice_kind": "joke"
                    },
                    {
                        "text": "사진 한 장 가지고 뭘 그렇게 고민하세요. 그냥 올리세요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "뭐야아"
                            },
                            {
                                "sender": "molala",
                                "text": "이왕 코랄단한테 보여주는 거 예쁘게 나온 걸로 올리고 싶지"
                            },
                            {
                                "sender": "molala",
                                "text": "그래서 너한테도 먼저 보여준 건데"
                            },
                            {
                                "sender": "molala",
                                "text": "조금만 성의 있게 봐주면 안되니ㅠㅠ"
                            }
                        ],
                        "affection": 0,
                        "choice_kind": "wrong"
                    },
                    {
                        "text": "딸기 자랑하려고 찍은 거 맞아요? 공주님이 더 잘 나왔는데요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "오~"
                            },
                            {
                                "sender": "molala",
                                "text": "단장 오늘 말 좀 예쁘게 한다?"
                            },
                            {
                                "sender": "molala",
                                "text": "사실 나도 오늘 사진 쪼끔 마음에 들어"
                            },
                            {
                                "sender": "molala",
                                "text": "여러 장 찍어서 고른 보람이 있구만"
                            },
                            {
                                "sender": "molala",
                                "text": "헤헤 이걸로 올려야지"
                            }
                        ],
                        "affection": 5,
                        "choice_kind": "correct"
                    }
                ]
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "사진은 이따 카페에도 올려야지"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "공주절에는 오늘보다 더 예쁘게 꾸미고 갈 거니까 기대해!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "코랄단이랑 같이 사진도 잔뜩 찍을거구!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 진짜 얼른 만나고 싶다"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "벌써부터 기대되시나 봐요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "당연하지!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "일 년을 기다렸는데"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "너도 공주절에 기깔나게 놀 준비 해두라구"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 벌써 시간이 이렇게 됐네"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나 공주절 준비 마저 하러 가야겠다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "오늘 사진 봐줘서 고마워!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내일 보쟈~"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(…그날 만나기로 한 건 원래 기사단장일 텐데.)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(이러다 진짜 공주절에 출석하게 생겼다.)"
            }
        ],
        "4": [
            {
                "type": "message",
                "sender": "molala",
                "text": "단장"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "앉아봐"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "저 이미 앉아 있는데요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 그래?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아무튼 앉아 있어"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "지금부터 산호왕국 특별 감사를 진행하도록 하겠습니다"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "…네?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "최근 기사단장의 행적이 매우 수상하다는 제보가 들어왔습니다"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "제보자가 누구입니까?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(…망했다.)"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "일단 공주절이 뭔지도 제대로 기억 못 하지"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "갑자기 말투도 이상해졌지"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그저께는 나한테 견적서를 보낸다질 않나!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이 정도면 수상할 만하지 않니?"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "변호사가 올 때까지 묵비권을 행사하겠습니다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "산호왕국에는 변호사가 없습니다"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "그럼 재판은 누가 진행하나요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내가"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "…"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(산호왕국의 사법 체계에 문제가 있는 것 같다.)"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "자, 그래서 준비했습니다!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "기사단장 자격 검증 시험!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내가 어떤 사람인지 단장이라면 당연히 잘 알고 있겠지?"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(조졌다.)"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "첫 번째 문제!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "모라라가 좋아하는 웹소설의 유형은?"
            },
            {
                "type": "choice",
                "options": [
                    {
                        "text": "해변에서 주운 휴대폰으로 기사단장이 된 건에 대하여",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "그런 소설이 있어?"
                            },
                            {
                                "sender": "player",
                                "text": "현재 4화까지 진행됐습니다"
                            },
                            {
                                "sender": "molala",
                                "text": "주인공은 원래 기사단장이 아닌 거야?ㅡㅡ"
                            },
                            {
                                "sender": "player",
                                "text": "네. 정체를 숨기고 있습니다"
                            },
                            {
                                "sender": "molala",
                                "text": "오, 나중에 정체 밝혀지면 재밌겠는데?"
                            },
                            {
                                "sender": "molala",
                                "text": "완결 나면 알려줘"
                            },
                            {
                                "sender": "molala",
                                "text": "몰아서 보게"
                            },
                            {
                                "sender": "narration",
                                "text": "(…완결이 나면 제가 큰일 날 것 같은데요.)"
                            }
                        ],
                        "affection": 3,
                        "choice_kind": "joke"
                    },
                    {
                        "text": "주인공이 게임도 잘하고 얼굴도 잘생겼는데 방송 시작하자마자 구독자 천만 명을 달성하는 먼치킨 소설",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "잠깐만"
                            },
                            {
                                "sender": "molala",
                                "text": "방송 시작하자마자 천만 명이라고?"
                            },
                            {
                                "sender": "molala",
                                "text": "아니 적어도 왜 그렇게 됐는지는 설명을 해줘야 할 거 아니야ㅋㅋㅋ"
                            },
                            {
                                "sender": "molala",
                                "text": "개연성 어디 갔어!!!!"
                            }
                        ],
                        "affection": 0,
                        "choice_kind": "wrong"
                    },
                    {
                        "text": "탄탄한 세계관에 인물들의 서사와 복선 회수가 뛰어난 판타지 소설",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "오 정답!!"
                            },
                            {
                                "sender": "molala",
                                "text": "처음에는 별거 아닌 줄 알았던 장면이 나중에 복선으로 회수되는 거 있잖아"
                            },
                            {
                                "sender": "molala",
                                "text": "그런 거 나오면 앞부분 다시 찾아보게 된다니까?"
                            },
                            {
                                "sender": "molala",
                                "text": "인물들 서사까지 잘 풀어주면 진짜 맛있지"
                            }
                        ],
                        "affection": 4,
                        "choice_kind": "correct"
                    }
                ]
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "자, 두 번째 문제!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내가 평소에 옷 고르는 거 좋아하잖아"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그럼 내가 즐겨 입는 스타일은 뭘까요?"
            },
            {
                "type": "choice",
                "options": [
                    {
                        "text": "새하얀 앞치마에 고양이 귀를 곁들인 메이드복",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "?"
                            },
                            {
                                "sender": "molala",
                                "text": "여기서도 메이드야?"
                            },
                            {
                                "sender": "player",
                                "text": "취향 조사에 성실하게 임하고 있습니다"
                            },
                            {
                                "sender": "molala",
                                "text": "내 취향을 물어봤지 네 취향을 물어봤냐고!!"
                            },
                            {
                                "sender": "player",
                                "text": "코랄단 대상 선호도 조사에서는 높은 점수가 예상됩니다"
                            },
                            {
                                "sender": "molala",
                                "text": "조사하지 마!!!!!!"
                            }
                        ],
                        "affection": 3,
                        "choice_kind": "joke"
                    },
                    {
                        "text": "허리 라인이 드러나는 크롭티에 숏팬츠, 롱부츠",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "오 정답!!"
                            },
                            {
                                "sender": "molala",
                                "text": "난 몸매가 예쁘게 드러나는 옷이 좋더라"
                            },
                            {
                                "sender": "molala",
                                "text": "이왕 꾸미는 거 내 장점도 살리면 좋잖아!"
                            },
                            {
                                "sender": "molala",
                                "text": "역시 내 취향을 잘 아는구만"
                            }
                        ],
                        "affection": 4,
                        "choice_kind": "correct"
                    },
                    {
                        "text": "커다란 리본에 레이스와 프릴이 잔뜩 달린 원피스",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "으음… 내 취향은 아닌데"
                            },
                            {
                                "sender": "molala",
                                "text": "다른 사람이 입으면 귀엽긴 하겠다만"
                            },
                            {
                                "sender": "molala",
                                "text": "내가 입을 거면 좀 더 성숙하고 예쁜 느낌이 좋아"
                            },
                            {
                                "sender": "molala",
                                "text": "너 혹시 공주라는 이유만으로 고른 거야?"
                            }
                        ],
                        "affection": 0,
                        "choice_kind": "wrong"
                    }
                ]
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "다음 문제!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이번에는 상황형 문제입니다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내가 방송에서 한창 옷 코디에 대해 이야기하고 있어"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그때 영상 도네를 보낸다면 어떤 영상을 보내야 할까요?"
            },
            {
                "type": "choice",
                "options": [
                    {
                        "text": "지금 이야기하고 있는 코디의 실제 착용 영상",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "그렇지!"
                            },
                            {
                                "sender": "molala",
                                "text": "내가 말로 설명하기 어려웠던 것도 영상으로 보면 바로 이해되잖아"
                            },
                            {
                                "sender": "molala",
                                "text": "그렇게 적절한 타이밍에 보내주면 아주 좋아요"
                            }
                        ],
                        "affection": 4,
                        "choice_kind": "correct"
                    },
                    {
                        "text": "모라라 공주님의 애교 클립 10시간 연속 재생 영상",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "너네는 대체 애교에 왜 이렇게 진심이니"
                            },
                            {
                                "sender": "player",
                                "text": "코랄단의 수요를 고려했습니다"
                            },
                            {
                                "sender": "molala",
                                "text": "지금 옷 얘기하고 있다고!!"
                            },
                            {
                                "sender": "player",
                                "text": "그럼 모라라 공주님의 메이드복 착용 영상은 어떠신가요?"
                            },
                            {
                                "sender": "molala",
                                "text": "아니ㅋㅋㅋㅋ"
                            },
                            {
                                "sender": "molala",
                                "text": "메이드 콘텐츠는 나중에 할 거니까 이제 그만!!!!"
                            }
                        ],
                        "affection": 3,
                        "choice_kind": "joke"
                    },
                    {
                        "text": "지금 대화랑은 상관없지만 엄청 웃긴 영상",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "아니 웃긴 거랑은 별개지!"
                            },
                            {
                                "sender": "molala",
                                "text": "한창 얘기하고 있는데 갑자기 다른 영상이 나오면 흐름이 끊기잖아"
                            },
                            {
                                "sender": "molala",
                                "text": "그건 나중에 영상 보는 시간에 보내면 되는 거구"
                            },
                            {
                                "sender": "molala",
                                "text": "타이밍이 중요하다구요"
                            }
                        ],
                        "affection": 0,
                        "choice_kind": "wrong"
                    }
                ]
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "자"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이제 마지막 문제입니다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이건 기사단장이라면 절대 틀려서는 안 되는 문제야"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "코랄기사단장의 의무를 잘 생각하고 대답하도록 해"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(갑자기 긴장되는데.)"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "모라라 공주님은 귀엽습니까?"
            },
            {
                "type": "choice",
                "options": [
                    {
                        "text": "귀엽습니다",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "아니 안 귀엽거든?!"
                            },
                            {
                                "sender": "molala",
                                "text": "제3조 기억 안 나냐고!!"
                            }
                        ],
                        "affection": 1,
                        "choice_kind": "neutral"
                    },
                    {
                        "text": "매우 귀엽습니다",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "매우를 붙이면 어떡해!!!!"
                            },
                            {
                                "sender": "molala",
                                "text": "귀엽다고 놀리지 말라니까 더 귀엽다고 하는 거야?!"
                            }
                        ],
                        "affection": 2,
                        "choice_kind": "neutral"
                    },
                    {
                        "text": "귀엽다는 표현만으로는 부족합니다",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "아 진짜아아ㅏㅏㅏ!!!!"
                            },
                            {
                                "sender": "player",
                                "text": "객관적인 사실을 말씀드렸을 뿐입니다"
                            },
                            {
                                "sender": "molala",
                                "text": "뭐가 객관적이야ㅋㅋㅋㅋ"
                            },
                            {
                                "sender": "molala",
                                "text": "누가 조사받는 사람이 조사관을 놀려!!"
                            }
                        ],
                        "affection": 3,
                        "choice_kind": "neutral"
                    }
                ]
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 진짜 어이가 없네ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "자, 오늘 시험은 여기까지!"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "그래서 저는 합격인가요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "근데 신기하네"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "문제는 다 냈는데 오히려 궁금한 게 더 많아졌어"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "어떤 게요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "움"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그건 일단 답안지 좀 더 검토해 보고 알려드리겠습니다"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(…그냥 장난으로 시작한 시험 아니었나?)"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "이의 신청 기간은 언제인가요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "없습니다"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "독재 국가였군요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "누가 독재 국가래!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 진짜ㅋㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "특별 감사 한다가 내가 더 놀림받았잖아"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "다음에는 진짜 어려운 문제 준비해와야겠다"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "또 시험을 봐요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "왜 공부하기 싫어?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "평소에 내 방송 열심히 보면 될 거 아니야"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "제2조 기억하시죠?"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "…네"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "쪼아요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "오늘은 특별히 봐주도록 하겠습니다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "다음 시험은 각오하라구!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "잘 자~"
            }
        ],
        "5": [
            {
                "type": "message",
                "sender": "molala",
                "text": "똑똑"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나 오늘 공주절 준비하다가 엄청 옛날 기록 발견했어ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "우리 코랄기사단 처음 만들었을 때 채팅이야"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "와 이게 언제야 진짜"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그러고 보니"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그때 나한테 했던 맹세 기억나?"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(기사단장의 맹세?)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(잠깐… 휴대폰을 주웠을 때 읽었던 메모장이 있었지.)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(드디어 공부한 내용에서 시험 문제가 나왔다.)"
            },
            {
                "type": "choice",
                "options": [
                    {
                        "text": "옛날 일인데 꼭 기억하고 있어야 하나요?",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "뭐야~"
                            },
                            {
                                "sender": "molala",
                                "text": "그래도 처음 기사단장이 됐을 때인데!"
                            },
                            {
                                "sender": "molala",
                                "text": "나는 나름 기억에 남았단 말이야"
                            }
                        ],
                        "affection": 0,
                        "choice_kind": "wrong"
                    },
                    {
                        "text": "기사단장에게 정당한 급여를 지급할 것!",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "?"
                            },
                            {
                                "sender": "molala",
                                "text": "그런 내용 없었는데?"
                            },
                            {
                                "sender": "player",
                                "text": "급여 관련 사항은 추후 협의라고 적혀 있습니다"
                            },
                            {
                                "sender": "molala",
                                "text": "그 추후가 아직 안 왔나 보지"
                            },
                            {
                                "sender": "player",
                                "text": "얼마나 더 기다려야 하나요?"
                            },
                            {
                                "sender": "molala",
                                "text": "기다려 보세요"
                            },
                            {
                                "sender": "player",
                                "text": "기약이 없군요"
                            }
                        ],
                        "affection": 3,
                        "choice_kind": "joke"
                    },
                    {
                        "text": "공주님의 방송에 성실히 출석할 것!",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "오"
                            },
                            {
                                "sender": "molala",
                                "text": "기사단장의 의무 제2조!"
                            },
                            {
                                "sender": "molala",
                                "text": "바빠도 꼭 생존신고는 해줘야 한다"
                            }
                        ],
                        "affection": 5,
                        "choice_kind": "correct"
                    }
                ]
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내가 말한 건 그거야"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "처음 기사단장으로 임명했을 때"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "기사단장의 의무랑은 별개로 나한테 해줬던 말 있잖아!"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(…그런 건 메모장에 없었는데.)"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "혹시 힌트라도 주실 수 있나요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "힌트까지 필요해?ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "움"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "뭐 오래되긴 했지"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그때 단장이 나한테"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "무슨 일이 있어도 내 이야기를 끝까지 들어주겠다고 했거든"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나는 그 말이 아직도 기억나더라"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그때만 해도 코랄단이 이렇게 많아질 줄 몰랐는데"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이제는 방송을 켜면 같이 수다 떨 사람도 많고"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내가 노래 부르면 들어주는 사람도 많고!"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "감회가 남다르시겠네요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "응응"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "가끔 이렇게 옛날 채팅 보면 되게 신기해"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 이때는 이런 얘기도 했었지~ 하면서ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그때는 별것도 아닌 이야기였는데"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "지금 다시 보니까 그것도 다 추억이더라"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이러니까 티아라에 달빛이 그렇게 많이 쌓였나 봐ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "근데 옛날 채팅을 쭉 보다 보니까"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "코랄단은 예나 지금이나 나 놀리는 걸 참 좋아하는구만?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아니 분명 기사단장의 의무 제3조에"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "공주님이 귀엽다는 이유로 너무 놀리지 말라고 적어뒀잖아!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그때부터 아무도 안 지켰더라?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이거 대체 왜 만들어 놓은 거야?!"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "실효성이 없는 법안이군요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "네가 지키면 실효성이 생기겠지!!"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "폐지를 건의합니다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "기각합니다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "ㅋㅋㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 그러고 보니 기사단장의 의무도 만들어진 지 꽤 오래됐잖아"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이번 공주절 기념으로 하나 더 추가해 볼까?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "너라면 어떤 거 추가하고 싶어?"
            },
            {
                "type": "choice",
                "options": [
                    {
                        "text": "하루에 한 번은 꼭 공주님을 웃게 해드릴 것",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "오 그거 좋은데?"
                            },
                            {
                                "sender": "molala",
                                "text": "매일 한 번씩은 같이 웃는 거잖아"
                            },
                            {
                                "sender": "molala",
                                "text": "근데 나 웃기는 게 생각보다 쉽지 않을걸?"
                            },
                            {
                                "sender": "player",
                                "text": "오늘 할당량은 이미 채운 것 같은데요"
                            },
                            {
                                "sender": "molala",
                                "text": "아 자존심 상해ㅋㅋㅋㅋ"
                            },
                            {
                                "sender": "molala",
                                "text": "내일부터 웃음 참는다 진짜"
                            }
                        ],
                        "affection": 5,
                        "choice_kind": "correct"
                    },
                    {
                        "text": "공주님의 귀여운 순간을 매일 기록하여 보고할 것",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "아니 그런 걸 왜 기록해!!!!"
                            },
                            {
                                "sender": "player",
                                "text": "산호왕국의 역사적 사료로 보존해야 합니다"
                            },
                            {
                                "sender": "molala",
                                "text": "보존하지 마!!"
                            },
                            {
                                "sender": "player",
                                "text": "후대의 코랄단에게도 전해져야 할 귀중한 자료입니다"
                            },
                            {
                                "sender": "molala",
                                "text": "폐기해!!!!"
                            },
                            {
                                "sender": "player",
                                "text": "이미 사본을 만들어 두었습니다"
                            },
                            {
                                "sender": "molala",
                                "text": "아니ㅣㅣㅣ"
                            },
                            {
                                "sender": "molala",
                                "text": "언제 그렇게 일처리가 빨랐는데!!!!"
                            },
                            {
                                "sender": "molala",
                                "text": "당장 사본까지 전부 폐기하시오"
                            }
                        ],
                        "affection": 3,
                        "choice_kind": "joke"
                    },
                    {
                        "text": "공주님이 어떤 일을 하든 무조건 칭찬할 것",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "에이 그건 아니지"
                            },
                            {
                                "sender": "molala",
                                "text": "내가 잘못한 게 있어도 무조건 잘했다고 할 거야?"
                            },
                            {
                                "sender": "molala",
                                "text": "잘한 건 잘했다고 하고 아닌 건 아니라고 해줘야지!"
                            },
                            {
                                "sender": "molala",
                                "text": "그래야 나도 발전하지 않겠어?"
                            }
                        ],
                        "affection": 0,
                        "choice_kind": "wrong"
                    }
                ]
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "근데 지금까지 나온 것들이 다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나한테 뭘 해준다는 내용이네?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "너는 나한테 바라는 거 없어?"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "급여요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그거 말고"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "음…"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 그럼 이거 어때?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "생각해 보니까 요즘 맨날 내가 먼저 연락하더라고"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "너도 심심하거나 하고 싶은 얘기 있으면 먼저 연락하기!"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "딱히 용건이 없어도요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "당연하지!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "무슨 업무 연락도 아니고 용건이 왜 필요해ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "맨날 나 오늘 뭐 했는지 얘기하잖아"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "너는 오늘 뭐 했는지 나한테 얘기해 줘도 되구"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "재밌는 거 봤으면 나한테도 보여주고!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "뭐 고민 같은 거 있으면 그것도 얘기해도 돼"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나도 들어줄 수 있거든"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "공주님께서 제 이야기도 들어주시는 건가요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "당연하지!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "맨날 내 얘기만 들어줬잖아"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나도 네 얘기 좀 듣고 싶어"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "좋았어"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "제6조. 기사단장도 공주님에게 먼저 연락할 것!"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "업무가 하나 더 늘었군요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아니 그렇게 받아들이지 말고!!!!"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "업무 지침은 숙지했습니다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "ㅋㅋㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "하여간 이럴때만 말을 잘 듣는다니까"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그럼 나 이제 공주절 준비 마저 하러 갈게"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "오늘 하루 잘 보내구!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내일은 누가 먼저 연락하나 볼까나~"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "벌써 시행되는 건가요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "당연하죠?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "오늘부로 시행입니다!"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "알겠습니다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "ㅋㅋㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "기대하고 있을게"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(먼저 연락해도 된다라…)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(그러고 보니 지금까지는 항상 공주님이 먼저 연락하셨구나.)"
            }
        ],
        "6": [
            {
                "type": "message",
                "sender": "narration",
                "text": "(어제 새로 만들어진 기사단장의 의무 제6조.)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(기사단장도 공주님에게 먼저 연락할 것.)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(…그런데 대체 무슨 말부터 해야 하지?)"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "공주님"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "안녕하십니까"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "오오"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "오늘은 내가 졌네ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "진짜 먼저 연락해 줬잖아?"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "제6조를 이행하기 위해 연락드렸습니다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "ㅋㅋㅋㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아주 성실하구만"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그래서 무슨 얘기 하고 싶은데?"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "거기까지는 생각하지 못했습니다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아니 일단 연락부터 하고 본 거야?ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "제6조에 대화 주제까지 명시되어 있지는 않았습니다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "뭐 용건 없어도 연락하라고 만든 거니까"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아주 잘 지키고 있네요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그럼 오늘도 내 얘기부터 해야겠네ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나 방금 노래 방송 끝났거든"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "한참 불렀는데도 아직 부르고 싶은 노래가 너무 많아"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "다음 노래 방송도 기대되네요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "오 그럼"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "너는 내가 어떤 노래 불러줬으면 좋겠어?"
            },
            {
                "type": "choice",
                "options": [
                    {
                        "text": "모라라 공주님의 애교 모음집을 리메이크해 주세요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "?"
                            },
                            {
                                "sender": "molala",
                                "text": "아니 그게 왜 노래 추천이야!!!!"
                            },
                            {
                                "sender": "player",
                                "text": "기존 음원을 활용한 리믹스 버전은 어떠신가요?"
                            },
                            {
                                "sender": "molala",
                                "text": "내 애교 클립을 음원이라고 부르지 마!!"
                            },
                            {
                                "sender": "player",
                                "text": "코랄단의 떼창도 기대됩니다"
                            },
                            {
                                "sender": "molala",
                                "text": "아니ㅣㅣㅣ"
                            },
                            {
                                "sender": "molala",
                                "text": "상상했잖아……"
                            },
                            {
                                "sender": "molala",
                                "text": "절대 안 할 거야!!!!"
                            }
                        ],
                        "affection": 2,
                        "choice_kind": "joke"
                    },
                    {
                        "text": "저는 공주님 목소리로 보컬로이드 곡을 듣고 싶어요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "오오"
                            },
                            {
                                "sender": "molala",
                                "text": "나도 아직 부르고 싶은 보카로 곡 엄청 많아!!"
                            },
                            {
                                "sender": "molala",
                                "text": "연습할 곡 목록이 자꾸 늘어나고 있다구"
                            },
                            {
                                "sender": "molala",
                                "text": "하나씩 야무지게 불러봐야지"
                            }
                        ],
                        "affection": 4,
                        "choice_kind": "correct"
                    },
                    {
                        "text": "요즘 유행하는 노래면 뭐든 좋지 않을까요?",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "움"
                            },
                            {
                                "sender": "molala",
                                "text": "유행하는 노래도 좋긴 한데"
                            },
                            {
                                "sender": "molala",
                                "text": "내가 불렀을 때 잘 어울리는 곡이면 더 좋지 않을까?"
                            },
                            {
                                "sender": "molala",
                                "text": "내 목소리랑 어울리는 노래를 골라주시오"
                            }
                        ],
                        "affection": 0,
                        "choice_kind": "wrong"
                    }
                ]
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "사실 내가 왜 물어봤냐면"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이번 공주절에 들려줄 노래를 하나 준비했거든"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "네가 좋아할 만한 노래일지 궁금해서ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "어떤 노래인데요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내 오리지널 곡이야!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "제목은 백일몽"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이거 준비하면서 몇 번이나 다시 들어봤는지 모르겠어"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "공주님이 만족하실 때까지 수정하신 건가요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그치!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "근데 만족할 때까지 수정하면 공주절에 못 내놓을 것 같아서ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "그러다가 내년 공주절에 공개하시겠는걸요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아니 올해 들려줄 거라고!!!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "근데 이제 진짜 다 완성했어!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 빨리 들려주고 싶다ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "너한테 먼저 들려줄까?"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "제가 먼저 들어도 괜찮은 건가요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그럼~"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "대신 공주절까지는 비밀이다?"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "왕실 기밀로 분류해 두겠습니다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "ㅋㅋㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이어폰 있으면 끼고 들어봐!"
            },
            {
                "type": "image",
                "image": "day05_singing.png",
                "text": "달빛 아래에서 노래하는 모라라"
            },
            {
                "type": "music",
                "title": "백일몽",
                "text": "백일몽"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "다 들었어?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "어땠어? 소감 좀 들려주라!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나 이거 진짜 열심히 준비했단 말이야"
            },
            {
                "type": "choice",
                "options": [
                    {
                        "text": "함께했던 시간이 그만큼 소중했다는 게 느껴져요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "마자"
                            },
                            {
                                "sender": "molala",
                                "text": "시간이 한참 지났는데도 자꾸 생각나는 거잖아"
                            },
                            {
                                "sender": "molala",
                                "text": "그만큼 많이 좋아했던 거겠지"
                            }
                        ],
                        "affection": 1,
                        "choice_kind": "correct"
                    },
                    {
                        "text": "다시 만날 수 있을지 모르는데도 기다리는 마음이 느껴져요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "응응"
                            },
                            {
                                "sender": "molala",
                                "text": "기다리는 사람의 마음이 되게 잘 느껴지지"
                            },
                            {
                                "sender": "molala",
                                "text": "그래서 더 애틋하게 들리는 것 같아"
                            }
                        ],
                        "affection": 1,
                        "choice_kind": "correct"
                    },
                    {
                        "text": "그리운 마음만큼이나 상대방의 대답을 듣고 싶은 마음이 느껴져요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "오"
                            },
                            {
                                "sender": "molala",
                                "text": "마지막 가사까지 잘 들었네?"
                            },
                            {
                                "sender": "molala",
                                "text": "나도 그 부분이 되게 좋더라"
                            },
                            {
                                "sender": "molala",
                                "text": "결국 어떤 대답이 돌아올지는 모르잖아"
                            }
                        ],
                        "affection": 2,
                        "choice_kind": "correct"
                    }
                ]
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 근데 이거 녹음할 때 진짜 웃겼던 게"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "갈매기 소리가 들어가서 세 번이나 다시 불렀거든"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "하필 제일 조용한 부분에서 끼룩! 하는 거야"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "피처링인가요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아니ㅋㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "피처링 요청한 적 없다고!!"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "갈매기 측과 수익 배분은 협의하셨나요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "걔네한테 줄 새우깡도 없어!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "근데 요즘 갈매기가 진짜 많이 보이더라"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "어디서 맛있는 거라도 발견했나?"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(…해변에서 휴대폰을 주웠던 날에도 갈매기가 많았는데.)"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "녹음하는 것도 쉬운 일이 아니었네요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그치ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그래도 열심히 준비한 만큼 코랄단이 좋아해 줬으면 좋겠다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "노래 말고도 아직 보여주고 싶은 게 많거든!"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "대체 언제부터 공주절을 준비하신 거예요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "꽤 됐지?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "매년 이번에는 좀 일찍 준비해야지 하는데"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그러면 또 하고 싶은 게 늘어나더라ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "매년 그렇게까지 준비하시는 이유가 있나요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그럼!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "왜 그런 거 같아?"
            },
            {
                "type": "choice",
                "options": [
                    {
                        "text": "늘 응원해 주는 코랄단한테 공주님도 보답하고 싶으신 거죠?",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "마자ㅎㅎ"
                            },
                            {
                                "sender": "molala",
                                "text": "평소에는 내가 받는 게 훨씬 많은 것 같거든"
                            },
                            {
                                "sender": "molala",
                                "text": "공주절만큼은 내가 더 많이 해주고 싶어"
                            }
                        ],
                        "affection": 4,
                        "choice_kind": "correct"
                    },
                    {
                        "text": "산호왕국의 공주 지지율을 높이기 위해서요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "아니 내가 무슨 선거 준비하는 사람이야?!"
                            },
                            {
                                "sender": "player",
                                "text": "현재 코랄단 내 공주님의 지지율은 상당히 높은 것으로 파악됩니다"
                            },
                            {
                                "sender": "molala",
                                "text": "오 몇 퍼센트인데?"
                            },
                            {
                                "sender": "player",
                                "text": "귀여운 공주님이라는 응답이 압도적입니다"
                            },
                            {
                                "sender": "molala",
                                "text": "아 조사 다시 해!!!!"
                            }
                        ],
                        "affection": 2,
                        "choice_kind": "joke"
                    },
                    {
                        "text": "평소보다 많은 시청자를 모을 수 있는 기회니까요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "움… 많은 사람들이 봐주면 좋긴 하지!"
                            },
                            {
                                "sender": "molala",
                                "text": "근데 꼭 새로운 사람들한테 보여주려고 준비하는 건 아니야"
                            },
                            {
                                "sender": "molala",
                                "text": "평소에 나 보러 와주는 코랄단이 재밌게 즐기는 게 더 중요하거든"
                            }
                        ],
                        "affection": 0,
                        "choice_kind": "wrong"
                    }
                ]
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "근데 그렇게 코랄단 생각하면서 준비하다 보면"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "가끔 궁금해지는 게 있거든"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "어떤 게요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아까 백일몽 마지막에 상대방의 대답이 궁금하다는 가사 있잖아"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나도 그 마음이 뭔지 쪼끔 알 것 같더라"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "공주님도 듣고 싶은 대답이 있으신가요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "움"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나는 코랄단이랑 함께한 시간들이 되게 소중하거든"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "근데 코랄단한테는 어떤 시간이었을까 싶을 때가 있어"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나한테는 그냥 평소처럼 방송했던 날인데"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "누군가한테는 유독 기분 좋은 하루였을 수도 있잖아"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "방송이 끝나면 다들 각자의 일상으로 돌아갈 텐데"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그러다가 문득 내 생각이 날 때도 있으려나 싶구"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "공주님도 코랄단의 생각이 자주 나시나요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그럼!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "맛있는 거 먹으면 자랑하고 싶고"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "웃긴 일 생기면 방송에서 얘기해 줘야겠다 싶고"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "예쁜 거 보면 코랄단도 좋아하겠다 싶고ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그러니까 코랄단한테도 내가 그런 사람일까?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "가끔은 그런 게 궁금하더라구"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "생각보다 자주 떠올리고 있을지도 모르죠"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "오~"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그랬으면 좋겠다ㅎㅎ"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "저도 오늘 먼저 연락드렸잖아요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그거 제6조 때문이라며ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "꼭 그것 때문만은 아니었어요"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "요 며칠 공주님이랑 이야기하는 게 즐거웠거든요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "오……"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "갑자기 그렇게 얘기한다고?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "쪼끔 부끄럽구만ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나도 너랑 얘기하는 거 재밌어!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그래서 백일몽도 코랄단한테 오래 남는 노래였으면 좋겠어"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나중에 시간이 한참 지나서 우연히 이 노래를 듣게 됐을 때"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그때 나랑 같이 웃었던 기억이 하나쯤 떠오르면 좋겠다"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "공주님은 그리운 추억이 많으신가 봐요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "많지!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "근데 옛날이 좋았다고 해서 옛날로 돌아가고 싶은 건 아니야"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그때는 그때대로 재밌었고"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "지금은 지금대로 재밌거든"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "앞으로 코랄단이랑 해보고 싶은 것도 아직 엄청 많구!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "올해 공주절도 나중에 생각했을 때"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 그때 진짜 재밌었지 하는 날이 됐으면 좋겠어"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "티아라에 담을 달빛도 계속 늘어나겠네요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "마자!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그러니까 내년에도 육지에 나갈 수 있게"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내일부터 코랄단이랑 열심히 놀아야 해ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "그럼 저도 열심히 놀아드려야겠군요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "오~"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내년 공주절에도 함께해 주시는 건가요?"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(…내년.)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(이 휴대폰을 돌려주고 나면 공주님과 연락할 일도 없을 텐데.)"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "그럴 수 있으면 좋겠네요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "히히"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "쪼아요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 이제 슬슬 자야겠다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내일은 리허설이랑 의상 최종 확인도 해야 하거든"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아직 할 일이 이따아아아아만큼 남아 있어ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "내일도 바쁘시겠네요"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "오늘은 푹 쉬세요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "응응"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 그리구!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "오늘 먼저 연락해 줘서 좋았어"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "앞으로도 제6조는 잘 지키겠습니다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "ㅋㅋㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "근데 꼭 제6조 때문이 아니어도 돼"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그냥 내 생각이 나거나"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나한테 하고 싶은 얘기가 생기면 연락해"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나도 네가 무슨 생각을 하는지 궁금하거든"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "그럼 내일은 제가 먼저 연락드릴게요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "약속했다?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그럼 내일도 연락 기다리고 있을게ㅎㅎ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "잘 자!!"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(오늘은 기사단장의 의무라는 핑계로 먼저 연락했지만.)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(내일은 굳이 핑계가 필요 없을 것 같다.)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(…그런데 이 휴대폰은 내 것이 아니잖아.)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(언제까지 이렇게 이야기할 수 있을까?)"
            }
        ],
        "7": [
            {
                "type": "message",
                "sender": "player",
                "text": "공주님, 리허설은 잘 끝나셨어요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "리허설은 잘 끝났는데"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "우쩌지"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "클나써"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "무슨 일 있으세요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나 내일이 공주절이야"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "알고 있습니다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아니 나도 아는데ㅋㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "진짜 내일이라고 생각하니까 왜 이렇게 떨리지"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "노래도 다시 확인해 봐야 할 거 같고"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이벤트 순서도 한번 더 봐야 할 거 같고……"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "아직 준비를 못 마치신 건가요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아니 준비 자체는 거의 다 했거든?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "근데 자꾸 보다 보면 마음에 안 드는 게 생겨"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "어제는 괜찮았는데 오늘 보니까 또 별로인 것 같고"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "하나 고치면 다른 것도 고치고 싶고ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 진짜 떨려"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "코랄단이 좋아해 줄까?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나는 나름 열심히 준비했는데"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "막상 보여주면 반응이 어떨지 모르겠어"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "하…"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "공주절 하루만 미룰까?"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "공주절은 공주님 마음대로 미룰 수 있는 건가요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아니 안 되지ㅋㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그냥 하는 소리야!!"
            },
            {
                "type": "choice",
                "options": [
                    {
                        "text": "어차피 코랄단은 뭘 보여줘도 좋아할 텐데 그렇게까지 고민할 필요 있나요?",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "움… 그래도!"
                            },
                            {
                                "sender": "molala",
                                "text": "좋아해 줄 거라는 걸 아니까 더 잘해주고 싶은 거거든"
                            },
                            {
                                "sender": "molala",
                                "text": "이왕 준비하는 거 나도 만족할 수 있는 걸 보여주고 싶어"
                            },
                            {
                                "sender": "molala",
                                "text": "그래야 나도 뿌듯하지 않겠어?"
                            }
                        ],
                        "affection": 0,
                        "choice_kind": "wrong"
                    },
                    {
                        "text": "산호왕국의 달력을 수정하겠습니다",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "?"
                            },
                            {
                                "sender": "player",
                                "text": "올해 1월 9일을 이틀로 늘리겠습니다"
                            },
                            {
                                "sender": "molala",
                                "text": "아니ㅋㅋㅋㅋ"
                            },
                            {
                                "sender": "molala",
                                "text": "그게 가능했으면 진작 했지!!"
                            },
                            {
                                "sender": "player",
                                "text": "공주님의 권한으로도 불가능합니까?"
                            },
                            {
                                "sender": "molala",
                                "text": "내가 시간의 신이냐고!!!!"
                            }
                        ],
                        "affection": 3,
                        "choice_kind": "joke"
                    },
                    {
                        "text": "공주님이 열심히 준비하신 만큼 코랄단도 분명 좋아할 거예요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "그럴라나?"
                            },
                            {
                                "sender": "molala",
                                "text": "사실 준비하는 내내 코랄단이 어떤 반응을 할지 상상했거든"
                            },
                            {
                                "sender": "molala",
                                "text": "빨리 보여주고 싶다가도 막상 내일이라고 하니까 떨리네ㅋㅋㅋ"
                            },
                            {
                                "sender": "player",
                                "text": "공주님도 즐기실 수 있었으면 좋겠어요"
                            },
                            {
                                "sender": "molala",
                                "text": "마자. 나도 재밌게 놀아야지!"
                            },
                            {
                                "sender": "molala",
                                "text": "괜히 너무 어렵게 생각하고 있었나 봐"
                            }
                        ],
                        "affection": 5,
                        "choice_kind": "correct"
                    }
                ]
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아무튼 이제 큰 수정은 안 할 거야"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "진짜루"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이번엔 진짜 최종이야"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "최종_진짜최종_최종수정본인가요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아니 내 컴퓨터 보고 왔어?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "ㅋㅋㅋㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그래도 의상은 진짜 확정했어"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이것까지 바꾸면 진짜 내일 못 나가ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그러고 보니 너는 내일 뭐 입고 올 거야?"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(…내일 입을 옷?)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(그러고 보니 만날 준비는 전혀 안 했는데.)"
            },
            {
                "type": "choice",
                "options": [
                    {
                        "text": "기사단장답게 전신 갑옷을 갖춰 입을 생각입니다",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "아니 너 진짜 갑옷 있어?!"
                            },
                            {
                                "sender": "player",
                                "text": "공주님을 호위하기에 적합한 복장입니다"
                            },
                            {
                                "sender": "molala",
                                "text": "내일 전쟁하러 가는 거 아니거든?!"
                            },
                            {
                                "sender": "player",
                                "text": "장검은 두고 가겠습니다"
                            },
                            {
                                "sender": "molala",
                                "text": "갑옷도 두고 와!!!!"
                            },
                            {
                                "sender": "molala",
                                "text": "제발 평범하게 입고 오라고ㅋㅋㅋ"
                            }
                        ],
                        "affection": 3,
                        "choice_kind": "joke"
                    },
                    {
                        "text": "흰 티에 가디건, 깔끔한 슬랙스를 입고 갈게요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "오 깔끔하겠다!"
                            },
                            {
                                "sender": "molala",
                                "text": "기본 딱 지키고 좋구만"
                            },
                            {
                                "sender": "molala",
                                "text": "신발도 잘 어울리는 걸로 신고 와!"
                            }
                        ],
                        "affection": 5,
                        "choice_kind": "correct"
                    },
                    {
                        "text": "평소에 집에서 입던 후드티에 츄리닝 바지요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "오잉"
                            },
                            {
                                "sender": "molala",
                                "text": "뭐야! 공주님 만나러 오는데 평소랑 똑같이 입고 올 거야?!"
                            },
                            {
                                "sender": "molala",
                                "text": "일 년에 한 번뿐인 공주절인데!"
                            },
                            {
                                "sender": "player",
                                "text": "그럼 후드티는 새 걸로 입겠습니다"
                            },
                            {
                                "sender": "molala",
                                "text": "아니 내 말은 그런 뜻이 아니잖아ㅋㅋㅋ"
                            }
                        ],
                        "affection": 0,
                        "choice_kind": "wrong"
                    }
                ]
            },
            {
                "type": "message",
                "sender": "player",
                "text": "공주님은 내일 어떤 옷을 입으실 예정인가요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "히히"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "비밀이지롱!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이번에 진짜 기깔나게 준비했거든"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내일 직접 보고 감탄하도록 해"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "미리 감탄해 드릴까요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아니 보고 감탄하라고ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "감탄사도 미리 연습해 두겠습니다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "됐다 됐어ㅋㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 진짜 빨리 내일 됐으면 좋겠다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "티아라도 이제 달빛이 거의 다 찼어!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "드디어 육지 나간다아아"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "일 년 만이네요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그니까!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "일 년 기다리기 너무 힘들어ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내일 행사 끝나고 해변에서 만나기로 한 거 기억하지?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "너도 내일 올 거지?"
            },
            {
                "type": "choice",
                "options": [
                    {
                        "text": "내일 상황을 보고 갈 수 있으면 갈게요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "오잉 아직 일정이 확실하지 않아?"
                            },
                            {
                                "sender": "molala",
                                "text": "무리할 필요는 없는데"
                            },
                            {
                                "sender": "molala",
                                "text": "이왕이면 와줬으면 좋겠어!"
                            }
                        ],
                        "affection": 0,
                        "choice_kind": "wrong"
                    },
                    {
                        "text": "기사단장 공식 출장으로 처리해 주시나요?",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "아니ㅋㅋㅋㅋ"
                            },
                            {
                                "sender": "molala",
                                "text": "너 내일도 일할 거야?!"
                            },
                            {
                                "sender": "molala",
                                "text": "그냥 놀러 오라고!!"
                            },
                            {
                                "sender": "player",
                                "text": "그럼 유급휴가로 처리하겠습니다"
                            },
                            {
                                "sender": "molala",
                                "text": "그래라 그래ㅋㅋㅋ"
                            }
                        ],
                        "affection": 3,
                        "choice_kind": "joke"
                    },
                    {
                        "text": "당연하죠. 꼭 기다리고 있을게요",
                        "reply": [
                            {
                                "sender": "molala",
                                "text": "좋아!!"
                            },
                            {
                                "sender": "molala",
                                "text": "나도 행 끝나고 얼른 갈게"
                            },
                            {
                                "sender": "molala",
                                "text": "재밌겠다 히히"
                            }
                        ],
                        "affection": 5,
                        "choice_kind": "correct"
                    }
                ]
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "일단 장소랑 시간은 다시 보내줄게"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "잘 확인해 둬!"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "네. 확실히 기억해 둘게요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "근데 내일 사람 엄청 많을 텐데"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내가 너 어떻게 찾지?"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "확성기를 준비하겠습니다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "하지 마ㅋㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 너 휴대폰에 개복치 키링 달려 있잖아"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "혹시 내일 나 보이면 그거 들고 흔들어 줘"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그럼 바로 알아볼 수 있겠다"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "알겠습니다"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(휴대폰에 달린 개복치 키링을 내려다봤다.)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(…내일이면 이 휴대폰도 돌려줄 수 있겠구나.)"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "근데 아까보다 더 떨리는 거 같아ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내일 잘할 수 있겠지?"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "그럼요"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "내일은 공주님도 마음껏 즐기셨으면 좋겠어요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "마자!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내가 얼마나 열심히 준비했는데"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나도 야무지게 즐겨야지ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 진짜 이제 그만 생각하고 자야겠다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내일 늦잠 자면 진짜 큰일인데ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "알람 한 다섯 개 맞춰 놓을까?"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "공주님의 비명 클립으로 알람을 설정해 두시는 건 어떨까요?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아니 내가 내 비명 듣고 일어나야 되는 거야?!"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "기상 성공률이 높을 것으로 예상됩니다"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그냥 평범한 알람 쓸게!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 진짜 자야졔 자야졔……"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "너도 너무 늦게까지 깨어 있지 말구!"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "네"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "내일 봬요, 공주님"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내일은 진짜 얼굴 보고 얘기하겠네"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "히히"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "내일 보쟈!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "좋은 꿈 꿔~"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(답장 한 번만 해주려던 게 벌써 일주일이 됐다.)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(내일이면 정말 공주님을 만난다.)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(…그때는 꼭 사실대로 이야기하자.)"
            }
        ],
        "8": [
            {
                "type": "message",
                "sender": "narration",
                "text": "(드디어 공주절이다.)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(행사가 끝나고 약속한 해변에 도착하자마자 메시지가 왔다.)"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "행사 끝났따아아"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "오늘 진짜 재밌었어!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나 첫인사 할 때 ‘오늘이 무슨 날인지 알고 있느냐!’ 했거든?"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그랬더니 다 같이 공주절!!!! 하는 거야ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "그다음은 공주님 대사였잖아요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그니까 내 대사 뺏겼어ㅋㅋㅋ"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "백일몽은 이어폰으로 들을 때랑 또 다르더라고요"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "마지막 소절은 저도 숨 참고 들었어요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 그랬어?ㅎㅎ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나는 부르면서 코랄단이 노래에 맞춰 손 흔들어 주는 거 봤거든"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "무대에서 보니까 맨 뒤까지 다 보이더라"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "그때 좀 울컥했어"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "저도 거기서 같이 손 흔들었어요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "너도 흔들어 줬구나ㅎㅎ"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "오늘 코랄단 반응도 완전 좋았구!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "아 준비하느라 고생한 보람이 있구만"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "다행이네요"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "오늘 정말 수고 많으셨어요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "고맙따!!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "너는 해변에 도착했어?"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "약속한 곳에서 기다리고 있어요"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "나도 이제 갈게!"
            },
            {
                "type": "message",
                "sender": "molala",
                "text": "이따 보쟈구!"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(…이제 곧 공주님을 만난다.)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(그런데 공주님이 여기서 만나기로 한 사람은 원래 기사단장이잖아.)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(오기 전에 내가 먼저 말씀드리자.)"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "공주님"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "사실 드릴 말씀이 있어요"
            },
            {
                "type": "message",
                "sender": "player",
                "text": "저는 공주님의 기사단장이 아니에요"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(…보냈다.)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(그런데 답장이 없네.)"
            },
            {
                "type": "message",
                "sender": "narration",
                "text": "(…역시 화나셨나?)"
            }
        ]
    },
    "endings": {
        "normal": [
            {
                "speaker": "모라라",
                "text": "움직이지 마세요.",
                "expression": "composed"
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
                "speaker": "narration",
                "text": "(…진짜 체포 엔딩이 있다고?)"
            },
            {
                "speaker": "모라라",
                "text": "아, 표정 봐. 진짜 놀랐어?",
                "expression": "soft"
            },
            {
                "speaker": "모라라",
                "text": "장난이야, 장난. 모라라 공주님 등장!"
            },
            {
                "speaker": "player",
                "text": "…공주님?"
            },
            {
                "speaker": "모라라",
                "text": "응, 나야.",
                "expression": "default"
            },
            {
                "speaker": "모라라",
                "text": "직접 만나서 공주님 소리 들으니까 좀 부끄럽네.",
                "expression": "composed"
            },
            {
                "speaker": "모라라",
                "text": "오, 개복치도 잘 데려왔네?",
                "expression": "default"
            },
            {
                "speaker": "narration",
                "text": "(공주님이 휴대폰에 달린 개복치 키링을 가리켰다.)"
            },
            {
                "speaker": "모라라",
                "text": "역시 내가 아는 단장은 아니구나."
            },
            {
                "speaker": "player",
                "text": "…역시요?"
            },
            {
                "speaker": "player",
                "text": "방금 보낸 메시지 보고 아신 게 아니었어요?"
            },
            {
                "speaker": "모라라",
                "text": "원래 단장 얼굴은 알지. 오래 알고 지냈는데."
            },
            {
                "speaker": "모라라",
                "text": "근데 만나기 전부터 좀 이상하긴 했어."
            },
            {
                "speaker": "player",
                "text": "어느 때부터요?"
            },
            {
                "speaker": "모라라",
                "text": "처음에는 그냥 장난치는 줄 알았지."
            },
            {
                "speaker": "모라라",
                "text": "근데 공주절이 뭔지도 모르고, 말투도 완전히 달라지고."
            },
            {
                "speaker": "모라라",
                "text": "갑자기 급여는 왜 그렇게 많이 물어보는 거야?"
            },
            {
                "speaker": "모라라",
                "text": "아무리 생각해도 이상해서 특별 감사도 했잖아."
            },
            {
                "speaker": "player",
                "text": "그게 진짜 조사였어요?"
            },
            {
                "speaker": "모라라",
                "text": "그럼 내가 괜히 시험 문제까지 준비했겠어?"
            },
            {
                "speaker": "player",
                "text": "…"
            },
            {
                "speaker": "player",
                "text": "그럼 언제 확신하셨어요?"
            },
            {
                "speaker": "모라라",
                "text": "처음 기사단장이 됐을 때 무슨 맹세를 했는지 물어봤던 날."
            },
            {
                "speaker": "모라라",
                "text": "그 말을 나한테 먼저 해준 사람이, 나한테 힌트를 달라잖아.",
                "expression": "composed"
            },
            {
                "speaker": "player",
                "text": "…그때부터 알고도 계속 답장해 주신 거예요?"
            },
            {
                "speaker": "모라라",
                "text": "처음엔 원래 단장한테 무슨 일이 생겼나 싶었지."
            },
            {
                "speaker": "모라라",
                "text": "근데 너랑 얘기하다 보니까 오늘은 또 뭐라고 답할지 궁금하더라."
            },
            {
                "speaker": "모라라",
                "text": "그날 네가 먼저 연락했을 때, 나 진짜 반가웠어.",
                "expression": "soft"
            },
            {
                "speaker": "player",
                "text": "…저도 공주님이랑 얘기하고 싶었어요."
            },
            {
                "speaker": "player",
                "text": "그래도 여기 해변에서 이 휴대폰을 주웠다는 건 처음부터 말씀드렸어야 했는데."
            },
            {
                "speaker": "player",
                "text": "죄송해요."
            },
            {
                "speaker": "모라라",
                "text": "뭐, 이렇게 솔직하게 얘기해 줬으니까."
            },
            {
                "speaker": "모라라",
                "text": "대신 다음에 남의 폰 주우면 바로 돌려주기다?",
                "expression": "composed"
            },
            {
                "speaker": "모라라",
                "text": "안 그래도 다른 코랄단한테 원래 단장 소식 좀 알아봐 달라고 했거든.",
                "expression": "default"
            },
            {
                "speaker": "모라라",
                "text": "오늘 아침에 연락 왔어. 무사하대."
            },
            {
                "speaker": "player",
                "text": "아… 다행이다."
            },
            {
                "speaker": "player",
                "text": "그럼 이거, 돌려주실 수 있어요?"
            },
            {
                "speaker": "모라라",
                "text": "그럼! 나한테 줘. 잘 전해줄게."
            },
            {
                "speaker": "narration",
                "text": "(개복치 키링이 달린 휴대폰을 공주님에게 건넸다.)"
            },
            {
                "speaker": "narration",
                "text": "(이걸로 일주일간의 기사단장 생활도 끝이구나.)"
            },
            {
                "speaker": "narration",
                "text": "(개복치 키링이 달린 휴대폰을 공주님에게 건넸다.)"
            },
            {
                "speaker": "narration",
                "text": "(이걸로 일주일간의 기사단장 생활도 끝이구나.)"
            },
            {
                "speaker": "모라라",
                "text": "아, 잠깐만. 나 아직 하나 안 물어봤잖아.",
                "expression": "soft"
            },
            {
                "speaker": "player",
                "text": "어떤 거요?"
            },
            {
                "speaker": "모라라",
                "text": "네 이름!"
            },
            {
                "speaker": "모라라",
                "text": "우리 일주일이나 얘기했는데, 나 아직 네 이름도 몰라.",
                "expression": "default"
            },
            {
                "speaker": "player",
                "text": "그러네요. 인사가 늦었습니다."
            },
            {
                "type": "name"
            },
            {
                "speaker": "player",
                "text": "제 이름은 {name}입니다."
            },
            {
                "speaker": "모라라",
                "text": "{name}?"
            },
            {
                "speaker": "narration",
                "text": "(공주님이 나와 눈을 맞추며 입꼬리를 살짝 올렸다.)"
            },
            {
                "speaker": "모라라",
                "text": "{name}."
            },
            {
                "speaker": "narration",
                "text": "(공주님이 내 이름을 부르는 건 처음인데.)"
            },
            {
                "speaker": "narration",
                "text": "(…한 번 더 듣고 싶었다.)"
            },
            {
                "speaker": "모라라",
                "text": "왜, 한 번 더 불러줄까?"
            },
            {
                "speaker": "player",
                "text": "…아직 아무 말씀도 안 드렸는데요."
            },
            {
                "speaker": "모라라",
                "text": "그러니까. 표정 관리 좀 하지 그랬어."
            },
            {
                "speaker": "player",
                "text": "…그렇게 티가 났나요?"
            },
            {
                "speaker": "모라라",
                "text": "엄청!"
            },
            {
                "speaker": "모라라",
                "text": "이제 방송에서 그 이름 보이면 엄청 반갑겠다."
            },
            {
                "speaker": "player",
                "text": "열심히 채팅 치겠습니다."
            },
            {
                "speaker": "모라라",
                "text": "아, 근데 와서 메이드 미연시 추천하고 그러면 안 된다?"
            },
            {
                "speaker": "player",
                "text": "노력해 보겠습니다."
            },
            {
                "speaker": "모라라",
                "text": "아니, 노력이 아니라 하지 말라고!"
            },
            {
                "speaker": "모라라",
                "text": "하여간 진짜……"
            },
            {
                "speaker": "모라라",
                "text": "나 이제 가봐야겠다. 코랄단이랑 같이 사진 찍기로 했거든."
            },
            {
                "speaker": "narration",
                "text": "(공주님이 아까처럼 내 눈을 빤히 바라보며 웃었다.)"
            },
            {
                "speaker": "모라라",
                "text": "오늘 와줘서 고마워, {name}."
            },
            {
                "speaker": "narration",
                "text": "(…결국 한 번 더 불러주셨다.)"
            },
            {
                "speaker": "player",
                "text": "저도 만나서 반가웠어요."
            },
            {
                "speaker": "player",
                "text": "공주절 축하드려요, 공주님."
            },
            {
                "speaker": "모라라",
                "text": "고마워!"
            },
            {
                "speaker": "모라라",
                "text": "다음 방송 켜면 인사해 줘. 기다릴게."
            },
            {
                "speaker": "player",
                "text": "네. 이번에도 제가 먼저 할게요."
            },
            {
                "speaker": "모라라",
                "text": "좋아. 그럼 또 보자!"
            },
            {
                "speaker": "narration",
                "text": "(공주님이 환하게 웃으며 손을 흔들었다.)"
            },
            {
                "speaker": "narration",
                "text": "(나도 아까 무대 앞에서 그랬던 것처럼 손을 흔들었다.)"
            },
            {
                "speaker": "narration",
                "text": "(일주일 전에는 남의 휴대폰으로 공주님에게 첫 답장을 보냈다.)"
            },
            {
                "speaker": "narration",
                "text": "(다음 방송에선 내 이름으로 인사를 건넬 거다.)"
            },
            {
                "speaker": "narration",
                "text": "(오늘부터 나도 공주님의 새로운 코랄단이니까.)"
            }
        ],
        "true": [
            {
                "speaker": "모라라",
                "text": "움직이지 마세요.",
                "expression": "composed"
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
                "speaker": "narration",
                "text": "(…진짜 체포 엔딩이 있다고?)"
            },
            {
                "speaker": "모라라",
                "text": "아, 표정 봐. 진짜 놀랐어?",
                "expression": "soft"
            },
            {
                "speaker": "모라라",
                "text": "장난이야, 장난. 모라라 공주님 등장!"
            },
            {
                "speaker": "player",
                "text": "…공주님?"
            },
            {
                "speaker": "모라라",
                "text": "응, 나야.",
                "expression": "default"
            },
            {
                "speaker": "모라라",
                "text": "직접 만나서 공주님 소리 들으니까 좀 부끄럽네.",
                "expression": "composed"
            },
            {
                "speaker": "모라라",
                "text": "오, 개복치도 잘 데려왔네?",
                "expression": "default"
            },
            {
                "speaker": "narration",
                "text": "(공주님이 휴대폰에 달린 개복치 키링을 가리켰다.)"
            },
            {
                "speaker": "모라라",
                "text": "역시 내가 아는 단장은 아니구나."
            },
            {
                "speaker": "player",
                "text": "…역시요?"
            },
            {
                "speaker": "player",
                "text": "방금 보낸 메시지 보고 아신 게 아니었어요?"
            },
            {
                "speaker": "모라라",
                "text": "원래 단장 얼굴은 알지. 오래 알고 지냈는데."
            },
            {
                "speaker": "모라라",
                "text": "근데 만나기 전부터 좀 이상하긴 했어."
            },
            {
                "speaker": "player",
                "text": "어느 때부터요?"
            },
            {
                "speaker": "모라라",
                "text": "처음에는 그냥 장난치는 줄 알았지."
            },
            {
                "speaker": "모라라",
                "text": "근데 공주절이 뭔지도 모르고, 말투도 완전히 달라지고."
            },
            {
                "speaker": "모라라",
                "text": "갑자기 급여는 왜 그렇게 많이 물어보는 거야?"
            },
            {
                "speaker": "모라라",
                "text": "아무리 생각해도 이상해서 특별 감사도 했잖아."
            },
            {
                "speaker": "player",
                "text": "그게 진짜 조사였어요?"
            },
            {
                "speaker": "모라라",
                "text": "그럼 내가 괜히 시험 문제까지 준비했겠어?"
            },
            {
                "speaker": "player",
                "text": "…"
            },
            {
                "speaker": "player",
                "text": "그럼 언제 확신하셨어요?"
            },
            {
                "speaker": "모라라",
                "text": "처음 기사단장이 됐을 때 무슨 맹세를 했는지 물어봤던 날."
            },
            {
                "speaker": "모라라",
                "text": "그 말을 나한테 먼저 해준 사람이, 나한테 힌트를 달라잖아.",
                "expression": "composed"
            },
            {
                "speaker": "player",
                "text": "…그때부터 알고도 계속 답장해 주신 거예요?"
            },
            {
                "speaker": "모라라",
                "text": "응. 처음엔 원래 단장한테 무슨 일이 생겼나 싶었지."
            },
            {
                "speaker": "모라라",
                "text": "근데 너랑 얘기하다 보니까 오늘은 또 뭐라고 답할지 궁금하더라."
            },
            {
                "speaker": "모라라",
                "text": "그날 네가 먼저 연락했을 때, 나 진짜 반가웠어.",
                "expression": "soft"
            },
            {
                "speaker": "player",
                "text": "…저도 공주님이랑 얘기하고 싶었어요."
            },
            {
                "speaker": "player",
                "text": "그래도 여기 해변에서 이 휴대폰을 주웠다는 건 처음부터 말씀드렸어야 했는데."
            },
            {
                "speaker": "player",
                "text": "죄송해요."
            },
            {
                "speaker": "모라라",
                "text": "응. 다음에 남의 폰 주우면 바로 돌려주기다?"
            },
            {
                "speaker": "모라라",
                "text": "원래 단장은 오늘 아침에 다른 코랄단 통해서 연락 왔어. 무사하대.",
                "expression": "composed"
            },
            {
                "speaker": "player",
                "text": "아… 다행이다."
            },
            {
                "speaker": "player",
                "text": "그럼 이거, 돌려주실 수 있어요?"
            },
            {
                "speaker": "모라라",
                "text": "응. 내가 전해줄게."
            },
            {
                "speaker": "narration",
                "text": "(개복치 키링이 달린 휴대폰을 공주님에게 건넸다.)"
            },
            {
                "speaker": "narration",
                "text": "(이걸로 일주일간의 기사단장 생활도 끝이구나.)"
            },
            {
                "speaker": "player",
                "text": "내일은 좀 허전하겠네요."
            },
            {
                "speaker": "모라라",
                "text": "왜?"
            },
            {
                "speaker": "player",
                "text": "내일 공주님한테 물어보려고 했거든요."
            },
            {
                "speaker": "player",
                "text": "보고 싶다던 뮤지컬은 잘 보셨는지, 오늘 뭐가 제일 재밌었는지."
            },
            {
                "speaker": "모라라",
                "text": "처음 연락할 땐 무슨 얘기 할지도 생각 못 했다더니."
            },
            {
                "speaker": "모라라",
                "text": "이제 내일 할 얘기까지 정해 뒀어?"
            },
            {
                "speaker": "player",
                "text": "…그러게요."
            },
            {
                "speaker": "모라라",
                "text": "그럼 내일 물어봐. 나도 너한테 얘기하고 싶은데."
            },
            {
                "speaker": "player",
                "text": "기사단장 업무는 이제 끝났잖아요."
            },
            {
                "speaker": "모라라",
                "text": "그게 아쉬운 거면……"
            },
            {
                "speaker": "모라라",
                "text": "앞으로도 내 기사단장 할래?",
                "expression": "default"
            },
            {
                "speaker": "player",
                "text": "…네?"
            },
            {
                "speaker": "player",
                "text": "근데 이미 기사단장이 있잖아요?"
            },
            {
                "speaker": "모라라",
                "text": "기사단장이 꼭 한 명이어야 한다는 법 있어?"
            },
            {
                "speaker": "player",
                "text": "…없나요?"
            },
            {
                "speaker": "모라라",
                "text": "내가 공주잖아. 내가 정하면 되지!"
            },
            {
                "speaker": "player",
                "text": "산호왕국은 입법 절차가 상당히 간소하군요."
            },
            {
                "speaker": "모라라",
                "text": "아, 진짜 말하는 것 봐."
            },
            {
                "speaker": "모라라",
                "text": "나 공주절 멘트 연습할 때 들어준 것도 너고, 백일몽 처음 들려준 것도 너잖아."
            },
            {
                "speaker": "모라라",
                "text": "어제 내가 공주절 하루만 미루자고 했을 때도 옆에서 다 들어줬고."
            },
            {
                "speaker": "player",
                "text": "그건 공주님 마음대로 안 된다고 하셨죠."
            },
            {
                "speaker": "모라라",
                "text": "다 기억하네."
            },
            {
                "speaker": "모라라",
                "text": "나도 너랑 얘기하면서 준비하는 거 좋았어."
            },
            {
                "speaker": "모라라",
                "text": "공주절 끝나고도 그러고 싶어. 너는 어때?"
            },
            {
                "type": "choice",
                "options": [
                    {
                        "text": "기꺼이 공주님의 기사단장이 되겠습니다.",
                        "reply": [
                            {
                                "speaker": "모라라",
                                "text": "오, 벌써 자세가 나왔는데?"
                            },
                            {
                                "speaker": "모라라",
                                "text": "역시 일주일 해본 보람이 있다!"
                            }
                        ]
                    },
                    {
                        "text": "앞으로도 공주님과 함께하고 싶어요.",
                        "reply": [
                            {
                                "speaker": "모라라",
                                "text": "나도 그래."
                            },
                            {
                                "speaker": "모라라",
                                "text": "그럼 내일 꼭 물어봐 줘. 오늘 뭐가 제일 재밌었는지."
                            }
                        ]
                    },
                    {
                        "text": "정규직 전환인가요?",
                        "reply": [
                            {
                                "speaker": "모라라",
                                "text": "그렇죠! 일주일간의 수습 기간을 무사히 마치셨습니다."
                            },
                            {
                                "speaker": "player",
                                "text": "그럼 급여는 어떻게 되나요?"
                            },
                            {
                                "speaker": "모라라",
                                "text": "추후 협의."
                            },
                            {
                                "speaker": "player",
                                "text": "…"
                            },
                            {
                                "speaker": "모라라",
                                "text": "아, 표정 풀어!"
                            }
                        ]
                    }
                ]
            },
            {
                "speaker": "모라라",
                "text": "그럼 지금부터 새로운 기사단장 임명식을 진행하겠습니다."
            },
            {
                "speaker": "모라라",
                "text": "크흠. 산호왕국의 새로운 기사단장……",
                "expression": "composed"
            },
            {
                "speaker": "모라라",
                "text": "아, 잠깐만. 나 네 이름을 모르잖아!"
            },
            {
                "speaker": "player",
                "text": "아."
            },
            {
                "speaker": "모라라",
                "text": "일주일이나 얘기하고 이름을 이제 물어보네."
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
                "type": "name"
            },
            {
                "speaker": "player",
                "text": "제 이름은 {name}입니다."
            },
            {
                "speaker": "모라라",
                "text": "{name}……."
            },
            {
                "speaker": "모라라",
                "text": "아, 그러고 보니까 나 아직 너한테 확답 못 받은 게 하나 있는데."
            },
            {
                "speaker": "player",
                "text": "어떤 거요?"
            },
            {
                "speaker": "모라라",
                "text": "내가 내년 공주절에도 함께할 거냐고 물어봤을 때 뭐라고 했는지 기억나?"
            },
            {
                "speaker": "player",
                "text": "…그럴 수 있으면 좋겠다고 했죠."
            },
            {
                "speaker": "모라라",
                "text": "맞아. 그럼 이번에는 ‘그럴 수 있으면’은 빼고 대답해 봐."
            },
            {
                "speaker": "narration",
                "text": "(공주님이 내 눈을 빤히 바라보며 장난스럽게 웃었다.)"
            },
            {
                "speaker": "모라라",
                "text": "내년에도 내 옆에 있어 줄 거지, {name}?"
            },
            {
                "speaker": "player",
                "text": "…네. 그다음 해에도요."
            },
            {
                "speaker": "모라라",
                "text": "오, 거기까지는 아직 안 물어봤는데?"
            },
            {
                "speaker": "모라라",
                "text": "좋아. 그럼 이참에 맹세도 받아야지?"
            },
            {
                "speaker": "player",
                "text": "맹세요?"
            },
            {
                "speaker": "모라라",
                "text": "응. 원래 단장이 나한테 무슨 맹세를 했는지는 이제 알지?"
            },
            {
                "speaker": "player",
                "text": "무슨 일이 있어도 공주님의 이야기를 끝까지 들어주겠다고요."
            },
            {
                "speaker": "모라라",
                "text": "맞아. 그럼 너는?"
            },
            {
                "speaker": "모라라",
                "text": "나한테 어떤 약속을 해줄 거야?"
            },
            {
                "speaker": "narration",
                "text": "(이번에는 힌트를 달라고 할 필요가 없었다.)"
            },
            {
                "type": "oath"
            },
            {
                "speaker": "player",
                "text": "언제나 공주님의 곁에서 함께 이야기를 써 내려갈 것을 맹세합니다."
            },
            {
                "speaker": "모라라",
                "text": "…오.",
                "expression": "default"
            },
            {
                "speaker": "모라라",
                "text": "내가 해보라고 해놓고, 막상 눈 보고 들으니까 좀 부끄럽네.",
                "expression": "composed"
            },
            {
                "speaker": "player",
                "text": "다시 한번 말씀드릴까요?"
            },
            {
                "speaker": "모라라",
                "text": "아니, 한 번이면 충분해!"
            },
            {
                "speaker": "모라라",
                "text": "…잘 들었어. 기억할게.",
                "expression": "composed"
            },
            {
                "speaker": "모라라",
                "text": "자, 그럼 고개를 숙이시오!"
            },
            {
                "speaker": "narration",
                "text": "(고개를 숙이자 공주님이 자기 티아라를 벗어 내 머리에 살짝 씌워주었다.)"
            },
            {
                "speaker": "모라라",
                "text": "{name}!"
            },
            {
                "speaker": "모라라",
                "text": "당신을 오늘부로 산호왕국의 새로운 코랄기사단장으로 임명합니다!",
                "expression": "soft"
            },
            {
                "speaker": "player",
                "text": "감사합니다, 공주님."
            },
            {
                "speaker": "narration",
                "text": "(고개를 들자 공주님과 눈이 마주쳤다.)"
            },
            {
                "speaker": "narration",
                "text": "(공주님이 내 머리 위의 티아라를 보더니 키득키득 웃었다.)"
            },
            {
                "speaker": "player",
                "text": "그렇게 웃기나요?"
            },
            {
                "speaker": "모라라",
                "text": "아니, 내 티아라 쓰고 그렇게 진지한 얼굴 하고 있으니까…"
            },
            {
                "speaker": "모라라",
                "text": "너도 좀 귀엽다?"
            },
            {
                "speaker": "player",
                "text": "저는 지금 웃으시는 공주님이 더 귀여운데요."
            },
            {
                "speaker": "모라라",
                "text": "…잠깐만. 임명된 지 얼마나 됐다고 벌써 제3조를 어겨?"
            },
            {
                "speaker": "player",
                "text": "놀리는 게 아닌데요."
            },
            {
                "speaker": "모라라",
                "text": "아, 그 말을 또 그렇게 진지하게 해."
            },
            {
                "speaker": "narration",
                "text": "(공주님은 웃으면서 내 머리에 씌워줬던 티아라를 다시 썼다.)"
            },
            {
                "speaker": "모라라",
                "text": "앞으로 잘 부탁해, {name}.",
                "expression": "soft"
            },
            {
                "speaker": "모라라",
                "text": "나의 새로운 기사단장!"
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
            },
            {
                "speaker": "narration",
                "text": "(일주일 전, 우연히 주운 휴대폰에서 시작된 이야기.)"
            },
            {
                "speaker": "narration",
                "text": "(그날은 누군가를 대신해 공주님에게 첫 답장을 보냈다.)"
            },
            {
                "speaker": "narration",
                "text": "(이제는 내 이름으로, 공주님과 함께 그다음을 써 내려갈 차례다.)"
            }
        ]
    },
    "diaries": {
        "1": "1월 3일, 공주님을 만난 지 1일째\n오늘은 해변에서 휴대폰을 주웠다가 얼떨결에 기사단장으로 취직했다.\n산호왕국에 공주님, 달빛을 모으는 티아라라니. 아직도 뭐가 뭔지 모르겠다.\n고용주는 생각보다 귀여운 사람이었다. 물론 귀엽다고 하면 혼나는 모양이다.\n그런데 내 급여는 대체 얼마인 걸까?\n…내일은 꼭 휴대폰 주인을 찾아야지",
        "2": "1월 4일, 공주님을 만난 지 2일째\n오늘은 공주님의 다음 방송에 대해 이야기를 나눴다.\n아무래도 코랄단에게 게임은 공주님의 애교를 보기 위한 수단인 모양이다.\n어쩌다 보니 마인크래프트 건축 업무까지 맡게 되었다.\n휴대폰 주인은 아직 못 찾았는데 업무 범위만 계속 늘어나고 있다.\n…대체 원래 기사단장은 무슨 일을 하고 살았던 걸까?",
        "3": "1월 5일, 공주님을 만난 지 3일째\n오늘은 공주님과 육지에서 하고 싶은 일에 대해 이야기를 나눴다.\n공주님이 직접 찍은 사진도 처음으로 봤다.\n아무래도 공주님은 공주절에 나를 직접 만날 생각인 모양이다.\n…슬슬 휴대폰 주인을 찾는 일이 급해졌다.",
        "4": "1월 6일, 공주님을 만난 지 4일째\n오늘은 산호왕국의 특별 감사를 받았다.\n공주님의 취향부터 방송에 대한 지식까지 시험을 봤다.\n산호왕국에는 변호사가 없으며, 조사관과 판사도 모두 공주님이다.\n재판 결과는 아직 발표되지 않았다.\n…일단 공주님의 방송부터 열심히 봐야겠다.",
        "5": "1월 7일, 공주님을 만난 지 5일째\n오늘은 코랄기사단이 처음 만들어졌을 때의 이야기를 들었다.\n그리고 코랄기사단장의 의무에 새로운 조항이 추가되었다.\n이제는 딱히 용건이 없어도 먼저 연락해도 된다고 한다.\n가만히 있어도 업무가 늘어나는 신기한 직장이다.\n…그런데 막상 내가 먼저 연락하려니 무슨 말을 해야 할지 모르겠다.",
        "6": "1월 8일, 공주님을 만난 지 6일째\n오늘은 처음으로 내가 공주님에게 연락했다.\n그리고 공주님이 준비한 노래를 들었다.\n누군가를 그리워하고, 그 사람의 대답을 기다리는 노래였다.\n그러고 보니 나도 어느새 공주님의 답장을 기다리는 게 익숙해졌다.\n처음에는 우연히 시작한 대화였는데.\n…이 이야기가 조금 더 오래 이어졌으면 좋겠다.",
        "7": "1월 9일, 공주님을 만난 지 7일째\n내일이면 드디어 공주님을 만난다.\n처음에는 휴대폰 주인을 찾는 것만 생각했는데,\n어느새 공주님을 만나기 위해 입을 옷까지 고민하고 있다.\n진짜 기사단장이 아니라는 걸 알면 실망하실지도 모르겠다.\n그래도 내일은 꼭 이야기해야지.\n일주일 동안 정말 즐거웠다고.\n…부디 체포되지만 않았으면 좋겠다.",
        "8": ""
    },
    "memo": [
        "제1조. 공주님의 연락에 정성껏 답장할 것",
        "제2조. 공주님의 방송에 성실히 출석할 것",
        "제3조. 공주님이 귀엽다는 이유로 너무 놀리지 말 것",
        "제4조. 공주님께서 곤경에 처하시면 누구보다 먼저 달려갈 것",
        "제5조. 공주님과 함께하는 모든 순간을 소중히 간직할 것",
        "※ 제3조 위반 사례가 지나치게 많음",
        "※ 기사단장의 급여는 추후 협의"
    ],
    "thoughts": [
        "해변에서 주운 휴대폰의 화면을 켜자 메모장이 열려 있었다.",
        "코랄기사단장? 공주님? 무슨 설정집이라도 되는 건가?",
        "이 휴대폰 주인은 대체 뭐 하는 사람인 거지?"
    ]
};
