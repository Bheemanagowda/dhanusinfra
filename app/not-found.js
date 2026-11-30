import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="grid min-h-[80svh] place-items-center bg-grid px-5 pt-32 text-center">
      <div>
        <p className="eyebrow text-accent">Error 404</p>
        <h1 className="h-display mt-4 text-[clamp(4rem,14vw,10rem)]">Not built yet.</h1>
        <p className="mx-auto mt-4 max-w-md text-ink/65">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <Link href="/" className="btn-accent mt-8">Back to home</Link>
      </div>
    </main>
  );
}
