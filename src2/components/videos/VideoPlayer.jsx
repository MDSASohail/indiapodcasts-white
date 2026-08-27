const VideoPlayer = ({ youtubeUrl, title }) => {
  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden">
      <div
        className="relative w-full"
        style={{ paddingBottom: "56.25%" }}
      >
        <iframe
          src={`${youtubeUrl}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          frameBorder="0"
          allow="autoplay; accelerometer;  clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
    </div>
  );
};

export default VideoPlayer;