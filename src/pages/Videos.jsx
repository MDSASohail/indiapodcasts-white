// import { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useSearchParams } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import { FiPlay, FiZap } from "react-icons/fi";
// import { setCategory, setSortBy } from "@store/slices/videosSlice";
// import VideoGrid from "@components/videos/VideoGrid";
// import VideoFilter from "@components/videos/VideoFilter";
// import ShortsRow from "@components/videos/ShortsRow";
// import SEOHead from "@components/seo/SEOHead";
// import Container from "@components/ui/Container";

// const tabs = [
//   { id: "videos", label: "Videos", icon: <FiPlay size={15} /> },
//   { id: "shorts", label: "Shorts & Reels", icon: <FiZap size={15} /> },
// ];

// const Videos = () => {
//   const dispatch = useDispatch();
//   const [searchParams, setSearchParams] = useSearchParams();
//   const { filtered, category, sortBy } = useSelector((state) => state.videos);
//   const [activeTab, setActiveTab] = useState(
//     searchParams.get("tab") || "videos"
//   );

//   useEffect(() => {
//     const cat = searchParams.get("category");
//     if (cat) dispatch(setCategory(cat));
//   }, [searchParams]);

//   const handleTabChange = (tab) => {
//     setActiveTab(tab);
//     setSearchParams({ tab });
//   };

//   return (
//     <>
//       <SEOHead
//         title="Videos & Shorts"
//         description="Watch all IndiaPodcasts video episodes and shorts on Health, Finance, Politics and Art & Entertainment."
//       />

//       {/* Page Hero */}
//       <div className="relative bg-darker/60 border-b border-border overflow-hidden">
//         <div className="absolute inset-0 pointer-events-none">
//           <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
//           <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
//         </div>
//         <Container className="py-16 relative z-10">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//           >
//             <span className="text-primary text-sm font-semibold uppercase tracking-widest block mb-3">
//               Watch Now
//             </span>
//             <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-3">
//               Videos &{" "}
//               <span className="gradient-text">Shorts</span>
//             </h1>
//             <p className="text-muted text-lg max-w-xl">
//               Full video episodes and bite-sized shorts from YouTube, Instagram,
//               Facebook and X.
//             </p>
//           </motion.div>
//         </Container>
//       </div>

//       <Container className="py-10">

//         {/* Tabs */}
//         <div className="flex items-center gap-2 mb-10 border-b border-border pb-0">
//           {tabs.map((tab) => (
//             <button
//               key={tab.id}
//               onClick={() => handleTabChange(tab.id)}
//               className={`flex items-center gap-2 px-6 py-3 text-sm font-semibold transition-all duration-200 border-b-2 -mb-px ${
//                 activeTab === tab.id
//                   ? "text-primary border-primary"
//                   : "text-muted border-transparent hover:text-white hover:border-border"
//               }`}
//             >
//               {tab.icon}
//               {tab.label}
//               {tab.id === "shorts" && (
//                 <span className="bg-primary text-dark text-xs font-black px-2 py-0.5 rounded-full">
//                   NEW
//                 </span>
//               )}
//             </button>
//           ))}
//         </div>

//         {/* Tab Content */}
//         <AnimatePresence mode="wait">
//           {activeTab === "videos" && (
//             <motion.div
//               key="videos"
//               initial={{ opacity: 0, y: 10 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -10 }}
//               transition={{ duration: 0.3 }}
//             >
//               <VideoFilter
//                 category={category}
//                 sortBy={sortBy}
//                 onCategoryChange={(cat) => dispatch(setCategory(cat))}
//                 onSortChange={(sort) => dispatch(setSortBy(sort))}
//               />
//               <VideoGrid videos={filtered} />
//             </motion.div>
//           )}

//           {activeTab === "shorts" && (
//             <motion.div
//               key="shorts"
//               initial={{ opacity: 0, y: 10 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -10 }}
//               transition={{ duration: 0.3 }}
//             >
//               <ShortsRow />
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </Container>
//     </>
//   );
// };

// export default Videos;


import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlay, FiZap } from "react-icons/fi";
import {
  setCategory,
  setSortBy,
  fetchVideos,
} from "@store/slices/videosSlice";
import { fetchShorts } from "@store/slices/shortsSlice";
import VideoGrid from "@components/videos/VideoGrid";
import VideoFilter from "@components/videos/VideoFilter";
import ShortsRow from "@components/videos/ShortsRow";
import SEOHead from "@components/seo/SEOHead";
import Container from "@components/ui/Container";

const tabs = [
  { id: "videos", label: "Videos", icon: <FiPlay size={15} /> },
  { id: "shorts", label: "Shorts & Reels", icon: <FiZap size={15} /> },
];

const Videos = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { filtered, category, sortBy, loading } = useSelector(
    (state) => state.videos
  );
  const [activeTab, setActiveTab] = useState(
    searchParams.get("tab") || "videos"
  );

  useEffect(() => {
    dispatch(fetchVideos({ limit: 50 }));
    dispatch(fetchShorts({ limit: 50 }));
  }, [dispatch]);

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) dispatch(setCategory(cat));
  }, [searchParams]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  return (
    <>
      <SEOHead
        title="Videos & Shorts"
        description="Watch all IndiaPodcasts video episodes and shorts."
      />

      <div className="relative bg-darker/60 border-b border-border overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        </div>
        <Container className="py-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest block mb-3">
              Watch Now
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-3">
              Videos &{" "}
              <span className="gradient-text">Shorts</span>
            </h1>
            <p className="text-muted text-lg max-w-xl">
              Full video episodes and bite-sized shorts from YouTube,
              Instagram, Facebook and X.
            </p>
          </motion.div>
        </Container>
      </div>

      <Container className="py-10">
        <div className="flex items-center gap-2 mb-10 border-b border-border pb-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 text-sm font-semibold transition-all duration-200 border-b-2 -mb-px ${
                activeTab === tab.id
                  ? "text-primary border-primary"
                  : "text-muted border-transparent hover:text-white hover:border-border"
              }`}
            >
              {tab.icon}
              {tab.label}
              {tab.id === "shorts" && (
                <span className="bg-primary text-dark text-xs font-black px-2 py-0.5 rounded-full">
                  NEW
                </span>
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "videos" && (
            <motion.div
              key="videos"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <VideoFilter
                category={category}
                sortBy={sortBy}
                onCategoryChange={(cat) => dispatch(setCategory(cat))}
                onSortChange={(sort) => dispatch(setSortBy(sort))}
              />
              <VideoGrid videos={filtered} loading={loading} />
            </motion.div>
          )}

          {activeTab === "shorts" && (
            <motion.div
              key="shorts"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <ShortsRow />
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </>
  );
};

export default Videos;