import { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { HeroDoodle } from '../components/hero-doodle/HeroDoodle';
import { ContactFooter, Header } from '../components/layout/SiteLayout';
import { ProjectCarousel } from '../components/ProjectCarousel';
import { Snowfall } from '../components/Snowfall';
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
        <Snowfall />
        <section className="hero-showcase" aria-labelledby="portfolioTitle">
          <h1 id="portfolioTitle" className="sr-only">김해찬 포트폴리오</h1>
          <HeroDoodle />
        </section>
        <ProjectCarousel />
      </main>
      <ContactFooter />
    </>
  );
}

createRoot(document.getElementById('root')!).render(<Home />);
