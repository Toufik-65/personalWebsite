import BlogMainSection from "../components/blog/BlogMainSection";
import BreadcrumbSection from "../components/breadcrumb/BreadcrumbSection";
import SectionErrorBoundary from "../components/error-boundaries/SectionErrorBoundary";
import CustomLayout from "../components/layout/CustomLayout";

const BlogPage = () => {
  return (
    <CustomLayout>
      <SectionErrorBoundary sectionName="Blog Breadcrumb">
        <BreadcrumbSection title="Our Blog & News" />
      </SectionErrorBoundary>

      <SectionErrorBoundary sectionName="Blog Main Content">
        <BlogMainSection />
      </SectionErrorBoundary>
    </CustomLayout>
  );
};

export default BlogPage;
