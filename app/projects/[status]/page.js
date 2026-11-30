import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import Projects from '@/components/Projects';
import { projectStatus, getService } from '@/lib/data';

const copy = {
  completed: 'Projects we have designed, built and handed over — on schedule and to specification.',
  ongoing: 'Projects our teams are executing right now, with live progress from site.',
};

export function generateStaticParams() {
  return Object.keys(projectStatus).map((status) => ({ status }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { status } = await params;
  const st = projectStatus[status];
  if (!st) return {};
  return { title: st.label, description: copy[status], alternates: { canonical: `/projects/${status}` } };
}

export default async function ProjectStatusPage({ params }) {
  const { status } = await params;
  const st = projectStatus[status];
  if (!st) notFound();
  const other = status === 'completed' ? 'ongoing' : 'completed';

  return (
    <main>
      <PageHero
        eyebrow="Our work"
        title={st.label}
        image={getService(status === 'ongoing' ? 'facade-and-glazing' : 'semi-unitized-system')?.image}
        intro={copy[status]}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Projects', href: '/projects' }, { label: st.short }]}
      >
        <Link href={`/projects/${other}`} className="btn border border-concrete/30 text-concrete hover:bg-concrete hover:text-ink">
          View {projectStatus[other].label.toLowerCase()}
        </Link>
      </PageHero>
      <Projects page status={status} />
    </main>
  );
}
