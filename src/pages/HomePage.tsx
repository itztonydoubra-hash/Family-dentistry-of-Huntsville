import EmergencyStrip from '../components/home/EmergencyStrip';
import Hero from '../components/home/Hero';
import MissionSection from '../components/home/MissionSection';
import ServicesGrid from '../components/home/ServicesGrid';
import TeamPreview from '../components/home/TeamPreview';
import TestimonialsSection from '../components/home/TestimonialsSection';
import WhyChooseUs from '../components/home/WhyChooseUs';
import FAQPreview from '../components/home/FAQPreview';
import BookingCTA from '../components/home/BookingCTA';
import DentalJingle from '../components/fun/DentalJingle';

export default function HomePage() {
  return (
    <main className="page-enter">
      <EmergencyStrip />
      <Hero />
      <MissionSection />
      <ServicesGrid />
      <DentalJingle />
      <TestimonialsSection />
      <TeamPreview />
      <WhyChooseUs />
      <FAQPreview />
      <BookingCTA />
    </main>
  );
}
