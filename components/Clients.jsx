'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { clients } from '@/lib/data';
import ClientLogo from './ClientLogo';
import SectionLabel from './SectionLabel';
import Icon from './Icon';

/** Home-page client logos: two rows scrolling in opposite directions. */
export default function Clients() {
  const root = useRef(null);
  const half = Math.ceil(clients.length / 2);
  const rows = [clients.slice(0, half), clients.slice(half)];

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

        gsap.utils.toArray('[data-cl-track]').forEach((track, i) => {
          const loop = gsap.fromTo(
            track,
            { xPercent: i % 2 ? -50 : 0 },
            { xPercent: i % 2 ? 0 : -50, duration: 40, ease: 'none', repeat: -1 }
          );
          track.addEventListener('mouseenter', () => gsap.to(loop, { timeScale: 0, duration: 0.6 }));
          track.addEventListener('mouseleave', () => gsap.to(loop, { timeScale: 1, duration: 0.6 }));
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="clients" ref={root} className="overflow-hidden py-[50px]">
      <div className="container-site flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div data-cl-head>
            <SectionLabel index="05">Our clients</SectionLabel>
          </div>
          <h2 data-cl-head className="title-flow h-display mt-6 text-[clamp(2.25rem,4.5vw,3.5rem)]">
            Trusted by businesses
            <br />
            across <span className="text-accent">Bengaluru.</span>
          </h2>
        </div>
        <div data-cl-head className="max-w-sm">
          <p className="text-ink/65">
            Developers, corporates, hospitals, retailers and manufacturers rely on us for construction, facades and interiors.
          </p>
          <Link href="/clients" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold hover:text-accent">
            View all clients <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="relative mt-14 space-y-4 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        {rows.map((row, r) => (
          <div key={r} className="overflow-hidden">
            <div data-cl-track className="flex w-max gap-4 pr-4">
              {[...row, ...row].map((c, k) => (
                <ClientLogo key={`${c.name}-${k}`} client={c} className="w-48 sm:w-56" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
