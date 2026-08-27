import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiHeart, FiTrendingUp, FiFlag, FiFilm } from "react-icons/fi";
import SectionWrapper from "@components/ui/SectionWrapper";
import Container from "@components/ui/Container";

const categories = [
  {
    id: "health-lifestyle",
    label: "Health & Lifestyle",
    icon: FiHeart,
    color: "#10B981",
    bg: "rgba(16,185,129,0.08)",
    border: "rgba(16,185,129,0.25)",
    description: "Wellness, fitness & mindful living",
  },
  {
    id: "finance",
    label: "Finance",
    icon: FiTrendingUp,
    color: "#F5C518",
    bg: "rgba(245,197,24,0.08)",
    border: "rgba(245,197,24,0.25)",
    description: "Money, investing & economy",
  },
  {
    id: "politics",
    label: "Politics",
    icon: FiFlag,
    color: "#EF4444",
    bg: "rgba(239,68,68,0.08)",
    border: "rgba(239,68,68,0.25)",
    description: "Governance, policy & current affairs",
  },
  {
    id: "art-entertainment",
    label: "Art & Entertainment",
    icon: FiFilm,
    color: "#8B5CF6",
    bg: "rgba(139,92,246,0.08)",
    border: "rgba(139,92,246,0.25)",
    description: "Culture, cinema & creativity",
  },
];

const CategoryStrip = () => {
  return (
    <SectionWrapper>
      <Container>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="section-title">
            Explore by{" "}
            <span className="gradient-text">Category</span>
          </h2>
          <p className="section-subtitle">
            Voices across every sphere of Indian life
          </p>
        </motion.div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link to={`/watch?tab=episodes&category=${cat.id}`}>
                  <motion.div
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                    className="rounded-2xl p-7 h-full cursor-pointer transition-all duration-300"
                    style={{
                      backgroundColor: cat.bg,
                      border: `1px solid ${cat.border}`,
                    }}
                  >
                    {/* Icon */}
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                      style={{
                        backgroundColor: `${cat.color}18`,
                        border: `1px solid ${cat.color}30`,
                      }}
                    >
                      <Icon size={26} style={{ color: cat.color }} />
                    </div>

                    {/* Text */}
                    <h3 className="text-white font-heading font-bold text-lg mb-2">
                      {cat.label}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed">
                      {cat.description}
                    </p>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </SectionWrapper>
  );
};

export default CategoryStrip;