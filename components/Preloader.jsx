'use client';

import { useRef, useState } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import SiteLogo from './SiteLogo';

export default function Preloader() {
  const ref = useRef(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const finish = () => {
        window.__appReady = true;
        document.documentElement.classList.remove('is-loading');
        window.dispatchEvent(new Event('app:ready'));
        setDone(true);
      };

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        finish();
        return;
      }

      const num = ref.current.querySelector('[data-count]');
      const counter = { v: 0 };

      gsap
        .timeline({ onComplete: finish })
        .from('[data-pre-logo]', { autoAlpha: 0, scale: 0.85, y: 20, duration: 0.9, ease: 'power3.out' })
        .from('[data-pre-glow]', { autoAlpha: 0, scale: 0.6, duration: 1.2, ease: 'power2.out' }, 0)
        .to(
          counter,
          {
            v: 100,
            duration: 1.5,
            ease: 'power2.inOut',
            onUpdate: () => (num.textContent = String(Math.round(counter.v)).padStart(3, '0')),
          },
          0
        )
        .to('[data-bar]', { scaleX: 1, duration: 1.5, ease: 'power2.inOut' }, 0)
        .to('[data-pre-logo]', { autoAlpha: 0, scale: 0.95, y: -20, duration: 0.5, ease: 'power3.in' }, '+=0.15')
        .to(ref.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: 'power4.inOut' }, '-=0.15');
    },
    { scope: ref }
  );

  if (done) return null;

  return (
    <div
      id="preloader"
      ref={ref}
      className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-ink p-5 text-concrete sm:p-10"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      aria-hidden="true"
    >
      <div className="relative flex justify-between eyebrow text-concrete/50">
        <span>Dhanush Infra</span>
        <span>Loading site</span>
      </div>

      {/* logo in the centre */}
      <div className="pointer-events-none absolute inset-0 grid place-items-center px-6">
        <div data-pre-glow className="absolute h-[22rem] w-[22rem] rounded-full bg-accent/30 blur-[100px] sm:h-[30rem] sm:w-[30rem]" />
        <div data-pre-logo className="relative">
          <SiteLogo className="h-20 rounded-2xl !px-5 !py-3 sm:h-28 lg:h-32" />
        </div>
      </div>

      <div className="relative">
        <div className="mb-3 flex items-end justify-between">
          <span className="eyebrow text-concrete/50">Dhanush Infra Private Limited</span>
          <span data-count className="font-mono text-2xl tabular-nums">000</span>
        </div>
        <div className="h-px w-full bg-concrete/15">
          <div data-bar className="h-px origin-left scale-x-0 bg-accent" />
        </div>
      </div>
    </div>
  );
}
