import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import About from '@/components/About';
import Services from '@/components/Services';
import Process from '@/components/Process';
import Projects from '@/components/Projects';
import Stats from '@/components/Stats';
import Clients from '@/components/Clients';
import TestimonialGlobe from '@/components/TestimonialGlobe';
import Faq from '@/components/Faq';
import WhyUs from '@/components/WhyUs';
import Contact from '@/components/Contact';
import Brands from '@/components/Brands';

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Process />
      <Projects status="completed" />
      <Stats />
      <Brands/>
      <WhyUs />
      <TestimonialGlobe />
      <Faq />
      <Contact />
      <Clients />
    </main>
  );
}
