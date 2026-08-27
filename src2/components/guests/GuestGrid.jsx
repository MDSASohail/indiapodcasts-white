import { motion, AnimatePresence } from "framer-motion";
import GuestCard from "./GuestCard";
import Spinner from "@components/ui/Spinner";

const GuestGrid = ({ guests, loading = false }) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center py-24">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!guests || guests.length === 0) {
    return (
      <div className="text-center py-24">
        <p className="text-5xl mb-4">🎙️</p>
        <p className="text-white font-heading font-bold text-xl mb-2">
          No Guests Found
        </p>
        <p className="text-muted text-sm">Try a different category.</p>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={guests.map((g) => g.id).join("-")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
      >
        {guests.map((guest, i) => (
          <motion.div
            key={guest.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
          >
            <GuestCard guest={guest} />
          </motion.div>
        ))}
      </motion.div>
    </AnimatePresence>
  );
};

export default GuestGrid;