import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiLinkedin,
  FiTwitter,
  FiInstagram,
  FiYoutube,
  FiDownload,
  FiMic,
  FiAward,
  FiCalendar,
} from "react-icons/fi";
import { SOCIAL_LINKS } from "@utils/constants";
import SEOHead from "@components/seo/SEOHead";
import Container from "@components/ui/Container";
import Button from "@components/ui/Button";
import Avatar from "@components/ui/Avatar";

const timeline = [
  {
    year: "2020",
    title: "Founded IndiaPodcasts",
    desc: "Launched IndiaPodcasts as a National Audio-Video Podcast Channel to give every Indian voice a platform.",
    color: "#F5C518",
  },
  {
    year: "2021",
    title: "First 50 Episodes",
    desc: "Crossed the 50-episode milestone with guests from Finance, Health, Politics and Entertainment.",
    color: "#10B981",
  },
  {
    year: "2022",
    title: "Featured on Moneycontrol",
    desc: "IndiaPodcasts was featured on Moneycontrol, one of India's leading financial news platforms.",
    color: "#8B5CF6",
  },
  {
    year: "2022",
    title: "Featured on Brut. India",
    desc: "Brut. India, a leading digital media platform, featured IndiaPodcasts and its mission.",
    color: "#EF4444",
  },
  {
    year: "2023",
    title: "Crossed 50,000 Listeners",
    desc: "The IndiaPodcasts community grew to over 50,000 active listeners across all platforms.",
    color: "#F5C518",
  },
  {
    year: "2024",
    title: "Multi-Platform Expansion",
    desc: "Expanded to Spotify, JioSaavn, Apple Podcasts, Spreaker, Google Podcasts and Castbox.",
    color: "#10B981",
  },
];

const pressFeatures = [
  {
    outlet: "moneycontrol",
    bg: "bg-white",
    text: "text-black",
    desc: "Featured for pioneering independent podcast journalism in India.",
  },
  {
    outlet: "Brut.",
    bg: "bg-black border border-white",
    text: "text-white",
    desc: "Highlighted as one of India's most impactful podcast voices.",
  },
];

