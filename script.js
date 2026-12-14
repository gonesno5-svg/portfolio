/* ==========================================================================
   KimSujeong Portfolio — Main Script
   --------------------------------------------------------------------------
   [사용 방법]
   1. 아래 PROFILE 객체에서 본인 소개글, 이메일, 학력, 스킬을 수정하세요.
   2. 아래 WORKS 배열에서 파일 경로(src), 제목(title), 설명(description)만
      정리한 이미지/영상 파일 경로로 교체하면 모든 페이지에 자동 반영됩니다.
   ========================================================================== */

/* 1. 프로필 & 소개 정보 (Home 히어로 / About 소개 더보기) */
const PROFILE = {
  // 프로필 사진 경로 (비워두면 목업처럼 회색 원형 플레이스홀더로 표시됩니다)
  avatar: "works/profile.png",
  homeIntro:
    "편집 디자인과 타이포그래피, 패턴, 그리고 영상에 이르기까지 서로 다른 매체를 넘나들며 작업합니다. 하나의 방식에 두기보다, 이야기가 가장 잘 드러나는 매체를 찾아 어느 것 하나 놓치지 않습니다. 지금의 사고와 실험이 담긴 작업들을 차곡차곡 기록했습니다.",
  homeSub: "아래로 스크롤해 작업들을 살펴보세요.",
  aboutParagraphs: [
    "안녕하세요, 그래픽 디자이너 김수정입니다. 편집 디자인과 타이포그래피, 패턴, 그리고 영상에 이르기까지 서로 다른 매체를 넘나들며 작업합니다. 하나의 방식에 머무르기보다, 이야기가 가장 잘 드러나는 표현을 찾아 시각 언어를 넓혀갑니다.",
    "저는 하나의 틀 안에 머무르기보다 여러 가지 시각 표현 방식을 시도하는 것을 좋아합니다. 어떤 이야기는 책과 지면 위에서 정교한 조판을 통해 힘을 얻고, 어떤 아이디어는 움직임과 소리가 더해져 비로소 완성됩니다. 영역의 경계보다 표현의 본질에 집중하며, 어느 것 하나 놓치지 않는 단단한 태도로 모든 작업에 임합니다.",
    "이 포트폴리오에는 그동안 진행했던 그래픽, 타이포그래피, 패턴, 모션, 드로잉 작업들을 차곡차곡 담았습니다. 디자이너로서의 고민과 실험의 흔적들을 천천히 살펴보실 수 있습니다. 앞으로도 경계 없이 시도하며, 사람의 시선과 마음에 오래 남는 작업을 만들어가고 싶습니다."
  ],
  contactLabel: "CONTACT",
  email: "gonesno5@naver.com", // 본인 이메일로 수정하세요
  education: [
    { period: "2024 – 현재", detail: "한경국립대학교 시각미디어디자인과 재학" },
    { period: "2021 – 2023", detail: "고등학교 졸업" }
  ],
  skills: [
    "Adobe Illustrator",
    "Adobe Photoshop",
    "Adobe InDesign",
    "After Effects",
    "Premiere Pro",
    "Figma"
  ]
};

/* 2. 홈 화면 대표 작업 4개 (WORKS의 id 순서대로 배치됩니다) */
const HOME_FEATURED_IDS = [
  "poster-dopamine",
  "video-balloon",
  "book-space",
  "poster-miozar-red"
];

