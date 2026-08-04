import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import BackToTop from "@components/ui/BackToTop";
import ProgressBar from "@components/ui/ProgressBar";

const PageLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-dark flex flex-col">
      <ScrollToTop />
      <ProgressBar />
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20">
        {children}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default PageLayout;