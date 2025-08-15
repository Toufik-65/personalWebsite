import BreadcrumbSection from "../components/breadcrumb/BreadcrumbSection";
import SectionErrorBoundary from "../components/error-boundaries/SectionErrorBoundary";
import CustomLayout from "../components/layout/CustomLayout";
import TeamMainSection from "../components/team/TeamMainSection";

const TeamPage = () => {
  return (
    <CustomLayout>
      <SectionErrorBoundary sectionName="Team Page Breadcrumb">
        <BreadcrumbSection title="Our Team Members" />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Team Main Section">
        <TeamMainSection />
      </SectionErrorBoundary>
    </CustomLayout>
  );
};

export default TeamPage;
