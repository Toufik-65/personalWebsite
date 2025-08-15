import AboutSection5 from "../components/about/AboutSection5";
import BlogSection4 from "../components/blog/BlogSection4";
import BrandSection from "../components/brand/BrandSection";
import CounterSection from "../components/counter/CounterSection";
import CtaSection5 from "../components/cta/CtaSection5";
import CtaSection6 from "../components/cta/CtaSection6";
import SectionErrorBoundary from "../components/error-boundaries/SectionErrorBoundary";
import FooterSection4 from "../components/footer/FooterSection4";
import HeaderSection from "../components/header/HeaderSection";
import HeroSection4 from "../components/hero/HeroSection4";
import MobileMenuModal from "../components/modal/MobileMenuModal";
import VideoModal from "../components/modal/VideoModal";
import PricingSection2 from "../components/pricing/PricingSection2";
import ProjectSection4 from "../components/project/ProjectSection4";
import ServiceSection5 from "../components/service/ServiceSection5";
import TeamSection2 from "../components/team/TeamSection2";
import TestimonySection4 from "../components/testimony/TestimonySection4";
import VideoSection from "../components/video/VideoSection";
import { useCustomContext } from "../context/context";

const HomePage4 = () => {
  const { isMenuOpen, isVideoModalOpen, toggleMobileMenu, toggleVideoModal } =
    useCustomContext();
  return (
    <main className="body-bg-4">
      <SectionErrorBoundary sectionName="Header">
        <HeaderSection variant />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Hero Section 4">
        <HeroSection4 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Brand Section">
        <BrandSection variant="style-2" />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="About Section 5">
        <AboutSection5 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Service Section 5">
        <ServiceSection5 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Video Section">
        <VideoSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Project Section 4">
        <ProjectSection4 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Counter Section">
        <CounterSection variant="style-2" />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="CTA Section 5">
        <CtaSection5 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Testimony Section 4">
        <TestimonySection4 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Team Section 2">
        <TeamSection2 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Pricing Section 2">
        <PricingSection2 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Blog Section 4">
        <BlogSection4 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="CTA Section 6">
        <CtaSection6 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Footer">
        <FooterSection4 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Video Modal">
        <VideoModal isOpen={isVideoModalOpen} toggle={toggleVideoModal} />
      </SectionErrorBoundary>
      <SectionErrorBoundary sectionName="Mobile Menu">
        <MobileMenuModal isOpen={isMenuOpen} toggle={toggleMobileMenu} />
      </SectionErrorBoundary>
    </main>
  );
};

export default HomePage4;
