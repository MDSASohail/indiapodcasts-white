// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import {
//   FiClock,
//   FiCalendar,
//   FiArrowLeft,
//   FiShare2,
// } from "react-icons/fi";
// import { formatDate } from "@utils/helpers";
// import {
//   getCatColor,
//   getCatLabel,
//   resolveImageUrl,
//   resolveDate,
// } from "@components/home/FeaturedEpisodes";
// import AudioVideoTabs from "./AudioVideoTabs";
// import Avatar from "@components/ui/Avatar";
// import Container from "@components/ui/Container";
// import toast from "react-hot-toast";

// const EpisodeDetail = ({ episode }) => {
//   // ── Safe resolvers ──────────────────────────────────────────
//   const catColor = getCatColor(episode.category);
//   const catLabel = getCatLabel(episode.category);
//   const thumbnail = resolveImageUrl(episode.thumbnail);
//   const date = resolveDate(episode);

//   const guestPhoto =
//     episode.guest?.photo?.url ||
//     (typeof episode.guest?.photo === "string" ? episode.guest.photo : "") ||
//     episode.guestPhoto ||
//     "";

//   const guestName =
//     episode.guest?.name ||
//     (typeof episode.guest === "string" ? episode.guest : "") ||
//     "";

//   const guestDesignation =
//     episode.guest?.designation || episode.guestDesignation || "";

//   const spotifyUrl = episode.spotifyUrl || "";
//   const spreakerUrl = episode.spreakerUrl || "";
//   const youtubeUrl = episode.youtubeUrl || "";

//   // ── Related episodes from same category ────────────────────
//   // (Will be empty for now, populated when more episodes exist)

//   const handleShare = () => {
//     if (navigator.share) {
//       navigator.share({
//         title: episode.title,
//         url: window.location.href,
//       });
//     } else {
//       navigator.clipboard.writeText(window.location.href);
//       toast.success("Link copied to clipboard!");
//     }
//   };

//   return (
//     <div className="py-10">
//       <Container>
//         {/* Back Button */}
//         <motion.div
//           initial={{ opacity: 0, x: -20 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.4 }}
//           className="mb-8"
//         >
//           <Link
//             to="/episodes"
//             className="inline-flex items-center gap-2 text-muted hover:text-primary transition-colors text-sm"
//           >
//             <FiArrowLeft size={16} />
//             Back to Episodes
//           </Link>
//         </motion.div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
//           {/* ── Main Content ────────────────────────────────── */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//             className="lg:col-span-2"
//           >
//             {/* Category + Meta */}
//             <div className="flex flex-wrap items-center gap-3 mb-5">
//               <span
//                 className="text-xs font-bold px-3 py-1 rounded-full"
//                 style={{
//                   backgroundColor: `${catColor}25`,
//                   color: catColor,
//                   border: `1px solid ${catColor}50`,
//                 }}
//               >
//                 {catLabel}
//               </span>
//               <div className="flex items-center gap-1.5 text-muted text-xs">
//                 <FiClock size={11} />
//                 <span>{episode.duration || ""}</span>
//               </div>
//               <div className="flex items-center gap-1.5 text-muted text-xs">
//                 <FiCalendar size={11} />
//                 <span>{date ? formatDate(date) : ""}</span>
//               </div>
//             </div>

//             {/* Title */}
//             <h1 className="text-3xl md:text-4xl font-heading font-black text-white mb-4 leading-tight">
//               {episode.title || ""}
//             </h1>

//             {/* Description */}
//             <p className="text-gray-300 text-lg leading-relaxed mb-8">
//               {episode.description || ""}
//             </p>

//             {/* Tags */}
//             {episode.tags && episode.tags.length > 0 && (
//               <div className="flex flex-wrap gap-2 mb-8">
//                 {episode.tags.map((tag, i) => (
//                   <span
//                     key={i}
//                     className="text-xs px-3 py-1 rounded-full bg-white/5 text-muted border border-border"
//                   >
//                     #{typeof tag === "string" ? tag : ""}
//                   </span>
//                 ))}
//               </div>
//             )}

