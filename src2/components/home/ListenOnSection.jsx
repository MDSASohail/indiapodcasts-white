import { motion } from "framer-motion";
import { LISTEN_ON } from "@utils/constants";
import SectionWrapper from "@components/ui/SectionWrapper";
import Container from "@components/ui/Container";
import {
  FiMusic,
  FiRadio,
} from "react-icons/fi";

const ListenOnSection = () => {
  return (
    <SectionWrapper className="bg-darker/50">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="section-title text-white">
            Listen On Your{" "}
            <span className="gradient-text">Favourite Platform</span>
          </h2>
          <p className="section-subtitle">
            Available on all major podcast platforms
          </p>
        </motion.div>

        {/* <div className="grid  grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 justify-center">
          {LISTEN_ON.map((platform, i) => (
            <motion.a
              key={platform.id}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -6, scale: 1.05 }}
              className="group flex flex-col items-center gap-3 bg-card border border-border rounded-2xl p-5 hover:border-primary/40 transition-all duration-300"
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: platform.color }}
              >
                {platform.label.charAt(0)}
              </div>
              <span className="text-white text-xs font-medium text-center leading-tight">
                {platform.label}
              </span>
            </motion.a>
          ))}
        </div> */}
        <div className="flex flex-wrap justify-center gap-4">
          {LISTEN_ON.map((platform, i) => (
            <motion.a
              key={platform.id}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -6, scale: 1.05 }}
              className="group w-[calc(50%-8px)] sm:w-[calc(33.333%-11px)] lg:w-[calc(16.666%-14px)] flex flex-col items-center gap-3 bg-card border border-border rounded-2xl p-5 hover:border-primary/40 transition-all duration-300"
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg transition-transform duration-300 group-hover:scale-110"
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
      </Container>
    </SectionWrapper>
  );
};

export default ListenOnSection;