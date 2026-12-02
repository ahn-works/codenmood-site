export type Lang = "ko" | "en";

export interface LegalArticle {
  heading: string;
  body: string[];
}

export interface LegalDocument {
  title: string;
  subtitle: string;
  effectiveDate: string;
  articles: LegalArticle[];
}

export interface SiteContent {
  nav: {
    products: string;
    technology: string;
    about: string;
    contact: string;
    toggleLabel: string;
    themeDark: string;
    themeLight: string;
  };
  hero: {
    subtitle: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    stageBadge: string;
    visualCaption: string;
    visualSubcaption: string;
    statusItems: {
      name: string;
      status: string;
      stack: string;
    }[];
  };
  products: {
    eyebrow: string;
    sectionTitle: string;
    sectionDesc: string;
    oomu: {
      index: string;
      name: string;
      tagline: string;
      status: string;
      description: string;
      demoCta: string;
      repoCta: string;
      highlights: string[];
      stack: string[];
      tabs: {
        id: "feed" | "detail" | "discover";
        label: string;
        caption: string;
      }[];
    };
    mindAi: {
      index: string;
      name: string;
      tagline: string;
      status: string;
      description: string;
      stack: string[];
      pillars: string[];
      inspectorTitle: string;
      endpoints: {
        id: "compatibility" | "insight";
        method: string;
        path: string;
        summary: string;
        request: string;
        response: string;
      }[];
    };
    photoroll: {
      index: string;
      name: string;
      tagline: string;
      status: string;
      description: string;
      repoCta: string;
      stack: string[];
      screens: {
        id: "dashboard" | "schedule" | "daynight";
        label: string;
      }[];
    };
  };
  tech: {
    eyebrow: string;
    sectionTitle: string;
    sectionDesc: string;
    llm: {
      kicker: string;
      title: string;
      description: string;
      steps: string[];
    };
    crossPlatform: {
      kicker: string;
      title: string;
      description: string;
      items: { name: string; role: string }[];
    };
    automation: {
      kicker: string;
      title: string;
      description: string;
      items: string[];
    };
    cloud: {
      kicker: string;
      title: string;
      description: string;
      providers: string[];
    };
  };
  about: {
    eyebrow: string;
    sectionTitle: string;
    description: string;
    founderName: string;
    founderRole: string;
    founderBio: string;
    githubCta: string;
    trackRecordTitle: string;
    milestones: {
      period: string;
      title: string;
      org: string;
      summary: string;
    }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    description: string;
    items: {
      q: string;
      a: string;
    }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    topics: string[];
    fields: {
      topic: string;
      name: string;
      namePlaceholder: string;
      org: string;
      orgPlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      message: string;
      messagePlaceholder: string;
      consentPrefix: string;
      consentLink: string;
      consentSuffix: string;
      submit: string;
      copyEmail: string;
      copied: string;
    };
    notice: string;
    directTitle: string;
    directDesc: string;
  };
  footer: {
    tagline: string;
    companyLabel: string;
    companyValue: string;
    ceoLabel: string;
    ceoValue: string;
    bizNoLabel: string;
    bizNoValue: string;
    addressLabel: string;
    addressValue: string;
    emailLabel: string;
    emailValue: string;
    telLabel: string;
    telValue: string;
    privacyLink: string;
    termsLink: string;
    enterpriseLink: string;
    enterpriseHref: string;
    githubLink: string;
    copyright: string;
  };
  legal: {
    privacy: LegalDocument;
    terms: LegalDocument;
    close: string;
  };
}

