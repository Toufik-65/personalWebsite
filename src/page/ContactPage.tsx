import BreadcrumbSection from "../components/breadcrumb/BreadcrumbSection";
import ContactSection2 from "../components/contact/ContactSection2";
import ContactSection3 from "../components/contact/ContactSection3";
import MapSection from "../components/contact/MapSection";
import SectionErrorBoundary from "../components/error-boundaries/SectionErrorBoundary";
import CustomLayout from "../components/layout/CustomLayout";

const ContactPage = () => {
  return (
    <CustomLayout>
      <SectionErrorBoundary sectionName="Contact Breadcrumb">
        <BreadcrumbSection title="Contact Us" />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Contact Section 3">
        <ContactSection3 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Contact Section 2">
        <ContactSection2 />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Map Section">
        <MapSection />
      </SectionErrorBoundary>
    </CustomLayout>
  );
};

export default ContactPage;
