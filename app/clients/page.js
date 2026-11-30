import Link from 'next/link';
import PageHero from '@/components/PageHero';
import ClientLogo from '@/components/ClientLogo';
import Stats from '@/components/Stats';
import Icon from '@/components/Icon';
import { clients, getService } from '@/lib/data';

export const metadata = {
  title: 'Our Clients',
  description: 'Businesses across Bengaluru that trust Dhanush Infra for commercial construction, PEB, facades, glazing and interiors.',
  alternates: { canonical: '/clients' },
};

export default function ClientsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Clients"
        title="Our Clients"
        image={getService('semi-unitized-system')?.image}
        intro="From IT parks and hospitals to showrooms and factories — the businesses we've built, clad and fitted out for."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Clients' }]}
      />

      <section className="py-14 sm:py-20">
        <div className="container-site grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {clients.map((c, i) => (
            <ClientLogo key={c.logo || i} client={c} className="h-28 w-full sm:h-36" />
          ))}
        </div>

        <div className="container-site mt-12">
          <div className="flex flex-col items-start gap-5 rounded-[1.75rem] bg-accent p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <p className="h-display text-[clamp(2rem,4vw,3.25rem)]">Become our next success story.</p>
            <Link href="/contact" className="btn shrink-0 bg-ink text-concrete hover:bg-concrete hover:text-ink">
              Start your project <Icon name="arrowUpRight" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <Stats />
    </main>
  );
}