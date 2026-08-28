import SEOHead from "@components/seo/SEOHead";
import HeroSection from "@components/home/HeroSection";
import CategoryStrip from "@components/home/CategoryStrip";
import FeaturedEpisodes from "@components/home/FeaturedEpisodes";
import LatestVideos from "@components/home/LatestVideos";
import ListenOnSection from "@components/home/ListenOnSection";
import AboutSnippet from "@components/home/AboutSnippet";
import PressSection from "@components/home/PressSection";
import LatestBlogs from "@components/home/LatestBlogs";
import GuestSpotlight from "@components/home/GuestSpotlight";
import NewsletterSection from "@components/home/NewsletterSection";

const Home = () => {
  return (
    <>
      <SEOHead />
      <HeroSection />
      <CategoryStrip />
      {/* <FeaturedEpisodes /> */}
      <LatestVideos />
      <ListenOnSection />
      <AboutSnippet />
      <PressSection />
      {/* <LatestBlogs /> */}
      <GuestSpotlight />
      <NewsletterSection />
    </>
  );
};

export default Home;