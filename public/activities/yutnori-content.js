/* Curated Hangul question bank and unbiased sampling. */
(function(root){
 "use strict";
 const questions=[
 {
  "id": "beginner-01",
  "level": "beginner",
  "q": "점심에 김치□를 먹었어요.",
  "opt": [
   "찌개",
   "찌게"
  ],
  "ans": 0,
  "exp": "음식 이름은 찌개로 적어요."
 },
 {
  "id": "beginner-02",
  "level": "beginner",
  "q": "간식으로 매콤한 □를 먹었어요.",
  "opt": [
   "떡볶이",
   "떡복이"
  ],
  "ans": 0,
  "exp": "떡을 볶아 만든 음식은 떡볶이예요."
 },
 {
  "id": "beginner-03",
  "level": "beginner",
  "q": "무로 담근 김치는 □예요.",
  "opt": [
   "깍두기",
   "깍뚜기"
  ],
  "ans": 0,
  "exp": "깍두기가 표준어예요."
 },
 {
  "id": "beginner-04",
  "level": "beginner",
  "q": "종이를 자를 때 □를 써요.",
  "opt": [
   "가위",
   "가이"
  ],
  "ans": 0,
  "exp": "종이를 자르는 도구는 가위예요."
 },
 {
  "id": "beginner-05",
  "level": "beginner",
  "q": "글씨를 쓰려고 □을 깎았어요.",
  "opt": [
   "연필",
   "연펼"
  ],
  "ans": 0,
  "exp": "글씨를 쓰는 도구는 연필이에요."
 },
 {
  "id": "beginner-06",
  "level": "beginner",
  "q": "틀린 글자를 □로 지웠어요.",
  "opt": [
   "지우개",
   "지우게"
  ],
  "ans": 0,
  "exp": "지우개는 글씨를 지우는 도구예요."
 },
 {
  "id": "beginner-07",
  "level": "beginner",
  "q": "손을 □ 씻어요.",
  "opt": [
   "깨끗이",
   "깨끗히"
  ],
  "ans": 0,
  "exp": "깨끗하다는 깨끗이로 적어요."
 },
 {
  "id": "beginner-08",
  "level": "beginner",
  "q": "겨울에는 □ 옷을 입어요.",
  "opt": [
   "따뜻한",
   "따뜻안"
  ],
  "ans": 0,
  "exp": "따뜻하다의 활용형은 따뜻한이에요."
 },
 {
  "id": "beginner-09",
  "level": "beginner",
  "q": "이 음식은 정말 □.",
  "opt": [
   "맛있어요",
   "맛잇어요"
  ],
  "ans": 0,
  "exp": "맛이 있다는 뜻이므로 맛있어요라고 써요."
 },
 {
  "id": "beginner-10",
  "level": "beginner",
  "q": "어제 본 영화가 □.",
  "opt": [
   "재미있었어요",
   "재미잇었어요"
  ],
  "ans": 0,
  "exp": "재미가 있었다는 뜻이므로 재미있었어요가 맞아요."
 },
 {
  "id": "beginner-11",
  "level": "beginner",
  "q": "친구와 □을 해요.",
  "opt": [
   "약속",
   "약쏙"
  ],
  "ans": 0,
  "exp": "소리와 달리 약속으로 적어요."
 },
 {
  "id": "beginner-12",
  "level": "beginner",
  "q": "비가 오면 □을 써요.",
  "opt": [
   "우산",
   "우쌍"
  ],
  "ans": 0,
  "exp": "비를 막는 물건은 우산이에요."
 },
 {
  "id": "beginner-13",
  "level": "beginner",
  "q": "등에 □을 메고 학교에 가요.",
  "opt": [
   "가방",
   "가빵"
  ],
  "ans": 0,
  "exp": "가방이 올바른 표기예요."
 },
 {
  "id": "beginner-14",
  "level": "beginner",
  "q": "학교에 가기 전에 □을 먹어요.",
  "opt": [
   "아침밥",
   "아침빱"
  ],
  "ans": 0,
  "exp": "아침과 밥이 합쳐진 말은 아침밥이에요."
 },
 {
  "id": "beginner-15",
  "level": "beginner",
  "q": "오늘은 날씨가 □.",
  "opt": [
   "좋아요",
   "조아요"
  ],
  "ans": 0,
  "exp": "기본형 좋다의 받침 ㅎ을 적어요."
 },
 {
  "id": "beginner-16",
  "level": "beginner",
  "q": "□을 맞으며 집에 갔어요.",
  "opt": [
   "빗방울",
   "빗빵울"
  ],
  "ans": 0,
  "exp": "비의 방울은 빗방울이라고 적어요."
 },
 {
  "id": "beginner-17",
  "level": "beginner",
  "q": "공원에서 □을 봤어요.",
  "opt": [
   "강아지",
   "강아쥐"
  ],
  "ans": 0,
  "exp": "어린 개를 강아지라고 해요."
 },
 {
  "id": "beginner-18",
  "level": "beginner",
  "q": "□가 생선을 좋아해요.",
  "opt": [
   "고양이",
   "고양히"
  ],
  "ans": 0,
  "exp": "올바른 낱말은 고양이예요."
 },
 {
  "id": "beginner-19",
  "level": "beginner",
  "q": "하늘에 □이 떴어요.",
  "opt": [
   "무지개",
   "무지게"
  ],
  "ans": 0,
  "exp": "일곱 빛깔의 띠는 무지개예요."
 },
 {
  "id": "beginner-20",
  "level": "beginner",
  "q": "물을 마시니 목이 □.",
  "opt": [
   "시원해요",
   "시원헤요"
  ],
  "ans": 0,
  "exp": "시원하다에 해요가 이어져 시원해요가 돼요."
 },
 {
  "id": "beginner-21",
  "level": "beginner",
  "q": "□을 신고 밖에 나가요.",
  "opt": [
   "신발",
   "신빨"
  ],
  "ans": 0,
  "exp": "발에 신는 물건은 신발이에요."
 },
 {
  "id": "beginner-22",
  "level": "beginner",
  "q": "잠을 잘 때 □을 덮어요.",
  "opt": [
   "이불",
   "이뿔"
  ],
  "ans": 0,
  "exp": "덮고 자는 물건은 이불이에요."
 },
 {
  "id": "beginner-23",
  "level": "beginner",
  "q": "□을 보고 시간을 확인해요.",
  "opt": [
   "시계",
   "시게"
  ],
  "ans": 0,
  "exp": "시간을 알려 주는 도구는 시계예요."
 },
 {
  "id": "beginner-24",
  "level": "beginner",
  "q": "벽에 사진을 □.",
  "opt": [
   "붙여요",
   "부쳐요"
  ],
  "ans": 0,
  "exp": "사진을 벽에 붙게 하는 것은 붙이다예요."
 },
 {
  "id": "beginner-25",
  "level": "beginner",
  "q": "문을 □ 방으로 들어갔어요.",
  "opt": [
   "열고",
   "열꼬"
  ],
  "ans": 0,
  "exp": "열다의 어간 열-에 -고가 붙어요."
 },
 {
  "id": "beginner-26",
  "level": "beginner",
  "q": "집에 가기 전에 문을 □.",
  "opt": [
   "닫아요",
   "다아요"
  ],
  "ans": 0,
  "exp": "닫다의 받침 ㄷ을 적어요."
 },
 {
  "id": "beginner-27",
  "level": "beginner",
  "q": "동생이 큰 소리로 □.",
  "opt": [
   "웃어요",
   "우서요"
  ],
  "ans": 0,
  "exp": "웃다의 받침 ㅅ을 유지해요."
 },
 {
  "id": "beginner-28",
  "level": "beginner",
  "q": "책을 소리 내어 □.",
  "opt": [
   "읽어요",
   "일거요"
  ],
  "ans": 0,
  "exp": "읽다의 겹받침 ㄺ을 유지해요."
 },
 {
  "id": "beginner-29",
  "level": "beginner",
  "q": "이름을 공책에 □.",
  "opt": [
   "써요",
   "쎠요"
  ],
  "ans": 0,
  "exp": "쓰다에 -어요가 붙으면 써요가 돼요."
 },
 {
  "id": "beginner-30",
  "level": "beginner",
  "q": "책상 위에 책을 □.",
  "opt": [
   "놓아요",
   "노아요"
  ],
  "ans": 0,
  "exp": "놓다의 받침 ㅎ을 적어요."
 },
 {
  "id": "beginner-31",
  "level": "beginner",
  "q": "□이 아파서 병원에 갔어요.",
  "opt": [
   "무릎",
   "무릅"
  ],
  "ans": 0,
  "exp": "다리의 관절은 무릎이에요."
 },
 {
  "id": "beginner-32",
  "level": "beginner",
  "q": "길을 걷다가 □을 봤어요.",
  "opt": [
   "꽃",
   "꼳"
  ],
  "ans": 0,
  "exp": "식물의 꽃은 받침 ㅊ으로 적어요."
 },
 {
  "id": "beginner-33",
  "level": "beginner",
  "q": "나무 위에 새가 □.",
  "opt": [
   "앉았어요",
   "안잤어요"
  ],
  "ans": 0,
  "exp": "앉다의 겹받침 ㄵ을 유지해요."
 },
 {
  "id": "beginner-34",
  "level": "beginner",
  "q": "친구가 생일을 □해 줬어요.",
  "opt": [
   "축하",
   "추카"
  ],
  "ans": 0,
  "exp": "기쁜 일을 기리는 말은 축하예요."
 },
 {
  "id": "beginner-35",
  "level": "beginner",
  "q": "양치할 때 □을 사용해요.",
  "opt": [
   "칫솔",
   "칫쏠"
  ],
  "ans": 0,
  "exp": "이를 닦는 도구는 칫솔이에요."
 },
 {
  "id": "beginner-36",
  "level": "beginner",
  "q": "비가 와서 옷이 □.",
  "opt": [
   "젖었어요",
   "저젔어요"
  ],
  "ans": 0,
  "exp": "물에 젖다는 받침 ㅈ을 적어요."
 },
 {
  "id": "beginner-37",
  "level": "beginner",
  "q": "더워서 □을 켰어요.",
  "opt": [
   "선풍기",
   "선풍끼"
  ],
  "ans": 0,
  "exp": "바람을 일으키는 기구는 선풍기예요."
 },
 {
  "id": "beginner-38",
  "level": "beginner",
  "q": "오늘은 □이 많아요.",
  "opt": [
   "숙제",
   "숙재"
  ],
  "ans": 0,
  "exp": "해야 하는 과제는 숙제예요."
 },
 {
  "id": "beginner-39",
  "level": "beginner",
  "q": "친구가 도와줘서 □.",
  "opt": [
   "고마워요",
   "고마와요"
  ],
  "ans": 0,
  "exp": "고맙다는 고마워요로 활용해요."
 },
 {
  "id": "beginner-40",
  "level": "beginner",
  "q": "길을 건너기 전에 □을 봐요.",
  "opt": [
   "신호등",
   "신호듬"
  ],
  "ans": 0,
  "exp": "교통 신호를 나타내는 것은 신호등이에요."
 },
 {
  "id": "beginner-41",
  "level": "beginner",
  "q": "□을 크게 틀어서 음악을 들었어요.",
  "opt": [
   "스피커",
   "스피카"
  ],
  "ans": 0,
  "exp": "외래어 표기는 스피커예요."
 },
 {
  "id": "beginner-42",
  "level": "beginner",
  "q": "책을 □에서 빌렸어요.",
  "opt": [
   "도서관",
   "도서괸"
  ],
  "ans": 0,
  "exp": "책을 빌리는 시설은 도서관이에요."
 },
 {
  "id": "beginner-43",
  "level": "beginner",
  "q": "□에 그림을 그려요.",
  "opt": [
   "종이",
   "종히"
  ],
  "ans": 0,
  "exp": "글이나 그림을 쓰는 재료는 종이예요."
 },
 {
  "id": "beginner-44",
  "level": "beginner",
  "q": "저녁에 □을 먹었어요.",
  "opt": [
   "밥",
   "밮"
  ],
  "ans": 0,
  "exp": "쌀 등을 익힌 음식은 밥이에요."
 },
 {
  "id": "beginner-45",
  "level": "beginner",
  "q": "□이 떠서 아침이 되었어요.",
  "opt": [
   "해",
   "헤"
  ],
  "ans": 0,
  "exp": "태양을 뜻하는 낱말은 해예요."
 },
 {
  "id": "beginner-46",
  "level": "beginner",
  "q": "밤하늘에 □이 떠 있어요.",
  "opt": [
   "초승달",
   "초승딸"
  ],
  "ans": 0,
  "exp": "음력 초사흘 무렵의 달은 초승달이에요."
 },
 {
  "id": "beginner-47",
  "level": "beginner",
  "q": "겨울에는 날씨가 □.",
  "opt": [
   "추워요",
   "추어요"
  ],
  "ans": 0,
  "exp": "춥다는 추워요로 활용해요."
 },
 {
  "id": "beginner-48",
  "level": "beginner",
  "q": "여름에는 날씨가 □.",
  "opt": [
   "더워요",
   "더어요"
  ],
  "ans": 0,
  "exp": "덥다는 더워요로 활용해요."
 },
 {
  "id": "beginner-49",
  "level": "beginner",
  "q": "선생님께 □라고 인사했어요.",
  "opt": [
   "안녕하세요",
   "안녕하세여"
  ],
  "ans": 0,
  "exp": "높임 인사는 안녕하세요로 적어요."
 },
 {
  "id": "beginner-50",
  "level": "beginner",
  "q": "가방 안에 □이 들어 있어요.",
  "opt": [
   "공책",
   "공첵"
  ],
  "ans": 0,
  "exp": "글을 적는 책은 공책이에요."
 },
 {
  "id": "intermediate-01",
  "level": "intermediate",
  "q": "그렇게 많이 먹으면 □.",
  "opt": [
   "안 돼",
   "안 되"
  ],
  "ans": 0,
  "exp": "돼는 되어의 준말이에요."
 },
 {
  "id": "intermediate-02",
  "level": "intermediate",
  "q": "과제를 내일까지 해야 □.",
  "opt": [
   "돼요",
   "되요"
  ],
  "ans": 0,
  "exp": "되어요의 준말은 돼요예요."
 },
 {
  "id": "intermediate-03",
  "level": "intermediate",
  "q": "선생님, 내일 □.",
  "opt": [
   "봬요",
   "뵈요"
  ],
  "ans": 0,
  "exp": "뵈어요가 줄어 봬요가 돼요."
 },
 {
  "id": "intermediate-04",
  "level": "intermediate",
  "q": "오늘은 □ 기분이 좋아요.",
  "opt": [
   "왠지",
   "웬지"
  ],
  "ans": 0,
  "exp": "왜인지의 준말은 왠지예요."
 },
 {
  "id": "intermediate-05",
  "level": "intermediate",
  "q": "이게 □ 일이야?",
  "opt": [
   "웬",
   "왠"
  ],
  "ans": 0,
  "exp": "어찌 된이라는 뜻의 관형사는 웬이에요."
 },
 {
  "id": "intermediate-06",
  "level": "intermediate",
  "q": "시간이 □ 지나갔네요.",
  "opt": [
   "금세",
   "금새"
  ],
  "ans": 0,
  "exp": "금시에가 줄어 금세가 되었어요."
 },
 {
  "id": "intermediate-07",
  "level": "intermediate",
  "q": "오늘이 □인지 알아요?",
  "opt": [
   "며칠",
   "몇일"
  ],
  "ans": 0,
  "exp": "날짜나 며칠의 수를 나타내는 말은 며칠이에요."
 },
 {
  "id": "intermediate-08",
  "level": "intermediate",
  "q": "그 소식을 듣고 기가 막혀 □.",
  "opt": [
   "어이없었어요",
   "어의없었어요"
  ],
  "ans": 0,
  "exp": "황당하다는 뜻은 어이없다예요."
 },
 {
  "id": "intermediate-09",
  "level": "intermediate",
  "q": "여행을 생각하니 가슴이 □.",
  "opt": [
   "설렌다",
   "설레인다"
  ],
  "ans": 0,
  "exp": "기본형이 설레다이므로 설렌다가 맞아요."
 },
 {
  "id": "intermediate-10",
  "level": "intermediate",
  "q": "세상에 이런 □ 일이 다 있네요.",
  "opt": [
   "희한한",
   "희안한"
  ],
  "ans": 0,
  "exp": "드물고 신기하다는 뜻은 희한하다예요."
 },
 {
  "id": "intermediate-11",
  "level": "intermediate",
  "q": "짐이 □해서 옮기기 편해요.",
  "opt": [
   "단출",
   "단촐"
  ],
  "ans": 0,
  "exp": "간편하다는 뜻은 단출하다예요."
 },
 {
  "id": "intermediate-12",
  "level": "intermediate",
  "q": "감기가 어제보다 □ 것 같아요.",
  "opt": [
   "나은",
   "낳은"
  ],
  "ans": 0,
  "exp": "병이 좋아지는 것은 낫다의 활용형 나은이에요."
 },
 {
  "id": "intermediate-13",
  "level": "intermediate",
  "q": "어미 고양이가 새끼를 □.",
  "opt": [
   "낳았어요",
   "나았어요"
  ],
  "ans": 0,
  "exp": "새끼를 세상에 내는 것은 낳다예요."
 },
 {
  "id": "intermediate-14",
  "level": "intermediate",
  "q": "친구에게 연필을 □.",
  "opt": [
   "빌려줬어요",
   "빌러줬어요"
  ],
  "ans": 0,
  "exp": "빌리다에 -어를 붙이면 빌려가 돼요."
 },
 {
  "id": "intermediate-15",
  "level": "intermediate",
  "q": "바람에 문이 저절로 □.",
  "opt": [
   "닫혔어요",
   "닫쳤어요"
  ],
  "ans": 0,
  "exp": "닫다의 피동 표현은 닫히다예요."
 },
 {
  "id": "intermediate-16",
  "level": "intermediate",
  "q": "오랜만에 친구를 □.",
  "opt": [
   "만났어요",
   "만낫어요"
  ],
  "ans": 0,
  "exp": "지난 일을 나타내는 -았-을 적어요."
 },
 {
  "id": "intermediate-17",
  "level": "intermediate",
  "q": "점심을 먹으니 배가 □.",
  "opt": [
   "불러요",
   "불어요"
  ],
  "ans": 0,
  "exp": "부르다는 불러요로 활용해요."
 },
 {
  "id": "intermediate-18",
  "level": "intermediate",
  "q": "길을 잘 몰라서 사람들에게 □.",
  "opt": [
   "물었어요",
   "묻었어요"
  ],
  "ans": 0,
  "exp": "질문하는 뜻의 묻다는 물었어요로 활용해요."
 },
 {
  "id": "intermediate-19",
  "level": "intermediate",
  "q": "땅에 씨앗을 □.",
  "opt": [
   "묻었어요",
   "물었어요"
  ],
  "ans": 0,
  "exp": "땅에 넣는 묻다는 묻었어요로 활용해요."
 },
 {
  "id": "intermediate-20",
  "level": "intermediate",
  "q": "친구에게 편지를 □.",
  "opt": [
   "부쳤어요",
   "붙였어요"
  ],
  "ans": 0,
  "exp": "편지를 보내는 것은 부치다예요."
 },
 {
  "id": "intermediate-21",
  "level": "intermediate",
  "q": "종이 두 장을 풀로 □.",
  "opt": [
   "붙였어요",
   "부쳤어요"
  ],
  "ans": 0,
  "exp": "서로 달라붙게 하는 것은 붙이다예요."
 },
 {
  "id": "intermediate-22",
  "level": "intermediate",
  "q": "책가방을 어깨에 □.",
  "opt": [
   "메었어요",
   "매었어요"
  ],
  "ans": 0,
  "exp": "어깨에 걸치는 것은 메다예요."
 },
 {
  "id": "intermediate-23",
  "level": "intermediate",
  "q": "신발 끈을 단단히 □.",
  "opt": [
   "매었어요",
   "메었어요"
  ],
  "ans": 0,
  "exp": "끈을 묶는 것은 매다예요."
 },
 {
  "id": "intermediate-24",
  "level": "intermediate",
  "q": "구두를 □ 왔어요.",
  "opt": [
   "신고",
   "싣고"
  ],
  "ans": 0,
  "exp": "발에 신는 것은 신다예요."
 },
 {
  "id": "intermediate-25",
  "level": "intermediate",
  "q": "트럭에 짐을 □ 출발했어요.",
  "opt": [
   "싣고",
   "신고"
  ],
  "ans": 0,
  "exp": "짐을 차에 올리는 것은 싣다예요."
 },
 {
  "id": "intermediate-26",
  "level": "intermediate",
  "q": "여행 날짜를 □ 놓았어요.",
  "opt": [
   "정해",
   "정헤"
  ],
  "ans": 0,
  "exp": "정하다에 -여가 붙어 정해가 돼요."
 },
 {
  "id": "intermediate-27",
  "level": "intermediate",
  "q": "문제를 풀어서 정답을 □.",
  "opt": [
   "맞혔어요",
   "마쳤어요"
  ],
  "ans": 0,
  "exp": "정답을 알아내는 것은 맞히다예요."
 },
 {
  "id": "intermediate-28",
  "level": "intermediate",
  "q": "수업을 모두 □ 집에 갔어요.",
  "opt": [
   "마치고",
   "맞히고"
  ],
  "ans": 0,
  "exp": "일을 끝내는 것은 마치다예요."
 },
 {
  "id": "intermediate-29",
  "level": "intermediate",
  "q": "아이가 넘어져 무릎을 □.",
  "opt": [
   "다쳤어요",
   "닫혔어요"
  ],
  "ans": 0,
  "exp": "몸에 상처가 난 것은 다치다예요."
 },
 {
  "id": "intermediate-30",
  "level": "intermediate",
  "q": "손님이 오기 전에 식탁을 □.",
  "opt": [
   "닦았어요",
   "닭았어요"
  ],
  "ans": 0,
  "exp": "깨끗하게 문지르는 것은 닦다예요."
 },
 {
  "id": "intermediate-31",
  "level": "intermediate",
  "q": "뜨거운 물 때문에 손이 □.",
  "opt": [
   "데었어요",
   "대었어요"
  ],
  "ans": 0,
  "exp": "뜨거운 것에 닿아 상처가 생기는 것은 데다예요."
 },
 {
  "id": "intermediate-32",
  "level": "intermediate",
  "q": "귀가 □ 음악을 크게 듣지 마세요.",
  "opt": [
   "먹먹하면",
   "멍멍하면"
  ],
  "ans": 0,
  "exp": "귀가 막힌 느낌은 먹먹하다예요."
 },
 {
  "id": "intermediate-33",
  "level": "intermediate",
  "q": "선물 덕분에 친구가 정말 □.",
  "opt": [
   "기뻐했어요",
   "기뻣했어요"
  ],
  "ans": 0,
  "exp": "기쁘다의 활용형은 기뻐이고 기뻐하다라고 적어요."
 },
 {
  "id": "intermediate-34",
  "level": "intermediate",
  "q": "시험에 □ 좋은 결과를 얻었어요.",
  "opt": [
   "합격해",
   "합껵해"
  ],
  "ans": 0,
  "exp": "표준 표기는 합격이에요."
 },
 {
  "id": "intermediate-35",
  "level": "intermediate",
  "q": "□ 기다렸어요.",
  "opt": [
   "오랫동안",
   "오랜동안"
  ],
  "ans": 0,
  "exp": "오랫동안은 한 단어로 붙여 써요."
 },
 {
  "id": "intermediate-36",
  "level": "intermediate",
  "q": "정말 □에 만났어요.",
  "opt": [
   "오랜만",
   "오랫만"
  ],
  "ans": 0,
  "exp": "오래간만의 준말은 오랜만이에요."
 },
 {
  "id": "intermediate-37",
  "level": "intermediate",
  "q": "□이 생겨서 망설였어요.",
  "opt": [
   "의심",
   "으심"
  ],
  "ans": 0,
  "exp": "확신하지 못하고 의심하는 마음은 의심이에요."
 },
 {
  "id": "intermediate-38",
  "level": "intermediate",
  "q": "똑같이 생긴 두 그림을 □하세요.",
  "opt": [
   "비교",
   "비됴"
  ],
  "ans": 0,
  "exp": "서로 견주어 보는 것은 비교예요."
 },
 {
  "id": "intermediate-39",
  "level": "intermediate",
  "q": "눈이 □ 커서 멀리서도 보였어요.",
  "opt": [
   "유난히",
   "유난이"
  ],
  "ans": 0,
  "exp": "유난하다는 유난히로 적어요."
 },
 {
  "id": "intermediate-40",
  "level": "intermediate",
  "q": "그 일을 □ 해결했어요.",
  "opt": [
   "간단히",
   "간단이"
  ],
  "ans": 0,
  "exp": "간단하다는 간단히로 적어요."
 },
 {
  "id": "intermediate-41",
  "level": "intermediate",
  "q": "발표를 □ 준비했어요.",
  "opt": [
   "열심히",
   "열심이"
  ],
  "ans": 0,
  "exp": "열심히가 표준 표기예요."
 },
 {
  "id": "intermediate-42",
  "level": "intermediate",
  "q": "공공장소에서는 □ 행동하세요.",
  "opt": [
   "조용히",
   "조용이"
  ],
  "ans": 0,
  "exp": "조용하다에서 나온 부사는 조용히예요."
 },
 {
  "id": "intermediate-43",
  "level": "intermediate",
  "q": "말을 □ 못했어요.",
  "opt": [
   "미처",
   "미쳐"
  ],
  "ans": 0,
  "exp": "어떤 때에 이르기 전의 뜻은 미처예요."
 },
 {
  "id": "intermediate-44",
  "level": "intermediate",
  "q": "선물을 □ 받아서 기뻤어요.",
  "opt": [
   "직접",
   "직쩝"
  ],
  "ans": 0,
  "exp": "다른 사람을 거치지 않는 것은 직접이에요."
 },
 {
  "id": "intermediate-45",
  "level": "intermediate",
  "q": "물건을 □ 넣어 주세요.",
  "opt": [
   "하나씩",
   "하나식"
  ],
  "ans": 0,
  "exp": "하나마다라는 뜻은 하나씩이에요."
 },
 {
  "id": "intermediate-46",
  "level": "intermediate",
  "q": "□ 친구에게 연락했어요.",
  "opt": [
   "가끔",
   "가끔히"
  ],
  "ans": 0,
  "exp": "때때로라는 뜻의 부사는 가끔이에요."
 },
 {
  "id": "intermediate-47",
  "level": "intermediate",
  "q": "아침에 □ 운동해요.",
  "opt": [
   "매일",
   "메일"
  ],
  "ans": 0,
  "exp": "날마다라는 뜻의 한자어는 매일이에요."
 },
 {
  "id": "intermediate-48",
  "level": "intermediate",
  "q": "낯선 곳이라 조금 □.",
  "opt": [
   "어색해요",
   "어섹해요"
  ],
  "ans": 0,
  "exp": "자연스럽지 않은 것은 어색하다예요."
 },
 {
  "id": "intermediate-49",
  "level": "intermediate",
  "q": "그 말을 듣고 정말 □.",
  "opt": [
   "당황했어요",
   "당황헤어요"
  ],
  "ans": 0,
  "exp": "당황하다에 -했어요가 붙어요."
 },
 {
  "id": "intermediate-50",
  "level": "intermediate",
  "q": "아이의 말이 □ 못마땅했어요.",
  "opt": [
   "어쭙잖아",
   "어줍잖아"
  ],
  "ans": 0,
  "exp": "보기에 비웃을 만하거나 분수에 맞지 않다는 뜻은 어쭙잖다예요."
 },
 {
  "id": "advanced-01",
  "level": "advanced",
  "q": "버스를 타든지 지하철을 □ 상관없어요.",
  "opt": [
   "타든지",
   "타던지"
  ],
  "ans": 0,
  "exp": "선택을 나타낼 때는 -든지를 써요."
 },
 {
  "id": "advanced-02",
  "level": "advanced",
  "q": "어제 얼마나 춥□ 손이 얼 뻔했어요.",
  "opt": [
   "던지",
   "든지"
  ],
  "ans": 0,
  "exp": "지난 경험의 정도를 회상할 때는 -던지를 써요."
 },
 {
  "id": "advanced-03",
  "level": "advanced",
  "q": "학생□ 지켜야 할 책임이 있어요.",
  "opt": [
   "으로서",
   "으로써"
  ],
  "ans": 0,
  "exp": "지위나 자격을 나타내는 조사는 (으)로서예요."
 },
 {
  "id": "advanced-04",
  "level": "advanced",
  "q": "대화□ 오해를 풀었어요.",
  "opt": [
   "로써",
   "로서"
  ],
  "ans": 0,
  "exp": "수단이나 방법을 나타내는 조사는 (으)로써예요."
 },
 {
  "id": "advanced-05",
  "level": "advanced",
  "q": "그 사람이 어제 집에 □ 들었어요.",
  "opt": [
   "갔다고",
   "갓다고"
  ],
  "ans": 0,
  "exp": "가다의 과거형 갔다에 인용 어미 -고가 이어져요."
 },
 {
  "id": "advanced-06",
  "level": "advanced",
  "q": "친구에게 들었는데, 내일 비가 온□.",
  "opt": [
   "대",
   "데"
  ],
  "ans": 0,
  "exp": "다른 사람에게 들은 말을 전할 때는 -대(다고 해)를 써요."
 },
 {
  "id": "advanced-07",
  "level": "advanced",
  "q": "내가 직접 먹어 보니 정말 맛있□.",
  "opt": [
   "더라",
   "드라"
  ],
  "ans": 0,
  "exp": "과거 경험을 회상하는 어미는 -더라예요."
 },
 {
  "id": "advanced-08",
  "level": "advanced",
  "q": "한국에 □ 삼 년이 되었어요.",
  "opt": [
   "온 지",
   "온지"
  ],
  "ans": 0,
  "exp": "시간의 경과를 나타내는 의존 명사 지는 띄어 써요."
 },
 {
  "id": "advanced-09",
  "level": "advanced",
  "q": "여기에 □ 책이 있어요.",
  "opt": [
   "읽을 수 있는",
   "읽을수 있는"
  ],
  "ans": 0,
  "exp": "의존 명사 수는 앞말과 띄어 써요."
 },
 {
  "id": "advanced-10",
  "level": "advanced",
  "q": "그 영화를 □ 있어요.",
  "opt": [
   "본 적이",
   "본적이"
  ],
  "ans": 0,
  "exp": "경험을 뜻하는 의존 명사 적은 띄어 써요."
 },
 {
  "id": "advanced-11",
  "level": "advanced",
  "q": "□만 덜어 가세요.",
  "opt": [
   "먹을 만큼",
   "먹을만큼"
  ],
  "ans": 0,
  "exp": "관형형 뒤의 의존 명사 만큼은 띄어 써요."
 },
 {
  "id": "advanced-12",
  "level": "advanced",
  "q": "□ 열심히 달렸어요.",
  "opt": [
   "친구만큼",
   "친구 만큼"
  ],
  "ans": 0,
  "exp": "체언 뒤에 붙는 조사는 만큼이에요."
 },
 {
  "id": "advanced-13",
  "level": "advanced",
  "q": "그는 □ 아무 말도 하지 않았어요.",
  "opt": [
   "웃을 뿐",
   "웃을뿐"
  ],
  "ans": 0,
  "exp": "관형형 뒤의 의존 명사 뿐은 띄어 써요."
 },
 {
  "id": "advanced-14",
  "level": "advanced",
  "q": "교실에는 □이에요.",
  "opt": [
   "나뿐",
   "나 뿐"
  ],
  "ans": 0,
  "exp": "체언 뒤의 조사는 뿐이에요."
 },
 {
  "id": "advanced-15",
  "level": "advanced",
  "q": "할 수 □ 최선을 다해요.",
  "opt": [
   "있는 한",
   "있는한"
  ],
  "ans": 0,
  "exp": "조건을 뜻하는 의존 명사 한은 앞말과 띄어 써요."
 },
 {
  "id": "advanced-16",
  "level": "advanced",
  "q": "기회가 딱 □ 남았어요.",
  "opt": [
   "한 번",
   "한번"
  ],
  "ans": 0,
  "exp": "횟수를 세는 한 번은 띄어 써요."
 },
 {
  "id": "advanced-17",
  "level": "advanced",
  "q": "책을 □씩 가져가세요.",
  "opt": [
   "한 권",
   "한권"
  ],
  "ans": 0,
  "exp": "단위를 나타내는 의존 명사 권은 수 관형사와 띄어 써요."
 },
 {
  "id": "advanced-18",
  "level": "advanced",
  "q": "책상에는 □ 없어요.",
  "opt": [
   "연필밖에",
   "연필 밖에"
  ],
  "ans": 0,
  "exp": "그것 이외에는 없다는 뜻의 조사 밖에는 붙여 써요."
 },
 {
  "id": "advanced-19",
  "level": "advanced",
  "q": "친구□ 선물을 주었어요.",
  "opt": [
   "에게만",
   "에게 만"
  ],
  "ans": 0,
  "exp": "조사는 앞말에 붙여 써요."
 },
 {
  "id": "advanced-20",
  "level": "advanced",
  "q": "그것은 □ 모르는 일이에요.",
  "opt": [
   "아무도",
   "아무 도"
  ],
  "ans": 0,
  "exp": "아무에 조사 도를 붙여 아무도라고 써요."
 },
 {
  "id": "advanced-21",
  "level": "advanced",
  "q": "나는 네가 □ 알아요.",
  "opt": [
   "한 일을",
   "한일을"
  ],
  "ans": 0,
  "exp": "하다의 관형형 한과 명사 일을 띄어 써요."
 },
 {
  "id": "advanced-22",
  "level": "advanced",
  "q": "일을 □ 끝냈나요?",
  "opt": [
   "어느 정도",
   "어느정도"
  ],
  "ans": 0,
  "exp": "어느와 정도는 각각의 단어예요."
 },
 {
  "id": "advanced-23",
  "level": "advanced",
  "q": "그는 □ 일에 집중했어요.",
  "opt": [
   "오로지",
   "오로 지"
  ],
  "ans": 0,
  "exp": "오로지는 한 단어로 써요."
 },
 {
  "id": "advanced-24",
  "level": "advanced",
  "q": "무슨 일이 □지 모르겠어요.",
  "opt": [
   "일어날",
   "일어 날"
  ],
  "ans": 0,
  "exp": "발생하다는 뜻의 일어나다는 한 단어예요."
 },
 {
  "id": "advanced-25",
  "level": "advanced",
  "q": "두 팀이 힘을 □ 문제를 해결했어요.",
  "opt": [
   "합쳐",
   "합처"
  ],
  "ans": 0,
  "exp": "합치다에 -어가 붙으면 합쳐가 돼요."
 },
 {
  "id": "advanced-26",
  "level": "advanced",
  "q": "그 일을 □ 할 생각이에요.",
  "opt": [
   "곧바로",
   "곧 바로"
  ],
  "ans": 0,
  "exp": "곧바로는 바로라는 뜻의 한 단어예요."
 },
 {
  "id": "advanced-27",
  "level": "advanced",
  "q": "선생님의 □을 들었어요.",
  "opt": [
   "가르침",
   "가리침"
  ],
  "ans": 0,
  "exp": "지식을 알려 주는 것은 가르치다예요."
 },
 {
  "id": "advanced-28",
  "level": "advanced",
  "q": "지도에서 목적지를 □ 주세요.",
  "opt": [
   "가리켜",
   "가르쳐"
  ],
  "ans": 0,
  "exp": "손이나 표시로 위치를 지시하는 것은 가리키다예요."
 },
 {
  "id": "advanced-29",
  "level": "advanced",
  "q": "옷의 색을 다른 옷과 □.",
  "opt": [
   "맞추었어요",
   "맞히었어요"
  ],
  "ans": 0,
  "exp": "서로 어울리도록 조정하는 것은 맞추다예요."
 },
 {
  "id": "advanced-30",
  "level": "advanced",
  "q": "그 말은 □ 잊지 못해요.",
  "opt": [
   "결코",
   "결고"
  ],
  "ans": 0,
  "exp": "강한 부정을 나타내는 말은 결코예요."
 },
 {
  "id": "advanced-31",
  "level": "advanced",
  "q": "친구가 약속 시간을 □.",
  "opt": [
   "어겼어요",
   "어겻어요"
  ],
  "ans": 0,
  "exp": "어기다에 -었-이 붙으면 어겼어요가 돼요."
 },
 {
  "id": "advanced-32",
  "level": "advanced",
  "q": "□에 한 일을 다시 생각해 보세요.",
  "opt": [
   "지난번",
   "지난 번"
  ],
  "ans": 0,
  "exp": "바로 앞서 있었던 때는 지난번이에요."
 },
 {
  "id": "advanced-33",
  "level": "advanced",
  "q": "그 사람의 □ 행동에 놀랐어요.",
  "opt": [
   "뜻밖의",
   "뜻 밖의"
  ],
  "ans": 0,
  "exp": "뜻밖은 생각하지 못한 경우를 나타내는 한 단어예요."
 },
 {
  "id": "advanced-34",
  "level": "advanced",
  "q": "서로의 생각이 너무 □.",
  "opt": [
   "달라요",
   "다라요"
  ],
  "ans": 0,
  "exp": "다르다에 -아요가 붙으면 달라요가 돼요."
 },
 {
  "id": "advanced-35",
  "level": "advanced",
  "q": "온도가 □ 물이 끓었어요.",
  "opt": [
   "높아져",
   "노파져"
  ],
  "ans": 0,
  "exp": "높다의 받침 ㅍ을 유지해요."
 },
 {
  "id": "advanced-36",
  "level": "advanced",
  "q": "일을 끝내고 나서야 마음이 □.",
  "opt": [
   "놓였어요",
   "노였어요"
  ],
  "ans": 0,
  "exp": "놓이다의 활용형은 놓였어요예요."
 },
 {
  "id": "advanced-37",
  "level": "advanced",
  "q": "여러 가지 상황을 □ 판단했어요.",
  "opt": [
   "고려해",
   "고려헤"
  ],
  "ans": 0,
  "exp": "고려하다의 활용형은 고려해예요."
 },
 {
  "id": "advanced-38",
  "level": "advanced",
  "q": "그 작품은 작가의 □이 돋보여요.",
  "opt": [
   "창의성",
   "창이성"
  ],
  "ans": 0,
  "exp": "새로운 생각을 만들어 내는 성질은 창의성이에요."
 },
 {
  "id": "advanced-39",
  "level": "advanced",
  "q": "할 일이 많아서 □ 정신이 없어요.",
  "opt": [
   "온종일",
   "온 종일"
  ],
  "ans": 0,
  "exp": "하루 종일을 뜻하는 온종일은 한 단어예요."
 },
 {
  "id": "advanced-40",
  "level": "advanced",
  "q": "□ 하면 문제를 풀 수 있을까요?",
  "opt": [
   "어떻게",
   "어떡해"
  ],
  "ans": 0,
  "exp": "방법을 묻고 뒤에 하다가 이어질 때는 어떻게를 써요."
 },
 {
  "id": "advanced-41",
  "level": "advanced",
  "q": "서로 □ 이야기를 나누었어요.",
  "opt": [
   "차근차근",
   "차근 차근"
  ],
  "ans": 0,
  "exp": "차근차근은 순서 있게 하나씩이라는 뜻의 한 단어예요."
 },
 {
  "id": "advanced-42",
  "level": "advanced",
  "q": "책을 읽고 □을 썼어요.",
  "opt": [
   "독후감",
   "독후깜"
  ],
  "ans": 0,
  "exp": "독서 후의 감상은 독후감이에요."
 },
 {
  "id": "advanced-43",
  "level": "advanced",
  "q": "□ 생각하고 대답하세요.",
  "opt": [
   "곰곰이",
   "곰곰히"
  ],
  "ans": 0,
  "exp": "깊이 생각하는 모양은 곰곰이로 적어요."
 },
 {
  "id": "advanced-44",
  "level": "advanced",
  "q": "사람들을 □ 만나 이야기했어요.",
  "opt": [
   "일일이",
   "일일히"
  ],
  "ans": 0,
  "exp": "하나하나 빠짐없이 뜻하는 말은 일일이예요."
 },
 {
  "id": "advanced-45",
  "level": "advanced",
  "q": "□ 예의를 지키세요.",
  "opt": [
   "깍듯이",
   "깍듯히"
  ],
  "ans": 0,
  "exp": "예의 바르게 행동하는 모양은 깍듯이로 적어요."
 },
 {
  "id": "advanced-46",
  "level": "advanced",
  "q": "시간을 □ 쓰세요.",
  "opt": [
   "알뜰히",
   "알뜰이"
  ],
  "ans": 0,
  "exp": "알뜰하다는 알뜰히로 적어요."
 },
 {
  "id": "advanced-47",
  "level": "advanced",
  "q": "자신의 잘못을 □ 뉘우쳤어요.",
  "opt": [
   "깊이",
   "깊히"
  ],
  "ans": 0,
  "exp": "깊게라는 뜻의 부사는 깊이예요."
 },
 {
  "id": "advanced-48",
  "level": "advanced",
  "q": "나는 그 말을 □ 듣고 있었어요.",
  "opt": [
   "가만히",
   "가만이"
  ],
  "ans": 0,
  "exp": "움직임 없이 조용히 있는 모양은 가만히예요."
 },
 {
  "id": "advanced-49",
  "level": "advanced",
  "q": "그 학생은 문제를 □ 풀었어요.",
  "opt": [
   "꼼꼼히",
   "꼼꼼이"
  ],
  "ans": 0,
  "exp": "꼼꼼하다에서 나온 부사는 꼼꼼히예요."
 },
 {
  "id": "advanced-50",
  "level": "advanced",
  "q": "친구를 □ 기다렸어요.",
  "opt": [
   "하염없이",
   "하염업이"
  ],
  "ans": 0,
  "exp": "하염없다에서 나온 부사는 하염없이예요."
 }
];
 const levels=Object.freeze({mixed:"전체",beginner:"초급",intermediate:"중급",advanced:"고급"});
 function shuffle(values,rng=Math.random){
  const result=[...values];
  for(let i=result.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
  return result;
 }
 function createDeck(level="mixed",rng=Math.random){
  const pool=questions.filter(q=>level==="mixed"||q.level===level);
  if(!pool.length)throw Error("Invalid question level");
  let deck=[],lastId=null;
  return {next(){
   if(!deck.length){deck=shuffle(pool,rng);if(deck.length>1&&deck[deck.length-1].id===lastId){[deck[0],deck[deck.length-1]]=[deck[deck.length-1],deck[0]];}}
   const q=deck.pop();lastId=q.id;
   const order=shuffle(q.opt.map((_,i)=>i),rng);
   return {...q,opt:order.map(i=>q.opt[i]),ans:order.indexOf(q.ans)};
  }};
 }
 function drawCards(cards,rng=Math.random){return shuffle(cards,rng).slice(0,4);}
 root.YutContent=Object.freeze({questions,levels,shuffle,createDeck,drawCards});
})(globalThis);
