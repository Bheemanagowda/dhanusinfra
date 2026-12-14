'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { projects, projectFilters, getService } from '@/lib/data';
import Photo from './Photo';
import Icon from './Icon';
import SectionLabel from './SectionLabel';

/**
 * Home: heading + first 6 projects.
 * Projects pages: `page` → full list. `status` = 'completed' | 'ongoing' limits the list,
 * `heading` shows a small title row, `filters` toggles the category buttons.
 */
export default function Projects({ page = false, status, heading, filters = true }) {
  const root = useRef(null);
  const grid = useRef(null);
  const [filter, setFilter] = useState('All');
  const prevFilter = useRef(filter);

  const base = status ? projects.filter((p) => p.status === status) : projects;
  const cats = projectFilters.filter((f) => f === 'All' || base.some((p) => p.category === f));
  const all = filter === 'All' ? base : base.filter((p) => p.category === filter);
  const list = page ? all : all.slice(0, 6);

  // Image popup — click a project to open, ✕ / Esc / background click to close
  const [active, setActive] = useState(null); // index in `list`, or null
  const current = active === null ? null : list[active];
  const close = () => setActive(null);
  const showPrev = () => setActive((a) => (a - 1 + list.length) % list.length);
  const showNext = () => setActive((a) => (a + 1) % list.length);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop?.();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      window.__lenis?.start?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, list.length]);

  // Entrance on scroll
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-proj-head]', {
          y: 40,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: root.current, start: 'top 70%' },
        });
        gsap.from('[data-card]', {
          y: 80,
          autoAlpha: 0,
          duration: 1.1,
          ease: 'power4.out',
          stagger: 0.1,
          scrollTrigger: { trigger: grid.current, start: 'top 80%' },
        });
      });
    },
    { scope: root }
  );

  // Re-animate when filter changes
  useGSAP(
    () => {
      if (prevFilter.current === filter) return;
      prevFilter.current = filter;
      gsap.fromTo(
        '[data-card]',
        { y: 40, autoAlpha: 0, scale: 0.97 },
        { y: 0, autoAlpha: 1, scale: 1, duration: 0.7, ease: 'power3.out', stagger: 0.06, onComplete: () => ScrollTrigger.refresh() }
      );
    },
    { dependencies: [filter], scope: grid }
  );

  return (
    <section id={page ? undefined : 'projects'} ref={root} className={`bg-sand/50 ${page ? 'py-14 sm:py-20' : 'py-[50px]'}`}>
      <div className="container-site">
        <div
          className={
            page
              ? 'flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between'
              : 'flex flex-col items-center gap-8 text-center'
          }
        >
          {page ? (
            <div data-proj-head>
              {heading && (
                <h2 className="h-display flex items-center gap-4 text-[clamp(2.25rem,5vw,4rem)]">
                  {status === 'ongoing' && <span className="h-3 w-3 animate-pulse rounded-full bg-accent" />}
                  {heading}
                  <span className="font-mono text-base font-normal text-ink/40">({base.length})</span>
                </h2>
              )}
            </div>
          ) : (
          <div className="mx-auto max-w-3xl">
            <div data-proj-head className="flex justify-center">
              <SectionLabel index="04">Selected work</SectionLabel>
            </div>
            <h2 data-proj-head className="title-flow h-display mt-6 text-[clamp(2.25rem,4.5vw,3.5rem)]">
              Built by us.
              <br />
              Used by <span className="text-accent">you.</span>
            </h2>
          </div>
          )}

          {filters && cats.length > 2 && (
          <div
            data-proj-head
            className={`-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 ${page ? '' : 'sm:justify-center'}`}
            role="tablist"
            aria-label="Filter projects"
          >
            {cats.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
                  filter === f ? 'border-ink bg-ink text-concrete' : 'border-ink/20 hover:border-ink'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          )}
        </div>

        <div ref={grid} className={`${page && !heading && !(filters && cats.length > 2) ? '' : 'mt-10'} grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6`}>
          {list.map((p, i) => (
            <article
              key={`${p.status}-${p.title}-${i}`}
              data-card
              className={`group relative cursor-pointer overflow-hidden rounded-[1.75rem] ${i % 3 === 1 ? 'lg:mt-12' : ''}`}
            >
              <Photo
                src={p.image}
                alt={`${p.title} — ${p.location}`}
                tone={p.tone}
                icon={getService(p.service)?.icon}
                className="aspect-[4/5] w-full"
                innerClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
              <span className="absolute left-5 top-5 flex flex-col items-start gap-2">
                <span className="rounded-full bg-concrete/90 px-3 py-1 font-mono text-[11px] uppercase tracking-wider backdrop-blur">
                  {getService(p.service)?.title || p.category}
                </span>
                {p.status === 'ongoing' && (
                  <span className="flex items-center gap-2 rounded-full bg-accent px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" /> Ongoing
                  </span>
                )}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6 text-concrete">
                <p className="font-mono text-xs text-concrete/70">{p.location}</p>
                <h3 className="mt-2 font-display text-3xl font-bold uppercase leading-none">{p.title}</h3>
                <p className="mt-3 max-h-10 overflow-hidden text-sm text-concrete/75 transition-all duration-500 lg:max-h-0 lg:opacity-0 lg:group-hover:max-h-10 lg:group-hover:opacity-100">
                  {p.meta}
                </p>
                {p.status === 'ongoing' && (
                  <div className="mt-4">
                    <div className="flex justify-between font-mono text-[11px] uppercase tracking-wider text-concrete/70">
                      <span>Progress</span>
                      <span>{p.progress}%</span>
                    </div>
                    <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-concrete/20">
                      <div className="h-full rounded-full bg-accent" style={{ width: `${p.progress}%` }} />
                    </div>
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActive(i)}
                className="absolute inset-0"
                aria-label={`View photo — ${p.title}`}
              />
            </article>
          ))}
        </div>

        {!page && (
          <div className="mt-16 flex flex-wrap justify-center gap-3 lg:mt-24">
            <Link href="/projects/completed" className="btn-ghost">
              Completed projects <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>

      {/* ── image popup ── */}
      {current && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm sm:p-8"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-accent hover:text-white sm:right-6 sm:top-6"
            aria-label="Close"
          >
            <Icon name="close" className="h-5 w-5" />
          </button>

          {list.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                className="absolute left-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink transition-colors hover:bg-accent hover:text-white sm:left-6"
                aria-label="Previous project"
              >
                <Icon name="chevronLeft" className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                className="absolute right-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-accent text-white transition-colors hover:bg-white hover:text-ink sm:right-6"
                aria-label="Next project"
              >
                <Icon name="chevronRight" className="h-6 w-6" />
              </button>
            </>
          )}

          <figure className="flex max-h-full w-full max-w-5xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={current.image}
              src={current.image}
              alt={`${current.title} — ${current.location}`}
              className="max-h-[75vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
            />
            <figcaption className="mt-5 text-center text-concrete">
              <p className="font-mono text-xs text-concrete/60">{current.location}</p>
              <p className="mt-2 font-display text-2xl font-bold uppercase leading-none sm:text-3xl">{current.title}</p>
              {current.meta && <p className="mt-2 text-sm text-concrete/70">{current.meta}</p>}
              <p className="mt-3 font-mono text-xs text-concrete/40">
                {active + 1} / {list.length}
              </p>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}