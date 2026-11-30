'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { services, site } from '@/lib/data';
import { useReveal } from '@/lib/useReveal';
import SectionLabel from './SectionLabel';
import SiteLogo from './SiteLogo';
import Photo from './Photo';
import Icon from './Icon';

const pillars = [
  {
    icon: 'chart',
    title: 'Our mission',
    text: 'To deliver commercial buildings, facades and interiors that are safe, durable and finished on time — with honest pricing and clear communication at every stage.',
  },
  {
    icon: 'building',
    title: 'Our vision',
    text: "To be Bengaluru's most trusted single-window partner for construction, facade and glazing work — the team clients call first and recommend most.",
  },
  {
    icon: 'shield',
    title: 'Our promise',
    text: 'One accountable team from site survey to handover. Quality materials, trained installers, and support long after the project is complete.',
  },
];

export default function AboutContent() {
  const root = useRef(null);
  useReveal(root);

  return (
    <div ref={root}>
      {/* ── who we are ── */}
      <section className="py-16 sm:py-24">
        <div className="container-site grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div data-reveal>
              <SectionLabel index="01">Who we are</SectionLabel>
            </div>
            <h2 data-reveal className="title-flow h-display mt-6 text-[clamp(2.25rem,4.5vw,3.5rem)]">
              Introducing <span className="text-accent">Dhanush Enterprises.</span>
            </h2>
            <p data-reveal className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-white">
              Established 2005 · Aluminium &amp; Glass Work
            </p>
            <div data-reveal className="mt-6 space-y-4 text-[17px] leading-relaxed text-ink/70">
              <p>
                We introduce ourselves as <strong className="text-ink">Dhanush Enterprises</strong>, a young company
                established in 2005 with a vision to excel in the business of satisfaction. We focus on customer delight
                and service, providing products that withstand the test of time without compromise. Our core business is
                aluminium and glass work, with the aim of providing the best of our services to our clients.
              </p>
              <p>
                We are experienced in aluminium fabrication, with a team of skilled workmen, technicians and
                professionals who take every project to completion with perfection and on schedule.
              </p>
            </div>
            <div data-reveal className="mt-8 flex flex-wrap gap-3">
              <Link href="/services" className="btn-accent">
                Our services <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="btn-ghost">
                Contact us
              </Link>
            </div>
          </div>

          <div data-reveal className="relative lg:col-span-6">
            <Photo src="/images/projects/basavanagudi.webp" alt="Glass facade project completed by Dhanush Enterprises in Basavanagudi" className="aspect-[4/3] w-full rounded-[2rem]" />
            <div className="absolute -bottom-6 left-6 rounded-2xl bg-white p-3 shadow-xl sm:left-8">
              <SiteLogo className="h-12 !p-0 !shadow-none !ring-0 sm:h-14" />
            </div>
          </div>
        </div>
      </section>

      {/* ── mission / vision / promise ── */}
      <section className="bg-ink py-16 text-concrete sm:py-24">
        <div className="container-site">
          <div data-reveal>
            <SectionLabel index="02" light>
              What drives us
            </SectionLabel>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {pillars.map((p) => (
              <div key={p.title} data-reveal className="rounded-[1.75rem] border border-concrete/10 bg-coal p-7 sm:p-8">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent text-white">
                  <Icon name={p.icon} className="h-7 w-7" />
                </span>
                <h3 className="mt-8 font-display text-3xl font-bold uppercase leading-none">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-concrete/65">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── what we do ── */}
      <section className="py-16 sm:py-24">
        <div className="container-site">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div data-reveal>
                <SectionLabel index="03">What we do</SectionLabel>
              </div>
              <h2 data-reveal className="title-flow h-display mt-6 text-[clamp(2.5rem,5.5vw,4.75rem)]">
                {services.length} services, <span className="text-accent">one partner.</span>
              </h2>
            </div>
            <Link data-reveal href="/services" className="inline-flex items-center gap-2 font-semibold hover:text-accent">
              View all services <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={s.href}
                data-reveal
                className="group flex items-center gap-4 rounded-2xl border border-ink/10 bg-white/70 p-3 pr-5 transition-colors hover:border-accent"
              >
                <Photo src={s.image} alt={s.title} tone={s.tone} className="h-16 w-20 shrink-0 rounded-xl" />
                <span className="flex-1 font-display text-xl font-bold uppercase leading-tight">{s.title}</span>
                <Icon name="arrow" className="h-4 w-4 text-accent transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
