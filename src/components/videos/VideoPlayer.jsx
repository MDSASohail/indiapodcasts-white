const VideoPlayer = ({
  youtubeId,
  youtubeUrl,
  title,
}) => {

  let embedUrl = "";


  // ─────────────────────────────────────────────
  // Prefer youtubeId
  // ─────────────────────────────────────────────

  if (youtubeId) {

    embedUrl =
      `https://www.youtube.com/embed/${youtubeId}`;

  }


  // ─────────────────────────────────────────────
  // Otherwise use youtubeUrl
  // ─────────────────────────────────────────────

  else if (youtubeUrl) {

    embedUrl = youtubeUrl;

    // Convert normal YouTube URL to embed URL
    if (embedUrl.includes("watch?v=")) {

      embedUrl =
        embedUrl.replace(
          "watch?v=",
          "embed/"
        );

    }

    if (embedUrl.includes("youtu.be/")) {

      embedUrl =
        embedUrl.replace(
          "youtu.be/",
          "www.youtube.com/embed/"
        );

    }

  }


  // ─────────────────────────────────────────────
  // No video
  // ─────────────────────────────────────────────

  if (!embedUrl) {

    return (

      <div className="aspect-video bg-card border border-border rounded-2xl flex items-center justify-center">

        <p className="text-muted text-sm">
          Video unavailable
        </p>

      </div>

    );

  }


  // ─────────────────────────────────────────────
  // Add player parameters
  // ─────────────────────────────────────────────

  const separator =
    embedUrl.includes("?")
      ? "&"
      : "?";


  const finalUrl =
    `${embedUrl}${separator}autoplay=1&rel=0&modestbranding=1`;


  return (

    <div className="bg-card border border-border rounded-2xl overflow-hidden">

      <div
        className="relative w-full"
        style={{
          paddingBottom: "56.25%",
        }}
      >

        <iframe
          src={finalUrl}
          title={title || "IndiaPodcasts Video"}
          frameBorder="0"
          allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />

      </div>

    </div>

  );
};


export default VideoPlayer;