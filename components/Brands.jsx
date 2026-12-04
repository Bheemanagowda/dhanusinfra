'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { brands } from '@/lib/data';
import { gsap, useGSAP } from '@/lib/gsap';

export default function Brands() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-brand-head]',
          {
            y: 35,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: root.current,
              start: 'top 75%',
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className="w-full bg-white py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">

        {/* Section Heading */}
        <div className="mb-12 text-center">

          {/* Top Label */}
          <div
            data-brand-head
            className="mb-3 flex items-center justify-center gap-3"
          >
            <span className="h-px w-9 bg-blue-600"></span>

            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-600">
              Trusted Partners
            </span>

            <span className="h-px w-9 bg-blue-600"></span>
          </div>

          {/* Main Title */}
          <h2
            data-brand-head
            className="title-flow h-display mt-6 text-[clamp(1.5rem,4.5vw,3.5rem)] font-extrabold uppercase leading-none tracking-tight"
          >
            <span className="text-[#071B69]">
              OUR TRUSTED
            </span>{' '}
            <span className="text-[#2563EB]">
              BRAND PARTNERS.
            </span>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-500 md:text-base">
            We partner with leading brands to deliver premium quality
            architectural, facade, cladding and interior solutions
            for every project.
          </p>

        </div>

        {/* Brand Logos */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4">

          {brands.map((brand, index) => (
            <div
              key={brand.logo || index}
              className="group flex h-28 items-center justify-center rounded-xl border border-gray-100 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg md:h-32"
            >
              <div className="relative h-full w-full">

                <Image
                  src={brand.logo}
                  alt={`Brand ${index + 1}`}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 25vw"
                  className="object-contain transition-transform duration-300 group-hover:scale-105"
                />

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}