/* 3. 전체 작업물 데이터
   - category: "motion" | "graphic" | "drawing"
   - sub:
       motion  -> "gif" | "video"
       graphic -> "poster" | "pattern" | "book" | "typography"
       drawing -> "drawing"
   - type: "image" | "video"
   - 파일 정리 후 src 경로만 새 폴더/파일명으로 바꿔주세요. (예: "images/poster_01.jpg")
*/
const WORKS = [
  /* ===================== GRAPHIC : POSTER ===================== */
  {
    id: "poster-positive",
    category: "graphic",
    sub: "poster",
    type: "image",
    title: "만화로 보는 긍정적인 사고 방법",
    homeTag: "Poster · Infographic",
    year: "2025",
    meta: "Poster · Infographic",
    src: "works/poster_01.jpg",
    description: [
      "복잡한 심리학적 사고 전환 과정을 누구나 친근하게 읽을 수 있도록 4컷 만화 형식과 캐릭터를 결합해 시각화한 인포그래픽 포스터입니다.",
      "일상에서 마주하는 부정적인 감정을 어떻게 긍정적인 시선으로 전환할 수 있는지 단계별로 풀어내어, 정보 전달과 시각적 재미의 균형을 맞추고자 했습니다.",
      "핵심 메시지를 하단의 3단계 요약 리스트로 정리해 한눈에 내용을 기억하고 실생활에 적용할 수 있도록 구성했습니다."
    ],
    process: {
      caption: "시안 및 전개 과정",
      text: "초기 시안에서는 긍정적인 사고가 자라나는 과정을 나무와 새싹의 성장에 비유해 표현했습니다. 이후 독자가 캐릭터의 감정선에 더 쉽게 공감할 수 있도록 직접 개발한 캐릭터 중심의 만화 내러티브로 방향을 전환해 완성도를 높였습니다.",
      media: []
    }
  },
  {
    id: "poster-dopamine",
    category: "graphic",
    sub: "poster",
    type: "image",
    title: "Dopamine Idea",
    homeTag: "Poster / Typo",
    year: "2025",
    meta: "Poster · Typography",
    src: "works/poster_02.png",
    description: [
      "아이디어가 떠오르는 순간의 강렬한 자극과 몰입을 '도파민'이라는 키워드로 풀어낸 타이포그래피 포스터입니다.",
      "강렬한 마젠타 톤과 콜라주 질감 위에 해체·재조합된 영문 타이포를 배치해 창의적 영감이 폭발하는 리듬을 표현했습니다."
    ],
    process: {
      caption: "시리즈 포스터 베리에이션",
      text: "동일한 주제를 한글 세로 조판과 그리드 분할 타이포 등 여러 레이아웃으로 실험하며, 텍스트 자체가 하나의 이미지처럼 읽히는 지점을 탐구했습니다.",
      media: [
        { type: "image", src: "works/poster_02_process_1.png" },
        { type: "image", src: "works/poster_02_process_2.png" }
      ]
    }
  },
  {
    id: "poster-self-info",
    category: "graphic",
    sub: "poster",
    type: "image",
    title: "차분한 탐험가 김수정",
    homeTag: "Poster · Infographic",
    year: "2025",
    meta: "Poster · Self Infographic",
    src: "works/poster_03.jpg",
    description: [
      "나만의 성향, 관심사, 작업 키워드를 하나의 캐릭터와 정보 카드로 정리한 자기소개 인포그래픽 포스터입니다.",
      "따뜻한 옐로우 배경 위에 중앙 캐릭터를 두고 주변 영역을 체계적인 정보 모듈로 배치해 시선 흐름을 정리했습니다."
    ]
  },
  {
    id: "poster-pomegranate",
    category: "graphic",
    sub: "poster",
    type: "image",
    title: "Fresh & Healthy Pomegranate Juice",
    homeTag: "Poster · Advertising",
    year: "2025",
    meta: "Poster · Advertising",
    src: "works/poster_04.png",
    description: [
      "석류 주스의 신선함과 생동감을 강조한 광고 포스터 작업입니다.",
      "튀어 오르는 과즙의 역동적인 형태와 채도 높은 붉은 컬러를 중심으로 청량한 시각적 인상을 만들었습니다."
    ]
  },
  {
    id: "poster-miozar-grid",
    category: "graphic",
    sub: "poster",
    type: "image",
    title: "MIOZAR — Furniture for Both",
    homeTag: "Poster · Branding",
    year: "2025",
    meta: "Poster · Brand Grid",
    src: "works/poster_05.png",
    description: [
      "사람과 반려묘가 함께 사용하는 가구 브랜드 MIOZAR의 제품 라인업을 소개하는 홍보 포스터입니다.",
      "깔끔한 4분할 그리드 안에 각 가구의 기능과 형태를 명료하게 배치해 브랜드 아이덴티티를 전달합니다."
    ]
  },
  {
    id: "poster-addiction",
    category: "graphic",
    sub: "poster",
    type: "image",
    title: "Addiction or Achievement",
    homeTag: "Poster · Graphic",
    year: "2025",
    meta: "Poster · Campaign",
    src: "works/poster_06.jpg",
    description: [
      "도파민을 어떻게 사용하느냐에 따라 중독이 될 수도, 성취의 원동력이 될 수도 있다는 이중성을 대비 구도로 표현한 포스터입니다.",
      "좌측의 생기 있는 컬러와 우측의 무채색 스마트폰 화면을 대조시켜 메시지를 직관적으로 전달합니다."
    ],
    process: {
      caption: "레이아웃 전개 시안",
      text: "그래픽 요소와 인물의 대비 구도를 여러 형태로 실험하며 메시지가 가장 명확하게 전달되는 분할선을 찾았습니다.",
      media: [
        { type: "image", src: "works/poster_06_process_1.png" }
      ]
    }
  },
  {
    id: "poster-engine",
    category: "graphic",
    sub: "poster",
    type: "image",
    title: "도파민은 나아가게 한다",
    homeTag: "Poster · Graphic",
    year: "2025",
    meta: "Poster · Visual Metaphor",
    src: "works/poster_07.jpg",
    description: [
      "우리를 앞으로 움직이게 만드는 동력으로서의 도파민을 기계 엔진의 이미지에 빗대어 표현한 포스터입니다."
    ]
  },
  {
    id: "poster-lightbulb",
    category: "graphic",
    sub: "poster",
    type: "image",
    title: "도파민은 생각을 밝힌다",
    homeTag: "Poster · Minimal",
    year: "2025",
    meta: "Poster · Minimal Graphic",
    src: "works/poster_08.png",
    description: [
      "아이디어가 점화되는 찰나의 순간을 전구의 따뜻한 빛과 절제된 타이포그래피 배치로 담아낸 포스터입니다."
    ]
  },
  {
    id: "poster-self-exam",
    category: "graphic",
    sub: "poster",
    type: "image",
    title: "자아 탐구 영역",
    homeTag: "Poster · Editorial",
    year: "2025",
    meta: "Poster · Editorial Concept",
    src: "works/poster_09.png",
    description: [
      "시험지 레이아웃을 차용해 스스로에 대한 질문과 답을 채점하듯 풀어낸 컨셉 포스터입니다.",
      "익숙한 지면 구조 속에 개인의 서사와 유머를 녹여내어 시선을 붙잡고 읽히도록 디자인했습니다."
    ]
  },
  {
    id: "poster-miozar-red",
    category: "graphic",
    sub: "poster",
    type: "image",
    title: "Furniture Brands",
    homeTag: "Poster",
    year: "2025",
    meta: "Poster · MIOZAR No.1 Sofa",
    src: "works/poster_10.png",
    description: [
      "반려동물과 함께 쓰는 소파 브랜드 MIOZAR의 대표 제품을 강렬한 버건디·레드 그래픽 패턴과 함께 구성한 프로모션 포스터입니다.",
      "세로로 배치한 볼드한 브랜드 워드마크와 부드러운 곡선형 가구의 대비로 시선을 집중시켰습니다."
    ],
    process: {
      caption: "시리즈 포스터 구성",
      text: "대표 제품 포스터와 함께 브랜드 전체 라인업을 한눈에 보여주는 그리드 포스터를 세트로 기획해 톤앤매너를 통일했습니다.",
      media: [
        { type: "image", src: "works/poster_05.png" }
      ]
    }
  },
  {
    id: "poster-sujeong-typo",
    category: "graphic",
    sub: "poster",
    type: "image",
    title: "수정 — 타이포 포스터",
    homeTag: "Poster · Typo",
    year: "2025",
    meta: "Poster · Typography",
    src: "works/poster_11.png",
    description: [
      "이름 '수정'의 자음과 모음을 기하학적인 면 분할과 질감으로 재구성한 타이포그래피 포스터입니다."
    ]
  },

  /* ===================== GRAPHIC : PATTERN ===================== */
  {
    id: "pattern-wave",
    category: "graphic",
    sub: "pattern",
    type: "image",
    title: "Organic Wave Pattern",
    homeTag: "Pattern",
    year: "2025",
    meta: "Pattern · Black & White",
    src: "works/pattern_01.jpg",
    description: [
      "물결처럼 흐르는 유기적 곡선 모듈을 반복 배치해 리듬감과 밀도를 만들어낸 흑백 패턴 작업입니다."
    ]
  },
  {
    id: "pattern-grid",
    category: "graphic",
    sub: "pattern",
    type: "image",
    title: "Fine Modular Grid Pattern",
    homeTag: "Pattern",
    year: "2025",
    meta: "Pattern · Geometric",
    src: "works/pattern_02.jpg",
    description: [
      "섬세한 선과 기하학적 단위를 촘촘하게 배열해 직물과 같은 시각적 텍스처를 구현한 패턴입니다."
    ]
  },
  {
    id: "pattern-serif",
    category: "graphic",
    sub: "pattern",
    type: "image",
    title: "Typo Modular Pattern",
    homeTag: "Pattern",
    year: "2025",
    meta: "Pattern · Typography",
    src: "works/pattern_03.png",
    description: [
      "활자의 곡선과 세리프 형태를 패턴 모듈로 전환해 흑백의 강한 대비와 조형적 균형을 탐구한 작업입니다."
    ]
  },

  /* ===================== GRAPHIC : BOOK ===================== */
  {
    id: "book-space",
    category: "graphic",
    sub: "book",
    type: "image",
    title: "Text Book",
    homeTag: "Editorial Design",
    year: "2025",
    meta: "Editorial · Pop-up Book",
    src: "works/book_01.png",
    description: [
      "「1장. 드러난 우주 정거장」을 주제로 정보 텍스트와 일러스트레이션을 결합한 편집 디자인 및 팝업북 작업입니다.",
      "깊은 우주 색감 위에 위성과 우주인 그래픽을 배치해 페이지를 넘길 때 입체적인 몰입감을 느낄 수 있도록 구성했습니다."
    ]
  },
  {
    id: "book-writing",
    category: "graphic",
    sub: "book",
    type: "image",
    title: "글쓰기의 말들",
    homeTag: "Book Design",
    year: "2025",
    meta: "Editorial · Book Cover",
    src: "works/book_02.png",
    description: [
      "은유 작가의 『글쓰기의 말들』을 타이포그래피 중심으로 재해석한 북 디자인 작업입니다.",
      "문장이 펼쳐지고 흩어지며 쌓이는 이미지를 짙은 그린 컬러와 한글 자모의 흐름으로 표현했습니다."
    ]
  },
  {
    id: "book-summer",
    category: "graphic",
    sub: "book",
    type: "image",
    title: "여름을 좋아하는 나에게의 할말이 있어",
    homeTag: "Book Design",
    year: "2025",
    meta: "Editorial · Book Cover",
    src: "works/book_03.png",
    description: [
      "밴드 '루시(LUCY)'의 노래와 그 안에 담긴 정서를 엮어낸 북 디자인 작업 「여름을 좋아하는 너에게 할 말이 있어」입니다.",
      "청량한 여름 공기와 닮은 루시 음악의 분위기를 맑은 하늘·뭉게구름 이미지와 절제된 세로 조판으로 시각화하여, 노래를 눈으로 읽는 듯한 경험을 담고자 했습니다."
    ]
  },

  /* ===================== GRAPHIC : TYPOGRAPHY ===================== */
  {
    id: "typo-healis",
    category: "graphic",
    sub: "typography",
    type: "image",
    title: "healis",
    homeTag: "Typography",
    year: "2025",
    meta: "Typography · Lettering",
    src: "works/typo_01.png",
    description: [
      "자연과 치유의 이미지를 유연한 필기체 곡선과 나뭇잎 모티프로 결합한 영문 레터링 로고 작업입니다."
    ]
  },
  {
    id: "typo-dongmun",
    category: "graphic",
    sub: "typography",
    type: "image",
    title: "동문서답",
    homeTag: "Typography",
    year: "2025",
    meta: "Typography · Hangul Lettering",
    src: "works/typo_02.png",
    description: [
      "밴드 '루시(LUCY)'의 노래 「동문서답」을 타이포그래피로 재해석해 제작한 한글 레터링 작업입니다.",
      "곡이 지닌 경쾌하고 위트 있는 분위기와 엉뚱한 리듬감을 물음표 형태와 둥근 획 끝 디테일로 풀어냈습니다."
    ]
  },

  /* ===================== MOTION : GIF ===================== */
  {
    id: "motion-gif-1",
    category: "motion",
    sub: "gif",
    type: "image",
    title: "간결한, 순환하는",
    homeTag: "Motion · GIF",
    year: "2025",
    meta: "Motion Graphic · Loop GIF",
    src: "works/motion_01.gif",
    description: [
      "최소한의 선과 움직임만으로 끊김 없이 순환하는 리듬을 설계한 루프 모션 그래픽입니다."
    ]
  },
  {
    id: "motion-gif-2",
    category: "motion",
    sub: "gif",
    type: "image",
    title: "복잡한, 일회적인",
    homeTag: "Motion · GIF",
    year: "2025",
    meta: "Motion Graphic · GIF",
    src: "works/motion_02.gif",
    description: [
      "회전하고 확장되는 흑백 나선 형태를 통해 밀도 높은 시각적 긴장감과 변화의 흐름을 표현한 모션 작업입니다."
    ]
  },
  {
    id: "motion-gif-3",
    category: "motion",
    sub: "gif",
    type: "image",
    title: "Circle Rhythm",
    homeTag: "Motion · GIF",
    year: "2025",
    meta: "Motion Graphic · Minimal GIF",
    src: "works/motion_03.gif",
    description: [
      "어두운 공간 위를 유영하는 하나의 흰 원의 궤적과 속도 변화를 통해 절제된 움직임을 탐구한 모션 작업입니다."
    ]
  },

  /* ===================== MOTION : VIDEO ===================== */
  {
    id: "video-penguin",
    category: "motion",
    sub: "video",
    type: "video",
    title: "3D Penguin Character",
    homeTag: "Motion · 3D",
    year: "2025",
    meta: "3D Motion · Character",
    src: "works/video_01.mov",
    description: [
      "직접 모델링하고 리깅한 3D 펭귄 캐릭터의 기본 동작과 표정 변화를 구현한 모션 테스트 영상입니다."
    ]
  },
  {
    id: "video-castle",
    category: "motion",
    sub: "video",
    type: "video",
    title: "Aria : 마왕의 집",
    summary: "마족의 지배 아래 놓인 '안비국'에서 주인공 아리아가 마왕의 성당을 찾아가는 3D 모션그래픽 프로젝트입니다.",
    homeTag: "Motion · 3D",
    year: "2025",
    meta: "3D Motion Graphic · Low-Poly World",
    src: "works/video_02.mp4",
    description: [
      "10년 전 용사와 마왕의 치열한 전투 끝에 마법 제국이 쇠퇴하고, 인간들이 마족의 감시와 억압 속에 살아가는 통일 국가 '안비국'을 배경으로 한 3D 모션그래픽 프로젝트입니다.",
      "주인공 '아리아(Aria, 추정 나이 17세)'는 겉으로는 순종적이고 조용하지만, 과거 전쟁으로 가족을 잃은 상처와 복수심, 강한 생존 본능을 품은 인물입니다. 마법 재능은 없지만 뛰어난 지략과 처세술로 마왕의 마음을 사로잡아 권력을 얻고 인간 세상을 되찾겠다는 목표를 지니고 있습니다.",
      "본 영상에서는 마왕이 가장 큰 성당을 거처로 삼아 지배하고 있는 '마왕의 집'에 아리아가 직접 찾아가, 처음으로 마왕의 얼굴을 마주하는 긴장감 넘치는 순간을 어두운 조명과 카메라 워킹으로 연출했습니다."
    ],
    specs: [
      {
        label: "Character · Aria",
        value: "추정 나이 17세 (2005.03.06) · 순종적인 겉모습 뒤에 냉철한 상황 판단력과 야망, 가족에 대한 그리움을 감춘 인물"
      },
      {
        label: "Low-Poly World",
        value: "안비국 — 마왕이 지배하는 어둡고 신비로운 로우폴리 월드. 성당 건물을 중심으로 마당과 레드 카펫을 배치해 위압적인 공간을 구성"
      },
      {
        label: "Concept & Color",
        value: "키워드: 어두움 · 신비로움 · 무서움 / 포인트 컬러: 블랙 & 퍼플"
      },
      {
        label: "Props",
        value: "성당, 마당, 앙상한 나무, 울타리, 촛불, 레드 카펫, 마왕, 지팡이"
      }
    ],
    process: {
      caption: "기획 → 모델링 → 재질·조명 완성 과정",
      text: "① 기획(#블랙·퍼플): 아리아 캐릭터 4면 시트와 마왕의 성당 공간 콘셉트 스케치 설정 → ② 중간과정(#기본 요소): 캐릭터 3D 모델링과 성당·마당·나무 등 로우폴리 와이어프레임 구축 → ③ 완성(#재질·빛): 블랙·퍼플 톤의 재질과 촛불·야간 조명을 더해 어둡고 신비로운 최종 장면을 완성했습니다.",
      // PDF 속 캐릭터 5컷/진행과정 이미지를 works/ 폴더에 넣으시면 아래 배열에 추가할 수 있습니다.
      media: []
    }
  },
  {
    id: "video-balloon",
    category: "motion",
    sub: "video",
    type: "video",
    title: "작은 제빵사의 빵집 이야기",
    summary: "빵집 주인이 없는 사이, 아주 작은 꼬마 제빵사가 몰래 따뜻한 빵을 구워내는 AI 클레이메이션 단편 영상입니다.",
    homeTag: "AI Video · Claymation",
    year: "2025",
    meta: "AI Video · 3D Stop-Motion Claymation",
    src: "works/video_03.mp4",
    description: [
      "AI 영상 생성 툴을 활용해 제작한 3D 스톱모션 클레이메이션 단편 영상입니다.",
      "햇살이 들어오는 고요한 빵집에서 주인이 없는 사이, 얼굴에 밀가루를 묻힌 아주 작은 꼬마 제빵사가 직접 반죽을 치대고 화덕에 빵을 구워내는 따뜻한 이야기를 담았습니다.",
      "가게 문을 열고 들어온 빵집 사장님이 갓 구워져 김이 모락모락 나는 빵을 발견하고 놀라는 순간까지, 일관된 캐릭터 외형과 따뜻한 점토 질감, 동화적인 조명 연출을 유지하는 데 집중했습니다."
    ],
    process: {
      caption: "캐릭터 4면 시트 & 테스트 컷",
      text: "AI 영상 생성 시 캐릭터의 일관성을 유지하기 위해 먼저 꼬마 제빵사의 4면 시트(정면·오른쪽면·왼쪽면·뒷면)를 구축하고, 반죽을 젓는 장면의 클레이 질감과 카메라 움직임을 테스트 클립으로 검증한 뒤 본편으로 이어 붙였습니다.",
      media: [
        { type: "image", src: "works/video_03_process_1.png" },
        {
          type: "video",
          src: "works/video_03_process_2.mp4"
        }
      ]
    }
  },
  {
    id: "video-ring-game",
    category: "motion",
    sub: "video",
    type: "video",
    title: "Interactive Motion Game",
    homeTag: "Motion · Interactive",
    year: "2025",
    meta: "Interactive · Hand Tracking",
    src: "works/video_04.mov",
    description: [
      "웹캠 손동작 인식을 이용해 링을 피해 점수를 획득하는 인터랙티브 모션 게임 시연 영상입니다.",
      "제한된 조작 조건('현재 좌우 조작만 가능합니다')을 게임 규칙으로 삼아 긴장감 있는 사용자 경험을 설계했습니다."
    ]
  },

  /* ===================== DRAWING ===================== */
  {
    id: "drawing-city",
    category: "drawing",
    sub: "drawing",
    type: "image",
    title: "Night City River",
    homeTag: "Drawing",
    year: "2025",
    meta: "Digital Illustration",
    src: "works/drawing_01.jpg",
    description: [
      "별빛 아래 도시의 야경과 강물의 원근감을 차분한 색채로 담아낸 디지털 풍경 드로잉입니다."
    ]
  },
  {
    id: "drawing-floral",
    category: "drawing",
    sub: "drawing",
    type: "image",
    title: "Spring Portrait",
    homeTag: "Drawing",
    year: "2025",
    meta: "Digital Illustration",
    src: "works/drawing_02.jpg",
    description: [
      "부드러운 핑크 톤과 꽃 패턴을 조화롭게 배치해 따스한 계절감을 표현한 인물 일러스트입니다."
    ]
  },
  {
    id: "drawing-red",
    category: "drawing",
    sub: "drawing",
    type: "image",
    title: "Red Contrast Portrait",
    homeTag: "Drawing",
    year: "2025",
    meta: "Digital Illustration",
    src: "works/drawing_03.jpg",
    description: [
      "강렬한 붉은 배경과 흑발의 대비를 통해 시선과 표정의 긴장감을 강조한 캐릭터 드로잉입니다."
    ]
  },
  {
    id: "drawing-chibi-blue",
    category: "drawing",
    sub: "drawing",
    type: "image",
    title: "SD Character — Blue",
    homeTag: "Drawing",
    year: "2025",
    meta: "Character Design",
    src: "works/drawing_04.jpg",
    description: [
      "경쾌한 블루 톤 의상과 깔끔한 선화로 개성을 살린 SD 캐릭터 디자인입니다."
    ]
  },
  {
    id: "drawing-chibi-pink",
    category: "drawing",
    sub: "drawing",
    type: "image",
    title: "SD Character — Flower",
    homeTag: "Drawing",
    year: "2025",
    meta: "Character Design",
    src: "works/drawing_05.jpg",
    description: [
      "포근한 파스텔 채색과 부드러운 명암으로 사랑스러운 분위기를 표현한 SD 캐릭터 드로잉입니다."
    ]
  },
  {
    id: "drawing-soft",
    category: "drawing",
    sub: "drawing",
    type: "image",
    title: "Soft Portrait Study",
    homeTag: "Drawing",
    year: "2025",
    meta: "Digital Painting",
    src: "works/drawing_06.jpg",
    description: [
      "부드러운 브러시 터치와 은은한 피부 톤 표현에 집중해 작업한 인물 디지털 페인팅입니다."
    ]
  }
];

