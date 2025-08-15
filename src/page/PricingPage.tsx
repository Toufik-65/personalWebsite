import BrandSection2 from "../components/brand/BrandSection2";
import BreadcrumbSection from "../components/breadcrumb/BreadcrumbSection";
import CoreAdvantageSection3 from "../components/core-advantage/CoreAdvantageSection3";
import SectionErrorBoundary from "../components/error-boundaries/SectionErrorBoundary";
import CustomLayout from "../components/layout/CustomLayout";
import PricingSection from "../components/pricing/PricingSection";

const PricingPage = () => {
  return (
    <CustomLayout>
      <SectionErrorBoundary sectionName="Pricing Breadcrumb">
        <BreadcrumbSection title="Our Pricing Plan" />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Pricing Section">
        <PricingSection variant />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Brand Section 2">
        <BrandSection2 variant />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Core Advantage Section 3">
        <CoreAdvantageSection3 />
      </SectionErrorBoundary>
    </CustomLayout>
  );
};

export default PricingPage;
