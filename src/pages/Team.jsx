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
  FiMail,
} from "react-icons/fi";
import { team } from "@data/team";
import generateMediaKit from "@utils/generateMediaKit";
import { SOCIAL_LINKS } from "@utils/constants";
import SEOHead from "@components/seo/SEOHead";
import Container from "@components/ui/Container";
import Avatar from "@components/ui/Avatar";
import Button from "@components/ui/Button";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTeam } from "@store/slices/teamSlice";
import { fetchFounder } from "@store/slices/founderSlice";
import Spinner from "@components/ui/Spinner";

// Timeline data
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
    title: "Featured on Moneycontrol & Brut.",
    desc: "IndiaPodcasts was featured on Moneycontrol and Brut. India — two of India's most respected media platforms.",
    color: "#8B5CF6",
  },
  {
    year: "2023",
    title: "Crossed 50,000 Listeners",
    desc: "The IndiaPodcasts community grew to over 50,000 active listeners across all platforms.",
    color: "#EF4444",
  },
  {
    year: "2024",
    title: "Multi-Platform Expansion",
    desc: "Expanded to Spotify, JioSaavn, Apple Podcasts, Spreaker, Google Podcasts and Castbox.",
    color: "#F5C518",
  },
];

// Social icon map
const socialIconMap = {
  linkedin: <FiLinkedin size={15} />,
  twitter: <FiTwitter size={15} />,
  instagram: <FiInstagram size={15} />,
};

// Team Member Card
const TeamCard = ({ member, i }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: i * 0.08 }}
    whileHover={{ y: -6 }}
    className="bg-card border border-border rounded-2xl p-6 flex flex-col items-center text-center group hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300"
  >
    <Avatar
      src={member.photo.url || member.photo}
      alt={member.name}
      size="2xl"
      className="mb-4 group-hover:border-primary transition-all duration-300"
    />
    <h4 className="text-white font-heading font-bold text-lg mb-1 group-hover:text-primary transition-colors">
      {member.name}
    </h4>
    <p className="text-primary text-xs font-semibold uppercase tracking-wide mb-3">
      {member.role}
    </p>
    <p className="text-muted text-xs leading-relaxed mb-5">{member.bio}</p>

    {/* Social */}
    <div className="flex items-center gap-3 mt-auto">
      {["linkedin", "twitter", "instagram"].map(
        (platform) =>
          member[platform] && (
            <a
              key={platform}
              href={member[platform]}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all"
            >
              {socialIconMap[platform]}
            </a>
          )
      )}
    </div>
  </motion.div>
);

