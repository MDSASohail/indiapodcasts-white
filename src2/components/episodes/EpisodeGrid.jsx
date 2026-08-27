import { motion, AnimatePresence } from "framer-motion";
import EpisodeCard from "./EpisodeCard";
import { SkeletonGrid } from "@components/ui/SkeletonCard";

const EpisodeGrid = ({ episodes, loading = false }) => {
  if (loading) return <SkeletonGrid count={6} />;

  if (!episodes || episodes.length === 0) {
    return (
      <div className="text-center py-24">
        <p className="text-5xl mb-4">🎙️</p>
        <p className="text-white font-heading font-bold text-xl mb-2">
          No Episodes Found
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
        key={episodes.map((e) => e.id).join("-")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
      >
        {episodes.map((episode, i) => (
          <motion.div
            key={episode.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
          >
            <EpisodeCard episode={episode} />
          </motion.div>
        ))}
      </motion.div>
    </AnimatePresence>
  );
};

export default EpisodeGrid;