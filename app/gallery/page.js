import PageHero from '@/components/PageHero';
import GalleryGrid from '@/components/GalleryGrid';

import { getService } from '@/lib/data';
export const metadata = {
  title: 'Gallery',
  description: 'Photos from Dhanush Infra sites — construction, PEB, facades, glass work and interiors.',
  alternates: { canonical: '/gallery' },
};

export default function GalleryPage() {
  return (
    <main>
      <PageHero
        eyebrow="On site"
        title="Gallery"
        image={getService('acp-cladding')?.image}
        intro="A look at our work in progress and finished — from steel and concrete to glass, cladding and interiors."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Gallery' }]}
      />
      <GalleryGrid />
    </main>
  );
}
