import { EmergencyStrip } from '../components/home/EmergencyStrip';
import { Hero } from '../components/home/Hero';
import { MissionSection } from '../components/home/MissionSection';
import { ServicesGrid } from '../components/home/ServicesGrid';
import { TeamPreview } from '../components/home/TeamPreview';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { FAQPreview } from '../components/home/FAQPreview';
import { BookingCTA } from '../components/home/BookingCTA';

export default function HomePage() {
  return (
    <main>
      <EmergencyStrip />
      <Hero />
      <MissionSection />
      <ServicesGrid />
      <TeamPreview />
      <TestimonialsSection />
      <WhyChooseUs />
      <FAQPreview />
      <BookingCTA />
    </main>
  );
}
