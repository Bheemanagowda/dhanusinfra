'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { stats, getService } from '@/lib/data';
import Icon from './Icon';

// Background photo — taken from a service in lib/data.js (change the slug to use another one)
const STATS_BG = getService('commercial-construction')?.image;

// plain = no thousands separator (used for the year, e.g. 2005)
const fmt = (v, d = 0, plain = false) =>
  plain ? String(Math.round(v)) : v.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d });

export default function Stats() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('[data-stat]').forEach((el) => {
          const target = parseFloat(el.dataset.value);
          const decimals = parseInt(el.dataset.decimals || '0', 10);
          const plain = el.dataset.plain === 'true';
          const from = plain ? target - 25 : 0; // the year counts up from 1980, not from 0
          const obj = { v: from };
          gsap.to(obj, {
            v: target,
            duration: 2.2,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%' },
            onStart: () => (el.textContent = fmt(from, decimals, plain)),
            onUpdate: () => (el.textContent = fmt(obj.v, decimals, plain)),
          });
        });
        gsap.from('[data-stat-head]', {
          y: 30,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: root.current, start: 'top 80%' },
        });
        gsap.from('[data-stat-item]', {
          y: 50,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: root.current, start: 'top 80%' },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative isolate overflow-hidden bg-ink py-[50px] text-concrete" aria-label="Dhanush Infra in numbers">
      {/* background photo + navy overlay */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: STATS_BG ? `url(${STATS_BG})` : undefined }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-ink/90 via-ink/85 to-ink/95" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-40" aria-hidden="true" />
      {/* title */}
      <div className="container-site relative mb-10 text-center">
        <p data-stat-head className="eyebrow flex items-center justify-center gap-3 text-accent">
          <span className="h-px w-10 bg-accent" /> Since 2005 <span className="h-px w-10 bg-accent" />
        </p>
        <h2 data-stat-head className="title-flow title-flow-light h-display mt-4 text-[clamp(2.25rem,4.5vw,3.5rem)]">
          Our <span className="text-accent">achievements.</span>
        </h2>
      </div>

      <div className="container-site relative grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            data-stat-item
            className="group flex flex-col items-center rounded-[1.5rem] border border-concrete/15 bg-ink/50 px-4 py-8 backdrop-blur-md text-center transition-colors duration-300 hover:border-accent/60 sm:px-6"
          >
            {s.icon && (
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand to-accent text-white shadow-[0_15px_30px_-10px_rgba(29,95,216,0.6)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                <Icon name={s.icon} className="h-7 w-7" />
              </span>
            )}
            <p className="h-display mt-5 flex items-start text-[clamp(2.75rem,5vw,4.5rem)]">
              <span data-stat data-value={s.value} data-decimals={s.decimals || 0} data-plain={s.plain ? 'true' : 'false'} className="tabular-nums">
                {fmt(s.value, s.decimals || 0, s.plain)}
              </span>
              <span className="text-accent">{s.suffix}</span>
            </p>
            <p className="eyebrow mt-2 text-concrete/60">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}