const Founder = () => {
  return (
    <>
      <SEOHead
        title="Anku Goyal - Founder"
        description="Meet Anku Goyal, Financial Journalist and Founder of IndiaPodcasts. Her journey from journalism to building India's premier podcast network."
      />

      {/* Hero */}
      <div className="relative bg-darker/60 border-b border-border overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        </div>
        <Container className="py-16 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-10">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="flex-shrink-0"
            >
              <div className="relative">
                <Avatar
                  src="https://pbs.twimg.com/profile_images/1384203862198743053/a1lkOOjj.jpg"
                  alt="Anku Goyal"
                  size="2xl"
                  className="border-primary w-40 h-40 md:w-52 md:h-52"
                />
                <div className="absolute -bottom-2 -right-2 bg-primary text-dark text-xs font-bold px-3 py-1.5 rounded-full">
                  Founder
                </div>
              </div>
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="text-primary text-sm font-semibold uppercase tracking-widest block mb-2">
                Meet the Founder
              </span>
              <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-2">
                Anku Goyal
              </h1>
              <p className="text-primary text-lg font-semibold mb-4">
                Financial Journalist & Founder, IndiaPodcasts
              </p>
              <p className="text-gray-300 leading-relaxed max-w-2xl mb-6">
                Anku Goyal is a Financial Journalist who founded IndiaPodcasts
                in 2020 with a single vision - to give every voice a platform.
                With a background in financial journalism and a passion for
                authentic storytelling, she has built India's premier
                independent podcast network from the ground up.
              </p>

              {/* Press Badges */}
              <div className="flex items-center gap-3 mb-6 flex-wrap">
                <span className="text-muted text-sm">Featured on:</span>
                <div className="bg-white text-black text-xs font-bold px-3 py-1.5 rounded">
                  moneycontrol
                </div>
                <div className="bg-black text-white text-xs font-bold px-3 py-1.5 rounded border border-white">
                  Brut.
                </div>
              </div>

              {/* Social */}
              <div className="flex items-center gap-3 flex-wrap">
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all"
                >
                  <FiLinkedin size={18} />
                </a>
                <a
                  href={SOCIAL_LINKS.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all"
                >
                  <FiTwitter size={18} />
                </a>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all"
                >
                  <FiInstagram size={18} />
                </a>
                <a
                  href={SOCIAL_LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all"
                >
                  <FiYoutube size={18} />
                </a>
              </div>
            </motion.div>
          </div>
        </Container>
      </div>

      <Container className="py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Left - Timeline + Press */}
          <div className="lg:col-span-2">

            {/* Journey Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <div className="flex items-center gap-3 mb-8">
                <FiCalendar size={22} className="text-primary" />
                <h2 className="text-2xl font-heading font-black text-white">
                  The <span className="gradient-text">Journey</span>
                </h2>
              </div>

              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-border" />

                <div className="flex flex-col gap-8">
                  {timeline.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className="flex gap-6 relative"
                    >
                      {/* Dot */}
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-2 border-dark"
                        style={{ backgroundColor: item.color }}
                      >
                        <FiMic size={14} className="text-dark" />
                      </div>

                      {/* Content */}
                      <div className="bg-card border border-border rounded-2xl p-5 flex-1 hover:border-primary/30 transition-all duration-300">
                        <span
                          className="text-xs font-black uppercase tracking-widest mb-1 block"
                          style={{ color: item.color }}
                        >
                          {item.year}
                        </span>
                        <h4 className="text-white font-heading font-bold text-base mb-2">
                          {item.title}
                        </h4>
                        <p className="text-muted text-sm leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Press Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-8">
                <FiAward size={22} className="text-primary" />
                <h2 className="text-2xl font-heading font-black text-white">
                  Press & <span className="gradient-text">Recognition</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {pressFeatures.map((press, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="bg-card border border-border rounded-2xl p-6"
                  >
                    <div className={`${press.bg} ${press.text} text-sm font-black px-4 py-2 rounded-lg inline-block mb-4`}>
                      {press.outlet}
                    </div>
                    <p className="text-muted text-sm leading-relaxed">
                      {press.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            {/* Quick Facts */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h4 className="text-white font-heading font-bold text-base mb-5">
                Quick Facts
              </h4>
              {[
                { label: "Role", value: "Financial Journalist" },
                { label: "Founded", value: "IndiaPodcasts, 2020" },
                { label: "Episodes", value: "100+" },
                { label: "Listeners", value: "50,000+" },
                { label: "Platforms", value: "6 Platforms" },
                { label: "Categories", value: "4 Categories" },
              ].map((fact, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between py-3 border-b border-border last:border-0"
                >
                  <span className="text-muted text-sm">{fact.label}</span>
                  <span className="text-white text-sm font-semibold">
                    {fact.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Media Kit */}
            <div className="bg-gradient-to-br from-primary/15 to-card border border-primary/30 rounded-2xl p-6 text-center">
              <FiDownload size={28} className="text-primary mx-auto mb-3" />
              <h4 className="text-white font-bold text-base mb-2">
                Media Kit
              </h4>
              <p className="text-muted text-xs leading-relaxed mb-4">
                Download Anku Goyal's official media kit for press and
                collaboration enquiries.
              </p>
              <button className="btn-primary w-full text-sm gap-2">
                <FiDownload size={14} />
                Download Media Kit
              </button>
            </div>

            {/* Invite to Podcast */}
            <div className="bg-card border border-border rounded-2xl p-6 text-center">
              <FiMic size={28} className="text-primary mx-auto mb-3" />
              <h4 className="text-white font-bold text-base mb-2">
                Invite as Guest
              </h4>
              <p className="text-muted text-xs leading-relaxed mb-4">
                Want to collaborate or invite Anku to your podcast?
              </p>
              <Link to="/contact" className="btn-outline w-full text-sm">
                Get In Touch
              </Link>
            </div>
          </motion.div>
        </div>
      </Container>
    </>
  );
};

export default Founder;