export const CONTENT: Record<Lang, SiteContent> = {
  ko: {
    nav: {
      products: "프로덕트",
      technology: "핵심 기술",
      about: "회사 소개",
      contact: "문의",
      toggleLabel: "EN / KR",
      themeDark: "다크 모드",
      themeLight: "라이트 모드",
    },
    hero: {
      subtitle: "AI & Social Product Startup · CODE & MOOD",
      headline: "AI와 데이터로 사람과 취향을 연결하는 소셜 프로덕트를 만듭니다.",
      description:
        "코드앤무드(CODE & MOOD)는 위치 기반 취향 커뮤니티 앱과 도메인 특화 AI 추천 엔진을 직접 설계하고 운영하는 소프트웨어 스타트업입니다.",
      primaryCta: "프로덕트 둘러보기",
      secondaryCta: "제휴 · IR 문의",
      stageBadge: "Product-Driven AI Startup · Est. 2026",
      visualCaption: "OOMU 실서비스 화면 × Saju & Mind AI 추천 엔진",
      visualSubcaption: "Flutter + Firestore + Naver Maps + FastAPI",
      statusItems: [
        {
          name: "OOMU (우무)",
          status: "Live Beta",
          stack: "Flutter · Firestore · Naver Maps · R2",
        },
        {
          name: "Saju & Mind AI Engine",
          status: "R&D / API Beta",
          stack: "FastAPI · Fine-tuned LLM · Vector DB",
        },
        {
          name: "PhotoRoll Galaxy",
          status: "v1.0.0 Ready",
          stack: "Kotlin · Native Android · Jetpack",
        },
      ],
    },
    products: {
      eyebrow: "OUR PRODUCTS",
      sectionTitle: "직접 설계·개발하고 운영하는 자체 프로덕트",
      sectionDesc:
        "기획부터 AI 모델링, 모바일 클라이언트, 클라우드 인프라까지 인하우스 엔지니어링으로 구축한 제품 라인업입니다.",
      oomu: {
        index: "PRODUCT 01",
        name: "OOMU (우무) — 위치 기반 취향 소모임 & 소셜 매칭 앱",
        tagline: "Hyper-local Social Discovery & Community Matching",
        status: "Live Beta / Cross-Platform (iOS · Android · Web)",
        description:
          "GPS 반경 기반의 동네 모임 탐색과 취향 중심 매칭을 결합한 소셜 플랫폼입니다. 호스트 승인제, 노쇼 방지 시스템, 실시간 채팅을 통해 신뢰할 수 있는 오프라인 커뮤니티 경험을 제공합니다.",
        demoCta: "웹 데모 실행하기 ↗",
        repoCta: "GitHub 소스코드",
        highlights: [
          "Flutter 단일 코드베이스 기반 iOS · Android · Web 크로스플랫폼 구동",
          "Firebase Firestore 실시간 데이터 동기화 및 네이버 지도 API 위치 반경 탐색",
          "SOLAPI 휴대폰 본인인증 · 호스트 승인제 · 노쇼 방지 로직 탑재",
          "Cloudflare R2 미디어 스토리지 파이프라인 및 자동 이벤트 크롤링",
        ],
        stack: [
          "Flutter",
          "Firebase Firestore",
          "Naver Maps API",
          "SOLAPI",
          "Cloudflare R2",
        ],
        tabs: [
          {
            id: "feed",
            label: "모임 피드",
            caption: "GPS 반경 내 취향 모임 실시간 탐색 화면 (실제 앱 UI)",
          },
          {
            id: "detail",
            label: "모임 상세 · 호스트",
            caption: "호스트 매너온도·참여 신청·안심 인증 화면 (실제 앱 UI)",
          },
          {
            id: "discover",
            label: "동네 발견",
            caption: "지역 문화·공연 큐레이션 탐색 화면 (실제 앱 UI)",
          },
        ],
      },
      mindAi: {
        index: "PRODUCT 02",
        name: "Saju & Mind AI Engine — 만세력 기반 심리·성향 분석 LLM API",
        tagline: "Domain-Specific Behavioral & Compatibility LLM Engine",
        status: "R&D / API Beta",
        description:
          "정밀한 만세력 오행 알고리즘과 파인튜닝된 LLM(거대언어모델)을 결합한 개인화 성향·관계 시너지 분석 엔진입니다. 소셜 앱 내 AI 매칭 추천 및 대화형 심리 상담 기능을 지원합니다.",
        stack: [
          "Python FastAPI",
          "Fine-tuned LLM",
          "Vector DB",
          "Manse-ryeok Engine",
        ],
        pillars: [
          "만세력 오행(목·화·토·금·수) 정밀 연산 및 구조화 컨텍스트 생성",
          "도메인 특화 파인튜닝 LLM + Vector DB 기반 맥락 기억 및 대화형 코칭",
          "OOMU 소셜 매칭 시 두 유저 간 관심사·성향 시너지 JSON 스코어 산출",
        ],
        inspectorTitle: "Live API Schema Preview",
        endpoints: [
          {
            id: "compatibility",
            method: "POST",
            path: "/v1/compatibility",
            summary: "두 유저의 만세력 구조와 취향 벡터를 결합해 매칭 시너지 및 대화 주제를 반환합니다.",
            request: `{
  "user_a": { "birth": "1999-02-13T09:30", "tags": ["러닝", "전시"] },
  "user_b": { "birth": "1998-08-21T14:15", "tags": ["카페투어", "디자인"] },
  "locale": "ko"
}`,
            response: `{
  "synergy_score": 88.4,
  "element_balance": { "complement": ["Wood", "Fire"], "harmony": "high" },
  "icebreakers": [
    "주말 한강 러닝 후 성수동 전시·카페 코스를 함께 추천해요."
  ]
}`,
          },
          {
            id: "insight",
            method: "POST",
            path: "/v1/mind-insight",
            summary: "Vector DB에 축적된 대화 맥락과 성향 프로파일을 바탕으로 심리·라이프스타일 피드백을 생성합니다.",
            request: `{
  "profile_id": "usr_92f4",
  "context_query": "새로운 모임 호스트로 활동할 때 강점 분석",
  "stream": false
}`,
            response: `{
  "personality_cluster": "Warm Connector",
  "coaching_summary": "소규모 취향 모임에서 분위기 조율과 경청 역량이 높습니다.",
  "recommended_format": "4~6인 오프라인 살롱 호스팅"
}`,
          },
        ],
      },
      photoroll: {
        index: "PRODUCT 03",
        name: "PhotoRoll Galaxy — Kotlin 네이티브 안드로이드 앱",
        tagline: "Native Android Live Wallpaper & Deck Automation",
        status: "v1.0.0 Play Store Ready",
        description:
          "갤럭시 홈·잠금화면 배경을 지정한 사진 덱과 스케줄·주야간 조건에 따라 자동 전환해주는 Kotlin 네이티브 안드로이드 애플리케이션입니다. UI부터 스토어 등록 자산(v1.0.0)까지 직접 설계·빌드했습니다.",
        repoCta: "GitHub ↗",
        stack: ["Kotlin", "Android Jetpack", "Live Wallpaper Service", "Play Store v1.0.0"],
        screens: [
          { id: "dashboard", label: "대시보드" },
          { id: "schedule", label: "스케줄러" },
          { id: "daynight", label: "주·야간 모드" },
        ],
      },
    },
    tech: {
      eyebrow: "CORE TECHNOLOGY",
      sectionTitle: "프로덕트를 지탱하는 독자 기술 아키텍처",
      sectionDesc:
        "빠른 실험과 안정적인 프로덕션 운영을 동시에 가능하게 하는 코드앤무드의 인하우스 기술 기반입니다.",
      llm: {
        kicker: "01 · AI ARCHITECTURE",
        title: "LLM & NLP 파이프라인",
        description:
          "도메인 특화 파인튜닝과 Vector DB 기반의 맥락 인식 추천 및 대화형 AI 시스템 구축",
        steps: [
          "사용자 입력 · 생년 데이터",
          "만세력 오행 연산",
          "Vector DB 검색",
          "파인튜닝 LLM 추론",
          "구조화 추천 API",
        ],
      },
      crossPlatform: {
        kicker: "02 · CLIENT & API",
        title: "실시간 크로스플랫폼 엔진",
        description:
          "단일 코드베이스(Flutter)와 서버리스 백엔드(Firebase · FastAPI)를 통한 빠른 프로덕트 배포 및 확장",
        items: [
          { name: "Flutter 3 / Dart", role: "iOS · Android · Web 단일 코드베이스" },
          { name: "Firebase Firestore", role: "실시간 매칭 · 채팅 동기화" },
          { name: "Python FastAPI", role: "AI 추론 및 추천 REST API" },
          { name: "Naver Maps · SOLAPI", role: "위치 반경 탐색 · 본인인증" },
        ],
      },
      automation: {
        kicker: "03 · DATA & WORKFLOW",
        title: "데이터 & 문서 자동화",
        description:
          "대용량 데이터 정제, 공공데이터 OpenAPI 연동 및 PDF/리포트 자동 생성 파이프라인 보유",
        items: [
          "공공데이터포털(data.go.kr) 표준 OpenAPI 및 공간정보(SHP) 정제·구축 경험",
          "200개 이상 거래처 대상 성적서·보고서 PDF 자동 생성(pdf-lib) 및 대량 메일 파이프라인",
          "비개발자 운영자를 위한 관리자 CMS 및 자동 데이터 수집 크롤러 설계",
        ],
      },
      cloud: {
        kicker: "04 · CLOUD & SECURITY",
        title: "클라우드 & 보안 인프라",
        description:
          "무중단 배포, 미디어 엣지 캐싱, 스토리지 최적화를 위한 멀티 클라우드 프로덕션 스택",
        providers: ["Vercel", "GitHub Actions", "Firebase (GCP)", "Cloudflare R2", "AWS"],
      },
    },
    about: {
      eyebrow: "ABOUT & LEADERSHIP",
      sectionTitle: "기획부터 AI·클라우드 운영까지, 끝까지 완성하는 기술 팀",
      description:
        "코드앤무드는 기획부터 AI 모델링, 클라이언트 개발, 클라우드 인프라 운영까지 인하우스(In-house) 역량으로 완결하는 기술 중심 스타트업입니다. 공공데이터 구축 및 B2B 자동화 플랫폼 운영으로 검증된 엔지니어링 역량을 바탕으로, 글로벌 시장에서 확장 가능한 B2C·AI 프로덕트를 만들어가고 있습니다.",
      founderName: "안심향 (Simhyang Ahn)",
      founderRole: "Founder & Lead Product Engineer",
      founderBio:
        "데이터 수집·정제와 공공데이터 OpenAPI 구축에서 출발해 산업체 B2B 플랫폼 및 200+ 거래처 자동화 파이프라인을 설계·운영했으며, 현재 자체 소셜 플랫폼 OOMU와 Saju & Mind AI 엔진을 이끌고 있습니다.",
      githubCta: "GitHub (@ahn-works) ↗",
      trackRecordTitle: "검증된 엔지니어링 이력 (Engineering Track Record)",
      milestones: [
        {
          period: "2026 ~ Present",
          title: "CODE & MOOD 설립 및 자체 프로덕트 운영",
          org: "OOMU · Saju & Mind AI · PhotoRoll",
          summary:
            "위치 기반 소셜 앱 OOMU(Flutter), 만세력·LLM API, Kotlin 네이티브 안드로이드 앱(v1.0.0)을 인하우스로 설계·개발·운영 중입니다.",
        },
        {
          period: "2024.08 ~ Present",
          title: "산업용 계측·교정 B2B 플랫폼 & 자동화 구축",
          org: "(주)드림테크 (dreamt2004.com)",
          summary:
            "Next.js 공식 플랫폼과 관리자 CMS를 구축하고, 200개 이상 거래처 대상 PDF 성적서 자동 생성 및 메일 발송 자동화 파이프라인을 운영했습니다.",
        },
        {
          period: "2022.06 ~ 2022.12",
          title: "공공데이터 OpenAPI 및 공간정보 데이터 정제",
          org: "더원테크 · 공공데이터포털",
          summary:
            "동대문구 상권 로드뷰 데이터 구축 및 양천구청 문화여가시설 개방데이터를 정제해 공공데이터포털(data.go.kr) 표준 OpenAPI로 연동했습니다.",
        },
        {
          period: "2021.12 ~ 2022.06",
          title: "AI · 머신러닝 · 빅데이터 풀스택 과정 수료",
          org: "서울시 청년취업사관학교 SeSAC 영등포",
          summary:
            "Python, NLP, 컴퓨터 비전(얼굴 인식), 대화형 추천 챗봇 모델링 및 AWS 클라우드 인프라 실무 프로젝트를 완수했습니다.",
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "자주 묻는 질문",
      description:
        "코드앤무드(CODE & MOOD)의 자체 프로덕트 OOMU, 사주·심리 AI API 및 협업 문의에 대한 핵심 안내입니다.",
      items: [
        {
          q: "코드앤무드(CODE & MOOD)는 어떤 서비스를 만드는 스타트업인가요?",
          a: "코드앤무드는 위치 기반 취향 소모임·소셜 매칭 앱 'OOMU(우무)', 만세력 오행과 파인튜닝 LLM을 결합한 'Saju & Mind AI Engine', 그리고 Kotlin 네이티브 안드로이드 앱 'PhotoRoll Galaxy'를 직접 설계·개발하고 운영하는 소프트웨어 스타트업입니다.",
        },
        {
          q: "OOMU(우무)는 일반 소개팅 앱이나 모임 앱과 무엇이 다른가요?",
          a: "OOMU는 GPS 반경 기반 동네 모임 탐색(네이버 지도 API)과 호스트 승인제·노쇼 방지 로직, SOLAPI 휴대폰 본인인증을 결합해 신뢰도 높은 오프라인 취향 커뮤니티 경험을 제공합니다. 또한 자체 AI 엔진과의 연동을 통해 취향·성향 기반 매칭 추천을 지원합니다.",
        },
        {
          q: "Saju & Mind AI Engine API는 외부 서비스에서도 연동할 수 있나요?",
          a: "네. Python FastAPI 기반의 RESTful API(/v1/compatibility, /v1/mind-insight) 형태로 설계되어 있어, 제휴 문의나 베타 테스트 신청을 통해 소셜·웰니스·라이프스타일 플랫폼에 매칭 시너지 스코어 및 대화형 코칭 기능을 연동할 수 있습니다.",
        },
        {
          q: "스타트업 프로그램·투자(IR)·제휴 문의는 어떻게 진행하나요?",
          a: "페이지 하단의 IR · 제휴 문의 폼 또는 공식 이메일(contact@codenmood.site)로 연락해 주시면 안심향 대표가 직접 검토 후 회신드립니다.",
        },
      ],
    },
    contact: {
      eyebrow: "PARTNERSHIP & IR",
      title: "제휴 · 투자(IR) · AI API 베타 문의",
      description:
        "프로덕트 협업, 스타트업 프로그램·투자 검토, Saju & Mind AI API 베타 연동 등 다양한 파트너십 문의를 환영합니다.",
      topics: ["IR · 투자 검토", "전략적 제휴", "AI API 베타 연동", "기타 문의"],
      fields: {
        topic: "문의 유형",
        name: "성함 / 담당자명",
        namePlaceholder: "홍길동",
        org: "회사 / 기관명",
        orgPlaceholder: "소속 회사 또는 기관",
        email: "회신 받을 이메일",
        emailPlaceholder: "name@company.com",
        phone: "연락처 (선택)",
        phonePlaceholder: "010-0000-0000",
        message: "문의 내용",
        messagePlaceholder: "제휴 목적, 일정, 검토 중인 프로덕트 또는 API 연동 내용을 자유롭게 적어주세요.",
        consentPrefix: "",
        consentLink: "개인정보처리방침",
        consentSuffix: "에 동의하며, 문의 응대를 위한 최소한의 정보 수집에 동의합니다.",
        submit: "이메일 앱으로 문의 보내기",
        copyEmail: "이메일 주소 복사",
        copied: "contact@codenmood.site 복사됨",
      },
      notice:
        "정적 사이트 환경상 개인 메일 앱을 열어 내용을 전달하거나, 위 이메일 주소를 복사해 직접 보내실 수 있습니다.",
      directTitle: "공식 연락 채널",
      directDesc:
        "코드앤무드는 안심향 대표가 모든 IR 및 기술 제휴 문의를 직접 확인하고 회신합니다.",
    },
    footer: {
      tagline: "AI와 데이터로 사람과 취향을 연결하는 기술 중심 소셜 프로덕트 스타트업.",
      companyLabel: "상호명",
      companyValue: "코드앤무드 (CODE & MOOD)",
      ceoLabel: "대표자",
      ceoValue: "안심향",
      bizNoLabel: "사업자등록번호",
      bizNoValue: "756-10-03318",
      addressLabel: "사업장 소재지",
      addressValue: "전남 여수시",
      emailLabel: "공식 이메일",
      emailValue: "contact@codenmood.site",
      telLabel: "연락처",
      telValue: "0502-6827-5011",
      privacyLink: "개인정보처리방침",
      termsLink: "이용약관",
      enterpriseLink: "B2B 엔터프라이즈 솔루션",
      enterpriseHref: "https://ahn-works.github.io/code-and-mood/#home",
      githubLink: "GitHub (@ahn-works)",
      copyright: "© 2026 CODE & MOOD. All rights reserved.",
    },
    legal: {
      close: "닫기",
      privacy: {
        title: "개인정보처리방침",
        subtitle: "CODE & MOOD Privacy Policy (KR)",
        effectiveDate: "시행일: 2026년 12월 1일",
        articles: [
          {
            heading: "개요",
            body: [
              "코드앤무드(CODE & MOOD)(이하 '회사')는 「개인정보 보호법」 등 관련 법령에 따라 이용자의 개인정보를 보호하고 이와 관련한 고충을 신속하고 원활하게 처리할 수 있도록 다음과 같이 개인정보처리방침을 수립·공개합니다.",
            ],
          },
          {
            heading: "제1조 (개인정보의 처리 목적 및 수집 항목)",
            body: [
              "회사는 서비스 제공, 문의 응대, 제휴 및 기술 상담을 위해 최소한의 개인정보만을 수집·이용합니다.",
              "1. 수집 항목: 성함(또는 담당자명), 회사/소속명, 이메일 주소, 연락처, 문의 내용",
              "2. 수집 목적: 제휴·IR·서비스 문의에 대한 답변 및 안내, 서비스 개선을 위한 통계 분석",
              "3. 자동 수집 항목: 서비스 이용 과정에서 접속 IP, 쿠키(Cookie), 방문 일시, 브라우저 정보가 자동으로 생성·수집될 수 있습니다.",
            ],
          },
          {
            heading: "제2조 (개인정보의 처리 및 보유 기간)",
            body: [
              "회사는 법령에 따른 개인정보 보유·이용기간 또는 정보주체로부터 개인정보를 수집 시에 동의받은 기간 내에서 개인정보를 처리·보유합니다.",
              "• 문의 및 상담 기록: 문의 처리 완료 후 1년간 보관 후 지체 없이 파기 (단, 관계 법령에 의해 보존할 필요가 있는 경우 해당 법령에서 정한 기간 동안 보관)",
            ],
          },
          {
            heading: "제3조 (개인정보의 제3자 제공 및 처리 위탁)",
            body: [
              "회사는 원칙적으로 이용자의 개인정보를 외부에 제공하지 않습니다. 다만, 안정적인 클라우드 인프라 및 메일 발송 운영을 위해 아래의 글로벌 클라우드 서비스를 이용할 수 있습니다.",
              "• 인프라 및 데이터 처리: Vercel, GitHub, Firebase (Google Cloud), Cloudflare, AWS",
            ],
          },
          {
            heading: "제4조 (정보주체의 권리·의무 및 행사방법)",
            body: [
              "이용자는 언제든지 자신의 개인정보에 대해 열람, 정정, 삭제, 처리정지를 요구할 수 있으며, 아래 개인정보 보호책임자에게 이메일로 연락하시면 지체 없이 조치하겠습니다.",
            ],
          },
          {
            heading: "제5조 (개인정보 보호책임자)",
            body: [
              "• 상호: 코드앤무드 (CODE & MOOD)",
              "• 성명 / 직책: 안심향 / 대표",
              "• 이메일: contact@codenmood.site",
              "• 연락처: 0502-6827-5011",
            ],
          },
          {
            heading: "부칙",
            body: ["본 개인정보처리방침은 2026년 12월 1일부터 적용됩니다."],
          },
        ],
      },
      terms: {
        title: "이용약관",
        subtitle: "CODE & MOOD Terms of Service (KR)",
        effectiveDate: "시행일: 2026년 12월 1일",
        articles: [
          {
            heading: "제1조 (목적)",
            body: [
              "본 약관은 코드앤무드(CODE & MOOD, 이하 '회사')가 운영하는 공식 웹사이트(codenmood.site) 및 회사가 제공하는 제반 소프트웨어·AI 서비스(이하 '서비스')의 이용과 관련하여 회사와 이용자 간의 권리, 의무 및 책임사항을 규정함을 목적으로 합니다.",
            ],
          },
          {
            heading: "제2조 (서비스의 내용)",
            body: [
              "회사는 웹사이트를 통해 자사 프로덕트(OOMU, 사주·심리 AI API 등)에 관한 정보 제공, 데모 체험, 제휴 및 기술 문의 접수 등의 서비스를 제공합니다.",
            ],
          },
          {
            heading: "제3조 (지식재산권의 귀속)",
            body: [
              "회사가 작성한 웹사이트 내 텍스트, 디자인, 로고, 소프트웨어 소스코드, AI 알고리즘 및 서비스에 대한 저작권 및 기타 지식재산권은 회사에 귀속됩니다. 이용자는 회사의 사전 서면 동의 없이 이를 무단 복제, 배포, 역설계(Reverse Engineering)하거나 상업적으로 이용할 수 없습니다.",
            ],
          },
          {
            heading: "제4조 (이용자의 의무)",
            body: [
              "이용자는 서비스를 이용함에 있어 다음 각 호의 행위를 하여서는 안 됩니다.",
              "1. 타인의 정보를 도용하거나 허위 사실을 기재하는 행위",
              "2. 회사의 서버 및 네트워크에 부하를 주거나 정상적인 운영을 방해하는 행위",
              "3. 회사의 지식재산권을 침해하는 행위",
            ],
          },
          {
            heading: "제5조 (면책조항)",
            body: [
              "회사는 천재지변, 기간통신사업자의 서비스 중지 또는 이에 준하는 불가항력으로 인하여 서비스를 제공할 수 없는 경우에는 책임이 면제됩니다. 또한 웹사이트 내 베타(Beta) 및 데모 형태로 제공되는 기능은 예고 없이 변경되거나 중단될 수 있습니다.",
            ],
          },
          {
            heading: "제6조 (준거법 및 관할법원)",
            body: [
              "본 약관과 관련된 분쟁은 대한민국 법률을 준거법으로 하며, 분쟁 발생 시 회사의 본점 소재지를 관할하는 법원을 전속관할로 합니다.",
            ],
          },
          {
            heading: "부칙",
            body: ["본 약관은 2026년 12월 1일부터 시행됩니다."],
          },
        ],
      },
    },
  },
  en: {
    nav: {
      products: "Products",
      technology: "Technology",
      about: "About",
      contact: "Contact",
      toggleLabel: "KR / EN",
      themeDark: "Dark Mode",
      themeLight: "Light Mode",
    },
    hero: {
      subtitle: "AI & Social Product Startup · CODE & MOOD",
      headline:
        "Building AI-Powered Social Products that Connect People Through Shared Tastes.",
      description:
        "CODE & MOOD is a product-driven software startup designing and operating location-based social communities and domain-specific AI recommendation engines.",
      primaryCta: "Explore Our Products",
      secondaryCta: "Partnership & Inquiries",
      stageBadge: "Product-Driven AI Startup · Est. 2026",
      visualCaption: "OOMU Live App UI × Saju & Mind AI Recommendation Engine",
      visualSubcaption: "Flutter + Firestore + Naver Maps + FastAPI",
      statusItems: [
        {
          name: "OOMU",
          status: "Live Beta",
          stack: "Flutter · Firestore · Naver Maps · R2",
        },
        {
          name: "Saju & Mind AI Engine",
          status: "R&D / API Beta",
          stack: "FastAPI · Fine-tuned LLM · Vector DB",
        },
        {
          name: "PhotoRoll Galaxy",
          status: "v1.0.0 Ready",
          stack: "Kotlin · Native Android · Jetpack",
        },
      ],
    },
    products: {
      eyebrow: "OUR PRODUCTS",
      sectionTitle: "Proprietary Products Built & Operated In-House",
      sectionDesc:
        "From behavioral AI modeling to cross-platform mobile experiences and production cloud infrastructure, every product is engineered end-to-end by our team.",
      oomu: {
        index: "PRODUCT 01",
        name: "OOMU — Hyper-local Social & Community Matching App",
        tagline: "Hyper-local Social Discovery & Community Matching",
        status: "Live Beta / Cross-Platform (iOS · Android · Web)",
        description:
          "A hyper-local social discovery and matching platform connecting users through shared interests. Featuring GPS-based radius search, host-approved gatherings, anti-no-show logic, and real-time chat.",
        demoCta: "Launch Web Demo ↗",
        repoCta: "GitHub Repository",
        highlights: [
          "Unified Flutter codebase supporting iOS, Android, and Web live deployment",
          "Firebase Firestore real-time state sync with Naver Maps API radius discovery",
          "SOLAPI SMS identity verification, host approval workflow & anti-no-show safeguards",
          "Cloudflare R2 media storage pipeline & automated local event aggregation",
        ],
        stack: [
          "Flutter",
          "Firebase Firestore",
          "Naver Maps API",
          "SOLAPI",
          "Cloudflare R2",
        ],
        tabs: [
          {
            id: "feed",
            label: "Local Feed",
            caption: "GPS radius-based local gathering discovery feed (Live UI)",
          },
          {
            id: "detail",
            label: "Host Detail",
            caption: "Host trust rating, meetup briefing & RSVP view (Live UI)",
          },
          {
            id: "discover",
            label: "Discover",
            caption: "Local culture & curated neighborhood discovery (Live UI)",
          },
        ],
      },
      mindAi: {
        index: "PRODUCT 02",
        name: "Saju & Mind AI Engine — Domain Behavioral LLM API",
        tagline: "Algorithmic Structure Meets Fine-Tuned Conversational AI",
        status: "R&D / API Beta",
        description:
          "A personalized behavioral and compatibility analysis engine combining traditional algorithmic data structures with fine-tuned LLMs. Powers AI-driven matchmaking and conversational insights across our social platforms.",
        stack: [
          "Python FastAPI",
          "Fine-tuned LLM",
          "Vector DB",
          "Manse-ryeok Engine",
        ],
        pillars: [
          "Deterministic Five-Elements (Ohaeng) computation generating structured semantic context",
          "Fine-tuned LLM paired with Vector DB memory for coherent behavioral & relationship insights",
          "Low-latency JSON API powering social matchmaking compatibility & icebreakers inside OOMU",
        ],
        inspectorTitle: "Live API Schema Preview",
        endpoints: [
          {
            id: "compatibility",
            method: "POST",
            path: "/v1/compatibility",
            summary:
              "Combines deterministic algorithmic profile traits with interest vectors to compute social compatibility and conversation prompts.",
            request: `{
  "user_a": { "birth": "1999-02-13T09:30", "tags": ["Running", "Exhibitions"] },
  "user_b": { "birth": "1998-08-21T14:15", "tags": ["Cafe Hopping", "Design"] },
  "locale": "en"
}`,
            response: `{
  "synergy_score": 88.4,
  "element_balance": { "complement": ["Wood", "Fire"], "harmony": "high" },
  "icebreakers": [
    "Suggest a weekend morning run followed by an art gallery & specialty coffee meetup."
  ]
}`,
          },
          {
            id: "insight",
            method: "POST",
            path: "/v1/mind-insight",
            summary:
              "Synthesizes Vector DB conversational memory with user traits for personalized behavioral reflection.",
            request: `{
  "profile_id": "usr_92f4",
  "context_query": "Hosting strengths for small local gatherings",
  "stream": false
}`,
            response: `{
  "personality_cluster": "Warm Connector",
  "coaching_summary": "High empathy and pacing control in intimate 4-6 person interest groups.",
  "recommended_format": "Curated weekend neighborhood salon"
}`,
          },
        ],
      },
      photoroll: {
        index: "PRODUCT 03",
        name: "PhotoRoll Galaxy — Native Android Application",
        tagline: "Kotlin Native Live Wallpaper & Deck Automation",
        status: "v1.0.0 Play Store Ready",
        description:
          "A native Kotlin Android application that dynamically rotates Galaxy home and lock-screen wallpapers based on custom photo decks, schedules, and day/night rules—built end-to-end through Play Store v1.0.0 release assets.",
        repoCta: "GitHub ↗",
        stack: ["Kotlin", "Android Jetpack", "Live Wallpaper Service", "Play Store v1.0.0"],
        screens: [
          { id: "dashboard", label: "Dashboard" },
          { id: "schedule", label: "Scheduler" },
          { id: "daynight", label: "Day & Night" },
        ],
      },
    },
    tech: {
      eyebrow: "CORE TECHNOLOGY",
      sectionTitle: "Proprietary Tech Stack Powering Our Products",
      sectionDesc:
        "An in-house engineering architecture built for rapid product iteration, reliable AI inference, and scalable operations.",
      llm: {
        kicker: "01 · AI ARCHITECTURE",
        title: "LLM & NLP Pipeline",
        description:
          "Domain-specific fine-tuning and Vector DB integration for context-aware recommendations and conversational AI.",
        steps: [
          "User Input & Profile",
          "Algorithmic Parser",
          "Vector DB Retrieval",
          "Fine-tuned LLM",
          "Structured API",
        ],
      },
      crossPlatform: {
        kicker: "02 · CLIENT & API",
        title: "Real-Time Cross-Platform Engine",
        description:
          "Rapid scaling across iOS, Android, and Web using unified codebases (Flutter) and serverless architectures (Firebase · FastAPI).",
        items: [
          { name: "Flutter 3 / Dart", role: "Unified iOS, Android & Web client" },
          { name: "Firebase Firestore", role: "Real-time discovery & chat state" },
          { name: "Python FastAPI", role: "AI inference & recommendation API" },
          { name: "Naver Maps · SOLAPI", role: "Geolocation matching & verification" },
        ],
      },
      automation: {
        kicker: "03 · DATA & WORKFLOW",
        title: "Data & Workflow Automation",
        description:
          "Proven infrastructure for large-scale data processing, OpenAPI integration, and automated document generation.",
        items: [
          "Production experience in geospatial SHP processing and data.go.kr Public OpenAPI engineering",
          "Automated PDF certificate/report generation (pdf-lib) and high-volume email workflows for 200+ partner accounts",
          "Custom admin CMS tooling and automated data ingestion pipelines for lean operations",
        ],
      },
      cloud: {
        kicker: "04 · CLOUD & SECURITY",
        title: "Cloud & Production Infrastructure",
        description:
          "Multi-cloud deployment pipeline designed for reliability, edge media delivery, and strict data protection.",
        providers: ["Vercel", "GitHub Actions", "Firebase (GCP)", "Cloudflare R2", "AWS"],
      },
    },
    about: {
      eyebrow: "ABOUT & LEADERSHIP",
      sectionTitle: "End-to-End Product Execution Built In-House",
      description:
        "CODE & MOOD is a technology-first startup handling end-to-end product execution in-house—from AI modeling and full-stack engineering to cloud operations. Leveraging proven expertise in enterprise automation and public data systems, we build scalable B2C and AI-native applications.",
      founderName: "Simhyang Ahn (안심향)",
      founderRole: "Founder & Lead Product Engineer",
      founderBio:
        "Starting from large-scale data cleansing and national OpenAPI infrastructure, Simhyang engineered enterprise web platforms and 200+ partner automation workflows before founding CODE & MOOD to build OOMU and our domain AI engines.",
      githubCta: "GitHub (@ahn-works) ↗",
      trackRecordTitle: "Verified Engineering Track Record",
      milestones: [
        {
          period: "2026 — Present",
          title: "Founded CODE & MOOD — Proprietary B2C & AI Products",
          org: "OOMU · Saju & Mind AI · PhotoRoll",
          summary:
            "Leading end-to-end architecture, mobile development (Flutter & Kotlin), and LLM/Vector DB API engineering for our flagship consumer products.",
        },
        {
          period: "2024.08 — Present",
          title: "Industrial B2B Web Platform & Automation Pipeline",
          org: "DreamTech Co., Ltd. (dreamt2004.com)",
          summary:
            "Architected a Next.js App Router web platform, custom admin CMS, and automated PDF report generation & email dispatch serving 200+ B2B partner accounts.",
        },
        {
          period: "2022.06 — 2022.12",
          title: "Public OpenAPI & Geospatial Data Engineering",
          org: "TheOneTech · Korea Public Data Portal",
          summary:
            "Processed urban street-view & geospatial SHP datasets and built standardized OpenAPI endpoints integrated with data.go.kr.",
        },
        {
          period: "2021.12 — 2022.06",
          title: "AI, Machine Learning & Big Data Full-Stack Program",
          org: "Seoul Software Academy (SeSAC)",
          summary:
            "Completed intensive AI engineering covering Python, NLP, computer vision (facial recognition), conversational recommenders, and AWS cloud infrastructure.",
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Frequently Asked Questions",
      description:
        "Key answers about CODE & MOOD, our flagship social platform OOMU, the Saju & Mind AI Engine, and partnership inquiries.",
      items: [
        {
          q: "What products does CODE & MOOD build and operate?",
          a: "CODE & MOOD builds and operates OOMU (a Flutter-based hyper-local social gathering and matching app), the Saju & Mind AI Engine (a FastAPI service combining deterministic Five-Elements algorithms, fine-tuned LLMs, and Vector DB), and PhotoRoll Galaxy (a Kotlin native Android app).",
        },
        {
          q: "How does OOMU ensure safe and reliable offline gatherings?",
          a: "OOMU integrates SOLAPI phone identity verification, Naver Maps API radius discovery, host approval workflows, and anti-no-show safeguards backed by real-time Firebase Firestore synchronization.",
        },
        {
          q: "Can partners integrate the Saju & Mind AI Engine API?",
          a: "Yes. Our Python FastAPI engine exposes structured REST endpoints (/v1/compatibility and /v1/mind-insight) for compatibility scoring and conversational insights. Reach out via the IR & Partnership inquiry form to request API beta access.",
        },
        {
          q: "How can investors, accelerators, or partners contact the founder?",
          a: "Please use the Partnership & IR form below or email contact@codenmood.site directly. All inquiries are reviewed personally by Founder Simhyang Ahn.",
        },
      ],
    },
    contact: {
      eyebrow: "PARTNERSHIP & IR",
      title: "Partnership, IR & API Beta Inquiries",
      description:
        "We welcome inquiries regarding startup programs, investor relations, strategic partnerships, and early access to the Saju & Mind AI API.",
      topics: [
        "IR & Investment",
        "Strategic Partnership",
        "AI API Beta Access",
        "General Inquiry",
      ],
      fields: {
        topic: "Inquiry Topic",
        name: "Your Name",
        namePlaceholder: "Simhyang Ahn",
        org: "Company / Organization",
        orgPlaceholder: "Organization name",
        email: "Email Address",
        emailPlaceholder: "name@company.com",
        phone: "Phone (Optional)",
        phonePlaceholder: "+82-10-0000-0000",
        message: "Message",
        messagePlaceholder:
          "Share details about your partnership, startup program evaluation, or AI API integration needs.",
        consentPrefix: "I agree to the ",
        consentLink: "Privacy Policy",
        consentSuffix: " for the purpose of responding to this inquiry.",
        submit: "Compose Inquiry via Email",
        copyEmail: "Copy Email Address",
        copied: "Copied contact@codenmood.site",
      },
      notice:
        "Because this site runs on static hosting, submitting opens your default mail client with your inquiry pre-filled—or you can copy our email directly.",
      directTitle: "Direct Founder Channel",
      directDesc:
        "All IR, startup program, and technical partnership inquiries are reviewed directly by Founder Simhyang Ahn.",
    },
    footer: {
      tagline:
        "Product-driven AI & social software startup connecting people through shared tastes and intelligent systems.",
      companyLabel: "Company",
      companyValue: "CODE & MOOD",
      ceoLabel: "CEO",
      ceoValue: "Simhyang Ahn",
      bizNoLabel: "Business Registration No.",
      bizNoValue: "756-10-03318",
      addressLabel: "Address",
      addressValue: "Yeosu-si, Jeollanam-do, Republic of Korea",
      emailLabel: "Contact",
      emailValue: "contact@codenmood.site",
      telLabel: "Tel",
      telValue: "+82-502-6827-5011",
      privacyLink: "Privacy Policy",
      termsLink: "Terms of Service",
      enterpriseLink: "Enterprise Solutions",
      enterpriseHref: "https://ahn-works.github.io/code-and-mood/#home",
      githubLink: "GitHub (@ahn-works)",
      copyright: "© 2026 CODE & MOOD. All rights reserved.",
    },
    legal: {
      close: "Close",
      privacy: {
        title: "Privacy Policy",
        subtitle: "CODE & MOOD Privacy Policy (EN)",
        effectiveDate: "Effective Date: December 1, 2026",
        articles: [
          {
            heading: "Overview",
            body: [
              'CODE & MOOD ("Company", "we", "us", or "our") values your privacy and is committed to protecting your personal data in compliance with applicable data protection laws.',
            ],
          },
          {
            heading: "1. Information We Collect",
            body: [
              "We collect minimal personal information necessary to respond to your inquiries and provide our services:",
              "• Contact Information: Name, company/organization name, email address, phone number, and inquiry details submitted via our website.",
              "• Automatically Collected Data: IP address, browser type, access timestamps, and cookies used for security and analytics.",
            ],
          },
          {
            heading: "2. How We Use Your Information",
            body: [
              "• To respond to partnership, IR, and product inquiries.",
              "• To operate, maintain, and improve our web and mobile applications (including OOMU and our AI engines).",
              "• To ensure platform security and prevent fraudulent activities.",
            ],
          },
          {
            heading: "3. Data Retention & Third-Party Infrastructure",
            body: [
              "We retain personal inquiry data for up to one (1) year after resolution, unless a longer retention period is required by law. We do not sell your personal data. To host and operate our services securely, we utilize trusted cloud infrastructure providers including Vercel, GitHub, Google Firebase, Cloudflare, and AWS.",
            ],
          },
          {
            heading: "4. Your Privacy Rights",
            body: [
              "You have the right to request access to, correction of, or deletion of your personal information at any time by contacting us at contact@codenmood.site.",
            ],
          },
          {
            heading: "5. Contact Information",
            body: [
              "• Company: CODE & MOOD",
              "• Data Protection Officer: Simhyang Ahn (CEO)",
              "• Email: contact@codenmood.site",
              "• Address: Yeosu-si, Jeollanam-do, Republic of Korea",
              "• Effective Date: December 1, 2026",
            ],
          },
        ],
      },
      terms: {
        title: "Terms of Service",
        subtitle: "CODE & MOOD Terms of Service (EN)",
        effectiveDate: "Effective Date: December 1, 2026",
        articles: [
          {
            heading: "1. Acceptance of Terms",
            body: [
              'By accessing or using the website (codenmood.site) and services provided by CODE & MOOD ("Company", "we", "us"), you agree to be bound by these Terms of Service.',
            ],
          },
          {
            heading: "2. Description of Services",
            body: [
              "CODE & MOOD provides product information, interactive demos, and business/partnership inquiry channels regarding our proprietary software, mobile applications (including OOMU), and AI APIs.",
            ],
          },
          {
            heading: "3. Intellectual Property Rights",
            body: [
              "All content, trademarks, logos, software code, UI designs, and AI algorithms displayed on this website are the exclusive property of CODE & MOOD. You may not copy, modify, distribute, or reverse-engineer any part of our services without prior written consent.",
            ],
          },
          {
            heading: "4. Prohibited Conduct",
            body: [
              "Users agree not to misuse our website, submit false information, attempt unauthorized access to our servers, or interfere with the normal operation of our services.",
            ],
          },
          {
            heading: "5. Disclaimer of Warranties",
            body: [
              'Our website and any beta or demo services are provided on an "as is" and "as available" basis without warranties of any kind. We reserve the right to modify or discontinue any feature at any time.',
            ],
          },
          {
            heading: "6. Governing Law",
            body: [
              "These Terms shall be governed by and construed in accordance with the laws of the Republic of Korea.",
              "Effective Date: December 1, 2026",
            ],
          },
        ],
      },
    },
  },
};
