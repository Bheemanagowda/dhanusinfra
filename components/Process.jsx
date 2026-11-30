'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { process } from '@/lib/data';
import SectionLabel from './SectionLabel';

export default function Process() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-line-fill]', {
          scaleY: 0,
          ease: 'none',
          scrollTrigger: { trigger: '[data-steps]', start: 'top 60%', end: 'bottom 60%', scrub: true },
        });

        gsap.utils.toArray('[data-step]').forEach((step) => {
          const dot = step.querySelector('[data-dot]');
          gsap
            .timeline({ scrollTrigger: { trigger: step, start: 'top 72%' } })
            .from(step.querySelectorAll('[data-step-in]'), { y: 40, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 })
            .to(dot, { backgroundColor: '#1D5FD8', borderColor: '#1D5FD8', scale: 1.15, duration: 0.4 }, 0.1);
        });

        gsap.from('[data-proc-head]', {
          y: 40,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: root.current, start: 'top 70%' },
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="process" ref={root} className="py-[50px]">
      <div className="container-site grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <div data-proc-head>
              <SectionLabel index="03">How we work</SectionLabel>
            </div>
            <h2 data-proc-head className="title-flow h-display mt-6 text-[clamp(2.25rem,4.5vw,3.5rem)]">
              A clear path
              <br />
              from plan to <span className="text-accent">keys.</span>
            </h2>
            <p data-proc-head className="mt-6 max-w-md leading-relaxed text-ink/65">
              Six well-defined stages, each with its own checklist, sign-off and timeline. No surprises, no guesswork —
              just steady progress you can see.
            </p>
          </div>
        </div>

        <ol data-steps className="relative lg:col-span-7">
          <span className="absolute bottom-6 left-[11px] top-3 w-px bg-ink/15" aria-hidden="true" />
          <span data-line-fill className="absolute bottom-6 left-[11px] top-3 w-px origin-top bg-accent" aria-hidden="true" />

          {process.map((p) => (
            <li key={p.step} data-step className="relative grid grid-cols-[24px_1fr] gap-6 pb-14 last:pb-0 sm:gap-10">
              <span data-dot className="relative z-10 mt-2 h-6 w-6 rounded-full border-2 border-ink/25 bg-concrete" />
              <div className="border-b border-ink/10 pb-10">
                <div data-step-in className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-sm text-accent">{p.step}</span>
                  <span className="rounded-full bg-ink/5 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ink/60">
                    {p.time}
                  </span>
                </div>
                <h3 data-step-in className="mt-3 font-display text-[clamp(1.9rem,3.5vw,2.75rem)] font-bold uppercase leading-none">
                  {p.title}
                </h3>
                <p data-step-in className="mt-3 max-w-lg leading-relaxed text-ink/65">
                  {p.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
