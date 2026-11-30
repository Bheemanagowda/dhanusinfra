import Link from 'next/link';
import PageHero from '@/components/PageHero';
import AboutContent from '@/components/AboutContent';
import Stats from '@/components/Stats';
import WhyUs from '@/components/WhyUs';
import Clients from '@/components/Clients';
import Icon from '@/components/Icon';
import { site, getService } from '@/lib/data';

export const metadata = {
  title: 'About Us',
  description: `${site.name} — a Bengaluru construction and facade company delivering commercial buildings, PEB, facade & glazing, cladding and interiors under one roof.`,
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About us"
        title="About Us"
        image={getService('commercial-construction')?.image}
        intro="Construction, facades, glazing and interiors — delivered by one accountable team from site survey to handover."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
      />
      <AboutContent />
      <Stats />
      <WhyUs />
      <Clients />
      <section className="pb-20 sm:pb-28">
        <div className="container-site">
          <div className="flex flex-col items-start gap-5 rounded-[1.75rem] bg-brand p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <p className="eyebrow text-white/60">Let&apos;s talk</p>
              <p className="h-display mt-2 text-[clamp(2rem,4vw,3.25rem)]">Planning a project? We&apos;re ready.</p>
            </div>
            <Link href="/contact" className="btn shrink-0 bg-white text-brand hover:bg-accent hover:text-white">
              Contact us <Icon name="arrowUpRight" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
