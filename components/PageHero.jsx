'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { gsap, useGSAP, onReady } from '@/lib/gsap';

/** Dark header used at the top of every inner page. */
/** `image` (optional) shows a photo behind the header, e.g. the service photo on service pages. */
export default function PageHero({ eyebrow, title, intro, crumbs = [], image, children }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap
          .timeline({ paused: true, defaults: { ease: 'power4.out' } })
          .from('[data-ph-line]', { yPercent: 110, duration: 1.1, stagger: 0.08 })
          .from('[data-ph-bg]', { scale: 1.15, duration: 2.2, ease: 'power2.out' }, 0)
          .from('[data-ph-fade]', { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.08 }, '-=0.8');
        return onReady(() => tl.play());
      });
    },
    { scope: root }
  );

  const words = String(title).split(' ');

  return (
    <section ref={root} className="relative isolate overflow-hidden bg-ink pb-20 pt-40 text-concrete sm:pb-20 sm:pt-48">
      {image && (
        <>
          <div
            data-ph-bg
            className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center"
            style={{ backgroundImage: `url(${image})` }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/45"
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-ink/80 to-transparent" aria-hidden="true" />
        </>
      )}
      <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 -top-32 -z-0 h-[30rem] w-[30rem] rounded-full bg-accent/25 blur-[120px]" aria-hidden="true" />

      <div className="container-site relative">
        {crumbs.length > 0 && (
          <nav data-ph-fade aria-label="Breadcrumb" className="eyebrow mb-6 flex flex-wrap items-center gap-2 text-concrete/50">
            {crumbs.map((c, i) => (
              <span key={c.label} className="flex items-center gap-2">
                {c.href ? (
                  <Link href={c.href} className="hover:text-accent">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-concrete/85">{c.label}</span>
                )}
                {i < crumbs.length - 1 && <span>/</span>}
              </span>
            ))}
          </nav>
        )}

        {eyebrow && (
          <p data-ph-fade className="eyebrow mb-4 flex items-center gap-3 text-accent">
            <span className="h-px w-10 bg-accent" /> {eyebrow}
          </p>
        )}

        <h1 className="h-display max-w-5xl text-[clamp(2.25rem,6vw,3.5rem)]">
          {words.map((w, i) => (
            <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-[0.05em] align-top">
              <span data-ph-line className={`inline-block ${i === words.length - 1 ? 'text-accent' : ''}`}>
                {w}
              </span>
            </span>
          ))}
        </h1>

        {intro && (
          <p data-ph-fade className="mt-6 max-w-2xl text-base leading-relaxed text-concrete/70 sm:text-lg">
            {intro}
          </p>
        )}

        {children && (
          <div data-ph-fade className="mt-8 flex flex-wrap gap-3">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
