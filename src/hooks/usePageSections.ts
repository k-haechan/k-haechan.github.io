import { type RefObject, useLayoutEffect } from 'react';

export function usePageSections(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const elements = Array.from(root.current?.querySelectorAll('.reveal') ?? []);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) show(target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    function show(element: Element) {
      element.classList.add('in');
      observer.unobserve(element);
    }

    function revealVisibleOrPassed() {
      elements.forEach((element) => {
        if (!element.classList.contains('in') && element.getBoundingClientRect().top < window.innerHeight + 20) {
          show(element);
        }
      });
    }

    elements.forEach((element) => observer.observe(element));
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(location.hash.slice(1));
      if (target && root.current?.contains(target)) target.scrollIntoView({ behavior: 'instant' });
      revealVisibleOrPassed();
    });
    window.addEventListener('scroll', revealVisibleOrPassed, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', revealVisibleOrPassed);
    };
  }, [root]);
}
