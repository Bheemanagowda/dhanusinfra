'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { clients, services } from '@/lib/data';
import ClientLogo from './ClientLogo';
import SectionLabel from './SectionLabel';
import Icon from './Icon';

const SHOW = 10; // number of client logos on the home page

/** Home-page clients: title on the left, 10 client logos on the right. Each opens the Clients page. */
export default function Clients() {
  const root = useRef(null);
  const list = clients.slice(0, SHOW);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-cl-head]', {
          y: 40,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: root.current, start: 'top 75%' },
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="clients" ref={root} className="relative overflow-hidden py-[50px]">
      <div className="pointer-events-none absolute -right-40 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-accent/10 blur-[110px]" aria-hidden="true" />

      <div className="container-site relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* ── left: title ── */}
        <div className="lg:col-span-5">
          <div data-cl-head>
            <SectionLabel index="05">Our clients</SectionLabel>
          </div>
          <h2 data-cl-head className="title-flow h-display mt-6 text-[clamp(2.25rem,4.5vw,3.5rem)]">
            Our valuable
            <br />
            <span className="text-accent">customers.</span>
          </h2>
          <p data-cl-head className="mt-5 max-w-md leading-relaxed text-ink/65">
            Developers, corporates, hospitals, retailers and manufacturers rely on us for construction, facades and
            interiors.
          </p>

          <div data-cl-head className="mt-7 flex flex-wrap items-center gap-6">
            <div>
              <p className="font-display text-4xl font-extrabold leading-none text-brand">{clients.length}+</p>
              <p className="eyebrow mt-1 text-ink/50">Happy clients</p>
            </div>
            <span className="h-10 w-px bg-ink/15" />
            <div>
              <p className="font-display text-4xl font-extrabold leading-none text-brand">{services.length}</p>
              <p className="eyebrow mt-1 text-ink/50">Services</p>
            </div>
          </div>

          <div data-cl-head className="mt-8">
            <Link href="/clients" className="btn-accent">
              View all clients <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* ── right: 10 client logos ── */}
        <div className="lg:col-span-7">
          <div
            data-cl-grid
            className="relative rounded-[2rem] border border-ink/10 bg-gradient-to-br from-white to-[#E8EEF8] p-4 shadow-[0_40px_80px_-40px_rgba(7,26,61,0.45)] sm:p-6"
          >
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4 lg:grid-cols-2 xl:grid-cols-5">
              {list.map((c, i) => (
                <Link
                  key={c.logo || i}
                  href="/clients"
                  data-cl-tile
                  aria-label={`Client ${i + 1} — view our clients`}
                  className="group block rounded-2xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-20px_rgba(29,95,216,0.55)]"
                >
                  <ClientLogo client={c} className="h-24 w-full !px-3 group-hover:!border-accent sm:h-28" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
