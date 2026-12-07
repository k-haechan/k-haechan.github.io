import { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { HeroDoodle } from '../components/hero-doodle/HeroDoodle';
import { Header } from '../components/layout/SiteLayout';
import { ProjectCarousel } from '../components/ProjectCarousel';
import '../portfolio.css';

function Home() {
  useEffect(() => {
    function redirectMovedSection() {
      if (['#about', '#skills', '#career', '#contact'].includes(location.hash)) {
        location.replace(`/profile.html${location.hash}`);
      }
    }
    redirectMovedSection();
    window.addEventListener('hashchange', redirectMovedSection);
    return () => window.removeEventListener('hashchange', redirectMovedSection);
  }, []);

  return (
    <>
      <Header />
      <main id="home">
        <section className="hero-showcase" id="projects" aria-labelledby="portfolioTitle">
          <HeroDoodle />
          <ProjectCarousel />
        </section>
      </main>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<Home />);
