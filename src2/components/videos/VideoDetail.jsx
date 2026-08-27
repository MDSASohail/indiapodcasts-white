import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiCalendar,
  FiEye,
  FiShare2,
  FiYoutube,
  FiPlay,
} from "react-icons/fi";
import {
  getCatColor,
  getCatLabel,
  resolveDate,
  resolveImageUrl,
} from "@components/home/FeaturedEpisodes";
import { formatDate } from "@utils/helpers";


import VideoPlayer from "./VideoPlayer";
import Container from "@components/ui/Container";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";

const VideoDetail = ({ video }) => {
  const catColor = getCatColor(video.category);
  const catLabel = getCatLabel(video.category);
  const date = resolveDate(video);
  const youtubeId = video.youtubeId || "";

  const views =
    typeof video.views === "string"
      ? video.views
      : typeof video.views === "number"
        ? `${video.views}`
        : "0";

  // Related videos from redux store
  const { all } = useSelector((state) => state.videos);
  
  // Show ALL other videos - sorted by date
  const related = all
    .filter((v) => (v._id || v.id) !== (video._id || video.id))
    .sort((a, b) => new Date(resolveDate(b)) - new Date(resolveDate(a)))
    .slice(0, 10);

    console.log("Related ", related)

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: video.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard!");
    }
  };

  const getRelatedThumbnail = (v) => {
    if (v.thumbnail?.url) return v.thumbnail.url;
    if (typeof v.thumbnail === "string") return v.thumbnail;
    return `https://img.youtube.com/vi/${v.youtubeId || "rKrfrQ3byco"}/mqdefault.jpg`;
  };

  return (
    <div className="py-10">
      <Container>
        {/* Back */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            to="/videos"
            className="inline-flex items-center gap-2 text-muted hover:text-primary transition-colors text-sm"
          >
            <FiArrowLeft size={16} />
            Back to Videos
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            {/* Video Player */}
            <VideoPlayer youtubeUrl={video.youtubeUrl || ""} title={video.title || ""} />

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3 mt-6 mb-4">
              <span
                className="text-xs font-bold px-3 py-1 rounded-full"
                style={{
                  backgroundColor: `${catColor}25`,
                  color: catColor,
                  border: `1px solid ${catColor}50`,
                }}
              >
                {catLabel}
              </span>
              <div className="flex items-center gap-1.5 text-muted text-xs">
                <FiEye size={11} />
                <span>{views} views</span>
              </div>
              <div className="flex items-center gap-1.5 text-muted text-xs">
                <FiCalendar size={11} />
                <span>{date ? formatDate(date) : ""}</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-heading font-black text-white mb-4 leading-tight">
              {video.title || ""}
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed">
              {video.description || ""}
            </p>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {/* Actions */}
            <div className="bg-card border border-border rounded-2xl p-6 flex flex-col gap-3">
              <h4 className="text-white font-heading font-bold text-base mb-1">
                Actions
              </h4>
              {youtubeId && (
                <a
                  href={`https://www.youtube.com/watch?v=${youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-3 rounded-full transition-all duration-200"
                >
                  <FiYoutube size={18} />
                  Watch on YouTube
                </a>
              )}
              <button
                onClick={handleShare}
                className="w-full btn-outline flex items-center justify-center gap-2"
              >
                <FiShare2 size={16} />
                Share Video
              </button>
            </div>

            {/* Related Videos */}
            {/* Related Videos - scrollable */}
            {related.length > 0 && (
              <div className="bg-card border border-border rounded-2xl overflow-hidden">
                <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                  <h4 className="text-white font-heading font-bold text-base">
                    More Videos
                  </h4>
                  <span className="text-muted text-xs bg-border px-2 py-1 rounded-full">
                    {related.length}
                  </span>
                </div>
                <div
                  className="overflow-y-auto"
                  style={{ maxHeight: "420px" }}
                >
                  {related.map((v, i) => {
                    const vThumb = getRelatedThumbnail(v);
                    const vDate = resolveDate(v);
                    const vCatColor = getCatColor(v.category);
                    const isActive = (v._id || v.id) === (video._id || video.id);
                    return (
                      <Link
                        key={v._id || v.id || i}
                        to={`/watch/${v.slug || ""}?type=video`}
                      >
                        <motion.div
                          whileHover={{ backgroundColor: "rgba(245,197,24,0.05)" }}
                          className={`flex gap-3 p-4 border-b border-border/50 last:border-0 transition-colors ${isActive ? "bg-primary/5 border-l-2 border-l-primary" : ""
                            }`}
                        >
                          {/* Thumbnail */}
                          <div
                            className="flex-shrink-0 rounded-xl overflow-hidden relative"
                            style={{ width: "88px", aspectRatio: "16/9" }}
                          >
                            <img
                              src={vThumb}
                              alt={v.title || ""}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.target.src = `https://picsum.photos/seed/${v._id}/400/225`;
                              }}
                            />
                            <div className="absolute bottom-1 right-1 bg-red-600/90 rounded px-1 py-0.5">
                              <FiPlay size={8} className="text-white" />
                            </div>
                          </div>

                          {/* Info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 mb-1">
                              <span
                                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                                style={{ backgroundColor: vCatColor }}
                              />
                              <span
                                className="text-xs font-semibold truncate"
                                style={{ color: vCatColor }}
                              >
                                {getCatLabel(v.category)}
                              </span>
                            </div>
                            <p className={`text-xs font-semibold leading-snug line-clamp-2 mb-1.5 ${isActive ? "text-primary" : "text-white"
                              }`}>
                              {v.title || ""}
                            </p>
                            {vDate && (
                              <p className="text-muted text-xs flex items-center gap-1">
                                <FiCalendar size={9} />
                                {formatDate(vDate)}
                              </p>
                            )}
                          </div>
                        </motion.div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </Container>
    </div>
  );
};

export default VideoDetail;




// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import {
//   FiArrowLeft,
//   FiCalendar,
//   FiEye,
//   FiShare2,
//   FiYoutube,
// } from "react-icons/fi";
// import { formatDate } from "@utils/helpers";
// import {
//   getCatColor,
//   getCatLabel,
//   resolveDate,
// } from "@components/home/FeaturedEpisodes";
// import VideoPlayer from "./VideoPlayer";
// import Container from "@components/ui/Container";
// import toast from "react-hot-toast";
// import { useSelector } from "react-redux";

// const VideoDetail = ({ video }) => {
//   const catColor = getCatColor(video.category);
//   const catLabel = getCatLabel(video.category);
//   const date = resolveDate(video);
//   const youtubeId = video.youtubeId || "";

//   const views =
//     typeof video.views === "string"
//       ? video.views
//       : typeof video.views === "number"
//       ? `${video.views}`
//       : "0";

//   // Related videos from redux store
//   const { all } = useSelector((state) => state.videos);
//   const related = all
//     .filter((v) => {
//       const vCatSlug =
//         typeof v.category === "object" ? v.category?.slug : v.category;
//       const thisCatSlug =
//         typeof video.category === "object"
//           ? video.category?.slug
//           : video.category;
//       return (
//         vCatSlug === thisCatSlug &&
//         (v._id || v.id) !== (video._id || video.id)
//       );
//     })
//     .slice(0, 3);

//   const handleShare = () => {
//     if (navigator.share) {
//       navigator.share({ title: video.title, url: window.location.href });
//     } else {
//       navigator.clipboard.writeText(window.location.href);
//       toast.success("Link copied to clipboard!");
//     }
//   };

//   const getRelatedThumbnail = (v) => {
//     if (v.thumbnail?.url) return v.thumbnail.url;
//     if (typeof v.thumbnail === "string") return v.thumbnail;
//     return `https://img.youtube.com/vi/${v.youtubeId || "rKrfrQ3byco"}/mqdefault.jpg`;
//   };

//   return (
//     <div className="py-10">
//       <Container>
//         {/* Back */}
//         <motion.div
//           initial={{ opacity: 0, x: -20 }}
//           animate={{ opacity: 1, x: 0 }}
//           className="mb-8"
//         >
//           <Link
//             to="/videos"
//             className="inline-flex items-center gap-2 text-muted hover:text-primary transition-colors text-sm"
//           >
//             <FiArrowLeft size={16} />
//             Back to Videos
//           </Link>
//         </motion.div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
//           {/* Main */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//             className="lg:col-span-2"
//           >
//             {/* Video Player */}
//             <VideoPlayer youtubeUrl={video.youtubeUrl || ""} title={video.title || ""} />

//             {/* Meta */}
//             <div className="flex flex-wrap items-center gap-3 mt-6 mb-4">
//               <span
//                 className="text-xs font-bold px-3 py-1 rounded-full"
//                 style={{
//                   backgroundColor: `${catColor}25`,
//                   color: catColor,
//                   border: `1px solid ${catColor}50`,
//                 }}
//               >
//                 {catLabel}
//               </span>
//               <div className="flex items-center gap-1.5 text-muted text-xs">
//                 <FiEye size={11} />
//                 <span>{views} views</span>
//               </div>
//               <div className="flex items-center gap-1.5 text-muted text-xs">
//                 <FiCalendar size={11} />
//                 <span>{date ? formatDate(date) : ""}</span>
//               </div>
//             </div>

//             {/* Title */}
//             <h1 className="text-3xl md:text-4xl font-heading font-black text-white mb-4 leading-tight">
//               {video.title || ""}
//             </h1>

//             <p className="text-gray-300 text-lg leading-relaxed">
//               {video.description || ""}
//             </p>
//           </motion.div>

//           {/* Sidebar */}
//           <motion.div
//             initial={{ opacity: 0, x: 20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.5, delay: 0.2 }}
//             className="flex flex-col gap-6"
//           >
//             {/* Actions */}
//             <div className="bg-card border border-border rounded-2xl p-6 flex flex-col gap-3">
//               <h4 className="text-white font-heading font-bold text-base mb-1">
//                 Actions
//               </h4>
//               {youtubeId && (
//                 <a
//                   href={`https://www.youtube.com/watch?v=${youtubeId}`}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-3 rounded-full transition-all duration-200"
//                 >
//                   <FiYoutube size={18} />
//                   Watch on YouTube
//                 </a>
//               )}
//               <button
//                 onClick={handleShare}
//                 className="w-full btn-outline flex items-center justify-center gap-2"
//               >
//                 <FiShare2 size={16} />
//                 Share Video
//               </button>
//             </div>

//             {/* Related Videos */}
//             {related.length > 0 && (
//               <div className="bg-card border border-border rounded-2xl p-6">
//                 <h4 className="text-white font-heading font-bold text-base mb-4">
//                   Related Videos
//                 </h4>
//                 <div className="flex flex-col gap-4">
//                   {related.map((v) => (
//                     <Link key={v._id || v.id} to={`/videos/${v.slug || ""}`}>
//                       <motion.div
//                         whileHover={{ x: 4 }}
//                         className="flex gap-3 group"
//                       >
//                         <div
//                           className="relative flex-shrink-0 rounded-xl overflow-hidden"
//                           style={{ width: "96px", aspectRatio: "16/9" }}
//                         >
//                           <img
//                             src={getRelatedThumbnail(v)}
//                             alt={v.title || ""}
//                             className="w-full h-full object-cover"
//                           />
//                         </div>
//                         <div className="flex-1 min-w-0">
//                           <p className="text-white text-xs font-semibold line-clamp-2 group-hover:text-primary transition-colors leading-snug">
//                             {v.title || ""}
//                           </p>
//                           <p className="text-muted text-xs mt-1">
//                             {resolveDate(v) ? formatDate(resolveDate(v)) : ""}
//                           </p>
//                         </div>
//                       </motion.div>
//                     </Link>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </motion.div>
//         </div>
//       </Container>
//     </div>
//   );
// };

// export default VideoDetail;