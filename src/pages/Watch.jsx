import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiHeadphones, FiPlay, FiZap } from "react-icons/fi";

import SEOHead from "@components/seo/SEOHead";
import Container from "@components/ui/Container";

import {
  fetchEpisodes,
  setCategory as setEpCategory,
  setSortBy as setEpSort,
} from "@store/slices/episodesSlice";

import {
  fetchVideos,
  setCategory as setVidCategory,
  setSortBy as setVidSort,
  setSelectedVideo,
  fetchVideoBySlug,
} from "@store/slices/videosSlice";

import { fetchShorts } from "@store/slices/shortsSlice";

import EpisodeGrid from "@components/episodes/EpisodeGrid";
import EpisodeFilter from "@components/episodes/EpisodeFilter";

import VideoWatchLayout from "@components/videos/VideoWatchLayout";

import ShortsRow from "@components/videos/ShortsRow";

import { episodes as fallbackEpisodes } from "@data/episodes";
import { videos as fallbackVideos } from "@data/videos";


// ─────────────────────────────────────────────────────────────
// TABS
// ─────────────────────────────────────────────────────────────

const TABS = [
  // {
  //   id: "episodes",
  //   label: "Episodesss",
  //   icon: <FiHeadphones size={16} />,
  //   desc: "Audio podcast episodes",
  // },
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


// ─────────────────────────────────────────────────────────────
// WATCH PAGE
// ─────────────────────────────────────────────────────────────

const Watch = () => {
  const dispatch = useDispatch();

  const [searchParams, setSearchParams] = useSearchParams();

  // Current tab from URL
  const urlTab = searchParams.get("tab") || "episodes";

  // Selected video slug from URL
  const videoSlug = searchParams.get("video");


  // ───────────────────────────────────────────────────────────
  // ACTIVE TAB
  // ───────────────────────────────────────────────────────────

  const [activeTab, setActiveTab] = useState(urlTab);


  // ───────────────────────────────────────────────────────────
  // EPISODES STATE
  // ───────────────────────────────────────────────────────────

  const {
    filtered: episodes,
    category: epCategory,
    sortBy: epSort,
    loading: epLoading,
  } = useSelector((state) => state.episodes);


  // ───────────────────────────────────────────────────────────
  // VIDEOS STATE
  // ───────────────────────────────────────────────────────────

  const {
    filtered: videos,
    category: vidCategory,
    sortBy: vidSort,
    loading: vidLoading,
    all: allVideos,
    selected: selectedVideo,
    selectedLoading: selectedVideoLoading,
  } = useSelector((state) => state.videos);


  // ───────────────────────────────────────────────────────────
  // FETCH ALL CONTENT
  // ───────────────────────────────────────────────────────────

  useEffect(() => {
    dispatch(fetchEpisodes({ limit: 50 }));
    dispatch(fetchVideos({ limit: 50 }));
    dispatch(fetchShorts({ limit: 50 }));
  }, [dispatch]);


  // ───────────────────────────────────────────────────────────
  // KEEP ACTIVE TAB IN SYNC WITH URL
  // ───────────────────────────────────────────────────────────

  useEffect(() => {
    const tab = searchParams.get("tab") || "episodes";

    setActiveTab(tab);
  }, [searchParams]);


  // ───────────────────────────────────────────────────────────
  // SELECT VIDEO FROM URL
  //
  // Example:
  //
  // /watch?tab=videos&video=financial-freedom-video
  //
  // If video exists in Redux -> use it immediately.
  //
  // If it does not exist -> fetch it from backend.
  //
  // This also makes direct URLs/bookmarks work.
  // ───────────────────────────────────────────────────────────

  useEffect(() => {
    if (activeTab !== "videos") return;
    if (!videoSlug) return;

    const existingVideo = allVideos.find(
      (video) => video.slug === videoSlug
    );

    if (existingVideo) {
      dispatch(setSelectedVideo(existingVideo));
      return;
    }

    // Backend request
    dispatch(fetchVideoBySlug(videoSlug));
  }, [
    activeTab,
    videoSlug,
    allVideos,
    dispatch,
  ]);


  // ───────────────────────────────────────────────────────────
  // SELECT VIDEO
  //
  // Called when user clicks a video in the sidebar.
  // It changes the URL but DOES NOT navigate to another page.
  // ───────────────────────────────────────────────────────────

  const handleVideoSelect = (video) => {
    if (!video) return;

    setSearchParams({
      tab: "videos",
      video: video.slug,
    });

    dispatch(setSelectedVideo(video));
  };


  // ───────────────────────────────────────────────────────────
  // FIRST VIDEO
  //
  // When user opens:
  //
  // /watch?tab=videos
  //
  // automatically select the first video.
  // ───────────────────────────────────────────────────────────

  const displayVideos =
    videos.length > 0 ? videos : fallbackVideos;


  useEffect(() => {
    if (activeTab !== "videos") return;
    if (videoSlug) return;
    if (!displayVideos.length) return;

    const firstVideo = displayVideos[0];

    setSearchParams({
      tab: "videos",
      video: firstVideo.slug,
    });

    dispatch(setSelectedVideo(firstVideo));
  }, [
    activeTab,
    videoSlug,
    displayVideos,
    dispatch,
    setSearchParams,
  ]);


  // ───────────────────────────────────────────────────────────
  // DISPLAY EPISODES
  // ───────────────────────────────────────────────────────────

  const displayEpisodes =
    episodes.length > 0
      ? episodes
      : fallbackEpisodes;


  // ───────────────────────────────────────────────────────────
  // TAB CHANGE
  // ───────────────────────────────────────────────────────────

  const handleTabChange = (tab) => {
    setActiveTab(tab);

    // Remove selected video when leaving Videos tab.
    if (tab === "videos") {
      setSearchParams({
        tab: "videos",
      });
    } else {
      setSearchParams({
        tab,
      });
    }
  };


  // ───────────────────────────────────────────────────────────
  // RENDER
  // ───────────────────────────────────────────────────────────

  return (
    <>
      <SEOHead
        title="Watch & Listen"
        description="Watch video episodes, listen to audio podcasts and explore shorts from IndiaPodcasts."
      />


      {/* ─────────────────────────────────────────────────────
          PAGE HERO
      ───────────────────────────────────────────────────── */}

      <div className="relative bg-darker/60 border-b border-border overflow-hidden">

        <div className="absolute inset-0 pointer-events-none">

          <div className="absolute -top-20 -left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />

          <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />

        </div>


        <Container className="py-14 relative z-10">

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
          >

            <span className="text-primary text-sm font-semibold uppercase tracking-widest block mb-3">
              All Content
            </span>


            <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-3">
              Watch{" "}
              &{" "}
              <span className="gradient-text">
                Listen
              </span>
            </h1>


            <p className="text-muted text-lg max-w-xl">
              Explore episodes, full video podcasts and bite-sized shorts -
              all in one place.
            </p>

          </motion.div>

        </Container>

      </div>


      {/* ─────────────────────────────────────────────────────
          MAIN CONTENT
      ───────────────────────────────────────────────────── */}

      <Container className="py-10">


        {/* ───────────────────────────────────────────────────
            TABS
        ─────────────────────────────────────────────────── */}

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


        {/* ───────────────────────────────────────────────────
            TAB CONTENT
        ─────────────────────────────────────────────────── */}

        <AnimatePresence mode="wait">


          {/* ═══════════════════════════════════════════════
              EPISODES
          ═══════════════════════════════════════════════ */}

          {activeTab === "episodes" && (

            <motion.div
              key="episodes"
              initial={{
                opacity: 0,
                y: 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -10,
              }}
              transition={{
                duration: 0.3,
              }}
            >

              <EpisodeFilter
                category={epCategory}
                sortBy={epSort}
                onCategoryChange={(cat) =>
                  dispatch(setEpCategory(cat))
                }
                onSortChange={(sort) =>
                  dispatch(setEpSort(sort))
                }
              />


              <EpisodeGrid
                episodes={displayEpisodes}
                loading={epLoading}
              />

            </motion.div>

          )}


          {/* ═══════════════════════════════════════════════
              VIDEOS
          ═══════════════════════════════════════════════ */}

          {activeTab === "videos" && (

            <motion.div
              key="videos"
              initial={{
                opacity: 0,
                y: 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -10,
              }}
              transition={{
                duration: 0.3,
              }}
            >

              <VideoWatchLayout
                video={selectedVideo}
                videos={displayVideos}
                category={vidCategory}
                sortBy={vidSort}
                loading={vidLoading}
                selectedLoading={selectedVideoLoading}
                onCategoryChange={(cat) =>
                  dispatch(setVidCategory(cat))
                }
                onSortChange={(sort) =>
                  dispatch(setVidSort(sort))
                }
                onVideoSelect={handleVideoSelect}
              />

            </motion.div>

          )}


          {/* ═══════════════════════════════════════════════
              SHORTS
          ═══════════════════════════════════════════════ */}

          {activeTab === "shorts" && (

            <motion.div
              key="shorts"
              initial={{
                opacity: 0,
                y: 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -10,
              }}
              transition={{
                duration: 0.3,
              }}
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