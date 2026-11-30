import PageHero from '@/components/PageHero';
import Contact from '@/components/Contact';
import ContactCards from '@/components/ContactCards';
import { site, getService } from '@/lib/data';

export const metadata = {
  title: 'Contact Us',
  description: `Talk to Dhanush Infra about your project. Call ${site.phone.split('/')[0].trim()} or send an enquiry for a free site visit and quotation.`,
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Get in touch"
        title="Contact Us"
        image={getService('commercial-interiors')?.image}
        intro="Tell us what you're planning. We'll call you back within one working day with next steps and a free site visit."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      />
      <ContactCards />
      <Contact />
    </main>
  );
}
