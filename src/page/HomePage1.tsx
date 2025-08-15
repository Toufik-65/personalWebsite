import AboutSection from "../components/about/AboutSection";
import BlogSection from "../components/blog/BlogSection";
import BrandSection from "../components/brand/BrandSection";
import ContactSection from "../components/contact/ContactSection";
import CoreAdvantageSection from "../components/core-advantage/CoreAdvantageSection";
import CounterSection from "../components/counter/CounterSection";
import CtaSection from "../components/cta/CtaSection";
import CtaSection2 from "../components/cta/CtaSection2";
import SectionErrorBoundary from "../components/error-boundaries/SectionErrorBoundary";
import FaqSection from "../components/faq/FaqSection";
import FooterSection from "../components/footer/FooterSection";
import HeaderSection from "../components/header/HeaderSection";
import HeroSection from "../components/hero/HeroSection";
import MobileMenuModal from "../components/modal/MobileMenuModal";
import PricingSection from "../components/pricing/PricingSection";
import ProjectSection from "../components/project/ProjectSection";
import ServiceSection from "../components/service/ServiceSection";
import ServiceSection2 from "../components/service/ServiceSection2";
import TestimonySection from "../components/testimony/TestimonySection";
import { useCustomContext } from "../context/context";

const HomePage1 = () => {
  const { isMenuOpen, toggleMobileMenu } = useCustomContext();
  return (
    <>
      <SectionErrorBoundary sectionName="Header">
        <HeaderSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Hero">
        <HeroSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Services">
        <ServiceSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="About">
        <AboutSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Services">
        <ServiceSection2 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Brands">
        <BrandSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Core Advantages">
        <CoreAdvantageSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Counter">
        <CounterSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Pricing">
        <PricingSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Call to Action">
        <CtaSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Projects">
        <ProjectSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Testimonials">
        <TestimonySection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Call to Action">
        <CtaSection2 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="FAQ">
        <FaqSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Contact">
        <ContactSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Blog">
        <BlogSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Footer">
        <FooterSection />
      </SectionErrorBoundary>
      <SectionErrorBoundary sectionName="Mobile Menu">
        <MobileMenuModal isOpen={isMenuOpen} toggle={toggleMobileMenu} />
      </SectionErrorBoundary>
    </>
  );
};

export default HomePage1;
