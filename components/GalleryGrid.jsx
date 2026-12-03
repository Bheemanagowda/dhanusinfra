
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger } from '@/lib/gsap';
import { gallery } from '@/lib/data';
import Photo from './Photo';
import Icon from './Icon';

export default function GalleryGrid() {
  const root = useRef(null);
  const [index, setIndex] = useState(null);

  const list = gallery || [];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-tile]', {
          y: 60,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root.current,
            start: 'top 80%',
          },
          onComplete: () => ScrollTrigger.refresh(),
        });
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="py-14 sm:py-20">
      <div className="container-site">

        {/* Gallery Images */}
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">

          {list.map((g, i) => (
            <button
              key={g.src}
              type="button"
              data-tile
              onClick={() => setIndex(i)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-[1.5rem] text-left"
              aria-label={`Open image ${i + 1}`}
            >
              <Photo
                src={g.src}
                alt={g.title || `Gallery image ${i + 1}`}
                tone={g.tone}
                className="aspect-[4/5] w-full"
                innerClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-110"
              />
            </button>
          ))}

        </div>

        {list.length === 0 && (
          <p className="py-16 text-center text-gray-500">
            No gallery images available.
          </p>
        )}

      </div>

      {/* Image Lightbox */}
      {index !== null && (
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
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={close}
          className="grid h-11 w-11 place-items-center rounded-full bg-concrete/10 hover:bg-accent hover:text-white"
          aria-label="Close"
        >
          <Icon name="close" className="h-5 w-5" />
        </button>
      </div>

      {/* Lightbox Image */}
      <div
        className="relative flex flex-1 items-center justify-center py-4"
        onMouseDown={(e) =>
          e.target === e.currentTarget && close()
        }
      >
        <div ref={frame} className="w-full max-w-3xl">
          <Photo
            src={item.src}
            alt={item.title || 'Gallery image'}
            tone={item.tone}
            className="aspect-[4/5] max-h-[72svh] w-full rounded-[1.5rem]"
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
