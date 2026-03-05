import HeroSection from "@/components/HeroSection";
import ProgramsSection from "@/components/ProgramsSection";
import DailySchedule from "@/components/DailySchedule";
import BookingSection from "@/components/BookingSection";
import FooterSection from "@/components/FooterSection";
import FloatingPopup from "@/components/FloatingPopup";

const Index = () => (
  <main className="overflow-x-hidden">
    <HeroSection />
    <ProgramsSection />
    <DailySchedule />
    <BookingSection />
    <FooterSection />
    <FloatingPopup />
  </main>
);

export default Index;