/* ==========================================================================
   유틸리티 & 상태 관리
   ========================================================================== */
const appEl = document.getElementById("app");
const headerBackBtn = document.getElementById("headerBackBtn");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");
const toastEl = document.getElementById("toast");

let previousRoute = "home";
let currentRoute = "home";
let headerBackTarget = null;
let toastTimer = null;

/** 헤더 뒤로가기 버튼 표시 및 이동 대상 설정 */
function setHeaderBack(targetHash) {
  headerBackTarget = targetHash;
  if (headerBackBtn) {
    headerBackBtn.hidden = !targetHash;
  }
}

/** 경로 문자열을 브라우저에서 안전하게 읽도록 인코딩 (한글/공백 대응) */
function safeSrc(path) {
  if (!path) return "";
  return encodeURI(path.normalize("NFC"));
}

/** macOS(NFD) / GitHub(NFC) 한글 파일명 호환 fallback */
function attachMediaFallback(root) {
  root.querySelectorAll("img[data-raw-src], video[data-raw-src]").forEach((el) => {
    el.addEventListener("error", () => {
      const raw = el.getAttribute("data-raw-src");
      if (!raw) return;
      const tried = el.dataset.fallbackTried || "";
      if (!tried) {
        el.dataset.fallbackTried = "nfd";
        const suffix = el.tagName === "VIDEO" && !el.hasAttribute("controls") ? "#t=1" : "";
        el.src = encodeURI(raw.normalize("NFD")) + suffix;
      } else if (tried === "nfd" && el.tagName === "IMG") {
        // 이미지가 아직 없는 경우 깔끔한 플레이스홀더로 대체
        el.dataset.fallbackTried = "placeholder";
        el.style.minHeight = "160px";
        el.style.background = "#e6e4dc";
      }
    });
  });
}

