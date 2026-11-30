import { site, services } from '@/lib/data';

export default function sitemap() {
  const pages = ['', '/about', '/services', '/projects', '/projects/completed', '/projects/ongoing', '/clients', '/testimonials', '/gallery', '/careers', '/contact'];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date(), changeFrequency: 'monthly', priority: p === '' ? 1 : 0.8 })),
    ...services.map((s) => ({ url: `${site.url}${s.href}`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 })),
  ];
}
