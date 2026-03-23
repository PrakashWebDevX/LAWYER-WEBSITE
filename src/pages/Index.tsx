import ScrollProgress from '@/components/ScrollProgress';
import BackToTop from '@/components/BackToTop';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import BilingualStrip from '@/components/BilingualStrip';
import AboutSection from '@/components/AboutSection';
import PracticeAreas from '@/components/PracticeAreas';
import ExperienceSection from '@/components/ExperienceSection';
import AchievementsSection from '@/components/AchievementsSection';
import WhyChooseMe from '@/components/WhyChooseMe';
import ConsultationFlow from '@/components/ConsultationFlow';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';
import FooterSection from '@/components/FooterSection';

const Index = () => (
  <>
    <ScrollProgress />
    <Navbar />
    <HeroSection />
    <BilingualStrip />
    <AboutSection />
    <PracticeAreas />
    <ExperienceSection />
    <AchievementsSection />
    <WhyChooseMe />
    <ConsultationFlow />
    <TestimonialsSection />
    <ContactSection />
    <FooterSection />
    <BackToTop />
  </>
);

export default Index;