/** 비디오 카드 미리보기 (호버 재생 + 자동 재생 지원) */
function attachVideoHoverPreview(root) {
  root.querySelectorAll("video[data-autoplay='true']").forEach((video) => {
    video.muted = true;
    video.play().catch(() => {});
  });

  root.querySelectorAll("video[data-preview='true']").forEach((video) => {
    const card = video.closest("a, article");
    if (!card) return;
    card.addEventListener("mouseenter", () => {
      video.play().catch(() => {});
    });
    card.addEventListener("mouseleave", () => {
      video.pause();
    });
  });
}

/** HTML 특수문자 이스케이프 */
function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** 토스트 알림 표시 */
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("is-show");
  }, 2200);
}

/** 라이트박스 열기/닫기 */
function openLightbox(src, rawSrc, caption) {
  lightboxImg.dataset.fallbackTried = "";
  lightboxImg.setAttribute("data-raw-src", rawSrc || "");
  lightboxImg.src = src;
  lightboxImg.alt = caption || "";
  lightboxCaption.textContent = caption || "";
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = "";
  document.body.style.overflow = "";
}

/** 모바일 메뉴 토글 */
function setMobileMenu(open) {
  mobileMenuBtn.classList.toggle("is-open", open);
  mobileMenuBtn.setAttribute("aria-expanded", String(open));
  mobileNav.classList.toggle("is-open", open);
  mobileNav.hidden = !open;
}

