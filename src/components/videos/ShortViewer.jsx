import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiChevronLeft,
  FiChevronRight,
  FiX,
  FiExternalLink,
} from "react-icons/fi";

const ShortViewer = ({
  short,
  onClose,
  onPrevious,
  onNext,
  hasPrevious,
  hasNext,
}) => {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowLeft" && hasPrevious) {
        onPrevious();
      }

      if (event.key === "ArrowRight" && hasNext) {
        onNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    onClose,
    onPrevious,
    onNext,
    hasPrevious,
    hasNext,
  ]);

  if (!short) return null;

  const embedId = short.embedId;

  const isYoutube =
    short.platform === "youtube" && embedId;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="
          fixed
          inset-0
          z-[100]
          bg-black/95
          backdrop-blur-md
          flex
          items-center
          justify-center
          p-4
        "
        onClick={onClose}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="
            absolute
            top-5
            right-5
            z-30
            w-11
            h-11
            rounded-full
            bg-white/10
            border
            border-white/10
            text-white
            flex
            items-center
            justify-center
            hover:bg-white/20
            transition
          "
        >
          <FiX size={20} />
        </button>

        {/* Previous */}
        {hasPrevious && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPrevious();
            }}
            className="
              hidden
              sm:flex
              absolute
              left-5
              md:left-10
              z-30
              w-12
              h-12
              rounded-full
              bg-white/10
              border
              border-white/10
              text-white
              items-center
              justify-center
              hover:bg-white/20
              transition
            "
          >
            <FiChevronLeft size={24} />
          </button>
        )}

        {/* Next */}
        {hasNext && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="
              hidden
              sm:flex
              absolute
              right-5
              md:right-10
              z-30
              w-12
              h-12
              rounded-full
              bg-white/10
              border
              border-white/10
              text-white
              items-center
              justify-center
              hover:bg-white/20
              transition
            "
          >
            <FiChevronRight size={24} />
          </button>
        )}

        {/* Video */}
        <motion.div
          key={short._id || short.id}
          initial={{
            opacity: 0,
            scale: 0.96,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{ duration: 0.2 }}
          className="
            relative
            w-[min(400px,90vw)]
            h-[min(710px,90vh)]
            rounded-3xl
            overflow-hidden
            bg-[#111]
            border
            border-white/10
            shadow-2xl
          "
          onClick={(e) => e.stopPropagation()}
        >
          {isYoutube ? (
            <iframe
              key={embedId}
              src={`https://www.youtube.com/embed/${embedId}?autoplay=1&rel=0&modestbranding=1`}
              title={short.title}
              frameBorder="0"
              allow="
                accelerometer;
                autoplay;
                clipboard-write;
                encrypted-media;
                gyroscope;
                picture-in-picture;
                web-share
              "
              allowFullScreen
              className="w-full h-full"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
              <FiExternalLink
                size={40}
                className="text-white/50 mb-4"
              />

              <h3 className="text-white font-bold mb-2">
                View on {short.platform}
              </h3>

              <p className="text-white/50 text-sm mb-6">
                This content is hosted on another platform.
              </p>

              <a
                href={short.url}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  px-5
                  py-2.5
                  rounded-full
                  bg-primary
                  text-black
                  text-sm
                  font-bold
                "
              >
                Open Platform
              </a>
            </div>
          )}

          {/* Bottom title */}
          <div
            className="
              absolute
              bottom-0
              left-0
              right-0
              p-5
              pt-16
              bg-gradient-to-t
              from-black
              to-transparent
              pointer-events-none
            "
          >
            <p className="text-white text-sm font-bold line-clamp-2">
              {short.title}
            </p>
          </div>
        </motion.div>

        {/* Mobile navigation */}
        <div className="sm:hidden absolute bottom-5 left-0 right-0 flex justify-center gap-3">
          {hasPrevious && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onPrevious();
              }}
              className="
                w-12
                h-12
                rounded-full
                bg-white/10
                border
                border-white/10
                text-white
                flex
                items-center
                justify-center
              "
            >
              <FiChevronLeft size={22} />
            </button>
          )}

          {hasNext && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              className="
                w-12
                h-12
                rounded-full
                bg-white/10
                border
                border-white/10
                text-white
                flex
                items-center
                justify-center
              "
            >
              <FiChevronRight size={22} />
            </button>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ShortViewer;