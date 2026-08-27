import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import SearchBar from "@components/search/SearchBar";
import SearchResults from "@components/search/SearchResults";
import SEOHead from "@components/seo/SEOHead";
import Container from "@components/ui/Container";

const Search = () => {
  const { results, query, loading, hasSearched } = useSelector(
    (state) => state.search
  );

  console.log("Resuults", results)
  return (
    <>
      <SEOHead
        title="Search"
        description="Search across all IndiaPodcasts episodes, videos and blog posts."
      />

      {/* Hero */}
      <div className="relative bg-darker/60 border-b border-border overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-72 bg-primary/10 rounded-full blur-3xl" />
        </div>
        <Container className="py-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest block mb-3">
              Search
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-3">
              Find{" "}
              <span className="gradient-text">Anything</span>
            </h1>
            <p className="text-muted text-lg max-w-lg mx-auto mb-8">
              Search across all episodes, videos and blog posts
            </p>
          </motion.div>
          <SearchBar />
        </Container>
      </div>

      <Container className="py-10">
        <SearchResults
          results={results}
          query={query}
          loading={loading}
          hasSearched={hasSearched}
        />
      </Container>
    </>
  );
};

export default Search;