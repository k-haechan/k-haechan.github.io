import { useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { Footer, Header, ScrollProgress } from '../components/layout/SiteLayout';
import { AxPatternTabs, Skills } from '../components/profile/ProfileSections';
import { Terminal } from '../components/profile/Terminal';
import { usePageSections } from '../hooks/usePageSections';
import '../portfolio.css';

function Profile() {
  const main = useRef<HTMLElement>(null);
  usePageSections(main);

  return (
    <>
      <ScrollProgress />
      <Header actionHref="/#projects" actionLabel="project" />
      <main className="profile-main" ref={main}>
        <header className="wrap profile-header">
          <div>
            <p className="profile-role">Backend Developer</p>
            <h1>김해찬</h1>
          </div>
          <a className="nav-button" href="/이력서.pdf" target="_blank" rel="noopener">이력서 (PDF) <span aria-hidden="true">↗</span></a>
        </header>
        <nav className="wrap profile-jump" aria-label="프로필 목차">
          <a href="#about">소개</a>
          <a href="#skills">기술</a>
          <a href="#career">경력</a>
          <a href="#contact">연락처</a>
        </nav>

        <section id="about">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="sec-num">/ 01</span>
              <h2 className="sec-title">About &amp; Current Focus</h2>
              <span className="sec-line"></span>
            </div>

            <div className="about-grid">
              <div className="about-left reveal">
                <div className="about-photo-box">
                  <div className="photo-glow"></div>
                  <img src="/images/profile.jpg" alt="김해찬 프로필 사진" className="about-photo-img" />
                </div>
                <blockquote className="about-quote">
                  <span className="hl">AI 워크플로우의 병목</span>을 찾고,<br />
                  <span className="hl">도메인과 패턴으로 구조화</span>하는<br />
                  백엔드 개발자입니다.
                </blockquote>
              </div>
              <div className="about-body reveal">
                <p>
                  현재 가장 깊이 몰두하고 있는 주제는 <strong>AI를 통한 생산성 극대화</strong>와 그 과정에서 발생하는{' '}
                  <strong>병목을 해결하는 일</strong>입니다. AI에게 막연하게 일을 맡기기보다,
                  내가 의도한 대로 정확히 작동하게 만들기 위해{' '}
                  <code>Intent · Context · ADR · Spec · Plan · Backlog · Guardrail</code>{' '}
                  패턴을 직접 적용하며 AI의 사고 흐름을 추적하고 제어합니다.
                </p>
                <p>
                  이러한 패턴을 제대로 분리하고 설계하려면 결국 <strong>도메인에 대한 본질적인 이해</strong>와{' '}
                  <strong>활용하는 기술에 대한 정확한 이해</strong>가 선행되어야 합니다.
                  저는 AI 에이전트와 함께 도메인 모델과 기술의 원리를 깊이 탐구하는 동시에,{' '}
                  <strong>Orca · Aside · Antigravity · Claude</strong> 등 새롭게 등장하는 AI 도구들을
                  직접 실험하며 개발을 넘어 삶 전반을 <strong>AX(AI Transformation)</strong>로 확장해 나가고 있습니다.
                </p>
                <p>
                  정보보안암호수학 전공을 바탕으로 결제 신뢰성·인증·서명 등 <strong>보안을 우선 고려한 백엔드 설계</strong>를 강점으로 삼으며,
                  SSE·STOMP·Kafka·Terraform IaC·Blue/Green 무중단 배포까지 기획부터 운영 전 주기를 직접 책임집니다.
                </p>
                <dl className="about-facts">
                  <div className="about-fact"><dt>Name</dt><dd>김해찬 (Kim Haechan)</dd></div>
                  <div className="about-fact"><dt>Role</dt><dd>Backend Developer</dd></div>
                  <div className="about-fact"><dt>Current Focus</dt><dd>AI 생산성 극대화 · AX &amp; 병목 해결</dd></div>
                  <div className="about-fact"><dt>Major</dt><dd>국민대 정보보안암호수학과</dd></div>
                </dl>
              </div>
            </div>

            <div className="ax-panel reveal" id="axPanel">
              <div className="ax-panel-head">
                <div>
                  <p className="ax-eyebrow">CURRENT FOCUS · AGENT WORKFLOW PATTERNS</p>
                  <h3 className="ax-title">의도대로 작동하는 AI를 설계하는 7단계 패턴</h3>
                </div>
                <p className="ax-sub">각 단계를 클릭해 AI의 사고를 구조화하고 병목을 제거하는 방식을 확인해 보세요.</p>
              </div>

              <AxPatternTabs />

              <div className="ax-pillars">
                <div className="ax-pillar">
                  <span className="ax-pillar-num">01</span>
                  <h4>병목 해결 중심의 생산성 극대화</h4>
                  <p>단순 코드 생성 속도가 아니라, 의사결정·맥락 전달·검증 구간에서 생기는 병목을 구조적으로 제거해 전체 처리량을 끌어올립니다.</p>
                </div>
                <div className="ax-pillar">
                  <span className="ax-pillar-num">02</span>
                  <h4>도메인 · 기술 이해의 심화</h4>
                  <p>Intent부터 Guardrail까지 책임 단위를 정확히 나누기 위해 AI 에이전트를 학습 파트너로 삼아 도메인 경계와 기술 원리를 깊이 파고듭니다.</p>
                </div>
                <div className="ax-pillar">
                  <span className="ax-pillar-num">03</span>
                  <h4>Orca · Aside 등 최신 도구로 삶의 AX</h4>
                  <p>Claude·Antigravity·Gemini·NotebookLM부터 Orca·Aside 같은 신생 AI 도구까지 빠르게 검증하고 일상과 개발 루틴에 내재화하고 있습니다.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="sec-num">/ 02</span>
              <h2 className="sec-title">Skills</h2>
              <span className="sec-line"></span>
            </div>
            <Skills />
          </div>
        </section>

        <section id="career">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="sec-num">/ 03</span>
              <h2 className="sec-title">Career &amp; Education</h2>
              <span className="sec-line"></span>
            </div>
            <div className="career-grid">
              <div className="timeline reveal">
                <div className="tl-item">
                  <div className="tl-dot"></div>
                  <p className="tl-period">2026.01 — 현재</p>
                  <h3 className="tl-title">삼성 청년 SW·AI 아카데미 (SSAFY)</h3>
                  <ul className="tl-bullets">
                    <li><strong>1학기 관통 프로젝트 최우수상 (서울 17반 1등)</strong> — Hakku 결제 신뢰성 아키텍처·스토리지 보안·AI 챗봇 주도</li>
                    <li><strong>Spring 백엔드 스터디 전담 리딩 (20명)</strong> — 직접 촬영한 YouTube 강의 5편, Issue 과제 103건, PR 코드리뷰 195건(인라인 181건) 운영</li>
                    <li>AI 에이전트 기반 AX 워크플로우 실험 및 백엔드 아키텍처 역량 심화</li>
                  </ul>
                </div>
                <div className="tl-item">
                  <div className="tl-dot"></div>
                  <p className="tl-period">2024.11 — 2025.04</p>
                  <h3 className="tl-title">프로그래머스 데브코스 — 클라우드 백엔드</h3>
                  <ul className="tl-bullets">
                    <li>Spring · MySQL · <strong>Terraform 기반 AWS IaC</strong> · GitHub Actions CI/CD 협업 (→ Cotree 리뷰 조회 성능 2배+ 개선)</li>
                    <li><strong>Effective Java 스터디</strong>: 자바 핵심 이론 · 베스트 프랙티스 학습, 코드 리뷰를 통한 심화 역량 내재화</li>
                  </ul>
                </div>
                <div className="tl-item">
                  <div className="tl-dot"></div>
                  <p className="tl-period">2018.03 — 2024.02</p>
                  <h3 className="tl-title">국민대학교 정보보안암호수학과</h3>
                  <ul className="tl-bullets">
                    <li>암호학 이론, C/C++ 암호 모듈 최적화</li>
                    <li><strong>PKI 인증·서명 로직 구현</strong>, Python 데이터 분석</li>
                  </ul>
                </div>
              </div>
              <div className="career-side reveal">
                <div className="cs-block">
                  <p className="cs-title">자격증</p>
                  <div className="cs-cert">
                    <div className="cs-cert-item"><span className="ci-name">빅데이터분석기사</span><span className="ci-date">2024.07</span></div>
                    <div className="cs-cert-item"><span className="ci-name">정보처리기사</span><span className="ci-date">2024.06</span></div>
                    <div className="cs-cert-item"><span className="ci-name">SQLD</span><span className="ci-date">2023.07</span></div>
                  </div>
                </div>
                <a className="cs-block cs-oss" href="https://github.com/aws/aws-sdk-java-v2/issues/6127" target="_blank" rel="noopener">
                  <p className="cs-title">오픈소스 기여</p>
                  <span className="cs-oss-badge">aws-sdk-java-v2 #6127 · CLOSED</span>
                  <p className="cs-oss-text">
                    <strong>CloudFront 서명 쿠키 정책 한계 제보</strong> — <code>CustomSignerRequest</code>가{' '}
                    <code>resourceUrlPattern</code>을 지원하지 않는 문제를 발견해 공식 레포에 이슈 등록.
                  </p>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="wrap">
            <div className="contact-inner">
              <p className="contact-eyebrow reveal">/ 04 — Contact</p>
              <h2 className="contact-title reveal">함께 일하고 <span className="accent">싶으시다면</span></h2>
              <p className="contact-lead reveal">언제든 편하게 연락 주세요. 빠르게 회신드리겠습니다.</p>
              <div className="contact-grid reveal">
                <a className="contact-card" href="mailto:gibbm1127@naver.com">
                  <span className="cc-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg></span>
                  <span className="cc-value">gibbm1127@naver.com</span>
                </a>
                <a className="contact-card" href="tel:01037865677">
                  <span className="cc-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16.92z"/></svg></span>
                  <span className="cc-value">010-3786-5677</span>
                </a>
                <a className="contact-card" href="https://github.com/k-haechan" target="_blank" rel="noopener">
                  <span className="cc-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.03-2.683-.104-.253-.447-1.27.098-2.647 0 0 .84-.268 2.75 1.026A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.026 2.747-1.026.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg></span>
                  <span className="cc-value">github.com/k-haechan</span>
                </a>
                <a className="contact-card" href="https://cheer-for-your-life.tistory.com/" target="_blank" rel="noopener">
                  <span className="cc-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg></span>
                  <span className="cc-value">cheer-for-your-life.tistory.com</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Terminal />
    </>
  );
}

createRoot(document.getElementById('root')!).render(<Profile />);
