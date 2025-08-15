import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import BackToTopBtn from "./components/utils/BackToTopBtn";
import ErrorBoundary from "./components/error-boundaries/ErrorBoundary";
import PageErrorBoundary from "./components/error-boundaries/PageErrorBoundary";
import SectionErrorBoundary from "./components/error-boundaries/SectionErrorBoundary";
import PageLoader from "./components/loaders/PageLoader";

// Lazy load all pages
const HomePage1 = lazy(() => import("./page/HomePage1"));
const HomePage2 = lazy(() => import("./page/HomePage2"));
const HomePage3 = lazy(() => import("./page/HomePage3"));
const HomePage4 = lazy(() => import("./page/HomePage4"));
const AboutPage = lazy(() => import("./page/AboutPage"));
const BlogPage = lazy(() => import("./page/BlogPage"));
const BlogDetailPage = lazy(() => import("./page/BlogDetailPage"));
const ContactPage = lazy(() => import("./page/ContactPage"));
const FaqPage = lazy(() => import("./page/FaqPage"));
const PricingPage = lazy(() => import("./page/PricingPage"));
const ProjectPage = lazy(() => import("./page/ProjectPage"));
const ProjectDetailPage = lazy(() => import("./page/ProjectDetailPage"));
const ServicePage = lazy(() => import("./page/ServicePage"));
const ServiceDetailPage = lazy(() => import("./page/ServiceDetailPage"));
const TeamPage = lazy(() => import("./page/TeamPage"));
const TeamDetailPage = lazy(() => import("./page/TeamDetailPage"));
const NotFoundPage = lazy(() => import("./page/NotFoundPage"));

// Wrapper component to combine PageErrorBoundary with Suspense
const PageWithLoader = ({ children }: { children: React.ReactNode }) => (
  <PageErrorBoundary>
    <Suspense fallback={<PageLoader />}>{children}</Suspense>
  </PageErrorBoundary>
);

function App() {
  return (
    <Router>
      <ErrorBoundary>
        <SectionErrorBoundary sectionName="Back to Top Button">
          <BackToTopBtn />
        </SectionErrorBoundary>
        <Routes>
          <Route
            path="/"
            element={
              <PageWithLoader>
                <HomePage1 />
              </PageWithLoader>
            }
          />
          <Route
            path="/home-2"
            element={
              <PageWithLoader>
                <HomePage2 />
              </PageWithLoader>
            }
          />
          <Route
            path="/home-3"
            element={
              <PageWithLoader>
                <HomePage3 />
              </PageWithLoader>
            }
          />
          <Route
            path="/home-4"
            element={
              <PageWithLoader>
                <HomePage4 />
              </PageWithLoader>
            }
          />
          <Route
            path="/about"
            element={
              <PageWithLoader>
                <AboutPage />
              </PageWithLoader>
            }
          />
          <Route
            path="/blog"
            element={
              <PageWithLoader>
                <BlogPage />
              </PageWithLoader>
            }
          />
          <Route
            path="/blog/:slug"
            element={
              <PageWithLoader>
                <BlogDetailPage />
              </PageWithLoader>
            }
          />
          <Route
            path="/contact"
            element={
              <PageWithLoader>
                <ContactPage />
              </PageWithLoader>
            }
          />
          <Route
            path="/faq"
            element={
              <PageWithLoader>
                <FaqPage />
              </PageWithLoader>
            }
          />
          <Route
            path="/pricing"
            element={
              <PageWithLoader>
                <PricingPage />
              </PageWithLoader>
            }
          />
          <Route
            path="/project"
            element={
              <PageWithLoader>
                <ProjectPage />
              </PageWithLoader>
            }
          />
          <Route
            path="/project/:slug"
            element={
              <PageWithLoader>
                <ProjectDetailPage />
              </PageWithLoader>
            }
          />
          <Route
            path="/service"
            element={
              <PageWithLoader>
                <ServicePage />
              </PageWithLoader>
            }
          />
          <Route
            path="/service/:slug"
            element={
              <PageWithLoader>
                <ServiceDetailPage />
              </PageWithLoader>
            }
          />
          <Route
            path="/team"
            element={
              <PageWithLoader>
                <TeamPage />
              </PageWithLoader>
            }
          />
          <Route
            path="/team/:slug"
            element={
              <PageWithLoader>
                <TeamDetailPage />
              </PageWithLoader>
            }
          />
          <Route
            path="*"
            element={
              <PageWithLoader>
                <NotFoundPage />
              </PageWithLoader>
            }
          />
        </Routes>
      </ErrorBoundary>
    </Router>
  );
}

export default App;
