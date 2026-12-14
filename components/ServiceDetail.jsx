'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { services, serviceSteps, getService, site, gallery } from '@/lib/data';
import { useReveal } from '@/lib/useReveal';
import PageHero from './PageHero';
import ServiceSidebar from './ServiceSidebar';
import EnquiryModal from './EnquiryModal';
import Photo from './Photo';
import Icon from './Icon';

import { primaryPhone } from '@/lib/contact';

// Extra photos shown in the image slider on a service page (after the main service photo).
// Files live in /public/images/services/<folder>/1.webp, 2.webp …
const serviceGallery = {
  'glass-partition-patch-fitting': [1, 2, 3].map((n) => `/images/services/glass-partition/${n}.webp`),
  'lift-glazing-work': [1, 2].map((n) => `/images/services/lift-glazing-work/${n}.webp`),  'skylights-and-patch-fittings': Array.from({length:4},(_,n)=>`/images/services/skylights-and-patch-fittings/${n+1}.webp`),
  // railings: 1.webp … 51.webp
  railings: Array.from({ length: 51 }, (_, n) => `/images/services/railings/${n + 1}.webp`),
  'pre-engineered-buildings': Array.from(
  { length: 8 },
  (_, n) => `/images/services/pre-engineering/${n + 1}.webp`
),
};

// Gallery tab (lib/data.js → gallerySets) used for each service page slider.
// Photos come from /public/images/completed-projects/<folder>/ — the same photos as the Gallery page.
const serviceGalleryTab = {
  'commercial-construction': 'commercial-construction',
  'pre-engineered-buildings': 'peb',
  'facade-and-glazing': 'facade-glazing',
  'commercial-interiors': 'commercial-interior',
  'acp-cladding': 'acp-cladding',
  'structural-glazing': 'structural-glazing',
  'fundermax-panelling': 'fundermax-panelling',
  'upvc-and-turnkey-projects': 'upvc',
  'aluminium-fabrication': 'aluminium-fabrication',
  'semi-unitized-system': 'semi-unitized-system',
  'skylights-and-patch-fittings': 'skylight-patch-fittings',
  railings: 'railings',
  'lift-glazing-work': 'lifts',
  'glass-partition-patch-fitting': 'glass-partition',
};

// Videos shown in the "Watch our work" section of a service page.
// Files live in /public/video/<folder>/1.mp4, 2.mp4 …
const serviceVideos = {
  'shower-cubicles': Array.from({ length: 3 }, (_, n) => `/video/shower-cubicle/${n + 1}.mp4`),
  'glass-partition-patch-fitting': Array.from({ length: 2 }, (_, n) => `/video/glass-partition/${n + 1}.mp4`),

};

