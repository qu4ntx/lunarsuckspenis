// Updated Chapter 11-12 Questions - Based on README_Korean_Ch11-12.md
// This file contains the complete updated questions for chapters 11-12

const chapter11_12_updated = [
    {
        id: "test-11-12-1",
        title: "Emotions & Plans - Practice Test 1",
        chapters: [11, 12],
        questions: [
            // X, O - Correctness (Grammar-focused)
            {
                type: "correctness",
                question: "비행기를 놓칠 뻔했어요.",
                correct: true,
                explanation: "Correct use of V-(으)ㄹ 뻔하다 (almost missed but didn't)"
            },
            {
                type: "correctness",
                question: "7시간 등산했으니까 피곤하겠어요.",
                correct: true,
                explanation: "Correct use of A/V-겠- for inference/assumption"
            },
            {
                type: "correctness",
                question: "민지가 손을 다쳐서 아파해요.",
                correct: true,
                explanation: "Correct use of A-아/어하다 for 3rd person feelings"
            },
            {
                type: "correctness",
                question: "학생이라서 바빠요.",
                correct: true,
                explanation: "Correct use of N(이)라서 (because it's N)"
            },
            {
                type: "correctness",
                question: "태권도 할 줄 알아요.",
                correct: true,
                explanation: "Correct use of V-(으)ㄹ 줄 알다 (know how to)"
            },
            {
                type: "correctness",
                question: "지금 공부하는 중이에요.",
                correct: true,
                explanation: "Correct use of V-는 중이다 (in the middle of)"
            },
            {
                type: "correctness",
                question: "같이 영화 보러 가기로 했어요.",
                correct: true,
                explanation: "Correct use of V-기로 하다 (made a firm decision)"
            },
            {
                type: "correctness",
                question: "주말에 집에서 쉴까 해요.",
                correct: true,
                explanation: "Correct use of V-(으)ㄹ까 하다 (considering)"
            },

            // Synonyms
            {
                type: "synonym",
                question: "아파하다",
                options: ["고통스러워하다", "아프다", "다치다", "건강하다"],
                answer: 0,
                explanation: "아파하다 (someone else is in pain) = 고통스러워하다"
            },
            {
                type: "synonym",
                question: "좋아하다",
                options: ["즐겨하다", "싫어하다", "좋다", "재미있다"],
                answer: 0,
                explanation: "좋아하다 = 즐겨하다 (to like/enjoy)"
            },
            {
                type: "synonym",
                question: "부러워하다",
                options: ["질투하다", "부럽다", "행복하다", "기쁘다"],
                answer: 0,
                explanation: "부러워하다 = 질투하다 (to be envious)"
            },
            {
                type: "synonym",
                question: "요리하다",
                options: ["음식을 만들다", "먹다", "사다", "주문하다"],
                answer: 0,
                explanation: "요리하다 = 음식을 만들다 (to cook)"
            },
            {
                type: "synonym",
                question: "계획을 세우다",
                options: ["계획을 만들다", "계획을 바꾸다", "계획을 취소하다", "계획을 지키다"],
                answer: 0,
                explanation: "계획을 세우다 = 계획을 만들다 (to make plans)"
            },

            // Antonyms
            {
                type: "antonym",
                question: "아파하다",
                options: ["기뻐하다", "좋아하다", "슬퍼하다", "재미있어하다"],
                answer: 0,
                explanation: "아파하다 (in pain) ↔ 기뻐하다 (happy)"
            },
            {
                type: "antonym",
                question: "좋아하다",
                options: ["싫어하다", "사랑하다", "즐기다", "기쁘다"],
                answer: 0,
                explanation: "좋아하다 (like) ↔ 싫어하다 (dislike)"
            },
            {
                type: "antonym",
                question: "V-기로 하다",
                options: ["V-기를 취소하다", "V-기를 바꾸다", "V-기를 준비하다", "V-기를 생각하다"],
                answer: 0,
                explanation: "기로 하다 (decide to do) ↔ 기를 취소하다 (cancel decision)"
            },
            {
                type: "antonym",
                question: "울다",
                options: ["웃다", "슬프다", "기쁘다", "싸우다"],
                answer: 0,
                explanation: "울다 (cry) ↔ 웃다 (laugh)"
            },
            {
                type: "antonym",
                question: "할 줄 알다",
                options: ["할 줄 모르다", "할 수 있다", "하고 싶다", "해야 하다"],
                answer: 0,
                explanation: "할 줄 알다 (know how to) ↔ 할 줄 모르다 (don't know how to)"
            },

            // Fill in the blank (Grammar-focused)
            {
                type: "fill",
                sentence: "비행기를 놓칠 _____ 다행히 제시간에 도착했어요.",
                options: ["뻔했지만", "것 같지만", "겠지만", "거지만"],
                answer: 0,
                grammar: "V-(으)ㄹ 뻔하다",
                explanation: "V-(으)ㄹ 뻔하다 means 'almost happened (but didn't)'"
            },
            {
                type: "fill",
                sentence: "7시간 동안 등산을 했으니까 힘들_____ 네요.",
                options: ["겠", "을 것 같", "은 것 같", "는 것 같"],
                answer: 0,
                grammar: "A/V-겠-",
                explanation: "-겠- expresses speaker's inference/assumption"
            },
            {
                type: "fill",
                sentence: "제 친구가 시험에 떨어져서 많이 _____.",
                options: ["슬퍼해요", "슬퍼요", "슬프다", "슬픈"],
                answer: 0,
                grammar: "A-아/어하다",
                explanation: "Use A-아/어하다 for describing OTHER people's feelings"
            },
            {
                type: "fill",
                sentence: "오늘은 시험_____ 못 가요.",
                options: ["이라서", "라서", "이니까", "니까"],
                answer: 0,
                grammar: "N(이)라서",
                explanation: "시험 ends in consonant, use 이라서"
            },
            {
                type: "fill",
                sentence: "저는 태권도 _____ 알아요.",
                options: ["할 줄", "할 수", "하려고", "하는 것을"],
                answer: 0,
                grammar: "V-(으)ㄹ 줄 알다",
                explanation: "V-(으)ㄹ 줄 알다 means 'know how to do'"
            },
            {
                type: "fill",
                sentence: "지금 점심을 먹는 _____.",
                options: ["중이에요", "것이에요", "거예요", "게예요"],
                answer: 0,
                grammar: "V-는 중이다",
                explanation: "V-는 중이다 means 'in the middle of doing'"
            },
            {
                type: "fill",
                sentence: "방학 때 여행 _____ 했어요.",
                options: ["가기로", "갈까", "가려고", "가는 중"],
                answer: 0,
                grammar: "V-기로 하다",
                explanation: "V-기로 하다 expresses a firm decision/plan"
            },
            {
                type: "fill",
                sentence: "주말에 영화 _____ 해요.",
                options: ["볼까", "보기로", "보려고", "보는 중"],
                answer: 0,
                grammar: "V-(으)ㄹ까 하다",
                explanation: "V-(으)ㄹ까 하다 means 'I'm thinking of/considering'"
            },
            {
                type: "fill",
                sentence: "늦지 _____ 일찍 출발했어요.",
                options: ["마", "말자", "말아", "마세요"],
                answer: 0,
                grammar: "V-지 마",
                explanation: "V-지 마 is the casual negative command form"
            },

            // Error correction
            {
                type: "error",
                sentence: "약속에 늦는 뻔했어요.",
                options: [
                    "약속에 늦을 뻔했어요",
                    "약속에 늦었어요",
                    "약속에 늦겠어요",
                    "No error"
                ],
                answer: 0,
                explanation: "V-(으)ㄹ 뻔하다 requires -(으)ㄹ form, not -는 form"
            },
            {
                type: "error",
                sentence: "제 동생이 시험에 합격해서 기뻐요.",
                options: [
                    "제 동생이 시험에 합격해서 기뻐해요",
                    "제 동생이 시험에 합격했어요",
                    "제 동생이 시험에 합격해요",
                    "No error"
                ],
                answer: 0,
                explanation: "When describing OTHER people's feelings, use A-아/어하다. Should be: 기뻐해요"
            },
            {
                type: "error",
                sentence: "학생이니까 바빠요.",
                options: [
                    "학생이라서 바빠요",
                    "학생이어서 바빠요",
                    "학생으로서 바빠요",
                    "No error"
                ],
                answer: 3,
                explanation: "No error - both N(이)라서 and N(이)니까 can express reason"
            },
            {
                type: "error",
                sentence: "저는 태권도를 할 줄 알아요.",
                options: [
                    "저는 태권도 할 줄 알아요",
                    "저는 태권도를 할 수 있어요",
                    "저는 태권도를 합니다",
                    "No error"
                ],
                answer: 3,
                explanation: "No error - both with and without 를 are acceptable"
            },
            {
                type: "error",
                sentence: "지금 공부하고 있는 중이에요.",
                options: [
                    "지금 공부하는 중이에요",
                    "지금 공부하고 있어요",
                    "지금 공부해요",
                    "No error"
                ],
                answer: 0,
                explanation: "V-는 중이다 already means 'in progress', -고 있는 is redundant"
            },

            // Conversations
            {
                type: "conversation",
                context: "A: 어제 비행기 탔어요? 시간 맞았어요?",
                options: [
                    "B: 네, 그런데 놓칠 뻔했어요!",
                    "B: 아니요, 늦어서 못 탔어요.",
                    "B: 네, 제시간에 도착했어요.",
                    "All are appropriate"
                ],
                answer: 3,
                explanation: "All are contextually appropriate responses about catching a flight"
            },
            {
                type: "conversation",
                context: "A: 친구가 시험에 떨어졌대요.",
                options: [
                    "B: 정말요? 많이 슬퍼하겠네요.",
                    "B: 아이고, 많이 슬프겠어요.",
                    "B: 정말 안타까워요.",
                    "All are appropriate"
                ],
                answer: 0,
                explanation: "A uses -아/어하다 + -겠- correctly for inferring friend's feelings. B and C are also appropriate but A is most grammatically aligned"
            },
            {
                type: "conversation",
                context: "A: 한국어 할 줄 알아요?",
                options: [
                    "B: 네, 조금 할 줄 알아요.",
                    "B: 아니요, 할 줄 몰라요.",
                    "B: 지금 배우는 중이에요.",
                    "All are appropriate"
                ],
                answer: 3,
                explanation: "All appropriately answer the ability question"
            },
            {
                type: "conversation",
                context: "A: 주말에 뭐 할 거예요?",
                options: [
                    "B: 영화 볼까 해요.",
                    "B: 여행 가기로 했어요.",
                    "B: 아직 모르겠어요.",
                    "All are appropriate"
                ],
                answer: 3,
                explanation: "All appropriately express weekend plans or uncertainty"
            }
        ]
    },
    {
        id: "test-11-12-2",
        title: "Emotions & Plans - Practice Test 2 (Elevated)",
        chapters: [11, 12],
        questions: [
            // Advanced Correctness
            {
                type: "correctness",
                question: "길이 막혀서 약속 시간에 늦을 뻔했는데 다행히 제시간에 도착했어요.",
                correct: true,
                explanation: "Correct complex use of V-(으)ㄹ 뻔했는데 with context"
            },
            {
                type: "correctness",
                question: "어제 친구가 다쳐서 아파했어요.",
                correct: true,
                explanation: "Correct use of A-아/어하다 for 3rd person's pain"
            },
            {
                type: "correctness",
                question: "회사원이라서 바쁜 편이에요.",
                correct: true,
                explanation: "Correct combination of N(이)라서 + A-(으)ㄴ 편이다"
            },
            {
                type: "correctness",
                question: "컴퓨터 고칠 줄 알아요?",
                correct: true,
                explanation: "Correct interrogative use of V-(으)ㄹ 줄 알다"
            },
            {
                type: "correctness",
                question: "수업 중인데 전화하지 마.",
                correct: true,
                explanation: "Correct use of N 중이다 + V-지 마 (casual command)"
            },
            {
                type: "correctness",
                question: "내년부터 한국어 공부를 하기로 했어요.",
                correct: true,
                explanation: "Correct V-기로 하다 with time expression"
            },
            {
                type: "correctness",
                question: "다음 주에 이사할까 하는데 어때요?",
                correct: true,
                explanation: "Correct V-(으)ㄹ까 하다 in question context"
            },
            {
                type: "correctness",
                question: "친구의 생일을 잊어버릴 뻔했는데 SNS 보고 알았어요.",
                correct: true,
                explanation: "Correct V-(으)ㄹ 뻔했는데 with reasoning"
            },

            // Advanced Fill in the blank
            {
                type: "fill",
                sentence: "친구가 그 영화를 보고 많이 _____.",
                options: ["재미있어했어요", "재미있었어요", "재미있는 것 같았어요", "재미있다고 했어요"],
                answer: 0,
                grammar: "A-아/어하다",
                explanation: "Use A-아/어하다 for describing someone else's feeling after an experience"
            },
            {
                type: "fill",
                sentence: "이 음식 맵지 않아서 외국인들도 잘 _____.",
                options: ["먹겠네요", "먹을 것 같아요", "먹어요", "먹었어요"],
                answer: 0,
                grammar: "A/V-겠-",
                explanation: "-겠네요 expresses inference/assumption based on observation"
            },
            {
                type: "fill",
                sentence: "어디 가? (casual) → _____ (polite question)",
                options: ["어디 가요?", "어디 가니?", "어디 가냐?", "어디 가세요?"],
                answer: 0,
                grammar: "반말 vs 해요체",
                explanation: "가? → 가요? (casual to polite casual)"
            },
            {
                type: "fill",
                sentence: "친구들이 카린을 많이 _____.",
                options: ["부러워해요", "부러워요", "부럽다", "부러워합니다"],
                answer: 0,
                grammar: "A-아/어하다",
                explanation: "부럽다 (to be envious) → 부러워하다 for 3rd person"
            },
            {
                type: "fill",
                sentence: "오늘 시험_____ 일찍 왔어요.",
                options: ["이라서", "라서", "이니까", "이어서"],
                answer: 0,
                grammar: "N(이)라서",
                explanation: "시험 ends in ㅁ (consonant), use 이라서"
            },
            {
                type: "fill",
                sentence: "태권도 할 줄 _____?",
                options: ["알아요", "있어요", "해요", "봐요"],
                answer: 0,
                grammar: "V-(으)ㄹ 줄 알다/모르다",
                explanation: "V-(으)ㄹ 줄 알다 means 'know how to do'"
            },
            {
                type: "fill",
                sentence: "지금 회의 _____ 나중에 전화할게요.",
                options: ["중이라서", "중이니까", "중에", "때문에"],
                answer: 0,
                grammar: "N 중이다 + (이)라서",
                explanation: "회의 중 (in a meeting) + 이라서 (because)"
            },
            {
                type: "fill",
                sentence: "방학 때 봉사활동을 _____ 했어요.",
                options: ["하기로", "할까", "하려고", "하는 중"],
                answer: 0,
                grammar: "V-기로 하다",
                explanation: "V-기로 하다 expresses a firm decision"
            },
            {
                type: "fill",
                sentence: "오늘은 집에서 _____ 하는데 같이 갈래요?",
                options: ["쉴까", "쉬기로", "쉬려고", "쉬는"],
                answer: 0,
                grammar: "V-(으)ㄹ까 하다",
                explanation: "V-(으)ㄹ까 하다 expresses soft consideration"
            },
            {
                type: "fill",
                sentence: "싸우지 _____ 친하게 지내자.",
                options: ["말자", "마", "말고", "말아요"],
                answer: 0,
                grammar: "V-지 말자",
                explanation: "V-지 말자 means 'let's not do'"
            },

            // Advanced Error correction
            {
                type: "error",
                sentence: "비행기를 놓치는 뻔했어요.",
                options: [
                    "비행기를 놓칠 뻔했어요",
                    "비행기를 놓쳤어요",
                    "비행기를 놓칠까 봐요",
                    "No error"
                ],
                answer: 0,
                explanation: "V-(으)ㄹ 뻔하다 requires future-form -(으)ㄹ, not present -는"
            },
            {
                type: "error",
                sentence: "친구가 피곤한 것 같아요.",
                options: [
                    "친구가 피곤해하는 것 같아요",
                    "친구가 피곤하겠어요",
                    "친구가 피곤해 보여요",
                    "No error"
                ],
                answer: 3,
                explanation: "No error - 것 같아요 can be used to express observation about others"
            },
            {
                type: "error",
                sentence: "오늘은 주말라서 쉬어요.",
                options: [
                    "오늘은 주말이라서 쉬어요",
                    "오늘은 주말이니까 쉬어요",
                    "오늘은 주말이어서 쉬어요",
                    "No error"
                ],
                answer: 0,
                explanation: "주말 ends in ㄹ (consonant), must use 이라서, not 라서"
            },
            {
                type: "error",
                sentence: "저는 스케이트보드 타는 줄 알아요.",
                options: [
                    "저는 스케이트보드 탈 줄 알아요",
                    "저는 스케이트보드 타는 것을 알아요",
                    "저는 스케이트보드를 탈 수 있어요",
                    "No error"
                ],
                answer: 0,
                explanation: "V-(으)ㄹ 줄 알다 uses future form -(으)ㄹ, not present -는"
            },
            {
                type: "error",
                sentence: "지금 밥을 먹고 있는 중이에요.",
                options: [
                    "지금 밥을 먹는 중이에요",
                    "지금 밥을 먹고 있어요",
                    "지금 식사 중이에요",
                    "No error"
                ],
                answer: 0,
                explanation: "V-는 중이다 already indicates ongoing action, -고 있는 is redundant"
            },
            {
                type: "error",
                sentence: "저는 운동을 하겠어요.",
                options: [
                    "저는 운동을 할 거예요",
                    "저는 운동을 해요",
                    "저는 운동을 하고 있어요",
                    "No error"
                ],
                answer: 3,
                explanation: "No error - -겠어요 can express speaker's intention/will"
            },

            // Advanced Conversations
            {
                type: "conversation",
                context: "A: 어제 7시간 동안 등산했대요.",
                options: [
                    "B: 와, 힘들었겠네요!",
                    "B: 정말요? 재미있었어요?",
                    "B: 7시간이나요? 대단해요!",
                    "All are appropriate"
                ],
                answer: 0,
                explanation: "A uses -겠- for inference about tiredness, most directly responding to the context"
            },
            {
                type: "conversation",
                context: "A: 친구가 시험에 합격해서 어떻대요?",
                options: [
                    "B: 많이 기뻐했어요.",
                    "B: 많이 기뻐해요.",
                    "B: 많이 기쁘대요.",
                    "B: Options A and B"
                ],
                answer: 3,
                explanation: "Both A (past) and B (present) use A-아/어하다 correctly for 3rd person emotion"
            },
            {
                type: "conversation",
                context: "A: 퇴근하고 뭐 할 거예요?",
                options: [
                    "B: 집에서 쉴까 해요.",
                    "B: 운동하기로 했어요.",
                    "B: 아직 모르겠어요.",
                    "All are appropriate"
                ],
                answer: 3,
                explanation: "All are appropriate ways to express plans or uncertainty"
            },
            {
                type: "conversation",
                context: "A: 피아노 칠 줄 알아요?",
                options: [
                    "B: 네, 조금 칠 줄 알아요.",
                    "B: 아니요, 전혀 칠 줄 몰라요.",
                    "B: 네, 배우는 중이에요.",
                    "All are appropriate"
                ],
                answer: 3,
                explanation: "All appropriately respond to the ability question"
            },

            // Additional questions
            {
                type: "correctness",
                question: "다음 주말에 놀이공원에 갈 거예요. → 재미있겠네요!",
                correct: true,
                explanation: "Correct use of -겠네요 for inference about future fun"
            },
            {
                type: "correctness",
                question: "반 친구들이 선생님을 좋아해요.",
                correct: true,
                explanation: "Correct use of 좋아하다 (already in A-아/어하다 form)"
            },
            {
                type: "fill",
                sentence: "비행기를 _____ 공항에 일찍 갔어요.",
                options: ["놓칠까 봐", "놓칠 뻔해서", "놓쳐서", "놓치니까"],
                answer: 0,
                grammar: "V-(으)ㄹ까 봐",
                explanation: "V-(으)ㄹ까 봐 expresses worry/fear of something happening"
            },
            {
                type: "fill",
                sentence: "저 사람이 누구_____ (who is that person - casual question)",
                options: ["야", "니", "냐", "예요"],
                answer: 2,
                grammar: "A/V-냐",
                explanation: "누구냐? is the casual question form"
            },
            {
                type: "error",
                sentence: "내일 시험인데 공부하지 마.",
                options: [
                    "내일 시험인데 공부해.",
                    "내일 시험인데 공부하자.",
                    "내일 시험인데 공부하세요.",
                    "No error"
                ],
                answer: 3,
                explanation: "No error - the speaker might be sarcastically telling someone not to study"
            }
        ]
    },
    {
        id: "test-11-12-3",
        title: "Emotions & Plans - Practice Test 3 (Challenge)",
        chapters: [11, 12],
        questions: [
            // Challenge-level correctness
            {
                type: "correctness",
                question: "친구의 생일을 깜빡 잊어버릴 뻔했는데 다른 친구의 SNS를 보고 알았어요.",
                correct: true,
                explanation: "Correct complex sentence with V-(으)ㄹ 뻔했는데 + contextual resolution"
            },
            {
                type: "correctness",
                question: "제 동생이 경시대회에서 1등을 해서 부모님이 많이 기뻐하셨어요.",
                correct: true,
                explanation: "Correct use of A-아/어하다 (기뻐하다) for parents' emotion"
            },
            {
                type: "correctness",
                question: "한국 사람이라서 김치를 잘 먹겠어요.",
                correct: false,
                explanation: "Mixing N(이)라서 (fact) with -겠- (inference) is awkward. Better: 한국 사람이라서 김치를 잘 먹어요 OR 한국 사람이니까 김치를 잘 먹겠네요"
            },
            {
                type: "correctness",
                question: "저는 요리할 줄 알지만 잘하지는 못해요.",
                correct: true,
                explanation: "Correct: V-(으)ㄹ 줄 알다 (know how) ≠ ability to do well"
            },
            {
                type: "correctness",
                question: "지금 운동하는 중이니까 나중에 전화할게요.",
                correct: true,
                explanation: "Correct combination of V-는 중이다 + (이)니까"
            },
            {
                type: "correctness",
                question: "담배 피우지 마. 건강에 안 좋아.",
                correct: true,
                explanation: "Correct casual negative command V-지 마 with reasoning"
            },
            {
                type: "correctness",
                question: "다음 학기부터 아르바이트를 하기로 결심했어요.",
                correct: true,
                explanation: "Correct V-기로 하다 + 결심하다 (redundant but acceptable for emphasis)"
            },
            {
                type: "correctness",
                question: "이번 여름에 제주도에 갈까 하는데 같이 갈래요?",
                correct: true,
                explanation: "Correct V-(으)ㄹ까 하다 with invitation"
            },

            // Challenge fill-in-the-blank
            {
                type: "fill",
                sentence: "비가 올 _____서 우산을 가져갔는데 안 왔어요.",
                options: ["뻔해", "것 같아", "까 봐", "거라"],
                answer: 1,
                grammar: "V-(으)ㄹ 것 같아서",
                explanation: "Thought it would rain (but it didn't) - V-(으)ㄹ 것 같아서"
            },
            {
                type: "fill",
                sentence: "아이가 선물을 받고 너무 _____.",
                options: ["좋아했어요", "좋았어요", "좋아해요", "좋은 것 같아요"],
                answer: 0,
                grammar: "A-아/어하다 (past)",
                explanation: "Child's happiness (3rd person, past): 좋아했어요"
            },
            {
                type: "fill",
                sentence: "오늘 _____ 회사에 못 갔어요.",
                options: ["아파서", "아프라서", "아픈이라서", "아프기라서"],
                answer: 0,
                grammar: "Adjective + 아/어서 vs N(이)라서",
                explanation: "아프다 (adjective) uses -아서, not N(이)라서"
            },
            {
                type: "fill",
                sentence: "저는 컴퓨터를 _____ 난 고칠 줄 모르겠어요.",
                options: ["쓸 줄은 아는데", "쓸 줄 알고", "쓰는데", "쓸 수 있는데"],
                answer: 0,
                grammar: "V-(으)ㄹ 줄은 알다",
                explanation: "V-(으)ㄹ 줄은 알다 emphasizes contrast with -는데"
            },
            {
                type: "fill",
                sentence: "A: 뭐 해? B: 지금 숙제하는 _____.",
                options: ["중이야", "거야", "중", "것"],
                answer: 0,
                grammar: "V-는 중이다 (반말)",
                explanation: "Casual form of V-는 중이다: 중이야"
            },
            {
                type: "fill",
                sentence: "울지 _____. 다 잘 될 거야.",
                options: ["말자", "마", "말아", "마세요"],
                answer: 1,
                grammar: "V-지 마 (casual)",
                explanation: "V-지 마 is casual command 'don't do'. 말자 = 'let's not'"
            },
            {
                type: "fill",
                sentence: "이번 주말에 등산_____ 했는데 비가 올 것 같아서 취소했어요.",
                options: ["하기로", "할까", "하려고", "하는 중"],
                answer: 0,
                grammar: "V-기로 하다 (past decision)",
                explanation: "Had decided/planned (V-기로 했다) but canceled"
            },
            {
                type: "fill",
                sentence: "다음 달에 새 핸드폰을 _____ 하는데 추천해 줄 수 있어요?",
                options: ["살까", "사기로", "사려고", "사는"],
                answer: 0,
                grammar: "V-(으)ㄹ까 하다",
                explanation: "Considering buying (soft plan): V-(으)ㄹ까 하다"
            },
            {
                type: "fill",
                sentence: "차 사고가 _____ 조심히 운전했어요.",
                options: ["날 뻔해서", "나서", "날까 봐", "나니까"],
                answer: 2,
                grammar: "V-(으)ㄹ까 봐",
                explanation: "Fear of accident happening: V-(으)ㄹ까 봐 (afraid that)"
            },

            // Challenge error correction
            {
                type: "error",
                sentence: "저는 요리하는 줄 알아요.",
                options: [
                    "저는 요리할 줄 알아요",
                    "저는 요리하는 것을 알아요",
                    "저는 요리할 수 있어요",
                    "No error"
                ],
                answer: 0,
                explanation: "V-(으)ㄹ 줄 알다 must use -(으)ㄹ form, not -는 form"
            },
            {
                type: "error",
                sentence: "친구가 그 영화 보고 무서웠어요.",
                options: [
                    "친구가 그 영화 보고 무서워했어요",
                    "친구가 그 영화 보고 무서웠대요",
                    "친구가 그 영화가 무서웠대요",
                    "No error"
                ],
                answer: 0,
                explanation: "Describing friend's fear needs A-아/어하다: 무서워했어요"
            },
            {
                type: "error",
                sentence: "내일은 일요일라서 안 가요.",
                options: [
                    "내일은 일요일이라서 안 가요",
                    "내일은 일요일이니까 안 가요",
                    "내일은 일요일이어서 안 가요",
                    "No error"
                ],
                answer: 0,
                explanation: "일요일 ends in ㄹ (consonant), must use 이라서"
            },
            {
                type: "error",
                sentence: "지금 회의하고 있는 중이에요.",
                options: [
                    "지금 회의하는 중이에요",
                    "지금 회의 중이에요",
                    "지금 회의하고 있어요",
                    "No error"
                ],
                answer: 0,
                explanation: "V-는 중이다 already indicates ongoing action, don't add -고 있는"
            },
            {
                type: "error",
                sentence: "친구가 새로 산 가방을 보고 정말 부러워요.",
                options: [
                    "친구가 새로 산 가방을 보고 정말 부러워해요",
                    "친구의 새로 산 가방이 정말 부러워요",
                    "친구가 새로 산 가방이 부럽다고 해요",
                    "No error"
                ],
                answer: 3,
                explanation: "No error - 부럽다 can be used in 1st person here (I'm envious)"
            },

            // Challenge conversations
            {
                type: "conversation",
                context: "A: 어제 밤새 공부했대요.",
                options: [
                    "B: 와, 정말 피곤하겠네요!",
                    "B: 시험 잘 봤을 것 같아요.",
                    "B: 오늘 많이 피곤해하겠어요.",
                    "B: Options A and B"
                ],
                answer: 3,
                explanation: "A uses -겠- for inference. B is also valid. C incorrectly mixes -아/어하다 with -겠-"
            },
            {
                type: "conversation",
                context: "A: 요리할 줄 알아요?",
                options: [
                    "B: 네, 간단한 요리는 할 줄 알아요.",
                    "B: 아니요, 전혀 할 줄 몰라요.",
                    "B: 배우는 중이에요.",
                    "All are appropriate"
                ],
                answer: 3,
                explanation: "All appropriately respond to the ability question"
            },
            {
                type: "conversation",
                context: "A: 이번 주말에 뭐 할 거예요?",
                options: [
                    "B: 친구 만나기로 했어요.",
                    "B: 집에서 쉴까 해요.",
                    "B: 아직 계획 안 세웠어요.",
                    "All are appropriate"
                ],
                answer: 3,
                explanation: "All express plans appropriately: firm decision (A), consideration (B), no plan (C)"
            },
            {
                type: "conversation",
                context: "A: 내일 시험인데 같이 공부할래?",
                options: [
                    "B: 좋아! 같이 하자.",
                    "B: 미안, 오늘은 바빠. 내일은 안 돼?",
                    "B: 응, 그런데 늦지 마.",
                    "All are appropriate"
                ],
                answer: 3,
                explanation: "All are appropriate casual (반말) responses to suggestion"
            },

            // Additional challenge
            {
                type: "correctness",
                question: "시험이 어려울 뻔했는데 생각보다 쉬웠어요.",
                correct: false,
                explanation: "시험 difficulty is not something that 'almost happened'. Better: 시험이 어려울 것 같았는데"
            },
            {
                type: "correctness",
                question: "이 음식 맵지 않아서 어린이들도 잘 먹겠네요.",
                correct: true,
                explanation: "Correct inference (-겠-) based on observed fact (not spicy)"
            },
            {
                type: "fill",
                sentence: "A: 어디 가니? B: 학교 _____ (where I'm going - casual response using memo style)",
                options: ["감", "가", "가는 중", "갈 거야"],
                answer: 0,
                grammar: "A/V-(으)ㅁ",
                explanation: "Memo/notice style: 가다 → 감"
            },
            {
                type: "error",
                sentence: "다음 달에 이사할 거기로 했어요.",
                options: [
                    "다음 달에 이사하기로 했어요",
                    "다음 달에 이사할 거예요",
                    "다음 달에 이사할까 해요",
                    "No error"
                ],
                answer: 0,
                explanation: "V-기로 하다, not V-(으)ㄹ 거기로 하다. Drop 거"
            },
            {
                type: "conversation",
                context: "A: 너무 피곤해 보이는데 괜찮아?",
                options: [
                    "B: 아니, 밤새 일해서 너무 피곤해.",
                    "B: 피곤한 것 같아.",
                    "B: 오늘 일찍 집에 가서 쉴 거야.",
                    "B: Options A and C"
                ],
                answer: 3,
                explanation: "A directly confirms tiredness. C plans to rest. B uses 것 같다 for self (awkward)"
            }
        ]
    }
];

export default chapter11_12_updated;
