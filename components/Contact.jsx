'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { services, site, getService } from '@/lib/data';
import { validateEnquiry as validate, sendEnquiry } from '@/lib/validate';
import SectionLabel from './SectionLabel';
import Icon from './Icon';

import { primaryPhone, mapEmbed, mapLink } from '@/lib/contact';
// Background photo — taken from a service in lib/data.js (change the slug to use another one)
const CONTACT_BG = getService('structural-glazing')?.image;

const empty = { name: '', phone: '', email: '', service: '', message: '' };

export default function Contact() {
  const root = useRef(null);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  // Prefill from the estimator
  useEffect(() => {
    const onPrefill = (e) => setValues((v) => ({ ...v, service: v.service || services[0].title, message: e.detail }));
    window.addEventListener('estimate:prefill', onPrefill);
    return () => window.removeEventListener('estimate:prefill', onPrefill);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-ct-head]', {
          y: 50,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: root.current, start: 'top 75%' },
        });
        gsap.from('[data-ct-col]', {
          y: 70,
          autoAlpha: 0,
          stagger: 0.15,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-ct-grid]', start: 'top 80%' },
        });
      });
    },
    { scope: root }
  );

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus('sending');
    try {
      await sendEnquiry({ type: 'contact', ...values });
      setStatus('sent');
      setValues(empty);
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" ref={root} className="relative isolate overflow-hidden bg-ink py-[50px] text-concrete">
      {/* background photo + navy overlay */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: CONTACT_BG ? `url(${CONTACT_BG})` : undefined }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-ink/95 via-ink/85 to-ink/95" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-accent/20 blur-[120px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 top-0 h-[26rem] w-[26rem] rounded-full bg-accent/10 blur-[120px]" aria-hidden="true" />

      <div className="container-site relative">
        {/* ── centred title ── */}
        <div className="mx-auto max-w-3xl text-center">
          <div data-ct-head className="flex justify-center">
            <SectionLabel index="08" light>
              Start your project
            </SectionLabel>
          </div>
          <h2 data-ct-head className="title-flow title-flow-light h-display mt-6 text-[clamp(2.25rem,4.5vw,3.5rem)]">
            Let&apos;s build something <span className="text-accent">solid.</span>
          </h2>
          <p data-ct-head className="mx-auto mt-6 max-w-xl leading-relaxed text-concrete/60">
            Tell us about your building or project. A senior engineer will call you back within one working day with next
            steps — and a free site visit.
          </p>
        </div>

        {/* ── map + form ── */}
        <div data-ct-grid className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* map */}
          <div data-ct-col className="flex flex-col gap-4">
            <div className="relative min-h-[360px] flex-1 overflow-hidden rounded-[2rem] border border-concrete/10 bg-coal">
              <iframe
                title={`${site.name} location map`}
                src={mapEmbed}
                className="absolute inset-0 h-full w-full grayscale-[0.4]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute inset-x-3 bottom-3 flex flex-col gap-3 rounded-2xl bg-ink/90 p-4 backdrop-blur sm:inset-x-4 sm:bottom-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-white">
                    <Icon name="pin" className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="eyebrow block text-concrete/50">Our office</span>
                    <span className="font-medium">{site.address}</span>
                  </span>
                </div>
                <a
                  href={mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-light shrink-0 !py-2.5 text-xs"
                >
                  Get directions <Icon name="arrowUpRight" className="h-4 w-4" />
                </a>
              </div>
            </div>

          </div>

          {/* form */}
          <div data-ct-col>
            <form onSubmit={submit} noValidate className="h-full rounded-[2rem] bg-concrete p-6 text-ink sm:p-10">
              {status === 'sent' ? (
                <div className="flex h-full min-h-[28rem] flex-col items-center justify-center text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-accent text-white">
                    <Icon name="check" className="h-8 w-8" />
                  </span>
                  <h3 className="h-display mt-6 text-5xl">Thank you!</h3>
                  <p className="mt-3 max-w-sm text-ink/65">We&apos;ve received your enquiry. Our team will call you within one working day.</p>
                  <button type="button" onClick={() => setStatus('idle')} className="btn-ghost mt-8">
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-6">
                    <p className="font-display text-3xl font-bold uppercase leading-none">Send an enquiry</p>
                    <p className="mt-2 text-sm text-ink/55">Fields marked * are required.</p>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full name *" error={errors.name}>
                      <input className="field" value={values.name} onChange={set('name')} autoComplete="name" placeholder="Your name" />
                    </Field>
                    <Field label="Mobile number *" error={errors.phone}>
                      <input className="field" value={values.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" placeholder="98XXXXXXXX" />
                    </Field>
                    <Field label="Email" error={errors.email}>
                      <input className="field" value={values.email} onChange={set('email')} type="email" autoComplete="email" placeholder="you@example.com" />
                    </Field>
                    <Field label="Service needed">
                      <select className="field appearance-none" value={values.service} onChange={set('service')}>
                        <option value="">Select a service</option>
                        {services.map((s) => (
                          <option key={s.slug}>{s.title}</option>
                        ))}
                        <option>Other</option>
                      </select>
                    </Field>
                    <Field label="Project details" className="sm:col-span-2">
                      <textarea
                        className="field min-h-[9rem] resize-y"
                        value={values.message}
                        onChange={set('message')}
                        placeholder="Location, size, type of work, timeline…"
                      />
                    </Field>

                    <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs text-ink/50">We never share your details. No spam, ever.</p>
                      <button type="submit" disabled={status === 'sending'} className="btn-accent disabled:opacity-60">
                        {status === 'sending' ? 'Sending…' : 'Request a call back'}
                        <Icon name="arrow" className="h-4 w-4" />
                      </button>
                    </div>
                    {status === 'error' && (
                      <p className="text-sm text-red-700 sm:col-span-2" role="alert">
                        Something went wrong. Please call us at {primaryPhone.label} or try again.
                      </p>
                    )}
                  </div>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, error, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="eyebrow mb-2 block text-ink/55">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-red-700">{error}</span>}
    </label>
  );
}