import BreadcrumbSection from "../components/breadcrumb/BreadcrumbSection";
import SectionErrorBoundary from "../components/error-boundaries/SectionErrorBoundary";
import ErrorSection from "../components/error/ErrorSection";
import CustomLayout from "../components/layout/CustomLayout";
import ServiceDetailSection from "../components/service/ServiceDetailSection";
import { services } from "../data";
import { useParams } from "react-router-dom";

const ServiceDetailPage = () => {
  const { slug } = useParams();

  const currentIndex = services.findIndex((item) => item.slug === slug);
  const serviceInfo = services[currentIndex];
  return (
    <CustomLayout>
      <SectionErrorBoundary sectionName="Service Detail Breadcrumb">
        <BreadcrumbSection
          title={serviceInfo ? "Service Details" : "404 Page"}
        />
      </SectionErrorBoundary>

      <SectionErrorBoundary
        sectionName={
          serviceInfo ? "Service Detail Content" : "Error Page Content"
        }
      >
        {serviceInfo ? (
          <ServiceDetailSection serviceInfo={serviceInfo} />
        ) : (
          <ErrorSection />
        )}
      </SectionErrorBoundary>
    </CustomLayout>
  );
};

export default ServiceDetailPage;
