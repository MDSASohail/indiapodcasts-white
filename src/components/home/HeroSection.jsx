// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import { FiPlay, FiHeadphones } from "react-icons/fi";
// import Button from "@components/ui/Button";

// const stats = [
//   { value: "100+", label: "Episodes" },
//   { value: "50K+", label: "Listeners" },
//   { value: "4", label: "Categories" },
//   { value: "2020", label: "Founded" },
// ];

// const HeroSection = () => {
//   return (
//     <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

//       {/* Video Background */}
//       <div className="absolute inset-0 z-0">
//         <video
//           autoPlay
//           muted
//           loop
//           playsInline
//           className="w-full h-full object-cover"
//           style={{ opacity: 1 }}
//         >
//           <source
//             src="https://www.w3schools.com/html/mov_bbb.mp4"
//             type="video/mp4"
//           />
//         </video>
//         {/* Dark overlays */}
//         <div className="absolute inset-0 bg-dark/70" />
//         <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-dark/60" />
//       </div>

//       {/* Animated glow orbs */}
//       <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
//         <motion.div
//           animate={{ scale: [1, 1.3, 1], opacity: [0.08, 0.15, 0.08] }}
//           transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute -top-32 -left-32 w-80 h-80 bg-primary rounded-full blur-3xl"
//         />
//         <motion.div
//           animate={{ scale: [1.2, 1, 1.2], opacity: [0.06, 0.12, 0.06] }}
//           transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute -bottom-32 -right-32 w-80 h-80 bg-primary rounded-full blur-3xl"
//         />
//       </div>

//       {/* Main Content */}
//       <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">

//         {/* Live badge */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, delay: 0.2 }}
//           className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-5 py-2 mb-8"
//         >
//           <span className="w-2 h-2 bg-primary rounded-full animate-pulse flex-shrink-0" />
//           <span className="text-primary text-sm font-medium tracking-wide">
//             A National Audio-Video Podcast
//           </span>
//         </motion.div>

//         {/* Heading */}
//         <motion.h1
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7, delay: 0.3 }}
//           className="font-heading font-black text-6xl md:text-7xl lg:text-8xl text-white leading-none mb-4"
//         >
//           India
//           <span className="bg-gradient-to-r from-primary to-yellow-300 bg-clip-text text-transparent">
//             Podcasts
//           </span>
//         </motion.h1>

//         {/* Tagline */}
//         <motion.p
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7, delay: 0.4 }}
//           className="text-xl md:text-2xl text-gray-300 font-light italic mb-4"
//         >
//           "We Hear What You Want To Say"
//         </motion.p>

//         {/* Description */}
//         <motion.p
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7, delay: 0.5 }}
//           className="text-muted text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed"
//         >
//           Voices that Influence & Inspire. Covering Health, Finance, Politics,
//           and Art & Entertainment. Founded by{" "}
//           <span className="text-primary font-semibold">Anku Goyal</span> in 2020.
//         </motion.p>

//         {/* CTA Buttons */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7, delay: 0.6 }}
//           className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
//         >
//           <Link to="/episodes">
//             <Button variant="primary" size="lg" className="gap-2 min-w-[160px]">
//               <FiHeadphones size={20} />
//               Listen Now
//             </Button>
//           </Link>
//           <Link to="/videos">
//             <Button variant="outline" size="lg" className="gap-2 min-w-[160px]">
//               <FiPlay size={20} />
//               Watch Videos
//             </Button>
//           </Link>
//         </motion.div>

//         {/* Stats Grid */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7, delay: 0.7 }}
//           className="grid grid-cols-4 gap-4 w-full max-w-2xl mx-auto"
//         >
//           {stats.map((stat, i) => (
//             <motion.div
//               key={i}
//               whileHover={{ scale: 1.06 }}
//               className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-3 py-5 flex flex-col items-center"
//             >
//               <span className="text-primary font-heading font-black text-2xl md:text-3xl leading-none">
//                 {stat.value}
//               </span>
//               <span className="text-muted text-xs mt-2 text-center">
//                 {stat.label}
//               </span>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>

     
      
