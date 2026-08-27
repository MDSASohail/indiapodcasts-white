import { motion } from "framer-motion";
import { FiPlay, FiCalendar, FiEye } from "react-icons/fi";
import { formatDate } from "@utils/helpers";
import {
  getCatColor,
  getCatLabel,
  resolveDate,
} from "@components/home/FeaturedEpisodes";

const VideoCard = ({ video, onSelect, isSelected = false }) => {
  const catColor = getCatColor(video.category);
  const catLabel = getCatLabel(video.category);
  const date = resolveDate(video);

  const youtubeId = video.youtubeId || "";

  const thumbnail =
    video.thumbnail?.url ||
    (typeof video.thumbnail === "string" ? video.thumbnail : "") ||
    (youtubeId
      ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`
      : "");

  const views =
    typeof video.views === "string"
      ? video.views
      : typeof video.views === "number"
      ? `${video.views}`
      : "0";

  const handleClick = () => {
    if (onSelect) {
      onSelect(video);
    }
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.3 }}
      className={`text-left w-full bg-card border rounded-2xl overflow-hidden group transition-all duration-300 h-full flex flex-col ${
        isSelected
          ? "border-primary shadow-2xl shadow-primary/10"
          : "border-border hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10"
      }`}
    >
      {/* Thumbnail */}
      <div
        className="relative overflow-hidden w-full"
        style={{ aspectRatio: "16/9" }}
      >
        <img
          src={thumbnail}
          alt={video.title || ""}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            if (video._id || video.id) {
              e.currentTarget.src = `https://picsum.photos/seed/${
                video._id || video.id
              }/800/450`;
            }
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />

        {/* Play Button */}
        <div
          className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
            isSelected
              ? "opacity-100"
              : "opacity-0 group-hover:opacity-100"
          }`}
        >
          <div
            className={`w-16 h-16 rounded-full flex items-center justify-center ${
              isSelected
                ? "bg-primary shadow-xl shadow-primary/40"
                : "bg-primary shadow-xl shadow-primary/40"
            }`}
          >
            <FiPlay size={26} className="text-dark ml-1" />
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

        {/* YouTube Badge */}
        <div className="absolute bottom-3 right-3 bg-red-600 rounded-full px-2.5 py-1 flex items-center gap-1.5">
          <FiPlay size={10} className="text-white" />
          <span className="text-white text-xs font-medium">
            YouTube
          </span>
        </div>

        {/* Selected Badge */}
        {isSelected && (
          <div className="absolute bottom-3 left-3 bg-primary text-dark rounded-full px-3 py-1">
            <span className="text-xs font-bold">
              Now Playing
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-white font-heading font-bold text-base mb-2 group-hover:text-primary transition-colors duration-200 line-clamp-2 leading-snug">
          {video.title || ""}
        </h3>

        <p className="text-muted text-sm leading-relaxed mb-4 line-clamp-2 flex-1">
          {video.description || ""}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-border/60">
          <div className="flex items-center gap-1.5 text-muted text-xs">
            <FiEye size={11} />
            <span>{views} views</span>
          </div>

          <div className="flex items-center gap-1.5 text-muted text-xs">
            <FiCalendar size={11} />
            <span>
              {date ? formatDate(date) : ""}
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
};

export default VideoCard;