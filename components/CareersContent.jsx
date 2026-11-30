'use client';

import { useRef } from 'react';
import { useReveal } from '@/lib/useReveal';
import Icon from './Icon';

const COMPANY = 'Dhanush Infra Private Limited';
const CAREERS_EMAIL = 'dhanushenterprises@yahoo.com';

export default function CareersContent() {
  const root = useRef(null);
  useReveal(root);

  return (
    <div ref={root}>
      {/* intro — centred */}
      <section className="py-16 sm:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center">
            <p data-reveal className="eyebrow flex items-center justify-center gap-3 text-accent">
              <span className="h-px w-10 bg-accent" /> Join our team <span className="h-px w-10 bg-accent" />
            </p>
            <h2 data-reveal className="title-flow h-display mt-5 text-[clamp(2.25rem,5vw,4rem)]">
              Careers at {COMPANY}
            </h2>
            <div data-reveal className="mt-6 space-y-4 text-[17px] leading-relaxed text-ink/70">
              <p>
                At {COMPANY}, we believe the right environment and the right opportunities help good people do their best
                work. Our team members get room to learn, develop new skills and grow with every project — in a workplace
                that values ideas, teamwork and, above all, safety on site.
              </p>
              <p>
                Our growth is driven by our people, so we are always looking for talented engineers, designers,
                fabricators and installers to join us. If you want a challenging career with real projects and real
                responsibility, we would love to hear from you.
              </p>
            </div>
          </div>

          <div
            data-reveal
            className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-4 rounded-[1.75rem] border border-ink/10 bg-white p-7 text-center shadow-[0_20px_50px_-30px_rgba(7,26,61,0.45)] sm:p-9"
          >
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand text-white">
              <Icon name="mail" className="h-6 w-6" />
            </span>
            <p className="text-ink/70">Interested in joining {COMPANY}? Send your resume to:</p>
            <a
              href={`mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(`Job application — ${COMPANY}`)}`}
              className="break-all font-display text-2xl font-bold text-accent hover:underline sm:text-3xl"
            >
              {CAREERS_EMAIL}
            </a>
            <a
              href={`mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(`Job application — ${COMPANY}`)}`}
              className="btn-accent mt-1"
            >
              Email your resume <Icon name="arrowUpRight" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
