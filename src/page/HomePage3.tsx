import AboutCompanySection2 from "../components/about/AboutCompanySection2";
import AboutSection3 from "../components/about/AboutSection3";
import AboutSection4 from "../components/about/AboutSection4";
import BlogSection3 from "../components/blog/BlogSection3";
import BrandSection2 from "../components/brand/BrandSection2";
import CoreAdvantageSection3 from "../components/core-advantage/CoreAdvantageSection3";
import CtaSection4 from "../components/cta/CtaSection4";
import SectionErrorBoundary from "../components/error-boundaries/SectionErrorBoundary";
import FaqSection2 from "../components/faq/FaqSection2";
import FooterSection3 from "../components/footer/FooterSection3";
import HeaderSection2 from "../components/header/HeaderSection2";
import HeroSection3 from "../components/hero/HeroSection3";
import MarqueeSection from "../components/marquee/MarqueeSection";
import MobileMenuModal from "../components/modal/MobileMenuModal";
import VideoModal from "../components/modal/VideoModal";
import ProjectSection3 from "../components/project/ProjectSection3";
import ServiceSection4 from "../components/service/ServiceSection4";
import TestimonySection3 from "../components/testimony/TestimonySection3";
import { useCustomContext } from "../context/context";

const HomePage3 = () => {
  const { isMenuOpen, isVideoModalOpen, toggleMobileMenu, toggleVideoModal } =
    useCustomContext();
  return (
    <>
      <SectionErrorBoundary sectionName="Header">
        <HeaderSection2 variant />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Hero Section 3">
        <HeroSection3 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="About Section 3">
        <AboutSection3 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Service Section 4">
        <ServiceSection4 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="About Company Section 2">
        <AboutCompanySection2 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Brand Section 2">
        <BrandSection2 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="About Section 4">
        <AboutSection4 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Core Advantage Section 3">
        <CoreAdvantageSection3 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Project Section 3">
        <ProjectSection3 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Marquee Section">
        <MarqueeSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Testimony Section 3">
        <TestimonySection3 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="CTA Section 4">
        <CtaSection4 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="FAQ Section 2">
        <FaqSection2 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Blog Section 3">
        <BlogSection3 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Footer">
        <FooterSection3 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Video Modal">
        <VideoModal isOpen={isVideoModalOpen} toggle={toggleVideoModal} />
      </SectionErrorBoundary>
      <SectionErrorBoundary sectionName="Mobile Menu">
        <MobileMenuModal isOpen={isMenuOpen} toggle={toggleMobileMenu} />
      </SectionErrorBoundary>
    </>
  );
};

export default HomePage3;
