'use client';

import { useMemo, useRef, useState } from 'react';
import { gsap, useGSAP, scrollToHash } from '@/lib/gsap';
import { packages, addons } from '@/lib/data';
import SectionLabel from './SectionLabel';
import Icon from './Icon';

/** ₹ in lakhs / crores, Indian style */
function inr(n) {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(1)} L`;
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
}

export default function Estimator() {
  const root = useRef(null);
  const lowEl = useRef(null);
  const highEl = useRef(null);

  const [area, setArea] = useState(1800);
  const [pkg, setPkg] = useState('standard');
  const [extras, setExtras] = useState({});

  const safeArea = Math.min(10000, Math.max(500, area || 0));

  const { low, high, months, rate } = useMemo(() => {
    const area = safeArea;
    const p = packages.find((x) => x.id === pkg);
    let total = area * p.rate;
    addons.forEach((a) => {
      if (!extras[a.id]) return;
      total += a.perSqft ? a.perSqft * area : a.flat;
    });
    return {
      low: total * 0.93,
      high: total * 1.07,
      months: Math.max(6, Math.ceil(area / 450) + 4),
      rate: p.rate,
    };
  }, [safeArea, pkg, extras]);

  const shown = useRef({ low, high });

  // Animate the numbers whenever the estimate changes
  useGSAP(
    () => {
      gsap.to(shown.current, {
        low,
        high,
        duration: 0.8,
        ease: 'power3.out',
        overwrite: true,
        onUpdate: () => {
          if (lowEl.current) lowEl.current.textContent = inr(shown.current.low);
          if (highEl.current) highEl.current.textContent = inr(shown.current.high);
        },
      });
    },
    { dependencies: [low, high], scope: root }
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-est-in]', {
          y: 50,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: root.current, start: 'top 70%' },
        });
      });
    },
    { scope: root }
  );

  const sendToContact = () => {
    const p = packages.find((x) => x.id === pkg);
    const picked = addons.filter((a) => extras[a.id]).map((a) => a.label);
    const msg = `Hi, I'd like a detailed quote.\nBuilt-up area: ${safeArea} sq ft\nPackage: ${p.name}${
      picked.length ? `\nAdd-ons: ${picked.join(', ')}` : ''
    }\nEstimate shown: ${inr(low)} – ${inr(high)}`;
    window.dispatchEvent(new CustomEvent('estimate:prefill', { detail: msg }));
    scrollToHash('#contact');
  };

  const pct = ((safeArea - 500) / (10000 - 500)) * 100;

  return (
    <section id="estimate" ref={root} className="py-24 sm:py-32 lg:py-40">
      <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div data-est-in>
            <SectionLabel index="06">Instant estimate</SectionLabel>
          </div>
          <h2 data-est-in className="title-flow h-display mt-6 text-[clamp(2.75rem,6vw,5.5rem)]">
            What will
            <br />
            it <span className="text-accent">cost?</span>
          </h2>
          <p data-est-in className="mt-6 max-w-md leading-relaxed text-ink/65">
            Get a ballpark figure in seconds. Move the slider, pick a package, and send it straight to our team for a
            detailed, line-item quote.
          </p>
          <p data-est-in className="mt-6 max-w-md rounded-2xl border border-ink/10 bg-white/50 p-4 text-sm text-ink/60">
            Indicative only. Final pricing depends on soil conditions, design, structure and specifications chosen.
          </p>
        </div>

        <div data-est-in className="overflow-hidden rounded-[2rem] bg-ink text-concrete lg:col-span-7">
          <div className="space-y-9 p-6 sm:p-10">
            {/* Area */}
            <div>
              <div className="flex items-end justify-between gap-4">
                <label htmlFor="area" className="eyebrow text-concrete/60">
                  Built-up area
                </label>
                <div className="flex items-baseline gap-2">
                  <input
                    type="number"
                    min={500}
                    max={10000}
                    step={50}
                    value={area}
                    onChange={(e) => setArea(Number(e.target.value) || 0)}
                    onBlur={() => setArea(safeArea)}
                    className="w-28 bg-transparent text-right font-display text-4xl font-bold outline-none"
                    aria-label="Built-up area in square feet"
                  />
                  <span className="font-mono text-xs text-concrete/50">SQ FT</span>
                </div>
              </div>
              <input
                id="area"
                type="range"
                min={500}
                max={10000}
                step={50}
                value={safeArea}
                onChange={(e) => setArea(Number(e.target.value))}
                className="mt-5 h-2 w-full cursor-pointer appearance-none rounded-full accent-[#1D5FD8]"
                style={{ background: `linear-gradient(90deg,#1D5FD8 ${pct}%, rgba(244,246,250,.15) ${pct}%)` }}
              />
            </div>

            {/* Package */}
            <fieldset>
              <legend className="eyebrow mb-4 text-concrete/60">Package</legend>
              <div className="grid gap-3 sm:grid-cols-3">
                {packages.map((p) => (
                  <label
                    key={p.id}
                    className={`cursor-pointer rounded-2xl border p-4 transition-colors ${
                      pkg === p.id ? 'border-accent bg-accent/10' : 'border-concrete/15 hover:border-concrete/40'
                    }`}
                  >
                    <input type="radio" name="pkg" value={p.id} checked={pkg === p.id} onChange={() => setPkg(p.id)} className="sr-only" />
                    <span className="block font-display text-2xl font-bold uppercase">{p.name}</span>
                    <span className="mt-1 block font-mono text-xs text-accent">₹{p.rate.toLocaleString('en-IN')}/sq ft</span>
                    <span className="mt-2 block text-xs leading-relaxed text-concrete/55">{p.note}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Add-ons */}
            <fieldset>
              <legend className="eyebrow mb-4 text-concrete/60">Add-ons</legend>
              <div className="flex flex-wrap gap-3">
                {addons.map((a) => (
                  <label
                    key={a.id}
                    className={`flex cursor-pointer items-center gap-3 rounded-full border px-4 py-2.5 text-sm transition-colors ${
                      extras[a.id] ? 'border-accent bg-accent text-white' : 'border-concrete/15 hover:border-concrete/40'
                    }`}
                  >
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={!!extras[a.id]}
                      onChange={(e) => setExtras((x) => ({ ...x, [a.id]: e.target.checked }))}
                    />
                    <span
                      className={`grid h-5 w-5 place-items-center rounded-full border ${extras[a.id] ? 'border-white' : 'border-concrete/40'}`}
                    >
                      {extras[a.id] && <span className="h-2 w-2 rounded-full bg-white" />}
                    </span>
                    {a.label}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          {/* Result */}
          <div className="border-t border-concrete/10 bg-coal p-6 sm:p-10">
            <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-concrete/50">Estimated project cost</p>
                <p className="h-display mt-3 text-[clamp(2.5rem,6vw,4.5rem)]" aria-live="polite">
                  <span ref={lowEl}>{inr(low)}</span>
                  <span className="px-3 text-concrete/30">–</span>
                  <span ref={highEl} className="text-accent">
                    {inr(high)}
                  </span>
                </p>
                <p className="mt-3 font-mono text-xs text-concrete/50">
                  ~{months} months · base ₹{rate.toLocaleString('en-IN')}/sq ft
                </p>
              </div>
              <button type="button" onClick={sendToContact} className="btn-light shrink-0">
                Get exact quote <Icon name="arrow" className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
