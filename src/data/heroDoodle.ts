export type StageId = 'kookmin' | 'devcourse' | 'ssafy' | 'orchestrator';

interface DoodleInterest {
  icon: string;
  label: string;
}

export interface DoodleStage {
  id: StageId;
  label: string;
  introduction: readonly [firstLine: string, secondLine: string];
  interests: [DoodleInterest, DoodleInterest];
  imageSrc: string;
  alt: string;
  enterDelayMs: number;
}

export const DOODLE_STAGES: DoodleStage[] = [
  {
    id: 'kookmin',
    label: '국민대',
    introduction: [
      '정보보안암호수학을 전공했어요.',
      '암호를 코드로 구현하며 보안을 배웠어요.',
    ],
    interests: [
      { icon: 'terminal', label: 'CS 기초' },
      { icon: 'shield-check', label: '암호·보안' },
    ],
    imageSrc: '/assets/hero-doodle/stage-1-kookmin.png',
    alt: '국민대 과잠을 입고 전공서적을 든 1단계 캐릭터',
    enterDelayMs: 0,
  },
  {
    id: 'devcourse',
    label: '데브코스',
    introduction: [
      'Spring 백엔드를 만들고 Terraform으로 AWS 인프라를 구성했어요.',
      'GitHub Actions로 CI/CD를 구축하며 DevOps 역량도 키웠어요.',
    ],
    interests: [
      { icon: 'leaf', label: 'Spring' },
      { icon: 'cloud', label: 'Docker·AWS' },
    ],
    imageSrc: '/assets/hero-doodle/stage-2-devcourse.png',
    alt: '프로그래머스 데브코스 반팔티를 입고 노트북을 든 2단계 캐릭터',
    enterDelayMs: 350,
  },
  {
    id: 'ssafy',
    label: 'SSAFY',
    introduction: [
      'MSA로 확장해 여러 서비스가 함께 동작하도록 설계했어요.',
      '서비스 사이의 신뢰성과 보안을 함께 고민했어요.',
    ],
    interests: [
      { icon: 'network', label: '분산 아키텍처' },
      { icon: 'git-pull-request', label: '실전 협업' },
    ],
    imageSrc: '/assets/hero-doodle/stage-3-ssafy.png',
    alt: 'SSAFY 후드집업과 흰 반팔티를 입은 3단계 캐릭터',
    enterDelayMs: 700,
  },
  {
    id: 'orchestrator',
    label: '현재',
    introduction: [
      'AI 에이전트가 함께 일하는 방식을 설계해요.',
      '작업에 맞는 AI 도구를 연결해 해결 과정을 자동화해요.',
    ],
    interests: [
      { icon: 'list-checks', label: '스펙 기반 설계' },
      { icon: 'workflow', label: 'AI 에이전트 협업' },
    ],
    imageSrc: '/assets/hero-doodle/stage-4-orchestrator.png',
    alt: '편한 후드집업과 슬리퍼 차림에 아이스 아메리카노를 든 4단계 개발자 캐릭터',
    enterDelayMs: 1050,
  },
];
