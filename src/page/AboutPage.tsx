import AboutSection2 from "../components/about/AboutSection2";
import AboutSection6 from "../components/about/AboutSection6";
import BlogSection2 from "../components/blog/BlogSection2";
import BrandSection from "../components/brand/BrandSection";
import BreadcrumbSection from "../components/breadcrumb/BreadcrumbSection";
import SectionErrorBoundary from "../components/error-boundaries/SectionErrorBoundary";
import FaqSection2 from "../components/faq/FaqSection2";
import CustomLayout from "../components/layout/CustomLayout";
import PricingSection from "../components/pricing/PricingSection";
import ProjectSection4 from "../components/project/ProjectSection4";
import TestimonySection5 from "../components/testimony/TestimonySection5";
const AboutPage = () => {
  return (
    <CustomLayout>
      <SectionErrorBoundary sectionName="Breadcrumb">
        <BreadcrumbSection title="About Company" />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="About Section 2">
        <AboutSection2 variant />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Project Section 4">
        <ProjectSection4 variant />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="About Section 6">
        <AboutSection6 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Brand Section">
        <BrandSection variant="style-3" />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Pricing Section">
        <PricingSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Testimony Section 5">
        <TestimonySection5 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Blog Section 2">
        <BlogSection2 variant />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="FAQ Section 2">
        <FaqSection2 variant />
      </SectionErrorBoundary>
    </CustomLayout>
  );
};

export default AboutPage;
