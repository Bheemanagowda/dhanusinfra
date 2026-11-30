
'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { stats } from '@/lib/data';
import {
  CalendarCheck,
  Users,
  Smile,
  Building2,
} from 'lucide-react';

const icons = {
  'calendar-check': CalendarCheck,
  users: Users,
  smile: Smile,
  'building-2': Building2,
};

const fmt = (v, d = 0) =>
  v.toLocaleString('en-IN', {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  });

export default function Stats() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('[data-stat]').forEach((el) => {
          const target = parseFloat(el.dataset.value);
          const decimals = parseInt(el.dataset.decimals || '0', 10);
          const obj = { v: 0 };

          gsap.to(obj, {
            v: target,
            duration: 2.2,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%' },
            onStart: () => (el.textContent = fmt(0, decimals)),
            onUpdate: () => (el.textContent = fmt(obj.v, decimals)),
          });
        });

        gsap.from('[data-stat-item]', {
          y: 50,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: root.current, start: 'top 80%' },
        });
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className="bg-ink py-[50px] text-concrete"
      aria-label="Dhanush Infra in numbers"
    >
      <div className="container-site grid grid-cols-2 gap-y-12 lg:grid-cols-4">
        {stats.map((s, i) => {
          const Icon = icons[s.icon];

          return (
            <div
              key={s.label}
              data-stat-item
              className={`px-2 sm:px-6 ${
                i % 2 ? 'border-l border-concrete/10' : ''
              } ${i === 2 ? 'lg:border-l' : ''}`}
            >
              <div className="mb-5 text-accent">
                {Icon && <Icon size={28} strokeWidth={1.5} />}
              </div>

              <p className="h-display flex items-start text-[clamp(3.5rem,8vw,7rem)]">
                <span
                  data-stat
                  data-value={s.value}
                  data-decimals={s.decimals || 0}
                  className="tabular-nums"
                >
                  {fmt(s.value, s.decimals || 0)}
                </span>

                <span className="text-accent">{s.suffix}</span>
              </p>

              <p className="eyebrow mt-3 text-concrete/55">
                {s.label}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
