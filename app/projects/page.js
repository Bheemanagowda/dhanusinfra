import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Projects from '@/components/Projects';
import Stats from '@/components/Stats';

import { getService } from '@/lib/data';
export const metadata = {
  title: 'Projects',
  description: 'Completed commercial, facade & glazing, cladding and interior projects by Dhanush Infra.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Our work"
        title="Our Projects"
        image={getService('pre-engineered-buildings')?.image}
        intro="Every project is built on clear drawings, honest pricing and stage-wise quality checks — here's what we've designed, built and handed over."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Projects' }]}
      >
        <Link href="/projects/completed" className="btn-accent">Completed projects</Link>
      </PageHero>
      <Projects page status="completed" heading="Completed" />
      <Stats />
    </main>
  );
}