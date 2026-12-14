'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { gallery, galleryCategories } from '@/lib/data';
import Icon from './Icon';

// how many columns at each screen width
function columnsFor(width) {
  if (width >= 1024) return 4;
  if (width >= 640) return 3;
  return 2;
}

export default function GalleryGrid() {
  const root = useRef(null);
  const [tab, setTab] = useState('all');
  const [index, setIndex] = useState(null);
  const [cols, setCols] = useState(4);
  // photos whose file is missing are hidden automatically
  const [missing, setMissing] = useState(() => new Set());

  const markMissing = useCallback((src) => {
    setMissing((prev) => {
      if (prev.has(src)) return prev;
      const next = new Set(prev);
      next.add(src);
      return next;
    });
  }, []);

  const all = (gallery || []).filter((g) => !missing.has(g.src));
  const list = tab === 'all' ? all : all.filter((g) => g.category === tab);
  const countFor = (slug) => (slug === 'all' ? all.length : all.filter((g) => g.category === slug).length);
  const tabs = [{ slug: 'all', label: 'All' }, ...(galleryCategories || [])].filter((t) => countFor(t.slug) > 0);

  // spread photos across columns left → right, so the order stays 1, 2, 3, 4 …
  const columns = Array.from({ length: cols }, () => []);
  list.forEach((g, i) => columns[i % cols].push({ ...g, i }));

  // responsive column count
  useEffect(() => {
    const update = () => setCols(columnsFor(window.innerWidth));
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // catch images that failed before React was ready
  useEffect(() => {
    root.current?.querySelectorAll('img[data-gallery-img]').forEach((img) => {
      if (img.complete && img.naturalWidth === 0) markMissing(img.getAttribute('src'));
    });
  }, [markMissing, tab]);

  const changeTab = (slug) => {
    setIndex(null);
    setTab(slug);
  };

  return (
    <section ref={root} className="py-14 sm:py-20">
      <div className="container-site">
        {/* ── tabs ── */}
        <div
          className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
          role="tablist"
          aria-label="Gallery categories"
        >
          {tabs.map((t) => (
            <button
              key={t.slug}
              type="button"
              role="tab"
              aria-selected={tab === t.slug}
              onClick={() => changeTab(t.slug)}
              className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                tab === t.slug ? 'border-ink bg-ink text-concrete' : 'border-ink/20 bg-white hover:border-ink'
              }`}
            >
              {t.label}
              <span className={`font-mono text-[11px] ${tab === t.slug ? 'text-concrete/60' : 'text-ink/40'}`}>
                {countFor(t.slug)}
              </span>
            </button>
          ))}
        </div>

        {/* ── photos — each in its own natural shape (never cropped) ── */}
        <div key={tab} className="flex items-start gap-3 sm:gap-4">
          {columns.map((col, c) => (
            <div key={c} className="flex min-w-0 flex-1 flex-col gap-3 sm:gap-4">
              {col.map((g) => (
                <button
                  key={g.src}
                  type="button"
                  onClick={() => setIndex(g.i)}
                  className="group relative block w-full overflow-hidden rounded-2xl bg-sand text-left shadow-sm ring-1 ring-ink/5 transition-shadow hover:shadow-xl"
                  aria-label={`Open ${g.title}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    data-gallery-img
                    src={g.src}
                    alt={g.title}
                    loading="lazy"
                    decoding="async"
                    onError={() => markMissing(g.src)}
                    className="block h-auto min-h-[8rem] w-full transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-2 top-2 rounded-full bg-ink/75 px-2.5 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur">
                    {tab === 'all' ? `${g.categoryLabel} · ${g.number}` : g.number}
                  </span>
                  <span className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-ink opacity-0 shadow transition-opacity duration-300 group-hover:opacity-100">
                    <Icon name="expand" className="h-4 w-4" />
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>

        {list.length === 0 && (
          <p className="py-16 text-center text-gray-500">
            No gallery images available.
          </p>
        )}
      </div>

      {/* Image Lightbox */}
      {index !== null && list[index] && (
        <Lightbox
          items={list}
          index={index}
          setIndex={setIndex}
        />
      )}
    </section>
  );
}

function Lightbox({ items, index, setIndex }) {
  const root = useRef(null);
  const frame = useRef(null);
  const item = items[index];

  const close = useCallback(() => {
    gsap.to(root.current, {
      autoAlpha: 0,
      duration: 0.25,
      onComplete: () => setIndex(null),
    });
  }, [setIndex]);

  const go = useCallback(
    (d) => {
      setIndex((i) => (i + d + items.length) % items.length);
    },
    [items.length, setIndex]
  );

  useGSAP(
    () => {
      gsap.from(root.current, {
        autoAlpha: 0,
        duration: 0.3,
      });
    },
    { scope: root }
  );

  useGSAP(
    () => {
      gsap.fromTo(
        frame.current,
        { autoAlpha: 0, scale: 0.96 },
        {
          autoAlpha: 1,
          scale: 1,
          duration: 0.4,
          ease: 'power3.out',
        }
      );
    },
    {
      dependencies: [index],
      scope: root,
      revertOnUpdate: true,
    }
  );

  useEffect(() => {
    window.__lenis?.stop();
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };

    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      window.__lenis?.start();
    };
  }, [close, go]);

  if (!item) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[80] flex flex-col bg-ink/95 p-4 text-concrete backdrop-blur sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Gallery image"
      onMouseDown={(e) =>
        e.target === e.currentTarget && close()
      }
    >
      {/* Lightbox Header */}
      <div className="flex items-center justify-between gap-4">
        <p className="font-mono text-sm text-concrete/70">
          {item.categoryLabel} · Photo {item.number}
          <span className="ml-3 text-concrete/40">
            {index + 1} / {items.length}
          </span>
        </p>
        <button
          type="button"
          onClick={close}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-concrete/10 hover:bg-accent hover:text-white"
          aria-label="Close"
        >
          <Icon name="close" className="h-5 w-5" />
        </button>
      </div>

      {/* Lightbox Image — full photo, never cropped */}
      <div
        className="relative flex min-h-0 flex-1 items-center justify-center py-4"
        onMouseDown={(e) =>
          e.target === e.currentTarget && close()
        }
      >
        <div ref={frame} className="flex h-full w-full items-center justify-center px-14">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={item.src}
            src={item.src}
            alt={item.title}
            className="max-h-full max-w-full rounded-2xl object-contain shadow-2xl"
          />
        </div>

        {/* Previous Image */}
        <button
          type="button"
          onClick={() => go(-1)}
          className="absolute left-0 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-concrete/10 hover:bg-accent hover:text-white sm:left-2"
          aria-label="Previous image"
        >
          <Icon name="chevronLeft" />
        </button>

        {/* Next Image */}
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