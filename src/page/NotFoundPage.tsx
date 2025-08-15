import BreadcrumbSection from "../components/breadcrumb/BreadcrumbSection";
import SectionErrorBoundary from "../components/error-boundaries/SectionErrorBoundary";
import ErrorSection from "../components/error/ErrorSection";
import CustomLayout from "../components/layout/CustomLayout";

const NotFoundPage = () => {
  return (
    <CustomLayout>
      <SectionErrorBoundary sectionName="404 Breadcrumb">
        <BreadcrumbSection title="404 Page" />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="404 Error Content">
        <ErrorSection />
      </SectionErrorBoundary>
    </CustomLayout>
  );
};

export default NotFoundPage;
