import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { DOODLE_STAGES, type DoodleStage } from '../../data/heroDoodle';
import { type DoodleButtonEvents, StageCharacter } from './StageCharacter';
import './hero-doodle.css';

export function HeroDoodle() {
  const root = useRef<HTMLDivElement>(null);
  const pointerType = useRef('');
  const [replayKey, setReplayKey] = useState(0);
  const [hovered, setHovered] = useState<DoodleStage | null>(null);
  const [focused, setFocused] = useState<DoodleStage | null>(null);
  const [tapped, setTapped] = useState<DoodleStage | null>(null);
  const active = hovered ?? focused ?? tapped;
  const activeIndex = active ? DOODLE_STAGES.indexOf(active) : -1;
  const [firstLine, secondLine] = active?.introduction.map((line) => Array.from(line)) ?? [[], []];

  useEffect(() => {
    if (!tapped) return;
    function dismissOnOutsidePress(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setTapped(null);
    }
    document.addEventListener('pointerdown', dismissOnOutsidePress);
    return () => document.removeEventListener('pointerdown', dismissOnOutsidePress);
  }, [tapped]);

  function clearSelection() {
    setHovered(null);
    setFocused(null);
    setTapped(null);
  }

  function selectionEvents(selection: DoodleStage): DoodleButtonEvents {
    return {
      onPointerEnter: (event) => {
        if (event.pointerType === 'mouse' || event.pointerType === 'pen') setHovered(selection);
      },
      onPointerLeave: () => setHovered((current) => current?.id === selection.id ? null : current),
      onFocus: (event) => {
        if (event.currentTarget.matches(':focus-visible')) {
          setHovered(null);
          setFocused(selection);
        }
      },
      onBlur: () => setFocused((current) => current?.id === selection.id ? null : current),
      onClick: (event) => {
        if (event.detail > 0 && pointerType.current === 'mouse') return;
        if (event.detail > 0) setFocused(null);
        setTapped((current) => current?.id === selection.id ? null : selection);
      },
    };
  }

  return (
    <div className="hero-doodle" ref={root} onPointerDownCapture={(event) => { pointerType.current = event.pointerType; }}
      onKeyDown={(event) => { if (event.key === 'Escape') clearSelection(); }}>
      <h1 id="portfolioTitle" className="sr-only">김해찬 포트폴리오 — 만든 서비스와 해결한 문제</h1>
      <p className="sr-only" role="status">{active?.introduction.join(' ')}</p>
      {active && (
        <div className="doodle-speech" data-speaker={active.id} key={active.id} aria-hidden="true"
          style={{ '--speaker-position': `${(activeIndex + 0.5) / DOODLE_STAGES.length * 100}%` } as CSSProperties}>
          <div className="doodle-speech-bubble">
            {[firstLine, secondLine].map((line, lineIndex) => (
              <div className="doodle-speech-line" key={lineIndex}>
                {line.map((letter, index) => (
                  <span key={index} style={{ '--letter-delay': `${(lineIndex * firstLine.length + index) * 42}ms` } as CSSProperties}>{letter}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="doodle-ground" aria-hidden="true" />
      <div className="doodle-lineup" key={replayKey}>
        {DOODLE_STAGES.map((stage, index) => (
          <div className="doodle-slot" key={stage.id} style={{ '--enter-delay': `${stage.enterDelayMs}ms` } as CSSProperties}>
            {index > 0 && <span className="doodle-arrow" aria-hidden="true">→</span>}
            <StageCharacter stage={stage} active={active?.id === stage.id}
              events={selectionEvents(stage)} />
            {stage.id === 'orchestrator' && <div className="doodle-pulse" aria-hidden="true" />}
          </div>
        ))}
      </div>
      <button className="doodle-replay" type="button" aria-label="성장 애니메이션 다시 보기" onClick={() => {
        clearSelection();
        setReplayKey((key) => key + 1);
      }}>↻</button>
    </div>
  );
}
