import { motion, AnimatePresence } from "framer-motion";
import VideoCard from "./VideoCard";
import { SkeletonGrid } from "@components/ui/SkeletonCard";

const VideoGrid = ({
  videos,
  loading = false,
  onSelect,
  selectedVideo = null,
}) => {
  if (loading) {
    return <SkeletonGrid count={6} />;
  }

  if (!videos || videos.length === 0) {
    return (
      <div className="text-center py-24">
        <p className="text-5xl mb-4">🎬</p>

        <p className="text-white font-heading font-bold text-xl mb-2">
          No Videos Found
        </p>

        <p className="text-muted text-sm">
          Try changing the category or filter.
        </p>
      </div>
    );
  }

  const selectedId =
    selectedVideo?._id ||
    selectedVideo?.id;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={videos.map((v) => v._id || v.id).join("-")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
      >
        {videos.map((video, i) => {
          const videoId =
            video._id ||
            video.id;

          return (
            <motion.div
              key={videoId}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.4,
                delay: i * 0.08,
              }}
            >
              <VideoCard
                video={video}
                onSelect={onSelect}
                isSelected={selectedId === videoId}
              />
            </motion.div>
          );
        })}
      </motion.div>
    </AnimatePresence>
  );
};

export default VideoGrid;