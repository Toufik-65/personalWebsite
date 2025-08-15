import BreadcrumbSection from "../components/breadcrumb/BreadcrumbSection";
import CoreAdvantageSection from "../components/core-advantage/CoreAdvantageSection";
import CounterSection from "../components/counter/CounterSection";
import SectionErrorBoundary from "../components/error-boundaries/SectionErrorBoundary";
import FaqSection2 from "../components/faq/FaqSection2";
import CustomLayout from "../components/layout/CustomLayout";
import PricingSection from "../components/pricing/PricingSection";
import ServiceSection3 from "../components/service/ServiceSection3";

const ServicePage = () => {
  return (
    <CustomLayout>
      <SectionErrorBoundary sectionName="Service Breadcrumb">
        <BreadcrumbSection title="Our Services" />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Main Service Section">
        <ServiceSection3 mainSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Core Advantage Section">
        <CoreAdvantageSection variant />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Counter Section">
        <CounterSection variant="style-3" />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Pricing Section">
        <PricingSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="FAQ Section 2">
        <FaqSection2 variant reverse />
      </SectionErrorBoundary>
    </CustomLayout>
  );
};

export default ServicePage;
