import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiLinkedin, FiTwitter, FiArrowRight } from "react-icons/fi";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchGuests } from "@store/slices/guestsSlice";
import { guests as fallbackGuests } from "@data/guests";
import SectionWrapper from "@components/ui/SectionWrapper";
import Container from "@components/ui/Container";
import Avatar from "@components/ui/Avatar";


// ── Inline safe resolvers (no external import dependency) ────
const resolveCatColor = (category) => {
  if (!category) return "#F5C518";
  if (typeof category === "object" && category !== null) {
    return category.color || "#F5C518";
  }
  const map = {
    "health-lifestyle": "#10B981",
    finance: "#F5C518",
    politics: "#EF4444",
    "art-entertainment": "#8B5CF6",
  };
  return map[String(category)] || "#F5C518";
};

const resolveCatLabel = (category) => {
  if (!category) return "";
  if (typeof category === "object" && category !== null) {
    return String(category.name || "");
  }
  const map = {
    "health-lifestyle": "Health & Lifestyle",
    finance: "Finance",
    politics: "Politics",
    "art-entertainment": "Art & Entertainment",
  };
  return map[String(category)] || String(category);
};

const resolvePhoto = (photo) => {
  if (!photo) return "";
  if (typeof photo === "string") return photo;
  if (typeof photo === "object" && photo !== null) return String(photo.url || "");
  return "";
};

const resolveEpisodeSlug = (guest) => {
  if (guest.episode && typeof guest.episode === "object") {
    return String(guest.episode.slug || "");
  }
  return String(guest.episodeSlug || "");
};

// ─────────────────────────────────────────────────────────────

const GuestSpotlight = () => {
  const dispatch = useDispatch();
  const { all } = useSelector((state) => state.guests);

  useEffect(() => {
    if (all.length === 0) dispatch(fetchGuests({ limit: 4 }));
  }, [dispatch, all.length]);

  const sourceData = all.length > 0 ? all : fallbackGuests;
  const featured = sourceData.slice(0, 4);

  return (
    <SectionWrapper className="bg-darker/50">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-12"
        >
          <div>
            <h2 className="section-title">
              Guest <span className="gradient-text">Spotlight</span>
            </h2>
            <p className="section-subtitle">
              Voices that have graced our studio
            </p>
          </div>
          <Link
            to="/guests"
            className="hidden md:inline-flex items-center gap-2 text-primary text-sm font-semibold hover:gap-3 transition-all duration-200"
          >
            View All <FiArrowRight size={16} />
          </Link>
        </motion.div>

        {/* Guest Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((guest, i) => {
            // Resolve ALL values before rendering — never pass objects to JSX
            const id = String(guest._id || guest.id || i);
            const name = String(guest.name || "");
            const designation = String(guest.designation || "");
            const organization = String(guest.organization || "");
            const bio = String(guest.bio || "");
            const photo = resolvePhoto(guest.photo);
            const catColor = resolveCatColor(guest.category);
            const catLabel = resolveCatLabel(guest.category);
            const episodeSlug = resolveEpisodeSlug(guest);
            const linkedin = String(guest.linkedin || "");
            const twitter = String(guest.twitter || "");

            return (
              <Link to={`/guests/${id}`} key={id}>
                <motion.div
                  key={id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="bg-card border border-border rounded-2xl p-6 text-center group hover:border-primary/40 transition-all duration-300"
                >
                  {/* Photo */}
                  <div className="flex justify-center mb-4">
                    <Avatar
                      src={photo}
                      alt={name}
                      size="xl"
                      className="group-hover:border-primary transition-all duration-300"
                    />
                  </div>

                  {/* Name */}
                  <h4 className="text-white font-heading font-bold text-base mb-1">
                    {name}
                  </h4>

                  {/* Designation */}
                  <p className="text-muted text-xs mb-1">{designation}</p>

                  {/* Organization */}
                  <p className="text-muted text-xs mb-3">{organization}</p>

                  {/* Category Badge */}
                  <div className="mb-4">
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full inline-block"
                      style={{
                        backgroundColor: `${catColor}20`,
                        color: catColor,
                      }}
                    >
                      {catLabel}
                    </span>
                  </div>

                  {/* Social Links */}
                  <div className="flex items-center justify-center gap-3">
                    {linkedin ? (
                      <a
                        href={linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted hover:text-primary transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FiLinkedin size={16} />
                      </a>
                    ) : null}
                    {twitter ? (
                      <a
                        href={twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted hover:text-primary transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FiTwitter size={16} />
                      </a>
                    ) : null}
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </Container>
    </SectionWrapper>
  );
};

export default GuestSpotlight;