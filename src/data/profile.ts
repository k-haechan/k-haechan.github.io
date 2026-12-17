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

/* ── 현재 관심사 (프로필 페이지 · 터미널 공용) ── */
export const CURRENT_FOCUS = [
  '요즘은 기획부터 개발, 운영까지 AI를 적극적으로 활용하고 있습니다.',
  '프로젝트에 쓸 마스코트와 샘플 데이터, 홍보 영상도 생성 AI로 만들고, 개인적으로도 이것저것 실험해 봅니다.',
  '여러 모델과 도구를 직접 써 보며 장단점을 익히고, 문제에 맞는 도구를 고를 수 있도록 경험을 쌓고 있습니다.',
];
