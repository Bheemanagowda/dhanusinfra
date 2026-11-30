'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { services } from '@/lib/data';
import { useReveal } from '@/lib/useReveal';
import EnquiryModal from './EnquiryModal';
import Photo from './Photo';
import Icon from './Icon';

export default function ServicesIndex() {
  const root = useRef(null);
  const [active, setActive] = useState(null);
  useReveal(root);

  return (
    <section ref={root} className="py-14 sm:py-20">
      <div className="container-site grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <article
            key={s.slug}
            data-reveal
            className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white/60 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(7,26,61,0.45)]"
          >
            <div className="relative overflow-hidden">
              <Photo
                src={s.image}
                alt={s.title}
                tone={s.tone}
                icon={s.icon}
                className="aspect-[16/10] w-full"
                innerClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-110"
              />
              <span className="absolute left-4 top-4 font-mono text-xs text-concrete/80">{String(i + 1).padStart(2, '0')}</span>
              <span className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h2 className="font-display text-3xl font-bold uppercase leading-none">
                <Link href={s.href} className="after:absolute after:inset-0">
                  {s.title}
                </Link>
              </h2>
              <p className="mt-3 flex-1 leading-relaxed text-ink/65">{s.short}</p>
              <div className="relative z-10 mt-6 flex items-center justify-between gap-3">
                <Link href={s.href} className="inline-flex items-center gap-2 text-sm font-semibold hover:text-accent">
                  Explore <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <button
                  type="button"
                  onClick={() => setActive(s)}
                  className="rounded-full border border-ink/20 px-4 py-2 text-sm font-semibold transition-colors hover:border-accent hover:bg-accent hover:text-white"
                >
                  Enquire
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {active && <EnquiryModal item={active} type="service" onClose={() => setActive(null)} />}
    </section>
  );
}
