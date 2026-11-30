'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { getService } from '@/lib/data';
import { primaryPhone } from '@/lib/contact';
import SectionLabel from './SectionLabel';
import Photo from './Photo';
import Icon from './Icon';

// Edit the questions and answers here
const faqs = [
  {
    q: 'What services does Dhanush Infra offer?',
    a: 'We handle commercial construction, pre-engineered buildings (PEB), facade & glazing, structural glazing, semi-unitized curtain walls, ACP cladding, Fundermax panelling, UPVC windows & doors, aluminium fabrication, skylights & patch fittings, shower cubicles, railings and commercial interiors.',
  },
  {
    q: 'Do you take up complete turnkey projects?',
    a: 'Yes. We can manage the whole job — design, civil work, fabrication, glazing, cladding and interiors — under one contract, so you have a single point of contact from start to handover.',
  },
  {
    q: 'How do I get a quotation?',
    a: 'Send us an enquiry or call us. Our team will visit your site, take measurements, understand your requirement and then share a clear, itemised quotation with material options.',
  },
  {
    q: 'What is the difference between structural glazing and a semi-unitized system?',
    a: 'Structural glazing bonds glass to an aluminium frame with structural silicone for a frameless, all-glass look. A semi-unitized system is a type of curtain wall where mullions are fixed on site and factory-assembled glass panels are then installed on them — giving better quality control and faster installation on taller buildings.',
  },
  {
    q: 'Is ACP cladding fire-safe?',
    a: 'ACP panels are available with a fire-retardant (FR) core. We recommend FR-grade panels for commercial buildings and help you choose the right specification for your project.',
  },
  {
    q: 'How long does a pre-engineered building take?',
    a: 'It depends on the size, design and site conditions. Because PEB components are made in a factory and bolted together on site, they are usually much faster to build than conventional structures. We share a clear schedule with every quotation.',
  },
  {
    q: 'Which areas do you work in?',
    a: 'We are based in Bengaluru (Magadi Main Road) and take up projects across the city and nearby areas. Contact us with your project location and we will confirm.',
  },
];

export default function Faq() {
  const root = useRef(null);
  const [open, setOpen] = useState(0);
  const photo = getService('structural-glazing');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-faq-in]', {
          y: 50,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: root.current, start: 'top 70%' },
        });
        gsap.from('[data-faq-photo]', {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 1.4,
          ease: 'power4.inOut',
          scrollTrigger: { trigger: root.current, start: 'top 70%' },
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="faq" ref={root} className="py-[50px]">
      <div className="container-site grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
        {/* ── left: image ── */}
        <div className="lg:col-span-5">
          <div className="lg:h-full">
            <div data-faq-photo className="relative aspect-[4/3] overflow-hidden rounded-[2rem] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[520px] shadow-[0_40px_80px_-30px_rgba(7,26,61,0.5)]">
              <Photo src={photo?.image} alt={photo?.title || 'Our work'} tone={photo?.tone} className="absolute inset-0 h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-5 backdrop-blur sm:inset-x-6 sm:bottom-6">
                <p className="eyebrow text-ink/50">Still have questions?</p>
                <p className="mt-1 font-display text-2xl font-bold uppercase leading-none">Talk to our team</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a href={primaryPhone.href} className="btn-accent !px-4 !py-2.5">
                    <Icon name="phone" className="h-4 w-4" /> {primaryPhone.label}
                  </a>
                  <Link href="/contact" className="btn-ghost !px-4 !py-2.5">
                    Send enquiry
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── right: questions ── */}
        <div className="lg:col-span-7">
          <div data-faq-in>
            <SectionLabel index="06">FAQ</SectionLabel>
          </div>
          <h2 data-faq-in className="title-flow h-display mt-4 text-[clamp(2.25rem,4.5vw,3.5rem)]">
            Questions, <span className="text-accent">answered.</span>
          </h2>
          <p data-faq-in className="mt-3 max-w-lg text-[15px] leading-relaxed text-ink/65">
            The things clients ask us most often. Can&apos;t find your answer? Call or send an enquiry — we&apos;re happy to help.
          </p>

          <ul className="mt-6 space-y-2">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <li
                  key={f.q}
                  data-faq-in
                  className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                    isOpen ? 'border-accent bg-white shadow-[0_20px_50px_-30px_rgba(7,26,61,0.45)]' : 'border-ink/10 bg-white/60 hover:border-ink/30'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="flex w-full items-center gap-4 px-5 py-3.5 text-left"
                  >
                    <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>
                    <span className="flex-1 font-semibold leading-snug">{f.q}</span>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                        isOpen ? 'rotate-45 bg-accent text-white' : 'bg-ink/5 text-ink'
                      }`}
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                  <div
                    id={`faq-${i}`}
                    className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-4 pl-[3.25rem] text-[15px] leading-relaxed text-ink/70">{f.a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