/** 상단 네비게이션 활성화 표시 갱신 */
function updateActiveNav(activeKey) {
  document.querySelectorAll(".nav-link, .mobile-nav-link").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.nav === activeKey);
  });
}

/* ==========================================================================
   공통 컴포넌트 렌더링
   ========================================================================== */
function renderMediaTag(item, { isCard = true, autoPlay = false } = {}) {
  const encoded = safeSrc(item.src);
  if (item.type === "video") {
    if (isCard && autoPlay) {
      return `
        <video
          src="${encoded}"
          data-raw-src="${escapeHtml(item.src)}"
          data-autoplay="true"
          class="work-media"
          autoplay
          muted
          loop
          playsinline
          preload="auto"
        ></video>
      `;
    }
    if (isCard) {
      return `
        <video
          src="${encoded}#t=1"
          data-raw-src="${escapeHtml(item.src)}"
          data-preview="true"
          class="work-media"
          muted
          loop
          playsinline
          preload="metadata"
        ></video>
        <span class="video-badge" aria-hidden="true">▶</span>
      `;
    }
    return `
      <video
        src="${encoded}"
        data-raw-src="${escapeHtml(item.src)}"
        controls
        playsinline
        preload="metadata"
      ></video>
    `;
  }

  return `
    <img
      src="${encoded}"
      data-raw-src="${escapeHtml(item.src)}"
      alt="${escapeHtml(item.title)}"
      class="work-media"
      loading="lazy"
    />
  `;
}

function renderMarquee(keywords, extraClass = "") {
  const repeated = keywords.length < 6 ? [...keywords, ...keywords] : keywords;
  const itemsHtml = repeated
    .map((word) => `<span>${escapeHtml(word)}</span><span class="marquee-dot">·</span>`)
    .join("");
  return `
    <div class="marquee-band ${extraClass}" aria-hidden="true">
      <div class="marquee-track">
        <div class="marquee-group">${itemsHtml}</div>
        <div class="marquee-group" aria-hidden="true">${itemsHtml}</div>
      </div>
    </div>
  `;
}

function renderGalleryCard(item, boxClass, { autoPlay = false } = {}) {
  const shortDesc = item.summary || (item.description && item.description[0]) || "";
  return `
    <a href="#work/${item.id}" class="gallery-item" aria-label="${escapeHtml(item.title)} 자세히 보기">
      <div class="gallery-thumb-box ${boxClass}">
        ${renderMediaTag(item, { isCard: true, autoPlay })}
        <div class="work-hover-overlay">
          <strong class="hover-title">${escapeHtml(item.title)}</strong>
          <p class="hover-desc">${escapeHtml(shortDesc)}</p>
        </div>
      </div>
    </a>
  `;
}

