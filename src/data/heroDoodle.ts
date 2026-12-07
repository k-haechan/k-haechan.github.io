export type StageId = 'kookmin' | 'devcourse' | 'ssafy' | 'orchestrator';

export interface DoodleStage {
  id: StageId;
  level: string;
  label: string;
  caption: string;
  imageSrc: string;
  alt: string;
  enterDelayMs: number;
}

export const DOODLE_STAGES: DoodleStage[] = [
  {
    id: 'kookmin',
    level: 'Lv.1',
    label: '국민대',
    caption: 'Lv.1 국민대 · CS 기초 & 암호·보안',
    imageSrc: '/assets/hero-doodle/stage-1-kookmin.png',
    alt: '국민대 과잠을 입고 전공서적을 든 1단계 캐릭터',
    enterDelayMs: 0,
  },
  {
    id: 'devcourse',
    level: 'Lv.2',
    label: '데브코스',
    caption: 'Lv.2 데브코스 · Spring · Docker · AWS',
    imageSrc: '/assets/hero-doodle/stage-2-devcourse.png',
    alt: '프로그래머스 데브코스 반팔티를 입고 노트북을 든 2단계 캐릭터',
    enterDelayMs: 350,
  },
  {
    id: 'ssafy',
    level: 'Lv.3',
    label: 'SSAFY',
    caption: 'Lv.3 SSAFY · 분산 아키텍처 & 실전 협업',
    imageSrc: '/assets/hero-doodle/stage-3-ssafy.png',
    alt: 'SSAFY 후드집업과 흰 반팔티를 입은 3단계 캐릭터',
    enterDelayMs: 700,
  },
  {
    id: 'orchestrator',
    level: 'Lv.MAX',
    label: 'AI Orchestrator',
    caption: 'Lv.MAX 현재 · 스펙 기반 멀티 AI 에이전트 지휘',
    imageSrc: '/assets/hero-doodle/stage-4-orchestrator.png',
    alt: '편한 후드집업과 슬리퍼 차림에 아이스 아메리카노를 든 4단계 개발자 캐릭터',
    enterDelayMs: 1050,
  },
];
