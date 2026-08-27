import { motion } from "framer-motion";
import {
  FiCalendar,
  FiEye,
  FiPlay,
} from "react-icons/fi";

import VideoPlayer from "./VideoPlayer";
import VideoFilter from "./VideoFilter";

import { formatDate } from "@utils/helpers";

import {
  getCatColor,
  getCatLabel,
  resolveDate,
} from "@components/home/FeaturedEpisodes";


const VideoWatchLayout = ({
  video,
  videos = [],
  category,
  sortBy,
  loading = false,
  selectedLoading = false,
  onCategoryChange,
  onSortChange,
  onVideoSelect,
}) => {

  // ─────────────────────────────────────────────
  // LOADING
  // ─────────────────────────────────────────────

  if (loading && !video) {
    return (
      <div className="min-h-[500px] flex items-center justify-center">
        <div className="text-center">

          <div className="w-12 h-12 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4" />

          <p className="text-muted text-sm">
            Loading videos...
          </p>

        </div>
      </div>
    );
  }


  // ─────────────────────────────────────────────
  // NO VIDEO SELECTED
  // ─────────────────────────────────────────────

  if (!video) {
    return (
      <div>

        {/* Filters */}
        <div className="mb-8">

          <VideoFilter
            category={category}
            sortBy={sortBy}
            onCategoryChange={onCategoryChange}
            onSortChange={onSortChange}
          />

        </div>


        {/* Empty state */}
        <div className="bg-card border border-border rounded-2xl py-20 px-6 text-center">

          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">

            <FiPlay
              size={30}
              className="text-primary ml-1"
            />

          </div>


          <h2 className="text-white font-heading font-bold text-2xl mb-2">
            Select a Video
          </h2>


          <p className="text-muted text-sm max-w-md mx-auto">
            Choose a video below to start watching.
          </p>

        </div>


        {/* Video selection grid */}
        {videos.length > 0 && (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

            {videos.map((item) => (

              <VideoSelectionCard
                key={item._id || item.id || item.slug}
                video={item}
                onClick={() => onVideoSelect(item)}
              />

            ))}

          </div>

        )}

      </div>
    );
  }


  // ─────────────────────────────────────────────
  // CURRENT VIDEO
  // ─────────────────────────────────────────────

  const catColor = getCatColor(video.category);

  const catLabel = getCatLabel(video.category);

  const date = resolveDate(video);


  // ─────────────────────────────────────────────
  // REMAINING VIDEOS
  //
  // IMPORTANT:
  // Uses the already filtered/sorted videos
  // received from Redux.
  // ─────────────────────────────────────────────

  const currentVideoKey =
    video.slug ||
    video._id ||
    video.id;


  const remainingVideos = videos.filter((item) => {

    const itemKey =
      item.slug ||
      item._id ||
      item.id;

    return itemKey !== currentVideoKey;

  });


  return (
    <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_390px] gap-8 items-start">


      {/* ═══════════════════════════════════════════
          LEFT SIDE
      ═══════════════════════════════════════════ */}

      <main className="min-w-0">


        {/* ─────────────────────────────────────────
            VIDEO PLAYER
        ───────────────────────────────────────── */}

        <motion.div
          key={currentVideoKey}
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
          className="relative"
        >

          {selectedLoading && (

            <div className="absolute inset-0 z-20 bg-black/60 rounded-2xl flex items-center justify-center">

              <div className="text-center">

                <div className="w-10 h-10 border-2 border-white/20 border-t-primary rounded-full animate-spin mx-auto mb-3" />

                <p className="text-white text-sm">
                  Loading video...
                </p>

              </div>

            </div>

          )}


          <VideoPlayer
            youtubeId={video.youtubeId}
            youtubeUrl={video.youtubeUrl}
            title={video.title}
          />

        </motion.div>


        {/* ─────────────────────────────────────────
            VIDEO INFORMATION
        ───────────────────────────────────────── */}

        <motion.div
          key={`info-${currentVideoKey}`}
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
            delay: 0.05,
          }}
          className="mt-6"
        >


          {/* Category / Date / Views */}

          <div className="flex flex-wrap items-center gap-3 mb-4">


            {/* Category */}

            <span
              className="text-xs font-bold px-3 py-1.5 rounded-full"
              style={{
                backgroundColor: `${catColor}20`,
                color: catColor,
                border: `1px solid ${catColor}50`,
              }}
            >
              {catLabel}
            </span>


            {/* Date */}

            {date && (

              <div className="flex items-center gap-1.5 text-muted text-xs">

                <FiCalendar size={12} />

                <span>
                  {formatDate(date)}
                </span>

              </div>

            )}


            {/* Views */}

            <div className="flex items-center gap-1.5 text-muted text-xs">

              <FiEye size={12} />

              <span>
                {video.views || "0"} views
              </span>

            </div>

          </div>


          {/* Title */}

          <h1 className="text-white font-heading font-black text-2xl md:text-3xl lg:text-4xl leading-tight">

            {video.title || ""}

          </h1>


          {/* Description */}

          {video.description && (

            <p className="text-muted text-sm md:text-base leading-relaxed mt-5 max-w-4xl">

              {video.description}

            </p>

          )}


          {/* YouTube button */}

          {video.youtubeUrl && (

            <div className="mt-6">

              <a
                href={video.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors"
              >

                <FiPlay size={14} />

                Watch on YouTube

              </a>

            </div>

          )}

        </motion.div>

      </main>


      {/* ═══════════════════════════════════════════
          RIGHT SIDE
      ═══════════════════════════════════════════ */}

      <aside className="min-w-0">


        {/* Sticky sidebar on desktop */}

        <div className="xl:sticky xl:top-24">


          <div className="bg-card border border-border rounded-2xl overflow-hidden">


            {/* ─────────────────────────────────────
                SIDEBAR HEADER
            ───────────────────────────────────── */}

            <div className="p-5 border-b border-border">

              <div className="flex items-center justify-between gap-3">

                <h2 className="text-white font-heading font-bold text-lg">
                  More Videos
                </h2>


                <span className="bg-primary text-dark text-xs font-black px-2.5 py-1 rounded-full">
                  {remainingVideos.length}
                </span>

              </div>


              <p className="text-muted text-xs mt-2">
                Choose another video to continue watching.
              </p>

            </div>


            {/* ─────────────────────────────────────
                FILTERS
            ───────────────────────────────────── */}

            <div className="p-4 border-b border-border">

              <VideoFilter
                category={category}
                sortBy={sortBy}
                onCategoryChange={onCategoryChange}
                onSortChange={onSortChange}
              />

            </div>


            {/* ─────────────────────────────────────
                VIDEO LIST
            ───────────────────────────────────── */}

            <div className="max-h-[700px] overflow-y-auto">


              {remainingVideos.length === 0 ? (

                <div className="py-12 px-6 text-center">

                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">

                    <FiPlay
                      size={20}
                      className="text-primary"
                    />

                  </div>


                  <p className="text-muted text-sm">
                    No other videos found.
                  </p>

                </div>

              ) : (

                remainingVideos.map((item) => (

                  <SidebarVideoCard
                    key={
                      item._id ||
                      item.id ||
                      item.slug
                    }
                    video={item}
                    onClick={() =>
                      onVideoSelect(item)
                    }
                  />

                ))

              )}

            </div>

          </div>

        </div>

      </aside>

    </div>
  );
};


