import { Hero } from '@/components/sections/Hero';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { TestimonialsCarousel } from '@/components/sections/TestimonialsCarousel';
import { CTASection } from '@/components/sections/CTASection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <TestimonialsCarousel />
      <CTASection />
    </>
  );
}
