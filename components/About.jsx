'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import SectionLabel from './SectionLabel';
import Icon from './Icon';
import { site } from '@/lib/data';

const statement =
  'Building Excellence. Creating Lasting Impressions.';

export default function About() {
  const root = useRef(null);
  const img = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-word]', {
          opacity: 0.12,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-statement]',
            start: 'top 80%',
            end: 'bottom 45%',
            scrub: true,
          },
        });

        gsap
          .timeline({
            scrollTrigger: { trigger: '[data-frame]', start: 'top 80%' },
          })
          .from('[data-frame]', {
            clipPath: 'inset(100% 0% 0% 0%)',
            duration: 1.4,
            ease: 'power4.inOut',
          })
          .from(
            img.current,
            { scale: 1.35, duration: 1.8, ease: 'power3.out' },
            0
          )
          .from(
            '[data-badge]',
            { y: 40, autoAlpha: 0, duration: 0.8, ease: 'back.out(1.6)' },
            '-=0.6'
          );

        gsap.to(img.current, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-frame]',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.from('[data-about-fade]', {
          y: 30,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-about-fade]',
            start: 'top 85%',
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="about" ref={root} className="py-[50px]">
      <div className="container-site grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <SectionLabel index="01">About Dhanush Infra</SectionLabel>

          <p
            data-statement
            className="mt-8 text-[clamp(1.6rem,3.4vw,3rem)] font-semibold leading-[1.15] tracking-tight"
          >
            {statement.split(' ').map((w, i) => (
              <span key={i} data-word>
                {w}{' '}
              </span>
            ))}
          </p>

          <div className="mt-8 space-y-4 text-ink/65 leading-relaxed">
            <p data-about-fade>
              We introduce ourselves as <strong className="text-ink">Dhanush Enterprises</strong>, a young company
              established in 2005 with a vision to excel in the business of satisfaction. We focus on customer delight
              and service, providing products that withstand the test of time without compromise. Our core business is
              aluminium and glass work, with the aim of providing the best of our services to our clients.
            </p>

            <p data-about-fade>
              We are experienced in aluminium fabrication, with a team of skilled workmen, technicians and professionals
              who take every project to completion with perfection and on schedule.
            </p>

            <p data-about-fade>
              Today, our expertise extends from aluminium and glass work to complete facade and building solutions —
              structural glazing, ACP and Fundermax cladding, UPVC windows, skylights, railings and shower cubicles. Every
              project is backed by quality materials, careful supervision and dependable after-sales support.
            </p>

            <p data-about-fade>
              From the first site visit to the final handover, we work closely with architects, builders and business
              owners across Bengaluru to deliver work that is safe, durable and beautifully finished.
            </p>
          </div>

          <div data-about-fade className="mt-8">
            <Link href="/about" className="btn-accent">
              Read more <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div
            data-frame
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] lg:aspect-auto lg:h-[calc((min(100vw,90rem)_-_6rem_-_2.5rem)_*_5_/_12_*_1.25_-_70px)]"
          >
            {/* company video (public/video/v3.mp4) — plays muted on loop */}
            <video
              ref={img}
              className="absolute inset-0 h-full w-full bg-ink object-cover will-change-transform"
              src="/video/v3.mp4"
              poster={site.aboutImage}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Dhanush Infra construction and architectural facade project"
            />

            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/70 to-transparent" />

            <p className="absolute bottom-6 left-6 eyebrow text-concrete/80">
              Building Excellence · Dhanush Infra
            </p>
          </div>

          <div
            data-badge
            className="absolute -bottom-8 right-4 grid h-32 w-32 place-items-center rounded-full bg-accent text-center text-white sm:-right-4 sm:h-36 sm:w-36"
          >
            <p className="font-display text-xl font-extrabold uppercase leading-none">
              <span className="font-mono text-[10px] font-normal tracking-widest">
                Since
              </span>
              <br />
              <span className="text-4xl sm:text-5xl">2005</span>
              <br />
              <span className="font-mono text-[10px] font-normal tracking-widest">
                Trusted quality
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}