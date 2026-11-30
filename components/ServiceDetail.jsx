'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { services, serviceSteps, getService, site } from '@/lib/data';
import { useReveal } from '@/lib/useReveal';
import PageHero from './PageHero';
import ServiceSidebar from './ServiceSidebar';
import EnquiryModal from './EnquiryModal';
import Photo from './Photo';
import Icon from './Icon';

import { primaryPhone } from '@/lib/contact';
export default function ServiceDetail({ slug }) {
  const s = getService(slug);
  const root = useRef(null);
  const [enquiry, setEnquiry] = useState(false);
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
          <div data-reveal className="relative">
            <Photo src={s.image} alt={s.title} tone={s.tone} icon={s.icon} className="aspect-[16/9] w-full rounded-[1.75rem]" />
            <div className="absolute bottom-4 left-4 flex flex-wrap gap-2 sm:bottom-6 sm:left-6">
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

      {enquiry && <EnquiryModal item={s} type="service" onClose={() => setEnquiry(false)} />}
    </>
  );
}
