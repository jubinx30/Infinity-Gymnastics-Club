import HeroSection from '../components/home/HeroSection';
import WelcomeSection from '../components/home/WelcomeSection';
import ProgramPreview from '../components/home/ProgramPreview';
import EventPreview from '../components/home/EventPreview';
import TestimonialSlider from '../components/home/TestimonialSlider';
import EnrollmentBanner from '../components/home/EnrollmentBanner';
import { useEvents } from '../hooks/useEvents';

export default function Home() {
  const { events, loading, error } = useEvents();

  return (
    <div className="space-y-6 pb-4">
      <HeroSection />
      <WelcomeSection />
      <ProgramPreview />
      <EventPreview events={events} loading={loading} error={error} />
      <TestimonialSlider />
      <EnrollmentBanner />
    </div>
  );
}