/* ==========================================================================
   페이지별 렌더링 함수
   ========================================================================== */

/* 1. Home 화면 */
function renderHome() {
  const featured = HOME_FEATURED_IDS.map((id) => WORKS.find((w) => w.id === id)).filter(Boolean);

  const featuredCard = (item, slotClass) => {
    if (!item) return "";
    return `
      <article class="work-card ${slotClass}">
        <a href="#work/${item.id}">
          <div class="work-media-wrap">
            ${renderMediaTag(item, { isCard: true })}
          </div>
          <div class="work-caption">
            <span class="work-caption-title">${escapeHtml(item.title)}</span>
            <span class="work-caption-tag">${escapeHtml(item.homeTag || item.meta)}</span>
          </div>
        </a>
      </article>
    `;
  };

  // Category 대표 썸네일 경로
  const motionThumb = "works/motion_02.gif";
  const drawingThumb = "works/drawing_01.jpg";
  const collageBook = "works/book_02.png";
  const collagePoster = "works/poster_01.jpg";
  const collagePattern = "works/pattern_01.jpg";
  const collageTypo = "works/typo_02.png";

  appEl.innerHTML = `
    <!-- 히어로: 에디토리얼 워드마크 + 소개글 -->
    <section class="home-hero">
      <div class="container home-hero-grid">
        <div class="brand-wordmark" aria-label="KimSujeong">
          <svg class="brand-bracket left" viewBox="0 0 10 44" fill="none" aria-hidden="true">
            <path d="M9 1H1V43H9" stroke="currentColor" stroke-width="1.2" />
          </svg>
          <h1 class="brand-text">
            <span>Kim</span>
            <span class="brand-mask">
              <span class="brand-mask-sans">Sujeong</span>
              <span class="brand-mask-serif" aria-hidden="true">Sujeong</span>
            </span>
          </h1>
          <svg class="brand-bracket right" viewBox="0 0 10 44" fill="none" aria-hidden="true">
            <path d="M1 1H9V43H1" stroke="currentColor" stroke-width="1.2" />
          </svg>
        </div>

        <div>
          <p class="hero-intro">${escapeHtml(PROFILE.homeIntro)}</p>
          <p class="hero-intro-sub">
            <span>${escapeHtml(PROFILE.homeSub)}</span>
            <a href="#about" class="text-arrow-link">
              소개 더보기 <span class="arrow" aria-hidden="true">→</span>
            </a>
          </p>
        </div>
      </div>
    </section>

    <!-- 흐르는 에디토리얼 타이포 마키 띠 -->
    <div class="marquee-band section-divider" aria-hidden="true">
      <div class="marquee-track">
        <div class="marquee-group">
          <span>EDITORIAL DESIGN</span><span class="marquee-dot">·</span>
          <span>TYPOGRAPHY</span><span class="marquee-dot">·</span>
          <span>POSTER</span><span class="marquee-dot">·</span>
          <span>MOTION GRAPHIC</span><span class="marquee-dot">·</span>
          <span>PATTERN</span><span class="marquee-dot">·</span>
          <span>3D &amp; AI VIDEO</span><span class="marquee-dot">·</span>
          <span>ILLUSTRATION</span><span class="marquee-dot">·</span>
          <span>KIMSUJEONG ARCHIVE</span><span class="marquee-dot">·</span>
        </div>
        <div class="marquee-group" aria-hidden="true">
          <span>EDITORIAL DESIGN</span><span class="marquee-dot">·</span>
          <span>TYPOGRAPHY</span><span class="marquee-dot">·</span>
          <span>POSTER</span><span class="marquee-dot">·</span>
          <span>MOTION GRAPHIC</span><span class="marquee-dot">·</span>
          <span>PATTERN</span><span class="marquee-dot">·</span>
          <span>3D &amp; AI VIDEO</span><span class="marquee-dot">·</span>
          <span>ILLUSTRATION</span><span class="marquee-dot">·</span>
          <span>KIMSUJEONG ARCHIVE</span><span class="marquee-dot">·</span>
        </div>
      </div>
    </div>

    <!-- Works: 대표 작업 비대칭 2×2 그리드 -->
    <section class="home-works section-divider">
      <div class="container">
        <h2 class="section-label">Works</h2>
        <div class="featured-row">
          ${featuredCard(featured[0], "featured-slot-1")}
          ${featuredCard(featured[1], "featured-slot-2")}
        </div>
        <div class="featured-row">
          ${featuredCard(featured[2], "featured-slot-3")}
          ${featuredCard(featured[3], "featured-slot-4")}
        </div>
      </div>
    </section>

    <!-- Category: 모션 / 그래픽 / 드로잉 -->
    <section class="home-category section-divider">
      <div class="container">
        <h2 class="section-label">Category</h2>
        <div class="category-grid">
          <a href="#motion" class="category-card">
            <div class="category-visual">
              <img
                src="${safeSrc(motionThumb)}"
                data-raw-src="${escapeHtml(motionThumb)}"
                alt="모션 카테고리"
                class="category-thumb-square"
              />
            </div>
            <span class="category-label">모션</span>
          </a>

          <a href="#graphic" class="category-card">
            <div class="category-visual">
              <div class="graphic-collage">
                <img src="${safeSrc(collageBook)}" data-raw-src="${escapeHtml(collageBook)}" alt="북 디자인" class="col-book" />
                <img src="${safeSrc(collagePoster)}" data-raw-src="${escapeHtml(collagePoster)}" alt="포스터" class="col-poster" />
                <img src="${safeSrc(collagePattern)}" data-raw-src="${escapeHtml(collagePattern)}" alt="패턴" class="col-pattern" />
                <img src="${safeSrc(collageTypo)}" data-raw-src="${escapeHtml(collageTypo)}" alt="타이포그래피" class="col-typo" />
              </div>
            </div>
            <span class="category-label">그래픽 (포스터/패턴/편집디자인/타이포)</span>
          </a>

          <a href="#drawing" class="category-card">
            <div class="category-visual">
              <img
                src="${safeSrc(drawingThumb)}"
                data-raw-src="${escapeHtml(drawingThumb)}"
                alt="드로잉 카테고리"
                class="category-thumb-wide"
              />
            </div>
            <span class="category-label">드로잉</span>
          </a>
        </div>
      </div>
    </section>
  `;
}

