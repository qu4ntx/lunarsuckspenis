// Additional Practice Tests for Chapters 7-8, 9-10, 11-12
// To be added to questions.js

// Additional test for Chapter 7-8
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
},

// Additional test for Chapter 9-10
{
    id: "test-9-10-5",
        title: "Health & Housing - Practice Test 5 (Comprehensive)",
            chapters: [9, 10],
                questions: [
                    // Correctness - Advanced grammar
                    { type: "correctness", question: "의사 선생님이 매일 산책하라고 하셨어요.", correct: true, explanation: "Correct V-(으)라고 하다 for reported command" },
                    { type: "correctness", question: "저는 과일을 자주 먹는 편이에요.", correct: true, explanation: "Correct V-는 편이다 for tendency" },
                    { type: "correctness", question: "한국어를 배우게 되어서 정말 기뻐요.", correct: true, explanation: "Correct V-게 되다 showing circumstantial change" },
                    { type: "correctness", question: "친구가 같이 운동하자고 했어요.", correct: true, explanation: "Correct V-자고 하다 for suggestion" },
                    { type: "correctness", question: "약을 먹은 다음에 물을 많이 마셨어요.", correct: true, explanation: "Correct V-(으)ㄴ 다음에 sequence" },
                    { type: "correctness", question: "한국에 온 지 6개월 됐어요.", correct: true, explanation: "Correct V-(으)ㄴ 지 N 되다 for duration" },
                    { type: "correctness", question: "오늘 저녁에 영화 볼래요?", correct: true, explanation: "Correct V-(으)ㄹ래요 for asking intention" },
                    { type: "correctness", question: "문이 열렸어요.", correct: true, explanation: "Correct passive form 열리다" },

                    // Synonyms
                    { type: "synonym", question: "몸살", options: ["감기", "기침", "열", "두통"], answer: 0, explanation: "몸살 is similar to 감기 (cold/flu symptoms)" },
                    { type: "synonym", question: "회복하다", options: ["낫다", "아프다", "다치다", "치료하다"], answer: 0, explanation: "회복하다 = 낫다 (to recover/get better)" },
                    { type: "synonym", question: "보증금", options: ["계약금", "월세", "관리비", "전세"], answer: 0, explanation: "보증금 = 계약금 (deposit)" },
                    { type: "synonym", question: "구조", options: ["구성", "건축", "건물", "층"], answer: 0, explanation: "구조 = 구성 (structure/layout)" },

                    // Antonyms
                    { type: "antonym", question: "건강하다", options: ["아프다", "회복하다", "튼튼하다", "좋다"], answer: 0, explanation: "건강하다 (healthy) ↔ 아프다 (sick)" },
                    { type: "antonym", question: "입원하다", options: ["퇴원하다", "치료하다", "회복하다", "수술하다"], answer: 0, explanation: "입원하다 (be hospitalized) ↔ 퇴원하다 (be discharged)" },
                    { type: "antonym", question: "이사 가다", options: ["이사 오다", "이사하다", "이동하다", "옮기다"], answer: 0, explanation: "이사 가다 (move out) ↔ 이사 오다 (move in)" },
                    { type: "antonym", question: "편리하다", options: ["불편하다", "편하다", "쉽다", "좋다"], answer: 0, explanation: "편리하다 (convenient) ↔ 불편하다 (inconvenient)" },

                    // Fill in the blank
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

// Additional test for Chapter 11-12
{
    id: "test-11-12-4",
        title: "Emotions & Plans - Practice Test 4 (Comprehensive)",
            chapters: [11, 12],
                questions: [
                    // Correctness - Complex combinations
                    { type: "correctness", question: "택시를 잡을 뻔했는데 버스가 와서 버스를 탔어요.", correct: true, explanation: "Correct V-(으)ㄹ 뻔했는데 showing near action that didn't happen" },
                    { type: "correctness", question: "그 시험은 정말 어렵겠어요.", correct: true, explanation: "Correct use of -겠- for inference about difficulty" },
                    { type: "correctness", question: "아이들이 선물을 받고 정말 좋아했어요.", correct: true, explanation: "Correct A-아/어하다 for children's happiness (3rd person)" },
                    { type: "correctness", question: "주말이라서 집에서 쉬어요.", correct: true, explanation: "Correct N(이)라서 for reason" },
                    { type: "correctness", question: "저는 자전거 탈 줄 알아요.", correct: true, explanation: "Correct V-(으)ㄹ 줄 알다 for ability" },
                    { type: "correctness", question: "지금 식사하는 중이에요.", correct: true, explanation: "Correct V-는 중이다 for ongoing action" },
                    { type: "correctness", question: "다음 주에 친구를 만나기로 했어요.", correct: true, explanation: "Correct V-기로 하다 for firm decision" },
                    { type: "correctness", question: "이번 방학에 여행할까 해요.", correct: true, explanation: "Correct V-(으)ㄹ까 하다 for consideration" },

                    // Synonyms - Emotions & Plans
                    { type: "synonym", question: "놀라다", options: ["깜짝 놀라다", "무서워하다", "두려워하다", "기뻐하다"], answer: 0, explanation: "놀라다 = 깜짝 놀라다 (to be surprised)" },
                    { type: "synonym", question: "걱정하다", options: ["염려하다", "기뻐하다", "슬퍼하다", "화나다"], answer: 0, explanation: "걱정하다 = 염려하다 (to worry)" },
                    { type: "synonym", question: "준비하다", options: ["챙기다", "만들다", "취소하다", "바꾸다"], answer: 0, explanation: "준비하다 = 챙기다 (to prepare)" },
                    { type: "synonym", question: "결정하다", options: ["정하다", "고민하다", "생각하다", "바꾸다"], answer: 0, explanation: "결정하다 = 정하다 (to decide)" },

                    // Antonyms
                    { type: "antonym", question: "기뻐하다", options: ["슬퍼하다", "좋아하다", "즐거워하다", "행복하다"], answer: 0, explanation: "기뻐하다 (be happy) ↔ 슬퍼하다 (be sad)" },
                    { type: "antonym", question: "걱정하다", options: ["안심하다", "염려하다", "두려워하다", "무서워하다"], answer: 0, explanation: "걱정하다 (worry) ↔ 안심하다 (feel relieved)" },
                    { type: "antonym", question: "출발하다", options: ["도착하다", "떠나다", "가다", "오다"], answer: 0, explanation: "출발하다 (depart) ↔ 도착하다 (arrive)" },
                    { type: "antonym", question: "시작하다", options: ["끝나다", "계속하다", "진행하다", "하다"], answer: 0, explanation: "시작하다 (start) ↔ 끝나다 (end)" },

                    // Fill in the blank - Grammar focus
                    { type: "fill", sentence: "교통사고가 _____ 정말 무서웠어요.", options: ["날 뻔해서", "나서", "날까 봐", "나니까"], answer: 0, grammar: "V-(으)ㄹ 뻔하다", explanation: "Almost happened (but avoided): -(으)ㄹ 뻔하다" },
                    { type: "fill", sentence: "시험이 끝나서 정말 _____.", options: ["기쁘겠어요", "기뻐요", "기쁠 거예요", "기쁜 것 같아요"], answer: 1, grammar: "Direct emotion", explanation: "1st person uses direct form 기쁘다, not -겠-" },
                    { type: "fill", sentence: "학생들이 방학이라서 많이 _____.", options: ["좋아해요", "좋아요", "좋겠어요", "좋은 것 같아요"], answer: 0, grammar: "A-아/어하다", explanation: "3rd person feelings: 좋다 → 좋아하다" },
                    { type: "fill", sentence: "내일 _____  회사에 못 가요.", options: ["휴일이라서", "휴일라서", "휴일이니까", "휴일이어서"], answer: 0, grammar: "N(이)라서", explanation: "휴일 ends in ㄹ, use 이라서" },
                    { type: "fill", sentence: "저는 수영 _____ 몰라요.", options: ["할 줄", "할 수", "하는 것을", "하기를"], answer: 0, grammar: "V-(으)ㄹ 줄 모르다", explanation: "Don't know how to: -(으)ㄹ 줄 모르다" },
                    { type: "fill", sentence: "A: 뭐 해요? B: 지금 청소하는 _____.", options: ["중이에요", "거예요", "것이에요", "게예요"], answer: 0, grammar: "V-는 중이다", explanation: "In the middle of doing: -는 중이다" },
                    { type: "fill", sentence: "이번 여름에 제주도에 _____ 했어요.", options: ["가기로", "갈까", "가려고", "가는"], answer: 0, grammar: "V-기로 하다", explanation: "Made decision: -기로 하다" },
                    { type: "fill", sentence: "주말에 등산 _____ 하는데 날씨가 안 좋으면 취소할 거예요.", options: ["할까", "하기로", "하려고", "하는"], answer: 0, grammar: "V-(으)ㄹ까 하다", explanation: "Considering (not firm): -(으)ㄹ까 하다" },

                    // Error correction - Nuanced
                    { type: "error", sentence: "시험에 떨어지는 뻔했어요.", options: ["시험에 떨어질 뻔했어요", "시험에 떨어졌어요", "시험에 떨어질까 봐요", "No error"], answer: 0, explanation: "V-(으)ㄹ 뻔하다 uses future form -(으)ㄹ, not present -는" },
                    { type: "error", sentence: "저는 기쁘겠어요.", options: ["저는 기뻐요", "저는 기쁠 거예요", "저는 기쁠 것 같아요", "No error"], answer: 3, explanation: "No error - can express speaker's strong expectation/certainty, though less common" },
                    { type: "error", sentence: "친구들이 시험이 끝나서 기쁘대요.", options: ["친구들이 시험이 끝나서 기뻐해요", "친구들이 시험이 끝나서 기뻤대요", "친구들이 시험이 끝나서 기쁘다고 해요", "No error"], answer: 3, explanation: "No error - -대요 is acceptable quotation for reporting feelings" },
                    { type: "error", sentence: "저는 기타를 치는 줄 알아요.", options: ["저는 기타를 칠 줄 알아요", "저는 기타를 치는 것을 알아요", "저는 기타를 칠 수 있어요", "No error"], answer: 0, explanation: "V-(으)ㄹ 줄 알다 uses -(으)ㄹ form, not -는" },
                    { type: "error", sentence: "공부하고 있는 중이에요.", options: ["공부하는 중이에요", "공부하고 있어요", "공부 중이에요", "No error"], answer: 0, explanation: "V-는 중이다 already means progressive, don't use -고 있는" },

                    // Conversations - Natural scenarios
                    { type: "conversation", context: "A: 어제 시험 어땠어요?", options: ["B: 어려울 뻔했는데 생각보다 괜찮았어요.", "B: 생각보다 쉬웠어요.", "B: 떨어질까 봐 걱정했는데 합격했어요.", "All are appropriate"], answer: 3, explanation: "All appropriately describe exam experience" },
                    { type: "conversation", context: "A: 학생들이 소풍 간대요.", options: ["B: 재미있겠네요!", "B: 날씨가 좋아서 좋아하겠어요.", "B: 정말요? 어디로 가대요?", "All are appropriate"], answer: 3, explanation: "All are appropriate responses using inference or follow-up questions" },
                    { type: "conversation", context: "A: 방학에 뭐 할 거예요?", options: ["B: 아르바이트를 하기로 했어요.", "B: 여행 갈까 해요.", "B: 아직 정하지 못했어요.", "All are appropriate"], answer: 3, explanation: "All describe vacation plans appropriately (firm, considering, undecided)" },
                    { type: "conversation", context: "A: 한국 요리 할 줄 알아요?", options: ["B: 네, 김치찌개 정도는 할 줄 알아요.", "B: 아니요, 전혀 할 줄 몰라요.", "B: 지금 배우는 중이에요.", "All are appropriate"], answer: 3, explanation: "All appropriately answer ability question" }
                ]
}
