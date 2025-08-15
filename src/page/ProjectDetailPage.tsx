import { useParams } from "react-router-dom";
import BreadcrumbSection from "../components/breadcrumb/BreadcrumbSection";
import ErrorSection from "../components/error/ErrorSection";
import CustomLayout from "../components/layout/CustomLayout";
import ProjectDetailSection from "../components/project/ProjectDetailSection";
import { projectsData } from "../data";
import SectionErrorBoundary from "../components/error-boundaries/SectionErrorBoundary";

const ProjectDetailPage = () => {
  const { slug } = useParams();

  const currentIndex = projectsData.findIndex((item) => item.slug === slug);
  const projectInfo = projectsData[currentIndex];
  return (
    <CustomLayout>
      <SectionErrorBoundary sectionName="Project Detail Breadcrumb">
        <BreadcrumbSection
          title={projectInfo ? "Case Study Details" : "404 Page"}
        />
      </SectionErrorBoundary>

      {/* Wrap the conditional rendering block */}
      <SectionErrorBoundary
        sectionName={
          projectInfo ? "Project Detail Content" : "Error Page Content"
        }
      >
        {projectInfo ? (
          <ProjectDetailSection
            projectInfo={projectInfo}
            currentIndex={currentIndex}
          />
        ) : (
          <ErrorSection />
        )}
      </SectionErrorBoundary>
    </CustomLayout>
  );
};

export default ProjectDetailPage;
