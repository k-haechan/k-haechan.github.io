import { type ProjectId, type ProjectSummary, PROJECT_SUMMARIES } from './projects';

interface Metric {
  val: string;
  lab: string;
}

export interface GalleryImage {
  src: string;
  caption: string;
  fullSize?: { width: number; height: number };
}

export interface ProjectHighlights {
  title: string;
  statsStrip?: Metric[];
  roles?: { area: string; role: string; stack: string; summary: string }[];
  flowTitle?: string;
  flowSteps?: { label: string; text: string }[];
  lectures?: { no: string; url: string; title: string; duration: string }[];
  reviewPoints?: { topic: string; detail: string }[];
}

interface ProjectDetail {
  type: string;
  period: string;
  badge?: string;
  tagline: string;
  stackMini: string;
  originalCoverPath?: string;
  overview: string;
  links: { label: string; url: string }[];
  heroLinkCount?: number;
  metrics: Metric[];
  highlights?: ProjectHighlights;
  gallery?: GalleryImage[];
  video?: { youtube?: string; mp4?: string; poster?: string; caption?: string };
  problems: { tag: string; title: string; problem: string; solution: string; code?: string }[];
  rationale: { tech: string; reason: string }[];
  stack: string[];
}

const projectDetails: Record<ProjectId, ProjectDetail> = {
  'bulkuk': {
    badge: '1인 AI 프로덕트 워크플로우 · PWA',
    type: '1인 풀스택 · AI 워크플로우',
    period: '2026.11 — M1 prod 배포 · 매장 인계 준비',
    tagline:
      '타치노미 맥주집 벌컥(Bulkuk) 통합 매장 관리·세무 자동화 플랫폼을 구축하며 정립한 5단계 1인 AI 프로덕트 워크플로우. Gemini(Neon High) 기획, Claude × Codex(Astra) 설계 조율, Cloudflare Pages 인터랙티브 검증, TDD·Dual CI 이식, PWA + Orca 모바일 도그푸딩 루프까지 전 과정을 1인 단위로 완결했습니다.',
    stackMini: 'Gemini · Claude · Codex · Next.js · Supabase · Cloudflare · PWA · Orca',
    metrics: [
      { val: '5단계', lab: '멀티 에이전트 워크플로우' },
      { val: '31개', lab: 'M1 화면 명세 · 인터랙티브 목업' },
      { val: 'Dual CI', lab: 'Node 22 + PostgreSQL 17 회귀 테스트' },
      { val: '95건', lab: '역할별 E2E 시나리오 · 웹 90건 통과' },
    ],
    links: [
      { label: '라이브 와이어프레임 · 목업 보기', url: 'https://bulkuk.pages.dev/design/' },
      { label: '데모 영상 · 워크플로우 보기', url: '#sec-media' },
      { label: 'GitHub 저장소', url: 'https://github.com/k-haechan/bulkuk' },
    ],
    heroLinkCount: 2,
    overview:
      '송리단길 타치노미 맥주집 <strong>벌컥(Bulkuk)</strong>의 실제 매장 운영(GPS 출퇴근·오픈/마감·레시피/매뉴얼·필요 물품·근무표·월말 급여 정산)과 세무 자동화를 다루는 1인 프로덕트입니다.<br><br>특정 단일 모델에 의존하지 않고 <strong>기획(Gemini Neon High) → Bottom-up UX × Top-down UI 조율(Claude · Codex Astra) → 인터랙티브 프로토타입 배포·검증(Cloudflare Pages · Aside · chrome-devtools-mcp) → 마일스톤 기반 TDD·Dual CI 이식 → PWA + Orca 모바일 도그푸딩</strong>으로 역할을 분리해, 1인 개발로도 팀 단위의 속도와 품질을 동시에 확보하는 워크플로우를 구축·검증했습니다.',
    highlights: {
      title: '5단계 AI-Native 프로덕트 워크플로우 & 모델 역할 분리',
      roles: [
        {
          area: '01 · 기획 · 개념 정립',
          role: 'Gemini (Neon High)',
          stack: 'JTBD · HMW · SCAMPER · 법규 검토',
          summary: '브레인스토밍·법규 검토·니치 포인트 발굴 후, 직접 공감대가 있는 핵심 기능만 선별해 컨셉 일치 초기 기획서 산출',
        },
        {
          area: '02 · UX × UI 설계 조율',
          role: 'Claude × Codex (Astra)',
          stack: 'Bottom-up 화면설계 · Top-down 테마/컴포넌트',
          summary: 'Claude로 기능 기반 UX 화면을 역추론하고, Codex Astra로 레퍼런스 테마 → 히어로·캐러셀·모달 등 세부 요소를 단계적 고도화',
        },
        {
          area: '03 · 인터랙티브 검증',
          role: 'Aside · DevTools MCP · 직접 검수',
          stack: 'GitHub Pages / Cloudflare Pages · Antigravity',
          summary: '실동작 프로토타입 즉시 배포 후 AI에게 1차 사용성 검증을 위임하되, 항목별 Ask로 보고받아 추천안에 휘둘리지 않고 직접 검수',
        },
        {
          area: '04–05 · 안정화 & 모바일 PWA',
          role: 'TDD · Dual CI · Orca · PWA',
          stack: 'Vitest · ESLint · PostgreSQL 17 · Cloudflare Workers',
          summary: '마일스톤 단위 Red→Green TDD 이식 후, 외부에서 Orca 모바일 앱으로 지시하고 PWA 실기기 도그푸딩·에뮬레이터 E2E 반복',
        },
      ],
      flowTitle: '기획부터 모바일 앱 마이그레이션까지 5단계 실행 루프',
      flowSteps: [
        { label: '01 · 기획 정립', text: 'Gemini(Neon High)에서 JTBD·HMW·SCAMPER로 발산하고 공감 가능한 핵심 기능만 직접 검수해 초기 기획 문서 산출' },
        { label: '02 · 설계 조율', text: 'Claude(Bottom-up UX 역추론)와 Codex Astra(Top-down 테마→세부 컴포넌트)를 중간에서 조율해 31개 화면 SSOT 확보' },
        { label: '03 · 프로토타입 검증', text: 'Cloudflare Pages 즉시 배포 → Aside/chrome-devtools-mcp 1차 사용성 리포트 수신 → 항목별 직접 최종 검수' },
        { label: '04 · TDD · Dual CI', text: 'M1~M4 마일스톤 분해 후 Red→Green TDD·Lint·Git Hook 및 Node 22 + PostgreSQL 17 Dual CI로 코드베이스 이식' },
        { label: '05 · PWA & Orca', text: 'PWA(standalone)로 모바일 도그푸딩·시장 검증 + Orca 모바일 지시/에뮬레이터 E2E → 검증된 앱만 네이티브 마이그레이션' },
      ],
    },
    video: {
      mp4: '/videos/bulkuk-workflow-demo.mp4',
      poster: '/images/bulkuk/01-wireframe-ux-ui.png',
      caption: 'Cloudflare Pages 라이브 시연(21.5초) — 역할별 시나리오 와이어프레임 보드 → 데스크톱 인터랙티브 목업 → 모바일 PWA(390px) 뷰 전환 및 탭 이동',
    },
    gallery: [
      {
        src: '/images/bulkuk/01-wireframe-ux-ui.png',
        caption: 'Stage 1–2 · 기획 개념 정립 및 Bottom-up UX(Claude) × Top-down UI(Codex Astra) 조율 — 사장·매니저·크루 역할별 시나리오 와이어프레임 보드',
      },
      {
        src: '/images/bulkuk/02-interactive-prototype.png',
        caption: 'Stage 3 · Cloudflare Pages 즉시 배포 — 데스크톱(1280px) × 모바일 PWA(390px) 인터랙티브 프로토타입 & AI 1차 사용성 검증 후 직접 검수',
      },
      {
        src: '/images/bulkuk/03-tdd-and-ci-guardrails.png',
        caption: 'Stage 4 · 실제 bulkuk Red→Green TDD 커밋 로그(GPS 설정·휴게 보정·직원 이름 RPC·DB 트리거)와 Frontend + PostgreSQL 17 Dual CI 가드레일',
      },
      {
        src: '/images/bulkuk/04-pwa-mobile-dogfooding.png',
        caption: 'Stage 5 · Cloudflare Workers에 배포된 M1 모바일 PWA(테스트 계정 QA 화면 4종) 및 Orca 모바일 앱 · 에뮬레이터 E2E 검증 루프',
      },
    ],
    problems: [
      {
        tag: '기획 · UX/UI 조율',
        title: 'AI에게 디자인을 통째로 맡길 때 생기는 엇박자 → Bottom-up UX × Top-down UI 2단계 조율',
        problem: '기능 설계 없이 레퍼런스만 던지면 도메인 흐름이 무너지고, 반대로 한 번에 전체 화면과 세부 컴포넌트(히어로·캐러셀·모달)까지 맡기면 완성도가 급격히 떨어집니다.',
        solution:
          '<strong>Claude</strong>로 핵심 기능에서 화면 동작을 역추론하는 <strong>Bottom-up UX 설계</strong>를 유연하게 잡아둔 뒤, <strong>Codex(Astra)</strong>에 Pinterest 레퍼런스를 넘겨 <strong>Top-down으로 전체 테마를 먼저 정렬</strong>하고 세부 컴포넌트를 따로 떼어 고도화했습니다. 결과물로 역할별 시나리오 와이어프레임 보드와 31개 화면 명세를 확보했습니다.',
      },
      {
        tag: '사용성 검증 · Human-in-the-Loop',
        title: '정적 시안 검증의 한계와 AI 추천 편향 → 즉시 배포 프로토타입 + 항목별 직접 검수',
        problem: '정적 이미지 목업만으로는 실제 클릭·전환 시 느껴지는 마찰을 잡기 어렵고, AI 검증 리포트의 추천안을 그대로 수용하면 제품 고유의 의도가 흐려집니다.',
        solution:
          '목업을 <strong>GitHub Pages / Cloudflare Pages</strong>에 즉시 배포해 인터랙티브 프로토타입으로 전환하고, <strong>Aside(Claude·Codex) · chrome-devtools-mcp(Antigravity)</strong>에 1차 사용성 검증을 위임했습니다. 보고받은 이슈는 하나씩 질문(Ask)하게 하되 <strong>추천안에 휘둘리지 않고 직접 최종 검수</strong>하는 원칙을 유지했습니다.',
      },
      {
        tag: '품질 · 가드레일',
        title: '빠른 AI 구현 속도에 따른 회귀 버그 위험 → 마일스톤 분해 + Red→Green TDD & Dual CI',
        problem: '프로토타입을 실제 코드베이스로 옮길 때 AI가 기존 정책(근태 보정·권한 경계·DB 열 보호)을 깨뜨리는 회귀 버그가 발생하기 쉽습니다.',
        solution:
          '기능을 <strong>M1~M4 마일스톤</strong> 단위로 쪼개 문제 재현 테스트(<code>test(...)</code>)를 먼저 커밋한 뒤 구현(<code>fix/feat(...)</code>)하는 <strong>TDD 루프</strong>를 적용했습니다. <code>ci.yml</code>에서 <strong>Node 22(Typecheck·ESLint·Vitest·Build)</strong>와 <strong>PostgreSQL 17(마이그레이션·RPC/RLS 회귀 테스트)</strong>을 Dual CI로 강제해 안정성을 확보했습니다.',
      },
      {
        tag: '모바일 배포 · 도그푸딩',
        title: '스토어 심사·네이티브 빌드의 무거운 검증 사이클 → PWA-First + Orca 외부 개발 루프',
        problem: '웹은 가벼운 CI/CD 배포로 외부에서도 바로 도그푸딩이 가능하지만, 모바일 앱은 처음부터 네이티브로 구축하면 초기 시장 검증과 반복 수정 비용이 크게 늘어납니다.',
        solution:
          '<code>manifest.json</code>(<code>standalone</code>) 기반 <strong>PWA</strong>로 먼저 모바일 완성도를 높이고 시장 테스트를 진행했습니다. 이동 중에는 <strong>Orca 모바일 앱</strong>으로 지시하고 실기기 PWA에서 직접 도그푸딩하며, 반복 테스트는 <strong>Orca 에뮬레이터 E2E</strong>에 위임해 검증이 완료된 앱만 네이티브·크로스플랫폼으로 마이그레이션하는 전략을 정립했습니다.',
      },
      {
        tag: '릴리스 · 실제 매장 인계',
        title: '개발자가 상주하지 않는 매장에 넘기기 → E2E·자동 리뷰로 릴리스를 지키고, 현장 검증은 prod 첫 주 운영으로',
        problem: '실제 매장 사장님께 넘기는 제품이라 개발자가 매장에 가서 실기기 검증과 계정 이관을 직접 챙기기 어렵습니다. 테스트 환경에서 현장 검증을 하려면 사장님 계정을 테스트 환경에 연결하고 시험용 기록까지 만들어야 했습니다.',
        solution:
          '릴리스 전에는 역할별 <strong>E2E 시나리오 95건</strong>을 웹에서 돌려 90건 통과를 확인하고, 핵심·기기별 항목은 <strong>iOS·Android 에뮬레이터</strong>에서도 확인했습니다. 인계 준비 단계부터는 <strong>CodeRabbit 자동 리뷰</strong>를 도입해 PR마다 지적을 코드로 확인한 뒤 반영했습니다. 매장 현장 검증은 <strong>ADR</strong>로 결정해 인계 후 <code>prod</code> 첫 주 실제 운영으로 대신하고, 인계 절차는 <strong>AI 에이전트가 단계별로 안내하되 원격 실행·비밀값 접근은 하지 않는 런북</strong>과 사장님용 휴대폰 안내 페이지로 정리했습니다.',
      },
    ],
    rationale: [
      { tech: 'Gemini (Neon High) 기획', reason: 'JTBD·HMW·SCAMPER 기반 발산과 법규 검토·긴 세션 맥락 유지에 강점. 공감 가능한 핵심 기능만 직접 선별해 후반부 수정 비용을 원천 절감.' },
      { tech: 'Claude × Codex (Astra)', reason: 'UX 논리 역추론(Bottom-up)은 Claude에, 레퍼런스 기반 테마·컴포넌트 시각 완성도(Top-down)는 Codex Astra에 분리 위임해 각 모델 강점을 극대화.' },
      { tech: 'Cloudflare Workers + Supabase', reason: '초기 검증 단계에서 빠른 배포와 DB/Auth/Storage 통합에 유리. 단, 아키텍처 마이그레이션 비용을 고려해 ADR과 2단계 환경(<code>dev</code>/<code>prod</code>)으로 경계를 명확히 설계.' },
      { tech: 'PWA-First → 검증 후 마이그레이션', reason: 'PWA로 웹 수준의 배포·도그푸딩 속도를 모바일에 적용해 시장 검증을 끝낸 뒤 이관. Python→Rust 포팅처럼 스펙과 검증 루프가 탄탄하면 AI 시대 마이그레이션 비용은 충분히 통제 가능.' },
    ],
    stack: ['Gemini (Neon High)', 'Claude', 'Codex (Astra)', 'Antigravity', 'Aside', 'Orca', 'chrome-devtools-mcp', 'Next.js', 'TypeScript', 'Supabase', 'PostgreSQL 17', 'Cloudflare Workers', 'Cloudflare Pages', 'PWA', 'Vitest', 'ESLint', 'GitHub Actions', 'CodeRabbit'],
  },
  'hakku': {
    badge: 'SSAFY 최우수상 · 서울 17반 1등',
    type: '팀 프로젝트 (페어프로그래밍)',
    period: '2026.05 — 2026.06',
    tagline:
      'SSAFY 1학기 관통 프로젝트 최우수상(서울 17반 1등) 수상작. 6개 폴리글랏 마이크로서비스 커머스·커뮤니티 플랫폼에서 결제 서버의 신뢰성 아키텍처를 설계·구현하고, 스토리지 서비스 분리 보안 설계와 AI 챗봇 0→1 구축을 주도했습니다.',
    stackMini: 'Spring Boot 4 · Kafka · 토스페이먼츠 · Go · FastAPI',
    metrics: [
      { val: '최우수상', lab: 'SSAFY 1학기 관통 · 서울 17반 1등' },
      { val: '6대 방어', lab: 'Intent-first · Outbox · HMAC · 락' },
      { val: '22+', lab: '결제 도메인 TDD 테스트' },
    ],
    links: [
      { label: '결제 서버 코드 보기', url: 'https://github.com/k-haechan/hakku/tree/main/payment-server' },
      { label: '서비스 화면 보기', url: '#sec-media' },
      { label: '원본 팀 저장소', url: 'https://github.com/hakku-ssafy/hakku' },
    ],
    overview:
      '<strong>삼성청년SW·AI아카데미(SSAFY) 1학기 관통 프로젝트 경진대회 최우수상(서울 17반 1등)</strong> 수상작입니다. AI 퍼스널컬러 진단을 기반으로 꾸미기 아이템을 개인화 추천하는 커머스·커뮤니티 플랫폼으로, Nginx 뒤에 6개 애플리케이션 서비스가 독립 실행되는 <strong>폴리글랏 마이크로서비스</strong> 구조입니다.<br><br>저는 팀원과 <strong>페어프로그래밍 기반 AI 협업</strong>으로 역할을 나눠 <strong>백엔드 아키텍처 리뷰·고도화 방향 제시·보안 취약점 점검</strong>을 맡았습니다. "이 구조에서는 어떤 실패와 공격이 가능한가, 어떻게 막을 것인가"를 짚고 개선 방향을 프롬프트로 구체화해 구현을 이끌었으며(코드 곳곳의 <code>M-*</code> 주석), 결제 서버 구현·스토리지 보안 설계·AI 챗봇 초기 구축·GitHub 협업 표준화를 주도했습니다.',
    highlights: {
      title: '주도 영역 및 아키텍처 흐름',
      roles: [
        { area: '결제 서버 (payment-server)', role: '설계 · 구현', stack: 'Spring Boot 4 · Java 17 · Kafka · Flyway', summary: '토스페이먼츠 연동 + 6대 결제 신뢰성 설계(Intent-first·Outbox·낙관적 락·HMAC·레이트리밋) 및 RED→GREEN TDD' },
        { area: '스토리지 보안 (storage-server)', role: '아키텍처 방향 · 보안 설계', stack: 'Go (표준 라이브러리) · JWT(HS256)', summary: 'I/O 특성 기반 Go 네이티브 분리 판단 + 서비스 분리 시 노출되는 민감 이미지 접근을 소유자 JWT·fail-fast로 차단' },
        { area: 'AI 챗봇 (chatbot-server)', role: '초기 구축 (0→1)', stack: 'FastAPI · OpenAI · Vue 3 · Nginx', summary: 'FastAPI 스캐폴드·pytest·ChatFab/ChatWindow UI·Nginx /chat/ SSE 라우팅 구축 (이슈 #1)' },
        { area: '협업 인프라 (.github/)', role: '팀 표준 수립', stack: 'GitHub', summary: '기능 요청·버그 리포트·리팩터 이슈 템플릿 및 Pull Request 템플릿 표준화' },
      ],
      flowTitle: '토스 결제위젯 흐름 (prepare → confirm) 및 Outbox 발행',
      flowSteps: [
        { label: '01 · prepare', text: '서버 기준 금액으로 PENDING 의도 선커밋 + 서버 생성 orderId(멱등키) 발급' },
        { label: '02 · 위젯 승인', text: '프론트 결제위젯 → 토스페이먼츠 승인 요청 → successUrl(paymentKey, orderId) 수신' },
        { label: '03 · confirm 검증', text: '소유자·저장금액 일치 검증(위변조 차단) 후 트랜잭션 밖에서 토스 승인 API 호출' },
        { label: '04 · 확정 + Outbox', text: 'APPROVED/FAILED 확정과 Outbox 이벤트를 단일 트랜잭션 기록 → 릴레이가 Kafka(acks=all) 발행' },
      ],
    },
    gallery: [
      { src: '/images/hakku/01-home.png', caption: '학꾸 홈 — 히어로 캐러셀 · 퍼스널컬러 진단 진입 · 상품/커뮤니티 밴드' },
      { src: '/images/hakku/02-product-detail.png', caption: '상품 상세 — 옵션 선택 후 결제 서버(토스페이먼츠) 흐름 진입' },
      { src: '/images/hakku/03-products.png', caption: '상품 목록 — 퍼스널컬러 기반 개인화 추천 커머스 화면' },
    ],
    problems: [
      {
        tag: '신뢰성 · 멱등성',
        title: '이중 결제 · 커밋 실패 갭 → Intent-first 선커밋 + 트랜잭션 밖 PG 호출',
        problem: '결제 버튼 중복 클릭 시 이중 결제, PG 과금 성공 직후 DB 커밋 실패 시 "돈은 빠졌는데 주문은 없는" 갭이 발생할 수 있습니다.',
        solution:
          '<code>idempotency_key</code>(토스 흐름에서는 서버 생성 <code>orderId</code>)에 UNIQUE 제약을 걸어 <strong>과금 전 PENDING 의도를 선커밋</strong>(Intent-first)하고, 동시 요청의 레이스 패자는 승자 결제를 재조회(같은 키·다른 금액은 <code>409</code> 거부). PG API는 DB 커넥션 점유를 막기 위해 <strong>트랜잭션 밖</strong>에서 호출하고, 실패·타임아웃 시 롤백하지 않고 PENDING을 유지해 웹훅·정산이 최종 상태를 확정하도록 <strong>커밋-실패 갭</strong>을 봉합했습니다.',
      },
      {
        tag: '신뢰성 · 동시성',
        title: '동기 정산 vs 웹훅 충돌 · 이벤트 유실 → @Version 낙관적 락 + 트랜잭셔널 Outbox',
        problem: '동기 응답과 PG 웹훅이 같은 결제를 동시에 정산하면 경합이 발생하고, DB 커밋과 메시지 발행 사이에서 결제 완료 이벤트가 유실될 수 있습니다.',
        solution:
          '<code>@Version</code> 낙관적 락으로 동시 정산 충돌 시 1회 재조회해 이미 종료 상태면 <strong>멱등 no-op</strong>으로 확정 결과를 반환합니다. 또한 상태 변경과 발행할 이벤트를 <strong>단일 트랜잭션</strong>으로 Outbox에 기록하고, 릴레이 워커가 폴링해 Kafka로 발행(<code>acks=all</code>·멱등 producer). 브로커 ack 확인 후에만 SENT 전이(at-least-once)하며 반복 실패 메시지는 <strong>DEAD로 격리(poison isolation)</strong>해 후속 이벤트 막힘을 방지했습니다.',
      },
      {
        tag: '보안 · 결제 보호',
        title: '위조 웹훅 · 금액 위변조 · 남용 → HMAC-SHA256 상수시간 검증 + Token Bucket 레이트리밋',
        problem: '위조된 PG 웹훅으로 결제가 무단 확정되거나, 클라이언트가 confirm 금액을 조작하거나, 결제 API에 과도한 요청이 몰릴 위험이 있습니다.',
        solution:
          'raw 본문의 <strong>HMAC-SHA256</strong>을 공유 비밀키로 계산해 헤더값과 <strong>상수시간 비교</strong>(타이밍 공격 방지)하고, 32바이트 미만의 약한 키는 부팅 시 fail-fast로 차단. confirm 단계에서 저장 금액과 토스 반환 금액을 대조해 위변조를 막고, <strong>Token Bucket 레이트리밋 필터 + Spring Security JWT</strong>로 엔드포인트를 보호했습니다.',
      },
      {
        tag: '아키텍처 · 보안',
        title: '스토리지 서버 분리 시 접근 제어 노출 → Go 네이티브 + 소유자 JWT · fail-fast (M-7)',
        problem: '이미지 I/O를 별도 서비스로 분리하면 기존 모놀리스 내부의 접근 제어가 네트워크 경계 밖으로 노출되어, 퍼스널컬러 진단 결과 이미지가 URL만으로 유출될 수 있습니다.',
        solution:
          '바이트 전달 위주 I/O 특성에 맞춰 <strong>Go 표준 라이브러리 네이티브 서버</strong> 분리 방향을 제시(팀이 Spring 대조군과 벤치마크로 검증). result 이미지는 <strong>유효한 Bearer JWT(HS256) + 업로더 본인 소유자 검증</strong>을 강제하고, 시크릿 공유 환경에서 리프레시 토큰(<code>type=refresh</code>)의 오용을 차단했으며, <code>JWT_SECRET</code> 누락 시 무인증 공개를 막기 위해 <strong>기동을 중단(fail-fast)</strong>하도록 설계했습니다.',
      },
    ],
    rationale: [
      { tech: '트랜잭셔널 Outbox + Kafka', reason: '결제 상태와 이벤트를 한 트랜잭션으로 <strong>원자적 기록</strong> → 릴레이가 at-least-once로 발행하고 소비자가 멱등 처리해 유실·중복을 모두 방어. poison 메시지는 DEAD로 격리.' },
      { tech: 'Intent-first + @Version 락', reason: 'PG 호출 전 의도를 선커밋해 이중 결제를 구조적으로 차단하고, 동기/웹훅 동시 정산 충돌은 <code>@Version</code> 낙관적 락 + 1회 재시도로 <strong>멱등 no-op</strong> 확정.' },
      { tech: '서버 생성 orderId = 멱등키', reason: '토스 <code>prepare</code>에서 서버가 발급한 <code>orderId</code>를 멱등키로 그대로 사용해 클라이언트 멱등키 충돌과 이중 INSERT 레이스를 구조적으로 제거.' },
      { tech: 'Go 네이티브 (스토리지)', reason: '이미지 바이트 스트리밍은 CPU보다 I/O 중심 → JVM보다 가벼운 <strong>Go 표준 라이브러리</strong>가 적합하며 팀 벤치마크로 검증.' },
      { tech: 'TDD (RED → GREEN)', reason: '도메인 상태·멱등 동시성·Outbox 릴레이·웹훅 서명·JWT·레이트리밋 등 20여 종 테스트 클래스를 RED→GREEN 순서로 커밋해 결제 신뢰성 회귀를 방지.' },
    ],
    stack: ['Java 17', 'Spring Boot 4.0', 'Spring Security', 'Spring Data JPA', 'Kafka (KRaft)', 'Flyway', 'JJWT', '토스페이먼츠', 'PostgreSQL 16', 'Redis 7', 'Go', 'FastAPI', 'OpenAI', 'Vue 3', 'Docker Compose', 'Nginx'],
  },
  'ssafy': {
    badge: '실사용자 20명 · PR 리뷰 195건',
    type: '1인 백엔드 · 스터디 리딩',
    period: '2026.02 — 2026.03',
    tagline:
      'SSAFY 스터디원 20명이 실사용하는 학습 플랫폼 백엔드와 3단계 하이브리드 스터디 운영(YouTube 직접 강의 5편 · Issue 과제 103건 · PR 코드리뷰 195건). Groq Llama 3.3-70B AI 퀴즈, SSE 실시간 알림, Blue/Green 무중단 배포까지 직접 구축·운영했습니다.',
    stackMini: 'Spring Boot 4.0 · Groq · SSE · Blue/Green · AWS SSM',
    metrics: [
      { val: '20명', lab: '플랫폼 사용자' },
    ],
    links: [
      { label: '백엔드 코드 보기', url: 'https://github.com/k-haechan/study_backend' },
      { label: '서비스 화면 보기', url: '#sec-media' },
      { label: 'YouTube 강의 채널', url: 'https://www.youtube.com/@%EC%84%9C%EC%9A%B8_17%EB%B0%98_%EA%B9%80%ED%95%B4%EC%B0%AC' },
      { label: 'Study Org', url: 'https://github.com/SSAFY-SPRING-STUDY' },
    ],
    overview:
      'SSAFY Spring 백엔드 스터디원 <strong>20명이 실제로 사용하는 학습 플랫폼</strong>의 백엔드를 단독 설계·구현·운영했습니다. 단순 콘텐츠 게시판에 그치지 않고 <strong>Groq(Llama 3.3-70B) 기반 AI 퀴즈 자동 생성·채점</strong>, <strong>Spring 이벤트 기반 SSE 실시간 알림</strong>, <strong>GitHub Actions + AWS SSM + Nginx Blue/Green 무중단 배포</strong>까지 프로덕션 수준으로 구축했습니다.<br><br>플랫폼 개발과 병행해 <strong>① 직접 촬영한 강의와 복습 퀴즈 → ② GitHub 과제와 PR 코드 리뷰 → ③ 오프라인 실습·Q&amp;A</strong>로 이어지는 3단계 하이브리드 스터디 운영 모델을 리딩했습니다.',
    highlights: {
      title: '3단계 하이브리드 스터디 운영 & 무중단 배포 아키텍처',
      statsStrip: [
        { val: '21개', lab: '스터디원 개별 레포 (20명 + 리더 1명)' },
        { val: '103건', lab: 'Day 1~5 표준 Issue 과제 발행' },
        { val: '107건', lab: '과제 제출 Pull Request' },
        { val: '195건', lab: 'PR 코드리뷰 (인라인 코멘트 181건)' },
      ],
      lectures: [
        { no: '01', title: '백엔드 기초 / 인터넷과 웹의 이해 1', duration: '23:32', url: 'https://www.youtube.com/watch?v=Z1hg8EuXi8k' },
        { no: '02', title: '백엔드 기초 / 인터넷과 웹의 이해 2', duration: '15:44', url: 'https://www.youtube.com/watch?v=aAbP12QoTzw' },
        { no: '03', title: '백엔드 기초 / 웹 서버와 웹 어플리케이션 서버 1', duration: '13:54', url: 'https://www.youtube.com/watch?v=SCwvkXX8ZEo' },
        { no: '04', title: '백엔드 기초 / 웹 서버와 웹 어플리케이션 서버 2', duration: '14:52', url: 'https://www.youtube.com/watch?v=ANCwNlhHfr8' },
        { no: '05', title: '과제 1 실습영상 (Spring Boot 기초)', duration: '28:20', url: 'https://www.youtube.com/watch?v=VUPNUoiCIG0' },
      ],
      reviewPoints: [
        { topic: '보안 · 예외 설계', detail: '로그인 실패 시 계정 열거 방지를 위해 404 대신 401 Unauthorized 반환 유도, 세션 만료·탈취 시나리오 점검' },
        { topic: '레이어 책임 · RESTful', detail: '로그인 검증의 Service 계층 배치 기준, PUT /posts/{id} RESTful 의미와 세션 기반 작성자 주입' },
        { topic: '자료구조 · DB 인덱스', detail: 'Repository 조회 방식별 시간복잡도 비교 및 MySQL B-Tree 인덱스 구조 학습 유도' },
        { topic: '객체지향 · 컨벤션', detail: 'Entity ID Setter 금지(불변성), 방어적 복사, Java record DTO + fromEntity 정적 팩토리 메서드' },
        { topic: 'JPA · 트랜잭션', detail: '@RequiredArgsConstructor 생성자 주입, JpaRepository의 @Repository 생략 이유, @Transactional(readOnly = true) 분리' },
      ],
      flowTitle: 'CI/CD & EC2 Nginx Blue/Green 무중단 배포 파이프라인',
      flowSteps: [
        { label: '01 · CI (main push)', text: 'Gradle 테스트(H2) → Docker 이미지 빌드 → GHCR(:sha + :latest) 자동 푸시' },
        { label: '02 · CD (Release)', text: 'GitHub Release 발행 시 AWS OIDC AssumeRole → AWS SSM으로 EC2 deploy.sh 원격 실행' },
        { label: '03 · Standby 기동', text: '비활성 컨테이너(app-blue :8081 ↔ app-green :8082) 기동 후 /actuator/health 헬스체크 통과 검증' },
        { label: '04 · 무중단 전환', text: 'Nginx upstream.conf 자동 교체 및 nginx -s reload 실행 → 기존 컨테이너 안전 종료' },
      ],
    },
    gallery: [
      { src: '/images/ssafy/service-curriculum.png', caption: '스터디 & 커리큘럼 — 주차별 커리큘럼과 마크다운 강의 목록' },
      { src: '/images/ssafy/service-post.png', caption: '강의 포스트 — 마크다운 본문 · 코드 블록 · AI 퀴즈 진입' },
      { src: '/images/ssafy/service-quiz.png', caption: 'AI 퀴즈 — Groq(Llama 3.3-70B) 기반 포스트 자동 생성 객관식 퀴즈 및 자동 채점' },
      { src: '/images/ssafy/service-notifications.png', caption: '실시간 알림 (SSE) — 새 공지·강의·퀴즈 생성 시 헤더 실시간 수신' },
      { src: '/images/ssafy/study-youtube-lectures.png', caption: 'YouTube 온라인 강의 채널 — 직접 제작·업로드한 백엔드 기초 & 실습 강의 5편' },
      {
        src: '/images/ssafy/study-pr-review-architecture.png',
        caption: 'PR 인라인 코드리뷰 사례 — 레이어 책임 · RESTful 설계 · 상태코드 피드백 루프',
        fullSize: { width: 1182, height: 1501 },
      },
    ],
    problems: [
      {
        tag: 'AI 자동화 · 생산성',
        title: '퀴즈 수작업 출제 부담 → Groq(Llama 3.3-70B) 기반 자동 생성·채점 파이프라인',
        problem: '학습 포스트마다 운영자가 직접 퀴즈를 만들고 채점하면 스터디 운영 공수가 크게 늘어납니다.',
        solution:
          '<code>GroqClient</code>로 <strong>Llama 3.3-70B</strong>를 호출해 마크다운 포스트 본문을 구조화된 객관식 퀴즈로 자동 변환. <code>Quiz / QuizQuestion / QuizOption / QuizAttempt</code>로 정규화하고, 제출 시 <strong>서버 자동 채점</strong>과 최근 시도 이력 조회를 제공해 LLM을 "콘텐츠 → 구조화 학습 데이터" 파이프라인으로 활용했습니다.',
      },
      {
        tag: '비용 · 정합성',
        title: 'S3 고아 이미지 누적 → ImageStatus 상태 추적 + 정리 스케줄러',
        problem: 'Presigned URL로 선업로드했지만 포스트 작성 취소 등으로 연결되지 않은 이미지가 S3에 남아 스토리지 비용과 정합성 문제가 발생했습니다.',
        solution:
          '<code>ImageStatus</code>로 이미지 생명주기(임시/확정)를 추적하고, <code>ImageCleanupScheduler</code>가 미연결 고아 이미지를 주기적으로 자동 정리하도록 구현했습니다.',
      },
      {
        tag: '결합도 · 실시간',
        title: '알림 로직 도메인 강결합 → Spring 이벤트 기반 비동기 SSE 구조',
        problem: '공지·강의·퀴즈 생성 로직에 알림 전송이 직접 결합되면 장애 전파와 유지보수 비용이 커집니다.',
        solution:
          '<code>NotificationCreatedEvent → NotificationEventListener → NotificationPushService</code>의 <strong>Spring ApplicationEvent 기반 비동기 파이프라인</strong>으로 생성과 전송을 디커플링하고, <code>EmitterRepository</code>로 SSE 연결과 읽음 처리를 분리 관리했습니다.',
      },
      {
        tag: '인프라 · 무중단',
        title: '운영 중 배포 다운타임 · SSH 노출 위험 → AWS SSM(OIDC) + Blue/Green 배포',
        problem: '스터디원들이 상시 접속하는 환경에서 단일 컨테이너 재시작 배포는 서비스 중단을 유발하며, GitHub Actions에서 SSH 키를 직접 관리하는 것도 보안 부담이 큽니다.',
        solution:
          'GitHub OIDC + <strong>AWS SSM</strong>으로 SSH 포트 개방 없이 배포 스크립트를 트리거하고, EC2 내 <strong>Nginx upstream 동적 전환(app-blue :8081 ↔ app-green :8082)</strong>과 <code>/actuator/health</code> 사전 검증을 적용해 무중단 배포를 구축했습니다.',
      },
    ],
    rationale: [
      { tech: 'Groq (Llama 3.3-70B)', reason: '빠른 추론 속도의 LLM API로 <strong>실시간에 가까운 퀴즈 생성 UX</strong>를 확보하고 JSON 구조화 출력을 정규화 테이블에 저장.' },
      { tech: 'SSE + ApplicationEvent', reason: '알림은 서버→클라이언트 단방향 푸시로 충분하므로 경량 SSE를 채택하고, <code>ApplicationEvent</code>로 도메인 간 결합도를 최소화.' },
      { tech: 'Blue/Green + AWS SSM', reason: 'EC2 단일 인스턴스 환경에서도 <strong>컨테이너 교대 기동 + Nginx reload</strong>로 다운타임을 제거하고, OIDC·SSM으로 정적 키·SSH 노출을 차단.' },
      { tech: 'Cookie JWT + 역할 분리', reason: 'Cookie 기반 Access/Refresh 토큰 + Redis 관리, <code>ROLE_USER / ROLE_ADMIN</code> 분리, <code>GlobalExceptionHandler</code> + <code>ApiResponse</code>로 일관된 에러 규격 제공.' },
    ],
    stack: ['Java 21', 'Spring Boot 4.0.3', 'Spring Security', 'JWT (JJWT)', 'MySQL 8.0', 'Redis 7', 'Flyway', 'Groq API (Llama 3.3-70B)', 'AWS S3 · EC2 · RDS · SSM', 'SSE', 'Nginx (Blue/Green)', 'GitHub Actions', 'GHCR', 'Docker', 'SpringDoc'],
  },
  'sns': {
    originalCoverPath: '/images/sns_thumbnail.png',
    badge: 'AWS SDK 오픈소스 기여 #6127',
    type: '1인 풀사이클 프로젝트',
    period: '2025.07 — 2025.09',
    tagline:
      '기획·개발·인프라·배포까지 혼자 책임진 SNS 서비스. 다중 DB(MySQL·MongoDB·Redis), 실시간 채팅(STOMP)·알림(SSE), CloudFront 서명 쿠키 보안 미디어 처리와 AWS SDK 오픈소스 기여(#6127), Terraform AWS+GitHub 통합 IaC까지 담았습니다.',
    stackMini: 'Spring Boot · MySQL · MongoDB · Redis · Terraform · AWS',
    metrics: [],
    heroLinkCount: 3,
    links: [
      { label: 'SNS 서버 코드 보기', url: 'https://github.com/k-haechan/sns1-server' },
      { label: 'Terraform IaC 템플릿', url: 'https://github.com/k-haechan/cicd-template-repo' },
      { label: 'AWS SDK에 CloudFront 서명 쿠키 정책 제약 제보 #6127', url: 'https://github.com/aws/aws-sdk-java-v2/issues/6127' },
    ],
    overview:
      '게시물·댓글·팔로우 같은 기본 소셜 기능에 더해 <strong>실시간 채팅(WebSocket/STOMP)·알림(SSE)</strong>, <strong>보안을 최우선으로 설계한 미디어 파이프라인(S3 Presigned URL + CloudFront 서명 쿠키)</strong>, <strong>AWS와 GitHub을 한 번에 프로비저닝하는 Terraform 통합 IaC</strong>까지 풀사이클로 설계·구축한 1인 프로젝트입니다.<br><br>기능별 브랜치와 PR로 변경 사항을 관리하고, JUnit 5와 Mockito로 단위·통합 테스트를 작성했습니다.',
    highlights: {
      title: '시스템 아키텍처 & Terraform 통합 IaC 구성',
      roles: [
        { area: '다중 데이터베이스 계층', role: '데이터 특성별 분리', stack: 'MySQL · MongoDB · Redis · Flyway', summary: '관계형 정형 데이터(MySQL), 고빈도 비정형 채팅(MongoDB), TTL 인증/블랙리스트(Redis)로 저장소 강점 극대화' },
        { area: '보안 미디어 파이프라인', role: '직접 업로드 · 접근 제어', stack: 'AWS S3 · CloudFront Signed Cookie', summary: '서버 부하 없는 Presigned PUT URL(5분·webp 고정) + CloudFront 서명 쿠키로 비공개 미디어 무단 접근 차단' },
        { area: '실시간 통신 계층', role: '프로토콜 목적별 분리', stack: 'STOMP (WebSocket) · SSE', summary: '양방향 실시간 채팅은 STOMP, 서버→클라이언트 단방향 알림은 SSE로 분리해 불필요한 연결 오버헤드 제거' },
        { area: '통합 인프라 코드 (IaC)', role: 'AWS + GitHub 통합 관리', stack: 'Terraform · GitHub Actions · Docker', summary: 'modules/aws(VPC·EC2·RDS·S3·CloudFront)와 modules/github(Repo·Secrets·Branch Rules)를 코드로 일괄 프로비저닝' },
      ],
    },
    problems: [
      {
        tag: '보안 · 오픈소스',
        title: '비공개 미디어 무단 접근 차단 → CloudFront 서명 쿠키 + AWS SDK 오픈소스 기여(#6127)',
        problem: '업로드된 이미지를 URL만 알면 누구나 열람할 수 없도록 CDN 레벨에서 접근을 통제해야 했습니다.',
        solution:
          'CloudFront <strong>서명 쿠키/URL</strong> 정책을 직접 구현하던 중, AWS SDK for Java v2의 <code>CustomSignerRequest</code>가 <strong>서명 쿠키 정책의 <code>resourceUrlPattern</code>을 지원하지 않는 한계</strong>를 발견해 공식 레포에 이슈를 제보했습니다(<code>aws-sdk-java-v2 #6127</code>, CLOSED). 정보보안암호수학 전공(PKI·서명) 지식이 실무 SDK 한계 발견으로 이어진 사례입니다.',
      },
      {
        tag: '성능 · 보안',
        title: '이미지 업로드 앱 서버 부하 → S3 Presigned PUT URL + 제약 강화',
        problem: '모든 미디어 파일이 Spring 서버를 경유하면 대역폭과 JVM 메모리 부하가 급증합니다.',
        solution:
          '클라이언트가 S3로 직접 업로드하는 <strong>Presigned PUT URL</strong>을 발급하되, 남용 방지를 위해 <strong>유효기간 5분 제한</strong>, <strong>Content-Type <code>image/webp</code> 고정</strong>, 사용자·게시물 ID 기반 키 경로(<code>images/members/{memberId}/posts/{postId}-{idx}</code>)로 구조화했습니다.',
      },
      {
        tag: '운영 · CI/CD',
        title: '배포 헬스체크 비효율 & 인프라 드리프트 → 2초 폴링 개선 + Terraform 통합 IaC',
        problem: '배포 후 서버 기동을 고정 루프 카운트(20회)로 확인해 불필요한 부하와 오탐 실패가 발생했고, AWS·GitHub 수작업 설정은 재현성이 떨어졌습니다.',
        solution:
          '헬스체크를 <strong>2초 간격 폴링</strong>으로 개선해 기동 확인을 안정화하고, 별도 템플릿 레포(<code>cicd-template-repo</code>)에 AWS 리소스와 GitHub Secrets·Branch Rules를 <strong>Terraform 모듈</strong>로 통합 코드화해 재현 가능한 인프라를 구축했습니다.',
      },
    ],
    rationale: [
      { tech: 'MySQL + MongoDB 다중 DB', reason: '채팅은 고빈도 쓰기·비정형·조인 불필요 → 정형 데이터는 MySQL, 채팅 메시지는 MongoDB로 분리해 쓰기 부하를 격리하고 각 저장소의 강점을 극대화.' },
      { tech: 'Redis', reason: 'Refresh Token 블랙리스트(로그아웃 즉시 무효화)와 이메일 인증번호는 <strong>빠른 조회 + TTL 만료</strong>가 핵심이므로 인메모리 저장소가 최적.' },
      { tech: 'STOMP vs SSE 분리', reason: '양방향 통신이 필요한 <strong>채팅은 STOMP(WebSocket)</strong>, 단방향 푸시인 <strong>알림은 SSE</strong>로 나눠 연결 오버헤드 최소화.' },
      { tech: 'Terraform 통합 IaC', reason: 'AWS(VPC·EC2·RDS·S3·CloudFront)뿐 아니라 <strong>GitHub Secrets·브랜치 보호 규칙</strong>까지 코드로 관리해 수작업 드리프트를 원천 차단.' },
      { tech: 'PR #75 · 테스트 습관', reason: '1인 개발에서도 feature/hotfix 브랜치 + <strong>PR 단위 검증</strong> + JUnit5·Mockito 테스트·JaCoCo 커버리지를 유지해 회귀 리스크를 통제.' },
    ],
    stack: ['Java 21', 'Spring Boot 3.5.3', 'Spring Security', 'JWT', 'QueryDSL', 'MySQL', 'MongoDB', 'Redis', 'Flyway', 'AWS S3 · CloudFront · EC2 · RDS', 'STOMP', 'SSE', 'Terraform', 'GitHub Actions', 'Docker', 'JUnit5', 'Mockito', 'JaCoCo'],
  },
  'cotree': {
    badge: '리뷰 조회 P95 500ms 목표 충족',
    type: '팀 프로젝트 (5인)',
    period: '2025.03 — 2025.05',
    tagline:
      '개발자 역량 강화 교육 플랫폼(프로그래머스 데브코스 최종 프로젝트). 회원·인증 도메인 전반을 책임지고, EXPLAIN 분석 기반 3단계 쿼리·인덱스 최적화(복합 인덱스 + 반정규화 COUNT 제거 + QueryDSL DTO 프로젝션)로 리뷰 조회 부하 시험에서 P95 500ms 목표를 충족했습니다.',
    stackMini: 'Spring Boot 3.4 · JWT · OAuth2 · QueryDSL · MySQL · JMeter',
    metrics: [
      { val: '783ms', lab: '개선 전 평균 응답 시간' },
      { val: '500ms', lab: '개선 후 충족한 P95 응답 시간 목표' },
      { val: '0회', lab: 'JWT 인증 필터 매 요청 DB 조회' },
    ],
    links: [
      { label: '담당 코드 보기', url: 'https://github.com/k-haechan/WEB3_4_SsamMuDan_BE' },
      { label: '원본 팀 저장소', url: 'https://github.com/prgrms-web-devcourse-final-project/WEB3_4_SsamMuDan_BE' },
      { label: 'Notion 협업 기록', url: 'https://witty-wedelia-088.notion.site/Cotree-Project-1d873f8767a280f9afb0fbee49d83ed4' },
    ],
    video: {
      youtube: 'gm7or86NtPI',
      caption: '교육 플랫폼 Cotree 팀 발표 영상 — 회원·인증 도메인과 리뷰 조회 성능 최적화를 담당했습니다.',
    },
    overview:
      '강의 콘텐츠(<code>TechTube</code>), 학습 자료(<code>TechBook</code>), 리뷰, 프로젝트 모집, 커뮤니티를 제공하는 개발자 역량 강화 플랫폼에서 <strong>회원·인증 도메인 전반</strong>을 전담했습니다.<br><br>다인원 팀의 PR·이슈 기반 협업으로 도메인 경계를 분리해 개발했으며, JMeter·Prometheus·Grafana 부하 테스트에서 드러난 병목을 <strong>"측정 → EXPLAIN 실행 계획 분석 → 3단계 인덱스·쿼리 최적화 → 재측정"</strong> 사이클로 직접 해결했습니다.',
    highlights: {
      title: '담당 영역 & 리뷰 조회 3단계 성능 개선 흐름',
      roles: [
        { area: '리뷰 조회 성능 최적화', role: '병목 분석 · 인덱스/쿼리 개선', stack: 'MySQL · Flyway · QueryDSL · JMeter · Prometheus · Grafana', summary: '복합 인덱스 설계 + 반정규화 COUNT(*) 제거 + DTO 프로젝션. 개선 전 평균은 783ms, 개선 후 부하 시험에서는 P95 500ms 목표 충족' },
        { area: 'JWT 인증 · 보안', role: '설계 · 구현 · 리팩토링', stack: 'Spring Security · JJWT 0.12.6 · Redis', summary: 'HttpOnly 쿠키 기반 Stateless 인증 + 매 요청 DB 조회 제거(commit #263) + 로그아웃 Refresh Token Redis 블랙리스트' },
        { area: '소셜 로그인 · 이메일 인증', role: '설계 · 구현', stack: 'OAuth 2.0 (Kakao) · Spring Mail(@Async) · Redis', summary: '카카오 OAuth @EntityGraph Fetch Join 최적화 + @Async 비동기 메일 전송 + 이메일·SMS 이중 검증 회원가입' },
      ],
      flowTitle: '리뷰 조회를 바꾼 세 가지 결정',
      flowSteps: [
        { label: '① 복합 인덱스', text: '(tech_education_type_id, item_id, created_at DESC)로 Full Scan + filesort 회피 (V3.1__create_review_index.sql)' },
        { label: '② COUNT(*) 제거', text: 'TechBook/TechTube 누적 반정규화 컬럼(totalRating, totalReviewCount) 재활용으로 페이지네이션 집계 쿼리 제거' },
        { label: '③ DTO 프로젝션', text: 'QueryDSL Projections.constructor로 전체 엔티티 대신 3개 컬럼만 선택 조회해 영속성 컨텍스트 오버헤드 절감' },
      ],
    },
    problems: [
      {
        tag: '성능 · DB',
        title: '리뷰 목록 조회 병목을 찾아 P95 500ms 목표 충족',
        problem: 'JMeter·Prometheus·Grafana 측정 결과 개선 전 평균 응답 시간은 <strong>783ms</strong>였고, 부하 시험에서 P95 목표(500ms)를 충족하지 못했습니다. <code>EXPLAIN</code> 분석 결과 ① <code>techEducation_review</code>의 Full Scan + filesort 및 N+1, ② 페이지네이션마다 실행되는 별도 <code>SELECT COUNT(*)</code>, ③ 평점·리뷰 수만 필요한 시점의 전체 엔티티 로딩이 겹쳐 있었습니다.',
        solution:
          '① 쿼리 패턴(<code>WHERE type=? AND item=? ORDER BY created_at DESC</code>)에 1:1 매칭한 <strong>복합 인덱스</strong>를 적용하고, ② 리뷰 등록 시 누적되는 <code>totalRating / totalReviewCount</code> 반정규화 컬럼으로 <strong><code>COUNT(*)</code> 쿼리를 제거</strong>했으며, ③ <code>TechBookQueryRepository</code>·<code>TechTubeQueryRepository</code>에 <strong>QueryDSL <code>Projections.constructor</code></strong>를 적용해 3개 컬럼만 조회하도록 개선했습니다. 개선 후 부하 시험에서 <strong>P95 500ms 목표를 충족</strong>했습니다.',
        code: `<span class="c-comment">-- V3.1__create_review_index.sql (commit #263, 본인 작성)</span>
<span class="c-key">CREATE INDEX</span> idx_type_item_created_at
    <span class="c-key">ON</span> techEducation_review (
        tech_education_type_id, item_id, created_at <span class="c-key">DESC</span>
    );`,
      },
      {
        tag: '보안 · 성능',
        title: '인증 필터 매 요청 DB 조회 & 로그아웃 보안 공백 → 경량 클레임 인증 + HttpOnly 쿠키 · Redis 블랙리스트',
        problem: '초기 <code>JwtAuthenticationFilter</code>는 매 요청마다 <code>memberRepository.findById()</code>를 호출해 Stateless 이점이 반감되었고, 순수 JWT는 로그아웃 후 만료 전까지 재사용될 위험이 있었습니다.',
        solution:
          '커밋 <code>#263</code>에서 JWT 클레임(<code>mid</code>, <code>sub</code>)만으로 경량 <code>Member</code>를 생성하도록 리팩토링해 <strong>필터 단계 DB 조회를 제거</strong>하고, <code>permitAll</code> 경로는 JWT 검증을 스킵했습니다. 토큰은 XSS 방어를 위해 <strong><code>HttpOnly; Secure; SameSite=None</code> 쿠키</strong>로 발급하며, 로그아웃 시 쿠키 만료와 동시에 Refresh Token(<code>jti</code> UUID 포함)을 남은 유효 기간만큼 Redis(<code>blacklist:&lt;token&gt;</code>)에 등록해 재발급 악용을 차단했습니다.',
      },
      {
        tag: 'UX · 확장성',
        title: '가입 진입장벽 · 소셜 로그인 N+1 · SMTP 블로킹 → 카카오 OAuth(@EntityGraph) + @Async 이중 검증',
        problem: '일반 폼 가입의 이탈 위험, 소셜 로그인 시 <code>OAuth → Member</code> 추가 쿼리, 외부 SMTP 동기 발송으로 인한 가입 API 응답 지연 문제가 있었습니다.',
        solution:
          '<code>OAuth2Response</code> 인터페이스로 공급자를 추상화(<code>KakaoResponse</code>)하고 <code>@EntityGraph(attributePaths = {"member"})</code>로 단일 Fetch Join 조회를 구현(기존 이메일 회원 자동 연결). 이메일 인증은 <code>@Async</code> 비동기로 분리하고 <code>SecureRandom</code> 6자리 코드를 Redis에 3분 TTL(검증 성공 시 10분 연장)로 관리하며, 이메일·SMS 이중 검증 및 <code>DataIntegrityViolationException</code> 캐치로 동시 중복 가입을 방어했습니다. 비로그인 비밀번호 재설정(<code>#237</code>, <code>#263</code>)도 Redis 인증 상태 기반으로 개선했습니다.',
      },
    ],
    rationale: [
      { tech: '복합 인덱스 컬럼 순서', reason: '동등 조건 2개(<code>type_id, item_id</code>)를 선두에, 정렬 컬럼(<code>created_at DESC</code>)을 뒤에 배치해 인덱스 정렬을 그대로 활용하고 filesort·Full Scan을 회피.' },
      { tech: '반정규화 + DTO 프로젝션', reason: '<code>COUNT(*)</code> 추가 쿼리와 불필요한 전체 엔티티 영속화 비용을 동시에 제거해 네트워크·메모리·DB 부하를 절감.' },
      { tech: '클레임 기반 Stateless + Redis 블랙리스트', reason: '필터의 매 요청 DB 조회를 없애 성능을 지키면서도, 로그아웃된 Refresh Token은 남은 TTL만큼 Redis에 등록해 보안 공백을 해소.' },
      { tech: '@Async 이메일 + @EntityGraph', reason: '느린 SMTP I/O는 비동기로 격리해 사용자 응답 속도를 보호하고, 소셜 로그인 연관 조회는 Fetch Join으로 쿼리 수를 최소화.' },
    ],
    stack: ['Java 21', 'Spring Boot 3.4.4', 'Spring Security', 'JJWT 0.12.6', 'OAuth 2.0 (Kakao)', 'Spring Data JPA', 'QueryDSL 5.0', 'MySQL 8.0', 'Redis 7.4', 'Flyway', 'Spring Mail (@Async)', 'JMeter', 'Prometheus', 'Grafana', 'JUnit 5', 'JaCoCo'],
  },
};

export type Project = ProjectSummary & ProjectDetail;

export const PROJECTS: Project[] = PROJECT_SUMMARIES.map((project) => ({ ...project, ...projectDetails[project.id] }));
