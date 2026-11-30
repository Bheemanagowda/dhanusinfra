import PageHero from '@/components/PageHero';
import ServicesIndex from '@/components/ServicesIndex';
import { services, getService } from '@/lib/data';

export const metadata = {
  title: 'Our Services',
  description: `Explore ${services.length} services by Dhanush Infra — commercial construction, PEB, facade & glazing, ACP and Fundermax cladding, UPVC, aluminium, skylights, shower cubicles and railings.`,
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="What we do"
        title="Our Services"
        image={getService('structural-glazing')?.image}
        intro="From commercial buildings and steel structures to glass facades, cladding and interiors — one accountable team for every part of your project."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
      />
      <ServicesIndex />
    </main>
  );
}
