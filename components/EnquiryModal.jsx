'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { validateEnquiry, sendEnquiry } from '@/lib/validate';
import { site } from '@/lib/data';
import Photo from './Photo';
import Icon from './Icon';

import { primaryPhone, careersEmails } from '@/lib/contact';
/**
 * Enquiry / application popup.
 * Shows the selected item (service or job) with its image and name, then
 * name, phone, email, message and submit.
 *
 * Props:
 *   item    – { title, image?, tone?, icon? }  (service or position)
 *   type    – 'service' | 'career'
 *   onClose – called after the close animation
 */
export default function EnquiryModal({ item, type = 'service', onClose }) {
  const root = useRef(null);
  const panel = useRef(null);
  const firstField = useRef(null);
  const [values, setValues] = useState({ name: '', phone: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const isCareer = type === 'career';

  useGSAP(
    () => {
      gsap.from(root.current, { autoAlpha: 0, duration: 0.3 });
      gsap.from(panel.current, { y: 60, autoAlpha: 0, scale: 0.97, duration: 0.55, ease: 'power3.out' });
      gsap.from('[data-m-in]', { y: 16, autoAlpha: 0, stagger: 0.04, duration: 0.4, delay: 0.15, ease: 'power2.out' });
    },
    { scope: root }
  );

  const close = () => {
    gsap.to(panel.current, { y: 40, autoAlpha: 0, duration: 0.3, ease: 'power2.in' });
    gsap.to(root.current, { autoAlpha: 0, duration: 0.3, delay: 0.1, onComplete: onClose });
  };

  // lock page scroll, Esc to close, focus first field
  useEffect(() => {
    window.__lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    const t = setTimeout(() => firstField.current?.focus(), 350);
    return () => {
      window.__lenis?.start();
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      clearTimeout(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus('sending');
    try {
      await sendEnquiry({
        type,
        ...(isCareer ? { position: item.title } : { service: item.title }),
        ...values,
      });
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/60 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && close()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-title"
    >
      <div
        ref={panel}
        data-lenis-prevent
        className="relative max-h-[92svh] w-full max-w-2xl overflow-y-auto rounded-t-[2rem] bg-concrete shadow-2xl sm:rounded-[2rem]"
      >
        {/* selected service / job */}
        <div className="relative">
          <Photo src={item.image} alt={item.title} tone={item.tone} icon={item.icon} className="h-36 w-full sm:h-44" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" />
          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-concrete/90 text-ink transition hover:bg-accent hover:text-white"
            aria-label="Close"
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
          <div className="absolute inset-x-0 bottom-0 flex items-end gap-4 p-5 text-concrete sm:p-7">
            {item.icon && (
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent text-white">
                <Icon name={item.icon} />
              </span>
            )}
            <div>
              <p className="eyebrow text-concrete/70">{isCareer ? 'Apply for' : 'Enquiry for'}</p>
              <h2 id="enquiry-title" className="font-display text-3xl font-bold uppercase leading-none sm:text-4xl">
                {item.title}
              </h2>
            </div>
          </div>
        </div>

        {status === 'sent' ? (
          <div className="flex flex-col items-center px-6 py-14 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-accent text-white">
              <Icon name="check" className="h-8 w-8" />
            </span>
            <h3 className="h-display mt-6 text-4xl">Thank you!</h3>
            <p className="mt-2 max-w-sm text-ink/65">
              {isCareer
                ? `We've received your application for ${item.title}. Our HR team will contact you if your profile matches.`
                : `We've received your enquiry for ${item.title}. Our team will call you within one working day.`}
            </p>
            <button type="button" onClick={close} className="btn-accent mt-8">
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="grid gap-4 p-5 sm:grid-cols-2 sm:p-7">
            <Field label={isCareer ? 'Position' : 'Service'} className="sm:col-span-2">
              <div className="field flex items-center gap-3 bg-ink/5 text-ink/80">
                {item.icon && <Icon name={item.icon} className="h-5 w-5 text-accent" />}
                <input readOnly value={item.title} className="w-full bg-transparent font-semibold outline-none" aria-readonly="true" />
              </div>
            </Field>
            <Field label="Full name *" error={errors.name}>
              <input ref={firstField} className="field" value={values.name} onChange={set('name')} autoComplete="name" placeholder="Your name" />
            </Field>
            <Field label="Phone number *" error={errors.phone}>
              <input className="field" value={values.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" placeholder="98XXXXXXXX" />
            </Field>
            <Field label="Email ID" error={errors.email} className="sm:col-span-2">
              <input className="field" type="email" value={values.email} onChange={set('email')} autoComplete="email" placeholder="you@example.com" />
            </Field>
            <Field label="Message" className="sm:col-span-2">
              <textarea
                className="field min-h-[7rem] resize-y"
                value={values.message}
                onChange={set('message')}
                placeholder={
                  isCareer
                    ? 'Your experience, current location, notice period, and a link to your CV…'
                    : 'Project location, approximate size, timeline…'
                }
              />
            </Field>
            {isCareer && (
              <p data-m-in className="text-xs text-ink/55 sm:col-span-2">
                You can also email your CV to{' '}
                <a href={`mailto:${careersEmails[0]}`} className="font-semibold text-ink underline">
                  {careersEmails[0]}
                </a>
                .
              </p>
            )}
            {status === 'error' && (
              <p className="text-sm text-red-700 sm:col-span-2" role="alert">
                Something went wrong. Please call {primaryPhone.label} or try again.
              </p>
            )}
            <div data-m-in className="flex flex-col-reverse gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <a href={primaryPhone.href} className="text-center text-sm font-medium text-ink/60 hover:text-ink sm:text-left">
                Or call {primaryPhone.label}
              </a>
              <button type="submit" disabled={status === 'sending'} className="btn-accent disabled:opacity-60">
                {status === 'sending' ? 'Sending…' : isCareer ? 'Submit application' : 'Submit enquiry'}
                <Icon name="arrow" className="h-4 w-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({ label, error, children, className = '' }) {
  return (
    <label data-m-in className={`block ${className}`}>
      <span className="eyebrow mb-2 block text-ink/55">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-red-700">{error}</span>}
    </label>
  );
}
