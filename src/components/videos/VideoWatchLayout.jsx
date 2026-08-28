import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiCalendar,
  FiEye,
  FiPlay,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import AudioYouTubePlayer from "./AudioYouTubePlayer";
import VideoFilter from "./VideoFilter";

import {
  setCategory,
  setSortBy,
  setSelectedVideo,
} from "@store/slices/videosSlice";

import { videos as fallbackVideos } from "@data/videos";

import {
  getCatColor,
  getCatLabel,
  resolveDate,
} from "@components/home/FeaturedEpisodes";

import { formatDate } from "@utils/helpers";

const VideoWatchLayout = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  const videoSlug = searchParams.get("video");

  /*
   * IMPORTANT
   * ---------------------------------------------------------
   * Player mode belongs to the layout, NOT the individual
   * video.
   *
   * Therefore:
   *
   * Audio → Video B = Audio
   * Video → Video B = Video
   */
  const [playerMode, setPlayerMode] = useState("audio");

  const {
    filtered,
    category,
    sortBy,
    loading,
    all,
    selected,
  } = useSelector((state) => state.videos);

  /*
   * ---------------------------------------------------------
   * SOURCE DATA
   * ---------------------------------------------------------
   */

  const sourceVideos =
    all.length > 0 ? all : fallbackVideos;

  /*
   * ---------------------------------------------------------
   * FILTERED DATA
   * ---------------------------------------------------------
   *
   * Redux provides filtered data when API is available.
   *
   * When server is unavailable, apply filtering/sorting
   * manually to fallback data.
   */

  const displayVideos = useMemo(() => {
    if (all.length > 0) {
      return filtered;
    }

    let result =
      category === "all"
        ? [...sourceVideos]
        : sourceVideos.filter((video) => {
            const videoCategory =
              typeof video.category === "object"
                ? video.category?.slug
                : video.category;

            return videoCategory === category;
          });

    /*
     * Newest
     */
    if (sortBy === "newest") {
      result.sort(
        (a, b) =>
          new Date(
            b.publishedAt ||
              b.date ||
              b.createdAt
          ) -
          new Date(
            a.publishedAt ||
              a.date ||
              a.createdAt
          )
      );
    }

    /*
     * Oldest
     */
    if (sortBy === "oldest") {
      result.sort(
        (a, b) =>
          new Date(
            a.publishedAt ||
              a.date ||
              a.createdAt
          ) -
          new Date(
            b.publishedAt ||
              b.date ||
              b.createdAt
          )
      );
    }

    /*
     * Popular
     */
    if (sortBy === "popular") {
      result.sort((a, b) => {
        const aViews = parseInt(
          String(a.views || "").replace(
            /[^0-9]/g,
            ""
          ) || "0",
          10
        );

        const bViews = parseInt(
          String(b.views || "").replace(
            /[^0-9]/g,
            ""
          ) || "0",
          10
        );

        return bViews - aViews;
      });
    }

    return result;
  }, [
    all,
    filtered,
    sourceVideos,
    category,
    sortBy,
  ]);

  /*
   * ---------------------------------------------------------
   * CURRENT VIDEO
   * ---------------------------------------------------------
   */

  const currentVideo = useMemo(() => {
    /*
     * First priority:
     * Redux selected video
     */
    if (selected) {
      return selected;
    }

    /*
     * Second priority:
     * URL video slug
     */
    if (videoSlug) {
      const found = sourceVideos.find(
        (video) =>
          video.slug === videoSlug ||
          video._id === videoSlug ||
          video.id === videoSlug
      );

      if (found) {
        return found;
      }
    }

    /*
     * Third priority:
     * First available video
     */
    return (
      displayVideos[0] ||
      sourceVideos[0] ||
      null
    );
  }, [
    selected,
    videoSlug,
    sourceVideos,
    displayVideos,
  ]);

  /*
   * ---------------------------------------------------------
   * SELECT VIDEO
   * ---------------------------------------------------------
   */

  const handleSelectVideo = (video) => {
    if (!video) return;

    const slug =
      video.slug ||
      video._id ||
      video.id;

    /*
     * IMPORTANT:
     *
     * We DO NOT change playerMode here.
     *
     * Therefore the current mode survives
     * when selecting another video.
     */

    dispatch(setSelectedVideo(video));

    setSearchParams({
      tab: "videos",
      video: slug,
    });
  };

  /*
   * ---------------------------------------------------------
   * NEXT VIDEO
   * ---------------------------------------------------------
   */

  const handleNext = () => {
    if (
      !currentVideo ||
      displayVideos.length === 0
    ) {
      return;
    }

    const currentKey =
      currentVideo.slug ||
      currentVideo._id ||
      currentVideo.id;

    const currentIndex =
      displayVideos.findIndex(
        (video) =>
          (video.slug ||
            video._id ||
            video.id) === currentKey
      );

    /*
     * Current video isn't in the current filter.
     */
    if (currentIndex === -1) {
      handleSelectVideo(
        displayVideos[0]
      );

      return;
    }

    /*
     * Loop to first video.
     */
    const nextIndex =
      (currentIndex + 1) %
      displayVideos.length;

    handleSelectVideo(
      displayVideos[nextIndex]
    );
  };

  /*
   * ---------------------------------------------------------
   * PREVIOUS VIDEO
   * ---------------------------------------------------------
   */

  const handlePrevious = () => {
    if (
      !currentVideo ||
      displayVideos.length === 0
    ) {
      return;
    }

    const currentKey =
      currentVideo.slug ||
      currentVideo._id ||
      currentVideo.id;

    const currentIndex =
      displayVideos.findIndex(
        (video) =>
          (video.slug ||
            video._id ||
            video.id) === currentKey
      );

    /*
     * Current video isn't in current filter.
     */
    if (currentIndex === -1) {
      handleSelectVideo(
        displayVideos[0]
      );

      return;
    }

    /*
     * Loop to last video.
     */
    const previousIndex =
      (currentIndex - 1 +
        displayVideos.length) %
      displayVideos.length;

    handleSelectVideo(
      displayVideos[previousIndex]
    );
  };

  /*
   * ---------------------------------------------------------
   * CATEGORY
   * ---------------------------------------------------------
   */

  const handleCategoryChange = (
    newCategory
  ) => {
    dispatch(
      setCategory(newCategory)
    );
  };

  /*
   * ---------------------------------------------------------
   * SORT
   * ---------------------------------------------------------
   */

  const handleSortChange = (
    newSort
  ) => {
    dispatch(
      setSortBy(newSort)
    );
  };

  /*
   * ---------------------------------------------------------
   * EMPTY STATE
   * ---------------------------------------------------------
   */

  if (!currentVideo && !loading) {
    return (
      <div className="bg-card border border-border rounded-2xl p-10 text-center">

        <p className="text-white font-heading font-bold text-xl">
          No videos available
        </p>

        <p className="text-muted text-sm mt-2">
          There are currently no videos to play.
        </p>

      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_430px] gap-8 items-start">

      {/* =====================================================
          LEFT SIDE
      ====================================================== */}

      <div className="min-w-0">

        {/* =================================================
            PLAYER
        ================================================== */}

        {currentVideo && (
          <motion.div
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.3,
            }}
          >

            <AudioYouTubePlayer
              video={currentVideo}

              onNext={handleNext}

              onPrevious={
                handlePrevious
              }

              /*
               * Mode is controlled by parent.
               */
              mode={playerMode}

              onModeChange={
                setPlayerMode
              }

              autoplay={true}
            />

          </motion.div>
        )}

        {/* =================================================
            CURRENT VIDEO INFORMATION
        ================================================== */}

        {currentVideo && (
          <motion.div
            key={`info-${
              currentVideo.slug ||
              currentVideo._id ||
              currentVideo.id
            }`}

            initial={{
              opacity: 0,
            }}

            animate={{
              opacity: 1,
            }}

            transition={{
              duration: 0.3,
            }}

            className="mt-7"
          >

            {/* Metadata */}

            <div className="flex flex-wrap items-center gap-3 mb-4">

              <CategoryBadge
                video={currentVideo}
              />

              {resolveDate(
                currentVideo
              ) && (
                <div className="flex items-center gap-2 text-muted text-sm">

                  <FiCalendar
                    size={14}
                  />

                  <span>
                    {formatDate(
                      resolveDate(
                        currentVideo
                      )
                    )}
                  </span>

                </div>
              )}

              <div className="flex items-center gap-2 text-muted text-sm">

                <FiEye
                  size={14}
                />

                <span>
                  {currentVideo.views ||
                    "0"}{" "}
                  views
                </span>

              </div>

            </div>

            {/* Title */}

            <h1 className="text-white font-heading font-black text-3xl md:text-4xl leading-tight">
              {currentVideo.title}
            </h1>

            {/* Description */}

            {currentVideo.description && (
              <p className="text-muted text-base md:text-lg leading-relaxed mt-4 max-w-4xl">
                {currentVideo.description}
              </p>
            )}

            {/* =================================================
                PREVIOUS / NEXT
            ================================================== */}

            <div className="flex items-center gap-3 mt-7">

              <button
                type="button"
                onClick={
                  handlePrevious
                }

                disabled={
                  displayVideos.length <=
                  1
                }

                className="flex items-center gap-2 px-5 py-3 rounded-xl border border-border text-muted hover:text-white hover:border-primary/40 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >

                <FiChevronLeft
                  size={17}
                />

                Previous

              </button>


              <button
                type="button"
                onClick={
                  handleNext
                }

                disabled={
                  displayVideos.length <=
                  1
                }

                className="flex items-center gap-2 px-5 py-3 rounded-xl border border-border text-muted hover:text-white hover:border-primary/40 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >

                Next

                <FiChevronRight
                  size={17}
                />

              </button>

            </div>

          </motion.div>
        )}

      </div>


      {/* =====================================================
          RIGHT SIDE
      ====================================================== */}

      <aside className="xl:sticky xl:top-24">

        <div className="bg-card border border-border rounded-2xl overflow-hidden">

          {/* Header */}

          <div className="p-6 border-b border-border">

            <div className="flex items-center justify-between gap-4">

              <div>

                <h2 className="text-white font-heading font-black text-2xl">
                  More Videos
                </h2>

                <p className="text-muted text-sm mt-1">
                  Choose another video to continue watching.
                </p>

              </div>

              <span className="flex-shrink-0 bg-primary text-dark font-black text-sm w-9 h-9 rounded-full flex items-center justify-center">

                {displayVideos.length}

              </span>

            </div>

          </div>


          {/* Filters */}

          <div className="p-5 border-b border-border">

            <VideoFilter
              category={category}
              sortBy={sortBy}
              onCategoryChange={
                handleCategoryChange
              }
              onSortChange={
                handleSortChange
              }
            />

          </div>


          {/* Video List */}

          <div className="max-h-[650px] overflow-y-auto">

            {loading && (
              <div className="p-6 text-center text-muted text-sm">
                Loading videos...
              </div>
            )}

            {!loading &&
              displayVideos.length ===
                0 && (
                <div className="p-8 text-center">

                  <p className="text-white font-semibold">
                    No videos found
                  </p>

                  <p className="text-muted text-sm mt-2">
                    Try another category or sorting option.
                  </p>

                </div>
              )}

            {!loading &&
              displayVideos.map(
                (
                  video,
                  index
                ) => {

                  const videoKey =
                    video.slug ||
                    video._id ||
                    video.id ||
                    index;

                  const currentKey =
                    currentVideo?.slug ||
                    currentVideo?._id ||
                    currentVideo?.id;

                  const isSelected =
                    videoKey ===
                    currentKey;

                  return (
                    <VideoListItem
                      key={videoKey}
                      video={video}
                      selected={
                        isSelected
                      }
                      onClick={() =>
                        handleSelectVideo(
                          video
                        )
                      }
                    />
                  );
                }
              )}

          </div>

        </div>

      </aside>

    </div>
  );
};


