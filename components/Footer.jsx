'use client';

import Link from 'next/link';
import { scrollToHash } from '@/lib/gsap';
import { navLinks, services, site } from '@/lib/data';
import Icon from './Icon';
import BrandIcon from './BrandIcon';
import SiteLogo from './SiteLogo';

import { phones, emails, mapLink } from '@/lib/contact';
// Footer background photo — taken from a service in lib/data.js.
// To use another one, change the slug (e.g. 'structural-glazing', 'acp-cladding', 'railings').
const FOOTER_BG = services.find((s) => s.slug === 'facade-and-glazing')?.image;

export default function Footer() {
  const go = (e, href) => {
    e.preventDefault();
    scrollToHash(href);
  };

  return (
    <footer className="relative isolate overflow-hidden bg-coal pt-16 text-concrete sm:pt-20">
      {/* background photo with navy overlay — change FOOTER_BG at the top of this file */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: `url(${FOOTER_BG})` }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-coal/95 via-coal/90 to-ink/95" aria-hidden="true" />
      <div className="container-site grid grid-cols-2 gap-10 border-b border-concrete/10 pb-14 lg:grid-cols-12">
        <div className="col-span-2 lg:col-span-4">
          <SiteLogo className="h-14 sm:h-16" />
          <p className="mt-4 max-w-sm leading-relaxed text-concrete/65">{site.description}</p>
          <p className="eyebrow mt-8 text-concrete/40">Follow us</p>
          <div className="mt-3 flex flex-wrap gap-3">
            {site.socials.map((so) => (
              <a
                key={so.label}
                href={so.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={so.label}
                className="transition-transform duration-300 hover:-translate-y-1 hover:scale-110"
              >
                <BrandIcon name={so.icon} className="h-11 w-11" />
              </a>
            ))}
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="transition-transform duration-300 hover:-translate-y-1 hover:scale-110"
            >
              <BrandIcon name="whatsapp" className="h-11 w-11" />
            </a>
          </div>
        </div>
        <div className="lg:col-span-2">
          <p className="eyebrow text-concrete/40">Explore</p>
          <ul className="mt-4 space-y-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-concrete/75 hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="eyebrow text-concrete/40">Services</p>
          <ul className="mt-4 space-y-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={s.href} className="text-concrete/75 hover:text-accent">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-2 lg:col-span-3">
          <p className="eyebrow text-concrete/40">Contact us</p>
          <ul className="mt-4 space-y-5">
            <li>
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-white">
                  <Icon name="phone" className="h-[18px] w-[18px]" />
                </span>
                <span>
                  <span className="eyebrow block text-concrete/40">Phone</span>
                  {phones.map((p) => (
                    <a key={p.href} href={p.href} className="block font-semibold text-concrete/85 hover:text-accent">
                      {p.label}
                    </a>
                  ))}
                </span>
              </div>
            </li>
            <li>
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-white">
                  <Icon name="mail" className="h-[18px] w-[18px]" />
                </span>
                <span className="min-w-0">
                  <span className="eyebrow block text-concrete/40">Email</span>
                  {emails.map((e) => (
                    <a key={e} href={`mailto:${e}`} className="block break-all font-semibold text-concrete/85 hover:text-accent">
                      {e}
                    </a>
                  ))}
                </span>
              </div>
            </li>
            <li>
              <a href={mapLink} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-white">
                  <Icon name="pin" className="h-[18px] w-[18px]" />
                </span>
                <span>
                  <span className="eyebrow block text-concrete/40">Address</span>
                  <span className="font-semibold leading-snug text-concrete/85 group-hover:text-accent">{site.address}</span>
                </span>
              </a>
            </li>
            <li className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-concrete/10 text-accent">
                <Icon name="clock" className="h-[18px] w-[18px]" />
              </span>
              <span>
                <span className="eyebrow block text-concrete/40">Working hours</span>
                <span className="text-concrete/75">{site.hours}</span>
              </span>
            </li>
          </ul>
        </div>
      </div>


      <div className="container-site flex flex-col gap-3 py-6 text-sm text-concrete/55 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <p>
            Designed &amp; developed by <span className="font-semibold text-concrete">DigitalNock IT Solutions</span>
          </p>
          <a href="#top" onClick={(e) => go(e, '#top')} className="hover:text-accent">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

