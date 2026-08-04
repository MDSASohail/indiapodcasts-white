// import { useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import { setSelected, clearSelected } from "@store/slices/videosSlice";
// import { videos } from "@data/videos";
// import VideoDetail from "@components/videos/VideoDetail";
// import SEOHead from "@components/seo/SEOHead";

// const VideoDetailPage = () => {
//   const { slug } = useParams();
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const video = videos.find((v) => v.slug === slug);

//   useEffect(() => {
//     if (video) {
//       dispatch(setSelected(video));
//     } else {
//       navigate("/videos");
//     }
//     return () => dispatch(clearSelected());
//   }, [slug]);

//   if (!video) return null;

//   return (
//     <>
//       <SEOHead
//         title={video.title}
//         description={video.description}
//         image={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
//       />
//       <VideoDetail video={video} />
//     </>
//   );
// };

// export default VideoDetailPage;


import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchVideoBySlug, clearSelected } from "@store/slices/videosSlice";
import VideoDetail from "@components/videos/VideoDetail";
import SEOHead from "@components/seo/SEOHead";
import Spinner from "@components/ui/Spinner";

const VideoDetailPage = () => {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selected, selectedLoading, error } = useSelector(
    (state) => state.videos
  );

  useEffect(() => {
    dispatch(fetchVideoBySlug(slug));
    return () => dispatch(clearSelected());
  }, [slug, dispatch]);

  useEffect(() => {
    if (error) navigate("/videos");
  }, [error]);

  if (selectedLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!selected) return null;

  return (
    <>
      <SEOHead
        title={selected.title}
        description={selected.description}
        image={`https://img.youtube.com/vi/${selected.youtubeId}/hqdefault.jpg`}
      />
      <VideoDetail video={selected} />
    </>
  );
};

export default VideoDetailPage;