/* ============================================================
   CATEGORY BADGE
============================================================ */

const CategoryBadge = ({
  video,
}) => {

  const color =
    getCatColor(
      video.category
    );

  const label =
    getCatLabel(
      video.category
    );

  return (
    <span
      className="px-3 py-1.5 rounded-full text-xs font-bold"

      style={{
        backgroundColor:
          `${color}18`,

        color,

        border:
          `1px solid ${color}45`,
      }}
    >
      {label}
    </span>
  );
};


/* ============================================================
   SIDEBAR VIDEO ITEM
============================================================ */

const VideoListItem = ({
  video,
  selected,
  onClick,
}) => {

  /*
   * Clean YouTube ID.
   */
  const youtubeId =
    video.youtubeId
      ? String(
          video.youtubeId
        ).split(/[?&]/)[0]
      : "";

  const thumbnail =
    video.thumbnail?.url ||

    (typeof video.thumbnail ===
    "string"
      ? video.thumbnail
      : "") ||

    (youtubeId
      ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`
      : "");

  const date =
    resolveDate(video);

  const color =
    getCatColor(
      video.category
    );

  const label =
    getCatLabel(
      video.category
    );

  return (
    <motion.button
      type="button"

      whileHover={{
        x: 3,
      }}

      onClick={onClick}

      className={`
        group
        w-full
        text-left
        p-4
        border-b
        border-border
        last:border-b-0
        transition-all
        duration-200

        ${
          selected
            ? "bg-primary/10"
            : "hover:bg-white/[0.03]"
        }
      `}
    >

      <div className="flex gap-4">

        {/* Thumbnail */}

        <div className="relative w-36 h-20 flex-shrink-0 rounded-xl overflow-hidden bg-dark">

          {thumbnail ? (
            <img
              src={thumbnail}
              alt={
                video.title || ""
              }

              className="w-full h-full object-cover"

              loading="lazy"

              onError={(e) => {
                e.currentTarget.src =
                  `https://picsum.photos/seed/${
                    video._id ||
                    video.id ||
                    video.slug
                  }/400/225`;
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-dark">

              <FiPlay
                className="text-muted"
              />

            </div>
          )}

          {/* Play overlay */}

          <div
            className={`
              absolute
              inset-0
              flex
              items-center
              justify-center
              transition-opacity

              ${
                selected
                  ? "bg-black/25 opacity-100"
                  : "bg-black/35 opacity-0 group-hover:opacity-100"
              }
            `}
          >

            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">

              <FiPlay
                size={15}
                className="text-dark ml-0.5"
              />

            </div>

          </div>

          {/* Selected indicator */}

          {selected && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary" />
          )}

        </div>


        {/* Information */}

        <div className="min-w-0 flex-1">

          {/* Category */}

          <div className="flex items-center gap-2 mb-1.5">

            <span
              className="w-2 h-2 rounded-full flex-shrink-0"

              style={{
                backgroundColor:
                  color,
              }}
            />

            <span
              className="text-[11px] font-bold uppercase tracking-wide truncate"

              style={{
                color,
              }}
            >
              {label}
            </span>

          </div>


          {/* Title */}

          <h3
            className={`
              font-heading
              font-bold
              text-sm
              leading-snug
              line-clamp-2

              ${
                selected
                  ? "text-primary"
                  : "text-white"
              }
            `}
          >
            {video.title}
          </h3>


          {/* Date */}

          {date && (
            <div className="flex items-center gap-1.5 text-muted text-xs mt-2">

              <FiCalendar
                size={11}
              />

              <span>
                {formatDate(date)}
              </span>

            </div>
          )}

        </div>

      </div>

    </motion.button>
  );
};

export default VideoWatchLayout;