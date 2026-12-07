export type StageId = 'kookmin' | 'devcourse' | 'ssafy' | 'orchestrator';

interface DoodleInterest {
  icon: string;
  label: string;
}

export interface DoodleStage {
  id: StageId;
  label: string;
  introduction: string;
  interests: [DoodleInterest, DoodleInterest];
  imageSrc: string;
  alt: string;
  enterDelayMs: number;
}

export const DOODLE_STAGES: DoodleStage[] = [
  {
    id: 'kookmin',
    label: '국민대',
    introduction: 'CS 기초와 암호·보안을 공부했어요.',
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
    introduction: 'Spring 백엔드를 AWS에 배포했어요.',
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
    introduction: '분산 아키텍처를 익히고 코드를 리뷰했어요.',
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
    introduction: '스펙으로 AI 에이전트 협업을 설계해요.',
    interests: [
      { icon: 'list-checks', label: '스펙 기반 설계' },
      { icon: 'workflow', label: 'AI 에이전트 협업' },
    ],
    imageSrc: '/assets/hero-doodle/stage-4-orchestrator.png',
    alt: '편한 후드집업과 슬리퍼 차림에 아이스 아메리카노를 든 4단계 개발자 캐릭터',
    enterDelayMs: 1050,
  },
];
