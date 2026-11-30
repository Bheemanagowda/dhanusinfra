'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger, onReady } from '@/lib/gsap';
import { heroSlides } from '@/lib/data';
import Photo from './Photo';
import Icon from './Icon';

const DURATION = 6; // seconds per slide

// Banner photos for the hero (public/images/banner/). Falls back to the service photo.
const banners = {
  'commercial-construction': '/images/banner/commercial-construction.webp',
  'pre-engineered-buildings': '/images/banner/pre-engineered-buildings.webp',
  'facade-and-glazing': `/images/banner/${encodeURIComponent('facade-&-glazing.webp')}`,
  'acp-cladding': '/images/banner/acp-cladding.webp',
  'commercial-interiors': '/images/banner/commercial-interiors.webp',
};

export default function Hero() {
  const root = useRef(null);
  const current = useRef(0);
  const busy = useRef(false);
  const timer = useRef(null);
  const [active, setActive] = useState(0);

  const { contextSafe } = useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const slides = gsap.utils.toArray('[data-slide]');
      const images = gsap.utils.toArray('[data-image]');
      const bars = gsap.utils.toArray('[data-bar]');

      gsap.set(slides.slice(1), { autoAlpha: 0 });
      gsap.set(images.slice(1), { autoAlpha: 0 });
      gsap.set(bars, { scaleX: 0 });

      // progress bar of the active tab drives autoplay
      const startTimer = (i) => {
        timer.current?.kill();
        gsap.set(bars, { scaleX: 0 });
        if (reduce) return;
        timer.current = gsap.to(bars[i], {
          scaleX: 1,
          duration: DURATION,
          ease: 'none',
          onComplete: () => goTo((i + 1) % slides.length),
        });
      };

      const goTo = (next) => {
        const prev = current.current;
        if (next === prev || busy.current) return;
        busy.current = true;
        current.current = next;
        setActive(next);
        startTimer(next);

        const out = slides[prev];
        const inn = slides[next];

        if (reduce) {
          gsap.set(out, { autoAlpha: 0 });
          gsap.set(images[prev], { autoAlpha: 0 });
          gsap.set([inn, images[next]], { autoAlpha: 1 });
          busy.current = false;
          return;
        }

        const tl = gsap.timeline({ onComplete: () => (busy.current = false) });
        // text out → in
        tl.to(out.querySelectorAll('[data-word], [data-fx]'), { yPercent: -110, autoAlpha: 0, duration: 0.45, ease: 'power3.in', stagger: 0.02 })
          .set(out, { autoAlpha: 0 })
          .set(out.querySelectorAll('[data-word], [data-fx]'), { clearProps: 'all' })
          .set(inn, { autoAlpha: 1 })
          .from(inn.querySelectorAll('[data-word]'), { yPercent: 110, duration: 0.9, ease: 'power4.out', stagger: 0.05 })
          .from(inn.querySelectorAll('[data-fx]'), { y: 24, autoAlpha: 0, duration: 0.7, ease: 'power3.out', stagger: 0.07 }, '-=0.6');

        // image wipe in from the right with a zoom settle
        gsap.set(images[next], { autoAlpha: 1, zIndex: 2, clipPath: 'inset(0% 0% 0% 100%)' });
        gsap.set(images[prev], { zIndex: 1 });
        gsap.to(images[next], {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.2,
          ease: 'power4.inOut',
          onComplete: () => gsap.set(images[prev], { autoAlpha: 0 }),
        });
        gsap.fromTo(images[next].querySelector('[data-zoom]'), { scale: 1.25 }, { scale: 1.05, duration: DURATION + 1.5, ease: 'power2.out' });
      };

      // expose for buttons
      root.current.__goTo = goTo;

      // intro after preloader
      const intro = () => {
        if (!reduce) {
          gsap
            .timeline()
            .from(slides[0].querySelectorAll('[data-word]'), { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: 0.06 })
            .from(slides[0].querySelectorAll('[data-fx]'), { y: 24, autoAlpha: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08 }, '-=0.7')
            .from('[data-frame]', { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.3, ease: 'power4.inOut' }, 0)
            .fromTo(images[0].querySelector('[data-zoom]'), { scale: 1.3 }, { scale: 1.05, duration: DURATION + 1.5, ease: 'power2.out' }, 0)
            .from('[data-tab]', { y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.06 }, '-=5');
        }
        startTimer(0);
      };
      const stopReady = onReady(intro);

      // pause autoplay while the hero is off screen
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom top',
        onLeave: () => timer.current?.pause(),
        onEnterBack: () => timer.current?.resume(),
      });

      return () => {
        stopReady();
        st.kill();
        timer.current?.kill();
      };
    },
    { scope: root }
  );

  const go = contextSafe((i) => root.current?.__goTo?.(i));
  const step = (d) => go((current.current + d + heroSlides.length) % heroSlides.length);
  const pause = contextSafe(() => timer.current?.pause());
  const resume = contextSafe(() => timer.current?.resume());

  return (
    <section
      id="top"
      ref={root}
      className="relative isolate overflow-hidden bg-grid pb-8 pt-32 sm:pt-36 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:pb-10"
      aria-roledescription="carousel"
      aria-label="Our main services"
    >
      <div className="pointer-events-none absolute -right-40 top-20 -z-10 h-[38rem] w-[38rem] rounded-full bg-accent/20 blur-[120px]" aria-hidden="true" />

      <div className="container-site grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12" onMouseEnter={pause} onMouseLeave={resume}>
        {/* ── image (right on desktop, top on mobile) ── */}
        <div className="lg:order-2 lg:col-span-7">
          <div data-frame className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] shadow-[0_40px_80px_-30px_rgba(7,26,61,0.5)] sm:aspect-[16/10] lg:aspect-auto lg:h-[min(68vh,620px)] lg:rounded-[2.25rem]">
            {heroSlides.map((h, i) => (
              <div key={h.slug} data-image className={`absolute inset-0 ${i > 0 ? 'invisible' : ''}`} aria-hidden={active !== i}>
                <div data-zoom className="absolute inset-0 will-change-transform">
                  <Photo src={banners[h.slug] || h.service.image} alt={h.service.title} tone={h.service.tone} icon={h.service.icon} className="absolute inset-0 h-full w-full" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
              </div>
            ))}

            {/* overlay: counter + arrows */}
            <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-4 text-concrete sm:p-6">
              <p className="font-display text-5xl font-extrabold leading-none sm:text-7xl">
                {String(active + 1).padStart(2, '0')}
                <span className="text-2xl text-concrete/50 sm:text-3xl"> / {String(heroSlides.length).padStart(2, '0')}</span>
              </p>
              <div className="flex gap-2">
                <button type="button" onClick={() => step(-1)} className="grid h-11 w-11 place-items-center rounded-full bg-concrete/90 text-ink transition hover:bg-accent hover:text-white sm:h-12 sm:w-12" aria-label="Previous slide">
                  <Icon name="chevronLeft" className="h-5 w-5" />
                </button>
                <button type="button" onClick={() => step(1)} className="grid h-11 w-11 place-items-center rounded-full bg-accent text-white transition hover:bg-concrete sm:h-12 sm:w-12" aria-label="Next slide">
                  <Icon name="chevronRight" className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── text (left) — slides stacked in one grid cell ── */}
        <div className="grid lg:order-1 lg:col-span-5">
          {heroSlides.map((h, i) => {
            const words = h.headline.split(' ');
            return (
              <div
                key={h.slug}
                data-slide
                className={`[grid-area:1/1] ${i > 0 ? 'invisible' : ''}`}
                aria-hidden={active !== i}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${heroSlides.length}: ${h.service.title}`}
              >
                <p data-fx className="eyebrow mb-5 flex items-center gap-3 text-ink/60">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
                  {h.service.title}
                </p>
                {i === 0 ? (
                  <h1 className="h-display text-[clamp(2.9rem,6.2vw,6.25rem)]">
                    <Words words={words} />
                  </h1>
                ) : (
                  <h2 className="h-display text-[clamp(2.9rem,6.2vw,6.25rem)]">
                    <Words words={words} />
                  </h2>
                )}
                <p data-fx className="mt-5 max-w-lg text-base leading-relaxed text-ink/70 sm:text-lg">
                  {h.text}
                </p>
                <div data-fx className="mt-7 flex flex-wrap gap-3">
                  <Link href={h.service.href} className="btn-accent" tabIndex={active === i ? 0 : -1}>
                    Explore service <Icon name="arrow" className="h-4 w-4" />
                  </Link>
                  <Link href="/contact" className="btn-ghost" tabIndex={active === i ? 0 : -1}>
                    Get a quote
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── tabs with autoplay progress ── */}
      <div className="container-site mt-8 lg:mt-12">
        <div className="grid grid-cols-5 gap-2 sm:gap-4" role="tablist" aria-label="Choose a service">
          {heroSlides.map((h, i) => (
            <button
              key={h.slug}
              type="button"
              data-tab
              role="tab"
              aria-selected={active === i}
              onClick={() => go(i)}
              className="group text-left"
            >
              <span className="block h-[3px] overflow-hidden rounded-full bg-ink/15">
                <span data-bar className="block h-full origin-left rounded-full bg-accent" />
              </span>
              <span className={`mt-3 hidden items-baseline gap-2 transition-colors md:flex ${active === i ? 'text-ink' : 'text-ink/45 group-hover:text-ink'}`}>
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <span className="font-display text-lg font-bold uppercase leading-tight xl:text-xl">{h.service.title}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Words({ words }) {
  return words.map((w, k) => (
    <span key={k} className="mr-[0.2em] inline-block overflow-hidden pb-[0.06em] align-top">
      <span data-word className={`inline-block ${k === words.length - 1 ? 'text-accent' : ''}`}>
        {w}
      </span>
    </span>
  ));
}
