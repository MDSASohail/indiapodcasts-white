import { motion } from "framer-motion";
import { CATEGORIES, FILTER_OPTIONS } from "@utils/constants";
import { getCategoryColor } from "@utils/helpers";

const EpisodeFilter = ({ category, sortBy, onCategoryChange, onSortChange }) => {
  
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-10">

      {/* Category Tabs */}
      <div className="flex items-center gap-2 flex-wrap">
        {CATEGORIES.map((cat) => (
          <motion.button
            key={cat.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => onCategoryChange(cat.id)}
            className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
            style={
              category === cat.id
                ? {
                    backgroundColor:
                      cat.id === "all"
                        ? "#F5C518"
                        : `${getCategoryColor(cat.id)}`,
                    color: "#0D0D0D",
                  }
                : {
                    backgroundColor: "rgba(255,255,255,0.05)",
                    color: "#9CA3AF",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }
            }
          >
            {cat.label}
          </motion.button>
        ))}
      </div>

      {/* Sort Dropdown */}
      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className="bg-card border border-border rounded-full px-4 py-2 text-white text-sm focus:outline-none focus:border-primary cursor-pointer"
      >
        {FILTER_OPTIONS.map((opt) => (
          <option key={opt.id} value={opt.id}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default EpisodeFilter;