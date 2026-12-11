import { type ReactNode, type RefObject, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { GalleryImage, Project, ProjectHighlights } from '../data/projectDetails';

interface CaseSectionProps {
  id: string;
  number: number;
  title: string;
  children: ReactNode;
}

export function CaseSection({ id, number, title, children }: CaseSectionProps) {
  return (
    <section className="case-block reveal" id={id}>
      <div className="case-block-head">
        <span className="case-block-num">{String(number).padStart(2, '0')}</span>
        <h2 className="case-block-title">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function ProjectFlow({ flowTitle, flowSteps }: Pick<ProjectHighlights, 'flowTitle' | 'flowSteps'>) {
  if (!flowSteps?.length) return null;

  return (
    <div className="case-flow">
      <p className="case-subhead">{flowTitle}</p>
      <div className="case-flow-steps">
        {flowSteps.map((step) => (
          <div className="case-flow-step" key={step.label}>
            <span className="case-flow-label">{step.label}</span>
            <p className="case-flow-text">{step.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectHighlightContent({ highlights }: { highlights: ProjectHighlights }) {
  return (
    <>
      {highlights.statsStrip && (
        <div className="case-stat-strip">
          {highlights.statsStrip.map((stat) => (
            <div className="case-stat-box" key={stat.lab}>
              <div className="case-stat-val">{stat.val}</div>
              <div className="case-stat-lab">{stat.lab}</div>
            </div>
          ))}
        </div>
      )}
      {highlights.roles && (
        <div className="case-role-grid">
          {highlights.roles.map((role) => (
            <div className="case-role-card" key={role.area}>
              <div className="case-role-top">
                <span className="case-role-area">{role.area}</span>
                <span className="case-role-badge">{role.role}</span>
              </div>
              <p className="case-role-summary">{role.summary}</p>
              <p className="case-role-stack">{role.stack}</p>
            </div>
          ))}
        </div>
      )}
      <ProjectFlow flowTitle={highlights.flowTitle} flowSteps={highlights.flowSteps} />
      {highlights.lectures && (
        <div className="case-lectures">
          <p className="case-subhead">직접 제작 · 업로드한 YouTube 온라인 강의 (5편)</p>
          <div className="case-lecture-list">
            {highlights.lectures.map((lecture) => (
              <a className="case-lecture-item" key={lecture.url} href={lecture.url} target="_blank" rel="noopener">
                <span className="case-lec-no">{lecture.no}</span>
                <span className="case-lec-title">{lecture.title}</span>
                <span className="case-lec-dur">{lecture.duration}</span>
                <span className="case-lec-go">시청 ↗</span>
              </a>
            ))}
          </div>
        </div>
      )}
      {highlights.reviewPoints && (
        <div className="case-reviews">
          <p className="case-subhead">PR 코드리뷰 핵심 피드백 포인트 (195건 · 인라인 181건)</p>
          <div className="m-rationale">
            {highlights.reviewPoints.map((review) => (
              <div className="m-rat-item" key={review.topic}>
                <div className="m-rat-tech">{review.topic}</div>
                <div className="m-rat-reason">{review.detail}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

export function ProjectMedia({ project, onOpen }: { project: Project; onOpen: (image: GalleryImage) => void }) {
  const { video, gallery } = project;

  return (
    <>
      {video && (
        <>
          <div className="m-video">
            {video.mp4 ? (
              <video
                src={video.mp4}
                poster={video.poster}
                controls
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-label={`${project.name} 데모 영상`}
              />
            ) : (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.youtube}?rel=0`}
                title={`${project.name} 발표 영상`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
              />
            )}
          </div>
          {video.caption && <p className="m-video-cap">{video.caption}</p>}
        </>
      )}
      {Boolean(gallery?.length) && (
        <div className="case-gallery">
          {gallery?.map((image, index) => (
            <figure className="case-shot" data-shot-idx={index} key={image.src}>
              <button type="button" className="case-shot-btn" aria-label={`${image.caption} 크게 보기`} onClick={() => onOpen(image)}>
                <img src={image.src} alt={image.caption} loading="lazy" />
                <span className="case-shot-zoom">크게 보기 +</span>
              </button>
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </>
  );
}

export function ScreenshotLightbox({ image, open, onClose }: { image: GalleryImage | null; open: boolean; onClose: () => void }) {
  const backdrop = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (backdrop.current) backdrop.current.scrollTop = 0;
    closeButton.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <div className={`lightbox-backdrop${image?.fullSize ? ' lightbox-backdrop--large' : ''}${open ? ' open' : ''}`}
      id="shotLightbox" ref={backdrop} role="dialog"
      aria-modal="true" aria-label="프로젝트 이미지" aria-hidden={!open} inert={!open}
      onKeyDown={(event) => { if (event.key === 'Escape') onClose(); if (event.key === 'Tab') event.preventDefault(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="lightbox-inner">
        <button type="button" className="lightbox-close" id="lightboxClose" ref={closeButton} aria-label="이미지 닫기" onClick={onClose}>✕</button>
        {image && <img id="lightboxImg" src={image.src} alt={image.caption} {...image.fullSize} />}
        <p id="lightboxCap" className="lightbox-cap">{image?.caption}</p>
      </div>
    </div>
  );
}

export interface ContentsItem {
  id: string;
  label: string;
}

export function ProjectContents({ items, root }: { items: ContentsItem[]; root: RefObject<HTMLElement | null> }) {
  const [active, setActive] = useState('');

  useEffect(() => {
    const sections = items.map(({ id }) => root.current?.querySelector<HTMLElement>(`#${id}`));

    function update() {
      let current = items[0]?.id ?? '';
      for (const section of sections) {
        if (section && window.scrollY >= section.offsetTop - 150) current = section.id;
      }
      setActive(current);
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [items, root]);

  return (
    <div className="case-toc-bar">
      <div className="wrap case-toc-inner">
        {items.map(({ id, label }) => (
          <a key={id} href={`#${id}`} className={`case-toc-link${active === id ? ' active' : ''}`}
            aria-current={active === id ? 'location' : undefined}>{label}</a>
        ))}
      </div>
    </div>
  );
}
