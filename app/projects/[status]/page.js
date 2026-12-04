import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import Projects from '@/components/Projects';
import { projectStatus, getService } from '@/lib/data';

const copy = {
  completed: 'Projects we have designed, built and handed over — on schedule and to specification.',
};

// Only completed projects have a page (ongoing projects are hidden)
export function generateStaticParams() {
  return [{ status: 'completed' }];
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { status } = await params;
  const st = projectStatus[status];
  if (!st || !copy[status]) return {};
  return { title: st.label, description: copy[status], alternates: { canonical: `/projects/${status}` } };
}

export default async function ProjectStatusPage({ params }) {
  const { status } = await params;
  const st = projectStatus[status];
  if (!st || !copy[status]) notFound();

  return (
    <main>
      <PageHero
        eyebrow="Our work"
        title={st.label}
        image={getService('semi-unitized-system')?.image}
        intro={copy[status]}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Projects', href: '/projects' }, { label: st.short }]}
      />
      <Projects page status={status} />
    </main>
  );
}