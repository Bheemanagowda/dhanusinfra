import { site } from './data';

// Reads the contact details from lib/data.js and turns them into clean links.
// (data.js can hold several numbers "A / B" and several emails "a,b".)

const digits = (s) => s.replace(/\D/g, '');

export const phones = site.phone
  .split('/')
  .map((p) => digits(p))
  .filter(Boolean)
  .map((d) => {
    const local = d.slice(-10);
    return { label: `+91 ${local.slice(0, 5)} ${local.slice(5)}`, href: `tel:+91${local}` };
  });

export const emails = site.email.split(',').map((e) => e.trim()).filter(Boolean);
export const careersEmails = (site.careersEmail || site.email).split(',').map((e) => e.trim()).filter(Boolean);

export const primaryPhone = phones[0];
export const primaryEmail = emails[0];

// If the map links in data.js are still the generic "Bengaluru" ones, point them at the office address instead.
const generic = (u) => !u || /q(uery)?=Bengaluru(&|$)/.test(u);
export const mapEmbed = generic(site.mapEmbed)
  ? `https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`
  : site.mapEmbed;
export const mapLink = generic(site.mapLink)
  ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`
  : site.mapLink;
