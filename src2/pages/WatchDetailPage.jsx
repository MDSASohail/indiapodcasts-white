import { useEffect } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchEpisodeBySlug, clearSelected } from "@store/slices/episodesSlice";
import { fetchVideoBySlug, clearSelected as clearVideoSelected } from "@store/slices/videosSlice";
import EpisodeDetailNew from "@components/watch/EpisodeDetailNew";
import VideoDetail from "@components/videos/VideoDetail";
import SEOHead from "@components/seo/SEOHead";
import Spinner from "@components/ui/Spinner";
import { resolveImageUrl } from "@components/home/FeaturedEpisodes";

const WatchDetailPage = () => {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type") || "episode";
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    selected: episode,
    selectedLoading: epLoading,
    error: epError,
  } = useSelector((state) => state.episodes);

  const {
    selected: video,
    selectedLoading: vidLoading,
    error: vidError,
  } = useSelector((state) => state.videos);

  useEffect(() => {
    if (type === "video") {
      dispatch(fetchVideoBySlug(slug));
    } else {
      dispatch(fetchEpisodeBySlug(slug));
    }
    return () => {
      dispatch(clearSelected());
      dispatch(clearVideoSelected());
    };
  }, [slug, type, dispatch]);

  useEffect(() => {
    // if (epError || vidError) navigate("/watch");
  }, [epError, vidError]);

  console.log("Dettails", epError, vidError)

  if (epLoading || vidLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (type === "video" && video) {
    return (
      <>
        <SEOHead
          title={video.title}
          description={video.description}
          image={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
        />
        <VideoDetail video={video} />
      </>
    );
  }

  if (episode) {
    return (
      <>
        <SEOHead
          title={episode.title}
          description={episode.description}
          image={resolveImageUrl(episode.thumbnail)}
        />
        <EpisodeDetailNew episode={episode} />
      </>
    );
  }

  return null;
};

export default WatchDetailPage;