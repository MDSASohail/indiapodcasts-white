import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiMail,
  FiMapPin,
  FiMessageCircle,
  FiYoutube,
  FiInstagram,
  FiTwitter,
  FiFacebook,
  FiLinkedin,
  
} from "react-icons/fi";
import { FaSpotify } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { SOCIAL_LINKS, WHATSAPP_NUMBER } from "@utils/constants";
import ContactForm from "@components/contact/ContactForm";
import GuestPitchForm from "@components/contact/GuestPitchForm";
import SEOHead from "@components/seo/SEOHead";
import Container from "@components/ui/Container";

const tabs = [
  { id: "contact", label: "Contact Us" },
  { id: "pitch", label: "Be a Guest" },
];

const socialIcons = {
  youtube: <FiYoutube size={18} />,
  instagram: <FiInstagram size={18} />,
  twitter: <FiTwitter size={18} />,
  facebook: <FiFacebook size={18} />,
  linkedin: <FiLinkedin size={18} />,
  spotify: <FaSpotify size={18} />
};

const Contact = () => {
  const [activeTab, setActiveTab] = useState("contact");

  return (
    <>
      <SEOHead
        title="Contact Us"
        description="Get in touch with IndiaPodcasts. Send us a message or pitch to be a guest on the show."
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
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest block mb-3">
              Contact
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-3">
              Let's{" "}
              <span className="gradient-text">Connect</span>
            </h1>
            <p className="text-muted text-lg max-w-xl">
              Have a question, collaboration idea, or want to be a guest? We'd
              love to hear from you.
            </p>
          </motion.div>
        </Container>
      </div>

      <Container className="py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Left - Forms */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="flex gap-2 mb-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                    activeTab === tab.id
                      ? "bg-primary text-dark"
                      : "bg-card border border-border text-muted hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Form Content */}
            {activeTab === "contact" ? (
              <ContactForm />
            ) : (
              <GuestPitchForm />
            )}
          </div>

          {/* Right - Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {/* Contact Info */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h4 className="text-white font-heading font-bold text-base mb-5">
                Contact Info
              </h4>
              <div className="flex flex-col gap-4">
                <a
                  href="mailto:contact@indiapodcasts.in"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                    <FiMail size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-muted text-xs mb-0.5">Email</p>
                    <p className="text-white text-sm font-medium group-hover:text-primary transition-colors">
                      contact@indiapodcasts.in
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                    <FiMapPin size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-muted text-xs mb-0.5">Location</p>
                    <p className="text-white text-sm font-medium">
                      Kolkata, India
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                    <FiMessageCircle size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-muted text-xs mb-0.5">Response Time</p>
                    <p className="text-white text-sm font-medium">
                      Within 24-48 hours
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-[#25D366]/10 border border-[#25D366]/30 rounded-2xl p-5 hover:bg-[#25D366]/20 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#25D366] flex items-center justify-center flex-shrink-0">
                <FaWhatsapp size={22} className="text-white" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm group-hover:text-[#25D366] transition-colors">
                  Chat on WhatsApp
                </p>
                <p className="text-muted text-xs mt-0.5">
                  Quick responses on WhatsApp
                </p>
              </div>
            </a>

            {/* Social Media */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h4 className="text-white font-heading font-bold text-base mb-5">
                Follow Us
              </h4>
              <div className="flex flex-col gap-3">
                {Object.entries(SOCIAL_LINKS).map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-9 h-9 rounded-xl bg-white/5 border border-border flex items-center justify-center text-muted group-hover:text-primary group-hover:border-primary transition-all">
                      {socialIcons[platform]}
                    </div>
                    <span className="text-muted text-sm capitalize group-hover:text-white transition-colors">
                      {platform === "youtube"
                        ? "YouTube"
                        : platform.charAt(0).toUpperCase() + platform.slice(1)}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </>
  );
};

export default Contact;