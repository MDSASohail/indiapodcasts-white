import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlay, FiX, FiExternalLink } from "react-icons/fi";
import {
  FaYoutube,
  FaInstagram,
  FaFacebook,
  FaTwitter,
} from "react-icons/fa";

// ── Platform config ───────────────────────────────────────────
const PLATFORMS = {
  youtube: {
    label: "YouTube",
    color: "#FF0000",
    bg: "rgba(255,0,0,0.15)",
    border: "rgba(255,0,0,0.4)",
    icon: <FaYoutube size={11} />,
  },
  instagram: {
    label: "Instagram",
    color: "#E1306C",
    bg: "rgba(225,48,108,0.15)",
    border: "rgba(225,48,108,0.4)",
    icon: <FaInstagram size={11} />,
  },
  facebook: {
    label: "Facebook",
    color: "#1877F2",
    bg: "rgba(24,119,242,0.15)",
    border: "rgba(24,119,242,0.4)",
    icon: <FaFacebook size={11} />,
  },
  twitter: {
    label: "X (Twitter)",
    color: "#1DA1F2",
    bg: "rgba(29,161,242,0.15)",
    border: "rgba(29,161,242,0.4)",
    icon: <FaTwitter size={11} />,
  },
};

// ── Category resolver ─────────────────────────────────────────
const resolveCatLabel = (cat) => {
  if (!cat) return "";
  if (typeof cat === "object") return String(cat.name || "");
  const map = {
    "health-lifestyle": "Health & Lifestyle",
    finance: "Finance",
    politics: "Politics",
    "art-entertainment": "Art & Entertainment",
  };
  return map[String(cat)] || String(cat);
};

const resolveCatColor = (cat) => {
  if (!cat) return "#F5C518";
  if (typeof cat === "object") return cat.color || "#F5C518";
  const map = {
    "health-lifestyle": "#10B981",
    finance: "#F5C518",
    politics: "#EF4444",
    "art-entertainment": "#8B5CF6",
  };
  return map[String(cat)] || "#F5C518";
};

// ── Thumbnail resolver ────────────────────────────────────────
const resolveThumbnail = (short) => {
  // Stored thumbnail
  if (short.thumbnail?.url) return short.thumbnail.url;
  if (typeof short.thumbnail === "string" && short.thumbnail)
    return short.thumbnail;
  // YouTube auto-thumbnail
  if (short.platform === "youtube" && short.embedId) {
    return `https://img.youtube.com/vi/${short.embedId}/hqdefault.jpg`;
  }
  // Fallback
  return `https://picsum.photos/seed/${short._id || short.id || "short"}/400/700`;
};

// ─────────────────────────────────────────────────────────────

const ShortCard = ({ short }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const platform = PLATFORMS[short.platform] || PLATFORMS.youtube;
  const canEmbed = short.platform === "youtube" && short.embedId;
  const thumbnail = resolveThumbnail(short);
  const catLabel = resolveCatLabel(short.category);
  const catColor = resolveCatColor(short.category);
  const title = String(short.title || "");
  const views = String(short.views || "0");

  const handleClick = () => {
    if (canEmbed) {
      setIsPlaying(true);
    } else {
      window.open(String(short.url || ""), "_blank", "noopener,noreferrer");
    }
  };

  return (
    <>
      {/* ── Card ──────────────────────────────────────────── */}
      <motion.div
        whileHover={{ y: -6, scale: 1.02 }}
        transition={{ duration: 0.25 }}
        onClick={handleClick}
        className="flex-shrink-0 cursor-pointer"
        style={{ width: "160px" }}
      >
        {/* Vertical Thumbnail — 9:16 */}
        <div
          className="relative rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 bg-card"
          style={{ aspectRatio: "9/16" }}
        >
          {/* Background image */}
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover"
            onError={(e) => {
              // Fallback for YouTube
              if (short.platform === "youtube" && short.embedId) {
                if (e.target.src.includes("hqdefault")) {
                  e.target.src = `https://img.youtube.com/vi/${short.embedId}/mqdefault.jpg`;
                } else {
                  e.target.src = `https://picsum.photos/seed/${short._id || "s"}/400/700`;
                }
              } else {
                e.target.src = `https://picsum.photos/seed/${short._id || "s"}/400/700`;
              }
            }}
          />

          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30" />

          {/* Platform badge — top left */}
          <div className="absolute top-2.5 left-2.5">
            <div
              className="flex items-center gap-1 px-2 py-1 rounded-full text-white text-xs font-bold"
              style={{
                backgroundColor: platform.bg,
                border: `1px solid ${platform.border}`,
                color: platform.color,
              }}
            >
              {platform.icon}
              <span>{platform.label}</span>
            </div>
          </div>

          {/* Views — top right */}
          <div className="absolute top-2.5 right-2.5 bg-black/60 backdrop-blur-sm rounded-full px-2 py-0.5 flex items-center gap-1">
            <span className="text-white text-xs font-medium">{views}</span>
          </div>

          {/* Center play button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.15 }}
              className="w-12 h-12 rounded-full flex items-center justify-center shadow-2xl"
              style={{ backgroundColor: platform.color }}
            >
              {canEmbed ? (
                <FiPlay size={20} className="text-white ml-0.5" />
              ) : (
                <FiExternalLink size={16} className="text-white" />
              )}
            </motion.div>
          </div>

          {/* Category — above title */}
          <div className="absolute bottom-10 left-2.5 right-2.5">
            <span
              className="text-xs font-bold px-2 py-0.5 rounded-full inline-block"
              style={{
                backgroundColor: `${catColor}30`,
                color: catColor,
                border: `1px solid ${catColor}50`,
              }}
            >
              {catLabel}
            </span>
          </div>

          {/* Title — bottom */}
          <div className="absolute bottom-2.5 left-2.5 right-2.5">
            <p className="text-white text-xs font-semibold leading-tight line-clamp-2">
              {title}
            </p>
          </div>
        </div>

        {/* External link hint */}
        {!canEmbed && (
          <div className="mt-2 flex items-center justify-center gap-1 text-muted text-xs">
            <FiExternalLink size={10} />
            <span>Opens on {platform.label}</span>
          </div>
        )}
      </motion.div>

      {/* ── YouTube Embed Modal ────────────────────────────── */}
      <AnimatePresence>
        {isPlaying && canEmbed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            onClick={() => setIsPlaying(false)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative bg-dark rounded-3xl overflow-hidden shadow-2xl border border-border"
              style={{ width: "min(380px, 90vw)", aspectRatio: "9/16" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <button
                onClick={() => setIsPlaying(false)}
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-dark/80 backdrop-blur-sm border border-border flex items-center justify-center text-white hover:text-primary transition-colors"
              >
                <FiX size={18} />
              </button>

              {/* YouTube Shorts embed */}
              <iframe
                src={`https://www.youtube.com/embed/${short.embedId}?autoplay=1&loop=1&rel=0&modestbranding=1&playlist=${short.embedId}`}
                title={title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />

              {/* Bottom info */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark to-transparent p-4 pointer-events-none">
                <p className="text-white text-sm font-semibold line-clamp-2">
                  {title}
                </p>
                <a
                  href={String(short.url || "")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-primary text-xs mt-1 hover:underline pointer-events-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  <FiExternalLink size={11} />
                  Watch on YouTube
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ShortCard;