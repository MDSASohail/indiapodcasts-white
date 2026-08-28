import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FiPlay,
  FiPause,
  FiVolume2,
  FiVolumeX,
  FiSettings,
  FiSkipBack,
  FiSkipForward,
  FiHeadphones,
  FiVideo,
} from "react-icons/fi";
import YouTube from "react-youtube";

const AudioYouTubePlayer = ({
  video,
  onNext,
  onPrevious,

  /*
   * IMPORTANT:
   *
   * mode is now controlled by VideoWatchLayout.
   *
   * This prevents the mode from resetting
   * when another video is selected.
   */
  mode = "audio",
  onModeChange,

  autoplay = true,
}) => {
  const playerRef = useRef(null);

  const [isReady, setIsReady] =
    useState(false);

  const [isPlaying, setIsPlaying] =
    useState(false);

  const [currentTime, setCurrentTime] =
    useState(0);

  const [duration, setDuration] =
    useState(0);

  const [volume, setVolume] =
    useState(80);

  const [isMuted, setIsMuted] =
    useState(false);

  const [playbackRate, setPlaybackRate] =
    useState(1);

  /*
   * ---------------------------------------------------------
   * YOUTUBE ID
   * ---------------------------------------------------------
   */

  const youtubeId =
    getYouTubeId(video);

  /*
   * ---------------------------------------------------------
   * THUMBNAIL
   * ---------------------------------------------------------
   */

  const thumbnail =
    video?.thumbnail?.url ||

    (typeof video?.thumbnail ===
    "string"
      ? video.thumbnail
      : "") ||

    (youtubeId
      ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`
      : "");

  /*
   * ---------------------------------------------------------
   * RESET VIDEO-SPECIFIC STATE
   *
   * IMPORTANT:
   *
   * DO NOT reset `mode`.
   * The mode belongs to the parent.
   * ---------------------------------------------------------
   */

  useEffect(() => {
    setIsReady(false);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
  }, [youtubeId]);

  /*
   * ---------------------------------------------------------
   * PLAYER READY
   * ---------------------------------------------------------
   */

  const handleReady = (
    event
  ) => {
    const player =
      event.target;

    playerRef.current =
      player;

    setIsReady(true);

    try {
      /*
       * Restore volume.
       */
      if (isMuted) {
        player.mute();
      } else {
        player.setVolume(
          volume
        );
      }

      /*
       * Restore playback speed.
       */
      if (
        playbackRate !== 1
      ) {
        player.setPlaybackRate(
          playbackRate
        );
      }

      /*
       * Get duration.
       */
      const total =
        player.getDuration();

      if (
        total &&
        total > 0
      ) {
        setDuration(total);
      }

      /*
       * Start playback.
       *
       * This works in both modes.
       */
      if (autoplay) {
        player.playVideo();
      }

    } catch {
      // Ignore YouTube API errors.
    }
  };

  /*
   * ---------------------------------------------------------
   * PLAYER STATE
   * ---------------------------------------------------------
   */

  const handleStateChange = (
    event
  ) => {
    const state =
      event.data;

    /*
     * PLAYING
     */
    if (state === 1) {
      setIsPlaying(true);
    }

    /*
     * PAUSED
     */
    if (state === 2) {
      setIsPlaying(false);
    }

    /*
     * ENDED
     */
    if (state === 0) {
      setIsPlaying(false);

      /*
       * Parent changes the current video.
       *
       * IMPORTANT:
       * playerMode is untouched.
       */
      if (onNext) {
        onNext();
      }
    }

    /*
     * BUFFERING / PLAYING
     */
    if (
      state === 1 ||
      state === 3
    ) {
      try {
        const total =
          playerRef.current?.getDuration();

        if (
          total &&
          total > 0
        ) {
          setDuration(total);
        }
      } catch {
        // Ignore.
      }
    }
  };

  /*
   * ---------------------------------------------------------
   * PROGRESS
   * ---------------------------------------------------------
   */

  useEffect(() => {
    if (!isReady) return;

    const interval =
      setInterval(() => {
        if (
          !playerRef.current
        ) {
          return;
        }

        try {
          const current =
            playerRef.current.getCurrentTime();

          const total =
            playerRef.current.getDuration();

          if (
            typeof current ===
            "number"
          ) {
            setCurrentTime(
              current
            );
          }

          if (
            typeof total ===
              "number" &&
            total > 0
          ) {
            setDuration(
              total
            );
          }

        } catch {
          // Ignore.
        }
      }, 500);

    return () =>
      clearInterval(
        interval
      );
  }, [isReady]);

  /*
   * ---------------------------------------------------------
   * PLAY / PAUSE
   * ---------------------------------------------------------
   */

  const togglePlay = () => {
    if (
      !playerRef.current
    ) {
      return;
    }

    try {
      if (isPlaying) {
        playerRef.current.pauseVideo();
      } else {
        playerRef.current.playVideo();
      }
    } catch {
      // Ignore.
    }
  };

  /*
   * ---------------------------------------------------------
   * SEEK
   * ---------------------------------------------------------
   */

  const handleSeek = (
    event
  ) => {
    const value =
      Number(
        event.target.value
      );

    setCurrentTime(
      value
    );

    if (
      !playerRef.current
    ) {
      return;
    }

    try {
      playerRef.current.seekTo(
        value,
        true
      );
    } catch {
      // Ignore.
    }
  };

  /*
   * ---------------------------------------------------------
   * VOLUME
   * ---------------------------------------------------------
   */

  const handleVolumeChange = (
    event
  ) => {
    const value =
      Number(
        event.target.value
      );

    setVolume(value);

    if (
      !playerRef.current
    ) {
      return;
    }

    try {
      playerRef.current.setVolume(
        value
      );

      if (
        value === 0
      ) {
        playerRef.current.mute();
        setIsMuted(true);
      } else {
        playerRef.current.unMute();
        setIsMuted(false);
      }
    } catch {
      // Ignore.
    }
  };

  /*
   * ---------------------------------------------------------
   * MUTE
   * ---------------------------------------------------------
   */

  const toggleMute = () => {
    if (
      !playerRef.current
    ) {
      return;
    }

    try {
      if (isMuted) {
        playerRef.current.unMute();

        playerRef.current.setVolume(
          volume || 80
        );

        setIsMuted(false);
      } else {
        playerRef.current.mute();

        setIsMuted(true);
      }
    } catch {
      // Ignore.
    }
  };

  /*
   * ---------------------------------------------------------
   * PLAYBACK SPEED
   * ---------------------------------------------------------
   */

  const handlePlaybackRate = (
    event
  ) => {
    const rate =
      Number(
        event.target.value
      );

    setPlaybackRate(
      rate
    );

    if (
      !playerRef.current
    ) {
      return;
    }

    try {
      playerRef.current.setPlaybackRate(
        rate
      );
    } catch {
      // Ignore.
    }
  };

  /*
   * ---------------------------------------------------------
   * MODE CHANGE
   * ---------------------------------------------------------
   */

  const handleModeChange = (
    newMode
  ) => {
    /*
     * Parent owns the mode.
     */
    if (onModeChange) {
      onModeChange(
        newMode
      );
    }

    /*
     * Continue playing the
     * current video.
     */
    if (
      playerRef.current
    ) {
      try {
        playerRef.current.playVideo();
      } catch {
        // Ignore.
      }
    }
  };

  /*
   * ---------------------------------------------------------
   * FORMAT TIME
   * ---------------------------------------------------------
   */

  const formatTime = (
    seconds
  ) => {
    if (
      !seconds ||
      Number.isNaN(seconds)
    ) {
      return "0:00";
    }

    const totalSeconds =
      Math.floor(seconds);

    const minutes =
      Math.floor(
        totalSeconds / 60
      );

    const remainingSeconds =
      totalSeconds % 60;

    return `${minutes}:${String(
      remainingSeconds
    ).padStart(
      2,
      "0"
    )}`;
  };

  /*
   * ---------------------------------------------------------
   * INVALID VIDEO
   * ---------------------------------------------------------
   */

  if (
    !video ||
    !youtubeId
  ) {
    return (
      <div className="bg-card border border-border rounded-2xl p-10 text-center">

        <FiHeadphones
          size={40}
          className="mx-auto text-muted mb-4"
        />

        <h3 className="text-white font-heading font-bold text-xl">
          Audio unavailable
        </h3>

        <p className="text-muted text-sm mt-2">
          This episode does not have a valid YouTube source.
        </p>

      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden">

      {/* =====================================================
          YOUTUBE PLAYER

          The player remains mounted for the current video.

          Audio mode:
          visually hidden.

          Video mode:
          visible.
      ====================================================== */}

      <div
        className={
          mode === "video"
            ? "relative w-full aspect-video bg-black"
            : "absolute w-px h-px overflow-hidden opacity-0 pointer-events-none"
        }
      >

        <YouTube
          key={youtubeId}

          videoId={
            youtubeId
          }

          onReady={
            handleReady
          }

          onStateChange={
            handleStateChange
          }

          onError={(event) => {
            console.error(
              "YouTube player error:",
              event.data
            );
          }}

          opts={{
            width: "100%",
            height: "100%",

            playerVars: {
              autoplay:
                autoplay
                  ? 1
                  : 0,

              controls:
                mode ===
                "video"
                  ? 1
                  : 0,

              rel: 0,

              modestbranding: 1,

              playsinline: 1,

              fs:
                mode ===
                "video"
                  ? 1
                  : 0,

              disablekb:
                mode ===
                "audio"
                  ? 1
                  : 0,
            },
          }}

          className={
            mode === "video"
              ? "absolute inset-0 w-full h-full"
              : ""
          }

          iframeClassName={
            mode === "video"
              ? "w-full h-full"
              : ""
          }
        />

      </div>


      {/* =====================================================
          MODE SWITCHER
      ====================================================== */}

      <div className="flex items-center justify-between gap-4 px-5 md:px-7 py-4 border-b border-border">

        <div className="flex items-center gap-1 bg-dark rounded-full p-1 border border-border">

          {/* AUDIO */}

          <button
            type="button"

            onClick={() =>
              handleModeChange(
                "audio"
              )
            }

            className={`
              flex items-center gap-2
              px-4 py-2
              rounded-full
              text-sm font-semibold
              transition-all duration-200

              ${
                mode ===
                "audio"
                  ? "bg-primary text-dark"
                  : "text-muted hover:text-white"
              }
            `}
          >

            <FiHeadphones
              size={15}
            />

            Audio

          </button>


          {/* VIDEO */}

          <button
            type="button"

            onClick={() =>
              handleModeChange(
                "video"
              )
            }

            className={`
              flex items-center gap-2
              px-4 py-2
              rounded-full
              text-sm font-semibold
              transition-all duration-200

              ${
                mode ===
                "video"
                  ? "bg-primary text-dark"
                  : "text-muted hover:text-white"
              }
            `}
          >

            <FiVideo
              size={15}
            />

            Video

          </button>

        </div>


        {/* YouTube */}

        <div className="hidden sm:flex items-center gap-2 text-muted text-xs">

          <span className="w-2 h-2 rounded-full bg-red-500" />

          YouTube

        </div>

      </div>


      {/* =====================================================
          AUDIO UI
      ====================================================== */}

      {mode === "audio" && (
        <motion.div
          initial={{
            opacity: 0,
          }}

          animate={{
            opacity: 1,
          }}

          className="p-5 md:p-8"
        >

          {/* =================================================
              THUMBNAIL + INFORMATION
          ================================================== */}

          <div className="flex flex-col sm:flex-row gap-6">

            {/* Thumbnail */}

            <div className="relative flex-shrink-0 w-full sm:w-56 aspect-video rounded-xl overflow-hidden bg-dark">

              <img
                src={thumbnail}

                alt={
                  video.title ||
                  "Podcast"
                }

                className="w-full h-full object-cover"
              />

              {/* Playing */}

              {isPlaying && (
                <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-black/70 backdrop-blur-sm rounded-full px-3 py-1.5">

                  <span className="flex gap-0.5 items-end h-3">

                    <span className="w-0.5 bg-primary animate-pulse h-2" />

                    <span className="w-0.5 bg-primary animate-pulse h-3" />

                    <span className="w-0.5 bg-primary animate-pulse h-1.5" />

                    <span className="w-0.5 bg-primary animate-pulse h-2.5" />

                  </span>

                  <span className="text-white text-xs font-medium">
                    Playing
                  </span>

                </div>
              )}

            </div>


            {/* Information */}

            <div className="flex-1 min-w-0 flex flex-col justify-center">

              <p className="text-primary text-xs font-bold uppercase tracking-widest mb-2">
                Podcast Episode
              </p>

              <h2 className="text-white font-heading font-black text-xl md:text-2xl leading-tight">
                {video.title}
              </h2>

              {video.description && (
                <p className="text-muted text-sm leading-relaxed mt-3 line-clamp-3">
                  {video.description}
                </p>
              )}

            </div>

          </div>


          {/* =================================================
              PROGRESS
          ================================================== */}

          <div className="mt-8">

            <input
              type="range"

              min="0"

              max={
                duration || 0
              }

              step="0.1"

              value={Math.min(
                currentTime,
                duration || 0
              )}

              onChange={
                handleSeek
              }

              disabled={
                !isReady ||
                !duration
              }

              className="w-full accent-primary cursor-pointer disabled:opacity-40"
            />

            <div className="flex items-center justify-between mt-2">

              <span className="text-muted text-xs">
                {formatTime(
                  currentTime
                )}
              </span>

              <span className="text-muted text-xs">
                {formatTime(
                  duration
                )}
              </span>

            </div>

          </div>


          {/* =================================================
              CONTROLS
          ================================================== */}

          <div className="flex items-center justify-between mt-6">

            {/* Volume */}

            <div className="flex items-center gap-3 w-32">

              <button
                type="button"
                onClick={
                  toggleMute
                }

                className="text-muted hover:text-white transition-colors"

                aria-label={
                  isMuted
                    ? "Unmute"
                    : "Mute"
                }
              >

                {isMuted ||
                volume === 0 ? (
                  <FiVolumeX
                    size={18}
                  />
                ) : (
                  <FiVolume2
                    size={18}
                  />
                )}

              </button>

              <input
                type="range"

                min="0"

                max="100"

                value={
                  isMuted
                    ? 0
                    : volume
                }

                onChange={
                  handleVolumeChange
                }

                className="w-full accent-primary cursor-pointer"

                aria-label="Volume"
              />

            </div>


            {/* Main controls */}

            <div className="flex items-center gap-5">

              {/* Previous */}

              <button
                type="button"
                onClick={
                  onPrevious
                }

                className="text-muted hover:text-white transition-colors"

                aria-label="Previous episode"
              >

                <FiSkipBack
                  size={20}
                />

              </button>


              {/* Play / Pause */}

              <button
                type="button"
                onClick={
                  togglePlay
                }

                className="w-14 h-14 rounded-full bg-primary text-dark flex items-center justify-center hover:bg-yellow-400 hover:scale-105 transition-all duration-200 shadow-lg shadow-primary/20"

                aria-label={
                  isPlaying
                    ? "Pause"
                    : "Play"
                }
              >

                {isPlaying ? (
                  <FiPause
                    size={23}
                  />
                ) : (
                  <FiPlay
                    size={23}
                    className="ml-1"
                  />
                )}

              </button>


              {/* Next */}

              <button
                type="button"
                onClick={
                  onNext
                }

                className="text-muted hover:text-white transition-colors"

                aria-label="Next episode"
              >

                <FiSkipForward
                  size={20}
                />

              </button>

            </div>


            {/* Speed */}

            <div className="flex items-center gap-2">

              <FiSettings
                size={16}
                className="text-muted"
              />

              <select
                value={
                  playbackRate
                }

                onChange={
                  handlePlaybackRate
                }

                className="bg-dark border border-border rounded-lg text-white text-xs px-2 py-1.5 focus:outline-none focus:border-primary cursor-pointer"
              >

                <option value="0.5">
                  0.5x
                </option>

                <option value="0.75">
                  0.75x
                </option>

                <option value="1">
                  1x
                </option>

                <option value="1.25">
                  1.25x
                </option>

                <option value="1.5">
                  1.5x
                </option>

                <option value="1.75">
                  1.75x
                </option>

                <option value="2">
                  2x
                </option>

              </select>

            </div>

          </div>

        </motion.div>
      )}

    </div>
  );
};


/* ============================================================
   GET YOUTUBE ID
============================================================ */

const getYouTubeId = (
  video
) => {
  if (!video) {
    return "";
  }

  /*
   * Direct youtubeId.
   */
  if (video.youtubeId) {
    return String(
      video.youtubeId
    ).split(
      /[?&]/
    )[0];
  }

  /*
   * youtubeUrl.
   */
  if (video.youtubeUrl) {
    try {
      const url =
        new URL(
          video.youtubeUrl
        );

      /*
       * /embed/VIDEO_ID
       */
      const embedMatch =
        url.pathname.match(
          /\/embed\/([^/]+)/
        );

      if (
        embedMatch?.[1]
      ) {
        return embedMatch[1];
      }

      /*
       * ?v=VIDEO_ID
       */
      const queryId =
        url.searchParams.get(
          "v"
        );

      if (queryId) {
        return queryId;
      }

    } catch {
      // Ignore invalid URL.
    }
  }

  return "";
};

export default AudioYouTubePlayer;