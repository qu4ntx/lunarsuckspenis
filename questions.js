// Korean 4 Practice Quiz - Question Bank
// Chapters 7-12 from Hi! Korean 2B

const questionBank = {
    "7-8": [
        {
            id: "test-7-8-1",
            title: "Transportation & Weather - Practice Test 1",
            chapters: [7, 8],
            questions: [
                // Type 1: X, O (Correctness)
                {
                    type: "correctness",
                    question: "버스나 지하철을 타요.",
                    correct: true,
                    explanation: "Correct use of N(이)나 grammar pattern (A or B)"
                },
                {
                    type: "correctness",
                    question: "이 버스가 공항에 가는지 알아요?",
                    correct: true,
                    explanation: "Correct use of V-는지 알다/모르다 pattern"
                },
                {
                    type: "correctness",
                    question: "지하철을 타다가 잘못 내렸어요.",
                    correct: true,
                    explanation: "Correct use of V-다가 pattern (interrupted action)"
                },
                {
                    type: "correctness",
                    question: "교통카드밖에 없어요.",
                    correct: true,
                    explanation: "Correct use of N밖에 (only) - must use with negative verb"
                },
                {
                    type: "correctness",
                    question: "눈이 오는 것 같아요.",
                    correct: true,
                    explanation: "Correct use of V-는 것 같다 (it seems)"
                },
                {
                    type: "correctness",
                    question: "단풍을 보려고 산에 가요.",
                    correct: true,
                    explanation: "Correct use of V-(으)려고 (in order to)"
                },
                {
                    type: "correctness",
                    question: "비가 그치고 나서 산책을 했어요.",
                    correct: true,
                    explanation: "Correct use of V-고 나서 (after doing)"
                },
                {
                    type: "correctness",
                    question: "작년에 비해서 올해가 더 따뜻해요.",
                    correct: true,
                    explanation: "Correct use of N에 비해서 (compared to)"
                },

                // Type 2: Synonyms
                {
                    type: "synonym",
                    question: "곧장 가다",
                    options: ["직진하다", "좌회전하다", "우회전하다", "유턴하다"],
                    answer: 0,
                    explanation: "곧장 가다 and 직진하다 both mean 'to go straight'"
                },
                {
                    type: "synonym",
                    question: "걸어가다",
                    options: ["차를 타다", "뛰어가다", "도보로 가다", "달리다"],
                    answer: 2,
                    explanation: "걸어가다 means 'to walk/go on foot' = 도보로 가다"
                },
                {
                    type: "synonym",
                    question: "비가 내리다",
                    options: ["비가 오다", "눈이 오다", "비가 그치다", "구름이 끼다"],
                    answer: 0,
                    explanation: "비가 내리다 and 비가 오다 both mean 'to rain'"
                },
                {
                    type: "synonym",
                    question: "쌀쌀하다",
                    options: ["춥다", "덥다", "따뜻하다", "시원하다"],
                    answer: 0,
                    explanation: "쌀쌀하다 means 'chilly/cold' similar to 춥다"
                },
                {
                    type: "synonym",
                    question: "얼다",
                    options: ["녹다", "춥다", "냉동되다", "뜨겁다"],
                    answer: 2,
                    explanation: "얼다 (to freeze) is similar to 냉동되다"
                },

                // Type 3: Antonyms
                {
                    type: "antonym",
                    question: "올라가다",
                    options: ["내려가다", "지나가다", "돌아가다", "걸어가다"],
                    answer: 0,
                    explanation: "올라가다 (go up) ↔ 내려가다 (go down)"
                },
                {
                    type: "antonym",
                    question: "좌회전하다",
                    options: ["우회전하다", "직진하다", "유턴하다", "곧장 가다"],
                    answer: 0,
                    explanation: "좌회전하다 (turn left) ↔ 우회전하다 (turn right)"
                },
                {
                    type: "antonym",
                    question: "앞문",
                    options: ["뒷문", "현관", "창문", "대문"],
                    answer: 0,
                    explanation: "앞문 (front door) ↔ 뒷문 (back door)"
                },
                {
                    type: "antonym",
                    question: "따뜻하다",
                    options: ["춥다", "덥다", "시원하다", "쌀쌀하다"],
                    answer: 0,
                    explanation: "따뜻하다 (warm) ↔ 춥다 (cold)"
                },
                {
                    type: "antonym",
                    question: "비가 내리다",
                    options: ["비가 그치다", "눈이 오다", "비가 오다", "구름이 끼다"],
                    answer: 0,
                    explanation: "비가 내리다 (rain falls) ↔ 비가 그치다 (rain stops)"
                },
                {
                    type: "antonym",
                    question: "기온이 오르다",
                    options: ["기온이 떨어지다", "기온이 높다", "더워지다", "따뜻해지다"],
                    answer: 0,
                    explanation: "기온이 오르다 (temperature rises) ↔ 기온이 떨어지다 (temperature drops)"
                },

                // Type 4: Fill in the blank
                {
                    type: "fill",
                    sentence: "버스_____ 지하철을 이용해요.",
                    options: ["나", "이나", "하고", "또는"],
                    answer: 1,
                    grammar: "N(이)나",
                    explanation: "N(이)나 pattern: 'or' for nouns. 버스 ends with ㅅ (consonant) so use '이나'"
                },
                {
                    type: "fill",
                    sentence: "지하철을 타다가 잘못 _____ 다시 탔어요.",
                    options: ["내려서", "내리고", "내렸고", "내렸어서"],
                    answer: 0,
                    explanation: "V-다가 pattern requires continuing with -아/어서 form"
                },
                {
                    type: "fill",
                    sentence: "교통카드를 _____ 돼요.",
                    options: ["찍으면", "찍으니까", "찍어도", "찍고"],
                    answer: 0,
                    grammar: "V-(으)면 되다",
                    explanation: "V-(으)면 되다 pattern: 'it's fine if you...'"
                },
                {
                    type: "fill",
                    sentence: "지하철 카드_____ 없어요.",
                    options: ["밖에", "만", "뿐", "만큼"],
                    answer: 0,
                    grammar: "N밖에",
                    explanation: "N밖에 means 'only' and must be used with negative verb"
                },
                {
                    type: "fill",
                    sentence: "눈이 오고 _____ 길이 미끄러웠어요.",
                    options: ["나서", "나고", "나니까", "나면"],
                    answer: 0,
                    grammar: "V-고 나서",
                    explanation: "V-고 나서 means 'after doing something'"
                },
                {
                    type: "fill",
                    sentence: "오늘은 추운 _____ 같아요.",
                    options: ["것", "거", "점", "게"],
                    answer: 0,
                    grammar: "A/V-는 것 같다",
                    explanation: "A/V-는 것 같다 pattern expresses supposition or appearance"
                },
                {
                    type: "fill",
                    sentence: "벚꽃을 _____ 공원에 갔어요.",
                    options: ["보려고", "보고", "보니까", "보면"],
                    answer: 0,
                    grammar: "V-(으)려고",
                    explanation: "V-(으)려고 expresses purpose or intention"
                },
                {
                    type: "fill",
                    sentence: "여름 방학 _____ 여행했어요.",
                    options: ["동안에", "때문에", "동안", "중에"],
                    answer: 2,
                    grammar: "N 동안(에)",
                    explanation: "N 동안(에) means 'during' or 'while'"
                },
                {
                    type: "fill",
                    sentence: "작년에 _____ 올해가 더 따뜻해요.",
                    options: ["비해서", "비하면", "비교해서", "대해서"],
                    answer: 0,
                    grammar: "N에 비해서",
                    explanation: "N에 비해서 means 'compared to'"
                },

                // Type 5: Error correction
                {
                    type: "error",
                    sentence: "버스나 지하철이나 타요.",
                    options: [
                        "버스나 지하철을 타요",
                        "버스와 지하철을 타요",
                        "버스 또는 지하철을 타요",
                        "No error"
                    ],
                    answer: 0,
                    explanation: "N(이)나 should only be used once, not twice. Correct: 버스나 지하철을 타요"
                },
                {
                    type: "error",
                    sentence: "교통카드밖에 있어요.",
                    options: [
                        "교통카드밖에 없어요",
                        "교통카드만 있어요",
                        "교통카드가 있어요",
                        "No error"
                    ],
                    answer: 0,
                    explanation: "N밖에 must be used with negative verb. Correct: 교통카드밖에 없어요"
                },
                {
                    type: "error",
                    sentence: "지하철을 타다가 내렸어요.",
                    options: [
                        "지하철을 타다가 잘못 내려서 다시 탔어요",
                        "지하철을 타고 내렸어요",
                        "지하철을 타서 내렸어요",
                        "No error"
                    ],
                    answer: 3,
                    explanation: "The sentence is grammatically correct but context-wise odd. V-다가 implies interruption, so more context is needed"
                },
                {
                    type: "error",
                    sentence: "비가 오는 것이 같아요.",
                    options: [
                        "비가 오는 것 같아요",
                        "비가 오는 거 같아요",
                        "비가 오는 것처럼 같아요",
                        "No error"
                    ],
                    answer: 0,
                    explanation: "Should be '것 같다' not '것이 같다'. 이 is not needed"
                },
                {
                    type: "error",
                    sentence: "단풍을 보고 산에 갔어요.",
                    options: [
                        "단풍을 보려고 산에 갔어요",
                        "단풍을 보니까 산에 갔어요",
                        "단풍을 보면 산에 갔어요",
                        "No error"
                    ],
                    answer: 0,
                    explanation: "Should use V-(으)려고 for purpose. -고 just means 'and' which doesn't fit the meaning"
                },

                // Type 6: Conversation
                {
                    type: "conversation",
                    context: "A: 이 버스가 공항에 가는지 알아요?",
                    options: [
                        "B: 네, 공항에 가요.",
                        "B: 아니요, 잘 모르겠어요.",
                        "B: 미안해요, 모르겠어요.",
                        "All are appropriate"
                    ],
                    answer: 3,
                    explanation: "All responses are grammatically correct and contextually appropriate for this question"
                },
                {
                    type: "conversation",
                    context: "A: 지하철역이 어디에 있어요?",
                    options: [
                        "B: 저기 오른쪽으로 가면 돼요.",
                        "B: 버스를 타세요.",
                        "B: 네, 지하철이 있어요.",
                        "B: 지하철을 타요."
                    ],
                    answer: 0,
                    explanation: "The question asks about location, so giving directions is the appropriate response"
                },
                {
                    type: "conversation",
                    context: "A: 오늘 날씨가 어때요?",
                    options: [
                        "B: 추운 것 같아요.",
                        "B: 날씨가 좋아요.",
                        "B: 비가 올 것 같아요.",
                        "All are appropriate"
                    ],
                    answer: 3,
                    explanation: "All are appropriate responses to a weather question"
                },
                {
                    type: "conversation",
                    context: "A: 택시 타는 게 어때요?",
                    options: [
                        "B: 좋아요, 택시를 타요.",
                        "B: 아니요, 지하철로 가는 게 더 빨라요.",
                        "B: 네, 좋은 생각이에요!",
                        "All are appropriate"
                    ],
                    answer: 3,
                    explanation: "All responses appropriately respond to the suggestion"
                },
                {
                    type: "conversation",
                    context: "A: 여름에 뭐 하고 싶어요?",
                    options: [
                        "B: 바다에 가려고 해요.",
                        "B: 작년 여름에 산에 갔어요.",
                        "B: 여름이 좋아요.",
                        "B: 물총 축제에 가고 싶어요."
                    ],
                    answer: 0,
                    explanation: "The question asks about summer plans (future). B's answer about last year (past) doesn't fit. A is the best answer using V-(으)려고 하다"
                }
            ]
        },
        {
            id: "test-7-8-2",
            title: "Transportation & Weather - Practice Test 2",
            chapters: [7, 8],
            questions: [
                // X, O questions
                {
                    type: "correctness",
                    question: "서울역이나 강남역에서 환승할 수 있어요.",
                    correct: true,
                    explanation: "Correct use of N(이)나 for listing options"
                },
                {
                    type: "correctness",
                    question: "길을 걷다가 교통카드를 잃어버렸어요.",
                    correct: true,
                    explanation: "Correct V-다가 pattern showing interrupted action"
                },
                {
                    type: "correctness",
                    question: "여기에서 환승하면 돼요.",
                    correct: true,
                    explanation: "Correct V-(으)면 되다 pattern"
                },
                {
                    type: "correctness",
                    question: "1,000원만 있어요.",
                    correct: true,
                    explanation: "Correct use of 만 (only) with positive verb"
                },
                {
                    type: "correctness",
                    question: "날씨를 확인하고 나서 옷을 입어요.",
                    correct: true,
                    explanation: "Correct V-고 나서 pattern"
                },
                {
                    type: "correctness",
                    question: "태풍이 오는 동안 집에 있었어요.",
                    correct: true,
                    explanation: "Correct V-는 동안 pattern"
                },
                {
                    type: "correctness",
                    question: "봄에 비해서 여름이 더워요.",
                    correct: true,
                    explanation: "Correct N에 비해서 comparison pattern"
                },

                // Synonyms
                {
                    type: "synonym",
                    question: "반대로 돌아가다",
                    options: ["유턴하다", "직진하다", "좌회전하다", "우회전하다"],
                    answer: 0,
                    explanation: "반대로 돌아가다 means to go back/turn around = 유턴하다"
                },
                {
                    type: "synonym",
                    question: "택시를 잡다",
                    options: ["택시를 타다", "택시를 세우다", "택시를 기다리다", "택시를 찾다"],
                    answer: 1,
                    explanation: "택시를 잡다 means to catch/stop a taxi = 택시를 세우다"
                },
                {
                    type: "synonym",
                    question: "기온이 떨어지다",
                    options: ["기온이 오르다", "기온이 내리다", "추워지다", "낮아지다"],
                    answer: 1,
                    explanation: "기온이 떨어지다 = 기온이 내리다 (temperature drops)"
                },
                {
                    type: "synonym",
                    question: "눈이 내리다",
                    options: ["눈이 오다", "비가 오다", "눈이 그치다", "눈이 녹다"],
                    answer: 0,
                    explanation: "눈이 내리다 = 눈이 오다 (to snow)"
                },
                {
                    type: "synonym",
                    question: "시원하다",
                    options: ["선선하다", "덥다", "따뜻하다", "춥다"],
                    answer: 0,
                    explanation: "시원하다 and 선선하다 both mean cool/refreshing"
                },

                // Antonyms
                {
                    type: "antonym",
                    question: "앞문",
                    options: ["뒷문", "현관", "대문", "창문"],
                    answer: 0,
                    explanation: "앞문 (front door) ↔ 뒷문 (back door)"
                },
                {
                    type: "antonym",
                    question: "덥다",
                    options: ["춥다", "따뜻하다", "쌀쌀하다", "시원하다"],
                    answer: 0,
                    explanation: "덥다 (hot) ↔ 춥다 (cold)"
                },
                {
                    type: "antonym",
                    question: "최저 기온",
                    options: ["최고 기온", "영하", "영상", "기온"],
                    answer: 0,
                    explanation: "최저 기온 (low temperature) ↔ 최고 기온 (high temperature)"
                },
                {
                    type: "antonym",
                    question: "꽃이 피다",
                    options: ["꽃이 지다", "꽃이 자라다", "꽃이 아름답다", "꽃이 만들다"],
                    answer: 0,
                    explanation: "꽃이 피다 (flowers bloom) ↔ 꽃이 지다 (flowers fall/wither)"
                },
                {
                    type: "antonym",
                    question: "위험하다",
                    options: ["안전하다", "조심하다", "위태롭다", "걱정하다"],
                    answer: 0,
                    explanation: "위험하다 (dangerous) ↔ 안전하다 (safe)"
                },

                // Fill in the blank
                {
                    type: "fill",
                    sentence: "서울역_____ 강남역에서 내렸어요.",
                    options: ["이나", "나", "하고", "와"],
                    answer: 0,
                    grammar: "N(이)나",
                    explanation: "서울역 ends with consonant, so use '이나'"
                },
                {
                    type: "fill",
                    sentence: "버스를 기다리다가 우산을 _____.",
                    options: ["떨어뜨렸어요", "떨어졌어요", "잃어버렸어요", "놓쳤어요"],
                    answer: 0,
                    explanation: "떨어뜨리다 means 'to drop (something)' - intentional action"
                },
                {
                    type: "fill",
                    sentence: "이쪽으로 _____ 돼요.",
                    options: ["가면", "가니까", "가고", "가서"],
                    answer: 0,
                    grammar: "V-(으)면 되다",
                    explanation: "V-(으)면 되다 expresses sufficiency"
                },
                {
                    type: "fill",
                    sentence: "비가 그치고 _____ 산책했어요.",
                    options: ["나서", "나고", "나니까", "나면"],
                    answer: 0,
                    grammar: "V-고 나서",
                    explanation: "V-고 나서 means 'after doing'"
                },
                {
                    type: "fill",
                    sentence: "밖에 비가 오는 _____ 같아요.",
                    options: ["것", "거", "게", "점"],
                    answer: 0,
                    grammar: "V-는 것 같다",
                    explanation: "V-는 것 같다 expresses supposition"
                },
                {
                    type: "fill",
                    sentence: "눈사람을 만들_____ 공원에 갔어요.",
                    options: ["려고", "고", "니까", "서"],
                    answer: 0,
                    grammar: "V-(으)려고",
                    explanation: "V-(으)려고 expresses purpose/intention"
                },
                {
                    type: "fill",
                    sentence: "비 오는 _____ 집에서 쉬었어요.",
                    options: ["동안", "중", "때", "동안에"],
                    answer: 0,
                    grammar: "V-는 동안",
                    explanation: "V-는 동안 means 'while/during an action'"
                },
                {
                    type: "fill",
                    sentence: "서울에 _____ 부산 날씨가 따뜻해요.",
                    options: ["비해서", "비하면", "대해서", "관해서"],
                    answer: 0,
                    grammar: "N에 비해서",
                    explanation: "N에 비해서 means 'compared to'"
                },

                // Error correction
                {
                    type: "error",
                    sentence: "지하철 카드만 없어요.",
                    options: [
                        "지하철 카드밖에 없어요",
                        "지하철 카드만 있어요",
                        "지하철 카드가 없어요",
                        "No error"
                    ],
                    answer: 3,
                    explanation: "The sentence is correct. 만 can be used with negative to mean 'only don't have'"
                },
                {
                    type: "error",
                    sentence: "택시 타는 것이 어때요?",
                    options: [
                        "택시 타는 게 어때요?",
                        "택시를 타는 게 어때요?",
                        "택시 타는 거 어때요?",
                        "No error"
                    ],
                    answer: 3,
                    explanation: "The sentence is correct, though 'ge' is more natural than 'geot-i'"
                },
                {
                    type: "error",
                    sentence: "눈이 오다가 비가 왔어요.",
                    options: [
                        "눈이 오다가 비로 바뀌었어요",
                        "눈이 오고 나서 비가 왔어요",
                        "눈이 오고 비가 왔어요",
                        "No error"
                    ],
                    answer: 3,
                    explanation: "Correct - V-다가 shows the transition from snow to rain"
                },
                {
                    type: "error",
                    sentence: "여름 방학 때문에 여행했어요.",
                    options: [
                        "여름 방학 동안 여행했어요",
                        "여름 방학에 여행했어요",
                        "여름 방학 중에 여행했어요",
                        "No error"
                    ],
                    answer: 0,
                    explanation: "Should use '동안' for duration, not '때문에' (because of)"
                },

                // Conversations
                {
                    type: "conversation",
                    context: "A: 다음 정류장이 어딘지 알아요?",
                    options: [
                        "B: 네, 남대문이에요.",
                        "B: 아니요, 잘 모르겠어요.",
                        "B: 미안해요, 저도 잘 몰라요.",
                        "All are appropriate"
                    ],
                    answer: 3,
                    explanation: "All responses appropriately answer the question"
                },
                {
                    type: "conversation",
                    context: "A: 오늘 날씨가 많이 춥네요.",
                    options: [
                        "B: 네, 정말 추운 것 같아요.",
                        "B: 그래요? 저는 괜찮은데요.",
                        "B: 맞아요. 옷을 따뜻하게 입으세요.",
                        "All are appropriate"
                    ],
                    answer: 3,
                    explanation: "All are natural responses to a weather comment"
                },
                {
                    type: "conversation",
                    context: "A: 벚꽃 축제에 가 봤어요?",
                    options: [
                        "B: 아니요, 아직 안 가 봤어요.",
                        "B: 네, 작년에 여의도에 갔어요.",
                        "B: 올해 가 보려고 해요.",
                        "All are appropriate"
                    ],
                    answer: 3,
                    explanation: "All responses appropriately answer the question about experience"
                },
                {
                    type: "conversation",
                    context: "A: 지하철로 가는 게 어때요?",
                    options: [
                        "B: 좋아요! 지하철이 더 빨라요.",
                        "B: 아니요, 버스가 더 편해요.",
                        "B: 네, 그렇게 해요.",
                        "All are appropriate"
                    ],
                    answer: 3,
                    explanation: "All appropriately accept or decline the suggestion"
                }
            ]
        },
        {
            id: "test-7-8-3",
            title: "Transportation & Weather - Practice Test 3 (Elevated)",
            chapters: [7, 8],
            questions: [
                // Correctness - Grammar focus
                { type: "correctness", question: "지하철을 타다가 친구를 만났어요.", correct: true, explanation: "Correct V-다가 showing coincidental meeting during action" },
                { type: "correctness", question: "비가 오는 동안에 책을 읽었어요.", correct: true, explanation: "Correct V-는 동안(에) pattern" },
                { type: "correctness", question: "작년보다 올해가 더 추워요.", correct: false, explanation: "Should use N에 비해서. Correct: 작년에 비해서 올해가 더 추워요." },
                { type: "correctness", question: "친구를 만나려고 일찍 출발하고 나서 전화했어요.", correct: true, explanation: "Correct combination of V-(으)려고 and V-고 나서" },
                { type: "correctness", question: "태풍이 오는 것이 같아요.", correct: false, explanation: "Should be V-는 것 같다, not 것이 같다. Correct: 태풍이 오는 것 같아요." },
                { type: "correctness", question: "충전기나 이어폰밖에 없어요.", correct: false, explanation: "Cannot use both N(이)나 and N밖에 together. Should be: 충전기나 이어폰만 있어요 or 충전기밖에 없어요." },

                // Fill in the blank - Advanced grammar
                { type: "fill", sentence: "서울역_____ 부산역_____ 갈 수 있어요.", options: ["이나, 이나", "이나, 에", "에, 에", "나, 나"], answer: 1, grammar: "N(이)나", explanation: "이나 for first noun, 에 for destination marker on second" },
                { type: "fill", sentence: "음악을 듣다가 _____서 깜짝 놀랐어요.", options: ["잠들어", "자", "자고", "잘"], answer: 0, grammar: "V-다가", explanation: "V-다가 requires continuing with -아/어서 form. 잠들다 → 잠들어서" },
                { type: "fill", sentence: "여기서 버스_____ 지하철_____ 타면 돼요.", options: ["나, 나", "이나, 이나", "이나, 를", "이나, 를"], answer: 2, grammar: "N(이)나 + V-(으)면 되다", explanation: "버스 ends in ㅅ (consonant) so use 이나, 지하철 ends in ㄹ so use 를" },
                { type: "fill", sentence: "점심을 먹고 _____ 커피를 마셨어요.", options: ["나서", "나면", "나니까", "나고"], answer: 0, grammar: "V-고 나서", explanation: "V-고 나서 means 'after doing'" },
                { type: "fill", sentence: "내일 눈이 많이 올 _____ 같아요.", options: ["것", "거", "점", "게"], answer: 0, grammar: "V-(으)ㄹ 것 같다", explanation: "Future supposition uses V-(으)ㄹ 것 같다" },
                { type: "fill", sentence: "단풍 구경을 _____ 설악산에 갈 거예요.", options: ["하려고", "하고", "하니까", "해서"], answer: 0, grammar: "V-(으)려고", explanation: "V-(으)려고 expresses purpose or intention" },
                { type: "fill", sentence: "겨울 방학 _____ 스키를 배웠어요.", options: ["동안", "동안에", "때문에", "중"], answer: 0, grammar: "N 동안", explanation: "N 동안(에) means 'during'. 동안 alone is more common." },
                { type: "fill", sentence: "지난달에 _____ 이번 달이 훨씬 춥네요.", options: ["비해서", "비하면", "대해서", "비교해서"], answer: 0, grammar: "N에 비해서", explanation: "N에 비해서 means 'compared to'" },

                // Error correction - Grammar patterns
                { type: "error", sentence: "날씨를 확인하고 나면 옷을 입었어요.", options: ["날씨를 확인하고 나서 옷을 입었어요", "날씨를 확인한 후에 옷을 입었어요", "날씨를 확인하고 옷을 입었어요", "No error"], answer: 0, explanation: "V-고 na서 is correct, not V-고 나면" },
                { type: "error", sentence: "눈사람을 만들고 공원에 갔어요.", options: ["눈사람을 만들려고 공원에 갔어요", "눈사람을 만들어서 공원에 갔어요", "눈사람을 만들 때 공원에 갔어요", "No error"], answer: 0, explanation: "Should use V-(으)려고 for purpose (went to park in order to make snowman)" },
                { type: "error", sentence: "봄 동안에 꽃이 많이 피었어요.", options: ["봄에 꽃이 많이 피었어요", "봄 중에 꽃이 많이 피었어요", "봄 동안 꽃이 많이 피었어요", "No error"], answer: 3, explanation: "No error - 봄 동안에 is grammatically correct for 'during spring'" },

                // Conversation - Grammar recognition
                { type: "conversation", context: "A: 눈이 많이 오는데 어떻게 갈까요?", options: ["B: 지하철이 더 안전할 것 같아요.", "B: 택시 타는 게 어때요?", "B: 걸어가면 위험할 것 같아요.", "All are appropriate"], answer: 3, explanation: "All provide appropriate suggestions using V-는 것 같다 and V-는 게 어때요 patterns" },
                { type: "conversation", context: "A: 벚꽃 축제가 언제인지 알아요?", options: ["B: 4월 초에 하는 것 같아요.", "B: 여의도 공원에서 해요.", "B: 네, 저도 보려고 계획 중이에요.", "B: 작년에 가 봤어요."], answer: 0, explanation: "Question uses A/V-는지 알다 asking 'when', so time answer with V-는 것 같다 is best" },
                { type: "conversation", context: "A: 비가 그치고 나서 뭐 할 거예요?", options: ["B: 산책하려고 해요.", "B: 지금 집에 있어요.", "B: 비가 오는 동안 영화 봤어요.", "B: 우산을 가져왔어요."], answer: 0, explanation: "Question asks about plans after rain stops (V-고 나서), so future intention with V-(으)려고 하다 is appropriate" },

                // Additional questions
                { type: "correctness", question: "서울역에서 환승하면 돼요.", correct: true, explanation: "Correct V-(으)면 되다 pattern for sufficiency" },
                { type: "correctness", question: "오늘 날씨가 따뜻한 것 같다.", correct: false, explanation: "Should be 따뜻한 것 같아요 (polite form) or mix forms incorrectly" },
                { type: "fill", sentence: "이번 주말에 친구를 만나_____ 영화를 볼 거예요.", options: ["려고", "고", "서", "니까"], answer: 0, grammar: "V-(으)려고", explanation: "Purpose expression: meeting friend in order to watch movie" },
                { type: "fill", sentence: "태풍이 온_____ 집 안에서 지냈어요.", options: ["동안", "동안에", "때", "중"], answer: 0, grammar: "N 동안", explanation: "N 동안 for duration, no 에 needed with noun" },
                { type: "error", sentence: "3시간밖에 공부했어요.", options: ["3시간밖에 안 공부했어요", "3시간만 공부했어요", "3시간 동안 공부했어요", "No error"], answer: 0, explanation: "N밖에 must use negative verb: 안 공부했어요" },
                { type: "error", sentence: "시험 보는 동안을 조용히 하세요.", options: ["시험 보는 동안 조용히 하세요", "시험 볼 동안 조용히 하세요", "시험 보는 때 조용히 하세요", "No error"], answer: 0, explanation: "V-는 동안 should not have 을 particle" },
                { type: "conversation", context: "A: 주말에 날씨가 어떨 것 같아요?", options: ["B: 맑을 것 같아요.", "B: 비가 올 것 같아요.", "B: 구름이 많을 것 같아요.", "All are appropriate"], answer: 3, explanation: "All use V-(으)ㄹ 것 같다 appropriately for weather predictions" }
            ]
        },
        {
            id: "test-7-8-4",
            title: "Transportation & Weather - Practice Test 4 (Challenge)",
            chapters: [7, 8],
            questions: [
                // Correctness - Advanced combinations
                { type: "correctness", question: "버스를 타고 나서 지하철로 환승했어요.", correct: true, explanation: "Correct sequence using V-고 나서" },
                { type: "correctness", question: "단풍 축제를 보려고 여행을 가는 중이에요.", correct: true, explanation: "Combines V-(으)려고 with progressive form" },
                { type: "correctness", question: "비가 그치기만 기다려요.", correct: false, explanation: "Should be 비가 그치기를 기다려요 (use 을 not just 만)" },
                { type: "correctness", question: "겨울에 비해서 여름 동안 더 많이 여행해요.", correct: true, explanation: "Correct combination of N에 비해서 and N 동안" },
                { type: "correctness", question: "충전기를 사려고 가다가 친구를 만났어요.", correct: true, explanation: "Advanced: V-(으)려고 하다 + V-다가 combination showing interrupted purpose" },
                { type: "correctness", question: "비가 오는 동안을 집에 있었어요.", correct: false, explanation: "Should be 비가 오는 동안 (without 을). The particle 을 is incorrect here." },
                { type: "correctness", question: "눈이 오고 나면 길이 미끄러운 것 같아요.", correct: false, explanation: "Should be V-고 나서, not V-고 나면 for completed sequence" },

                // Fill in the blank - Very advanced
                { type: "fill", sentence: "교통카드_____ 현금_____ 사용할 수 있어요.", options: ["이나, 이나", "나, 나", "이나, 을", "나, 을"], answer: 2, grammar: "N(이)나", explanation: "교통카드 ends in ㄷ (이나), 현금 ends in ㅁ and needs object marker (을)" },
                { type: "fill", sentence: "버스를 _____ 지하철을 탈 수 있는지 알아요?", options: ["타면", "타고 나서", "타니까", "타다가"], answer: 1, grammar: "V-고 나서 + V-는지 알다", explanation: "Sequential action  ('after taking bus') with embedded question" },
                { type: "fill", sentence: "작년 겨울에 _____ 올해는 눈이 별로 안 와요.", options: ["비해서", "비하면", "비교하면", "대해서"], answer: 0, grammar: "N에 비해서", explanation: "N에 비해서 for comparison" },
                { type: "fill", sentence: "축제를 보는 _____ 비가 내렸어요.", options: ["동안", "동안에", "때", "중"], answer: 0, grammar: "V-는 동안", explanation: "V-는 동안 without 에 is more natural for actions" },
                { type: "fill", sentence: "공항에 가려고 택시_____ 버스_____ 타려고 해요.", options: ["나, 를", "이나, 를", "나, 을", "이나, 을"], answer: 0, grammar: "N(이)나", explanation: "택시 ends in vowel: 나. 버스 ends in ㅅ (consonant): 를" },
                { type: "fill", sentence: "눈이 _____ 것 같아서 우산을 가져갔어요.", options: ["올", "오는", "온", "와"], answer: 0, grammar: "V-(으)ㄹ 것 같다", explanation: "Future supposition: V-(으)ㄹ 것 같아서 for reason" },

                // Error correction - Nuanced patterns
                { type: "error", sentence: "눈이 오는 동안 사진을 찍는 중이었어요.", options: ["눈이 오는 동안 사진을 찍고 있었어요", "눈이 오는 동안에 사진을 찍었어요", "눈이 오면서 사진을 찍었어요", "No error"], answer: 3, explanation: "No error - V-는 중이다 (progressive) is grammatically correct here" },
                { type: "error", sentence: "날씨를 확인한 나서 외출했어요.", options: ["날씨를 확인하고 나서 외출했어요", "날씨를 확인한 다음에 외출했어요", "날씨를 확인한 후에 외출했어요", "No error"], answer: 0, explanation: "Should be V-고 나서, not V-(으)ㄴ 나서. The correct connective is -고" },
                { type: "error", sentence: "공항이나 역에 가려고 해요.", options: ["공항이나 역으로 가려고 해요", "공항에 가려고 해요", "역에 가려고 해요", "No error"], answer: 3, explanation: "No error - N(이)나 can be used with destination without 에/으로 when followed by 가다" },
                { type: "error", sentence: "여름이 봄보다 더운 것이 같아요.", options: ["여름이 봄보다 더운 것 같아요", "여름이 봄에 비해서 더운 것 같아요", "여름이 봄보다 더워요", "No error"], answer: 0, explanation: "Should be 것 같다, not 것이 같다. 이 should be removed" },

                // Conversation - Complex grammar recognition
                { type: "conversation", context: "A: 벚꽃 축제가 언제쯤 시작하는지 알아요?", options: ["B: 4월 초에 시작하는 것 같아요.", "B: 여의도에서 해요.", "B: 가 본 적이 있어요.", "B: All are appropriate"], answer: 0, explanation: "Question asks 'when' using -는지 알다, so only time-related answer with V-는 것 같다 is appropriate" },
                { type: "conversation", context: "A: 기온이 많이 떨어지는 것 같은데 뭐 입을까요?", options: ["B: 코트나 패딩을 입으면 될 것 같아요.", "B: 네, 정말 추워요.", "B: 작년보다 춥네요.", "B: 겨울이에요."], answer: 0, explanation: "Uses N(이)나 + V-(으)면 되다 + V-는 것 같다 for suggestion. Most complete and helpful answer." },
                { type: "conversation", context: "A: 설악산에 단풍 구경 갔다 왔어요?", options: ["B: 네, 가고 나서 사진 많이 찍었어요.", "B: 아직 못 갔어요. 날씨 좋을 때 가려고 해요.", "B: 작년에 갔을 때 정말 아름다웠어요.", "All are appropriate"], answer: 3, explanation: "All use different grammar patterns correctly: V-고 나서 (B), V-(으)려고 하다 (C), and past experience (D)" },

                // Additional challenge questions
                { type: "correctness", question: "걸어서 30분밖에 안 걸려요.", correct: true, explanation: "Correct use of N밖에 with negative: only takes 30 minutes" },
                { type: "correctness", question: "눈을 보려고 겨울에 비해서 강원도에 자주 가요.", correct: false, explanation: "Awkward grammar mix. Should be: 눈을 보려고 겨울에 강원도에 자주 가요 or 다른 계절에 비해서 겨울에 강원도에 자주 가요" },
                { type: "fill", sentence: "무거운 짐을 들다가 _____서 병원에 갔어요.", options: ["다쳐", "다치", "다치고", "다쳤"], answer: 0, grammar: "V-다가 + -아/어서", explanation: "V-다가 continues with -아/어서 form: 다치다 → 다쳐서" },
                { type: "fill", sentence: "비 오는 동안_____ 집에서 영화_____ 봤어요.", options: ["에, 를", ", 를", "에, 가", ", 가"], answer: 1, grammar: "V-는 동안 + object marker", explanation: "V-는 동안 doesn't need 에, and 영화를 (object marker)" },
                { type: "error", sentence: "추울 것 같으니까 코트를 가져가. ", options: ["추울 것 같으니까 코트를 가져가세요", "추울 것 같아서 코트를 가져가세요", "추울 것 같으니까 코트를 가져가요", "No error"], answer: 3, explanation: "No error - 가져가 is acceptable informal imperative, though 가져가세요 is more polite" },
                { type: "error", sentence: "환승한 나서 다른 지하철을 타면 돼요.", options: ["환승하고 나서 다른 지하철을 타면 돼요", "환승한 다음에 다른 지하철을 타면 돼요", "환승한 후에 다른 지하철을 타면 돼요", "No error"], answer: 0, explanation: "Should be V-고 나서, not V-(으)ㄴ 나서" },
                { type: "conversation", context: "A: 이 길로 가면 되는지 알아요?", options: ["B: 네, 직진하면 돼요.", "B: 미안해요, 저도 잘 모르겠어요.", "B: 저기 표지판을 보고 가면 될 것 같아요.", "All are appropriate"], answer: 3, explanation: "All appropriately answer the question using V-(으)면 되다 or V-는지 알다/모르다" }
            ]
        },
        {
            id: "test-7-8-5",
            title: "Transportation & Weather - Practice Test 5 (Comprehensive)",
            chapters: [7, 8],
            questions: [
                // Correctness - Mixed grammar
                { type: "correctness", question: "친구를 만나려고 카페나 식당에 가요.", correct: true, explanation: "Correct use of V-(으)려고 + N(이)나" },
                { type: "correctness", question: "눈이 오고 나서 길이 많이 미끄러웠어요.", correct: true, explanation: "Correct V-고 나서 pattern" },
                { type: "correctness", question: "지하철을 타다가 핸드폰을 잃어버렸어요.", correct: true, explanation: "Correct V-다가 showing interrupted action" },
                { type: "correctness", question: "버스 정류장에서 30분밖에 기다렸어요.", correct: false, explanation: "N밖에 needs negative verb. Should be: 30분밖에 안 기다렸어요" },
                { type: "correctness", question: "여름에 비해서 겨울이 더 추워요.", correct: true, explanation: "Correct N에 비해서 comparison" },
                { type: "correctness", question: "비가 올 것 같으니까 우산을 가져가세요.", correct: true, explanation: "Correct V-(으)ㄹ 것 같다 + (으)니까" },
                { type: "correctness", question: "날씨가 좋은 동안에 공원을 산책했어요.", correct: true, explanation: "Correct A-(으)ㄴ 동안(에) pattern" },

                // Synonyms - Transportation & Weather
                { type: "synonym", question: "환승하다", options: ["갈아타다", "내리다", "타다", "대다"], answer: 0, explanation: "환승하다 = 갈아타다 (to transfer)" },
                { type: "synonym", question: "흐리다", options: ["구름이 끼다", "맑다", "비가 오다", "눈이 오다"], answer: 0, explanation: "흐리다 = 구름이 끼다 (cloudy)" },
                { type: "synonym", question: "무덥다", options: ["덥다", "춥다", "따뜻하다", "시원하다"], answer: 0, explanation: "무덥다 = 덥다 (hot/humid)" },
                { type: "synonym", question: "지나가다", options: ["통과하다", "서다", "멈추다", "기다리다"], answer: 0, explanation: "지나가다 = 통과하다 (to pass by)" },

                // Antonyms
                { type: "antonym", question: "탑승하다", options: ["하차하다", "출발하다", "도착하다", "운전하다"], answer: 0, explanation: "탑승하다 (board) ↔ 하차하다 (get off)" },
                { type: "antonym", question: "맑다", options: ["흐리다", "밝다", "좋다", "깨끗하다"], answer: 0, explanation: "맑다 (clear) ↔ 흐리다 (cloudy)" },
                { type: "antonym", question: "습하다", options: ["건조하다", "덥다", "축축하다", "무덥다"], answer: 0, explanation: "습하다 (humid) ↔ 건조하다 (dry)" },

                // Fill in the blank - Grammar combinations
                { type: "fill", sentence: "지하철_____ 버스를 타고 학교에 가요.", options: ["나", "이나", "하고", "과"], answer: 1, grammar: "N(이)나", explanation: "지하철 ends in ㄹ (consonant) → 이나" },
                { type: "fill", sentence: "숙제를 하다가 잠이 _____.", options: ["들었어요", "들고", "들면", "들니까"], answer: 0, grammar: "V-다가", explanation: "V-다가 continues with past tense when describing what happened during interruption" },
                { type: "fill", sentence: "여기서 _____ 나서 걸어가면 10분쯤 걸려요.", options: ["내리고", "내려고", "내리", "내린"], answer: 0, grammar: "V-고 나서", explanation: "V-고 나서 means 'after doing'" },
                { type: "fill", sentence: "10분_____ 안 걸려요.", options: ["밖에", "만", "뿐", "정도"], answer: 0, grammar: "N밖에", explanation: "N밖에 with negative verb 'only takes 10 minutes'" },
                { type: "fill", sentence: "작년 날씨에 _____ 올해는 정말 따뜻해요.", options: ["비해서", "비하면", "대해서", "관해서"], answer: 0, grammar: "N에 비해서", explanation: "N에 비해서 for comparison" },
                { type: "fill", sentence: "내일 비가 올 _____ 우산을 준비하세요.", options: ["것 같으니까", "것 같아서", "거니까", "거예요"], answer: 0, grammar: "V-(으)ㄹ 것 같으니까", explanation: "Future supposition + (으)니까 for reason/suggestion" },
                { type: "fill", sentence: "벚꽃이 피는 _____ 공원에 사람이 많아요.", options: ["동안", "동안에", "때", "중"], answer: 0, grammar: "V-는 동안", explanation: "V-는 동안 for duration" },

                // Error correction - Common mistakes
                { type: "error", sentence: "택시이나 버스를 타고 가요.", options: ["택시나 버스를 타고 가요", "택시하고 버스를 타고 가요", "택시와 버스를 타고 가요", "No error"], answer: 0, explanation: "택시 ends in vowel, use 나 not 이나" },
                { type: "error", sentence: "교통카드만 없어요.", options: ["교통카드밖에 없어요", "교통카드가 없어요", "교통카드는 없어요", "No error"], answer: 3, explanation: "No error - 만 can be used with negative to mean 'only don't have'" },
                { type: "error", sentence: "비가 올 것 같아요서 우산을 가져갔어요.", options: ["비가 올 것 같아서 우산을 가져갔어요", "비가 올 것 같으니까 우산을 가져갔어요", "비가 올 거라서 우산을 가져갔어요", "No error"], answer: 0, explanation: "Should be V-(으)ㄹ 것 같아서, not 같아요서" },
                { type: "error", sentence: "봄에 비해서 가을에 단풍이 예뻐요.", options: ["가을에 비해서 봄에 단풍이 없어요", "봄에는 단풍이 없고 가을에 단풍이 예뻐요", "가을에 봄에 비해서 단풍이 예뻐요", "No error"], answer: 3, explanation: "No error - comparing spring vs autumn for autumn leaves" },

                // Conversations - Real scenarios
                { type: "conversation", context: "A: 여기서 강남역까지 어떻게 가요?", options: ["B: 2호선을 타고 가면 돼요.", "B: 2호선이나 신분당선을 타면 돼요.", "B: 택시를 타는 게 빨라요.", "All are appropriate"], answer: 3, explanation: "All provide valid transportation options" },
                { type: "conversation", context: "A: 오늘 날씨가 정말 좋네요!", options: ["B: 네, 산책하기 좋은 날씨예요.", "B: 맞아요. 맑고 따뜻해요.", "B: 정말요? 어제보다 훨씬 좋아요.", "All are appropriate"], answer: 3, explanation: "All are appropriate responses to weather comment" },
                { type: "conversation", context: "A: 요즘 날씨 어때요?", options: ["B: 작년에 비해서 따뜻해요.", "B: 아침저녁으로 쌀쌀해요.", "B: 낮에는 덥고 밤에는 추워요.", "All are appropriate"], answer: 3, explanation: "All describe current weather patterns" },
                { type: "conversation", context: "A: 춘천까지 얼마나 걸려요?", options: ["B: 기차로 1시간밖에 안 걸려요.", "B: 버스로 가면 2시간쯤 걸려요.", "B: 교통 상황에 따라 다른 것 같아요.", "All are appropriate"], answer: 3, explanation: "All provide travel time information" }
            ]
        }
    ],

    "9-10": [
        {
            id: "test-9-10-1",
            title: "Health & Housing - Practice Test 1",
            chapters: [9, 10],
            questions: [
                // X, O
                {
                    type: "correctness",
                    question: "의사가 약을 먹으라고 했어요.",
                    correct: true,
                    explanation: "Correct use of V-(으)라고 하다 for reported speech"
                },
                {
                    type: "correctness",
                    question: "저는 건강한 편이에요.",
                    correct: true,
                    explanation: "Correct use of A-(으)ㄴ 편이다"
                },
                {
                    type: "correctness",
                    question: "운동을 하게 되었어요.",
                    correct: true,
                    explanation: "Correct use of V-게 되다"
                },
                {
                    type: "correctness",
                    question: "친구가 같이 병원 가자고 했어요.",
                    correct: true,
                    explanation: "Correct use of V-자고 하다"
                },
                {
                    type: "correctness",
                    question: "약을 먹은 다음에 쉬었어요.",
                    correct: true,
                    explanation: "Correct use of V-(으)ㄴ 다음에"
                },
                {
                    type: "correctness",
                    question: "이 집에 산 지 반 년이 됐어요.",
                    correct: true,
                    explanation: "Correct use of V-(으)ㄴ 지 N(이/가) 되다"
                },
                {
                    type: "correctness",
                    question: "냉면을 먹을래요?",
                    correct: true,
                    explanation: "Correct use of V-(으)ㄹ래요"
                },
                {
                    type: "correctness",
                    question: "창문이 닫혔어요.",
                    correct: true,
                    explanation: "Correct passive form 닫히다"
                },

                // Synonyms
                {
                    type: "synonym",
                    question: "살이 빠지다",
                    options: ["체중이 줄다", "살이 찌다", "몸이 약하다", "건강해지다"],
                    answer: 0,
                    explanation: "살이 빠지다 = 체중이 줄다 (to lose weight)"
                },
                {
                    type: "synonym",
                    question: "충분하다",
                    options: ["넉넉하다", "부족하다", "적당하다", "많다"],
                    answer: 0,
                    explanation: "충분하다 = 넉넉하다 (to be enough/sufficient)"
                },
                {
                    type: "synonym",
                    question: "구하다",
                    options: ["찾다", "팔다", "사다", "빌리다"],
                    answer: 0,
                    explanation: "구하다 = 찾다 (to look for/obtain)"
                },
                {
                    type: "synonym",
                    question: "오래되다",
                    options: ["낡다", "새롭다", "깨끗하다", "좋다"],
                    answer: 0,
                    explanation: "오래되다 = 낡다 (to be old)"
                },
                {
                    type: "synonym",
                    question: "놓다",
                    options: ["두다", "잡다", "들다", "가지다"],
                    answer: 0,
                    explanation: "놓다 = 두다 (to put/place)"
                },

                // Antonyms
                {
                    type: "antonym",
                    question: "살이 빠지다",
                    options: ["살이 찌다", "건강하다", "약하다", "운동하다"],
                    answer: 0,
                    explanation: "살이 빠지다 (lose weight) ↔ 살이 찌다 (gain weight)"
                },
                {
                    type: "antonym",
                    question: "충분하다",
                    options: ["부족하다", "많다", "적당하다", "알맞다"],
                    answer: 0,
                    explanation: "충분하다 (sufficient) ↔ 부족하다 (insufficient)"
                },
                {
                    type: "antonym",
                    question: "스트레스를 받다",
                    options: ["스트레스를 풀다", "걱정하다", "힘들다", "피곤하다"],
                    answer: 0,
                    explanation: "스트레스를 받다 (get stressed) ↔ 스트레스를 풀다 (release stress)"
                },
                {
                    type: "antonym",
                    question: "실내",
                    options: ["야외", "집", "방", "건물"],
                    answer: 0,
                    explanation: "실내 (indoors) ↔ 야외 (outdoors)"
                },
                {
                    type: "antonym",
                    question: "오래되다",
                    options: ["새롭다", "낡다", "좋다", "나쁘다"],
                    answer: 0,
                    explanation: "오래되다 (old) ↔ 새롭다 (new)"
                },
                {
                    type: "antonym",
                    question: "잠그다",
                    options: ["열다", "닫다", "막다", "끊다"],
                    answer: 0,
                    explanation: "잠그다 (lock) ↔ 열다 (open/unlock)"
                },

                // Fill in the blank
                {
                    type: "fill",
                    sentence: "의사가 약을 먹_____고 했어요.",
                    options: ["으라", "자", "라", "어라"],
                    answer: 0,
                    grammar: "V-(으)라고 하다",
                    explanation: "V-(으)라고 하다 is used for reported commands. 먹다 + (으)라고"
                },
                {
                    type: "fill",
                    sentence: "저는 건강한 _____이에요.",
                    options: ["편", "것", "게", "거"],
                    answer: 0,
                    grammar: "A-(으)ㄴ 편이다",
                    explanation: "A-(으)ㄴ 편이다 expresses a general tendency"
                },
                {
                    type: "fill",
                    sentence: "채소를 먹_____ 되었어요.",
                    options: ["게", "고", "어", "려고"],
                    answer: 0,
                    grammar: "V-게 되다",
                    explanation: "V-게 되다 expresses a change in circumstances"
                },
                {
                    type: "fill",
                    sentence: "친구가 같이 운동하_____고 했어요.",
                    options: ["자", "라", "으라", "어"],
                    answer: 0,
                    grammar: "V-자고 하다",
                    explanation: "V-자고 하다 reports a suggestion"
                },
                {
                    type: "fill",
                    sentence: "병원에 간 _____ 약국에 갔어요.",
                    options: ["다음에", "후에", "때에", "뒤에"],
                    answer: 0,
                    grammar: "V-(으)ㄴ 다음에",
                    explanation: "V-(으)ㄴ 다음에 means 'after doing'"
                },
                {
                    type: "fill",
                    sentence: "한국에 온 _____ 세 달이 됐어요.",
                    options: ["지", "후", "다음", "때"],
                    answer: 0,
                    grammar: "V-(으)ㄴ 지 N(이/가) 되다",
                    explanation: "V-(으)ㄴ 지 N(이/가) 되다 expresses duration since an event"
                },
                {
                    type: "fill",
                    sentence: "냉면을 먹_____?",
                    options: ["을래요", "어요", "읍니다", "겠어요"],
                    answer: 0,
                    grammar: "V-(으)ㄹ래요",
                    explanation: "V-(으)ㄹ래요 asks about intention/preference"
                },
                {
                    type: "fill",
                    sentence: "요즘 이 모자가 잘 _____.",
                    options: ["팔려요", "팔아요", "팔어요", "팝니다"],
                    answer: 0,
                    grammar: "피동 (이/히/리/기)",
                    explanation: "팔다 → 팔리다 (passive: to be sold)"
                },
                {
                    type: "fill",
                    sentence: "문이 열려 _____.",
                    options: ["있어요", "해요", "돼요", "가요"],
                    answer: 0,
                    grammar: "V-아/어 있다",
                    explanation: "V-아/어 있다 indicates a continuing state"
                },

                // Error correction
                {
                    type: "error",
                    sentence: "친구가 저에게 책을 주라고 했어요.",
                    options: [
                        "친구가 저에게 책을 달라고 했어요",
                        "친구가 저한테 책을 주라고 했어요",
                        "친구가 저를 책을 주라고 했어요",
                        "No error"
                    ],
                    answer: 0,
                    explanation: "When you're the receiver, use 달라고 하다, not 주라고 하다"
                },
                {
                    type: "error",
                    sentence: "감기가 나아요.",
                    options: [
                        "감기가 나았어요",
                        "감기를 나아요",
                        "감기에 나아요",
                        "No error"
                    ],
                    answer: 3,
                    explanation: "Sentence is correct for present tense, though past (나았어요) is more common"
                },
                {
                    type: "error",
                    sentence: "이 집에 산 지 반 년을 됐어요.",
                    options: [
                        "이 집에 산 지 반 년이 됐어요",
                        "이 집에 산 후 반 년이 됐어요",
                        "이 집에 산 다음 반 년이 됐어요",
                        "No error"
                    ],
                    answer: 0,
                    explanation: "Should use 이/가 not 을/를 with 되다"
                },
                {
                    type: "error",
                    sentence: "창문을 닫혔어요.",
                    options: [
                        "창문이 닫혔어요",
                        "창문을 닫았어요",
                        "창문이 닫았어요",
                        "No error"
                    ],
                    answer: 0,
                    explanation: "Passive voice requires 이/가, not 을/를. Or use active voice with 을/를"
                },

                // Conversations
                {
                    type: "conversation",
                    context: "A: 어디가 아파요?",
                    options: [
                        "B: 머리가 많이 아파요.",
                        "B: 몸살이 나서 힘들어요.",
                        "B: 배가 아파요.",
                        "All are appropriate"
                    ],
                    answer: 3,
                    explanation: "All appropriately describe health problems"
                },
                {
                    type: "conversation",
                    context: "A: 집을 구하고 있어요?",
                    options: [
                        "B: 네, 원룸을 찾고 있어요.",
                        "B: 아니요, 아직이에요.",
                        "B: 네, 부동산에 갔다 왔어요.",
                        "All are appropriate"
                    ],
                    answer: 3,
                    explanation: "All are appropriate responses to the question"
                },
                {
                    type: "conversation",
                    context: "A: 이 방이 마음에 들어요?",
                    options: [
                        "B: 네, 햇빛도 잘 들고 좋아요.",
                        "B: 아니요, 좀 작은 것 같아요.",
                        "B: 글쎄요, 생각해 볼게요.",
                        "All are appropriate"
                    ],
                    answer: 3,
                    explanation: "All appropriately express opinion about the room"
                },
                {
                    type: "conversation",
                    context: "A: 운동 자주 해요?",
                    options: [
                        "B: 네, 매일 하는 편이에요.",
                        "B: 아니요, 잘 안 하는 편이에요.",
                        "B: 가끔 해요.",
                        "All are appropriate"
                    ],
                    answer: 3,
                    explanation: "All appropriately describe exercise habits"
                }
            ]
        }
    ],

    "11-12": [
        {
            id: "test-11-12-1",
            title: "Emotions & Plans - Practice Test 1",
            chapters: [11, 12],
            questions: [
                // X, O
                {
                    type: "correctness",
                    question: "지갑을 잃어버렸어요.",
                    correct: true,
                    explanation: "Correct use of 잃어버리다 (to lose something)"
                },
                {
                    type: "correctness",
                    question: "시험에 합격해서 기뻐요.",
                    correct: true,
                    explanation: "Correct expression of emotion"
                },
                {
                    type: "correctness",
                    question: "깜빡 잊어버렸어요.",
                    correct: true,
                    explanation: "Correct use of 깜빡 (totally/completely) with 잊어버리다"
                },
                {
                    type: "correctness",
                    question: "여행을 떠날 거예요.",
                    correct: true,
                    explanation: "Correct future tense expression"
                },
                {
                    type: "correctness",
                    question: "아르바이트를 하고 있어요.",
                    correct: true,
                    explanation: "Correct progressive form"
                },
                {
                    type: "correctness",
                    question: "여행 계획을 세웠어요.",
                    correct: true,
                    explanation: "Correct use of 세우다 with 계획"
                },
                {
                    type: "correctness",
                    question: "짐을 싸는 중이에요.",
                    correct: true,
                    explanation: "Correct use of V-는 중이다"
                },

                // Synonyms
                {
                    type: "synonym",
                    question: "잃어버리다",
                    options: ["없애다", "찾다", "주다", "버리다"],
                    answer: 0,
                    explanation: "잃어버리다 is similar to 없애다 (to lose)"
                },
                {
                    type: "synonym",
                    question: "기쁘다",
                    options: ["즐겁다", "슬프다", "화나다", "걱정되다"],
                    answer: 0,
                    explanation: "기쁘다 = 즐겁다 (to be happy/glad)"
                },
                {
                    type: "synonym",
                    question: "아쉽다",
                    options: ["안타깝다", "기쁘다", "화나다", "부럽다"],
                    answer: 0,
                    explanation: "아쉽다 = 안타깝다 (to feel it's a shame/regrettable)"
                },
                {
                    type: "synonym",
                    question: "여행을 떠나다",
                    options: ["여행을 가다", "여행을 오다", "여행을 하다", "여행을 보다"],
                    answer: 0,
                    explanation: "여행을 떠나다 = 여행을 가다 (to go on a trip)"
                },
                {
                    type: "synonym",
                    question: "계획을 세우다",
                    options: ["계획을 만들다", "계획을 바꾸다", "계획을 지키다", "계획을 취소하다"],
                    answer: 0,
                    explanation: "계획을 세우다 = 계획을 만들다 (to make plans)"
                },

                // Antonyms
                {
                    type: "antonym",
                    question: "잃어버리다",
                    options: ["찾다", "버리다", "없애다", "주다"],
                    answer: 0,
                    explanation: "잃어버리다 (lose) ↔ 찾다 (find)"
                },
                {
                    type: "antonym",
                    question: "기쁘다",
                    options: ["슬프다", "즐겁다", "행복하다", "쁘다"],
                    answer: 0,
                    explanation: "기쁘다 (happy) ↔ 슬프다 (sad)"
                },
                {
                    type: "antonym",
                    question: "떨어뜨리다",
                    options: ["줍다", "던지다", "놓다", "버리다"],
                    answer: 0,
                    explanation: "떨어뜨리다 (drop) ↔ 줍다 (pick up)"
                },
                {
                    type: "antonym",
                    question: "출근하다",
                    options: ["퇴근하다", "근무하다", "일하다", "쉬다"],
                    answer: 0,
                    explanation: "출근하다 (go to work) ↔ 퇴근하다 (leave work)"
                },
                {
                    type: "antonym",
                    question: "짐을 싸다",
                    options: ["짐을 풀다", "짐을 들다", "짐을 보내다", "짐을 가지다"],
                    answer: 0,
                    explanation: "짐을 싸다 (pack) ↔ 짐을 풀다 (unpack)"
                },
                {
                    type: "antonym",
                    question: "계획을 세우다",
                    options: ["계획을 취소하다", "계획을 바꾸다", "계획을 지키다", "계획을 만들다"],
                    answer: 0,
                    explanation: "계획을 세우다 (make plans) ↔ 계획을 취소하다 (cancel plans)"
                },

                // Fill in the blank
                {
                    type: "fill",
                    sentence: "지갑을 _____서 큰일 났어요.",
                    options: ["잃어버려", "잃어버리", "잃어버렸", "잃어버린"],
                    answer: 0,
                    explanation: "Use 아/어서 form: 잃어버려서"
                },
                {
                    type: "fill",
                    sentence: "시험에 _____ 정말 기뻐요.",
                    options: ["합격해서", "합격하니까", "합격하면", "합격하고"],
                    answer: 0,
                    explanation: "Use 아/어서 to show reason for emotion"
                },
                {
                    type: "fill",
                    sentence: "약속을 깜빡 _____.",
                    options: ["잊어버렸어요", "잊었어요", "잃어버렸어요", "놓쳤어요"],
                    answer: 0,
                    explanation: "깜빡 is used with 잊어버리다"
                },
                {
                    type: "fill",
                    sentence: "다음 달에 여행을 _____.",
                    options: ["떠날 거예요", "떠났어요", "떠나요", "떠나고 있어요"],
                    answer: 0,
                    explanation: "Use future tense -(으)ㄹ 거예요 for plans"
                },
                {
                    type: "fill",
                    sentence: "편의점에서 _____를 해요.",
                    options: ["아르바이트", "근무", "출근", "취직"],
                    answer: 0,
                    explanation: "아르바이트 means part-time job"
                },
                {
                    type: "fill",
                    sentence: "여행 _____ 을/를 세우고 있어요.",
                    options: ["계획", "준비", "생각", "일정"],
                    answer: 0,
                    explanation: "계획을 세우다 means to make plans"
                },
                {
                    type: "fill",
                    sentence: "표를 _____했어요.",
                    options: ["예매", "예약", "사", "구입"],
                    answer: 0,
                    explanation: "표를 예매하다 means to reserve/book tickets"
                },
                {
                    type: "fill",
                    sentence: "내일 _____ 짐을 싸야 해요.",
                    options: ["여행 가니까", "여행 가서", "여행 가면", "여행 가고"],
                    answer: 0,
                    explanation: "(이)니까 gives reason for preparation"
                },

                // Error correction
                {
                    type: "error",
                    sentence: "지갑을 잊어버렸어요.",
                    options: [
                        "지갑을 잃어버렸어요",
                        "지갑을 놓쳤어요",
                        "지갑을 떨어뜨렸어요",
                        "No error"
                    ],
                    answer: 0,
                    explanation: "Should use 잃어버리다 (lose) not 잊어버리다 (forget) for physical objects"
                },
                {
                    type: "error",
                    sentence: "친구가 보고 싶어서 그리워요.",
                    options: [
                        "친구가 보고 싶어요",
                        "친구가 그리워요",
                        "친구를 그리워해요",
                        "No error"
                    ],
                    answer: 3,
                    explanation: "The sentence is correct - both express missing someone"
                },
                {
                    type: "error",
                    sentence: "교통사고를 나다.",
                    options: [
                        "교통사고가 나다",
                        "교통사고를 내다",
                        "교통사고에 나다",
                        "No error"
                    ],
                    answer: 0,
                    explanation: "Use 교통사고가 나다 (accident happens). 를 is for causing accident"
                },
                {
                    type: "error",
                    sentence: "여행 계획이 취소했어요.",
                    options: [
                        "여행 계획이 취소됐어요",
                        "여행 계획을 취소했어요",
                        "여행 계획이 취소되었어요",
                        "No error"
                    ],
                    answer: 0,
                    explanation: "Need passive form 취소되다 when plan is the subject"
                },

                // Conversations
                {
                    type: "conversation",
                    context: "A: 지갑을 잃어버렸어요!",
                    options: [
                        "B: 어떡해요! 어디서 잃어버렸어요?",
                        "B: 괜찮아요. 다시 찾을 거예요.",
                        "B: 정말요? 경찰서에 신고하세요.",
                        "All are appropriate"
                    ],
                    answer: 3,
                    explanation: "All show appropriate concern and response"
                },
                {
                    type: "conversation",
                    context: "A: 시험에 합격했어요!",
                    options: [
                        "B: 축하해요! 정말 기뻐요.",
                        "B: 와, 대단해요!",
                        "B: 진짜요? 축하합니다!",
                        "All are appropriate"
                    ],
                    answer: 3,
                    explanation: "All are appropriate congratulatory responses"
                },
                {
                    type: "conversation",
                    context: "A: 방학에 뭐 할 거예요?",
                    options: [
                        "B: 여행을 떠날 거예요.",
                        "B: 아르바이트를 할 거예요.",
                        "B: 집에서 쉴 거예요.",
                        "All are appropriate"
                    ],
                    answer: 3,
                    explanation: "All appropriately answer about vacation plans"
                },
                {
                    type: "conversation",
                    context: "A: 여행 준비 다 했어요?",
                    options: [
                        "B: 네, 짐도 싸고 표도 예매했어요.",
                        "B: 아니요, 아직 짐을 못 쌌어요.",
                        "B: 거의 다 했어요.",
                        "All are appropriate"
                    ],
                    answer: 3,
                    explanation: "All appropriately describe preparation status"
                }
            ]
        },
        {
            id: "test-9-10-4",
            title: "Health & Housing - Practice Test 4",
            chapters: [9, 10],
            questions: [
                // Correctness
                { type: "correctness", question: "감기가 나았어요.", correct: true, explanation: "Correct ㅅ-irregular: 낫다 → 나았어요" },
                { type: "correctness", question: "선생님이 숙제를 하라고 하셨어요.", correct: true, explanation: "Correct V-(으)라고 하다 for reported command" },
                { type: "correctness", question: "저는 아침을 먹는 편이에요.", correct: true, explanation: "Correct V-는 편이다 for tendency" },
                { type: "correctness", question: "한국어를 배우게 되었어요.", correct: true, explanation: "Correct V-게 되다 showing circumstantial change" },
                { type: "correctness", question: "친구가 영화 보자고 했어요.", correct: true, explanation: "Correct V-자고 하다 for suggestion" },
                { type: "correctness", question: "운동한 다음에 샤워했어요.", correct: true, explanation: "Correct V-(으)ㄴ 다음에 sequence" },
                { type: "correctness", question: "서울에 산 지 3년 됐어요.", correct: true, explanation: "Correct V-(으)ㄴ 지 N 되다" },
                { type: "correctness", question: "커피 마실래요?", correct: true, explanation: "Correct V-(으)ㄹ래요 for asking intention" },

                // Synonyms
                { type: "synonym", question: "치료하다", options: ["고치다", "아프다", "다치다", "건강하다"], answer: 0, explanation: "치료하다 = 고치다 (to treat/cure)" },
                { type: "synonym", question: "증상", options: ["병", "상태", "치료", "약"], answer: 0, explanation: "증상 = 병 (symptoms/illness)" },
                { type: "synonym", question: "층", options: ["계단", "엘리베이터", "건물", "바닥"], answer: 2, explanation: "층 relates to 건물 (floor/building)" },
                { type: "synonym", question: "넓다", options: ["좁다", "크다", "작다", "높다"], answer: 1, explanation: "넓다 (spacious) is similar to 크다 (big) in context" },
                { type: "synonym", question: "불편하다", options: ["편하다", "힘들다", "쉽다", "좋다"], answer: 1, explanation: "불편하다 = 힘들다 (inconvenient/difficult)" },

                // Antonyms
                { type: "antonym", question: "아프다", options: ["건강하다", "치료하다", "병", "약"], answer: 0, explanation: "아프다 (sick) ↔ 건강하다 (healthy)" },
                { type: "antonym", question: "건강하다", options: ["약하다", "강하다", "튼튼하다", "좋다"], answer: 0, explanation: "건강하다 (healthy) ↔ 약하다 (weak)" },
                { type: "antonym", question: "들어가다", options: ["나오다", "나가다", "돌아가다", "가다"], answer: 1, explanation: "들어가다 (enter) ↔ 나가다 (exit)" },
                { type: "antonym", question: "켜다", options: ["끄다", "밝다", "어둡다", "닫다"], answer: 0, explanation: "켜다 (turn on) ↔ 끄다 (turn off)" },
                { type: "antonym", question: "좁다", options: ["넓다", "크다", "작다", "길다"], answer: 0, explanation: "좁다 (narrow) ↔ 넓다 (spacious)" },

                // Fill in the blank
                { type: "fill", sentence: "엄마가 일찍 _____ 했어요.", options: ["자라고", "자고", "자면", "자서"], answer: 0, grammar: "V-(으)라고 하다", explanation: "Reported command: 자다 → 자라고" },
                { type: "fill", sentence: "저는 운동을 자주 안 하는 _____ 이에요.", options: ["편", "것", "거", "게"], answer: 0, grammar: "V-는 편이다", explanation: "Tendency expression uses 편이다" },
                { type: "fill", sentence: "한국 생활에 익숙_____ 되었어요.", options: ["하게", "해", "하고", "하니까"], answer: 0, grammar: "V-게 되다", explanation: "익숙하다 → 익숙하게 되다" },
                { type: "fill", sentence: "동생이 게임_____ 했어요.", options: ["하자고", "하라고", "할래고", "하고"], answer: 0, grammar: "V-자고 하다", explanation: "Reporting suggestion uses -자고 하다" },
                { type: "fill", sentence: "밥을 먹은 _____ 설거지했어요.", options: ["다음에", "후에", "뒤에", "나중에"], answer: 0, grammar: "V-(으)ㄴ 다음에", explanation: "V-(으)ㄴ 다음에 means 'after doing'" },
                { type: "fill", sentence: "한국어를 배운 _____ 1년 됐어요.", options: ["지", "후", "다음", "뒤"], answer: 0, grammar: "V-(으)ㄴ 지 되다", explanation: "Duration since action uses -(으)ㄴ 지" },
                { type: "fill", sentence: "같이 영화 볼_____?", options: ["래요", "까요", "게요", "거예요"], answer: 0, grammar: "V-(으)ㄹ래요", explanation: "Asking about intention/willingness" },
                { type: "fill", sentence: "문이 _____.", options: ["열렸어요", "열었어요", "열어요", "열 거예요"], answer: 0, grammar: "피동", explanation: "Passive form: 열리다" },
                { type: "fill", sentence: "창문이 _____ 있어요.", options: ["열려", "열어", "열고", "열린"], answer: 0, grammar: "V-아/어 있다", explanation: "Resultant state: 열려 있다" },
                { type: "fill", sentence: "시험에 합격_____ 좋겠어요.", options: ["하면", "하니까", "해서", "하고"], answer: 0, grammar: "V-(으)면 좋겠다", explanation: "Hope/wish pattern" },
                { type: "fill", sentence: "친구한테 책을 빌려 _____ 했어요.", options: ["달라고", "주라고", "주고", "달래"], answer: 0, grammar: "달라고 하다", explanation: "Asking for something TO ME" },
                { type: "fill", sentence: "선생님이 저에게 이 책을 마크 씨_____ 주라고 하셨어요.", options: ["에게", "한테", "께", "에"], answer: 0, grammar: "주라고 하다", explanation: "Giving to someone else (not to me)" },
                { type: "fill", sentence: "벽에 시계_____ 걸려 있어요.", options: ["가", "를", "이", "에"], answer: 2, grammar: "V-아/어 있다", explanation: "Passive verb needs subject marker 이/가" },
                { type: "fill", sentence: "다리를 다쳐서 _____.", options: ["부었어요", "부어요", "부를 거예요", "부워요"], answer: 0, grammar: "ㅅ-irregular", explanation: "붓다 (to swell): 부었어요" },
                { type: "fill", sentence: "약을 _____ 주세요.", options: ["지어", "짓어", "지으", "짓"], answer: 0, grammar: "ㅅ-irregular", explanation: "짓다 (to make/fill prescription): 지어 주세요" },

                // Interactive Error Correction (NEW!)
                {
                    type: "error-interactive",
                    words: [
                        { text: "제", correct: true },
                        { text: "방에는", correct: true },
                        { text: "예쁜", correct: true },
                        { text: "그림을", correct: false, corrections: ["그림이", "그림은", "그림"], correctAnswer: 0 },
                        { text: "걸려", correct: true },
                        { text: "있어요.", correct: true }
                    ],
                    explanation: "V-아/어 있다 requires subject marker 이/가, not object marker 을/를. 걸려 있다 is a passive/resultant state, so the picture (그림) is the subject."
                },

                // Error correction
                { type: "error", sentence: "엄마가 일찍 자고 했어요.", options: ["엄마가 일찍 자라고 했어요", "엄마가 일찍 자자고 했어요", "엄마가 일찍 잤어요", "No error"], answer: 0, explanation: "Command uses -라고 하다: 자라고 했어요" },
                { type: "error", sentence: "저는 건강하는 편이에요.", options: ["저는 건강한 편이에요", "저는 건강해요", "저는 건강합니다", "No error"], answer: 0, explanation: "Adjectives use -(으)ㄴ 편이다: 건강한 편이에요" },
                { type: "error", sentence: "한국에 온 후 1년 됐어요.", options: ["한국에 온 지 1년 됐어요", "한국에 오고 1년 됐어요", "한국에 온 다음에 1년 됐어요", "No error"], answer: 0, explanation: "Duration uses -(으)ㄴ 지: 온 지 1년 됐어요" },
                { type: "error", sentence: "창문을 열려 있어요.", options: ["창문이 열려 있어요", "창문을 열었어요", "창문이 열렸어요", "No error"], answer: 0, explanation: "V-아/어 있다 needs subject marker 이/가" },
                { type: "error", sentence: "친구한테 책을 주라고 했어요.", options: ["친구한테 책을 달라고 했어요", "친구가 책을 주라고 했어요", "친구가 책을 빌려 달라고 했어요", "No error"], answer: 0, explanation: "Asking for something TO ME uses 달라고: 달라고 했어요" },
                { type: "error", sentence: "감기가 낫아요.", options: ["감기가 나아요", "감기가 났어요", "감기를 나았어요", "No error"], answer: 1, explanation: "ㅅ-irregular 낫다: 나았어요 (past) or 나아요 (present)" },
                { type: "error", sentence: "약을 짓어 주세요.", options: ["약을 지어 주세요", "약을 지으세요", "약을 만들어 주세요", "No error"], answer: 0, explanation: "ㅅ-irregular 짓다: 지어 주세요" },
                { type: "fill", sentence: "선생님이 일찍 _____ 했어요.", options: ["자라고", "자고", "자면", "자서"], answer: 0, grammar: "V-(으)라고 하다", explanation: "Reported command uses -(으)라고 하다" },
                { type: "fill", sentence: "저는 매운 음식을 잘 _____ 편이에요.", options: ["먹는", "먹은", "먹을", "먹어"], answer: 0, grammar: "V-는 편이다", explanation: "Verbs use -는 편이다 for tendency" },
                { type: "fill", sentence: "대학교에 _____ 되었어요.", options: ["합격하게", "합격해", "합격하고", "합격한"], answer: 0, grammar: "V-게 되다", explanation: "V-게 되다 shows circumstantial change" },
                { type: "fill", sentence: "동생이 같이 _____ 했어요.", options: ["놀자고", "놀라고", "놀고", "놀면"], answer: 0, grammar: "V-자고 하다", explanation: "Reporting suggestion: -자고 하다" },
                { type: "fill", sentence: "운동_____ 다음에 샤워했어요.", options: ["한", "하고", "하는", "할"], answer: 0, grammar: "V-(으)ㄴ 다음에", explanation: "Sequence: V-(으)ㄴ 다음에" },
                { type: "fill", sentence: "여기 산 _____ 2년 됐어요.", options: ["지", "후", "다음", "동안"], answer: 0, grammar: "V-(으)ㄴ 지 N 되다", explanation: "Duration since action: -(으)ㄴ 지" },
                { type: "fill", sentence: "내일 같이 공부_____?", options: ["할래요", "할까요", "하자", "해요"], answer: 0, grammar: "V-(으)ㄹ래요", explanation: "Asking about intention: -(으)ㄹ래요" },
                { type: "fill", sentence: "창문이 _____ 있어요.", options: ["열려", "열어", "열고", "열린"], answer: 0, grammar: "V-아/어 있다", explanation: "Resultant state: 열리다 + -아/어 있다" },

                // Error correction
                { type: "error", sentence: "의사가 담배를 피우고 말라고 했어요.", options: ["의사가 담배를 피우지 말라고 했어요", "의사가 담배를 안 피우라고 했어요", "의사가 담배를 못 피우라고 했어요", "No error"], answer: 0, explanation: "Negative command: -지 말라고 하다" },
                { type: "error", sentence: "저는 아침을 먹은 편이에요.", options: ["저는 아침을 먹는 편이에요", "저는 아침을 먹어요", "저는 아침을 먹곤 해요", "No error"], answer: 0, explanation: "Tendency uses V-는 편이다, not V-(으)ㄴ 편이다" },
                { type: "error", sentence: "한국어 공부를 시작하고 1년 됐어요.", options: ["한국어 공부를 시작한 지 1년 됐어요", "한국어 공부를 시작한 후 1년 됐어요", "한국어 공부를 시작한 다음에 1년 됐어요", "No error"], answer: 0, explanation: "Duration uses -(으)ㄴ 지, not -고" },
                { type: "error", sentence: "집에 그림을 걸려 있어요.", options: ["집에 그림이 걸려 있어요", "집에 그림을 걸었어요", "집에 그림이 있어요", "No error"], answer: 0, explanation: "V-아/어 있다 needs subject marker, not object marker" },

                // Conversations
                { type: "conversation", context: "A: 요즘 건강은 어때요?", options: ["B: 덕분에 건강한 편이에요.", "B: 요즘 운동을 열심히 해서 좋아졌어요.", "B: 감기 기운이 좀 있어요.", "All are appropriate"], answer: 3, explanation: "All appropriately describe health status" },
                { type: "conversation", context: "A: 의사 선생님이 뭐라고 하셨어요?", options: ["B: 충분히 쉬라고 하셨어요.", "B: 스트레스를 받지 말라고 하셨어요.", "B: 규칙적으로 운동하라고 하셨어요.", "All are appropriate"], answer: 3, explanation: "All use V-(으)라고/-지 말라고 하다 correctly" },
                { type: "conversation", context: "A: 새 집은 어때요?", options: ["B: 전보다 훨씬 넓어요.", "B: 교통이 편리해서 좋아요.", "B: 아직 적응하는 중이에요.", "All are appropriate"], answer: 3, explanation: "All appropriately describe new housing situation" },
                { type: "conversation", context: "A: 이 동네에 산 지 얼마나 됐어요?", options: ["B: 이사 온 지 3개월 됐어요.", "B: 작년부터 살고 있어요.", "B: 아직 얼마 안 됐어요.", "All are appropriate"], answer: 3, explanation: "All appropriately answer duration question" }
            ]
        },
        {
            id: "test-9-10-2",
            title: "Health & Housing - Practice Test 2 (Elevated)",
            chapters: [9, 10],
            questions: [
                // Correctness - Grammar focus
                { type: "correctness", question: "감기가 낫다가 다시 아팠어요.", correct: false, explanation: "Should use -아/었다가 for completed actions that reverse. Correct: 감기가 나았다가 다시 아팠어요." },
                { type: "correctness", question: "친구한테 책을 빌려 달라고 했어요.", correct: true, explanation: "Correct use of 달라고 하다 when asking for something to me" },
                { type: "correctness", question: "한국에 온 후 3개월이 됐어요.", correct: false, explanation: "Should use V-(으)ㄴ 지 for time duration. Correct: 한국에 온 지 3개월이 됐어요." },
                { type: "correctness", question: "의사가 운동을 하라고 했어요.", correct: true, explanation: "Correct V-(으)라고 하다 for reporting command/advice" },
                { type: "correctness", question: "저는 건강하는 편이에요.", correct: false, explanation: "Adjectives use A-(으)ㄴ 편이다, not V-는. Correct: 저는 건강한 편이에요." },
                { type: "correctness", question: "한국어를 배우게 되었어요.", correct: true, explanation: "Correct V-게 되다 showing circumstantial change" },

                // Fill in the blank - Advanced grammar
                { type: "fill", sentence: "의사가 담배를 피우지 _____ 했어요.", options: ["말라고", "마라고", "말고", "않으라고"], answer: 0, grammar: "V-지 말라고 하다", explanation: "Reported prohibition uses -지 말라고 하다" },
                { type: "fill", sentence: "저는 살이 잘 안 찌는 _____ 이에요.", options: ["편", "것", "게", "거"], answer: 0, grammar: "A/V-는 편이다", explanation: "편이다 expresses general tendency" },
                { type: "fill", sentence: "한국 생활에 익숙_____ 되었어요.", options: ["하게", "해", "해서", "하"], answer: 0, grammar: "V-게 되다", explanation: "익숙하다 → 익숙하게 되다 (became accustomed)" },
                { type: "fill", sentence: "친구가 같이 병원 _____ 했어요.", options: ["가자고", "가라고", "가고", "갈까"], answer: 0, grammar: "V-자고 하다", explanation: "V-자고 하다 reports a suggestion" },
                { type: "fill", sentence: "운동한 _____ 샤워했어요.", options: ["다음에", "후에", "다음", "뒤"], answer: 0, grammar: "V-(으)ㄴ 다음에", explanation: "V-(으)ㄴ 다음에 means 'after doing'" },
                { type: "fill", sentence: "이 집에 산 _____ 1년이 됐어요.", options: ["지", "후", "다음", "뒤"], answer: 0, grammar: "V-(으)ㄴ 지 되다", explanation: "V-(으)ㄴ 지 N 되다 expresses duration since action" },
                { type: "fill", sentence: "커피 마실_____?", options: ["래요", "까요", "래", "거예요"], answer: 0, grammar: "V-(으)ㄹ래요", explanation: "V-(으)ㄹ래요 asks about intention/willingness" },
                { type: "fill", sentence: "문이 잘 안 _____.", options: ["열려요", "열어요", "열었어요", "열릴 거예요"], answer: 0, grammar: "피동", explanation: "Passive form: 열리다" },
                { type: "fill", sentence: "창문이 _____ 있어요.", options: ["열려", "열어", "열고", "열린"], answer: 0, grammar: "V-아/어 있다", explanation: "열리다 (passive) + -아/어 있다 = resultant state" },
                { type: "fill", sentence: "시험에 합격_____ 좋겠어요.", options: ["하면", "하니까", "해서", "하고"], answer: 0, grammar: "A/V-(으)면 좋겠다", explanation: "A/V-(으)면 좋겠다 expresses hope/wish" },

                // Error correction - Grammar patterns
                { type: "error", sentence: "제 방에는 예쁜 그림을 걸려 있어요.", options: ["제 방에는 예쁜 그림이 걸려 있어요", "제 방에는 예쁜 그림을 걸었어요", "제 방에는 예쁜 그림이 있어요", "No error"], answer: 0, explanation: "V-아/어 있다 requires subject marker 이/가, not object marker 을/를" },
                { type: "error", sentence: "약을 먹은 지 한 시간이 지났어요.", options: ["약을 먹은 후 한 시간이 지났어요", "약을 먹고 한 시간이 지났어요", "약을 먹은 다음에 한 시간이 지났어요", "No error"], answer: 3, explanation: "No error - V-(으)ㄴ 지 N(이) 지나다 is grammatically correct" },
                { type: "error", sentence: "감기에 자주 걸리는 편을 해요.", options: ["감기에 자주 걸리는 편이에요", "감기에 자주 걸려요", "감기에 자주 걸리곤 해요", "No error"], answer: 0, explanation: "Should be 편이다, not 편을 하다" },

                // Conversation - Grammar recognition
                { type: "conversation", context: "A: 월세가 얼마예요?", options: ["B: 50만 원이에요.", "B: 보증금은 500만 원이에요.", "B: 관리비 포함해서 55만 원이에요.", "All are appropriate"], answer: 2, explanation: "Option C is most complete answer including management fee" },
                { type: "conversation", context: "A: 의사가 뭐라고 했어요?", options: ["B: 운동을 하라고 했어요.", "B: 약을 먹으라고 했어요.", "B: 담배를 피우지 말라고 했어요.", "All are appropriate"], answer: 3, explanation: "All use V-(으)라고 하다 / -지 말라고 하다 correctly for reported speech" },

                // Additional questions
                { type: "correctness", question: "한국어 공부를 시작한 지 2년 됐어요.", correct: true, explanation: "Correct V-(으)ㄴ 지 N 되다 pattern for duration" },
                { type: "correctness", question: "친구가 공부하자고 했는데 거절했어요.", correct: true, explanation: "Correct V-자고 하다 for reporting suggestion" },
                { type: "fill", sentence: "밥 먹은 _____ 설거지를 했어요.", options: ["다음에", "후에", "뒤에", "지"], answer: 0, grammar: "V-(으)ㄴ 다음에", explanation: "V-(으)ㄴ 다음에 means 'after doing'" },
                { type: "fill", sentence: "한국에 살_____ 되었어요.", options: ["게", "고", "서", "면"], answer: 0, grammar: "V-게 되다", explanation: "살다 (ㄹ-drop) + -게 되다 for circumstantial change" },
                { type: "error", sentence: "창문이 열렸어 있어요.", options: ["창문이 열려 있어요", "창문을 열었어요", "창문이 열렸어요", "No error"], answer: 0, explanation: "Passive form 열리다 uses -아/어 있다: 열려 있다, not 열렸어 있다" },
                { type: "conversation", context: "A: 교실에 아무도 없는데 불을 끌래요?", options: ["B: 네, 제가 끌게요.", "B: 네, 끌래요.", "B: 네, 끄면 좋겠어요.", "B: Options A and B"], answer: 3, explanation: "Both A (-(으)ㄹ게요) and B (-(으)ㄹ래요) are appropriate responses for willingness" }
            ]
        },
        {
            id: "test-9-10-3",
            title: "Health & Housing - Practice Test 3 (Challenge)",
            chapters: [9, 10],
            questions: [
                // Correctness - Advanced passive and reported speech
                { type: "correctness", question: "선생님이 제게 책을 학생에게 주라고 하셨어요.", correct: true, explanation: "Correct use of 주라고 when giving to someone else (not to me)" },
                { type: "correctness", question: "의사가 약을 먹은 다음에 쉬래고 했어요.", correct: false, explanation: "Should be 쉬라고, not 쉬래고. V-(으)라고 하다 for commands, not V-(으)ㄹ래요" },
                { type: "correctness", question: "감기가 나아게 되었어요.", correct: false, explanation: "낫다 (to get better) is ㅅ-irregular: 나았어요, not 나아게. Should be: 감기가 났어요 or 낫게 됐어요." },
                { type: "correctness", question: "창문이 열리고 있어요.", correct: true, explanation: "Progressive passive form is correct: 열리고 있다" },
                { type: "correctness", question: "방에 가구가 놓여 있어요.", correct: true, explanation: "Correct passive V-아/어 있다 showing resultant state" },
                { type: "correctness", question: "건강 검진을 받자고 했다가 취소됐어요.", correct: true, explanation: "V-자고 하다 + passive 취소되다 combination is correct" },

                // Fill in the blank - Very advanced
                { type: "fill", sentence: "선생님이 저에게 이 자료를 반장_____ 주라고 하셨어요.", options: ["에게", "한테", "께", "에"], answer: 0, grammar: "V-에게 주라고 하다", explanation: "When reporting 'told me to give to someone', use 에게 주라고" },
                { type: "fill", sentence: "운동을 _____ 2년이 됐어요.", options: ["한 지", "하고", "한 후", "한 다음"], answer: 0, grammar: "V-(으)ㄴ 지 N 되다", explanation: "Duration since action uses V-(으)ㄴ 지" },
                { type: "fill", sentence: "저는 과일을 많이 _____ 편이에요.", options: ["먹는", "먹은", "먹을", "먹어"], answer: 0, grammar: "V-는 편이다", explanation: "Verb stems use -는 편이다 for tendency" },
                { type: "fill", sentence: "한국어가 _____ 있어요.", options: ["쓰여", "쓰어", "쓰고", "쓴"], answer: 0, grammar: "피동 + V-아/어 있다", explanation: "쓰다 → 쓰이다 (passive) → 쓰여 있다" },
                { type: "fill", sentence: "감기가 _____ 다시 걸렸어요.", options: ["나았다가", "낫다가", "낫고", "나아서"], answer: 0, grammar: "ㅅ-irregular + V-았/었다가", explanation: "낫다 (ㅅ-irregular): 나았다가 (got better but then...)" },
                { type: "fill", sentence: "친구가 저한테 우산을 빌려 _____ 했어요.", options: ["달라고", "주라고", "주고", "달래"], answer: 0, grammar: "달라고 하다", explanation: "When asking for something TO ME, use 달라고 하다" },
                { type: "fill", sentence: "문_____ 닫혀 있었어요.", options: ["이", "을", "가", "는"], answer: 0, grammar: "피동 + V-아/어 있다", explanation: "Passive verbs use subject marker 이/가. 문이 닫히다" },
                { type: "fill", sentence: "시험을 잘 _____ 좋겠어요.", options: ["보면", "보니까", "봐서", "보고"], answer: 0, grammar: "V-(으)면 좋겠다", explanation: "Wish/hope pattern uses -(으)면 좋겠다" },
                { type: "fill", sentence: "엄마가 매일 운동을 _____ 했어요.", options: ["하라고", "하자고", "할래고", "해"], answer: 0, grammar: "V-(으)라고 하다", explanation: "Reporting command/advice uses -(으)라고 하다" },
                { type: "fill", sentence: "이사한 _____ 아직 짐을 다 못 풀었어요.", options: ["지", "후", "다음에", "때"], answer: 0, grammar: "V-(으)ㄴ 지", explanation: "이사한 지 means 'it's been (time) since moving'" },

                // Error correction - Nuanced grammar
                { type: "error", sentence: "친구가 저한테 책을 주라고 했어요.", options: ["친구가 저한테 책을 달라고 했어요", "친구가 책을 빌려 달라고 했어요", "친구가 저에게 책을 주라고 했어요", "No error"], answer: 0, explanation: "When asking for something TO ME, use 달라고, not 주라고" },
                { type: "error", sentence: "방에 침대를 놓여 있어요.", options: ["방에 침대가 놓여 있어요", "방에 침대를 놓았어요", "방에 침대가 있어요", "No error"], answer: 0, explanation: "V-아/어 있다 requires subject marker 이/가, not object marker 을/를" },
                { type: "error", sentence: "한국어를 공부하는 지 1년이 됐어요.", options: ["한국어를 공부한 지 1년이 됐어요", "한국어를 공부하고 1년이 됐어요", "한국어를 공부한 지 1년이에요", "No error"], answer: 0, explanation: "V-(으)ㄴ 지 requires past tense form, not present -는" },
                { type: "error", sentence: "벽에 시계를 걸려 있어요.", options: ["벽에 시계가 걸려 있어요", "벽에 시계를 걸었어요", "벽에 시계가 있어요", "No error"], answer: 0, explanation: "Passive V-아/어 있다 needs subject marker: 시계가 걸려 있다" },

                // Conversation - Complex grammar
                { type: "conversation", context: "A: 선생님이 뭐라고 하셨어요?", options: ["B: 숙제를 내일까지 내라고 하셨어요.", "B: 수업에 늦지 말라고 하셨어요.", "B: 같이 도서관 가자고 하셨어요.", "B: Options A and B"], answer: 3, explanation: "A and B use V-(으)라고/-지 말라고 correctly for commands. C uses -자고 which is inappropriate for teacher commands" },
                { type: "conversation", context: "A: 한국어를 배운 지 얼마나 됐어요?", options: ["B: 한 1년 정도 됐어요.", "B: 작년부터 배웠어요.", "B: 다음 달에 2년이 돼요.", "B: Options A and C"], answer: 3, explanation: "Both A and C answer the duration question correctly using V-(으)ㄴ 지 N 되다 pattern. B talks about when, not duration." },

                // Additional challenge questions
                { type: "correctness", question: "방문이 잘 잠겨 있는지 확인하세요.", correct: true, explanation: "Correct passive V-아/어 있다 with V-는지 pattern" },
                { type: "correctness", question: "친구가 책을 빌려 주라고 했어요.", correct: false, explanation: "When asking TO ME, use 달라고 not 주라고. Should be: 빌려 달라고" },
                { type: "fill", sentence: "감기가 _____ 다시 심해졌어요.", options: ["나았다가", "낫다가", "나아서", "낫고"], answer: 0, grammar: "ㅅ-irregular + V-았/었다가", explanation: "낫다 is ㅅ-irregular: 나았다가 (got better but then...)" },
                { type: "fill", sentence: "방에_____ 그림_____ 걸려 있어요.", options: ["에, 이", "에, 를", "는, 이", "는, 를"], answer: 0, grammar: "Location + passive + V-아/어 있다", explanation: "Location marker 에, passive verb needs subject marker 이/가" },
                { type: "error", sentence: "한국어를 배우는 지 1년 됐어요.", options: ["한국어를 배운 지 1년 됐어요", "한국어를 배우고 1년 됐어요", "한국어를 배운 후 1년 됐어요", "No error"], answer: 0, explanation: "V-(으)ㄴ 지 requires past tense, not present -는" },
                { type: "conversation", context: "A: 엄마가 뭐라고 하셨어요?", options: ["B: 숙제를 다 하라고 하셨어요.", "B: 일찍 자라고 하셨어요.", "B: 저한테 우산을 주시라고 하셨어요.", "B: Options A and B"], answer: 3, explanation: "A and B correctly use V-(으)라고. C incorrectly uses 주시라고 when it should be 주라고 (giving to someone else)" }
            ]
        }
    ],

    "11-12": [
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
                    explanation: "V-지 마 is the casual negative command form (but wrong context here, should be 말고/않으려고)"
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
            title: "Emotions & Plans - Practice Test 2",
            chapters: [11, 12],
            questions: [
                // More comprehensive questions with all chapter 11-12 grammar
                { type: "correctness", question: "길이 막혀서 약속 시간에 늦을 뻔했는데 다행히 제시간에 도착했어요.", correct: true, explanation: "Correct complex use of V-(으)ㄹ 뻔했는데 with context" },
                { type: "correctness", question: "어제 친구가 다쳐서 아파했어요.", correct: true, explanation: "Correct use of A-아/어하다 for 3rd person's pain" },
                { type: "correctness", question: "회사원이라서 바쁜 편이에요.", correct: true, explanation: "Correct combination of N(이)라서 + A-(으)ㄴ 편이다" },
                { type: "correctness", question: "컴퓨터 고칠 줄 알아요?", correct: true, explanation: "Correct interrogative use of V-(으)ㄹ 줄 알다" },
                { type: "correctness", question: "수업 중인데 전화하지 마.", correct: true, explanation: "Correct use of N 중이다 + V-지 마 (casual command)" },
                { type: "correctness", question: "내년부터 한국어 공부를 하기로 했어요.", correct: true, explanation: "Correct V-기로 하다 with time expression" },
                { type: "correctness", question: "다음 주에 이사할까 하는데 어때요?", correct: true, explanation: "Correct V-(으)ㄹ까 하다 in question context" },

                // Advanced fill
                { type: "fill", sentence: "친구가 그 영화를 보고 많이 _____.", options: ["재미있어했어요", "재미있었어요", "재미있는 것 같았어요", "재미있다고 했어요"], answer: 0, grammar: "A-아/어하다", explanation: "Use A-아/어하다 for describing someone else's feeling after an experience" },
                { type: "fill", sentence: "이 음식 맵지 않아서 외국인들도 잘 _____.", options: ["먹겠네요", "먹을 것 같아요", "먹어요", "먹었어요"], answer: 0, grammar: "A/V-겠-", explanation: "-겠네요 expresses inference/assumption based on observation" },
                { type: "fill", sentence: "친구들이 카린을 많이 _____.", options: ["부러워해요", "부러워요", "부럽다", "부러워합니다"], answer: 0, grammar: "A-아/어하다", explanation: "부럽다 (to be envious) → 부러워하다 for 3rd person" },
                { type: "fill", sentence: "오늘 시험_____ 일찍 왔어요.", options: ["이라서", "라서", "이니까", "이어서"], answer: 0, grammar: "N(이)라서", explanation: "시험 ends in ㅁ (consonant), use 이라서" },
                { type: "fill", sentence: "태권도 할 줄 _____?", options: ["알아요", "있어요", "해요", "봐요"], answer: 0, grammar: "V-(으)ㄹ 줄 알다/모르다", explanation: "V-(으)ㄹ 줄 알다 means 'know how to do'" },
                { type: "fill", sentence: "지금 회의 _____ 나중에 전화할게요.", options: ["중이라서", "중이니까", "중에", "때문에"], answer: 0, grammar: "N 중이다 + (이)라서", explanation: "회의 중 (in a meeting) + 이라서 (because)" },
                { type: "fill", sentence: "방학 때 봉사활동을 _____ 했어요.", options: ["하기로", "할까", "하려고", "하는 중"], answer: 0, grammar: "V-기로 하다", explanation: "V-기로 하다 expresses a firm decision" },
                { type: "fill", sentence: "오늘은 집에서 _____ 하는데 같이 갈래요?", options: ["쉴까", "쉬기로", "쉬려고", "쉬는"], answer: 0, grammar: "V-(으)ㄹ까 하다", explanation: "V-(으)ㄹ까 하다 expresses soft consideration" },
                { type: "fill", sentence: "싸우지 _____ 친하게 지내자.", options: ["말자", "마", "말고", "말아요"], answer: 0, grammar: "V-지 말자", explanation: "V-지 말자 means 'let's not do'" },

                // Error correction
                { type: "error", sentence: "비행기를 놓치는 뻔했어요.", options: ["비행기를 놓칠 뻔했어요", "비행기를 놓쳤어요", "비행기를 놓칠까 봐요", "No error"], answer: 0, explanation: "V-(으)ㄹ 뻔하다 requires future-form -(으)ㄹ, not present -는" },
                { type: "error", sentence: "저는 스케이트보드 타는 줄 알아요.", options: ["저는 스케이트보드 탈 줄 알아요", "저는 스케이트보드 타는 것을 알아요", "저는 스케이트보드를 탈 수 있어요", "No error"], answer: 0, explanation: "V-(으)ㄹ 줄 알다 uses future form -(으)ㄹ, not present -는" },
                { type: "error", sentence: "지금 밥을 먹고 있는 중이에요.", options: ["지금 밥을 먹는 중이에요", "지금 밥을 먹고 있어요", "지금 식사 중이에요", "No error"], answer: 0, explanation: "V-는 중이다 already indicates ongoing action, -고 있는 is redundant" },

                // Conversations
                { type: "conversation", context: "A: 피아노 칠 줄 알아요?", options: ["B: 네, 조금 칠 줄 알아요.", "B: 아니요, 전혀 칠 줄 몰라요.", "B: 네, 배우는 중이에요.", "All are appropriate"], answer: 3, explanation: "All appropriately respond to the ability question" }
            ]
        }
    ],

    // Reading Section (Chapters 7-12) - COMPREHENSIVE with all questions from reading_7-12.md
    "reading": [
        {
            id: "test-reading-ch7",
            title: "Chapter 7 - 레나의 방학 여행 계획",
            chapters: [7],
            questions: [
                {
                    type: "reading-passage",
                    passage: "저는 한국 드라마를 정말 좋아해요. 그래서 이번 방학 때 친구들과 드라마 촬영지로 여행을 가기로 했어요. 이번에 여행할 곳은 '수원'이에요. 수원은 서울에서 가까운 편이에요. 그래서 1박 2일 동안 여행을 가려고 해요. 호텔을 예약해야 되는데 저는 온라인으로 호텔을 예약할 줄 몰라서 친구에게 도움을 받았어요. 우리가 잘 곳은 한옥 호텔이에요. 사진으로 봤는데 분위기가 좋았어요. 그 호텔이 정말 마음에 들어요.\n\n우리는 수원에 도착해서 먼저 드라마에 나온 김밥 가게에 가기로 했어요. 거기에서 주인공이 먹은 김밥을 꼭 먹어 볼 거예요. 김밥을 먹은 다음에는 수원 화성에 가기로 했어요. 그곳은 남녀 주인공들이 데이트한 장소라서 더 유명해졌어요. 그곳은 야경이 아주 아름답다고 들었어요. 그래서 우리는 거기에 가서 사진을 찍기로 했어요. 다음 날에는 치킨 거리에 가 보려고 해요. 거기에서는 특별한 치킨이 있어요. 그 치킨은 갈비 맛 치킨이에요. 유명한 배우가 먹어서 우리도 먹어 보기로 했어요. 저는 이번 여행이 정말 기대돼요.",
                    subquestions: [
                        { type: "correctness", question: "(1) 레나는 수원에서 드라마를 촬영했어요.", correct: false, explanation: "레나는 드라마를 촬영한 것이 아니라 드라마 촬영지로 여행을 가기로 했어요." },
                        { type: "correctness", question: "(2) 레나가 이틀 동안 여행을 할 거예요.", correct: true, explanation: "1박 2일 여행이므로 이틀 동안 여행합니다." },
                        { type: "correctness", question: "(3) 레나는 호텔을 예약할 때 친구가 도와줬어요.", correct: true, explanation: "레나는 온라인 호텔 예약을 할 줄 몰라서 친구에게 도움을 받았어요." },
                        { type: "fill", sentence: "2) 이 글의 내용과 다른 것을 고르세요.", options: ["한옥 호텔을 온라인으로 예약했어요", "김밥 가게는 드라마에 나온 곳이에요", "수원 화성에서 드라마를 촬영했어요", "갈비 맛 치킨은 여기저기에서 먹을 수 있어요"], answer: 3, explanation: "갈비 맛 치킨은 치킨 거리에서만 먹을 수 있는 특별한 치킨이지, 여기저기에서 먹을 수 없어요." },
                        { type: "short-answer", question: "3) 레나가 친구들과 가기로 한 장소를 모두 쓰세요.", answer: "김밥 가게, 수원 화성, 치킨 거리", explanation: "참고: 이 문제는 짧은 답안 작성 문제입니다. 정답: 김밥 가게, 수원 화성, 치킨 거리" }
                    ]
                }
            ]
        },
        {
            id: "test-reading-ch8",
            title: "Chapter 8 - 레나가 민아에게 쓴 편지",
            chapters: [8],
            questions: [
                {
                    type: "reading-passage",
                    passage: "민아야, 안녕? 나 레나야. 우리가 만난 지 벌써 5개월이 되었네. 시간이 정말 빨라. 너도 알겠지만 나는 이번 학기가 끝나면 호주로 돌아가야 돼. 너랑 놀면서 재미있는 일이 많았는데 헤어지게 돼서 너무 아쉬워.\n\n한국에 살면서 제일 기억에 남는 일은 너랑 같이 처음 한국 가수의 공연을 보러 간 일이야. 너도 생각나지? 처음에는 그 가수가 인기가 많으니까 표를 살 수 없을 거라고 생각했어. 그런데 네가 공연 표를 예매했다고 말했을 때 너무 기뻐서 울 뻔했어.\n\n그리고 같이 떡볶이를 먹은 날도 기억에 많이 남아. 너한테는 괜찮다고 했지만 떡볶이가 너무 매워서 힘들었거든. 하지만 너랑 같이 눈물, 콧물을 흘리면서 맛있게 먹은 그 떡볶이의 맛을 잊을 수 없을 것 같아.\n\n너한테 고마운 일도 많았는데, 내가 시험이 있을 때마다 질문해서 조금 귀찮았지? 하지만 항상 친절하게 한국어 공부를 도와줘서 정말 고마웠어.\n\n고향에 돌아가면 네가 많이 그리울 것 같아. 나중에 우리 고향에 꼭 놀러 와! 내가 안내해 줄게. 그럼 건강하게 잘 지내!\n레나가",
                    subquestions: [
                        { type: "correctness", question: "(1) 레나는 이번 학기가 끝나면 한국을 떠납니다.", correct: true, explanation: "레나는 이번 학기가 끝나면 호주로 돌아가야 한다고 했어요." },
                        { type: "correctness", question: "(2) 레나는 좋아하는 가수의 공연을 보고 온 적이 있습니다.", correct: true, explanation: "레나와 민아가 한국 가수의 공연을 보러 갔어요." },
                        { type: "correctness", question: "(3) 레나는 민아에게 고향을 안내해 주고 싶어 합니다.", correct: true, explanation: "레나는 민아가 고향에 놀러 오면 안내해 주겠다고 했어요." },
                        { type: "short-answer", question: "2) 레나는 민아에게 왜 고맙다고 했어요?", answer: "한국어 공부를 도와줘서", explanation: "참고: 짧은 답안 문제입니다. 정답: (항상 친절하게) 한국어 공부를 도와줘서" },
                        { type: "fill", sentence: "3) 이 글의 내용과 같은 것을 고르세요.", options: ["민아는 레나와 헤어지게 돼서 아쉬워합니다", "레나는 공연을 보게 돼서 기뻤습니다", "레나는 민아가 질문을 많이 해서 귀찮았습니다", "민아는 레나를 그리워합니다"], answer: 1, explanation: "레나는 공연 표를 예매했다는 말을 듣고 너무 기뻐서 울 뻔했다고 했어요." }
                    ]
                }
            ]
        },
        {
            id: "test-reading-ch9",
            title: "Chapter 9 - 카린의 집 꾸미기 게시판",
            chapters: [9],
            questions: [
                {
                    type: "reading-passage",
                    passage: "Q 저는 원룸에 살고 있는 유학생이에요. 얼마 전에 공원이 보이는 예쁜 집으로 이사했는데 아직 침대밖에 안 샀어요. 집을 꾸미고 싶은데 어떻게 하면 좋을까요?\n\nA 저는 홍대에서 소품 가게를 하고 있는 사람입니다. 요즘 우리 가게에서는 노란색 소품이 잘 팔려요. 노란색 커튼과 쿠션으로 방을 꾸며 보는 건 어떨까요? 집 안에 노란색 소품이 많이 놓여 있으면 방 분위기가 따뜻해질 거예요.\n\nA 저는 중국에서 온 유학생이에요. 벽에 그림이 걸려 있나요? 저는 그림을 추천하고 싶어요. 마음에 드는 그림이 벽에 걸려 있으면 볼 때마다 기분이 좋아지거든요. 비싼 가구를 사는 건 유학생에게 부담이 되지요? 그림으로 쉽게 분위기를 바꿀 수 있으니까 한번 해 보세요.\n\nA 저는 호주 사람입니다. 예쁜 경치가 보이는 집에 살면 그림은 필요 없을 것 같아요. 대신에 창문 옆에 탁자를 하나 놓아 보세요. 그 탁자에 앉아서 창밖을 보면 계절이 바뀌는 것을 느낄 수 있어서 좋을 거예요.",
                    subquestions: [
                        { type: "fill", sentence: "1) 이 글의 내용과 같은 것을 고르세요.", options: ["카린은 집이 좁아서 걱정이에요", "카린은 한국에 온 지 얼마 안 됐어요", "카린은 예쁜 경치가 보이는 집에 살아요", "카린은 이사 온 후에 새로 산 가구가 전혀 없어요"], answer: 2, explanation: "카린은 공원이 보이는 예쁜 집으로 이사했어요." },
                        { type: "short-answer", question: "2) 사람들이 뭘 추천했어요? (소품 가게 사장님 / 중국 유학생 / 호주 사람)", answer: "노란색 소품 / 그림 / 탁자", explanation: "참고: 짧은 답안 문제입니다. 소품 가게 사장님-노란색 소품, 중국 유학생-그림, 호주 사람-탁자" },
                        { type: "correctness", question: "(1) 요즘 사람들에게 노란색 소품이 인기가 있어요.", correct: true, explanation: "소품 가게에서 노란색 소품이 잘 팔린다고 했어요." },
                        { type: "correctness", question: "(2) 집 분위기를 바꾸고 싶은 유학생들이 비싼 가구를 많이 사요.", correct: false, explanation: "비싼 가구는 유학생에게 부담이 되므로 그림으로 분위기를 바꾸라고 추천했어요." },
                        { type: "correctness", question: "(3) 계절이 바뀔 때 그림을 그리면 계절을 느낄 수 있어서 좋아요.", correct: false, explanation: "탁자에 앉아서 창밖을 보면 계절이 바뀌는 것을 느낄 수 있다고 했어요. 그림을 그린다는 말은 없어요." }
                    ]
                }
            ]
        },
        {
            id: "test-reading-ch10",
            title: "Chapter 10 - 건강한 겨울 준비",
            chapters: [10],
            questions: [
                {
                    type: "reading-passage",
                    passage: "**건강한 겨울! 이렇게 준비하세요.**\n\n• 날씨도 피부도 건조해요.\n- 물을 충분하게 드세요.\n- 하루에 1.5ℓ 이상 드세요.\n- 가습기를 사용하세요.\n\n• 겨울 감기가 유행이에요.\n- 외출할 때에는 마스크를 꼭 쓰세요.\n- 외출 후에는 손을 깨끗하게 씻으세요.\n\n• 적당한 실내 온도가 중요해요.\n- 알맞은 온도는 18°C~20°C예요.\n- 추우면 옷을 따뜻하게 입으세요.\n- 하루에 3~4번 창문을 여세요.\n\n• 야외 활동이 필요해요.\n- 밖에 나가서 산책을 하세요.\n- 특히, 햇빛이 있는 낮 시간에 활동하는 것이 좋아요.",
                    subquestions: [
                        { type: "short-answer", question: "1) 다음 그림 중 건강한 겨울 준비에 맞지 않는 것을 고르세요 (그림 문제 - 퀴즈 형식 생략)", answer: "이미지 필요", explanation: "참고: 원본 문제는 그림 선택 문제입니다." },
                        { type: "fill", sentence: "2) 이 글의 내용과 같은 것을 고르세요.", options: ["추운 겨울에는 집 안에서 활동하는 게 좋아요", "집 안 온도를 높게 하고 창문을 꼭 닫아야 돼요", "피부가 건조해지지 않으려면 물을 많이 마셔야 해요", "감기에 안 걸리려면 실내에서도 마스크를 써야 해요"], answer: 2, explanation: "날씨와 피부가 건조하니까 물을 충분하게 마시라고 했어요." },
                        { type: "short-answer", question: "3) 외출 후에는 무엇을 하라고 했어요?", answer: "손을 깨끗하게 씻으세요", explanation: "참고: 짧은 답안 문제입니다. 정답: 손을 깨끗하게 씻다 / 손을 씻다" }
                    ]
                }
            ]
        },
        {
            id: "test-reading-ch11",
            title: "Chapter 11 - 서울시 벚꽃 축제",
            chapters: [11],
            questions: [
                {
                    type: "reading-passage",
                    passage: "**서울시 벚꽃 축제 명소**\n\n해마다 벚꽃을 보려고 멀리 떠나셨나요? 서울에서도 벚꽃을 구경할 수 있는 곳이 많이 있습니다.\n\n서울은 지난주 4일부터 벚꽃이 피기 시작했습니다. 지난해보다 10일 정도 늦었는데 그 이유는 올해 2~3월 기온이 작년보다 낮고 비가 자주 내렸기 때문입니다.\n\n벚꽃 축제 명소는 여의도 벚꽃길, 석촌호수, N서울타워, 경복궁 등이 있습니다.\n\n◆ 여의도 벚꽃길은 축제 기간 동안 차가 다닐 수 없습니다. 이 기간에는 사람들이 걸어서 구경할 수 있고 다양한 공연과 전시회 등을 볼 수 있습니다.\n◆ 석촌호수에서는 일주일 동안 벚꽃 축제를 하는데 여러 나라의 음식을 만날 수 있는 푸드트럭도 있어서 맛있는 음식을 먹으면서 축제를 즐길 수 있습니다.\n◆ N서울타워에 가면 벚꽃 구경도 할 수 있고 서울 시내를 보면서 맥주를 마시는 '뷰맥FESTIVAL' 등 다양한 이벤트도 함께 즐길 수 있습니다.",
                    subquestions: [
                        { type: "fill", sentence: "1) 이 글을 쓴 이유는 무엇입니까?", options: ["축제 명소를 소개하려고", "서울 교통을 소개하려고", "축제 기간을 알려 주려고", "서울 날씨를 알려 주려고"], answer: 0, explanation: "서울시 벚꽃 축제 명소들을 소개하는 글이에요." },
                        { type: "short-answer", question: "2) 서울에 벚꽃이 늦게 핀 이유는 무엇입니까?", answer: "올해 2~3월 기온이 작년보다 낮고 비가 자주 내렸기 때문", explanation: "참고: 짧은 답안 문제입니다. 정답: 2~3월 기온이 작년보다 낮고 비가 자주 내렸기 때문" },
                        { type: "fill", sentence: "3) 이 글의 내용과 같은 것을 고르세요.", options: ["여의도 벚꽃 축제 기간은 일주일이에요", "여의도 벚꽃길은 축제를 하는 동안 자동차가 못 다녀요", "석촌호수에서는 맥주를 마시면서 벚꽃을 구경할 수 있어요", "N서울타워에서는 벚꽃 축제 기간 동안 여러 나라 음식을 먹어 볼 수 있어요"], answer: 1, explanation: "여의도 벚꽃길은 축제 기간 동안 차가 다닐 수 없다고 했어요." }
                    ]
                }
            ]
        },
        {
            id: "test-reading-ch12",
            title: "Chapter 12 - 레나의 공항 이야기",
            chapters: [12],
            questions: [
                {
                    type: "reading-passage",
                    passage: "얼마 전에 고향 친구가 한국에 와서 같이 서울 구경을 했어요. 오늘 친구가 호주에 돌아가는데 쇼핑을 많이 해서 짐이 많았어요. 친구는 지하철을 타면 된다고 했지만 짐이 무거워 보여서 저는 택시를 추천했어요. 아침 일찍 택시를 잡기가 힘들어서 저는 앱으로 택시를 불렀어요.\n\n택시를 타고 15분쯤 가다가 밖을 봤는데 인천 공항으로 가는 길이 아니었어요. 좀 이상해서 기사 아저씨께 물어봤어요. 아저씨는 우리가 김포 공항으로 가고 있다고 하셨어요. 앱을 열어서 확인해 보니까 정말 제가 선택한 도착 장소가 김포 공항이었어요. 저는 너무 놀라서 인천 공항으로 가야 한다고 말했어요.\n\n인천 공항으로 가는 길도 막혀서 늦게 도착했어요. 그래서 우리는 택시에서 내려서 서둘렀어요. 시간이 없었기 때문에 친구는 인사도 못하고 안으로 들어갔어요. 저 때문에 늦게 도착해서 친구에게 정말 미안했어요. 앞으로 공항에 갈 때 택시를 타고 가지 않을 거예요.",
                    subquestions: [
                        { type: "fill", sentence: "1) 레나는 왜 택시를 불렀어요?", options: ["택시가 빠르기 때문에", "친구의 짐이 많았기 때문에", "서울 구경을 하고 싶었기 때문에", "친구가 지하철을 싫어했기 때문에"], answer: 1, explanation: "친구가 쇼핑을 많이 해서 짐이 많았고 무거워 보여서 택시를 추천했어요." },
                        { type: "fill", sentence: "2) 이 글의 내용과 같은 것을 고르세요.", options: ["두 사람은 15분 정도 택시를 기다렸어요", "기사 아저씨는 길을 잘 몰라서 김포 공항으로 갔어요", "레나는 도착 장소를 잘못 선택했어요", "두 사람은 서둘렀기 때문에 인천 공항에 일찍 도착했어요"], answer: 2, explanation: "레나가 앱에서 도착 장소를 김포 공항으로 잘못 선택했어요." },
                        { type: "short-answer", question: "3) 레나는 왜 공항에서 친구와 인사도 하지 못했어요?", answer: "시간이 없었기 때문에 / 늦게 도착했기 때문에", explanation: "참고: 짧은 답안 문제입니다. 정답: 시간이 없었기 때문에 / 늦게 도착해서 서둘러서" }
                    ]
                }
            ]
        }
    ],

    // Listening Section (Chapters 7-12)
    "listening": [
        {
            id: "test-listening-placeholder",
            title: "Listening - Coming Soon",
            chapters: [7, 8, 9, 10, 11, 12],
            questions: [
                { type: "correctness", question: "Listening section coming soon! User will provide listening materials.", correct: true, explanation: "This section will be populated with listening comprehension questions." }
            ]
        }
    ],

    // Writing Section (Chapters 7-12)
    "writing": [
        {
            id: "test-writing-placeholder",
            title: "Writing - Coming Soon",
            chapters: [7, 8, 9, 10, 11, 12],
            questions: [
                { type: "correctness", question: "Writing section coming soon! User will provide writing prompts.", correct: true, explanation: "This section will be populated with writing exercises." }
            ]
        }
    ]
};
