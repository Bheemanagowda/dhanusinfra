'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { services } from '@/lib/data';
import Icon from './Icon';
import Photo from './Photo';
import SectionLabel from './SectionLabel';

export default function Services() {
  const root = useRef(null);
  const track = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop:
            '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
          mobile:
            '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
        },
        (ctx) => {
          const { desktop } = ctx.conditions;

          // Heading animation
          gsap.from('[data-svc-head]', {
            y: 40,
            autoAlpha: 0,
            stagger: 0.1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: root.current,
              start: 'top 70%',
            },
          });

          if (desktop) {
            // Calculate horizontal scroll distance
            const distance = () =>
              Math.max(
                0,
                track.current.scrollWidth -
                  document.documentElement.clientWidth
              );

            // Horizontal scrolling
            const tween = gsap.to(track.current, {
              x: () => -distance(),
              ease: 'none',
              scrollTrigger: {
                trigger: root.current,
                start: 'top top',
                end: () => `+=${distance()}`,
                pin: true,
                scrub: 1,
                invalidateOnRefresh: true,
              },
            });

            // Progress bar
            gsap.to('[data-svc-progress]', {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: root.current,
                start: 'top top',
                end: () => `+=${distance()}`,
                scrub: true,
              },
            });

            // Card tilt animation
            gsap.utils.toArray('[data-svc-card]').forEach((card) => {
              gsap.from(card, {
                rotate: 4,
                y: 60,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: tween,
                  start: 'left right',
                  end: 'left 60%',
                  scrub: true,
                },
              });
            });
          } else {
            // Mobile card animation
            gsap.utils.toArray('[data-svc-card]').forEach((card) => {
              gsap.from(card, {
                y: 50,
                autoAlpha: 0,
                duration: 0.9,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 88%',
                },
              });
            });
          }
        }
      );

      // Refresh ScrollTrigger after images load
      const handleImageLoad = () => {
        ScrollTrigger.refresh();
      };

      const images = root.current?.querySelectorAll('img') || [];

      images.forEach((img) => {
        if (!img.complete) {
          img.addEventListener('load', handleImageLoad, { once: true });
        }
      });

      // Cleanup
      return () => {
        images.forEach((img) => {
          img.removeEventListener('load', handleImageLoad);
        });

        mm.revert();
      };
    },
    { scope: root }
  );

  return (
    <section
      id="services"
      ref={root}
      className="relative overflow-hidden bg-ink py-[50px] text-concrete lg:flex lg:h-screen lg:flex-col lg:justify-center"
    >
      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-light opacity-60"
        aria-hidden="true"
      />

      {/* Section heading */}
      <div className="container-site relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div data-svc-head>
            <SectionLabel index="02" light>
              What we do
            </SectionLabel>
          </div>

          <h2
            data-svc-head
            className="title-flow title-flow-light h-display mt-6 text-[clamp(2.25rem,4.5vw,3.5rem)]"
          >
            Everything it takes
            <br />
            to <span className="text-accent">build.</span>
          </h2>
        </div>

        <div data-svc-head className="max-w-md lg:pb-3">
          <p className="text-lg leading-relaxed text-concrete/70">
            From commercial buildings and steel structures to glass facades, cladding and interiors — we design, build and
            install everything your project needs, under one roof.
          </p>

          <Link
            href="/services"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-concrete"
          >
            View all {services.length} services
            <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Services cards */}
      <div className="relative mt-12 lg:mt-14">
        <div
          ref={track}
          className="grid grid-cols-1 gap-4 px-5 sm:grid-cols-2 sm:px-8 lg:flex lg:w-max lg:flex-row lg:gap-5 lg:pl-[max(3rem,calc((100vw-90rem)/2+3rem))] lg:pr-12"
        >
          {services.map((s, i) => (
            <Link
              href={s.href}
              key={s.slug}
              data-svc-card
              className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-concrete/10 bg-coal transition-colors duration-500 hover:border-accent/60 lg:h-[min(60vh,500px)] lg:w-[24rem]"
            >
              {/* Service image */}
              <div className="relative h-52 shrink-0 overflow-hidden sm:h-56 lg:h-[50%]">
                <Photo
                  src={s.image}
                  alt={s.title}
                  tone={s.tone}
                  className="absolute inset-0 h-full w-full"
                  innerClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                  loading="eager"
                  priority={i === 0}
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-coal via-coal/10 to-transparent" />

                <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 font-mono text-xs text-concrete backdrop-blur">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-accent text-white transition-transform duration-500 group-hover:rotate-45">
                  <Icon name="arrowUpRight" className="h-5 w-5" />
                </span>
              </div>

              {/* Service content */}
              <div className="relative flex flex-1 flex-col p-6">
                <h3 className="font-display text-3xl font-bold uppercase leading-none">
                  {s.title}
                </h3>

                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-concrete/65">
                  {s.short}
                </p>

                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  Explore service
                  <Icon
                    name="arrow"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>
          ))}

          {/* Contact card */}
          <Link
            href="/contact"
            data-svc-card
            className="group flex flex-col justify-between rounded-[1.75rem] bg-accent p-8 text-white lg:h-[min(60vh,500px)] lg:w-[24rem]"
          >
            <span className="eyebrow">
              Not sure where to start?
            </span>

            <span className="mt-10 flex items-end justify-between gap-6">
              <span className="h-display text-5xl">
                Talk to an engineer
              </span>

              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-ink text-concrete transition-transform duration-500 group-hover:rotate-45">
                <Icon name="arrowUpRight" />
              </span>
            </span>
          </Link>
        </div>
      </div>

      {/* Scroll progress */}
      <div className="container-site relative mt-10 hidden lg:block">
        <div className="h-px w-full bg-concrete/15">
          <div
            data-svc-progress
            className="h-px origin-left scale-x-0 bg-accent"
          />
        </div>
      </div>
    </section>
  );
}
