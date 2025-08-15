import { useParams } from "react-router-dom";
import BreadcrumbSection from "../components/breadcrumb/BreadcrumbSection";
import ErrorSection from "../components/error/ErrorSection";
import CustomLayout from "../components/layout/CustomLayout";
import TeamDetailSection from "../components/team/TeamDetailSection";
import { teamData } from "../data";
import SectionErrorBoundary from "../components/error-boundaries/SectionErrorBoundary";

const TeamDetailPage = () => {
  const { slug } = useParams();

  const currentIndex = teamData.findIndex((item) => item.slug === slug);
  const teamInfo = teamData[currentIndex];
  return (
    <CustomLayout>
      <SectionErrorBoundary sectionName="Team Detail Breadcrumb">
        <BreadcrumbSection title={teamInfo ? "Team Details" : "404 Page"} />
      </SectionErrorBoundary>
      <SectionErrorBoundary
        sectionName={teamInfo ? "Team Detail Content" : "Error Page Content"}
      >
        {teamInfo ? (
          <TeamDetailSection teamInfo={teamInfo} />
        ) : (
          <ErrorSection />
        )}
      </SectionErrorBoundary>
    </CustomLayout>
  );
};

export default TeamDetailPage;
