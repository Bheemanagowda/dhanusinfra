import PageHero from '@/components/PageHero';
import CareersContent from '@/components/CareersContent';

import { getService } from '@/lib/data';
export const metadata = {
  title: 'Careers',
  description: 'Join Dhanush Infra — openings for site engineers, facade designers, project managers, fabricators and more in Bengaluru.',
  alternates: { canonical: '/careers' },
};

export default function CareersPage() {
  return (
    <main>
      <PageHero
        eyebrow="Careers"
        title="Careers"
        image={getService('aluminium-fabrication')?.image}
        intro="We're always looking for engineers, designers, fabricators and installers who take pride in doing things right."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Careers' }]}
      />
      <CareersContent />
    </main>
  );
}
