import Link from 'next/link';
import PageHero from '@/components/PageHero';
import TestimonialGlobe from '@/components/TestimonialGlobe';
import Clients from '@/components/Clients';
import Icon from '@/components/Icon';
import { getService } from '@/lib/data';

export const metadata = {
  title: 'Testimonials',
  description: 'What our clients say about working with Dhanush Infra on construction, facade, glazing and interior projects.',
  alternates: { canonical: '/testimonials' },
};

export default function TestimonialsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Client stories"
        title="Testimonials"
        image={getService('structural-glazing')?.image}
        intro="Real words from the people we've built for — developers, businesses and building owners across Bengaluru."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Clients', href: '/clients' }, { label: 'Testimonials' }]}
      />
       <Clients />
      <TestimonialGlobe />
     
      <section className="pb-[50px] pt-[20px] ">
        <div className="container-site">
          <div className="flex flex-col items-start gap-5 rounded-[1.75rem] bg-brand p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <p className="eyebrow text-white/60">Worked with us?</p>
              <p className="h-display mt-2 text-[clamp(1.75rem,3.5vw,2.75rem)]">We&apos;d love to hear your feedback.</p>
            </div>
            <Link href="/contact" className="btn shrink-0 bg-white text-brand hover:bg-accent hover:text-white">
              Share your experience <Icon name="arrowUpRight" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
