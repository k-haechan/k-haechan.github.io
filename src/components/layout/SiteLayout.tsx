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
