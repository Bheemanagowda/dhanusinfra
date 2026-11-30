import { site } from '@/lib/data';
import { phones, emails, mapLink } from '@/lib/contact';
import Icon from './Icon';
import BrandIcon from './BrandIcon';

/** Contact-detail cards for the Contact page: phone, email, address, hours. */
export default function ContactCards() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-site mb-10 text-center sm:mb-12">
        <p className="eyebrow flex items-center justify-center gap-3 text-accent">
          <span className="h-px w-10 bg-accent" /> Reach us <span className="h-px w-10 bg-accent" />
        </p>
        <h2 className="title-flow h-display mt-4 text-[clamp(2.5rem,5.5vw,4.75rem)]">
          Contact <span className="text-accent">details</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-ink/65">
          Call, email or visit our office — or message us on WhatsApp. We&apos;re happy to help.
        </p>
      </div>
      <div className="container-site grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card icon="phone" label="Call us">
          {phones.map((p) => (
            <a key={p.href} href={p.href} className="block text-lg font-semibold hover:text-accent">
              {p.label}
            </a>
          ))}
        </Card>

        <Card icon="mail" label="Email us">
          {emails.map((e) => (
            <a key={e} href={`mailto:${e}`} className="block break-all font-semibold leading-snug hover:text-accent">
              {e}
            </a>
          ))}
        </Card>

        <Card icon="pin" label="Visit us">
          <p className="font-semibold leading-snug">{site.address}</p>
          <a href={mapLink} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline">
            Get directions <Icon name="arrowUpRight" className="h-4 w-4" />
          </a>
        </Card>

        <Card icon="clock" label="Working hours">
          <p className="font-semibold">{site.hours}</p>
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#25D366] py-1.5 pl-1.5 pr-4 text-sm font-semibold text-white transition hover:brightness-95"
          >
            <BrandIcon name="whatsapp" className="h-7 w-7" /> Chat on WhatsApp
          </a>
        </Card>
      </div>
    </section>
  );
}

function Card({ icon, label, children }) {
  return (
    <div className="group rounded-[1.5rem] border border-ink/10 bg-white p-6 shadow-[0_20px_50px_-30px_rgba(7,26,61,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-accent">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white transition-colors group-hover:bg-accent">
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <p className="eyebrow mt-5 text-ink/50">{label}</p>
      <div className="mt-2 space-y-1 text-ink">{children}</div>
    </div>
  );
}
