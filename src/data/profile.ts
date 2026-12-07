export const SKILLS: [category: string, items: string[], featured: string[]][] = [
  [
    'AI 활용',
    ['Claude', 'ChatGPT', 'Antigravity', 'Orca', 'Aside', 'Gemini', 'NotebookLM', 'Groq (Llama) API'],
    ['Claude', 'ChatGPT', 'Antigravity', 'Orca', 'Aside', 'Gemini', 'NotebookLM'],
  ],
  ['Language', ['Java 21', 'Python', 'Go', 'C / C++'], ['Java 21']],
  ['Backend', ['Spring Boot', 'Spring Security', 'Spring Data JPA', 'QueryDSL', 'FastAPI'], ['Spring Boot', 'Spring Security']],
  ['Database', ['MySQL', 'PostgreSQL', 'Redis', 'MongoDB', 'H2 (test)', 'Flyway'], ['MySQL', 'Redis']],
  ['Messaging & Realtime', ['Kafka (KRaft)', 'STOMP (WebSocket)', 'SSE'], ['Kafka (KRaft)', 'SSE']],
  ['Infra & Cloud', ['AWS (EC2·S3·RDS·CloudFront·SSM)', 'Docker', 'Nginx', 'Terraform (IaC)'], ['AWS (EC2·S3·RDS·CloudFront·SSM)', 'Terraform (IaC)']],
  ['CI/CD', ['GitHub Actions', 'Blue/Green 무중단 배포', 'OIDC · Secret 관리', '브랜치 보호 규칙'], ['GitHub Actions', 'Blue/Green 무중단 배포']],
  ['Auth & Security', ['JWT (JJWT)', 'OAuth2 (Kakao)', 'HMAC-SHA256', 'BCrypt', 'BouncyCastle (PKI)'], ['JWT (JJWT)', 'BouncyCastle (PKI)']],
  ['Test & Monitoring', ['JUnit5', 'Mockito', 'JaCoCo', 'JMeter', 'Prometheus', 'Grafana', 'k6'], ['JUnit5', 'JMeter']],
  ['Frontend', ['Next.js', 'Vue 3', 'Thymeleaf', 'HTML / CSS'], []],
  ['Docs & Collab', ['SpringDoc / Swagger', 'Git', 'Issue · PR Template', 'Slack', 'Notion'], []],
];

/* ── Current Focus: AI Workflow Control Patterns ── */
export const AX_PATTERNS = [
  {
    step: '01',
    key: 'Intent',
    ko: '의도 정의',
    desc: '무엇을 왜 해결하는지 최종 목표와 성공 기준을 먼저 고정해 AI가 방향을 잃지 않도록 기준점을 세웁니다.',
  },
  {
    step: '02',
    key: 'Context',
    ko: '맥락 구조화',
    desc: '도메인 경계·제약 조건·기존 코드베이스의 사실관계를 선별해 주입함으로써 추측성 출력을 차단합니다.',
  },
  {
    step: '03',
    key: 'ADR',
    ko: '아키텍처 결정 기록',
    desc: '대안과 트레이드오프를 의사결정 기록으로 남겨 AI와 사람 모두가 동일한 설계 원칙 위에서 판단하게 합니다.',
  },
  {
    step: '04',
    key: 'Spec',
    ko: '명세 구체화',
    desc: 'API 계약·상태 전이·예외 경계 조건을 명확한 스펙으로 분리해 모호한 구현 여지를 제거합니다.',
  },
  {
    step: '05',
    key: 'Plan',
    ko: '실행 계획 수립',
    desc: '의존성과 리스크를 기준으로 검증 가능한 단위 작업 순서를 설계해 구현 전 사고 흐름을 점검합니다.',
  },
  {
    step: '06',
    key: 'Backlog',
    ko: '작업 단위 분리',
    desc: '지금 해결할 핵심 병목과 후속 과제를 분리해 컨텍스트 비대화와 범위 이탈(Scope Creep)을 막습니다.',
  },
  {
    step: '07',
    key: 'Guardrail',
    ko: '검증 · 안전장치',
    desc: '테스트·정적 규칙·보안 불변식 등 가드레일로 결과물을 자동 검증해 의도대로 동작함을 보증합니다.',
  },
];
