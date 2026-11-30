'use client';

import { useState } from 'react';

/** One client tile: shows the logo image if it loads, otherwise the client name as a wordmark. */
export default function ClientLogo({ client, className = '' }) {
  const [failed, setFailed] = useState(false);
  const showLogo = client.logo && !failed;
  const label = client.name || 'Our client';

  return (
    <div
      className={`group flex h-24 shrink-0 items-center justify-center rounded-2xl border border-ink/10 bg-white px-6 transition-colors duration-300 hover:border-ink sm:h-28 ${className}`}
      title={client.name || undefined}
    >
      {showLogo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={client.logo}
          alt={label}
          loading="lazy"
          onError={() => setFailed(true)}
          className="max-h-[70%] w-auto max-w-[88%] object-contain transition-transform duration-300 group-hover:scale-110"
        />
      ) : (
        <span className="text-center">
          <span className="block font-display text-xl font-extrabold uppercase leading-none text-ink/70 transition-colors group-hover:text-ink sm:text-2xl">
            {label}
          </span>
          {client.sector && <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">{client.sector}</span>}
        </span>
      )}
    </div>
  );
}
