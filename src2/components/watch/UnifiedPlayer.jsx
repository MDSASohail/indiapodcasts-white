import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiPlay,
  FiPause,
  FiVolume2,
  FiVolumeX,
  FiHeadphones,
  FiVideo,
  FiRotateCcw,
  FiRotateCw,
  FiAlertCircle,
} from "react-icons/fi";

// ── Format time ───────────────────────────────────────────────
const formatTime = (seconds) => {
  if (!seconds || isNaN(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
};

// ── Load YouTube API ──────────────────────────────────────────
const loadYouTubeAPI = () => {
  return new Promise((resolve) => {
    if (window.YT?.Player) {
      resolve(window.YT);
      return;
    }
    const existing = document.querySelector(
      'script[src*="youtube.com/iframe_api"]'
    );
    if (!existing) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);
    }
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve(window.YT);
    };
  });
};

// ── Audio Controls UI ─────────────────────────────────────────
const AudioControls = ({
  player,
  thumbnail,
  title,
  guest,
  onSwitchToVideo,
  hasVideo,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const progressRef = useRef(null);
  const intervalRef = useRef(null);
  const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (!player) return;
      try {
        setCurrentTime(player.getCurrentTime?.() || 0);
        setDuration(player.getDuration?.() || 0);
        const state = player.getPlayerState?.();
        setIsPlaying(state === 1);
      } catch (e) {}
    }, 300);
    return () => clearInterval(intervalRef.current);
  }, [player]);

  const togglePlay = () => {
    if (!player) return;
    try {
      isPlaying ? player.pauseVideo?.() : player.playVideo?.();
    } catch (e) {}
  };

  const seek = (delta) => {
    if (!player) return;
    try {
      const t = Math.max(0, Math.min(currentTime + delta, duration));
      player.seekTo?.(t, true);
      setCurrentTime(t);
    } catch (e) {}
  };

  const handleProgressClick = (e) => {
    if (!player || !progressRef.current || !duration) return;
    const rect = progressRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min((e.clientX - rect.left) / rect.width, 1));
    const t = ratio * duration;
    player.seekTo?.(t, true);
    setCurrentTime(t);
  };

  const handleVolumeChange = (e) => {
    const val = parseInt(e.target.value);
    setVolume(val);
    setIsMuted(val === 0);
    try {
      player?.setVolume?.(val);
      val === 0 ? player?.mute?.() : player?.unMute?.();
    } catch (e) {}
  };

  const toggleMute = () => {
    try {
      if (isMuted) {
        player?.unMute?.();
        player?.setVolume?.(volume || 80);
        setIsMuted(false);
      } else {
        player?.mute?.();
        setIsMuted(true);
      }
    } catch (e) {}
  };

  const cycleSpeed = () => {
    const idx = speeds.indexOf(playbackRate);
    const next = speeds[(idx + 1) % speeds.length];
    try { player?.setPlaybackRate?.(next); } catch (e) {}
    setPlaybackRate(next);
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="relative overflow-hidden">
      {/* Blurred bg */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 blur-2xl scale-110"
        style={{ backgroundImage: `url(${thumbnail})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-dark/70 to-dark/95" />

      <div className="relative z-10 flex flex-col items-center py-8 px-6">

        {/* Spinning Record */}
        <div className="relative mb-6">
          <div
            className="absolute inset-0 rounded-full blur-2xl transition-all duration-700"
            style={{
              background: isPlaying
                ? "radial-gradient(circle, rgba(245,197,24,0.25) 0%, transparent 70%)"
                : "transparent",
              transform: "scale(1.5)",
            }}
          />
          <motion.div
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{
              duration: 6,
              repeat: isPlaying ? Infinity : 0,
              ease: "linear",
            }}
            className="relative w-36 h-36 rounded-full overflow-hidden shadow-2xl"
            style={{
              border: isPlaying ? "3px solid #F5C518" : "3px solid #2A2A2A",
              boxShadow: isPlaying ? "0 0 40px rgba(245,197,24,0.25)" : "none",
              transition: "border 0.5s, box-shadow 0.5s",
            }}
          >
            <img
              src={thumbnail}
              alt={title}
              className="w-full h-full object-cover"
            />
          </motion.div>
          {/* Center hole */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-2 border-dark z-10"
            style={{ backgroundColor: isPlaying ? "#F5C518" : "#1A1A1A" }}
          />
        </div>

        {/* Title */}
        <div className="text-center mb-6 px-2">
          <h3 className="text-white font-heading font-bold text-sm leading-snug line-clamp-2 mb-1">
            {title}
          </h3>
          {guest && <p className="text-muted text-xs mb-1">with {guest}</p>}
          {isPlaying ? (
            <p className="text-primary text-xs font-semibold flex items-center justify-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Now Playing
            </p>
          ) : (
            <p className="text-muted text-xs">
              {player ? "Paused" : "Loading..."}
            </p>
          )}
        </div>

        {/* Progress */}
        <div className="w-full mb-2">
          <div
            ref={progressRef}
            className="relative h-1.5 bg-border/60 rounded-full cursor-pointer group mb-1.5"
            onClick={handleProgressClick}
          >
            <div className="absolute inset-0 rounded-full bg-white/5" />
            <div
              className="absolute top-0 left-0 h-full bg-primary rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full shadow-lg shadow-primary/40 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-1/2"
              style={{ left: `${Math.max(0, Math.min(progress, 100))}%` }}
            />
          </div>
          <div className="flex justify-between text-muted text-xs">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-7 my-4">
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => seek(-10)}
            className="flex flex-col items-center gap-0.5 text-muted hover:text-white transition-colors"
          >
            <FiRotateCcw size={22} />
            <span className="text-xs font-medium">10</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.93 }}
            onClick={togglePlay}
            className="w-16 h-16 rounded-full flex items-center justify-center shadow-xl"
            style={{
              background: "linear-gradient(135deg, #F5C518, #E6B800)",
              boxShadow: "0 8px 25px rgba(245,197,24,0.35)",
            }}
          >
            {isPlaying
              ? <FiPause size={26} className="text-dark" />
              : <FiPlay size={26} className="text-dark ml-1" />
            }
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => seek(30)}
            className="flex flex-col items-center gap-0.5 text-muted hover:text-white transition-colors"
          >
            <FiRotateCw size={22} />
            <span className="text-xs font-medium">30</span>
          </motion.button>
        </div>

        {/* Volume + Speed */}
        <div className="flex items-center justify-between w-full mt-1 mb-2">
          <div className="flex items-center gap-2">
            <button
              onClick={toggleMute}
              className="text-muted hover:text-white transition-colors"
            >
              {isMuted || volume === 0
                ? <FiVolumeX size={16} />
                : <FiVolume2 size={16} />
              }
            </button>
            <input
              type="range"
              min="0"
              max="100"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="w-20 h-1 cursor-pointer accent-primary"
            />
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={cycleSpeed}
            className="text-xs font-bold px-3 py-1.5 rounded-full border border-border text-muted hover:text-primary hover:border-primary transition-all"
          >
            {playbackRate}x
          </motion.button>
        </div>

        {/* Switch to Video */}
        {/* <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={onSwitchToVideo}
          disabled={!hasVideo}
          className={`mt-3 flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs w-full justify-center transition-all ${
            hasVideo
              ? "border-border text-muted hover:text-primary hover:border-primary"
              : "border-border/30 text-muted/30 cursor-not-allowed"
          }`}
        >
          <FiVideo size={14} />
          {hasVideo ? "Switch to Video Mode" : "Video not available"}
        </motion.button> */}
      </div>
    </div>
  );
};

// ── No Video Message ──────────────────────────────────────────
const NoVideoMessage = ({ onBack }) => (
  <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
    <div className="w-16 h-16 rounded-full bg-border/30 flex items-center justify-center mb-4">
      <FiAlertCircle size={28} className="text-muted" />
    </div>
    <h3 className="text-white font-bold text-base mb-2">Video Not Available</h3>
    <p className="text-muted text-sm leading-relaxed mb-6 max-w-xs">
      The video for this episode is not available yet.
      You can still listen to the audio version.
    </p>
    <button
      onClick={onBack}
      className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/40 text-primary text-sm font-semibold hover:bg-primary hover:text-dark transition-all"
    >
      <FiHeadphones size={15} />
      Listen to Audio
    </button>
  </div>
);

// ── Main Component ────────────────────────────────────────────
const UnifiedPlayer = ({ episode, thumbnail }) => {
  const [mode, setMode] = useState("audio");
  const [player, setPlayer] = useState(null);
  const [playerReady, setPlayerReady] = useState(false);
  const playerInstanceRef = useRef(null);
  const audioContainerRef = useRef(null);
  const videoContainerRef = useRef(null);
  const savedTimeRef = useRef(0);
  const isInitialized = useRef(false);

  const youtubeId = episode.youtubeId || (() => {
    const url = episode.youtubeUrl || "";
    const patterns = [
      /embed\/([^#&?]{11})/,
      /[?&]v=([^#&?]{11})/,
      /youtu\.be\/([^#&?]{11})/,
    ];
    for (const p of patterns) {
      const m = url.match(p);
      if (m) return m[1];
    }
    return "";
  })();

  const hasVideo = Boolean(youtubeId);

  const guestName =
    episode.guest?.name ||
    (typeof episode.guest === "string" ? episode.guest : "") || "";

  // Initialize player in audio container
  useEffect(() => {
    if (!youtubeId || isInitialized.current) return;

    const init = async () => {
      const YT = await loadYouTubeAPI();
      if (!audioContainerRef.current || isInitialized.current) return;

      isInitialized.current = true;

      playerInstanceRef.current = new YT.Player(audioContainerRef.current, {
        videoId: youtubeId,
        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          iv_load_policy: 3,
          modestbranding: 1,
          rel: 0,
          showinfo: 0,
          playsinline: 1,
          enablejsapi: 1,
        },
        events: {
          onReady: (e) => {
            setPlayer(e.target);
            setPlayerReady(true);
            // Auto play on ready
            try {
              e.target.setVolume(80);
              e.target.playVideo();
            } catch (err) {}
          },
        },
      });
    };

    init();

    return () => {
      isInitialized.current = false;
      setPlayerReady(false);
      setPlayer(null);
      if (playerInstanceRef.current) {
        try { playerInstanceRef.current.destroy(); } catch (e) {}
        playerInstanceRef.current = null;
      }
    };
  }, [youtubeId]);

  // Switch to video - save time, destroy audio player,
  // create new player in video container from saved time
  const handleSwitchToVideo = async () => {
    if (!hasVideo) return;

    // Save current time
    try {
      savedTimeRef.current = playerInstanceRef.current?.getCurrentTime?.() || 0;
    } catch (e) {}

    // Pause & destroy audio player
    try { playerInstanceRef.current?.pauseVideo?.(); } catch (e) {}

    setMode("video");
    setPlayerReady(false);
    setPlayer(null);

    // Small delay for DOM to update
    await new Promise((r) => setTimeout(r, 100));

    if (!videoContainerRef.current) return;

    const YT = await loadYouTubeAPI();

    // Destroy old player completely
    if (playerInstanceRef.current) {
      try { playerInstanceRef.current.destroy(); } catch (e) {}
      playerInstanceRef.current = null;
    }

    isInitialized.current = false;

    // Create fresh player in video container
    playerInstanceRef.current = new YT.Player(videoContainerRef.current, {
      videoId: youtubeId,
      playerVars: {
        autoplay: 1,
        controls: 1,
        iv_load_policy: 3,
        modestbranding: 1,
        rel: 0,
        showinfo: 0,
        playsinline: 1,
        enablejsapi: 1,
        start: Math.floor(savedTimeRef.current),
      },
      events: {
        onReady: (e) => {
          setPlayer(e.target);
          setPlayerReady(true);
          try {
            // Seek to exact saved time and play
            e.target.seekTo(savedTimeRef.current, true);
            e.target.playVideo();
          } catch (err) {}
        },
      },
    });
  };

  // Switch to audio - save time, destroy video player,
  // create new player in audio container from saved time
  const handleSwitchToAudio = async () => {
    // Save current time
    try {
      savedTimeRef.current = playerInstanceRef.current?.getCurrentTime?.() || 0;
    } catch (e) {}

    // Destroy video player
    if (playerInstanceRef.current) {
      try { playerInstanceRef.current.destroy(); } catch (e) {}
      playerInstanceRef.current = null;
    }

    setMode("audio");
    setPlayerReady(false);
    setPlayer(null);

    // Small delay for DOM to update
    await new Promise((r) => setTimeout(r, 100));

    if (!audioContainerRef.current) return;

    const YT = await loadYouTubeAPI();

    isInitialized.current = false;

    // Create fresh player in audio container
    playerInstanceRef.current = new YT.Player(audioContainerRef.current, {
      videoId: youtubeId,
      playerVars: {
        autoplay: 1,
        controls: 0,
        disablekb: 1,
        iv_load_policy: 3,
        modestbranding: 1,
        rel: 0,
        showinfo: 0,
        playsinline: 1,
        enablejsapi: 1,
        start: Math.floor(savedTimeRef.current),
      },
      events: {
        onReady: (e) => {
          setPlayer(e.target);
          setPlayerReady(true);
          try {
            e.target.seekTo(savedTimeRef.current, true);
            e.target.playVideo();
          } catch (err) {}
        },
      },
    });
  };

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden mb-8">

      {/* Mode Toggle */}
      {/* <div className="flex border-b border-border">
        <button
          onClick={() => mode === "video" ? handleSwitchToAudio() : null}
          className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-semibold transition-all duration-200 ${
            mode === "audio"
              ? "bg-primary/10 text-primary border-b-2 border-primary"
              : "text-muted hover:text-white"
          }`}
        >
          <FiHeadphones size={16} />
          Audio Mode
        </button>
        <button
          onClick={() => mode === "audio" ? handleSwitchToVideo() : null}
          className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-semibold transition-all duration-200 ${
            mode === "video"
              ? "bg-primary/10 text-primary border-b-2 border-primary"
              : "text-muted hover:text-white"
          } ${!hasVideo ? "opacity-40 cursor-not-allowed" : ""}`}
        >
          <FiVideo size={16} />
          Video Mode
          {!hasVideo && (
            <span className="text-xs bg-border px-2 py-0.5 rounded-full">N/A</span>
          )}
        </button>
      </div> */}

      {/* Audio Mode */}
      {mode === "audio" && (
        <div>
          {/* Hidden YouTube container - always in DOM while audio mode */}
          <div style={{ width: 0, height: 0, overflow: "hidden", position: "absolute" }}>
            <div ref={audioContainerRef} />
          </div>

          {/* Audio UI */}
          <AnimatePresence mode="wait">
            <motion.div
              key="audio-ui"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {playerReady ? (
                <AudioControls
                  player={player}
                  thumbnail={thumbnail}
                  title={episode.title || ""}
                  guest={guestName}
                  onSwitchToVideo={handleSwitchToVideo}
                  hasVideo={hasVideo}
                />
              ) : (
                <div className="relative overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-20 blur-2xl scale-110"
                    style={{ backgroundImage: `url(${thumbnail})` }}
                  />
                  <div className="absolute inset-0 bg-dark/90" />
                  <div className="relative z-10 flex flex-col items-center py-20 gap-4">
                    <div className="w-14 h-14 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                    <p className="text-muted text-sm">Loading audio player...</p>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* Video Mode */}
      {mode === "video" && (
        <AnimatePresence mode="wait">
          <motion.div
            key="video-ui"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {hasVideo ? (
              <div>
                {/* Loading state */}
                {!playerReady && (
                  <div
                    className="flex flex-col items-center justify-center gap-4 bg-darker"
                    style={{ aspectRatio: "16/9" }}
                  >
                    <div className="w-14 h-14 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                    <p className="text-muted text-sm">Loading video...</p>
                  </div>
                )}

                {/* Video container */}
                <div
                  className="relative w-full"
                  style={{
                    paddingBottom: playerReady ? "56.25%" : "0",
                    display: playerReady ? "block" : "none",
                  }}
                >
                  <div
                    ref={videoContainerRef}
                    className="absolute inset-0 w-full h-full"
                  />
                </div>

                {/* Hidden placeholder when loading */}
                {!playerReady && (
                  <div
                    ref={videoContainerRef}
                    style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
                  />
                )}

                {/* Switch to audio */}
                {playerReady && (
                  <div className="px-4 py-2.5 border-t border-border flex justify-center">
                    <button
                      onClick={handleSwitchToAudio}
                      className="flex items-center gap-1.5 text-muted text-xs hover:text-primary transition-colors"
                    >
                      <FiHeadphones size={12} />
                      Switch to Audio Only Mode
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <NoVideoMessage onBack={handleSwitchToAudio} />
            )}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
};

export default UnifiedPlayer;