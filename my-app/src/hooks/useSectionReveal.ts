import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useSectionReveal = (
  sectionRef: React.RefObject<HTMLElement | null>,
  cardSelector = '.reveal-card'
) => {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) {
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const heading = section.querySelector('.section-heading');
      const cards = section.querySelectorAll(cardSelector);

      if (heading) {
        gsap.from(heading, {
          x: -24,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true,
          },
        });
      }

      if (cards.length > 0) {
        gsap.from(cards, {
          y: 26,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, [sectionRef, cardSelector]);
};
