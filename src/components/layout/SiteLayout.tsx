import { type ReactNode, useEffect, useRef, useState } from 'react';

interface HeaderProps {
  brandHref?: string;
  actionHref?: string;
  actionLabel?: string;
  projectNavigation?: ReactNode;
}

export function Header({
  brandHref = '/',
  actionHref = '/profile.html',
  actionLabel = '프로필·이력서',
  projectNavigation,
}: HeaderProps) {
  const isProject = Boolean(projectNavigation);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!isProject) return;
    function update() { setScrolled(window.scrollY > 16); }
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [isProject]);

  return (
    <nav id="nav" className={isProject ? `subpage-nav${scrolled ? ' scrolled' : ''}` : 'site-nav'} aria-label="주 메뉴">
      <a href={brandHref} className="nav-brand">김해찬<span className="dot">.</span></a>
      {projectNavigation}
      <a href={actionHref} className="nav-button">{actionLabel} <span className="nav-chevron" aria-hidden="true" /></a>
    </nav>
  );
}

export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function update() {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.width = total > 0 ? `${window.scrollY / total * 100}%` : '0%';
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return <div id="scrollProgress" className="scroll-progress" ref={bar} aria-hidden="true" />;
}

export function Footer({ linkHome = false }: { linkHome?: boolean }) {
  const brand = <>김해찬<span className="dot">.</span></>;

  return (
    <footer>
      <div className="wrap footer-inner">
        {linkHome ? <a href="/index.html" className="footer-brand">{brand}</a> : <span className="footer-brand">{brand}</span>}
        <span className="footer-note">© 2026 Kim Haechan · Backend Developer &amp; AX</span>
      </div>
    </footer>
  );
}

export function ContactFooter() {
  return (
    <footer className="contact-footer">
      <div className="wrap contact-footer-inner">
        <p className="contact-footer-message">인사이트 공유나 커피챗 제안은 언제든 환영합니다.</p>
        <ul className="contact-footer-links" aria-label="연락처">
          <li><a href="mailto:gibbm1127@naver.com">gibbm1127@naver.com</a></li>
          <li><a href="https://github.com/k-haechan">GitHub</a></li>
          <li><a href="https://www.linkedin.com/in/kimhaechan">LinkedIn</a></li>
        </ul>
        <div className="footer-note contact-footer-meta">
          <p>© 2026 Haechan Kim</p>
          <p>Co-engineered with AI Agents</p>
        </div>
      </div>
    </footer>
  );
}
