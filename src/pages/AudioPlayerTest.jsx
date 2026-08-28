import { useState } from "react";
import Container from "@components/ui/Container";
import AudioYouTubePlayer from "@components/videos/AudioYouTubePlayer";
import { videos as fallbackVideos } from "@data/videos";

const AudioPlayerTest = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const selectedVideo = fallbackVideos[selectedIndex];

  const handleNext = () => {
    setSelectedIndex((current) => {
      if (current >= fallbackVideos.length - 1) {
        return 0;
      }

      return current + 1;
    });
  };

  const handlePrevious = () => {
    setSelectedIndex((current) => {
      if (current <= 0) {
        return fallbackVideos.length - 1;
      }

      return current - 1;
    });
  };

  return (
    <div className="min-h-screen bg-dark text-white py-16">
      <Container>

        {/* =====================================================
            PAGE HEADER
        ===================================================== */}

        <div className="mb-10">
          <p className="text-primary text-sm font-bold uppercase tracking-widest mb-2">
            Audio Player Test
          </p>

          <h1 className="text-3xl md:text-4xl font-heading font-black mb-3">
            YouTube Audio Player
          </h1>

          <p className="text-muted max-w-2xl">
            Testing the custom audio-first player using YouTube as the
            underlying media source.
          </p>
        </div>


        {/* =====================================================
            CURRENT VIDEO
        ===================================================== */}

        <AudioYouTubePlayer
          video={selectedVideo}
          onNext={handleNext}
          onPrevious={handlePrevious}
        />


        {/* =====================================================
            VIDEO SELECTOR
        ===================================================== */}

        <div className="mt-10">

          <div className="flex items-center justify-between mb-5">

            <div>
              <h2 className="text-white font-heading font-bold text-xl">
                Test Other Videos
              </h2>

              <p className="text-muted text-sm mt-1">
                Select another video to test player switching.
              </p>
            </div>

            <span className="text-primary text-sm font-semibold">
              {selectedIndex + 1} / {fallbackVideos.length}
            </span>

          </div>


          {/* =================================================
              VIDEO LIST
          ================================================= */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {fallbackVideos.map((video, index) => {

              const thumbnail =
                video.thumbnail?.url ||
                (typeof video.thumbnail === "string"
                  ? video.thumbnail
                  : "") ||
                `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;

              const isSelected =
                index === selectedIndex;

              return (
                <button
                  key={video.id || video._id || video.slug}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  className={`
                    text-left
                    rounded-2xl
                    overflow-hidden
                    border
                    transition-all
                    duration-300
                    ${
                      isSelected
                        ? "border-primary bg-primary/10"
                        : "border-border bg-card hover:border-primary/40"
                    }
                  `}
                >

                  <div className="flex gap-4 p-4">

                    {/* Thumbnail */}

                    <div className="w-32 h-20 flex-shrink-0 rounded-xl overflow-hidden bg-black">

                      <img
                        src={thumbnail}
                        alt={video.title || "Podcast"}
                        className="w-full h-full object-cover"
                      />

                    </div>


                    {/* Information */}

                    <div className="min-w-0 flex-1">

                      <div className="flex items-center gap-2 mb-2">

                        {isSelected && (
                          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                        )}

                        <span className="text-primary text-xs font-bold uppercase">
                          {isSelected
                            ? "Currently Selected"
                            : "Podcast"}
                        </span>

                      </div>

                      <h3 className="text-white font-heading font-bold text-sm leading-snug line-clamp-2">
                        {video.title}
                      </h3>

                    </div>

                  </div>

                </button>
              );
            })}

          </div>

        </div>


        {/* =====================================================
            TEST INFORMATION
        ===================================================== */}

        <div className="mt-10 bg-card border border-border rounded-2xl p-6">

          <h2 className="text-white font-heading font-bold text-lg mb-4">
            Current Video Data
          </h2>

          <div className="space-y-2 text-sm">

            <div className="flex gap-3">
              <span className="text-muted w-28">
                Title:
              </span>

              <span className="text-white">
                {selectedVideo?.title}
              </span>
            </div>


            <div className="flex gap-3">
              <span className="text-muted w-28">
                Slug:
              </span>

              <span className="text-white">
                {selectedVideo?.slug}
              </span>
            </div>


            <div className="flex gap-3">
              <span className="text-muted w-28">
                YouTube ID:
              </span>

              <span className="text-primary font-mono">
                {selectedVideo?.youtubeId}
              </span>
            </div>


            <div className="flex gap-3">
              <span className="text-muted w-28">
                Category:
              </span>

              <span className="text-white">
                {selectedVideo?.category}
              </span>
            </div>

          </div>

        </div>

      </Container>
    </div>
  );
};

export default AudioPlayerTest;