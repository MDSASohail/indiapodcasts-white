import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiPlay, FiClock, FiCalendar, FiHeadphones } from "react-icons/fi";
import { formatDate } from "@utils/helpers";
import { getCatColor, getCatLabel, resolveImageUrl, resolveDate } from "@components/home/FeaturedEpisodes";
import Avatar from "@components/ui/Avatar";

const EpisodeCard = ({ episode }) => {
  const catColor = getCatColor(episode.category);
  const catLabel = getCatLabel(episode.category);
  const thumbnail = resolveImageUrl(episode.thumbnail);
  const date = resolveDate(episode);

  const guestPhoto = episode.guest?.photo?.url
    || (typeof episode.guest?.photo === "string" ? episode.guest.photo : "")
    || episode.guestPhoto || "";

  const guestName = episode.guest?.name
    || (typeof episode.guest === "string" ? episode.guest : "")
    || "";

  const guestDesignation = episode.guest?.designation
    || episode.guestDesignation || "";

  return (
    <Link to={`/watch/${episode.slug || ""}?type=episode`}>
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3 }}
        className="bg-card border border-border rounded-2xl overflow-hidden group hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 h-full flex flex-col"
      >
        {/* Thumbnail */}
        <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
          <img
            src={thumbnail}
            alt={episode.title || ""}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={(e) => {
              e.target.src = `https://picsum.photos/seed/${episode._id || episode.id}/800/450`;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />

          {/* Play overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
            <div className="w-14 h-14 rounded-full bg-primary shadow-lg shadow-primary/40 flex items-center justify-center">
              <FiPlay size={22} className="text-dark ml-1" />
            </div>
          </div>

          {/* Category */}
          <div className="absolute top-3 left-3">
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
          </div>

          {/* Duration */}
          <div className="absolute bottom-3 right-3 bg-dark/80 backdrop-blur-sm rounded-full px-2.5 py-1 flex items-center gap-1.5">
            <FiClock size={11} className="text-primary" />
            <span className="text-white text-xs font-medium">
              {episode.duration || ""}
            </span>
          </div>

          {/* Audio badge */}
          <div className="absolute bottom-3 left-3 bg-dark/80 backdrop-blur-sm rounded-full px-2.5 py-1 flex items-center gap-1.5">
            <FiHeadphones size={11} className="text-primary" />
            <span className="text-white text-xs">Audio + Video</span>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 flex flex-col flex-1">
          <h3 className="text-white font-heading font-bold text-base mb-2 group-hover:text-primary transition-colors duration-200 line-clamp-2 leading-snug">
            {episode.title || ""}
          </h3>
          <p className="text-muted text-sm leading-relaxed mb-4 line-clamp-2 flex-1">
            {episode.description || ""}
          </p>

          {/* Tags */}
          {episode.tags && episode.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {episode.tags.slice(0, 3).map((tag, i) => (
                <span
                  key={i}
                  className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-muted border border-border"
                >
                  #{typeof tag === "string" ? tag : ""}
                </span>
              ))}
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-border/60">
            <div className="flex items-center gap-2">
              <Avatar src={guestPhoto} alt={guestName} size="sm" />
              <div>
                <p className="text-white text-xs font-semibold leading-tight">
                  {guestName}
                </p>
                <p className="text-muted text-xs">{guestDesignation}</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-muted text-xs">
              <FiCalendar size={11} />
              <span>{date ? formatDate(date) : ""}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default EpisodeCard;