//             {/* Audio / Video Player */}
//             <AudioVideoTabs
//               spotifyUrl={spotifyUrl}
//               spreakerUrl={spreakerUrl}
//               youtubeUrl={youtubeUrl}
//             />
//           </motion.div>

//           {/* ── Sidebar ─────────────────────────────────────── */}
//           <motion.div
//             initial={{ opacity: 0, x: 20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.5, delay: 0.2 }}
//             className="flex flex-col gap-6"
//           >
//             {/* Thumbnail */}
//             <div className="rounded-2xl overflow-hidden border border-border">
//               <img
//                 src={thumbnail}
//                 alt={episode.title || ""}
//                 className="w-full object-cover"
//                 style={{ aspectRatio: "16/9" }}
//                 onError={(e) => {
//                   e.target.src = `https://picsum.photos/seed/${episode._id || episode.id}/800/450`;
//                 }}
//               />
//             </div>

//             {/* Guest Card */}
//             {(guestName || guestPhoto) && (
//               <div className="bg-card border border-border rounded-2xl p-6">
//                 <h4 className="text-white font-heading font-bold text-base mb-4">
//                   Featured Guest
//                 </h4>
//                 <div className="flex items-center gap-4">
//                   <Avatar
//                     src={guestPhoto}
//                     alt={guestName}
//                     size="lg"
//                   />
//                   <div>
//                     <p className="text-white font-semibold text-base">
//                       {guestName}
//                     </p>
//                     <p className="text-muted text-sm">
//                       {guestDesignation}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Share */}
//             <div className="bg-card border border-border rounded-2xl p-6">
//               <h4 className="text-white font-heading font-bold text-base mb-4">
//                 Share Episode
//               </h4>
//               <button
//                 onClick={handleShare}
//                 className="w-full btn-outline flex items-center justify-center gap-2"
//               >
//                 <FiShare2 size={16} />
//                 Share This Episode
//               </button>
//             </div>

//             {/* Listen On */}
//             <div className="bg-card border border-border rounded-2xl p-6">
//               <h4 className="text-white font-heading font-bold text-base mb-4">
//                 Listen On
//               </h4>
//               <div className="flex flex-col gap-3">
//                 {spotifyUrl && (
//                   <a
//                     href={spotifyUrl}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="flex items-center gap-3 p-3 bg-[#1DB954]/10 border border-[#1DB954]/30 rounded-xl hover:bg-[#1DB954]/20 transition-all"
//                   >
//                     <div className="w-8 h-8 rounded-full bg-[#1DB954] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
//                       S
//                     </div>
//                     <span className="text-white text-sm font-medium">
//                       Spotify
//                     </span>
//                   </a>
//                 )}
//                 {spreakerUrl && (
//                   <a
//                     href={spreakerUrl}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="flex items-center gap-3 p-3 bg-[#F5A623]/10 border border-[#F5A623]/30 rounded-xl hover:bg-[#F5A623]/20 transition-all"
//                   >
//                     <div className="w-8 h-8 rounded-full bg-[#F5A623] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
//                       S
//                     </div>
//                     <span className="text-white text-sm font-medium">
//                       Spreaker
//                     </span>
//                   </a>
//                 )}
//                 {youtubeUrl && (
//                   <a
//                     href={`https://www.youtube.com/watch?v=${youtubeUrl.split("/").pop()}`}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="flex items-center gap-3 p-3 bg-red-600/10 border border-red-600/30 rounded-xl hover:bg-red-600/20 transition-all"
//                   >
//                     <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
//                       Y
//                     </div>
//                     <span className="text-white text-sm font-medium">
//                       YouTube
//                     </span>
//                   </a>
//                 )}
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </Container>
//     </div>
//   );
// };

