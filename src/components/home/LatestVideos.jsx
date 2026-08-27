import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiPlay, FiEye, FiCalendar, FiArrowRight } from "react-icons/fi";
import { useSelector, useDispatch } from "react-redux";
import {useEffect} from 'react'
import { videos as fallbackData } from "@data/videos";
import { fetchVideos } from "../../store/slices/videosSlice";


import { formatDate } from "@utils/helpers";
import SectionWrapper from "@components/ui/SectionWrapper";
import Container from "@components/ui/Container";

const LatestVideos = () => {
  const dispatch = useDispatch();
  const { all } = useSelector((state) => state.videos);

   useEffect(() => {
    if (all.length === 0) dispatch(fetchVideos({ limit: 4, sort: "newest" }));
  }, [dispatch, all.length]);

  const sourceData = all.length > 0 ? all : fallbackData;

  console.log("Source", sourceData)



  const latest = [...sourceData]
    .sort(
      (a, b) =>
        new Date(b.publishedAt || b.date || b.createdAt) -
        new Date(a.publishedAt || a.date || a.createdAt)
    )
    .slice(0, 4);

  // ── Safe resolvers ────────────────────────────────────────
  const getCatColor = (video) => {
    const cat = video.category;
    if (!cat) return "#F5C518";
    if (typeof cat === "object") return cat.color || "#F5C518";
    const map = {
      "health-lifestyle": "#10B981",
      finance: "#F5C518",
      politics: "#EF4444",
      "art-entertainment": "#8B5CF6",
    };
    return map[cat] || "#F5C518";
  };

  const getCatLabel = (video) => {
    const cat = video.category;
    if (!cat) return "";
    if (typeof cat === "object") return cat.name || "";
    const map = {
      "health-lifestyle": "Health & Lifestyle",
      finance: "Finance",
      politics: "Politics",
      "art-entertainment": "Art & Entertainment",
    };
    return map[cat] || cat;
  };

  const getYouTubeId = (video) =>
    video.youtubeId || "rKrfrQ3byco";

  const getThumbnail = (video) => {
    if (video.thumbnail?.url) return video.thumbnail.url;
    if (typeof video.thumbnail === "string") return video.thumbnail;
    return `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;
  };

  const getDate = (video) =>
    video.publishedAt || video.date || video.createdAt || "";

  const getSlug = (video) => video.slug || "";

  const getViews = (video) => {
    if (typeof video.views === "string") return video.views;
    if (typeof video.views === "number") return `${video.views}`;
    return "0";
  };

  return (
    <SectionWrapper className="bg-darker/40">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14"
        >
          <div>
            <span className="text-primary text-sm font-semibold uppercase tracking-widest block mb-3">
              Watch Now
            </span>
            <h2 className="section-title">
              Latest <span className="gradient-text">Videos</span>
            </h2>
            <p className="section-subtitle">
              Full video episodes from our YouTube channel
            </p>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/videos?tab=shorts"
              className="inline-flex items-center gap-2 text-muted text-sm font-medium hover:text-primary transition-colors"
            >
              View Shorts
            </Link>
            <Link
              to="/watch?tab=videos"
              className="inline-flex items-center gap-2 text-primary text-sm font-semibold hover:gap-3 transition-all duration-200"
            >
              View All Videos <FiArrowRight size={16} />
            </Link>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {latest.map((video, i) => (
            <motion.div
              key={video._id || video.id || i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link to={`/watch/${video._id || getSlug(video)}?type=video`}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="bg-card border border-border rounded-2xl overflow-hidden group hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 h-full flex flex-col"
                >
                  {/* Thumbnail */}
                  <div
                    className="relative overflow-hidden"
                    style={{ aspectRatio: "16/9" }}
                  >
                    <img
                      src={getThumbnail(video)}
                      alt={video.title || ""}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      onError={(e) => {
                        e.target.src = `https://picsum.photos/seed/${video._id || i}/800/450`;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />

                    {/* Play */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="w-12 h-12 rounded-full bg-primary shadow-lg shadow-primary/40 flex items-center justify-center">
                        <FiPlay size={18} className="text-dark ml-0.5" />
                      </div>
                    </div>

                    {/* Category */}
                    <div className="absolute top-2 left-2">
                      <span
                        className="text-xs font-bold px-2.5 py-0.5 rounded-full"
                        style={{
                          backgroundColor: `${getCatColor(video)}25`,
                          color: getCatColor(video),
                          border: `1px solid ${getCatColor(video)}50`,
                        }}
                      >
                        {getCatLabel(video)}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-4 flex flex-col flex-1">
                    <h3 className="text-white font-heading font-bold text-sm mb-2 group-hover:text-primary transition-colors line-clamp-2 leading-snug flex-1">
                      {video.title || ""}
                    </h3>
                    <div className="flex items-center justify-between pt-3 border-t border-border/60 text-muted text-xs">
                      <div className="flex items-center gap-1">
                        <FiEye size={10} />
                        <span>{getViews(video)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FiCalendar size={10} />
                        <span>{formatDate(getDate(video))}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-10 text-center md:hidden">
          <Link to="/watch?tab=videos" className="btn-outline">
            View All Videos
          </Link>
        </div>
      </Container>
    </SectionWrapper>
  );
};

export default LatestVideos;