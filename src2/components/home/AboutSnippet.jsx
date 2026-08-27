import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiAward, FiMic, FiUsers } from "react-icons/fi";
import SectionWrapper from "@components/ui/SectionWrapper";
import Container from "@components/ui/Container";
import Button from "@components/ui/Button";

const AboutSnippet = () => {
  return (
    <SectionWrapper>
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest mb-4 block">
              About IndiaPodcasts
            </span>
            <h2 className="section-title text-white mb-6">
              India's Voice,{" "}
              <span className="gradient-text">One Podcast</span> at a Time
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              IndiaPodcasts is a National Audio-Video Podcast Channel initiated
              by Financial Journalist{" "}
              <span className="text-primary font-medium">Anku Goyal</span> in
              2020. We bring to you voices that influence and inspire across
              Health, Finance, Politics, and Art & Entertainment.
            </p>
            <p className="text-muted leading-relaxed mb-8">
              Featured on Moneycontrol and Brut., IndiaPodcasts has grown into
              a trusted platform for meaningful conversations that matter to
              every Indian.
            </p>

            {/* Press Badges */}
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
              <Link to="/about">
                <Button variant="primary">Learn More</Button>
              </Link>
              <Link to="/founder">
                <Button variant="outline">Meet the Founder</Button>
              </Link>
            </div>
          </motion.div>

          {/* Right - Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 gap-4"
          >
            {[
              {
                icon: <FiMic size={24} />,
                title: "100+ Episodes",
                desc: "Covering diverse topics with India's leading voices",
                color: "#F5C518",
              },
              {
                icon: <FiUsers size={24} />,
                title: "50,000+ Listeners",
                desc: "A growing community of curious, engaged listeners",
                color: "#10B981",
              },
              {
                icon: <FiAward size={24} />,
                title: "Award Recognised",
                desc: "Featured on Moneycontrol and Brut. India",
                color: "#8B5CF6",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="bg-card border border-border rounded-2xl p-6 flex items-start gap-4 hover:border-primary/30 transition-all duration-300"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: `${item.color}20`,
                    color: item.color,
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-white font-heading font-bold text-lg mb-1">
                    {item.title}
                  </h4>
                  <p className="text-muted text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </SectionWrapper>
  );
};

export default AboutSnippet;