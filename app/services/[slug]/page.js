import { notFound } from 'next/navigation';
import ServiceDetail from '@/components/ServiceDetail';
import { services, getService } from '@/lib/data';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: `${s.title} in Bengaluru`,
    description: `${s.short} ${s.intro[0].slice(0, 110)}…`,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.title} | Dhanush Infra`, description: s.short },
  };
}

export const dynamicParams = false;

export default async function ServicePage({ params }) {
  const { slug } = await params;
  if (!getService(slug)) notFound();
  return (
    <main>
      <ServiceDetail slug={slug} />
    </main>
  );
}