// export default EpisodeDetail;




import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiClock,
  FiCalendar,
  FiShare2,
  FiHeadphones,
  FiPlay,
  FiExternalLink,
} from "react-icons/fi";
import { formatDate } from "@utils/helpers";
import {
  getCatColor,
  getCatLabel,
  resolveImageUrl,
  resolveDate,
} from "@components/home/FeaturedEpisodes";
import Avatar from "@components/ui/Avatar";
import Container from "@components/ui/Container";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";

// ── Platform config ───────────────────────────────────────────
const PLATFORM_CONFIG = [
  {
    key: "spotify",
    label: "Spotify",
    color: "#1DB954",
    textColor: "#fff",
    icon: "🎵",
    urlKey: "spotifyUrl",
  },
  {
    key: "apple",
    label: "Apple Podcasts",
    color: "#B150E2",
    textColor: "#fff",
    icon: "🎙️",
    urlKey: "applePodcastsUrl",
  },
  {
    key: "jiosaavn",
    label: "JioSaavn",
    color: "#2BC5B4",
    textColor: "#fff",
    icon: "🎶",
    urlKey: "jioSaavnUrl",
  },
  {
    key: "spreaker",
    label: "Spreaker",
    color: "#F5A623",
    textColor: "#fff",
    icon: "📻",
    urlKey: "spreakerUrl",
  },
  {
    key: "google",
    label: "Google Podcasts",
    color: "#4285F4",
    textColor: "#fff",
    icon: "🔊",
    urlKey: "googlePodcastsUrl",
  },
  {
    key: "castbox",
    label: "Castbox",
    color: "#F84F39",
    textColor: "#fff",
    icon: "📦",
    urlKey: "castboxUrl",
  },
];

