'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';

/** Custom cursor — only on devices with a fine pointer (mouse/trackpad). */
export default function Cursor() {
  const dot = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const el = dot.current;
      gsap.set(el, { xPercent: -50, yPercent: -50, autoAlpha: 1 });
      const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' });

      const move = (e) => {
        xTo(e.clientX);
        yTo(e.clientY);
      };
      const over = (e) => {
        const hit = e.target.closest('a, button, [data-cursor], input, select, textarea, label');
        gsap.to(el, { scale: hit ? 3.2 : 1, duration: 0.3, ease: 'power3.out' });
      };

      window.addEventListener('pointermove', move);
      window.addEventListener('pointerover', over);
      return () => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerover', over);
      };
    });
  });

  return (
    <div
      ref={dot}
      className="pointer-events-none fixed left-0 top-0 z-[90] h-3 w-3 rounded-full bg-white opacity-0 mix-blend-difference"
      aria-hidden="true"
    />
  );
}