/* 2. 소개 더보기 (About) 화면 */
function renderAbout() {
  const frontImg = PROFILE.avatar || "works/drawing_06.jpg";
  const avatarContent = `
    <div class="avatar-coin">
      <div class="avatar-face avatar-front">
        <img src="${safeSrc(frontImg)}" data-raw-src="${escapeHtml(frontImg)}" alt="김수정 프로필" />
      </div>
      <div class="avatar-face avatar-back">
        <div class="avatar-monogram">
          <span class="mono-mark">KSJ</span>
          <span class="mono-sub">GRAPHIC · MOTION</span>
        </div>
      </div>
    </div>
  `;

  appEl.innerHTML = `
    <section class="about-top">
      <div class="container about-grid">
        <div class="about-avatar-wrap">
          <div class="about-avatar" aria-label="프로필 이미지 영역">${avatarContent}</div>
        </div>

        <div>
          <div class="about-bio">
            ${PROFILE.aboutParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
          </div>
          <div class="about-contact">
            <span>${escapeHtml(PROFILE.contactLabel)}</span>
            <button type="button" class="contact-email-btn" id="copyEmailBtn" title="클릭하면 이메일이 복사됩니다">
              ${escapeHtml(PROFILE.email)}
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="about-bottom section-divider">
      <div class="container about-info-grid">
        <div>
          <h2 class="section-label">Education</h2>
          <ul class="info-list">
            ${PROFILE.education
              .map(
                (edu) => `
                  <li>
                    <p class="info-period">${escapeHtml(edu.period)}</p>
                    <p class="info-title">${escapeHtml(edu.detail)}</p>
                  </li>
                `
              )
              .join("")}
          </ul>
        </div>

        <div>
          <h2 class="section-label">Skill</h2>
          <div class="skill-list">
            ${PROFILE.skills.map((s) => `<span class="skill-chip">${escapeHtml(s)}</span>`).join("")}
          </div>
        </div>
      </div>
    </section>
  `;

  document.getElementById("copyEmailBtn").addEventListener("click", () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(PROFILE.email)
        .then(() => showToast("이메일 주소가 복사되었습니다."))
        .catch(() => showToast(PROFILE.email));
    } else {
      showToast(PROFILE.email);
    }
  });
}

/* 3. 모션 (Motion) 화면 */
function renderMotion() {
  const gifs = WORKS.filter((w) => w.category === "motion" && w.sub === "gif");
  const videos = WORKS.filter((w) => w.category === "motion" && w.sub === "video");

  appEl.innerHTML = `
    ${renderMarquee(
      ["MOTION GRAPHIC", "LOOP GIF", "3D ANIMATION", "AI CLAYMATION", "INTERACTIVE", "KIMSUJEONG MOTION"],
      "marquee-band--sub"
    )}

    <section class="archive-section">
      <div class="container">
        <h2 class="section-label">Motion</h2>
        <div class="grid-motion-gif">
          ${gifs.map((item) => renderGalleryCard(item, "is-square")).join("")}
        </div>
      </div>
    </section>

    <section class="archive-section section-divider">
      <div class="container">
        <h2 class="section-label">Video</h2>
        <div class="grid-motion-video">
          ${videos.map((item) => renderGalleryCard(item, "is-video", { autoPlay: true })).join("")}
        </div>
      </div>
    </section>
  `;
}

/* 4. 그래픽 (Graphic) 화면 */
function renderGraphic() {
  const posters = WORKS.filter((w) => w.category === "graphic" && w.sub === "poster");
  const patterns = WORKS.filter((w) => w.category === "graphic" && w.sub === "pattern");
  const books = WORKS.filter((w) => w.category === "graphic" && w.sub === "book");
  const typos = WORKS.filter((w) => w.category === "graphic" && w.sub === "typography");

  appEl.innerHTML = `
    ${renderMarquee(
      ["POSTER DESIGN", "PATTERN", "EDITORIAL BOOK", "TYPOGRAPHY", "CREATIVE CODING", "KIMSUJEONG GRAPHIC"],
      "marquee-band--sub"
    )}

    <section class="archive-section">
      <div class="container">
        <h2 class="section-label">Poster</h2>
        <div class="grid-graphic-poster">
          ${posters.map((item) => renderGalleryCard(item, "is-poster")).join("")}
        </div>
      </div>
    </section>

    <section class="archive-section section-divider">
      <div class="container">
        <h2 class="section-label">Pattern</h2>
        <div class="grid-graphic-pattern">
          ${patterns.map((item) => renderGalleryCard(item, "is-natural")).join("")}
        </div>
      </div>
    </section>

    <section class="archive-section section-divider">
      <div class="container">
        <h2 class="section-label">Book</h2>
        <div class="grid-graphic-book">
          ${books.map((item) => renderGalleryCard(item, "is-natural")).join("")}
        </div>
      </div>
    </section>

    <section class="archive-section section-divider">
      <div class="container">
        <h2 class="section-label">Typography</h2>
        <div class="grid-graphic-typo">
          ${typos.map((item) => renderGalleryCard(item, "is-typo")).join("")}
        </div>
      </div>
    </section>
  `;
}

/* 5. 드로잉 (Drawing) 화면 */
function renderDrawing() {
  const drawings = WORKS.filter((w) => w.category === "drawing");

  appEl.innerHTML = `
    ${renderMarquee(
      ["DIGITAL ILLUSTRATION", "CHARACTER DESIGN", "PORTRAIT", "LANDSCAPE", "KIMSUJEONG DRAWING"],
      "marquee-band--sub"
    )}

    <section class="archive-section">
      <div class="container">
        <h2 class="section-label">Drawing</h2>
        <div class="grid-drawing">
          ${drawings.map((item) => renderGalleryCard(item, "is-square")).join("")}
        </div>
      </div>
    </section>
  `;
}

