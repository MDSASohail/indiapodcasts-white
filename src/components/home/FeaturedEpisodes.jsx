import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiPlay, FiClock, FiCalendar, FiArrowRight } from "react-icons/fi";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchEpisodes } from "@store/slices/episodesSlice";
import { episodes as fallbackEpisodes } from "@data/episodes";
import { formatDate } from "@utils/helpers";
import SectionWrapper from "@components/ui/SectionWrapper";
import Container from "@components/ui/Container";
import Avatar from "@components/ui/Avatar";

// ── Safe resolvers ────────────────────────────────────────────
const categoryColorMap = {
  "health-lifestyle": "#10B981",
  finance: "#F5C518",
  politics: "#EF4444",
  "art-entertainment": "#8B5CF6",
};

const categoryLabelMap = {
  "health-lifestyle": "Health & Lifestyle",
  finance: "Finance",
  politics: "Politics",
  "art-entertainment": "Art & Entertainment",
};

export const getCatColor = (category) => {
  if (!category) return "#F5C518";
  if (typeof category === "object") return category.color || "#F5C518";
  return categoryColorMap[category] || "#F5C518";
};

export const getCatLabel = (category) => {
  if (!category) return "";
  if (typeof category === "object") return category.name || "";
  return categoryLabelMap[category] || String(category);
};

export const getCatSlug = (category) => {
  if (!category) return "";
  if (typeof category === "object") return category.slug || "";
  return String(category);
};

export const resolveImageUrl = (image) => {
  if (!image) return "";
  if (typeof image === "string") return image;
  return image.url || "";
};

export const resolveDate = (item) =>
  item.publishedAt || item.date || item.createdAt || "";

// ─────────────────────────────────────────────────────────────

const FeaturedEpisodes = () => {
  const dispatch = useDispatch();
  const { all } = useSelector((state) => state.episodes);

  useEffect(() => {
    if (all.length === 0) {
      dispatch(fetchEpisodes({ featured: true, limit: 3 }));
    }
  }, [dispatch, all.length]);

  const sourceData = all.length > 0 ? all : fallbackEpisodes;
  const featured = sourceData.filter((e) => e.featured).slice(0, 3);

  const getGuestPhoto = (ep) => {
    if (ep.guest?.photo?.url) return ep.guest.photo.url;
    if (typeof ep.guest?.photo === "string") return ep.guest.photo;
    return ep.guestPhoto || "";
  };

  const getGuestName = (ep) => {
    if (ep.guest?.name) return ep.guest.name;
    if (typeof ep.guest === "string") return ep.guest;
    return "";
  };

  const getGuestDesignation = (ep) => {
    if (ep.guest?.designation) return ep.guest.designation;
    return ep.guestDesignation || "";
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
              Don't Miss
            </span>
            <h2 className="section-title">
              Featured <span className="gradient-text">Episodes</span>
            </h2>
            <p className="section-subtitle">
              Hand-picked conversations worth your time
            </p>
          </div>
          <Link
            to="/episodes"
            className="hidden md:inline-flex items-center gap-2 text-primary text-sm font-semibold hover:gap-3 transition-all duration-200"
          >
            View All Episodes <FiArrowRight size={16} />
          </Link>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {featured.map((ep, i) => {
            const catColor = getCatColor(ep.category);
            const catLabel = getCatLabel(ep.category);
            const thumbnail = resolveImageUrl(ep.thumbnail);
            const date = resolveDate(ep);
            const slug = ep.slug || "";
            const guestPhoto = getGuestPhoto(ep);
            const guestName = getGuestName(ep);
            const guestDesignation = getGuestDesignation(ep);

            return (
              <motion.div
                key={ep._id || ep.id || i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <Link to={`/watch/${slug}?type=episode`}>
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
                        src={thumbnail}
                        alt={ep.title || ""}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={(e) => {
                          e.target.src = `https://picsum.photos/seed/${ep._id || i}/800/450`;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />

                      {/* Play button */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <div className="w-14 h-14 rounded-full bg-primary shadow-lg shadow-primary/40 flex items-center justify-center">
                          <FiPlay size={22} className="text-dark ml-1" />
                        </div>
                      </div>

                      {/* Category tag */}
                      <div className="absolute top-3 left-3">
                        <span
                          className="text-xs font-bold px-3 py-1 rounded-full"
                          style={{
                            backgroundColor: `${catColor}25`,
                            color: catColor,
                            border: `1px solid ${catColor}50`,
                          }}
                        >
                          {catLabel}
                        </span>
                      </div>

                      {/* Duration */}
                      <div className="absolute bottom-3 right-3 bg-dark/80 backdrop-blur-sm rounded-full px-2.5 py-1 flex items-center gap-1.5">
                        <FiClock size={11} className="text-primary" />
                        <span className="text-white text-xs font-medium">
                          {ep.duration || ""}
                        </span>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="text-white font-heading font-bold text-lg mb-2 group-hover:text-primary transition-colors duration-200 line-clamp-2 leading-snug">
                        {ep.title || ""}
                      </h3>
                      <p className="text-muted text-sm leading-relaxed mb-5 line-clamp-2 flex-1">
                        {ep.description || ""}
                      </p>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-4 border-t border-border/60">
                        <div className="flex items-center gap-2.5">
                          <Avatar
                            src={guestPhoto}
                            alt={guestName}
                            size="sm"
                          />
                          <div>
                            <p className="text-white text-xs font-semibold leading-tight">
                              {guestName}
                            </p>
                            <p className="text-muted text-xs leading-tight">
                              {guestDesignation}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 text-muted text-xs">
                          <FiCalendar size={11} />
                          <span>{date ? formatDate(date) : ""}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile CTA */}
        <div className="mt-10 text-center md:hidden">
          <Link to="/watch?tab=episodes" className="btn-outline">
            View All Episodes
          </Link>
        </div>
      </Container>
    </SectionWrapper>
  );
};

export default FeaturedEpisodes;