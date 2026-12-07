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

export interface AiOrb {
  id: string;
  name: string;
  shortLabel: string;
  group: 'reasoning' | 'execution';
  role: string;
  angleDeg: number;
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

export const AI_ORBS: AiOrb[] = [
  { id: 'claude', name: 'Claude', shortLabel: 'CL', group: 'reasoning', role: '아키텍처 설계 · 정밀 리팩토링', angleDeg: 0 },
  { id: 'chatgpt', name: 'ChatGPT', shortLabel: 'GP', group: 'reasoning', role: '문제 분해 · 레퍼런스 검토', angleDeg: 60 },
  { id: 'gemini', name: 'Gemini', shortLabel: 'GM', group: 'reasoning', role: '대용량 컨텍스트 분석 · 기획', angleDeg: 120 },
  { id: 'antigravity', name: 'Antigravity', shortLabel: 'AG', group: 'execution', role: 'IDE 기반 에이전트 구현', angleDeg: 180 },
  { id: 'orca', name: 'Orca', shortLabel: 'OR', group: 'execution', role: '멀티 에이전트 워크플로우 자동화', angleDeg: 240 },
  { id: 'aside', name: 'Aside', shortLabel: 'AS', group: 'execution', role: '보조 에이전트 · 컨텍스트 연동', angleDeg: 300 },
];
