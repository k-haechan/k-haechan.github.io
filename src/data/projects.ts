export type ProjectId = 'bulkuk' | 'hakku' | 'ssafy' | 'sns' | 'cotree';

export interface ProjectSummary {
  id: ProjectId;
  index: string;
  name: string;
  selectorLabel: string;
  sub: string;
  coverPath: string;
  coverVideoPath?: string;
  story: { role: string; headline: string; introduction: string; imageAlt: string };
}

export const PROJECT_SUMMARIES: ProjectSummary[] = [
  {
    id: 'bulkuk',
    index: '/ 01',
    coverPath: '/images/bulkuk/01-wireframe-ux-ui.png',
    coverVideoPath: '/videos/bulkuk-workflow-demo.mp4',
    story: {
      role: '1인 AI 프로덕트 워크플로우 · 풀스택 PWA',
      headline: '기획부터 모바일 PWA 도그푸딩까지, 5단계 멀티 에이전트 워크플로우로 완결.',
      introduction:
        'Gemini(Neon High) 기획과 Claude × Codex(Astra) 설계 조율, Cloudflare Pages 인터랙티브 검증, TDD·Dual CI 코드베이스 이식, PWA + Orca 모바일 검증 루프까지 타치노미 맥주집 벌컥(Bulkuk)에 실제 적용한 1인 AI 프로덕트 개발 파이프라인입니다.',
      imageAlt: '벌컥(Bulkuk) 역할별 시나리오 와이어프레임 보드와 데스크톱·모바일 PWA 인터랙티브 목업 시연 영상',
    },
    name: 'Bulkuk 벌컥',
    selectorLabel: '벌컥 · AI 워크플로우',
    sub: '1인 AI 프로덕트 워크플로우 · PWA 매장 운영 플랫폼',
  },
  {
    id: 'hakku',
    index: '/ 02',
    coverPath: '/images/hakku/02-product-detail.png',
    story: {
      role: '결제 서버 설계 · 구현',
      headline: '같은 주문의 결제 요청이 두 번 와도, 기록은 하나.',
      introduction: '결제사에 승인을 요청하기 전에 서버가 발급한 주문 번호로 결제 기록을 먼저 남겼습니다.',
      imageAlt: '학꾸 상품 상세 화면. 캐릭터 배지 사진 옆에 색상 선택지와 결제하기 버튼이 있습니다.',
    },
    name: 'Hakku 학꾸',
    selectorLabel: '학꾸 · 결제',
    sub: '결제 서버 · 스토리지 보안 · AI 챗봇',
  },
  {
    id: 'ssafy',
    index: '/ 03',
    coverPath: '/images/ssafy/service-quiz.png',
    story: {
      role: '스터디 플랫폼 백엔드 설계 · 운영',
      headline: '스터디원 20명이 쓰는 플랫폼에 퀴즈 생성과 자동 채점을 구현했습니다.',
      introduction: '스터디원이 강의 글을 읽고 곧바로 이해도를 확인할 수 있도록, 게시글 본문에서 객관식 문항을 생성하는 기능을 만들었습니다. 문항과 선택지를 데이터베이스에 저장하고 제출한 답은 서버에서 채점해 각자의 시도 이력을 다시 볼 수 있게 했습니다.',
      imageAlt: 'SSAFY Study Platform의 퀴즈 화면',
    },
    name: 'SSAFY Study Platform',
    selectorLabel: 'SSAFY · 운영',
    sub: 'AI 퀴즈 · SSE 알림 플랫폼 & 하이브리드 스터디 운영',
  },
  {
    id: 'sns',
    index: '/ 04',
    coverPath: '/images/sns-preview.webp',
    story: {
      role: '개인 프로젝트 · 백엔드 및 인프라',
      headline: '링크를 알아도 비공개 사진은 열 수 없게.',
      introduction: '이미지 업로드와 조회에 서로 다른 권한을 적용했습니다. 업로드할 때는 5분 동안만 유효한 S3 사전 서명 URL을 발급하고, 요청의 Content-Type은 WebP(image/webp)로 제한했습니다. 조회할 때는 CloudFront가 서명 쿠키를 확인하므로, 비공개 파일 주소만 전달받은 사람은 사진을 열 수 없습니다.',
      imageAlt: 'SNS Service에서 사용한 AWS 인프라 구성도',
    },
    name: 'SNS Service',
    selectorLabel: 'SNS · 보안',
    sub: '실시간 소셜 네트워킹 백엔드 · 통합 IaC',
  },
  {
    id: 'cotree',
    index: '/ 05',
    coverPath: '/images/cotree_thumbnail.png',
    story: {
      role: '리뷰 조회 병목 분석 · 쿼리 개선',
      headline: '리뷰 조회 부하 시험에서 P95 500ms 목표를 충족했습니다.',
      introduction: '리뷰 목록이 느려 실행 계획을 살펴보니, 페이지를 넘길 때마다 리뷰 수를 다시 세고 있었습니다. 리뷰를 등록할 때 개수를 갱신하고 조회 조건과 정렬 순서에 맞춰 복합 인덱스를 만들었습니다. 필요한 열만 읽도록 바꾼 뒤 부하 시험에서 P95 응답 시간 500ms 목표를 충족했습니다.',
      imageAlt: 'Cotree 팀의 개발자 교육 플랫폼 발표 표지',
    },
    name: 'Cotree',
    selectorLabel: 'Cotree · 성능',
    sub: '회원·인증 도메인 & 리뷰 조회 성능 최적화',
  },
];