// ═════════════════════════════════════════════════════════════
// SIDEBAR VIDEO CARD
// ═════════════════════════════════════════════════════════════

const SidebarVideoCard = ({
  video,
  onClick,
}) => {

  const catColor =
    getCatColor(video.category);

  const catLabel =
    getCatLabel(video.category);

  const date =
    resolveDate(video);


  const thumbnail =
    video.thumbnail?.url ||
    (
      typeof video.thumbnail === "string"
        ? video.thumbnail
        : ""
    ) ||
    (
      video.youtubeId
        ? `https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`
        : ""
    );


  return (

    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{
        backgroundColor:
          "rgba(245,197,24,0.05)",
      }}
      whileTap={{
        scale: 0.99,
      }}
      className="w-full text-left flex gap-3 p-4 border-b border-border/50 last:border-b-0 transition-colors"
    >


      {/* Thumbnail */}

      <div
        className="relative flex-shrink-0 overflow-hidden rounded-xl bg-darker"
        style={{
          width: "125px",
          aspectRatio: "16/9",
        }}
      >

        {thumbnail ? (

          <img
            src={thumbnail}
            alt={video.title || ""}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            onError={(e) => {

              const id =
                video._id ||
                video.id ||
                video.slug;

              e.currentTarget.src =
                `https://picsum.photos/seed/${id}/400/225`;

            }}
          />

        ) : (

          <div className="w-full h-full flex items-center justify-center">

            <FiPlay
              size={18}
              className="text-muted"
            />

          </div>

        )}


        {/* Play overlay */}

        <div className="absolute inset-0 flex items-center justify-center">

          <div className="w-9 h-9 rounded-full bg-black/70 flex items-center justify-center">

            <FiPlay
              size={13}
              className="text-white ml-0.5"
            />

          </div>

        </div>

      </div>


      {/* Information */}

      <div className="min-w-0 flex-1">


        {/* Category */}

        <div className="flex items-center gap-1.5 mb-1.5">

          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{
              backgroundColor: catColor,
            }}
          />

          <span
            className="text-[10px] font-bold uppercase tracking-wide truncate"
            style={{
              color: catColor,
            }}
          >
            {catLabel}
          </span>

        </div>


        {/* Title */}

        <h3 className="text-white font-heading font-semibold text-sm leading-snug line-clamp-2">

          {video.title || ""}

        </h3>


        {/* Date */}

        {date && (

          <div className="flex items-center gap-1.5 text-muted text-[10px] mt-2">

            <FiCalendar size={10} />

            <span>
              {formatDate(date)}
            </span>

          </div>

        )}

      </div>

    </motion.button>

  );
};


// ═════════════════════════════════════════════════════════════
// INITIAL VIDEO CARD
// Used if no video is selected.
// ═════════════════════════════════════════════════════════════

const VideoSelectionCard = ({
  video,
  onClick,
}) => {

  const thumbnail =
    video.thumbnail?.url ||
    (
      typeof video.thumbnail === "string"
        ? video.thumbnail
        : ""
    ) ||
    (
      video.youtubeId
        ? `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`
        : ""
    );


  return (

    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{
        y: -5,
      }}
      whileTap={{
        scale: 0.99,
      }}
      className="text-left bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300"
    >

      {/* Thumbnail */}

      <div
        className="relative"
        style={{
          aspectRatio: "16/9",
        }}
      >

        <img
          src={thumbnail}
          alt={video.title || ""}
          className="w-full h-full object-cover"
        />


        <div className="absolute inset-0 flex items-center justify-center bg-black/20">

          <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shadow-xl shadow-primary/30">

            <FiPlay
              size={22}
              className="text-dark ml-1"
            />

          </div>

        </div>

      </div>


      {/* Title */}

      <div className="p-4">

        <h3 className="text-white font-heading font-bold text-sm line-clamp-2">

          {video.title || ""}

        </h3>

      </div>

    </motion.button>

  );
};


export default VideoWatchLayout;