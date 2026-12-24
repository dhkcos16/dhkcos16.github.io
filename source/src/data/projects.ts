export type ProjectCategory = '실서비스' | '반응형'

export interface Lighthouse {
  performance: number
  accessibility: number
  bestPractices: number
  seo: number
}

export interface Project {
  id: string
  title: string
  summary: string
  category: ProjectCategory
  contribution: string
  period: string
  stack: string[]
  thumbnail:
    | { type: 'images'; images: { src: string; alt: string }[]; tone: string }
    | { type: 'cover'; src: string; alt: string; tone: string }
    | { type: 'label'; label: string; caption: string; tone: string }
  links: { demo?: string; github?: string }
  /** 아직 제작 중인 데모 */
  inProgress?: boolean
  overview: string
  points: string[]
  troubleshooting?: { problem: string; solution: string }
  lighthouse?: Lighthouse
  /** 측정값이 없을 때 보여줄 안내 */
  lighthouseNote?: string
}

export const categories = ['전체', '실서비스', '반응형'] as const
export type CategoryFilter = (typeof categories)[number]

export const projects: Project[] = [
  {
    id: 'malmoon',
    title: '말문트기',
    summary: '전화가 부담스러운 사람을 위한 통화 연습 토스 미니앱',
    category: '실서비스',
    contribution: '기여도 100%',
    period: '2026.12 출시',
    stack: ['React', 'TypeScript', 'Vite', 'TDS'],
    thumbnail: {
      type: 'images',
      tone: 'bg-blue-subtle',
      images: [
        { src: 'img/malmoon-home.webp', alt: '말문트기 홈 화면' },
        { src: 'img/malmoon-script.webp', alt: '3줄 대본 빈칸 채우기 화면' },
        { src: 'img/malmoon-call.webp', alt: '60초 모의통화 화면' },
      ],
    },
    links: { demo: 'https://tossminiapp.com/s/DevJKy1k', github: 'https://github.com/dhkcos16/malmoon' },
    overview:
      '전화가 부담스러운 사람이 상황별 3줄 대본, 예상 질문, 60초 모의통화로 통화를 미리 연습하는 앱인토스 미니앱입니다. 직접 적은 상황으로 AI 맞춤 대본도 만들어 줍니다. 기획, 디자인(로고·캐릭터·아이콘), 개발, 출시까지 혼자 진행했습니다.',
    points: [
      '빈칸에 입력한 호칭·호수 같은 값이 대본 문장 안에 즉시 강조되어 반영되는 구조',
      '상대 말풍선과 내 차례 카드를 구분한 채팅형 모의통화 UI와 남은 시간 타이머',
      'TDS 컴포넌트 기반 모바일 퍼스트 레이아웃, 매일 새 상황이 열리는 진행 바',
      '앱인토스 웹 프레임워크, 보상형 광고 SDK, AI 대본 서버·음성 생성 연동',
    ],
    troubleshooting: {
      problem: '토스 앱 웹뷰에서 즐겨찾기·탭·칩 버튼을 터치하면 주황색 포커스 테두리가 사라지지 않고 계속 남았습니다.',
      solution: ':focus 대신 :focus-visible로 스타일을 바꿔, 터치할 때는 테두리를 숨기고 키보드로 이동할 때만 보이도록 했습니다.',
    },
  },
  {
    id: 'pyeonteori',
    title: '편털이',
    summary: '편의점 4사 1+1·2+1 행사 상품을 한 번에 비교하는 커머스형 미니앱',
    category: '실서비스',
    contribution: '기여도 100%',
    period: '2026.12 출시',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Zustand'],
    thumbnail: {
      type: 'images',
      tone: 'bg-orange-subtle',
      images: [
        { src: 'img/pyeonteori-home-v2.webp', alt: '편털이 홈 화면: 같은 상품 최대 가격 차이 배너와 편의점별 행사 상품 목록' },
        { src: 'img/pyeonteori-top-v2.webp', alt: '12월 1+1 가성비 꿀템 TOP 순위 화면' },
        { src: 'img/pyeonteori-nearby-v2.webp', alt: '내 주변 편의점과 매장별 행사 상품 화면' },
      ],
    },
    links: { demo: 'https://tossminiapp.com/s/lTOtTTYw', github: 'https://github.com/dhkcos16/pyeonteori' },
    overview:
      'CU·GS25·세븐일레븐·이마트24의 1+1·2+1 행사 상품을 한 번에 찾아 비교하는 앱인토스 미니앱입니다. 기획·디자인·개발·출시까지 혼자 진행했고, AI 코딩 도구를 활용했습니다.',
    points: [
      '꿀템 TOP, 편의점별 가격 비교, 행사 배지 등 커머스 목록 UI',
      '장바구니에 담으면 아낀 금액을 바로 계산해 보여주는 흐름',
      'Cloudflare Workers로 카카오 로컬 API를 프록시해 내 주변 편의점 찾기 구현',
      'shadcn/ui 컴포넌트와 Zustand 상태 관리, Vitest 단위 테스트',
    ],
    troubleshooting: {
      problem: "앱인토스 첫 검수에서 토스 내비게이션 바와 앱 자체 헤더의 뒤로가기 버튼이 겹쳐 반려되었습니다.",
      solution: "자체 헤더를 없애고 SDK 내비게이션 바로 통일했습니다. 장바구니는 history.pushState로 열어 시스템 뒤로가기로 닫히도록 수정했습니다.",
    },
  },
  {
    id: 'promo',
    title: '뷰티 브랜드 프로모션 랜딩',
    summary: '가상 스킨케어 브랜드의 시즌 기획전 반응형 랜딩 페이지',
    category: '반응형',
    contribution: '기여도 100%',
    period: '2026.12',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'GSAP'],
    thumbnail: {
      type: 'cover',
      tone: 'bg-yellow-subtle',
      src: 'img/promo-cover.webp',
      alt: '김 서린 창에 손글씨로 겨울 피부엔 유자 한 겹이라고 쓴 기획전 첫 화면',
    },
    links: { demo: 'demos/promo/index.html' },
    lighthouse: { performance: 99, accessibility: 100, bestPractices: 100, seo: 100 },
    overview:
      '가상 스킨케어 브랜드의 겨울 기획전 페이지입니다. 자사몰 프로모션 페이지를 순수 HTML·CSS·JS로 가볍고 빠르게 만드는 과정을 보여줍니다. 실제 브랜드의 로고나 제품 이미지는 사용하지 않습니다.',
    points: [
      '캔버스로 그린 김 서린 창: 마우스나 손가락으로 문지르면 뒤쪽 제품이 보이는 첫 화면',
      '이미지 48장을 스크롤에 맞춰 넘기는 크림 구간(GSAP ScrollTrigger), prefers-reduced-motion 대응',
      '담은 금액에 따라 쿠폰과 배송비가 바뀌는 장바구니, 360~1440px 반응형, 한글 폰트 서브셋 48KB',
    ],
  },
  {
    id: 'milkt',
    title: '밀크T 브랜드웹·태블릿 퍼블리싱',
    summary: '천재교과서 밀크T초등·밀크T글로벌 PC·태블릿·모바일 적응형 퍼블리싱',
    category: '반응형',
    contribution: '퍼블리싱 담당',
    period: '2021.09 – 2024.12',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'Swiper'],
    thumbnail: {
      type: 'label',
      tone: 'bg-green-subtle',
      label: '밀크T',
      caption: 'PC · 태블릿 · 모바일',
    },
    links: { demo: 'https://global.milkt.co.kr' },
    lighthouseNote: '회사 운영 사이트라 개인 측정값은 싣지 않았습니다.',
    overview:
      '천재교과서 IT부문 퍼블리싱팀에서 3년여 동안 밀크T초등·밀크T아이 브랜드웹과 학습용 태블릿 화면을 퍼블리싱하고 운영했습니다. 기획자, 디자이너, 프론트엔드·백엔드 개발자와 협업했습니다.',
    points: [
      '밀크T글로벌 웹사이트 신규 구축 (2024.11–12): PC(global.milkt.co.kr)와 모바일(mglobal.milkt.co.kr) 적응형 퍼블리싱',
      '밀크T초등 브랜드웹 메인 비주얼 Swiper 구현 (2024.11–12): PC·모바일 메인 롤링 배너',
      '밀크T초등 태블릿 대규모 개편 (2024.08–10): 오늘의 학습, 전체 메뉴, 학습 페이지 리뉴얼 (유료 학습기기라 공개 URL 없음)',
      '밀크T초등 무료체험 페이지 퍼블리싱과 운영 (2024.06–07)',
    ],
    troubleshooting: {
      problem: '여러 개편·이벤트 화면을 오픈일보다 미리 퍼블리싱해 두어야 했는데, SVN 트렁크 하나에서 작업하다 보니 아직 오픈 전인 화면이 운영 배포에 섞여 나가거나, 이를 피하려고 커밋을 미루면서 작업이 쌓이는 문제가 있었습니다.',
      solution: '오픈 일정 단위로 브랜치를 나누는 전략을 세웠습니다. 트렁크는 운영 기준으로 유지하고, 오픈 예정 화면은 일정별 브랜치에서 미리 퍼블리싱·검수한 뒤 오픈일에 맞춰 트렁크로 머지했습니다. 덕분에 선작업한 화면을 원하는 날짜에 정확히 오픈하고, 운영 중 긴급 수정도 트렁크에서 따로 반영할 수 있었습니다.',
    },
  },
  {
    id: 'cafe24',
    title: '카페24 반응형 쇼핑몰 스킨',
    summary: '스마트디자인 스킨을 반응형으로 커스터마이징한 쇼핑몰',
    category: '반응형',
    contribution: '기여도 100%',
    period: '2026.12',
    stack: ['카페24', 'HTML5', 'CSS3', 'JavaScript'],
    thumbnail: {
      type: 'label',
      tone: 'bg-teal-subtle',
      label: '카페24 스킨',
      caption: '메인 · 상품 목록 · 상품 상세',
    },
    links: {},
    inProgress: true,
    overview:
      '카페24 무료 쇼핑몰에 스마트디자인 스킨을 반응형으로 커스터마이징했습니다. 실제 쇼핑몰 주소에서 메인, 상품 목록, 상품 상세를 확인할 수 있습니다.',
    points: ['스마트디자인 모듈 구조를 유지한 채 레이아웃 개편', '공통 CSS 정리로 코드 품질과 유지보수성 개선'],
  },
]
