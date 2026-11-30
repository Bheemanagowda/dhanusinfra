'use client';

import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { gsap, useGSAP } from '@/lib/gsap';
import { testimonials } from '@/lib/data';
import Icon from './Icon';

// Points spread evenly over the globe (Fibonacci sphere) as [longitude, latitude]
const DOT_COUNT = 46;
const dots = Array.from({ length: DOT_COUNT }, (_, i) => {
  const y = 1 - (i / (DOT_COUNT - 1)) * 2;
  const lat = (Math.asin(y) * 180) / Math.PI;
  const lon = (i * 137.508) % 360;
  return [Math.round(lon), Math.round(lat * 0.85)];
});

/**
 * Testimonials: a wireframe globe keeps spinning in the background,
 * with an auto-playing Swiper slider of review cards in front of it.
 */
export default function TestimonialGlobe() {
  const root = useRef(null);
  const globe = useRef(null);
  const [globeSize] = useState(440);

  useGSAP(
    () => {
      // the globe always spins (slow, decorative)
      gsap.to(globe.current, { rotationY: 360, duration: 24, ease: 'none', repeat: -1 });
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.from('[data-t-in]', {
        y: 40,
        autoAlpha: 0,
        stagger: 0.1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-ink py-[80px] text-concrete">
      <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-50" aria-hidden="true" />

      {/* ── spinning wireframe globe (background) ── */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ perspective: '1600px' }} aria-hidden="true">
        <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[100px]" />
        {/* scale wrapper (separate from the tilt so both apply) */}
        <div className="scale-[0.65] sm:scale-[0.85] lg:scale-100" style={{ perspective: '1600px' }}>
          <div className="relative" style={{ width: globeSize, height: globeSize, transformStyle: 'preserve-3d', transform: 'rotateX(-16deg) rotateZ(8deg)' }}>
            <div className="absolute inset-[18%] rounded-full bg-gradient-to-br from-accent/30 to-brand/10 blur-xl" />
            <div ref={globe} className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
              {/* meridians */}
              {Array.from({ length: 12 }, (_, i) => (
                <div key={`m${i}`} className="absolute inset-0 rounded-full border border-[#6e9bff]/30" style={{ transform: `rotateY(${i * 15}deg)` }} />
              ))}
              {/* latitudes */}
              {[-60, -30, 0, 30, 60].map((lat) => {
                const d = globeSize * Math.cos((lat * Math.PI) / 180);
                return (
                  <div
                    key={`l${lat}`}
                    className={`absolute left-1/2 top-1/2 rounded-full border ${lat === 0 ? 'border-[#6e9bff]/70' : 'border-[#6e9bff]/25'}`}
                    style={{
                      width: d,
                      height: d,
                      marginLeft: -d / 2,
                      marginTop: -d / 2,
                      transform: `rotateX(90deg) translateZ(${(globeSize / 2) * Math.sin((lat * Math.PI) / 180)}px)`,
                    }}
                  />
                );
              })}
              {/* glowing location dots — these make the rotation easy to see */}
              {dots.map(([lon, lat], i) => (
                <span
                  key={`d${i}`}
                  className={`absolute left-1/2 top-1/2 -ml-1 -mt-1 h-2 w-2 rounded-full ${
                    i % 6 === 0 ? 'bg-white shadow-[0_0_12px_4px_rgba(255,255,255,0.7)]' : 'bg-[#6e9bff] shadow-[0_0_10px_3px_rgba(110,155,255,0.8)]'
                  }`}
                  style={{
                    transform: `rotateY(${lon}deg) rotateX(${lat}deg) translateZ(${globeSize / 2}px)`,
                    backfaceVisibility: 'hidden',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── title ── */}
      <div className="container-site relative text-center">
        <p data-t-in className="eyebrow flex items-center justify-center gap-3 text-accent">
          <span className="h-px w-10 bg-accent" /> What clients say <span className="h-px w-10 bg-accent" />
        </p>
        <h2 data-t-in className="title-flow title-flow-light h-display mt-4 text-[clamp(2.25rem,4.5vw,3.5rem)]">
          Trusted by clients, <span className="text-accent">all around.</span>
        </h2>
      </div>

      {/* ── slider ── */}
      <div data-t-in className="container-site relative mt-8">
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          loop
          speed={800}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
          autoplay={{ delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }}
          navigation={{ prevEl: '.t-prev', nextEl: '.t-next' }}
          pagination={{ el: '.t-dots', clickable: true }}
          className="!-mx-3 !px-3 !pb-8 !pt-2"
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i} className="!h-auto">
              <figure className="flex h-full flex-col rounded-[1.5rem] border border-white/60 bg-white/95 p-6 text-ink shadow-[0_30px_60px_-25px_rgba(0,0,0,0.6)] backdrop-blur">
                <div className="flex items-center justify-between">
                  <svg viewBox="0 0 32 24" className="h-6 w-8 text-accent" fill="currentColor" aria-hidden="true">
                    <path d="M0 24V14C0 6 4 1 12 0l1 4c-4 1-6 4-6 8h5v12zm19 0V14c0-8 4-13 12-14l1 4c-4 1-6 4-6 8h5v12z" />
                  </svg>
                  <span className="flex gap-0.5 text-[#F5B300]" aria-label="5 out of 5">
                    {Array.from({ length: 5 }, (_, k) => (
                      <svg key={k} viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                        <path d="m10 1.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
                      </svg>
                    ))}
                  </span>
                </div>
                <blockquote className="mt-4 flex-1 leading-relaxed text-ink/75">“{t.quote}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-ink/10 pt-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand font-display text-lg font-bold text-white">
                    {t.name.charAt(0)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{t.name}</span>
                    <span className="block truncate text-xs text-ink/55">{t.role}</span>
                  </span>
                  <span className="hidden shrink-0 rounded-full bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-accent xl:inline-block">
                    {t.service}
                  </span>
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* controls */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button type="button" className="t-prev grid h-12 w-12 place-items-center rounded-full bg-concrete/10 text-concrete transition hover:bg-accent hover:text-white" aria-label="Previous testimonial">
            <Icon name="chevronLeft" />
          </button>
          <div className="t-dots flex !w-auto items-center gap-2 [&_.swiper-pagination-bullet-active]:!w-[26px] [&_.swiper-pagination-bullet-active]:!bg-[#1d5fd8] [&_.swiper-pagination-bullet]:!m-0 [&_.swiper-pagination-bullet]:!h-2 [&_.swiper-pagination-bullet]:!w-2 [&_.swiper-pagination-bullet]:!rounded-full [&_.swiper-pagination-bullet]:!bg-white/40 [&_.swiper-pagination-bullet]:!opacity-100 [&_.swiper-pagination-bullet]:transition-all" />
          <button type="button" className="t-next grid h-12 w-12 place-items-center rounded-full bg-accent text-white transition hover:bg-concrete hover:text-ink" aria-label="Next testimonial">
            <Icon name="chevronRight" />
          </button>
        </div>
      </div>
    </section>
  );
}
