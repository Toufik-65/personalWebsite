import BreadcrumbSection from "../components/breadcrumb/BreadcrumbSection";
import ContactSection from "../components/contact/ContactSection";
import SectionErrorBoundary from "../components/error-boundaries/SectionErrorBoundary";
import FaqSection from "../components/faq/FaqSection";
import CustomLayout from "../components/layout/CustomLayout";

const FaqPage = () => {
  return (
    <CustomLayout>
      <SectionErrorBoundary sectionName="FAQ Breadcrumb">
        <BreadcrumbSection title="Our FAQs" />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="FAQ Content">
        <FaqSection variant />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Contact Section on FAQ Page">
        <ContactSection />
      </SectionErrorBoundary>
    </CustomLayout>
  );
};

export default FaqPage;
