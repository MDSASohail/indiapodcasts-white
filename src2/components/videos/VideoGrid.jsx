import { motion, AnimatePresence } from "framer-motion";
import VideoCard from "./VideoCard";
import { SkeletonGrid } from "@components/ui/SkeletonCard";

const VideoGrid = ({ videos, loading = false }) => {
  if (loading) return <SkeletonGrid count={6} />;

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

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={videos.map((v) => v.id).join("-")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
      >
        {videos.map((video, i) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
          >
            <VideoCard video={video} />
          </motion.div>
        ))}
      </motion.div>
    </AnimatePresence>
  );
};

export default VideoGrid;