/** One client tile: shows the logo image if provided, otherwise a text wordmark. */
export default function ClientLogo({ client, className = '' }) {
  return (
    <div
      className={`group flex h-24 shrink-0 items-center justify-center rounded-2xl border border-ink/10 bg-white/70 px-6 transition-colors duration-300 hover:border-ink sm:h-28 ${className}`}
      title={client.name}
    >
      {client.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={client.logo}
          alt={client.name}
          loading="lazy"
          className="max-h-12 w-auto max-w-[9rem] object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
        />
      ) : (
        <span className="text-center">
          <span className="block font-display text-2xl font-extrabold uppercase leading-none text-ink/70 transition-colors group-hover:text-ink">
            {client.name}
          </span>
          {client.sector && <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">{client.sector}</span>}
        </span>
      )}
    </div>
  );
}
