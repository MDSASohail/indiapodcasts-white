import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiHeadphones, FiYoutube } from "react-icons/fi";

const AudioVideoTabs = ({ spotifyUrl, spreakerUrl, youtubeUrl }) => {
  const [activeTab, setActiveTab] = useState("audio");

  const tabs = [
    { id: "audio", label: "Audio", icon: <FiHeadphones size={16} /> },
    ...(youtubeUrl
      ? [{ id: "video", label: "Video", icon: <FiYoutube size={16} /> }]
      : []),
  ];

  return (
    <div className="w-full">
      {/* Tab Buttons */}
      <div className="flex gap-2 mb-5">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
              activeTab === tab.id
                ? "bg-primary text-dark"
                : "bg-card border border-border text-muted hover:text-white"
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === "audio" && (
          <motion.div
            key="audio"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-4"
          >
            {/* Spotify */}
            {spotifyUrl && (
              <div className="bg-card border border-border rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-full bg-[#1DB954] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">S</span>
                  </div>
                  <span className="text-white text-sm font-semibold">
                    Spotify
                  </span>
                </div>
                <iframe
                  src={spotifyUrl.replace(
                    "open.spotify.com/episode",
                    "open.spotify.com/embed/episode"
                  )}
                  width="100%"
                  height="152"
                  frameBorder="0"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="rounded-xl"
                />
              </div>
            )}

            {/* Spreaker */}
            {spreakerUrl && (
              <div className="bg-card border border-border rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-full bg-[#F5A623] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">S</span>
                  </div>
                  <span className="text-white text-sm font-semibold">
                    Spreaker
                  </span>
                </div>
                <iframe
                  src={`https://widget.spreaker.com/player?episode_url=${spreakerUrl}&theme=dark&playlist=false&playlist-continuous=false&autoplay=false&live-autoplay=false&chapters-image=true&episode_image_position=right&hide-logo=false&hide-likes=false&hide-comments=false&hide-sharing=false`}
                  width="100%"
                  height="200px"
                  frameBorder="0"
                  className="rounded-xl"
                />
              </div>
            )}
          </motion.div>
        )}

        {activeTab === "video" && youtubeUrl && (
          <motion.div
            key="video"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="bg-card border border-border rounded-2xl overflow-hidden"
          >
            <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
              <iframe
                src={youtubeUrl}
                title="Episode Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AudioVideoTabs;