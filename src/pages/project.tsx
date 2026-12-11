import { useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Footer, Header, ScrollProgress } from '../components/layout/SiteLayout';
import { CaseSection, ProjectContents, ProjectHighlightContent, ProjectMedia, ScreenshotLightbox } from '../components/ProjectDetails';
import { type GalleryImage, PROJECTS } from '../data/projectDetails';
import { usePageSections } from '../hooks/usePageSections';
import '../portfolio.css';

function ProjectPage({ projectId }: { projectId?: string }) {
  const current = Math.max(0, PROJECTS.findIndex((project) => project.id === projectId));
  const project = PROJECTS[current];
  const previous = PROJECTS[(current - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(current + 1) % PROJECTS.length];
  const { story, highlights, video, gallery, heroLinkCount = 2 } = project;
  const mediaTitle = video && gallery?.length ? '데모 영상 · 워크플로우 화면' : video ? '발표 영상' : gallery?.length ? '서비스 화면' : '구성도';
  const originalCover = project.originalCoverPath ?? project.coverPath;
  const main = useRef<HTMLElement>(null);
  const [shot, setShot] = useState<{ image: GalleryImage | null; open: boolean }>({ image: null, open: false });
  usePageSections(main);

  const contents = useMemo(() => [
    { id: 'sec-problems', label: '문제 해결' },
    { id: 'sec-rationale', label: '설계 근거' },
    { id: 'sec-media', label: mediaTitle },
    { id: 'sec-overview', label: '개요' },
    ...(highlights ? [{ id: 'sec-highlights', label: '담당 영역' }] : []),
    { id: 'sec-stack', label: '기술 스택' },
  ], [highlights, mediaTitle]);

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
            {project.id === 'hakku' && (
              <dl className="case-outcomes">
                <div><dt>같은 주문 · 같은 금액</dt><dd>기존 결제 기록 반환</dd></div>
                <div><dt>같은 주문 · 다른 금액</dt><dd>요청 거절 (409)</dd></div>
              </dl>
            )}
            <div className="case-links">
              {project.links.slice(0, heroLinkCount).map(({ url, label }) => url.startsWith('#')
                ? <a key={url} className="case-link" href={url}>{label} ↓</a>
                : <a key={url} className="case-link" href={url} target="_blank" rel="noopener">{label} ↗</a>)}
            </div>
          </div>
        </header>

        <ProjectContents items={contents} root={main} />

        <div className="wrap case-content">
          <CaseSection id="sec-problems" number={1} title="직면한 문제와 해결">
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

          <CaseSection id="sec-rationale" number={2} title="기술 선택 근거">
            <div className="m-rationale">
              {project.rationale.map((reason) => (
                <div className="m-rat-item" key={reason.tech}>
                  <div className="m-rat-tech">{reason.tech}</div>
                  <div className="m-rat-reason" dangerouslySetInnerHTML={{ __html: reason.reason }} />
                </div>
              ))}
            </div>
          </CaseSection>

          <CaseSection id="sec-media" number={3} title={mediaTitle}>
            {video || gallery?.length ? (
              <ProjectMedia project={project} onOpen={(image) => setShot({ image, open: true })} />
            ) : (
              <figure className="case-figure">
                <a href={originalCover} target="_blank" rel="noopener" aria-label={story.imageAlt + ' 원본 열기'}>
                  <img src={project.coverPath} alt={story.imageAlt} />
                </a>
                <figcaption>{story.imageAlt} <a href={originalCover} target="_blank" rel="noopener">원본 보기 ↗</a></figcaption>
              </figure>
            )}
          </CaseSection>

          <CaseSection id="sec-overview" number={4} title="개요 · 목적">
            <p className="m-overview case-overview" dangerouslySetInnerHTML={{ __html: project.overview }} />
            {project.metrics.length > 0 && (
              <div className="m-metrics case-metrics">
                {project.metrics.map((metric) => (
                  <div className="m-metric" key={metric.lab}>
                    <div className="mm-val">{metric.val}</div>
                    <div className="mm-lab">{metric.lab}</div>
                  </div>
                ))}
              </div>
            )}
            {project.links.length > heroLinkCount && (
              <div className="case-links">
                {project.links.slice(heroLinkCount).map(({ url, label }) => (
                  <a key={url} className="case-link" href={url} target="_blank" rel="noopener">{label} ↗</a>
                ))}
              </div>
            )}
          </CaseSection>

          {highlights && (
            <CaseSection id="sec-highlights" number={5} title={highlights.title}>
              <ProjectHighlightContent highlights={highlights} />
            </CaseSection>
          )}
          <CaseSection id="sec-stack" number={contents.length} title="기술 스택">
            <div className="m-stack">
              {project.stack.map((stack) => <span key={stack} className="m-stack-chip">{stack}</span>)}
            </div>
          </CaseSection>

          <div className="case-links case-contact">
            <a className="nav-button" href="mailto:gibbm1127@naver.com">이메일로 연락하기</a>
            <a className="case-link" href="/이력서.pdf" target="_blank" rel="noopener">이력서 PDF 보기 ↗</a>
          </div>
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