//     </section>
//   );
// };

// export default HeroSection;




import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiPlay, FiHeadphones } from "react-icons/fi";
import Button from "@components/ui/Button";

const stats = [
  { value: "100+", label: "Episodes" },
  { value: "50K+", label: "Listeners" },
  { value: "4", label: "Categories" },
  { value: "2020", label: "Founded" },
];

const HeroSection = () => {
  const playerRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    // Load YouTube IFrame API
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    const firstScript = document.getElementsByTagName("script")[0];
    firstScript.parentNode.insertBefore(tag, firstScript);

    // Initialize player when API is ready
    window.onYouTubeIframeAPIReady = () => {
      playerRef.current = new window.YT.Player("yt-bg-player", {
        videoId: "t0xEXXIbIZ0",
        playerVars: {
          autoplay: 1,
          mute: 1,
          loop: 1,
          playlist: "t0xEXXIbIZ0",
          controls: 0,
          showinfo: 0,
          rel: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          playsinline: 1,
          disablekb: 1,
          fs: 0,
        },
        events: {
          onReady: (e) => {
            e.target.mute();
            e.target.playVideo();
          },
          onStateChange: (e) => {
            // Keep looping
            if (e.data === window.YT.PlayerState.ENDED) {
              e.target.playVideo();
            }
          },
        },
      });
    };

    // If API already loaded (e.g. hot reload)
    if (window.YT && window.YT.Player) {
      window.onYouTubeIframeAPIReady();
    }

    return () => {
      if (playerRef.current) {
        playerRef.current.destroy();
      }
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* YouTube Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* YouTube iframe */}
        <div
          className="absolute"
          style={{
            // Oversized to hide YouTube controls/borders and cover all screen sizes
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "calc(100% + 200px)",
            height: "calc(100% + 200px)",
            minWidth: "calc(177.78vh)",  // 16:9 aspect ratio
            minHeight: "calc(56.25vw)", // 16:9 aspect ratio
          }}
        >
          <div
            id="yt-bg-player"
            style={{ width: "100%", height: "100%" }}
          />
        </div>

        {/* Overlays */}
        <div className="absolute inset-0 bg-dark/65 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/10 to-dark/50 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/60 via-transparent to-dark/60 z-10" />
      </div>

      {/* Animated glow orbs */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-32 w-80 h-80 bg-primary rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.06, 0.12, 0.06] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-32 -right-32 w-80 h-80 bg-primary rounded-full blur-3xl"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-20 w-full max-w-5xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">

        {/* Live badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-5 py-2 mb-8"
        >
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse flex-shrink-0" />
          <span className="text-primary text-sm font-medium tracking-wide">
            A National Audio-Video Podcast
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="font-heading font-black text-6xl md:text-7xl lg:text-8xl text-white leading-none mb-4"
        >
          India
          <span className="bg-gradient-to-r from-primary to-yellow-300 bg-clip-text text-transparent">
            Podcasts
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-300 font-light italic mb-4"
        >
          "We Hear What You Want To Say"
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-muted text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Voices that Influence & Inspire. Covering Health, Finance, Politics,
          and Art & Entertainment. Founded by{" "}
          <span className="text-primary font-semibold">Anku Goyal</span> in
          2020.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link to="/episodes">
            <Button variant="primary" size="lg" className="gap-2 min-w-[160px]">
              <FiHeadphones size={20} />
              Listen Now
            </Button>
          </Link>
          <Link to="/videos">
            <Button variant="outline" size="lg" className="gap-2 min-w-[160px]">
              <FiPlay size={20} />
              Watch Videos
            </Button>
          </Link>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="grid grid-cols-4 gap-4 w-full max-w-2xl mx-auto"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.06 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-3 py-5 flex flex-col items-center"
            >
              <span className="text-primary font-heading font-black text-2xl md:text-3xl leading-none">
                {stat.value}
              </span>
              <span className="text-muted text-xs mt-2 text-center">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      
    </section>
  );
};

export default HeroSection;