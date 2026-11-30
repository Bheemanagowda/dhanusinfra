'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState, useEffect } from 'react';
import { gsap, ScrollTrigger, useGSAP, scrollToHash } from '@/lib/gsap';
import { navLinks, services, site } from '@/lib/data';
import Icon from './Icon';
import BrandIcon from './BrandIcon';
import SiteLogo from './SiteLogo';

import { phones, emails, primaryEmail } from '@/lib/contact';
export default function Navbar() {
  const pathname = usePathname();
  const bar = useRef(null);
  const menu = useRef(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isActive = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));
  // inner pages open on a dark header, so the nav starts light-on-dark there
  // White header on every page, normal and sticky
  const dark = false;

  // Hide on scroll down, reveal on scroll up
  useGSAP(() => {
    const show = gsap.quickTo(bar.current, 'yPercent', { duration: 0.4, ease: 'power3.out' });
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        setScrolled(self.scroll() > 40);
        if (self.scroll() < 120) show(0);
        else show(self.direction === 1 ? -110 : 0);
      },
    });
  });

  // Mobile menu animation
  useGSAP(
    () => {
      if (!menu.current) return;
      if (open) {
        gsap.set(menu.current, { display: 'flex' });
        gsap
          .timeline()
          .fromTo(menu.current, { clipPath: 'circle(0% at 100% 0%)' }, { clipPath: 'circle(150% at 100% 0%)', duration: 0.8, ease: 'power3.inOut' })
          .fromTo('[data-mlink]', { yPercent: 110 }, { yPercent: 0, duration: 0.6, ease: 'power4.out', stagger: 0.05 }, '-=0.35');
      } else {
        gsap.to(menu.current, {
          clipPath: 'circle(0% at 100% 0%)',
          duration: 0.55,
          ease: 'power3.inOut',
          onComplete: () => gsap.set(menu.current, { display: 'none' }),
        });
      }
    },
    { dependencies: [open], scope: menu }
  );

  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const onHome = (e) => {
    if (pathname === '/') {
      e.preventDefault();
      scrollToHash('#top');
    }
  };

  return (
    <>
      <header ref={bar} className="fixed inset-x-0 top-0 z-50">
        {/* ── top bar: socials left, email + phone right ── */}
        <div
          className={`overflow-hidden border-b border-concrete/10 bg-ink text-concrete transition-all duration-500 ${
            scrolled ? 'max-h-0 opacity-0' : 'max-h-12 opacity-100'
          }`}
        >
          <div className="container-site flex h-10 items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-1">
              <span className="eyebrow mr-2 hidden text-concrete/45 md:inline">Follow us</span>
              {site.socials.map((so) => (
                <a
                  key={so.label}
                  href={so.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={so.label}
                  className="grid h-7 w-7 place-items-center transition-transform hover:scale-110"
                >
                  <BrandIcon name={so.icon} className="h-6 w-6" />
                </a>
              ))}
            </div>
            <div className="flex items-center gap-4 sm:gap-6">
              <a href={`mailto:${primaryEmail}`} className="flex items-center gap-2 font-semibold text-white hover:text-white/80" aria-label={`Email ${primaryEmail}`}>
                <Icon name="mail" className="h-4 w-4 text-white" />
                <span className="hidden sm:inline">{primaryEmail}</span>
              </a>
              <span className="flex items-center gap-2 font-semibold text-white">
                <Icon name="phone" className="h-4 w-4 text-white" />
                {phones.map((p, i) => (
                  <span key={p.href} className={i > 0 ? 'hidden lg:inline' : ''}>
                    {i > 0 && <span className="mr-2 text-white/40">/</span>}
                    <a href={p.href} className="text-white hover:text-white/80">
                      {p.label}
                    </a>
                  </span>
                ))}
              </span>
            </div>
          </div>
        </div>

        <div
          className={`border-b border-ink/10 bg-white text-ink transition-shadow duration-500 ${
            scrolled ? 'shadow-[0_8px_30px_rgba(7,26,61,0.12)]' : ''
          }`}
        >
        <div className="container-site flex h-[72px] items-center justify-between">
          <Link href="/" onClick={onHome} className="flex items-center" aria-label={`${site.name} home`}>
            <SiteLogo className="h-11 sm:h-12" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {navLinks.map((l) =>
              l.href === '/services' ? (
                <div key={l.href} className="group relative">
                  <Link
                    href={l.href}
                    className={`flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition-colors hover:text-accent xl:px-4 ${
                      isActive(l.href) ? 'text-accent' : ''
                    }`}
                  >
                    {l.label}
                    <Icon name="chevron" className="h-4 w-4 transition-transform group-hover:rotate-180" />
                  </Link>
                  {/* services dropdown */}
                  <div className="invisible absolute left-1/2 top-full w-[44rem] -translate-x-1/2 pt-3 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <div className="grid grid-cols-2 gap-1 rounded-3xl border border-ink/10 bg-concrete p-3 text-ink shadow-[0_30px_60px_-20px_rgba(7,26,61,0.35)]">
                      {services.map((s) => (
                        <Link
                          key={s.slug}
                          href={s.href}
                          className={`group/item flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-colors hover:bg-ink hover:text-concrete ${
                            pathname === s.href ? 'bg-ink/5' : ''
                          }`}
                        >
                          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-ink/5 text-accent transition-colors group-hover/item:bg-accent group-hover/item:text-white">
                            <Icon name={s.icon} className="h-4 w-4" />
                          </span>
                          {s.title}
                        </Link>
                      ))}
                      <Link
                        href="/services"
                        className="flex items-center justify-center gap-2 rounded-2xl bg-accent px-3 py-2.5 text-sm font-semibold text-white hover:bg-ink hover:text-concrete"
                      >
                        View all services <Icon name="arrow" className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              ) : l.children ? (
                <div key={l.href} className="group relative">
                  <Link
                    href={l.href}
                    className={`flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition-colors hover:text-accent xl:px-4 ${
                      isActive(l.href) ? 'text-accent' : ''
                    }`}
                  >
                    {l.label}
                    <Icon name="chevron" className="h-4 w-4 transition-transform group-hover:rotate-180" />
                  </Link>
                  <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <div className="rounded-3xl border border-ink/10 bg-concrete p-2 text-ink shadow-[0_30px_60px_-20px_rgba(7,26,61,0.35)]">
                      {l.children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          className={`group/item flex items-center justify-between gap-3 rounded-2xl px-4 py-3 transition-colors hover:bg-ink hover:text-concrete ${
                            pathname === c.href ? 'bg-ink/5' : ''
                          }`}
                        >
                          <span>
                            <span className="block text-sm font-semibold">{c.label}</span>
                            <span className="block text-xs opacity-60">{c.text}</span>
                          </span>
                          <Icon name="arrow" className="h-4 w-4 text-accent transition-transform group-hover/item:translate-x-1" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={l.href === '/' ? onHome : undefined}
                  className={`group relative overflow-hidden rounded-full px-3 py-2 text-sm font-medium xl:px-4 ${isActive(l.href) ? 'text-accent' : ''}`}
                >
                  <span className="block transition-transform duration-300 group-hover:-translate-y-[130%]">{l.label}</span>
                  <span className="absolute inset-x-3 top-2 block translate-y-[130%] xl:inset-x-4 text-accent transition-transform duration-300 group-hover:translate-y-0">
                    {l.label}
                  </span>
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/contact" className="btn-accent hidden !py-2.5 sm:inline-flex lg:hidden xl:inline-flex">
              Get a quote <Icon name="arrowUpRight" className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className={`relative z-[60] grid h-11 w-11 place-items-center rounded-full lg:hidden ${
                dark && !open ? 'bg-concrete text-ink' : 'bg-ink text-concrete'
              }`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              <Icon name={open ? 'close' : 'menu'} className="h-5 w-5" />
            </button>
          </div>
        </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={menu}
        data-lenis-prevent
        className="fixed inset-0 z-[45] hidden flex-col justify-between overflow-y-auto bg-ink px-5 pb-8 pt-36 text-concrete sm:px-8"
        style={{ clipPath: 'circle(0% at 100% 0%)' }}
      >
        <nav className="flex flex-col" aria-label="Mobile">
          {navLinks.map((l, i) => (
            <div key={l.href} className="border-b border-concrete/10 py-2">
              <Link href={l.href} onClick={() => setOpen(false)} className="block overflow-hidden">
                <span data-mlink className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-accent">0{i + 1}</span>
                  <span className={`h-display text-[clamp(2.5rem,11vw,4.5rem)] ${isActive(l.href) ? 'text-accent' : ''}`}>{l.label}</span>
                </span>
              </Link>
              {l.children && (
                <div className="flex flex-wrap gap-2 pb-2 pl-9">
                  {l.children.map((c) => (
                    <Link
                      key={c.href}
                      href={c.href}
                      onClick={() => setOpen(false)}
                      className={`rounded-full border px-4 py-2 text-sm ${
                        pathname === c.href ? 'border-accent text-accent' : 'border-concrete/20 text-concrete/80'
                      }`}
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="mt-8 flex flex-col gap-1 text-sm text-concrete/70">
          {phones.map((p) => (
            <a key={p.href} href={p.href}>{p.label}</a>
          ))}
          {emails.map((e) => (
            <a key={e} href={`mailto:${e}`} className="break-all">{e}</a>
          ))}
        </div>
      </div>
    </>
  );
}
