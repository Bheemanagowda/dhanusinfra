'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

const words = ['Commercial Construction', 'PEB', 'Facade & Glazing', 'ACP Cladding', 'Structural Glazing', 'Fundermax', 'UPVC', 'Aluminium', 'Skylights', 'Railings'];

export default function Marquee() {
  const root = useRef(null);
  const track = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const loop = gsap.to(track.current, { xPercent: -50, duration: 32, ease: 'none', repeat: -1 });

        // Speeds up with scroll velocity, then eases back
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 250, 6);
            gsap.to(loop, { timeScale: boost, duration: 0.2, overwrite: true });
            gsap.to(loop, { timeScale: 1, duration: 1.2, delay: 0.2, overwrite: false });
          },
        });
      });
    },
    { scope: root }
  );

  const row = (key) => (
    <div key={key} className="flex shrink-0 items-center" aria-hidden={key === 'b'}>
      {words.map((w) => (
        <span key={w} className="flex items-center">
          <span className="h-display px-5 text-[clamp(1.5rem,3vw,2.75rem)]">{w}</span>
          <Star />
        </span>
      ))}
    </div>
  );

  return (
    <section ref={root} className="relative -rotate-1 overflow-hidden border-y border-ink bg-accent py-3 text-white sm:py-4" aria-label="Our services">
      <div ref={track} className="flex w-max">
        {row('a')}
        {row('b')}
      </div>
    </section>
  );
}

function Star() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" aria-hidden="true">
      <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="currentColor" />
    </svg>
  );
}
