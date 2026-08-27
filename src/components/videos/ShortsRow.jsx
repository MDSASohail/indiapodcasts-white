import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaYoutube, FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";
import { setCategory } from "@store/slices/shortsSlice";
import { CATEGORIES } from "@utils/constants";
import ShortCard from "./ShortCard";
import Spinner from "@components/ui/Spinner";
import ShortViewer from "./ShortViewer";

const categoryColorMap = {
  all: "#F5C518",
  "health-lifestyle": "#10B981",
  finance: "#F5C518",
  politics: "#EF4444",
  "art-entertainment": "#8B5CF6",
};

const PLATFORM_LEGEND = [
  { key: "youtube", label: "YouTube", color: "#FF0000", icon: <FaYoutube size={12} /> },
  { key: "instagram", label: "Instagram", color: "#E1306C", icon: <FaInstagram size={12} /> },
  { key: "facebook", label: "Facebook", color: "#1877F2", icon: <FaFacebook size={12} /> },
  { key: "twitter", label: "X (Twitter)", color: "#1DA1F2", icon: <FaTwitter size={12} /> },
];

const ShortsRow = () => {
  const dispatch = useDispatch();
  const { filtered, category, loading } = useSelector((state) => state.shorts);
  const scrollRef = useRef(null);
  const [selectedShort, setSelectedShort] = useState(null);

  // const scroll = (dir) => {
  //   if (scrollRef.current) {
  //     scrollRef.current.scrollBy({
  //       left: dir === "left" ? -400 : 400,
  //       behavior: "smooth",
  //     });
  //   }
  // };

  const currentIndex = selectedShort
    ? filtered.findIndex(
      (short) =>
        (short._id || short.id) ===
        (selectedShort._id || selectedShort.id)
    )
    : -1;

  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < filtered.length - 1;

  const goToPrevious = () => {
    if (!hasPrevious) return;

    setSelectedShort(filtered[currentIndex - 1]);
  };

  const goToNext = () => {
    if (!hasNext) return;

    setSelectedShort(filtered[currentIndex + 1]);
  };

  const scroll = (direction) => {
    if (!scrollRef.current) return;

    const container = scrollRef.current;
    const firstCard = container.querySelector("[data-short-card]");

    if (!firstCard) return;

    const cardWidth = firstCard.getBoundingClientRect().width;
    const gap = 16;

    container.scrollBy({
      left:
        direction === "left"
          ? -(cardWidth + gap)
          : cardWidth + gap,
      behavior: "smooth",
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="py-4">

      {/* ── Header ─────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-primary text-sm font-semibold uppercase tracking-widest block mb-2">
            Quick Bites
          </span>
          <h2 className="text-2xl md:text-3xl font-heading font-black text-white">
            Shorts & <span className="gradient-text">Reels</span>
          </h2>
          <p className="text-muted text-sm mt-1">
            Bite-sized content across all platforms
          </p>
        </div>

        {/* Scroll controls */}
        <div className="hidden sm:flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => scroll("left")}
            className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all"
          >
            <FiChevronLeft size={18} />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => scroll("right")}
            className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all"
          >
            <FiChevronRight size={18} />
          </motion.button>
        </div>
      </div>

      {/* ── Category Filter ─────────────────────────────── */}
      <div className="flex items-center gap-2 flex-wrap mb-5">
        {CATEGORIES.map((cat) => {
          const isActive = category === cat.id;
          const color = categoryColorMap[cat.id] || "#F5C518";
          return (
            <motion.button
              key={cat.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => dispatch(setCategory(cat.id))}
              className="px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200"
              style={
                isActive
                  ? { backgroundColor: color, color: "#0D0D0D" }
                  : {
                    backgroundColor: "rgba(255,255,255,0.05)",
                    color: "#9CA3AF",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }
              }
            >
              {cat.label}
            </motion.button>
          );
        })}
      </div>

      {/* ── Platform Legend ─────────────────────────────── */}
      <div className="flex items-center gap-4 flex-wrap mb-6">
        {PLATFORM_LEGEND.map((p) => (
          <div key={p.key} className="flex items-center gap-1.5">
            <span style={{ color: p.color }}>{p.icon}</span>
            <span className="text-muted text-xs">{p.label}</span>
          </div>
        ))}
        <span className="text-muted text-xs ml-1">
          · YouTube plays inline · Others open on platform
        </span>
      </div>

      {/* ── Shorts Scroll ───────────────────────────────── */}
      <AnimatePresence mode="wait">
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-20"
          >
            <p className="text-5xl mb-3">🎬</p>
            <p className="text-white font-semibold mb-1">No Shorts Found</p>
            <p className="text-muted text-sm">Try a different category</p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative"
          >
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-4 w-6 bg-gradient-to-r from-dark to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-4 w-6 bg-gradient-to-l from-dark to-transparent z-10 pointer-events-none" />

            {/* Scroll container */}
            <div
              ref={scrollRef}
              className="
    flex
    gap-4
    overflow-x-auto
    pb-5
    scroll-smooth
    snap-x
    snap-mandatory
    overscroll-x-contain
    [scrollbar-width:none]
    [&::-webkit-scrollbar]:hidden
  "
            >
              {filtered.map((short, i) => (
                <motion.div
                  key={short._id || short.id || i}
                  data-short-card
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: i * 0.04,
                  }}
                  className="
        shrink-0
        snap-start
        w-[185px]
        sm:w-[205px]
        md:w-[220px]
        lg:w-[230px]
      "
                >
                  <ShortCard short={short} onOpen={() => setSelectedShort(short)} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile swipe hint */}
      <p className="text-muted text-xs text-center mt-2 sm:hidden">
        ← Swipe to see more →
      </p>
      {selectedShort && (
        <ShortViewer
          short={selectedShort}
          onClose={() => setSelectedShort(null)}
          onPrevious={goToPrevious}
          onNext={goToNext}
          hasPrevious={hasPrevious}
          hasNext={hasNext}
        />
      )}
    </div>
  );
};

export default ShortsRow;