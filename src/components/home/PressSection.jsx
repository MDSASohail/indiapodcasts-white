import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";
import SectionWrapper from "@components/ui/SectionWrapper";
import Container from "@components/ui/Container";

const pressItems = [
  {
    outlet: "Moneycontrol",
    logo: "moneycontrol",
    bgClass: "bg-white",
    textClass: "text-black",
    quote:
      "IndiaPodcasts is pioneering independent podcast journalism in India, bringing financial and social conversations to the masses.",
    url: "https://www.moneycontrol.com",
    year: "2022",
  },
  {
    outlet: "Brut. India",
    logo: "Brut.",
    bgClass: "bg-black border border-white/20",
    textClass: "text-white",
    quote:
      "Anku Goyal's IndiaPodcasts is giving a platform to voices that rarely get heard in mainstream media.",
    url: "https://www.brut.media/in",
    year: "2022",
  },
];

const stats = [
  { value: "100+", label: "Episodes Published" },
  { value: "50K+", label: "Monthly Listeners" },
  { value: "6", label: "Podcast Platforms" },
  { value: "4+", label: "Years on Air" },
];

const PressSection = () => {
  return (
    <SectionWrapper>
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest block mb-3">
            As Seen On
          </span>
          <h2 className="section-title">
            Press &{" "}
            <span className="gradient-text">Recognition</span>
          </h2>
          <p className="section-subtitle">
            IndiaPodcasts has been featured in India's leading media outlets
          </p>
        </motion.div>

        {/* Press Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {pressItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-card border border-border rounded-2xl p-8 hover:border-primary/40 transition-all duration-300"
            >
              {/* Logo */}
              <div className="flex items-center justify-between mb-6">
                <div
                  className={`${item.bgClass} ${item.textClass} text-sm font-black px-4 py-2 rounded-lg`}
                >
                  {item.logo}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-muted text-xs">{item.year}</span>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted hover:text-primary transition-colors"
                  >
                    <FiExternalLink size={14} />
                  </a>
                </div>
              </div>

              {/* Quote */}
              <div className="relative">
                <span className="text-primary text-5xl font-black leading-none absolute -top-2 -left-1 opacity-30">
                  "
                </span>
                <p className="text-gray-300 text-sm leading-relaxed italic pl-5">
                  {item.quote}
                </p>
                <span className="text-primary text-5xl font-black leading-none opacity-30">
                  "
                </span>
              </div>

              {/* Outlet name */}
              <p className="text-muted text-xs mt-4">
                — {item.outlet}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-card border border-border rounded-2xl p-6 text-center hover:border-primary/30 transition-all duration-300"
            >
              <p className="text-primary font-heading font-black text-3xl md:text-4xl mb-1">
                {stat.value}
              </p>
              <p className="text-muted text-xs">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </SectionWrapper>
  );
};

export default PressSection;