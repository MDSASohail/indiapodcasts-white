import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiHeadphones, FiPlay, FiZap } from "react-icons/fi";
import SEOHead from "@components/seo/SEOHead";
import Container from "@components/ui/Container";
import { fetchEpisodes, setCategory as setEpCategory, setSortBy as setEpSort } from "@store/slices/episodesSlice";
import { fetchVideos, setCategory as setVidCategory, setSortBy as setVidSort } from "@store/slices/videosSlice";
import { fetchShorts } from "@store/slices/shortsSlice";
import EpisodeGrid from "@components/episodes/EpisodeGrid";
import EpisodeFilter from "@components/episodes/EpisodeFilter";
import VideoGrid from "@components/videos/VideoGrid";
import VideoFilter from "@components/videos/VideoFilter";
import ShortsRow from "@components/videos/ShortsRow";
import { episodes as fallbackEpisodes } from "@data/episodes";
import { videos as fallbackVideos } from "@data/videos";

const TABS = [
  {
    id: "episodes",
    label: "Episodes",
    icon: <FiHeadphones size={16} />,
    desc: "Audio podcast episodes",
  },
  {
    id: "videos",
    label: "Videos",
    icon: <FiPlay size={16} />,
    desc: "Full video episodes",
  },
  {
    id: "shorts",
    label: "Shorts & Reels",
    icon: <FiZap size={16} />,
    desc: "Bite-sized content",
    badge: "NEW",
  },
];

const Watch = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(
    searchParams.get("tab") || "episodes"
  );

  // console.log("Acttive tag", activeTab)

  const {
    filtered: episodes,
    category: epCategory,
    sortBy: epSort,
    loading: epLoading,
    all: allEpisodes,
  } = useSelector((state) => state.episodes);

  const {
    filtered: videos,
    category: vidCategory,
    sortBy: vidSort,
    loading: vidLoading,
    all: allVideos,
  } = useSelector((state) => state.videos);

  

  useEffect(() => {
    dispatch(fetchEpisodes({ limit: 50 }));
    dispatch(fetchVideos({ limit: 50 }));
    dispatch(fetchShorts({ limit: 50 }));
  }, [dispatch]);

  

  useEffect(() => {
    const tab = searchParams.get("tab");
    const category = searchParams.get("category")
    dispatch(setEpCategory(category))

    if (tab) setActiveTab(tab);
  }, [searchParams]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const displayEpisodes =
    episodes.length > 0 ? episodes : fallbackEpisodes;
  const displayVideos =
    videos.length > 0 ? videos : fallbackVideos;

    

  return (
    <>
      <SEOHead
        title="Watch & Listen"
        description="Watch video episodes, listen to audio podcasts and explore shorts from IndiaPodcasts."
      />

      {/* ── Page Hero ─────────────────────────────────── */}
      <div className="relative bg-darker/60 border-b border-border overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        </div>
        <Container className="py-14 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest block mb-3">
              All Content
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-3">
              Watch &{" "}
              <span className="gradient-text">Listen</span>
            </h1>
            <p className="text-muted text-lg max-w-xl">
              Explore episodes, full video podcasts and bite-sized shorts -
              all in one place.
            </p>
          </motion.div>
        </Container>
      </div>

      <Container className="py-10">

        {/* ── Tabs ──────────────────────────────────────── */}
        <div className="flex items-center gap-1 mb-10 border-b border-border pb-0">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`flex items-center gap-2 px-5 py-3.5 text-sm font-semibold transition-all duration-200 border-b-2 -mb-px ${
                activeTab === tab.id
                  ? "text-primary border-primary"
                  : "text-muted border-transparent hover:text-white hover:border-border"
              }`}
            >
              {tab.icon}
              {tab.label}
              {tab.badge && (
                <span className="bg-primary text-dark text-xs font-black px-1.5 py-0.5 rounded-full">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* ── Tab Content ───────────────────────────────── */}
        <AnimatePresence mode="wait">

          {/* Episodes Tab */}
          {activeTab === "episodes" && (
            <motion.div
              key="episodes"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {/* Info banner */}
              {/* <div className="flex items-center gap-3 bg-primary/5 border border-primary/20 rounded-xl px-4 py-3 mb-8">
                <FiHeadphones size={18} className="text-primary flex-shrink-0" />
                <p className="text-muted text-sm">
                  Click any episode to open the{" "}
                  <span className="text-primary font-semibold">
                    Audio & Video Player
                  </span>{" "}
                  - switch between audio and video mode while playing.
                </p>
              </div> */}

              <EpisodeFilter
                category={epCategory}
                sortBy={epSort}
                onCategoryChange={(cat) => dispatch(setEpCategory(cat))}
                onSortChange={(sort) => dispatch(setEpSort(sort))}
              />
              <EpisodeGrid
                episodes={displayEpisodes}
                loading={epLoading}
              />
            </motion.div>
          )}

          {/* Videos Tab */}
          {activeTab === "videos" && (
            <motion.div
              key="videos"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <VideoFilter
                category={vidCategory}
                sortBy={vidSort}
                onCategoryChange={(cat) => dispatch(setVidCategory(cat))}
                onSortChange={(sort) => dispatch(setVidSort(sort))}
              />
              <VideoGrid
                videos={displayVideos}
                loading={vidLoading}
              />
            </motion.div>
          )}

          {/* Shorts Tab */}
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

export default Watch;