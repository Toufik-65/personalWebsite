import { useParams } from "react-router-dom";
import BlogDetailSection from "../components/blog/BlogDetailSection";
import BreadcrumbSection from "../components/breadcrumb/BreadcrumbSection";
import ErrorSection from "../components/error/ErrorSection";
import CustomLayout from "../components/layout/CustomLayout";
import { blogMainPosts } from "../data";
import SectionErrorBoundary from "../components/error-boundaries/SectionErrorBoundary";

const BlogDetailPage = () => {
  const { slug } = useParams();

  const currentIndex = blogMainPosts.findIndex((item) => item.slug === slug);
  const blogInfo = blogMainPosts[currentIndex];
  return (
    <CustomLayout>
      <SectionErrorBoundary sectionName="Breadcrumb">
        <BreadcrumbSection title={blogInfo ? "Blog Details" : "404 Page"} />
      </SectionErrorBoundary>

      <SectionErrorBoundary
        sectionName={blogInfo ? "Blog Detail Content" : "Error Page Content"}
      >
        {blogInfo ? (
          <BlogDetailSection blogInfo={blogInfo} />
        ) : (
          <ErrorSection />
        )}
      </SectionErrorBoundary>
    </CustomLayout>
  );
};

export default BlogDetailPage;
