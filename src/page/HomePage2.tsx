import AboutCompanySection from "../components/about/AboutCompanySection";
import AboutSection2 from "../components/about/AboutSection2";
import BlogSection2 from "../components/blog/BlogSection2";
import BrandSection2 from "../components/brand/BrandSection2";
import CoreAdvantageSection2 from "../components/core-advantage/CoreAdvantageSection2";
import CounterSection2 from "../components/counter/CounterSection2";
import CtaSection3 from "../components/cta/CtaSection3";
import SectionErrorBoundary from "../components/error-boundaries/SectionErrorBoundary";
import FooterSection2 from "../components/footer/FooterSection2";
import HeaderSection2 from "../components/header/HeaderSection2";
import HeroSection2 from "../components/hero/HeroSection2";
import MobileMenuModal from "../components/modal/MobileMenuModal";
import VideoModal from "../components/modal/VideoModal";
import WorkingProcessSection from "../components/process/WorkingProcessSection";
import ProjectSection2 from "../components/project/ProjectSection2";
import ServiceSection3 from "../components/service/ServiceSection3";
import TeamSection from "../components/team/TeamSection";
import TestimonySection2 from "../components/testimony/TestimonySection2";
import { useCustomContext } from "../context/context";

const HomePage2 = () => {
  const { isMenuOpen, isVideoModalOpen, toggleMobileMenu, toggleVideoModal } =
    useCustomContext();
  return (
    <>
      <SectionErrorBoundary sectionName="Header">
        <HeaderSection2 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Hero Section">
        <HeroSection2 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="About Section 2">
        <AboutSection2 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Service Section 3">
        <ServiceSection3 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Working Process Section">
        <WorkingProcessSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="About Company Section">
        <AboutCompanySection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Project Section 2">
        <ProjectSection2 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Testimony Section 2">
        <TestimonySection2 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Brand Section 2">
        <BrandSection2 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Team Section">
        <TeamSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Core Advantage Section 2">
        <CoreAdvantageSection2 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Counter Section 2">
        <CounterSection2 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Blog Section 2">
        <BlogSection2 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="CTA Section 3">
        <CtaSection3 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Footer">
        <FooterSection2 />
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

export default HomePage2;
