import { useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Footer, Header, ScrollProgress } from '../components/layout/SiteLayout';
import { CaseSection, ProjectContents, ProjectFlow, ProjectHighlightContent, ProjectMedia, ScreenshotLightbox } from '../components/ProjectDetails';
import { type GalleryImage, PROJECTS } from '../data/projectDetails';
import { usePageSections } from '../hooks/usePageSections';
import '../portfolio.css';

function ProjectPage({ projectId }: { projectId?: string }) {
  const current = Math.max(0, PROJECTS.findIndex((project) => project.id === projectId));
  const project = PROJECTS[current];
  const previous = PROJECTS[(current - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(current + 1) % PROJECTS.length];
  const { story, highlights, video, gallery } = project;
  const leadWithFlow = project.id === 'hakku' || project.id === 'cotree';
  const hasMedia = Boolean(video || gallery?.length);
  const contentNumber = 2 + Number(Boolean(highlights)) + Number(hasMedia);
  const originalCover = project.originalCoverPath ?? project.coverPath;
  const main = useRef<HTMLElement>(null);
  const [shot, setShot] = useState<{ image: GalleryImage | null; open: boolean }>({ image: null, open: false });
  usePageSections(main);

  const contents = useMemo(() => [
    { id: 'sec-overview', label: '개요 · 목적' },
    ...(highlights ? [{ id: 'sec-highlights', label: '아키텍처 · 하이라이트' }] : []),
    ...(hasMedia ? [{ id: 'sec-media', label: video ? '발표 영상' : '서비스 화면' }] : []),
    { id: 'sec-problems', label: '문제 해결' },
    { id: 'sec-rationale', label: '기술 선택 근거' },
    { id: 'sec-stack', label: 'Tech Stack' },
  ], [highlights, hasMedia, video]);

  return (
    <>
      <ScrollProgress />
      <Header brandHref="/index.html#projects" projectNavigation={
        <div className="subnav-switcher" id="projNavSwitcher" aria-label="프로젝트 빠른 이동">
          {PROJECTS.map((item) => (
            <a key={item.id} href={`${item.id}.html`} className={`subnav-pill${item.id === project.id ? ' active' : ''}`}
              id={`subnav-${item.id}`} aria-current={item.id === project.id ? 'page' : undefined}>
              <span className="subnav-num">{item.index.replace('/ ', '')}</span>
              <span>{item.name.split(' ')[0]}</span>
            </a>
          ))}
        </div>
      } />
      <main id="projectDetailRoot" data-project-id={project.id} ref={main}>
        <header className="case-hero">
          <div className="wrap">
            <div className="case-breadcrumb">
              <a href="/index.html#projects">← 전체 프로젝트</a>
              <span className="crumb-sep">/</span>
              <span className="crumb-idx">{project.index.slice(2)}</span>
              <span className="crumb-type">{project.type}</span>
              <span className="crumb-period">{project.period}</span>
            </div>
            <div className="case-identity">
              <span className="case-project-name">{project.name}</span>
              <span>{story.role}</span>
            </div>
            <h1 className="case-title">{story.headline}</h1>
            <p className="case-intro">{story.introduction}</p>
          </div>
        </header>

        <ProjectContents items={contents} root={main} />

        <div className="wrap case-content">
          <section className="case-evidence" aria-label="대표 사례 자료">
            {leadWithFlow ? <ProjectFlow flowTitle={highlights?.flowTitle} flowSteps={highlights?.flowSteps} /> : (
              <figure className="case-figure">
                <a href={originalCover} target="_blank" rel="noopener" aria-label={`${story.imageAlt} 원본 열기`}>
                  <img src={project.coverPath} alt={story.imageAlt} />
                </a>
                <figcaption>{story.imageAlt} <a href={originalCover} target="_blank" rel="noopener">원본 보기 ↗</a></figcaption>
              </figure>
            )}
          </section>
          {/* Rich text comes from the repository's project data. */}
          <CaseSection id="sec-overview" number={1} title="개요 · 목적">
            <p className="m-overview case-overview" dangerouslySetInnerHTML={{ __html: project.overview }} />
            <div className="case-links">
              {project.links.map((link) => <a className="case-link" key={link.url} href={link.url} target="_blank" rel="noopener">{link.label} ↗</a>)}
            </div>
            <div className="m-metrics case-metrics">
              {project.metrics.map((metric) => (
                <div className="m-metric" key={metric.lab}>
                  <div className="mm-val">{metric.val}</div>
                  <div className="mm-lab">{metric.lab}</div>
                </div>
              ))}
            </div>
          </CaseSection>

          {highlights && (
            <CaseSection id="sec-highlights" number={2} title={highlights.title}>
              <ProjectHighlightContent highlights={highlights} showFlow={!leadWithFlow} />
            </CaseSection>
          )}
          {hasMedia && (
            <CaseSection id="sec-media" number={highlights ? 3 : 2} title={video ? '발표 영상' : '서비스 화면 · 운영 기록'}>
              <ProjectMedia project={project} onOpen={(image) => setShot({ image, open: true })} />
            </CaseSection>
          )}

          <CaseSection id="sec-problems" number={contentNumber} title="직면한 문제와 해결">
            {project.problems.map((problem) => (
              <div className="m-problem" key={problem.title}>
                <span className="m-problem-tag">{problem.tag}</span>
                <h3 className="m-problem-title">{problem.title}</h3>
                <div className="m-pq problem">
                  <span className="pq-label">PROBLEM</span>
                  <span className="pq-text" dangerouslySetInnerHTML={{ __html: problem.problem }} />
                </div>
                <div className="m-pq solution">
                  <span className="pq-label">SOLUTION</span>
                  <span className="pq-text" dangerouslySetInnerHTML={{ __html: problem.solution }} />
                </div>
                {problem.code && <pre className="m-codeblock" dangerouslySetInnerHTML={{ __html: problem.code }} />}
              </div>
            ))}
          </CaseSection>

          <CaseSection id="sec-rationale" number={contentNumber + 1} title="기술 선택 근거">
            <div className="m-rationale">
              {project.rationale.map((reason) => (
                <div className="m-rat-item" key={reason.tech}>
                  <div className="m-rat-tech">{reason.tech}</div>
                  <div className="m-rat-reason" dangerouslySetInnerHTML={{ __html: reason.reason }} />
                </div>
              ))}
            </div>
          </CaseSection>

          <CaseSection id="sec-stack" number={contentNumber + 2} title="Tech Stack">
            <div className="m-stack">
              {project.stack.map((stack) => <span key={stack} className="m-stack-chip">{stack}</span>)}
            </div>
          </CaseSection>

          <nav className="case-pager reveal" aria-label="이전 · 다음 프로젝트">
            <a href={`${previous.id}.html`} className="case-pager-card prev" id="pagerPrev">
              <span className="pager-dir">← 이전 프로젝트 · {previous.index}</span>
              <strong className="pager-name">{previous.name}</strong>
              <span className="pager-sub">{previous.sub}</span>
            </a>
            <a href={`${next.id}.html`} className="case-pager-card next" id="pagerNext">
              <span className="pager-dir">다음 프로젝트 · {next.index} →</span>
              <strong className="pager-name">{next.name}</strong>
              <span className="pager-sub">{next.sub}</span>
            </a>
          </nav>
        </div>

        <ScreenshotLightbox image={shot.image} open={shot.open} onClose={() => setShot({ ...shot, open: false })} />
      </main>
      <Footer linkHome />
    </>
  );
}

const container = document.getElementById('root')!;
createRoot(container).render(<ProjectPage projectId={container.dataset.projectId} />);
