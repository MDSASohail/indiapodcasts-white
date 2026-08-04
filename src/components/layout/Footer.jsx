import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiYoutube,
  FiInstagram,
  FiTwitter,
  FiFacebook,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiSearch,
} from "react-icons/fi";
import { SOCIAL_LINKS, LISTEN_ON, FOOTER_LINKS } from "@utils/constants";
import Container from "@components/ui/Container";
import logo from "@assets/images/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialIcons = {
    youtube: <FiYoutube size={18} />,
    instagram: <FiInstagram size={18} />,
    twitter: <FiTwitter size={18} />,
    facebook: <FiFacebook size={18} />,
    linkedin: <FiLinkedin size={18} />,
  };

  return (
    <footer className="bg-darker border-t border-border mt-20">
      <Container className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">

          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/">
              <img
                src={logo}
                alt="IndiaPodcasts"
                className="h-10 w-auto object-contain mb-4"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "block";
                }}
              />
              <span
                className="hidden text-white font-heading font-bold text-xl mb-4 block"
                style={{ display: "none" }}
              >
                India<span className="text-primary">Podcasts</span>
              </span>
            </Link>
            <p className="text-muted text-sm leading-relaxed mb-4">
              A National Audio-Video Podcast Channel. Voices that Influence &
              Inspire. Founded by{" "}
              <Link to="/founder" className="text-primary hover:underline">
                Anku Goyal
              </Link>{" "}
              in 2020.
            </p>

            {/* Listen On */}
            <p className="text-white text-xs font-semibold uppercase tracking-widest mb-3">
              Listen On
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {LISTEN_ON.map((platform) => (
                <a
                  key={platform.id}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-card border border-border text-muted hover:text-primary hover:border-primary transition-all duration-200"
                >
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: platform.color }}
                  />
                  {platform.label}
                </a>
              ))}
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 flex-wrap">
              {Object.entries(SOCIAL_LINKS).map(([platform, url]) => (
                <motion.a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -2 }}
                  className="w-9 h-9 rounded-full bg-card border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all duration-300"
                >
                  {socialIcons[platform]}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {FOOTER_LINKS.map((col) => (
            <div key={col.heading}>
              <h4 className="text-white font-heading font-semibold text-sm uppercase tracking-widest mb-5">
                {col.heading}
              </h4>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-muted text-sm hover:text-primary transition-colors duration-200 flex items-center gap-1.5 group"
                    >
                      <span className="w-1 h-1 rounded-full bg-border group-hover:bg-primary transition-colors flex-shrink-0" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Column */}
          <div>
            <h4 className="text-white font-heading font-semibold text-sm uppercase tracking-widest mb-5">
              Contact
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3 text-muted text-sm">
                <FiMail size={15} className="text-primary mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:contact@indiapodcasts.in"
                  className="hover:text-primary transition-colors"
                >
                  contact@indiapodcasts.in
                </a>
              </li>
              <li className="flex items-start gap-3 text-muted text-sm">
                <FiMapPin size={15} className="text-primary mt-0.5 flex-shrink-0" />
                <span>New Delhi, India</span>
              </li>
            </ul>

            {/* Search Link */}
            <div className="mt-6">
              <Link
                to="/search"
                className="flex items-center gap-2 text-muted text-sm hover:text-primary transition-colors group"
              >
                <FiSearch size={15} className="text-primary" />
                Search Content
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted text-sm text-center">
            © {currentYear} IndiaPodcasts. All rights reserved. Founded by{" "}
            <Link to="/founder" className="text-primary hover:underline">
              Anku Goyal
            </Link>
            .
          </p>
          <div className="flex items-center gap-6">
            <p className="text-muted text-xs italic">
              "We Hear What You Want To Say"
            </p>
            <div className="flex items-center gap-4">
              <Link
                to="/privacy-policy"
                className="text-muted text-xs hover:text-primary transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms-of-service"
                className="text-muted text-xs hover:text-primary transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;