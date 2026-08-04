import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiMic,
  FiUsers,
  FiGlobe,
  FiAward,
  FiHeart,
  FiTrendingUp,
  FiFlag,
  FiFilm,
} from "react-icons/fi";
import { LISTEN_ON, SOCIAL_LINKS } from "@utils/constants";
import SEOHead from "@components/seo/SEOHead";
import Container from "@components/ui/Container";
import Button from "@components/ui/Button";

const stats = [
  { icon: <FiMic size={22} />, value: "100+", label: "Episodes", color: "#F5C518" },
  { icon: <FiUsers size={22} />, value: "50K+", label: "Listeners", color: "#10B981" },
  { icon: <FiGlobe size={22} />, value: "6+", label: "Platforms", color: "#8B5CF6" },
  { icon: <FiAward size={22} />, value: "2020", label: "Founded", color: "#EF4444" },
];

const categories = [
  { icon: <FiHeart size={20} />, label: "Health & Lifestyle", color: "#10B981" },
  { icon: <FiTrendingUp size={20} />, label: "Finance", color: "#F5C518" },
  { icon: <FiFlag size={20} />, label: "Politics", color: "#EF4444" },
  { icon: <FiFilm size={20} />, label: "Art & Entertainment", color: "#8B5CF6" },
];

const About = () => {
  return (
    <>
      <SEOHead
        title="About"
        description="Learn about IndiaPodcasts — India's National Audio-Video Podcast Channel founded by Anku Goyal in 2020."
      />

      {/* Hero */}
      <div className="relative bg-darker/60 border-b border-border overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        </div>
        <Container className="py-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest block mb-3">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-4 leading-tight">
              India's Voice,{" "}
              <span className="gradient-text">One Story</span> at a Time
            </h1>
            <p className="text-muted text-lg leading-relaxed">
              IndiaPodcasts is a National Audio-Video Podcast Channel bringing
              you voices that influence and inspire across every sphere of
              Indian life.
            </p>
          </motion.div>
        </Container>
      </div>

      <Container className="py-14">

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-card border border-border rounded-2xl p-6 text-center"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3"
                style={{
                  backgroundColor: `${stat.color}20`,
                  color: stat.color,
                }}
              >
                {stat.icon}
              </div>
              <p
                className="font-heading font-black text-3xl mb-1"
                style={{ color: stat.color }}
              >
                {stat.value}
              </p>
              <p className="text-muted text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest block mb-4">
              Our Mission
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-black text-white mb-6 leading-tight">
              "We Hear What{" "}
              <span className="gradient-text">You Want To Say"</span>
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              IndiaPodcasts was born from a simple belief — every voice
              deserves to be heard. Founded in 2020 by Financial Journalist
              Anku Goyal, we set out to create a platform where India's most
              important conversations could happen openly and authentically.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              From health professionals to political analysts, from Bollywood
              stars to financial experts — our guests represent the full
              diversity of India's intellectual and creative landscape.
            </p>
            <p className="text-gray-300 leading-relaxed mb-8">
              Featured on Moneycontrol and Brut., IndiaPodcasts continues to
              grow as India's most trusted independent podcast network.
            </p>

            {/* Press */}
            <div className="flex items-center gap-4 mb-8">
              <span className="text-muted text-sm">Featured on:</span>
              <div className="bg-white text-black text-xs font-bold px-3 py-1.5 rounded">
                moneycontrol
              </div>
              <div className="bg-black text-white text-xs font-bold px-3 py-1.5 rounded border border-white">
                Brut.
              </div>
            </div>

            <div className="flex gap-4">
              <Link to="/team">
                <Button variant="primary">Meet the Founder & Team </Button>
              </Link>
              
            </div>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {categories.map((cat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6 text-center"
                style={{ borderColor: `${cat.color}30` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3"
                  style={{
                    backgroundColor: `${cat.color}20`,
                    color: cat.color,
                  }}
                >
                  {cat.icon}
                </div>
                <p className="text-white font-semibold text-sm">{cat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Listen On */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card border border-border rounded-3xl p-10 mb-20"
        >
          <h2 className="text-2xl md:text-3xl font-heading font-black text-white mb-2 text-center">
            Listen On Your{" "}
            <span className="gradient-text">Favourite Platform</span>
          </h2>
          <p className="text-muted text-center mb-8">
            Available on all major podcast platforms
          </p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {LISTEN_ON.map((platform, i) => (
              <motion.a
                key={platform.id}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.07 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="flex flex-col items-center gap-2 bg-darker border border-border rounded-2xl p-4 hover:border-primary/40 transition-all duration-300"
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                  style={{ backgroundColor: platform.color }}
                >
                  {platform.label.charAt(0)}
                </div>
                <span className="text-white text-xs font-medium text-center leading-tight">
                  {platform.label}
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-heading font-black text-white mb-4">
            Want to be on{" "}
            <span className="gradient-text">IndiaPodcasts?</span>
          </h2>
          <p className="text-muted text-lg mb-8 max-w-lg mx-auto">
            If you have a story worth sharing, we'd love to hear from you.
            Reach out and let's create something meaningful together.
          </p>
          <Link to="/contact">
            <Button variant="primary" size="lg">
              Get In Touch
            </Button>
          </Link>
        </motion.div>
      </Container>
    </>
  );
};

export default About;