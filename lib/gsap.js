'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

/** Scroll smoothly to an in-page anchor like "#contact". */
export function scrollToHash(hash) {
  if (typeof window === 'undefined') return;
  const el = hash === '#top' ? document.body : document.querySelector(hash);
  if (!el) return;
  if (window.__lenis) {
    window.__lenis.scrollTo(hash === '#top' ? 0 : el, { offset: -72, duration: 1.4 });
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/** Run `cb` once the preloader has finished. Returns a cleanup function. */
export function onReady(cb) {
  if (typeof window === 'undefined') return () => {};
  if (window.__appReady) {
    cb();
    return () => {};
  }
  window.addEventListener('app:ready', cb, { once: true });
  return () => window.removeEventListener('app:ready', cb);
}

export { gsap, ScrollTrigger, useGSAP };