const Team = () => {
  const dispatch = useDispatch();
  const { all: team, loading: teamLoading } = useSelector((state) => state.team);
  const { data: founderData, loading: founderLoading } = useSelector((state) => state.founder);

  useEffect(() => {
    dispatch(fetchTeam());
    dispatch(fetchFounder());
  }, [dispatch]);


  
 

  // Use fallback data while API loads
  const founder = founderData || {
    name: "Anku Goyal",
    title: "Financial Journalist & Founder, IndiaPodcasts",
    bio: "Anku Goyal is a Financial Journalist who founded IndiaPodcasts in 2020 with a single vision — to give every voice a platform.",
    photo: { url: "https://media.licdn.com/dms/image/v2/C4D03AQH2QrSEpcpJiA/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1602722396986?e=1786579200&v=beta&t=34NQpkii6p5DBjF_OSLpQr2LnZLGVZW31iOj4_PPNXQ" },
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    instagram: "https://instagram.com",
    milestones: [
      { year: "2020", title: "Founded IndiaPodcasts", description: "Launched IndiaPodcasts as a National Audio-Video Podcast Channel.", color: "#F5C518" },
      { year: "2021", title: "First 50 Episodes", description: "Crossed the 50-episode milestone.", color: "#10B981" },
      { year: "2022", title: "Featured on Moneycontrol & Brut.", description: "Featured on two of India's most respected media platforms.", color: "#8B5CF6" },
      { year: "2023", title: "Crossed 50,000 Listeners", description: "The community grew to over 50,000 active listeners.", color: "#EF4444" },
      { year: "2024", title: "Multi-Platform Expansion", description: "Expanded to 6 major podcast platforms.", color: "#F5C518" },
    ],
    quickFacts: [
      { label: "Role", value: "Financial Journalist" },
      { label: "Founded", value: "2020" },
      { label: "Episodes", value: "100+" },
      { label: "Listeners", value: "50,000+" },
      { label: "Platforms", value: "6 Platforms" },
    ],
  };

  const fallbackTeam = [
    { _id: "1", name: "Chetna Chauhan", role: "Content Producer", photo: { url: "https://indiapodcasts.in/wp-content/uploads/elementor/thumbs/Chetna-Chauhan-paj4ke423oz41lfkv6q75dutoe4kf7otj8arv98u80.jpg" }, bio: "Chetna handles content production and ensures every episode is polished.", linkedin: "", twitter: "", instagram: "" },
    { _id: "2", name: "Manish Kushalka", role: "Video Editor", photo: { url: "https://indiapodcasts.in/wp-content/uploads/elementor/thumbs/Manish-Kushalka-paj4gy1d1k99h2fszp3g095z9j447609266oiqct1c.jpg" }, bio: "Manish brings the visual storytelling of IndiaPodcasts to life.", linkedin: "", twitter: "", instagram: "" },
    { _id: "3", name: "Shreya Tiwari", role: "Social Media Manager", photo: { url: "https://indiapodcasts.in/wp-content/uploads/elementor/thumbs/Shreeya-Tiwari-p6fcb9lwtc1igg68fo2sr3buoct0cqc7e2s2zvdzi8.jpg" }, bio: "Shreya manages IndiaPodcasts presence across all social media platforms.", linkedin: "", twitter: "", instagram: "" },
    { _id: "4", name: "Karan Kapoor", role: "Audio Engineer", photo: { url: "https://indiapodcasts.in/wp-content/uploads/elementor/thumbs/Karan-Kapoor-p6fcbbhl70433o3i4ow1w2urv4jqs4jo2c31yfb75s.jpg" }, bio: "Karan ensures every episode sounds crystal clear.", linkedin: "", twitter: "", instagram: "" },
    { _id: "5", name: "Shamik Mukhrji", role: "Research Analyst", photo: { url: "https://indiapodcasts.in/wp-content/uploads/elementor/thumbs/SHAMIK-MUKHERJI-p6fcbg6s56aippwod8x6qjo2u1wkum2bqzchct48ao.jpg" }, bio: "Shamik dives deep into research to bring credibility to every episode.", linkedin: "", twitter: "", instagram: "" },
    { _id: "6", name: "Rajesh Sonar", role: "Operations Manager", photo: { url: "https://indiapodcasts.in/wp-content/uploads/elementor/thumbs/Rajesh-Sonar-p6fcbf8xyc98e3y1iqik61wm8o17mwyleuozvj5mgw.jpg" }, bio: "Rajesh keeps the IndiaPodcasts machine running smoothly.", linkedin: "", twitter: "", instagram: "" },
    { _id: "7", name: "Ashish Tripathi", role: "Web Developer", photo: { url: "https://indiapodcasts.in/wp-content/uploads/elementor/thumbs/Ashish-Tripathi-p6fcbajr062ss24va6hfbl3b9qodkffxq7fkh5clc0.jpg" }, bio: "Ashish manages the technical infrastructure.", linkedin: "", twitter: "", instagram: "" },
  ];

  const members = team.length > 0 ? team : fallbackTeam;

  // console.log("Team", team)
  // console.log("Members", members)

  return (
    <>
      <SEOHead
        title="Our Team & Founder"
        description="Meet Anku Goyal, the founder of IndiaPodcasts, and the passionate team behind India's leading podcast network."
      />

      {/* Hero */}
      <div className="relative bg-darker/60 border-b border-border overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        </div>
        <Container className="py-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest block mb-3">
              The People
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-3">
              Our{" "}
              <span className="gradient-text">Team & Founder</span>
            </h1>
            <p className="text-muted text-lg max-w-xl">
              Meet the passionate individuals behind India's most impactful
              podcast network — from the founder's vision to the team that
              brings it to life every day.
            </p>
          </motion.div>
        </Container>
      </div>

      <Container className="py-14">

        {/* ======================== */}
        {/* FOUNDER SECTION */}
        {/* ======================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          {/* Section Label */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-primary rounded-full" />
            <h2 className="text-2xl font-heading font-black text-white">
              Meet the <span className="gradient-text">Founder</span>
            </h2>
          </div>

          {/* Founder Card */}
          <div className="bg-gradient-to-br from-primary/10 via-card to-card border border-primary/30 rounded-3xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

              {/* Left — Photo + Quick Actions */}
              {/* Left — Photo + Quick Actions */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center gap-6"
              >
                {/* Photo + Badge */}
                <div className="relative flex flex-col items-center">
                  {/* Glow ring */}
                  <div className="w-48 h-48 rounded-full bg-primary/20 absolute -inset-2 blur-xl pointer-events-none" />

                  {/* Photo */}
                  <div className="relative w-44 h-44 rounded-full overflow-hidden border-4 border-primary shadow-2xl shadow-primary/30 z-10">
                    <img
                      src={founder.photo.url}
                      alt={founder.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          founder.name
                        )}&background=F5C518&color=0D0D0D&size=200`;
                      }}
                    />
                  </div>

                  {/* Founder Badge — below photo, not overlapping */}
                  <div className="mt-3 bg-primary text-dark text-xs font-black px-5 py-2 rounded-full shadow-lg tracking-wide uppercase z-10">
                    Founder & Host
                  </div>
                </div>

                {/* Name + Title — centered under photo */}
                <div className="text-center">
                  <p className="text-white font-heading font-black text-xl mb-0.5">
                    {founder.name}
                  </p>
                  <p className="text-primary text-xs font-semibold uppercase tracking-widest">
                    Financial Journalist
                  </p>
                </div>

                {/* Social Links */}
                <div className="flex items-center gap-3">
                  {[
                    {
                      key: "youtube",
                      icon: <FiYoutube size={16} />,
                      url: SOCIAL_LINKS.youtube,
                    },
                    {
                      key: "linkedin",
                      icon: <FiLinkedin size={16} />,
                      url: founder.linkedin,
                    },
                    {
                      key: "twitter",
                      icon: <FiTwitter size={16} />,
                      url: founder.twitter,
                    },
                    {
                      key: "instagram",
                      icon: <FiInstagram size={16} />,
                      url: founder.instagram,
                    },
                  ].map((s) => (
                    <a
                      key={s.key}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all duration-300 hover:scale-110"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>

                {/* Quick Facts */}
                <div className="w-full bg-darker/60 border border-border rounded-2xl p-5">
                  <p className="text-white text-xs font-bold uppercase tracking-widest mb-4">
                    Quick Facts
                  </p>
                  {[
                    { label: "Role", value: "Financial Journalist" },
                    { label: "Founded", value: "2020" },
                    { label: "Episodes", value: "100+" },
                    { label: "Listeners", value: "50,000+" },
                    { label: "Platforms", value: "6 Platforms" },
                  ].map((fact, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between py-2.5 border-b border-border/60 last:border-0"
                    >
                      <span className="text-muted text-xs">{fact.label}</span>
                      <span className="text-primary text-xs font-bold">
                        {fact.value}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Right — Bio + Timeline + Press + Actions */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="lg:col-span-2">
                {/* Name + Title */}
                <h3 className="text-3xl md:text-4xl font-heading font-black text-white mb-1">
                  {founder.name}
                </h3>
                <p className="text-primary font-semibold text-sm mb-5 uppercase tracking-widest">
                  {founder.role}
                </p>

                {/* Bio */}
                <p className="text-gray-300 leading-relaxed mb-4">
                  Anku Goyal is a Financial Journalist who founded IndiaPodcasts
                  in 2020 with a single vision — to give every voice a platform.
                  With a background in financial journalism and a passion for
                  authentic storytelling, she has built India's premier
                  independent podcast network from the ground up.
                </p>
                <p className="text-gray-300 leading-relaxed mb-6">
                  Featured on Moneycontrol and Brut. India, Anku brings together
                  voices from Health & Lifestyle, Finance, Politics, and Art &
                  Entertainment — creating conversations that matter to every
                  Indian.
                </p>

                {/* Press Badges */}
                <div className="flex items-center gap-3 mb-8 flex-wrap">
                  <span className="text-muted text-sm">Featured on:</span>
                  <div className="bg-white text-black text-xs font-bold px-3 py-1.5 rounded">
                    moneycontrol
                  </div>
                  <div className="bg-black text-white text-xs font-bold px-3 py-1.5 rounded border border-white/30">
                    Brut.
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 mb-10">
                  <a
                    href="mailto:contact@indiapodcasts.in"
                    className="btn-primary gap-2 text-sm"
                  >
                    <FiMail size={15} />
                    Get In Touch
                  </a>
                  <button
                    onClick={() => generateMediaKit(founderData)}
                    className="btn-outline gap-2 text-sm"
                  >
                    <FiDownload size={15} />
                    Download Media Kit
                  </button>
                  <Link to="/contact" className="btn-outline gap-2 text-sm">
                    <FiMic size={15} />
                    Invite as Guest
                  </Link>
                </div>

                {/* Journey Timeline */}
                <div>
                  <div className="flex items-center gap-2 mb-5">
                    <FiCalendar size={16} className="text-primary" />
                    <p className="text-white font-heading font-bold text-base">
                      The Journey
                    </p>
                  </div>

                  <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />

                    <div className="flex flex-col gap-5">
                      {timeline.map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: i * 0.08 }}
                          className="flex gap-5 relative"
                        >
                          {/* Dot */}
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-2 border-dark"
                            style={{ backgroundColor: item.color }}
                          >
                            <FiMic size={12} className="text-dark" />
                          </div>

                          {/* Content */}
                          <div className="bg-darker/60 border border-border rounded-xl p-4 flex-1 hover:border-primary/30 transition-all duration-300">
                            <span
                              className="text-xs font-black uppercase tracking-widest mb-1 block"
                              style={{ color: item.color }}
                            >
                              {item.year}
                            </span>
                            <h4 className="text-white font-semibold text-sm mb-1">
                              {item.title}
                            </h4>
                            <p className="text-muted text-xs leading-relaxed">
                              {item.desc}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div >
        </motion.div >

        {/* ======================== */}
        {/* TEAM SECTION */}
        {/* ======================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Section Label */}
          <div className="flex items-center gap-3 mb-3">
            <div className="w-1 h-8 bg-primary rounded-full" />
            <h2 className="text-2xl font-heading font-black text-white">
              The <span className="gradient-text">Team</span>
            </h2>
          </div>
          <p className="text-muted text-base mb-10 ml-5">
            The talented individuals who make IndiaPodcasts happen every day
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {members.map((member, i) => (
              <TeamCard key={member.id} member={member} i={i} />
            ))}
          </div>
        </motion.div>

        {/* ======================== */}
        {/* JOIN THE TEAM CTA */}
        {/* ======================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-br from-primary/15 via-card to-card border border-primary/30 rounded-3xl p-10 text-center"
        >
          <div className="w-16 h-16 bg-primary/20 border border-primary/40 rounded-full flex items-center justify-center mx-auto mb-5">
            <FiMic size={28} className="text-primary" />
          </div>
          <h3 className="text-2xl md:text-3xl font-heading font-black text-white mb-3">
            Want to Join the{" "}
            <span className="gradient-text">IndiaPodcasts</span> Family?
          </h3>
          <p className="text-muted text-base max-w-lg mx-auto mb-8 leading-relaxed">
            Whether you want to be a guest, collaborate, or be part of our
            growing team — we'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button variant="primary" size="lg" className="gap-2">
                <FiMail size={18} />
                Get In Touch
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg" className="gap-2">
                <FiMic size={18} />
                Be a Guest
              </Button>
            </Link>
          </div>
        </motion.div>

      </Container >
    </>
  );
};

export default Team;