'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { commitments } from '@/lib/data';
import Icon from './Icon';
import SectionLabel from './SectionLabel';

// Construction line-icon pattern (crane, building, helmet, I-beam, ruler, gear) as an inline SVG
const PATTERN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240' fill='none' stroke='%23002D75' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cg transform='translate(14 16)'%3E%3Cpath d='M6 70V4M14 70V4M6 4l20-0M6 12h70M14 4l62 8M6 20l8-8M6 36l8-8M6 52l8-8M6 68l8-8M60 12v18M54 30h12v8H54zM0 70h22'/%3E%3C/g%3E%3Cg transform='translate(140 20)'%3E%3Crect x='0' y='10' width='46' height='60'/%3E%3Cpath d='M8 20h8M30 20h8M8 32h8M30 32h8M8 44h8M30 44h8M18 70V56h10v14M-6 70h58M10 10V2h26v8'/%3E%3C/g%3E%3Cg transform='translate(30 140)'%3E%3Cpath d='M2 34h56M8 34a22 22 0 0 1 44 0M22 14v-6h16v6M30 8v26'/%3E%3C/g%3E%3Cg transform='translate(150 140)'%3E%3Cpath d='M0 2h52M0 42h52M26 2v40M10 2v4M42 2v4M10 42v-4M42 42v-4'/%3E%3C/g%3E%3Cg transform='translate(92 128) rotate(-30)'%3E%3Crect x='0' y='0' width='60' height='14'/%3E%3Cpath d='M8 0v6M16 0v9M24 0v6M32 0v9M40 0v6M48 0v9'/%3E%3C/g%3E%3Cg transform='translate(92 196)'%3E%3Ccircle cx='14' cy='14' r='8'/%3E%3Cpath d='M14 0v5M14 23v5M0 14h5M23 14h5M4 4l3.5 3.5M20.5 20.5L24 24M4 24l3.5-3.5M20.5 7.5L24 4'/%3E%3C/g%3E%3Cg transform='translate(208 112)'%3E%3Cpath d='M0 0v12M-6 6h12'/%3E%3C/g%3E%3Cg transform='translate(70 96)'%3E%3Cpath d='M0 0v10M-5 5h10'/%3E%3C/g%3E%3C/svg%3E")`;

export default function WhyUs() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-why-head]', {
          y: 40,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: root.current, start: 'top 70%' },
        });
        gsap.from('[data-why]', {
          y: 60,
          autoAlpha: 0,
          stagger: { each: 0.08, grid: 'auto', from: 'start' },
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-why-grid]', start: 'top 80%' },
        });
      });
    },
    { scope: root }
  );

  // Spotlight + 3D tilt that follow the pointer inside each card
  const onMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    if (e.pointerType !== 'mouse') return;
    gsap.to(el, {
      rotationY: (x / r.width - 0.5) * 14,
      rotationX: -(y / r.height - 0.5) * 14,
      y: -8,
      transformPerspective: 900,
      duration: 0.4,
      ease: 'power2.out',
    });
  };
  const onLeave = (e) => {
    gsap.to(e.currentTarget, { rotationX: 0, rotationY: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.6)' });
  };

  return (
    <section ref={root} className="relative overflow-hidden border-t border-ink/10 bg-gradient-to-b from-[#EEF3FB] via-[#E6EDF8] to-[#DCE6F5] py-[50px]">
      {/* construction pattern: steel truss + blueprint grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: PATTERN, backgroundSize: '320px 320px' }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-accent/15 blur-[110px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-brand/15 blur-[110px]" aria-hidden="true" />

      <div className="container-site relative">
        <div className="mx-auto max-w-3xl text-center">
          <div data-why-head className="flex justify-center">
            <SectionLabel index="07">Why Dhanush Infra</SectionLabel>
          </div>
          <h2 data-why-head className="title-flow h-display mt-6 text-[clamp(2.25rem,4.5vw,3.5rem)]">
            Promises we put <span className="text-accent">in writing.</span>
          </h2>
        </div>

        <div data-why-grid className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {commitments.map((c, i) => (
            <div
              key={c.title}
              data-why
              onPointerMove={onMove}
              onPointerLeave={onLeave}
              className="group relative overflow-hidden rounded-[1.75rem] border border-white bg-white/90 p-8 text-center shadow-[0_25px_60px_-28px_rgba(7,26,61,0.35)] backdrop-blur transition-shadow duration-500 will-change-transform hover:shadow-[0_45px_90px_-30px_rgba(7,26,61,0.55)] sm:p-9"
            >
              {/* top accent bar */}
              <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand to-accent transition-transform duration-500 group-hover:scale-x-100" />
              {/* spotlight */}
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: 'radial-gradient(320px circle at var(--mx) var(--my), rgba(29,95,216,0.14), transparent 60%)' }}
              />
              {/* faint number */}
              <span className="pointer-events-none absolute right-5 top-3 font-display text-6xl font-extrabold text-ink/[0.05]">
                {String(i + 1).padStart(2, '0')}
              </span>

              <span
                className="relative mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-brand to-accent text-white shadow-[0_15px_30px_-10px_rgba(29,95,216,0.6)] ring-8 ring-accent/10 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
              >
                <Icon name={c.icon} className="h-7 w-7" />
              </span>
              <h3 className="relative mt-7 font-display text-3xl font-bold uppercase leading-none">
                {c.title}
              </h3>
              <p className="relative mx-auto mt-3 max-w-xs leading-relaxed text-ink/65">
                {c.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