// ── Unified Player Component ──────────────────────────────────
const UnifiedPlayer = ({ episode, thumbnail }) => {
  const [mode, setMode] = useState("audio"); // "audio" | "video"
  const [isPlaying, setIsPlaying] = useState(false);

  const youtubeId = episode.youtubeId ||
    (() => {
      const url = episode.youtubeUrl || "";
      const match = url.match(/embed\/([^#&?]{11})/);
      return match ? match[1] : "";
    })();

  const audioEmbedUrl = youtubeId
    ? `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&showinfo=0&controls=1`
    : "";

  const videoEmbedUrl = youtubeId
    ? `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`
    : "";

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden mb-8">

      {/* ── Mode Toggle ──────────────────────────────── */}
      <div className="flex border-b border-border">
        <button
          onClick={() => { setMode("audio"); setIsPlaying(false); }}
          className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-semibold transition-all duration-200 ${
            mode === "audio"
              ? "bg-primary/10 text-primary border-b-2 border-primary"
              : "text-muted hover:text-white"
          }`}
        >
          <FiHeadphones size={16} />
          Audio Mode
        </button>
        <button
          onClick={() => { setMode("video"); setIsPlaying(false); }}
          className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-semibold transition-all duration-200 ${
            mode === "video"
              ? "bg-primary/10 text-primary border-b-2 border-primary"
              : "text-muted hover:text-white"
          }`}
        >
          <FiPlay size={16} />
          Video Mode
        </button>
      </div>

      {/* ── Player Area ──────────────────────────────── */}
      <AnimatePresence mode="wait">

        {/* Audio Mode */}
        {mode === "audio" && (
          <motion.div
            key="audio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {!isPlaying ? (
              /* Pre-play state - show thumbnail with play button */
              <div className="relative" style={{ aspectRatio: "16/9" }}>
                {/* Blurred thumbnail background */}
                <div
                  className="absolute inset-0 bg-cover bg-center blur-sm scale-105"
                  style={{ backgroundImage: `url(${thumbnail})` }}
                />
                <div className="absolute inset-0 bg-dark/70" />

                {/* Centered content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-8">
                  {/* Thumbnail as record */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="w-28 h-28 rounded-full overflow-hidden border-4 border-primary/40 shadow-2xl shadow-primary/20 flex-shrink-0"
                  >
                    <img
                      src={thumbnail}
                      alt={episode.title || ""}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>

                  {/* Episode info */}
                  <div className="text-center">
                    <p className="text-white font-bold text-base line-clamp-2 mb-1">
                      {episode.title || ""}
                    </p>
                    <p className="text-muted text-xs">
                      IndiaPodcasts • {episode.duration || ""}
                    </p>
                  </div>

                  {/* Play button */}
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsPlaying(true)}
                    className="w-16 h-16 rounded-full bg-primary shadow-xl shadow-primary/40 flex items-center justify-center"
                  >
                    <FiPlay size={26} className="text-dark ml-1" />
                  </motion.button>

                  <p className="text-muted text-xs">
                    Click to play audio
                  </p>
                </div>
              </div>
            ) : (
              /* Playing state - YouTube iframe (audio only visually) */
              <div className="relative bg-dark">
                {/* Blurred bg */}
                <div
                  className="absolute inset-0 bg-cover bg-center blur-md scale-110 opacity-30"
                  style={{ backgroundImage: `url(${thumbnail})` }}
                />

                {/* Hidden YouTube iframe (plays audio) */}
                <div className="relative z-10 flex flex-col items-center py-8 px-6 gap-5">

                  {/* Spinning record */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary shadow-2xl shadow-primary/30 flex-shrink-0"
                  >
                    <img
                      src={thumbnail}
                      alt={episode.title || ""}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>

                  {/* Episode info */}
                  <div className="text-center">
                    <p className="text-white font-bold text-base line-clamp-2 mb-1">
                      {episode.title || ""}
                    </p>
                    <p className="text-primary text-xs font-semibold animate-pulse">
                      ● Now Playing
                    </p>
                  </div>

                  {/* YouTube iframe - audio only (height 0 shows controls) */}
                  <div className="w-full rounded-xl overflow-hidden bg-card/50">
                    <iframe
                      src={audioEmbedUrl}
                      title={episode.title || ""}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full"
                      style={{ height: "80px" }}
                    />
                  </div>

                  {/* Switch to video hint */}
                  <button
                    onClick={() => { setMode("video"); }}
                    className="flex items-center gap-2 text-muted text-xs hover:text-primary transition-colors"
                  >
                    <FiPlay size={12} />
                    Switch to Video Mode
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* Video Mode */}
        {mode === "video" && (
          <motion.div
            key="video"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {!isPlaying ? (
              /* Pre-play state */
              <div className="relative" style={{ aspectRatio: "16/9" }}>
                <img
                  src={thumbnail}
                  alt={episode.title || ""}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-dark/50" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsPlaying(true)}
                    className="w-20 h-20 rounded-full bg-primary shadow-2xl shadow-primary/50 flex items-center justify-center"
                  >
                    <FiPlay size={32} className="text-dark ml-1" />
                  </motion.button>
                  <p className="text-white text-sm font-medium">
                    Watch on IndiaPodcasts
                  </p>
                </div>
              </div>
            ) : (
              /* Video playing */
              <div
                className="relative w-full"
                style={{ paddingBottom: "56.25%" }}
              >
                <iframe
                  src={videoEmbedUrl}
                  title={episode.title || ""}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              </div>
            )}

            {/* Switch to audio hint */}
            {isPlaying && (
              <div className="px-4 py-2 flex items-center justify-center border-t border-border">
                <button
                  onClick={() => { setMode("audio"); setIsPlaying(true); }}
                  className="flex items-center gap-2 text-muted text-xs hover:text-primary transition-colors"
                >
                  <FiHeadphones size={12} />
                  Switch to Audio Only Mode
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ── Platform Buttons ──────────────────────────────────────────
const PlatformButtons = ({ episode }) => {
  const availablePlatforms = PLATFORM_CONFIG.filter(
    (p) => episode[p.urlKey]
  );

  if (availablePlatforms.length === 0) return null;

  return (
    <div className="bg-card border border-border rounded-2xl p-6 mb-6">
      <h4 className="text-white font-heading font-bold text-base mb-4 flex items-center gap-2">
        <FiHeadphones size={16} className="text-primary" />
        Also Available On
      </h4>
      <div className="grid grid-cols-2 gap-3">
        {availablePlatforms.map((platform) => (
          <motion.a
            key={platform.key}
            href={episode[platform.urlKey]}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2.5 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 group"
            style={{
              backgroundColor: `${platform.color}15`,
              border: `1px solid ${platform.color}40`,
              color: platform.color,
            }}
          >
            <span className="text-base">{platform.icon}</span>
            <span className="flex-1">{platform.label}</span>
            <FiExternalLink
              size={13}
              className="opacity-50 group-hover:opacity-100 transition-opacity"
            />
          </motion.a>
        ))}
      </div>
    </div>
  );
};

// ── Main EpisodeDetail ────────────────────────────────────────
const EpisodeDetail = ({ episode }) => {
  const catColor = getCatColor(episode.category);
  const catLabel = getCatLabel(episode.category);
  const thumbnail = resolveImageUrl(episode.thumbnail);
  const date = resolveDate(episode);

  const guestPhoto =
    episode.guest?.photo?.url ||
    (typeof episode.guest?.photo === "string" ? episode.guest.photo : "") ||
    episode.guestPhoto || "";

  const guestName =
    episode.guest?.name ||
    (typeof episode.guest === "string" ? episode.guest : "") || "";

  const guestDesignation =
    episode.guest?.designation || episode.guestDesignation || "";

  const guestId = episode.guest?._id || episode.guest?.id || "";

  // Related episodes
  const { all } = useSelector((state) => state.episodes);
  const related = all
    .filter((ep) => {
      const epCatSlug = typeof ep.category === "object"
        ? ep.category?.slug : ep.category;
      const thisCatSlug = typeof episode.category === "object"
        ? episode.category?.slug : episode.category;
      return epCatSlug === thisCatSlug &&
        (ep._id || ep.id) !== (episode._id || episode.id);
    })
    .slice(0, 3);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: episode.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard!");
    }
  };

  return (
    <div className="py-10">
      <Container>
        {/* Back */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            to="/episodes"
            className="inline-flex items-center gap-2 text-muted hover:text-primary transition-colors text-sm"
          >
            <FiArrowLeft size={16} />
            Back to Episodes
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* ── Main Content ──────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            {/* Category + Meta */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span
                className="text-xs font-bold px-3 py-1 rounded-full"
                style={{
                  backgroundColor: `${catColor}25`,
                  color: catColor,
                  border: `1px solid ${catColor}50`,
                }}
              >
                {catLabel}
              </span>
              {episode.duration && (
                <div className="flex items-center gap-1.5 text-muted text-xs">
                  <FiClock size={11} />
                  <span>{episode.duration}</span>
                </div>
              )}
              {date && (
                <div className="flex items-center gap-1.5 text-muted text-xs">
                  <FiCalendar size={11} />
                  <span>{formatDate(date)}</span>
                </div>
              )}
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-heading font-black text-white mb-3 leading-tight">
              {episode.title || ""}
            </h1>

            {/* Description */}
            <p className="text-gray-300 text-base leading-relaxed mb-6">
              {episode.description || ""}
            </p>

            {/* Tags */}
            {episode.tags && episode.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {episode.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 rounded-full bg-white/5 text-muted border border-border"
                  >
                    #{typeof tag === "string" ? tag : ""}
                  </span>
                ))}
              </div>
            )}

            {/* ── Unified Player ───────────────────────── */}
            <UnifiedPlayer episode={episode} thumbnail={thumbnail} />

            {/* ── Platform Buttons ─────────────────────── */}
            <PlatformButtons episode={episode} />

            {/* Share */}
            <div className="flex items-center gap-3 pt-4 border-t border-border">
              <span className="text-muted text-sm">Share this episode:</span>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-full text-muted text-sm hover:text-primary hover:border-primary transition-all"
              >
                <FiShare2 size={14} />
                Share
              </motion.button>
            </div>
          </motion.div>

          {/* ── Sidebar ───────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {/* Guest Card */}
            {guestName && (
              <div className="bg-card border border-border rounded-2xl p-6">
                <h4 className="text-white font-heading font-bold text-base mb-4">
                  Featured Guest
                </h4>
                {guestId ? (
                  <Link to={`/guests/${guestId}`}>
                    <motion.div
                      whileHover={{ x: 3 }}
                      className="flex items-center gap-4 group cursor-pointer"
                    >
                      <Avatar src={guestPhoto} alt={guestName} size="lg" />
                      <div>
                        <p className="text-white font-semibold text-base group-hover:text-primary transition-colors">
                          {guestName}
                        </p>
                        <p className="text-muted text-sm">
                          {guestDesignation}
                        </p>
                        <p className="text-primary text-xs mt-1 flex items-center gap-1">
                          View Profile <FiExternalLink size={10} />
                        </p>
                      </div>
                    </motion.div>
                  </Link>
                ) : (
                  <div className="flex items-center gap-4">
                    <Avatar src={guestPhoto} alt={guestName} size="lg" />
                    <div>
                      <p className="text-white font-semibold text-base">
                        {guestName}
                      </p>
                      <p className="text-muted text-sm">{guestDesignation}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Episode Thumbnail */}
            <div className="rounded-2xl overflow-hidden border border-border">
              <img
                src={thumbnail}
                alt={episode.title || ""}
                className="w-full object-cover"
                style={{ aspectRatio: "16/9" }}
                onError={(e) => {
                  e.target.src = `https://picsum.photos/seed/${episode._id}/800/450`;
                }}
              />
            </div>

            {/* Related Episodes */}
            {related.length > 0 && (
              <div className="bg-card border border-border rounded-2xl p-6">
                <h4 className="text-white font-heading font-bold text-base mb-4">
                  Related Episodes
                </h4>
                <div className="flex flex-col gap-4">
                  {related.map((ep) => {
                    const epThumbnail = resolveImageUrl(ep.thumbnail);
                    return (
                      <Link
                        key={ep._id || ep.id}
                        to={`/episodes/${ep.slug || ""}`}
                      >
                        <motion.div
                          whileHover={{ x: 4 }}
                          className="flex gap-3 group"
                        >
                          <div
                            className="flex-shrink-0 rounded-xl overflow-hidden"
                            style={{ width: "80px", aspectRatio: "16/9" }}
                          >
                            <img
                              src={epThumbnail}
                              alt={ep.title || ""}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                              onError={(e) => {
                                e.target.src = `https://picsum.photos/seed/${ep._id}/400/225`;
                              }}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-white text-xs font-semibold line-clamp-2 group-hover:text-primary transition-colors leading-snug">
                              {ep.title || ""}
                            </p>
                            <p className="text-muted text-xs mt-1 flex items-center gap-1">
                              <FiClock size={9} />
                              {ep.duration || ""}
                            </p>
                          </div>
                        </motion.div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Share sidebar */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h4 className="text-white font-heading font-bold text-base mb-4">
                Share Episode
              </h4>
              <button
                onClick={handleShare}
                className="w-full btn-outline flex items-center justify-center gap-2"
              >
                <FiShare2 size={16} />
                Share This Episode
              </button>
            </div>
          </motion.div>
        </div>
      </Container>
    </div>
  );
};

export default EpisodeDetail;