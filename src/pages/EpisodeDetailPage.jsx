// import { useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { setSelected, clearSelected } from "@store/slices/episodesSlice";
// import { episodes } from "@data/episodes";
// import EpisodeDetail from "@components/episodes/EpisodeDetail";
// import SEOHead from "@components/seo/SEOHead";
// import Container from "@components/ui/Container";

// const EpisodeDetailPage = () => {
//   const { slug } = useParams();
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const episode = episodes.find((e) => e.slug === slug);

//   useEffect(() => {
//     if (episode) {
//       dispatch(setSelected(episode));
//     } else {
//       navigate("/episodes");
//     }
//     return () => dispatch(clearSelected());
//   }, [slug]);

//   if (!episode) return null;

//   return (
//     <>
//       <SEOHead
//         title={episode.title}
//         description={episode.description}
//         image={episode.thumbnail}
//       />
//       <EpisodeDetail episode={episode} />
//     </>
//   );
// };

// export default EpisodeDetailPage;


import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchEpisodeBySlug,
  clearSelected,
} from "@store/slices/episodesSlice";
import EpisodeDetail from "@components/episodes/EpisodeDetail";
import SEOHead from "@components/seo/SEOHead";
import Spinner from "@components/ui/Spinner";
import Container from "@components/ui/Container";

const EpisodeDetailPage = () => {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selected, selectedLoading, error } = useSelector(
    (state) => state.episodes
  );

  useEffect(() => {
    dispatch(fetchEpisodeBySlug(slug));
    return () => dispatch(clearSelected());
  }, [slug, dispatch]);

  useEffect(() => {
    if (error) navigate("/episodes");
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
        image={selected.thumbnail?.url}
      />
      <EpisodeDetail episode={selected} />
    </>
  );
};

export default EpisodeDetailPage;