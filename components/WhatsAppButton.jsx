import { site } from '@/lib/data';
import BrandIcon from './BrandIcon';

export default function WhatsAppButton() {
  const text = encodeURIComponent(`Hi ${site.name}, I'd like to discuss a construction project.`);
  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-[#25D366] p-1.5 text-white shadow-[0_10px_30px_rgba(37,211,102,0.45)] transition-transform hover:scale-105 sm:bottom-8 sm:right-8 sm:pr-5"
      aria-label="Chat with us on WhatsApp"
    >
      <span className="relative">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-60" />
        <BrandIcon name="whatsapp" className="relative h-12 w-12" />
      </span>
      <span className="hidden text-sm font-semibold sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
