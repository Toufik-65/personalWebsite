import BreadcrumbSection from "../components/breadcrumb/BreadcrumbSection";
import SectionErrorBoundary from "../components/error-boundaries/SectionErrorBoundary";
import CustomLayout from "../components/layout/CustomLayout";
import ProjectMainSection from "../components/project/ProjectMainSection";

const ProjectPage = () => {
  return (
    <CustomLayout>
      <SectionErrorBoundary sectionName="Project Breadcrumb">
        <BreadcrumbSection title="Our Case Study" />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Project Main Content">
        <ProjectMainSection />
      </SectionErrorBoundary>
    </CustomLayout>
  );
};

export default ProjectPage;
