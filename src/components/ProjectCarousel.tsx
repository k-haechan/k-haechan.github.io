import { type PointerEvent as ReactPointerEvent, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { PROJECT_SUMMARIES } from '../data/projects';

const autoplayDelay = 4800;
const count = PROJECT_SUMMARIES.length;

function wrap(index: number) {
  return (index + count) % count;
}

interface Gesture {
  id: number;
  x: number;
  y: number;
  preview: HTMLElement | null;
}

export function ProjectCarousel() {
  const shell = useRef<HTMLDivElement>(null);
  const gesture = useRef<Gesture | null>(null);
  const suppressClick = useRef(false);
  const [selection, setSelection] = useState({ index: 0, moveFocus: false });
  const [paused, setPaused] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [explicitPlay, setExplicitPlay] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [visible, setVisible] = useState(() => !document.hidden);
  const active = selection.index;
  const previous = wrap(active - 1);
  const next = wrap(active + 1);
  const playing = count > 1 && !paused && (!(hovering || focused) || explicitPlay) && visible && !dragging;

  const show = useCallback((index: number) => {
    const currentSlide = shell.current?.querySelector('[data-position="current"]');
    setSelection({
      index: wrap(index),
      moveFocus: !explicitPlay && Boolean(currentSlide?.contains(document.activeElement)),
    });
  }, [explicitPlay]);

  useLayoutEffect(() => {
    if (selection.moveFocus) {
      shell.current?.querySelector<HTMLElement>('[data-position="current"] a')?.focus({ preventScroll: true });
    }
  }, [selection]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => show(selection.index + 1), autoplayDelay);
    return () => window.clearTimeout(timer);
  }, [playing, selection, show]);

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    function updateMotion(event: MediaQueryListEvent) {
      if (event.matches) setPaused(true);
    }
    function updateVisibility() { setVisible(!document.hidden); }

    motion.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      motion.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    function finishGesture(event: PointerEvent) {
      const start = gesture.current;
      if (start?.id !== event.pointerId) return;
      gesture.current = null;
      setDragging(false);

      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
        suppressClick.current = true;
        show(active + (dx < 0 ? 1 : -1));
      } else if (event.pointerType === 'touch' && start.preview && Math.hypot(dx, dy) < 10) {
        suppressClick.current = true;
        show(start.preview.id === 'carouselPrev' ? previous : next);
      }
    }

    function cancelGesture(event: PointerEvent) {
      if (gesture.current?.id !== event.pointerId) return;
      gesture.current = null;
      setDragging(false);
    }

    window.addEventListener('pointerup', finishGesture);
    window.addEventListener('pointercancel', cancelGesture);
    return () => {
      window.removeEventListener('pointerup', finishGesture);
      window.removeEventListener('pointercancel', cancelGesture);
    };
  }, [active, next, previous, show]);

  function startGesture(event: ReactPointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || !(event.target instanceof Element)) return;
    gesture.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      preview: event.target.closest('.gallery-peek'),
    };
    suppressClick.current = false;
    setDragging(true);
  }

  return (
    <div
      className="gallery-wrap"
      id="projects"
      ref={shell}
      role="region"
      aria-roledescription="캐러셀"
      aria-label="대표 프로젝트"
      onKeyDown={(event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        const index = event.key === 'ArrowRight' ? next : previous;
        if (event.target instanceof Element && event.target.closest('.gallery-selectors')) {
          shell.current?.querySelectorAll<HTMLButtonElement>('.gallery-selectors button')[index]?.focus();
        }
        show(index);
      }}
      onPointerEnter={(event) => {
        setHovering(event.pointerType === 'mouse');
        setExplicitPlay(false);
      }}
      onPointerLeave={() => setHovering(false)}
      onFocus={() => {
        setFocused(true);
        setExplicitPlay(false);
      }}
      onBlur={(event) => setFocused(event.currentTarget.contains(event.relatedTarget))}
    >
      <div className="gallery-tools" role="group" aria-label="프로젝트 탐색">
        <div className="gallery-selectors">
          {PROJECT_SUMMARIES.map((project, index) => (
            <button type="button" key={project.id} aria-controls="carouselSlides"
              aria-current={index === active} onClick={() => show(index)}>{project.selectorLabel}</button>
          ))}
        </div>
        <button type="button" id="carouselToggle" data-paused={paused} aria-label={paused ? '자동 재생 시작' : '자동 재생 일시정지'}
          onClick={() => { setPaused(!paused); setExplicitPlay(paused); }}>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="pause-icon"><path d="M9 5v14m6-14v14" /></svg>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="play-icon"><path d="m8 5 10 7-10 7z" /></svg>
        </button>
      </div>
      <p className="sr-only" aria-live={playing ? 'off' : 'polite'}>{PROJECT_SUMMARIES[active].selectorLabel}</p>
      <div className="gallery-stage" onPointerDown={startGesture} onClickCapture={(event) => {
        if (suppressClick.current && event.detail) {
          event.preventDefault();
          event.stopPropagation();
        }
        suppressClick.current = false;
      }}>
        <div className="gallery-slides" id="carouselSlides">
          {PROJECT_SUMMARIES.map((project, index) => {
            const current = index === active;
            const position = current ? 'current' : index === previous ? 'previous' : index === next ? 'next' : 'away';
            return (
              <article key={project.id} className="gallery-slide" data-project={project.id} data-position={position}
                aria-roledescription="슬라이드" aria-label={`${index + 1} / ${count} · ${project.name}`}
                inert={!current} aria-hidden={!current}>
                <a className="gallery-card" href={`/projects/${project.id}.html`} draggable={false}
                  aria-labelledby={`project-${project.id} headline-${project.id}`}>
                  <div className="gallery-caption">
                    <p className="gallery-credit"><strong id={`project-${project.id}`}>{project.name}</strong><span>{project.story.role}</span></p>
                    <h2 id={`headline-${project.id}`}>{project.story.headline}</h2>
                    <span className="gallery-detail-link">해결 과정 보기 <span aria-hidden="true">→</span></span>
                  </div>
                  <div className="gallery-frame">
                    <img src={project.coverPath} alt={project.story.imageAlt} draggable={false}
                      fetchPriority={index === 0 ? 'high' : undefined} />
                  </div>
                </a>
              </article>
            );
          })}
        </div>
        <button type="button" className="gallery-peek gallery-peek-prev" id="carouselPrev"
          hidden={count < 3} aria-label={`이전 프로젝트: ${PROJECT_SUMMARIES[previous].name}`} onClick={() => show(previous)} />
        <button type="button" className="gallery-peek gallery-peek-next" id="carouselNext"
          hidden={count < 2} aria-label={`다음 프로젝트: ${PROJECT_SUMMARIES[next].name}`} onClick={() => show(next)} />
      </div>
    </div>
  );
}
