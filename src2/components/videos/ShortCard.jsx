import { useState } from "react";
import { motion } from "framer-motion";
import { FiPlay, FiExternalLink } from "react-icons/fi";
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

const ShortCard = ({ short, onOpen }) => {
  // const [isPlaying, setIsPlaying] = useState(false);

  const platform = PLATFORMS[short.platform] || PLATFORMS.youtube;
  const canEmbed = short.platform === "youtube" && short.embedId;
  const thumbnail = resolveThumbnail(short);
  const catLabel = resolveCatLabel(short.category);
  const catColor = resolveCatColor(short.category);
  const title = String(short.title || "");
  const views = String(short.views || "0");

  // const handleClick = () => {
  //   if (canEmbed) {
  //     setIsPlaying(true);
  //   } else {
  //     window.open(String(short.url || ""), "_blank", "noopener,noreferrer");
  //   }
  // };

  return (
    <>
      {/* ── Card ──────────────────────────────────────────── */}
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.25 }}
        onClick={onOpen}
        className="w-full cursor-pointer"
      >
        <div
          className="
      group
      relative
      w-full
      aspect-[9/16]
      overflow-hidden
      rounded-2xl
      bg-card
      border
      border-white/10
      shadow-xl
      transition-all
      duration-300
      hover:border-white/20
      hover:shadow-2xl
    "
        >
          {/* Thumbnail */}
          <img
            src={thumbnail}
            alt={title}
            className="
        absolute
        inset-0
        w-full
        h-full
        object-cover
        transition-transform
        duration-700
        ease-out
        group-hover:scale-110
      "
            onError={(e) => {
              if (
                short.platform === "youtube" &&
                short.embedId &&
                e.target.src.includes("hqdefault")
              ) {
                e.target.src = `https://img.youtube.com/vi/${short.embedId}/mqdefault.jpg`;
              } else {
                e.target.src = `https://picsum.photos/seed/${short._id || short.id || "short"
                  }/400/700`;
              }
            }}
          />

          {/* Overall dark overlay */}
          <div
            className="
        absolute
        inset-0
        bg-black/10
        group-hover:bg-black/20
        transition-colors
        duration-300
      "
          />

          {/* Top gradient */}
          <div
            className="
        absolute
        inset-x-0
        top-0
        h-32
        bg-gradient-to-b
        from-black/70
        via-black/20
        to-transparent
        pointer-events-none
      "
          />

          {/* Bottom gradient */}
          <div
            className="
        absolute
        inset-x-0
        bottom-0
        h-64
        bg-gradient-to-t
        from-black
        via-black/70
        to-transparent
        pointer-events-none
      "
          />

          {/* ── Platform badge ─────────────────────────────── */}
          <div className="absolute top-3 left-3">
            <div
              className="
          flex
          items-center
          gap-1.5
          px-2.5
          py-1.5
          rounded-full
          backdrop-blur-md
          text-[11px]
          font-bold
        "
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

          {/* ── Views ──────────────────────────────────────── */}
          <div
            className="
        absolute
        top-3
        right-3
        px-2.5
        py-1
        rounded-full
        bg-black/60
        backdrop-blur-md
        border
        border-white/10
      "
          >
            <span className="text-white text-[11px] font-semibold">
              {views}
            </span>
          </div>

          {/* ── Center Play / External button ─────────────── */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ scale: 0.95, opacity: 0.9 }}
              whileHover={{
                scale: 1.12,
              }}
              className="
          w-14
          h-14
          rounded-full
          flex
          items-center
          justify-center
          shadow-2xl
          backdrop-blur-sm
          transition-all
        "
              style={{
                backgroundColor: platform.color,
                boxShadow: `0 10px 40px ${platform.color}55`,
              }}
            >
              {canEmbed ? (
                <FiPlay
                  size={22}
                  className="text-white ml-0.5"
                  strokeWidth={2.5}
                />
              ) : (
                <FiExternalLink
                  size={19}
                  className="text-white"
                  strokeWidth={2.5}
                />
              )}
            </motion.div>
          </div>

          {/* ── Bottom content ─────────────────────────────── */}
          <div className="absolute bottom-0 left-0 right-0 p-3.5">
            {/* Category */}
            {catLabel && (
              <span
                className="
            inline-flex
            items-center
            px-2.5
            py-1
            rounded-full
            text-[10px]
            font-bold
            mb-2
            backdrop-blur-sm
          "
                style={{
                  backgroundColor: `${catColor}25`,
                  color: catColor,
                  border: `1px solid ${catColor}50`,
                }}
              >
                {catLabel}
              </span>
            )}

            {/* Title */}
            <p
              className="
          text-white
          text-sm
          font-bold
          leading-snug
          line-clamp-3
        "
            >
              {title}
            </p>

            {/* Platform action */}
            {/* <div className="flex items-center gap-1.5 mt-2 text-white/50">
              {canEmbed ? (
                <>
                  <FiPlay size={10} fill="currentColor" />
                  <span className="text-[10px]">
                    Play here
                  </span>
                </>
              ) : (
                <>
                  <FiExternalLink size={10} />
                  <span className="text-[10px]">
                    View on {platform.label}
                  </span>
                </>
              )}
            </div> */}
          </div>

          {/* Hover border */}
          <div
            className="
        absolute
        inset-0
        rounded-2xl
        border
        border-transparent
        group-hover:border-white/20
        transition-colors
        duration-300
        pointer-events-none
      "
          />
        </div>
      </motion.div>


    </>
  );
};

export default ShortCard;