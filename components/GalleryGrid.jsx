'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger } from '@/lib/gsap';
import { gallery, galleryFilters } from '@/lib/data';
import Photo from './Photo';
import Icon from './Icon';

const shapes = ['aspect-[4/5]', 'aspect-square', 'aspect-[4/3]', 'aspect-[3/4]', 'aspect-[5/4]'];

export default function GalleryGrid() {
  const root = useRef(null);
  const [filter, setFilter] = useState('All');
  const [index, setIndex] = useState(null); // lightbox index within `list`
  const prevFilter = useRef(filter);

  const list = filter === 'All' ? gallery : gallery.filter((g) => g.category === filter);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const first = prevFilter.current === filter;
        prevFilter.current = filter;
        gsap.from('[data-tile]', {
          y: first ? 60 : 30,
          autoAlpha: 0,
          duration: first ? 1 : 0.6,
          stagger: 0.05,
          ease: 'power3.out',
          onComplete: () => ScrollTrigger.refresh(),
        });
      });
    },
    { scope: root, dependencies: [filter], revertOnUpdate: true }
  );

  return (
    <section ref={root} className="py-14 sm:py-20">
      <div className="container-site">
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Filter gallery">
          {galleryFilters.map((f) => (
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

        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {list.map((g, i) => (
            <button
              key={g.src}
              type="button"
              data-tile
              onClick={() => setIndex(i)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-[1.5rem] text-left"
              aria-label={`Open ${g.title}`}
            >
              <Photo
                src={g.src}
                alt={g.title}
                tone={g.tone}
                className={`${shapes[i % shapes.length]} w-full`}
                innerClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
              <span className="absolute right-4 top-4 grid h-10 w-10 scale-75 place-items-center rounded-full bg-concrete/90 text-ink opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                <Icon name="expand" className="h-4 w-4" />
              </span>
              <span className="absolute inset-x-0 bottom-0 p-5 text-concrete">
                <span className="eyebrow block text-accent">{g.category}</span>
                <span className="mt-1 block font-display text-2xl font-bold uppercase leading-none">{g.title}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {index !== null && <Lightbox items={list} index={index} setIndex={setIndex} />}
    </section>
  );
}

function Lightbox({ items, index, setIndex }) {
  const root = useRef(null);
  const frame = useRef(null);
  const item = items[index];

  const close = useCallback(() => {
    gsap.to(root.current, { autoAlpha: 0, duration: 0.25, onComplete: () => setIndex(null) });
  }, [setIndex]);
  const go = useCallback((d) => setIndex((i) => (i + d + items.length) % items.length), [items.length, setIndex]);

  useGSAP(
    () => {
      gsap.from(root.current, { autoAlpha: 0, duration: 0.3 });
    },
    { scope: root }
  );
  useGSAP(
    () => {
      gsap.fromTo(frame.current, { autoAlpha: 0, scale: 0.96 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'power3.out' });
    },
    {
    dependencies: [index],
    scope: root,
  });

  useEffect(() => {
    window.__lenis?.stop();
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.__lenis?.start();
    };
  }, [close, go]);

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[80] flex flex-col bg-ink/95 p-4 text-concrete backdrop-blur sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-sm text-concrete/60">
          {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </span>
        <button type="button" onClick={close} className="grid h-11 w-11 place-items-center rounded-full bg-concrete/10 hover:bg-accent hover:text-white" aria-label="Close">
          <Icon name="close" className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center py-4" onMouseDown={(e) => e.target === e.currentTarget && close()}>
        <div ref={frame} className="w-full max-w-5xl">
          <Photo src={item.src} alt={item.title} tone={item.tone} className="aspect-[16/10] max-h-[72svh] w-full rounded-[1.5rem]" />
          <div className="mt-4 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-accent">{item.category}</p>
              <p className="font-display text-3xl font-bold uppercase leading-none">{item.title}</p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => go(-1)}
          className="absolute left-0 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-concrete/10 hover:bg-accent hover:text-white sm:left-2"
          aria-label="Previous image"
        >
          <Icon name="chevronLeft" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          className="absolute right-0 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-concrete/10 hover:bg-accent hover:text-white sm:right-2"
          aria-label="Next image"
        >
          <Icon name="chevronRight" />
        </button>
      </div>
    </div>
  );
}
