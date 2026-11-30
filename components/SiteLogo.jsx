/** Company logo (public/images/logo.png) on a white chip so it reads on any background. */
export default function SiteLogo({ className = 'h-12' }) {
  return (
    <span className={`inline-flex items-center rounded-xl bg-white px-2.5 py-1.5 shadow-sm ring-1 ring-ink/10 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/logo.png" alt="Dhanush Enterprises logo" width="640" height="173" className="h-full w-auto" />
    </span>
  );
}
