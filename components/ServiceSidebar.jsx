import Link from 'next/link';
import { services, site } from '@/lib/data';
import Icon from './Icon';

import { primaryPhone } from '@/lib/contact';
/** Sidebar listing every service, with the current one highlighted. */
export default function ServiceSidebar({ active, onEnquire }) {
  return (
    <aside className="space-y-5 lg:sticky lg:top-28">
      <div className="overflow-hidden rounded-[1.5rem] border border-ink/10 bg-white/60">
        <p className="eyebrow border-b border-ink/10 px-5 py-4 text-ink/55">All services</p>
        <nav aria-label="Services">
          <ul data-lenis-prevent className="max-h-none divide-y divide-ink/5 lg:max-h-[calc(100svh-22rem)] lg:overflow-y-auto">
            {services.map((s) => {
              const on = s.slug === active;
              return (
                <li key={s.slug}>
                  <Link
                    href={s.href}
                    aria-current={on ? 'page' : undefined}
                    className={`group flex items-center gap-3 px-5 py-3.5 text-[15px] font-medium transition-colors ${
                      on ? 'bg-ink text-concrete' : 'hover:bg-ink/5'
                    }`}
                  >
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-colors ${
                        on ? 'bg-accent text-white' : 'bg-ink/5 text-ink/70 group-hover:bg-accent hover:text-white group-hover:text-white'
                      }`}
                    >
                      <Icon name={s.icon} className="h-[18px] w-[18px]" />
                    </span>
                    <span className="flex-1">{s.title}</span>
                    <Icon
                      name="chevronRight"
                      className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${on ? 'text-accent' : 'text-ink/30'}`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="relative overflow-hidden rounded-[1.5rem] bg-ink p-6 text-concrete">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/30 blur-3xl" />
        <p className="eyebrow relative text-accent">Need help choosing?</p>
        <p className="relative mt-2 font-display text-3xl font-bold uppercase leading-none">Talk to an expert</p>
        <a href={primaryPhone.href} className="relative mt-4 flex items-center gap-2 text-lg font-semibold hover:text-accent">
          <Icon name="phone" className="h-5 w-5" /> {primaryPhone.label}
        </a>
        {onEnquire && (
          <button type="button" onClick={onEnquire} className="btn-accent relative mt-5 w-full">
            Send enquiry <Icon name="arrow" className="h-4 w-4" />
          </button>
        )}
      </div>
    </aside>
  );
}