/* 6. 작품 자세히 (Work Detail) 화면 */
function renderWorkDetail(workId) {
  const index = WORKS.findIndex((w) => w.id === workId);
  const item = WORKS[index];
  if (!item) {
    window.location.hash = "#home";
    return;
  }

  // 같은 카테고리 내에서 이전/다음 작품 찾기
  const siblings = WORKS.filter((w) => w.category === item.category);
  const sibIdx = siblings.findIndex((w) => w.id === item.id);
  const prevItem = sibIdx > 0 ? siblings[sibIdx - 1] : null;
  const nextItem = sibIdx < siblings.length - 1 ? siblings[sibIdx + 1] : null;

  const pdfHtml = item.pdf
    ? `
      <div class="detail-pdf-row">
        <a href="${safeSrc(item.pdf)}" target="_blank" rel="noopener noreferrer" class="pdf-btn">
          PDF 전체 보기 ↗
        </a>
      </div>
    `
    : "";

  const specsHtml =
    item.specs && item.specs.length > 0
      ? `
        <dl class="detail-specs">
          ${item.specs
            .map(
              (s) => `
                <div class="detail-spec-item">
                  <dt class="detail-spec-label">${escapeHtml(s.label)}</dt>
                  <dd class="detail-spec-value">${escapeHtml(s.value)}</dd>
                </div>
              `
            )
            .join("")}
        </dl>
      `
      : "";

  const hasProcessMedia = item.process && item.process.media && item.process.media.length > 0;
  const processHtml = item.process
    ? `
      <section class="detail-process ${hasProcessMedia ? "" : "detail-process--text-only"}">
        ${
          hasProcessMedia
            ? `
              <div>
                <div class="process-media-grid ${item.process.media.length === 1 ? "is-single" : ""}">
                  ${item.process.media
                    .map((m) =>
                      m.type === "video"
                        ? `<div class="process-media-item"><video src="${safeSrc(m.src)}" data-raw-src="${escapeHtml(m.src)}" controls playsinline preload="metadata"></video></div>`
                        : `<div class="process-media-item"><img src="${safeSrc(m.src)}" data-raw-src="${escapeHtml(m.src)}" alt="${escapeHtml(item.title)} 제작 과정" class="zoomable-img" /></div>`
                    )
                    .join("")}
                </div>
                ${item.process.caption ? `<p class="process-caption">${escapeHtml(item.process.caption)}</p>` : ""}
              </div>
            `
            : ""
        }
        <div>
          <h3 class="process-text-heading">Process</h3>
          <p class="process-text-body">${escapeHtml(item.process.text)}</p>
        </div>
      </section>
    `
    : "";

  appEl.innerHTML = `
    <article class="container">
      <div class="detail-wrap">
        <div class="detail-hero-media">
          ${
            item.type === "video"
              ? renderMediaTag(item, { isCard: false })
              : `<img src="${safeSrc(item.src)}" data-raw-src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" class="zoomable-img" />`
          }
        </div>

        <div class="detail-meta-row">
          <h1 class="detail-meta-title">${escapeHtml(item.title)}</h1>
          <span class="detail-meta-sep">|</span>
          <span>${escapeHtml(item.year)}</span>
          <span class="detail-meta-sep">|</span>
          <span>${escapeHtml(item.meta)}</span>
        </div>

        <div class="detail-desc">
          ${(item.description || []).map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
        </div>

        ${specsHtml}
        ${pdfHtml}
        ${processHtml}

        <nav class="detail-pager" aria-label="이전 및 다음 작품">
          <div>
            ${
              prevItem
                ? `<a href="#work/${prevItem.id}" class="pager-link">← ${escapeHtml(prevItem.title)}</a>`
                : ""
            }
          </div>
          <div>
            ${
              nextItem
                ? `<a href="#work/${nextItem.id}" class="pager-link">${escapeHtml(nextItem.title)} →</a>`
                : ""
            }
          </div>
        </nav>
      </div>
    </article>
  `;

  // 클릭 시 라이트박스 크게 보기
  appEl.querySelectorAll(".zoomable-img").forEach((img) => {
    img.addEventListener("click", () => {
      openLightbox(img.src, img.getAttribute("data-raw-src"), item.title);
    });
  });
}

/* ==========================================================================
   라우터 (URL 해시 기반 페이지 전환 — GitHub Pages 완벽 호환)
   ========================================================================== */
function handleRoute() {
  const hash = (window.location.hash || "#home").replace(/^#/, "");
  const [route, param] = hash.split("/");

  if (currentRoute && currentRoute !== route && !hash.startsWith("work/")) {
    previousRoute = currentRoute;
  } else if (route === "work" && currentRoute !== "work") {
    previousRoute = currentRoute;
  }
  currentRoute = route || "home";

  // 모바일 메뉴 닫기
  setMobileMenu(false);

  // 페이지 전환 애니메이션 재실행
  appEl.style.animation = "none";
  void appEl.offsetWidth;
  appEl.style.animation = "";

  if (route === "about") {
    updateActiveNav("home");
    setHeaderBack("#home");
    renderAbout();
  } else if (route === "motion") {
    updateActiveNav("motion");
    setHeaderBack(null);
    renderMotion();
  } else if (route === "graphic") {
    updateActiveNav("graphic");
    setHeaderBack(null);
    renderGraphic();
  } else if (route === "drawing") {
    updateActiveNav("drawing");
    setHeaderBack(null);
    renderDrawing();
  } else if (route === "work" && param) {
    const found = WORKS.find((w) => w.id === param);
    updateActiveNav(found ? found.category : "home");
    const backTarget = ["home", "motion", "graphic", "drawing"].includes(previousRoute)
      ? previousRoute
      : found
      ? found.category
      : "home";
    setHeaderBack(`#${backTarget}`);
    renderWorkDetail(param);
  } else {
    updateActiveNav("home");
    setHeaderBack(null);
    renderHome();
  }

  attachMediaFallback(appEl);
  attachVideoHoverPreview(appEl);
  window.scrollTo({ top: 0, behavior: "instant" });
  initScrollReveal(appEl);
}

/** 스크롤 등장 애니메이션 (IntersectionObserver) */
let revealObserver = null;

function initScrollReveal(root) {
  if (revealObserver) {
    revealObserver.disconnect();
    revealObserver = null;
  }

  const targets = root.querySelectorAll(
    ".work-card, .category-card, .gallery-item, .detail-specs, .detail-process, .about-info-grid > div"
  );
  if (!targets.length) return;

  targets.forEach((el, idx) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${(idx % 4) * 120}ms`;
  });

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -70px 0px" }
  );

  targets.forEach((el) => revealObserver.observe(el));
}

/* ==========================================================================
   초기 이벤트 바인딩
   ========================================================================== */
if (headerBackBtn) {
  headerBackBtn.addEventListener("click", () => {
    window.location.hash = headerBackTarget || "#home";
  });
}

mobileMenuBtn.addEventListener("click", () => {
  const isOpen = mobileMenuBtn.classList.contains("is-open");
  setMobileMenu(!isOpen);
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.hidden) {
    closeLightbox();
  }
});

window.addEventListener("hashchange", handleRoute);
window.addEventListener("DOMContentLoaded", handleRoute);
