'use client';

import { gsap, useGSAP } from '@/lib/gsap';

/** Fade-up every [data-reveal] element inside `scope` as it scrolls into view. */
export function useReveal(scope, deps = []) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('[data-reveal]', scope.current).forEach((el) => {
          gsap.from(el, {
            y: 40,
            autoAlpha: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%' },
          });
        });
      });
    },
    { scope, dependencies: deps, revertOnUpdate: true }
  );
}
