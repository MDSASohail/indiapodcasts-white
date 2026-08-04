import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiClock,
  FiCalendar,
  FiShare2,
  FiExternalLink,
  FiHeadphones,
  FiPlay
} from "react-icons/fi";
import { formatDate } from "@utils/helpers";
import {
  getCatColor,
  getCatLabel,
  resolveImageUrl,
  resolveDate,
} from "@components/home/FeaturedEpisodes";
import UnifiedPlayer from "./UnifiedPlayer";
import Avatar from "@components/ui/Avatar";
import Container from "@components/ui/Container";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";

// ── Platform config ───────────────────────────────────────────
const PLATFORMS = [
  { key: "spotifyUrl", label: "Spotify", color: "#1DB954", icon: "🎵" },
  { key: "applePodcastsUrl", label: "Apple Podcasts", color: "#B150E2", icon: "🎙️" },
  { key: "jioSaavnUrl", label: "JioSaavn", color: "#2BC5B4", icon: "🎶" },
  { key: "spreakerUrl", label: "Spreaker", color: "#F5A623", icon: "📻" },
  { key: "googlePodcastsUrl", label: "Google Podcasts", color: "#4285F4", icon: "🔊" },
  { key: "castboxUrl", label: "Castbox", color: "#F84F39", icon: "📦" },
];

const EpisodeDetailNew = ({ episode }) => {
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

  // Available platforms
  const availablePlatforms = PLATFORMS.filter((p) => episode[p.key]);

  // Related episodes
  const { all } = useSelector((state) => state.episodes);
  const related = all
    .filter((ep) => (ep._id || ep.id) !== (episode._id || episode.id))
    .sort((a, b) => new Date(resolveDate(b)) - new Date(resolveDate(a)))
    .slice(0, 10);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: episode.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied!");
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
            to="/watch?tab=episodes"
            className="inline-flex items-center gap-2 text-muted hover:text-primary transition-colors text-sm"
          >
            <FiArrowLeft size={16} />
            Back to Episodes
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* ── Main ────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            {/* Meta */}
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
                <span className="text-muted text-xs flex items-center gap-1">
                  <FiClock size={11} /> {episode.duration}
                </span>
              )}
              {date && (
                <span className="text-muted text-xs flex items-center gap-1">
                  <FiCalendar size={11} /> {formatDate(date)}
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-heading font-black text-white mb-3 leading-tight">
              {episode.title || ""}
            </h1>

            {/* Description */}
            <p className="text-gray-300 text-base leading-relaxed mb-5">
              {episode.description || ""}
            </p>

            {/* Tags */}
            {episode.tags?.length > 0 && (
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
            {availablePlatforms.length > 0 && (
              <div className="bg-card border border-border rounded-2xl p-6 mb-6">
                <h4 className="text-white font-heading font-bold text-sm mb-4 flex items-center gap-2">
                  <FiHeadphones size={15} className="text-primary" />
                  Also Available On
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {availablePlatforms.map((platform) => (
                    <motion.a
                      key={platform.key}
                      href={episode[platform.key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl font-semibold text-xs transition-all duration-200 group"
                      style={{
                        backgroundColor: `${platform.color}15`,
                        border: `1px solid ${platform.color}40`,
                        color: platform.color,
                      }}
                    >
                      <span>{platform.icon}</span>
                      <span className="flex-1">{platform.label}</span>
                      <FiExternalLink size={11} className="opacity-50 group-hover:opacity-100" />
                    </motion.a>
                  ))}
                </div>
              </div>
            )}

            {/* Share */}
            <div className="flex items-center gap-3 pt-4 border-t border-border">
              <span className="text-muted text-sm">Share:</span>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-full text-muted text-sm hover:text-primary hover:border-primary transition-all"
              >
                <FiShare2 size={14} />
                Share Episode
              </motion.button>
            </div>
          </motion.div>

          {/* ── Sidebar ─────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {/* Guest */}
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
                        <p className="text-muted text-sm">{guestDesignation}</p>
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
                      <p className="text-white font-semibold">{guestName}</p>
                      <p className="text-muted text-sm">{guestDesignation}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Thumbnail */}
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

            {/* Related Episodes — scrollable */}
            {related.length > 0 && (
              <div className="bg-card border border-border rounded-2xl overflow-hidden">
                <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                  <h4 className="text-white font-heading font-bold text-base">
                    More Episodes
                  </h4>
                  <span className="text-muted text-xs bg-border px-2 py-1 rounded-full">
                    {related.length}
                  </span>
                </div>
                <div
                  className="overflow-y-auto"
                  style={{ maxHeight: "420px" }}
                >
                  {related.map((ep, i) => {
                    const epThumb = resolveImageUrl(ep.thumbnail);
                    const epDate = resolveDate(ep);
                    const epCatColor = getCatColor(ep.category);
                    const isActive = (ep._id || ep.id) === (episode._id || episode.id);
                    return (
                      <Link
                        key={ep._id || ep.id || i}
                        to={`/watch/${ep.slug || ""}?type=episode`}
                      >
                        <motion.div
                          whileHover={{ backgroundColor: "rgba(245,197,24,0.05)" }}
                          className={`flex gap-3 p-4 border-b border-border/50 last:border-0 transition-colors ${isActive ? "bg-primary/5 border-l-2 border-l-primary" : ""
                            }`}
                        >
                          {/* Thumbnail */}
                          <div
                            className="flex-shrink-0 rounded-xl overflow-hidden relative"
                            style={{ width: "88px", aspectRatio: "16/9" }}
                          >
                            <img
                              src={epThumb}
                              alt={ep.title || ""}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.target.src = `https://picsum.photos/seed/${ep._id}/400/225`;
                              }}
                            />
                            {/* Play overlay */}
                            <div className="absolute inset-0 flex items-center justify-center bg-dark/40 opacity-0 hover:opacity-100 transition-opacity">
                              <FiPlay size={14} className="text-white" />
                            </div>
                            {/* Duration badge */}
                            {ep.duration && (
                              <div className="absolute bottom-1 right-1 bg-dark/80 rounded px-1 py-0.5">
                                <span className="text-white text-xs leading-none">
                                  {ep.duration}
                                </span>
                              </div>
                            )}
                          </div>

                          {/* Info */}
                          <div className="flex-1 min-w-0">
                            {/* Category dot */}
                            <div className="flex items-center gap-1.5 mb-1">
                              <span
                                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                                style={{ backgroundColor: epCatColor }}
                              />
                              <span
                                className="text-xs font-semibold truncate"
                                style={{ color: epCatColor }}
                              >
                                {getCatLabel(ep.category)}
                              </span>
                            </div>
                            {/* Title */}
                            <p className={`text-xs font-semibold leading-snug line-clamp-2 mb-1.5 ${isActive ? "text-primary" : "text-white group-hover:text-primary"
                              }`}>
                              {ep.title || ""}
                            </p>
                            {/* Date */}
                            {epDate && (
                              <p className="text-muted text-xs flex items-center gap-1">
                                <FiCalendar size={9} />
                                {formatDate(epDate)}
                              </p>
                            )}
                          </div>
                        </motion.div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </Container>
    </div>
  );
};

export default EpisodeDetailNew;