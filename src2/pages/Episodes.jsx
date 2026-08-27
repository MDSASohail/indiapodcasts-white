// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useSearchParams } from "react-router-dom";
// import { motion } from "framer-motion";
// import { setCategory, setSortBy } from "@store/slices/episodesSlice";
// import EpisodeGrid from "@components/episodes/EpisodeGrid";
// import EpisodeFilter from "@components/episodes/EpisodeFilter";
// import SEOHead from "@components/seo/SEOHead";
// import Container from "@components/ui/Container";

// const Episodes = () => {
//   const dispatch = useDispatch();
//   const [searchParams] = useSearchParams();
//   const { filtered, category, sortBy } = useSelector(
//     (state) => state.episodes
//   );

//   useEffect(() => {
//     const cat = searchParams.get("category");
//     if (cat) dispatch(setCategory(cat));
//   }, [searchParams]);

//   return (
//     <>
//       <SEOHead
//         title="Episodes"
//         description="Browse all IndiaPodcasts episodes covering Health, Finance, Politics and Art & Entertainment."
//       />

//       {/* Page Hero */}
//       <div className="relative bg-darker/60 border-b border-border overflow-hidden">
//         <div className="absolute inset-0 pointer-events-none">
//           <div className="absolute -top-20 -left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
//           <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
//         </div>
//         <Container className="py-16 relative z-10">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//           >
//             <span className="text-primary text-sm font-semibold uppercase tracking-widest block mb-3">
//               All Episodes
//             </span>
//             <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-3">
//               Listen to{" "}
//               <span className="gradient-text">IndiaPodcasts</span>
//             </h1>
//             <p className="text-muted text-lg max-w-xl">
//               Audio-first episodes with optional video. Filter by category or
//               sort by date.
//             </p>
//           </motion.div>
//         </Container>
//       </div>

//       {/* Episodes Content */}
//       <Container className="py-14">
//         <EpisodeFilter
//           category={category}
//           sortBy={sortBy}
//           onCategoryChange={(cat) => dispatch(setCategory(cat))}
//           onSortChange={(sort) => dispatch(setSortBy(sort))}
//         />
//         <EpisodeGrid episodes={filtered} />
//       </Container>
//     </>
//   );
// };

// export default Episodes;

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  setCategory,
  setSortBy,
  fetchEpisodes,
} from "@store/slices/episodesSlice";
import EpisodeGrid from "@components/episodes/EpisodeGrid";
import EpisodeFilter from "@components/episodes/EpisodeFilter";
import SEOHead from "@components/seo/SEOHead";
import Container from "@components/ui/Container";

const Episodes = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const { filtered, category, sortBy, loading } = useSelector(
    (state) => state.episodes
  );

  useEffect(() => {
    dispatch(fetchEpisodes({ limit: 50 }));
  }, [dispatch]);

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) dispatch(setCategory(cat));
  }, [searchParams]);

  return (
    <>
      <SEOHead
        title="Episodes"
        description="Browse all IndiaPodcasts episodes covering Health, Finance, Politics and Art & Entertainment."
      />

      <div className="relative bg-darker/60 border-b border-border overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        </div>
        <Container className="py-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest block mb-3">
              All Episodes
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-3">
              Listen to{" "}
              <span className="gradient-text">IndiaPodcasts</span>
            </h1>
            <p className="text-muted text-lg max-w-xl">
              Audio-first episodes with optional video. Filter by category or
              sort by date.
            </p>
          </motion.div>
        </Container>
      </div>

      <Container className="py-14">
        <EpisodeFilter
          category={category}
          sortBy={sortBy}
          onCategoryChange={(cat) => dispatch(setCategory(cat))}
          onSortChange={(sort) => dispatch(setSortBy(sort))}
        />
        <EpisodeGrid episodes={filtered} loading={loading} />
      </Container>
    </>
  );
};

export default Episodes;