export default function ServiceDetail({ slug }) {
  const s = getService(slug);
  const root = useRef(null);
  const [enquiry, setEnquiry] = useState(false);
  const [zoom, setZoom] = useState(null);
  // completed-project photos for this service (falls back to the old services/<folder> photos)
  const tabPhotos = (gallery || []).filter((g) => g.category === serviceGalleryTab[slug]).map((g) => g.src);
  const photos = tabPhotos.length ? tabPhotos : serviceGallery[slug] || [];
  const slides = [...new Set([s.image, ...photos].filter(Boolean))];
  const videos = serviceVideos[slug] || [];
  const swiperRef = useRef(null);
  // Swiper's loop mode re-orders slides in the browser, so the slider is only
  // rendered after mount (avoids the hydration mismatch error).
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useReveal(root, [slug]);

  const i = services.findIndex((x) => x.slug === slug);
  const prev = services[(i - 1 + services.length) % services.length];
  const next = services[(i + 1) % services.length];
  const open = () => setEnquiry(true);

  return (
    <>
      <PageHero
        eyebrow="Our services"
        title={s.title}
        image={s.image}
        intro={s.short}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: s.title },
        ]}
      >
        <button type="button" onClick={open} className="btn-accent">
          Enquire now <Icon name="arrow" className="h-4 w-4" />
        </button>
        <a href={primaryPhone.href} className="btn border border-concrete/30 text-concrete hover:bg-concrete hover:text-ink">
          <Icon name="phone" className="h-4 w-4" /> {primaryPhone.label}
        </a>
      </PageHero>

      <div ref={root} className="container-site grid grid-cols-1 gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:gap-12">
        {/* sidebar (below content on mobile) */}
        <div className="order-last lg:order-first lg:col-span-4 xl:col-span-3">
          <ServiceSidebar active={slug} onEnquire={open} />
        </div>

        {/* main content */}
        <article className="space-y-16 lg:col-span-8 xl:col-span-9">
          {/* image slider — main service photo + extra work photos */}
          <div data-reveal className="relative overflow-hidden rounded-[1.75rem]">
            {!mounted ? (
              <Photo src={slides[0]} alt={s.title} tone={s.tone} icon={s.icon} className="aspect-[16/9] w-full" />
            ) : (
            <Swiper
              modules={[Autoplay, Pagination]}
              onSwiper={(sw) => (swiperRef.current = sw)}
              slidesPerView={1}
              loop={slides.length > 1}
              speed={800}
              autoplay={slides.length > 1 ? { delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true } : false}
              pagination={{ clickable: true, dynamicBullets: true }}
              className="service-slider aspect-[16/9] w-full [&_.swiper-pagination-bullet-active]:!bg-white [&_.swiper-pagination-bullet]:!bg-white/70 [&_.swiper-pagination]:!bottom-auto [&_.swiper-pagination]:!top-4"
            >
              {slides.map((src, k) => (
                <SwiperSlide key={`${src}-${k}`}>
                  <button
                    type="button"
                    onClick={() => setZoom(src)}
                    className="group block h-full w-full"
                    aria-label={`View ${s.title} photo ${k + 1}`}
                  >
                    <Photo
                      src={src}
                      alt={`${s.title} — photo ${k + 1}`}
                      tone={s.tone}
                      icon={k === 0 ? s.icon : undefined}
                      className="h-full w-full"
                      innerClassName="transition-transform duration-700 group-hover:scale-105"
                    />
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>
            )}

            {mounted && slides.length > 1 && (
              <div className="absolute bottom-4 right-4 z-10 flex gap-2 sm:bottom-6 sm:right-6">
                <button
                  type="button"
                  onClick={() => swiperRef.current?.slidePrev()}
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/90 text-ink shadow-lg backdrop-blur transition-colors hover:bg-accent hover:text-white"
                  aria-label="Previous photo"
                >
                  <Icon name="chevronLeft" className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => swiperRef.current?.slideNext()}
                  className="grid h-11 w-11 place-items-center rounded-full bg-accent text-white shadow-lg transition-colors hover:bg-ink"
                  aria-label="Next photo"
                >
                  <Icon name="chevronRight" className="h-5 w-5" />
                </button>
              </div>
            )}

            <div className="pointer-events-none absolute bottom-4 left-4 z-10 flex max-w-[65%] flex-wrap gap-2 sm:bottom-6 sm:left-6">
              {s.points.map((p) => (
                <span key={p} className="rounded-full bg-concrete/90 px-3 py-1.5 text-xs font-semibold backdrop-blur">
                  {p}
                </span>
              ))}
            </div>
          </div>

          <section data-reveal>
            <h2 className="h-display text-[clamp(2.25rem,4.5vw,3.75rem)]">Overview</h2>
            <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-ink/70">
              {s.intro.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <button type="button" onClick={open} className="btn-accent mt-8">
              Enquire about {s.title} <Icon name="arrow" className="h-4 w-4" />
            </button>
          </section>

          {videos.length > 0 && (
            <section data-reveal>
              <h2 className="h-display text-[clamp(2.25rem,4.5vw,3.75rem)]">
                Watch our <span className="text-accent">work</span>
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {videos.map((src, k) => (
                  <div key={src} className="overflow-hidden rounded-2xl bg-ink shadow-lg">
                    <video
                      src={src}
                      controls
                      muted
                      playsInline
                      preload="metadata"
                      className="aspect-[3/4] w-full bg-ink object-cover"
                      aria-label={`${s.title} video ${k + 1}`}
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          <section data-reveal>
            <h2 className="h-display text-[clamp(2.25rem,4.5vw,3.75rem)]">
              What we <span className="text-accent">offer</span>
            </h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {s.features.map((f) => (
                <li key={f} className="flex items-start gap-3 rounded-2xl border border-ink/10 bg-white/60 p-4">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-white">
                    <Icon name="check" className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <span className="font-medium">{f}</span>
                </li>
              ))}
            </ul>
          </section>

          <section data-reveal>
            <h2 className="h-display text-[clamp(2.25rem,4.5vw,3.75rem)]">Where it&apos;s used</h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {s.applications.map((a) => (
                <span key={a} className="rounded-full border border-ink/15 px-4 py-2 text-sm font-medium">
                  {a}
                </span>
              ))}
            </div>
          </section>

          <section data-reveal>
            <h2 className="h-display text-[clamp(2.25rem,4.5vw,3.75rem)]">How we work</h2>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {serviceSteps.map((st, k) => (
                <li key={st.title} className="rounded-2xl bg-ink p-6 text-concrete">
                  <span className="font-mono text-sm text-accent">0{k + 1}</span>
                  <p className="mt-3 font-display text-2xl font-bold uppercase leading-none">{st.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-concrete/65">{st.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* enquiry banner */}
          <section data-reveal className="relative overflow-hidden rounded-[1.75rem] bg-accent p-7 text-white sm:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="eyebrow text-white/75">Free site visit &amp; quotation</p>
                <p className="h-display mt-2 text-[clamp(2rem,4vw,3.25rem)]">Interested in {s.title}?</p>
              </div>
              <button type="button" onClick={open} className="btn shrink-0 bg-ink text-concrete hover:bg-concrete hover:text-ink">
                Send enquiry <Icon name="arrowUpRight" className="h-4 w-4" />
              </button>
            </div>
          </section>

          {/* prev / next */}
          <nav data-reveal className="grid gap-4 sm:grid-cols-2" aria-label="More services">
            <Link href={prev.href} className="group rounded-2xl border border-ink/10 p-5 transition-colors hover:border-ink">
              <span className="eyebrow flex items-center gap-2 text-ink/50">
                <Icon name="chevronLeft" className="h-4 w-4" /> Previous
              </span>
              <span className="mt-2 block font-display text-2xl font-bold uppercase group-hover:text-accent">{prev.title}</span>
            </Link>
            <Link href={next.href} className="group rounded-2xl border border-ink/10 p-5 text-right transition-colors hover:border-ink">
              <span className="eyebrow flex items-center justify-end gap-2 text-ink/50">
                Next <Icon name="chevronRight" className="h-4 w-4" />
              </span>
              <span className="mt-2 block font-display text-2xl font-bold uppercase group-hover:text-accent">{next.title}</span>
            </Link>
          </nav>
        </article>
      </div>

      {zoom && (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-ink/90 p-4 backdrop-blur-sm"
          onClick={() => setZoom(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${s.title} photo`}
        >
          <button
            type="button"
            onClick={() => setZoom(null)}
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white text-ink"
            aria-label="Close"
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={zoom} alt={s.title} className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl" />
        </div>
      )}

      {enquiry && <EnquiryModal item={s} type="service" onClose={() => setEnquiry(false)} />}
    </>
  );
}