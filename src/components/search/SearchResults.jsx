// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import { FiHeadphones, FiPlay, FiFileText, FiClock, FiCalendar, FiZap } from "react-icons/fi";
// import { formatDate, getCategoryColor, getCategoryLabel } from "@utils/helpers";
// import Avatar from "@components/ui/Avatar";
// import Spinner from "@components/ui/Spinner";


// const ResultSection = ({ title, icon, items, type }) => {
//   if (!items || items.length === 0) return null;

//   const getLink = (item) => {
//     if (type === "episodes") return `/episodes/${item.slug}`;
//     if (type === "videos") return `/videos/${item.slug}`;
//     if (type === "shorts") return `/videos?tab=shorts`;
//     return `/blog/${item.slug}`;
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.4 }}
//       className="mb-10"
//     >
//       <div className="flex items-center gap-2 mb-5">
//         <span className="text-primary">{icon}</span>
//         <h3 className="text-white font-heading font-bold text-lg">
//           {title}{" "}
//           <span className="text-primary text-base">({items.length})</span>
//         </h3>
//       </div>

//       <div className="flex flex-col gap-4">
//         {items.map((item, i) => (
//           <motion.div
//             key={item.id}
//             initial={{ opacity: 0, x: -10 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.3, delay: i * 0.06 }}
//           >
//             <Link to={getLink(item)}>
//               <motion.div
//                 whileHover={{ x: 4 }}
//                 className="bg-card border border-border rounded-2xl p-5 flex gap-5 group hover:border-primary/40 transition-all duration-300"
//               >
//                 {/* Thumbnail */}
//                 <div
//                   className="flex-shrink-0 rounded-xl overflow-hidden"
//                   style={{ width: "100px", aspectRatio: "16/9" }}
//                 >
//                   <img
//                     src={item.thumbnail}
//                     alt={item.title}
//                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
//                   />
//                 </div>

//                 {/* Content */}
//                 <div className="flex-1 min-w-0">
//                   <div className="flex items-center gap-2 mb-1.5">
//                     <span
//                       className="text-xs font-bold px-2 py-0.5 rounded-full"
//                       style={{
//                         backgroundColor: `${getCategoryColor(item.category)}20`,
//                         color: getCategoryColor(item.category),
//                       }}
//                     >
//                       {getCategoryLabel(item.category)}
//                     </span>
//                   </div>
//                   <h4 className="text-white font-semibold text-sm line-clamp-1 group-hover:text-primary transition-colors mb-1">
//                     {item.title}
//                   </h4>
//                   <p className="text-muted text-xs line-clamp-2 leading-relaxed mb-2">
//                     {item.description || item.excerpt}
//                   </p>
//                   <div className="flex items-center gap-3 text-muted text-xs">
//                     {item.duration && (
//                       <span className="flex items-center gap-1">
//                         <FiClock size={10} />
//                         {item.duration}
//                       </span>
//                     )}
//                     {item.readTime && (
//                       <span className="flex items-center gap-1">
//                         <FiClock size={10} />
//                         {item.readTime}
//                       </span>
//                     )}
//                     <span className="flex items-center gap-1">
//                       <FiCalendar size={10} />
//                       {formatDate(item.date)}
//                     </span>
//                   </div>
//                 </div>
//               </motion.div>
//             </Link>
//           </motion.div>
//         ))}
//       </div>
//     </motion.div>
//   );
// };

// const SearchResults = ({ results, query, loading, hasSearched }) => {
//   if (loading) {
//     return (
//       <div className="flex justify-center py-16">
//         <Spinner size="lg" />
//       </div>
//     );
//   }

//   if (!hasSearched) {
//     return (
//       <div className="text-center py-20">
//         <p className="text-6xl mb-4">🔍</p>
//         <p className="text-white font-heading font-bold text-xl mb-2">
//           Start Searching
//         </p>
//         <p className="text-muted text-sm">
//           Search across all episodes, videos and blogs
//         </p>
//       </div>
//     );
//   }

//   const totalResults =
//     results.episodes.length + results.videos.length + results.blogs.length;

//   if (totalResults === 0) {
//     return (
//       <div className="text-center py-20">
//         <p className="text-6xl mb-4">😕</p>
//         <p className="text-white font-heading font-bold text-xl mb-2">
//           No Results Found
//         </p>
//         <p className="text-muted text-sm">
//           No results for "{query}". Try different keywords.
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="mt-10">
//       <p className="text-muted text-sm mb-8">
//         Found{" "}
//         <span className="text-primary font-semibold">{totalResults} results</span>{" "}
//         for "{query}"
//       </p>

//       <ResultSection
//         title="Episodes"
//         icon={<FiHeadphones size={18} />}
//         items={results.episodes}
//         type="episodes"
//       />
//       <ResultSection
//         title="Videos"
//         icon={<FiPlay size={18} />}
//         items={results.videos}
//         type="videos"
//       />
//       <ResultSection
//         title="Shorts & Reels"
//         icon={<FiZap size={18} />}
//         items={results.shorts}
//         type="shorts"
//       />
//       <ResultSection
//         title="Blog Posts"
//         icon={<FiFileText size={18} />}
//         items={results.blogs}
//         type="blogs"
//       />
//     </div>
//   );
// };

// export default SearchResults;


import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiHeadphones,
  FiPlay,
  FiFileText,
  FiZap,
  FiUsers,
  FiUser,
  FiClock,
  FiCalendar,
  FiEye,
  FiExternalLink,
} from "react-icons/fi";
import { formatDate } from "@utils/helpers";
import {
  getCatColor,
  getCatLabel,
  resolveDate,
  resolveImageUrl,
} from "@components/home/FeaturedEpisodes";
import Avatar from "@components/ui/Avatar";
import Spinner from "@components/ui/Spinner";

// ── Safe resolvers ────────────────────────────────────────────
const resolvePhoto = (photo) => {
  if (!photo) return "";
  if (typeof photo === "string") return photo;
  return photo.url || "";
};

const platformColors = {
  youtube: "#FF0000",
  instagram: "#E1306C",
  facebook: "#1877F2",
  twitter: "#1DA1F2",
};

// ── Individual Result Cards ───────────────────────────────────

const EpisodeResult = ({ item, i }) => {
  const catColor = getCatColor(item.category);
  const catLabel = getCatLabel(item.category);
  const thumbnail = resolveImageUrl(item.thumbnail);
  const date = resolveDate(item);
  const guestName = item.guest?.name || "";
  const guestPhoto = resolvePhoto(item.guest?.photo);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: i * 0.05 }}
    >
      <Link to={`/episodes/${item.slug || ""}`}>
        <motion.div
          whileHover={{ x: 4 }}
          className="flex gap-4 p-4 bg-card border border-border rounded-2xl group hover:border-primary/40 transition-all duration-300"
        >
          {/* Thumbnail */}
          <div
            className="flex-shrink-0 rounded-xl overflow-hidden bg-darker"
            style={{ width: "100px", aspectRatio: "16/9" }}
          >
            <img
              src={thumbnail}
              alt={item.title || ""}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onError={(e) => { e.target.src = `https://picsum.photos/seed/${item._id}/400/225`; }}
            />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span
                className="text-xs font-bold px-2 py-0.5 rounded-full"
                style={{
                  backgroundColor: `${catColor}20`,
                  color: catColor,
                }}
              >
                {catLabel}
              </span>
              {item.duration && (
                <span className="text-muted text-xs flex items-center gap-1">
                  <FiClock size={10} /> {item.duration}
                </span>
              )}
            </div>
            <h4 className="text-white text-sm font-semibold line-clamp-1 group-hover:text-primary transition-colors mb-1">
              {item.title || ""}
            </h4>
            <p className="text-muted text-xs line-clamp-1 mb-2">
              {item.description || ""}
            </p>
            <div className="flex items-center gap-3">
              {guestName && (
                <div className="flex items-center gap-1.5">
                  <Avatar src={guestPhoto} alt={guestName} size="sm" />
                  <span className="text-muted text-xs">{guestName}</span>
                </div>
              )}
              {date && (
                <span className="text-muted text-xs flex items-center gap-1">
                  <FiCalendar size={10} /> {formatDate(date)}
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
};

const VideoResult = ({ item, i }) => {
  const catColor = getCatColor(item.category);
  const catLabel = getCatLabel(item.category);
  const date = resolveDate(item);
  const thumbnail = item.youtubeId
    ? `https://img.youtube.com/vi/${item.youtubeId}/hqdefault.jpg`
    : resolveImageUrl(item.thumbnail);
  const views = typeof item.views === "string" ? item.views : `${item.views || 0}`;

  console.log("VIdeo result", item)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: i * 0.05 }}
    >
      <Link to={`/watch/${item._id || ""}?type=video`}>
        <motion.div
          whileHover={{ x: 4 }}
          className="flex gap-4 p-4 bg-card border border-border rounded-2xl group hover:border-primary/40 transition-all duration-300"
        >
          <div
            className="flex-shrink-0 rounded-xl overflow-hidden bg-darker relative"
            style={{ width: "100px", aspectRatio: "16/9" }}
          >
            <img
              src={thumbnail}
              alt={item.title || ""}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onError={(e) => { e.target.src = `https://picsum.photos/seed/${item._id}/400/225`; }}
            />
            <div className="absolute bottom-1 right-1 bg-red-600 rounded px-1 py-0.5">
              <FiPlay size={8} className="text-white" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span
                className="text-xs font-bold px-2 py-0.5 rounded-full"
                style={{ backgroundColor: `${catColor}20`, color: catColor }}
              >
                {catLabel}
              </span>
            </div>
            <h4 className="text-white text-sm font-semibold line-clamp-1 group-hover:text-primary transition-colors mb-1">
              {item.title || ""}
            </h4>
            <div className="flex items-center gap-3 text-muted text-xs">
              <span className="flex items-center gap-1"><FiEye size={10} /> {views}</span>
              {date && <span className="flex items-center gap-1"><FiCalendar size={10} /> {formatDate(date)}</span>}
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
};

const BlogResult = ({ item, i }) => {
  const catColor = getCatColor(item.category);
  const catLabel = getCatLabel(item.category);
  const thumbnail = resolveImageUrl(item.thumbnail);
  const date = resolveDate(item);
  const authorName = item.author?.name || "Anku Goyal";
  const authorPhoto = resolvePhoto(item.author?.avatar);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: i * 0.05 }}
    >
      <Link to={`/blog/${item.slug || ""}`}>
        <motion.div
          whileHover={{ x: 4 }}
          className="flex gap-4 p-4 bg-card border border-border rounded-2xl group hover:border-primary/40 transition-all duration-300"
        >
          <div
            className="flex-shrink-0 rounded-xl overflow-hidden bg-darker"
            style={{ width: "100px", aspectRatio: "16/9" }}
          >
            <img
              src={thumbnail}
              alt={item.title || ""}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onError={(e) => { e.target.src = `https://picsum.photos/seed/${item._id}/400/225`; }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span
                className="text-xs font-bold px-2 py-0.5 rounded-full"
                style={{ backgroundColor: `${catColor}20`, color: catColor }}
              >
                {catLabel}
              </span>
              {item.readTime && (
                <span className="text-muted text-xs flex items-center gap-1">
                  <FiClock size={10} /> {item.readTime}
                </span>
              )}
            </div>
            <h4 className="text-white text-sm font-semibold line-clamp-1 group-hover:text-primary transition-colors mb-1">
              {item.title || ""}
            </h4>
            <p className="text-muted text-xs line-clamp-1 mb-2">
              {item.excerpt || ""}
            </p>
            <div className="flex items-center gap-2">
              <Avatar src={authorPhoto} alt={authorName} size="sm" />
              <span className="text-muted text-xs">{authorName}</span>
              {date && (
                <span className="text-muted text-xs flex items-center gap-1 ml-1">
                  <FiCalendar size={10} /> {formatDate(date)}
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
};

const ShortResult = ({ item, i }) => {
  const catColor = getCatColor(item.category);
  const catLabel = getCatLabel(item.category);
  const thumbnail = item.thumbnail?.url
    || (item.embedId ? `https://img.youtube.com/vi/${item.embedId}/hqdefault.jpg` : "")
    || `https://picsum.photos/seed/${item._id}/400/700`;
  const platformColor = platformColors[item.platform] || "#F5C518";

  const handleClick = () => {
    if (item.url) window.open(item.url, "_blank", "noopener,noreferrer");
  };

  return (
    <Link to={`/watch?tab=shorts`}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: i * 0.05 }}
        className="cursor-pointer"
      >
        <motion.div
          whileHover={{ x: 4 }}
          className="flex gap-4 p-4 bg-card border border-border rounded-2xl group hover:border-primary/40 transition-all duration-300"
        >
          {/* Vertical thumbnail */}
          <div
            className="flex-shrink-0 rounded-xl overflow-hidden bg-darker"
            style={{ width: "55px", aspectRatio: "9/16" }}
          >
            <img
              src={thumbnail}
              alt={item.title || ""}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onError={(e) => { e.target.src = `https://picsum.photos/seed/${item._id}/400/700`; }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span
                className="text-xs font-bold px-2 py-0.5 rounded-full capitalize"
                style={{
                  backgroundColor: `${platformColor}20`,
                  color: platformColor,
                }}
              >
                {item.platform || ""}
              </span>
              <span
                className="text-xs font-bold px-2 py-0.5 rounded-full"
                style={{ backgroundColor: `${catColor}20`, color: catColor }}
              >
                {catLabel}
              </span>
            </div>
            <h4 className="text-white text-sm font-semibold line-clamp-2 group-hover:text-primary transition-colors mb-1">
              {item.title || ""}
            </h4>
            <div className="flex items-center gap-1 text-muted text-xs">
              <FiExternalLink size={10} />
              <span>Opens on {item.platform || ""}</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </Link>

  );
};

const GuestResult = ({ item, i }) => {
  const catColor = getCatColor(item.category);
  const catLabel = getCatLabel(item.category);
  const photo = resolvePhoto(item.photo);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: i * 0.05 }}
    >
      <Link to={`/guests/${item._id || ""}`}>
        <motion.div
          whileHover={{ x: 4 }}
          className="flex gap-4 p-4 bg-card border border-border rounded-2xl group hover:border-primary/40 transition-all duration-300"
        >
          <Avatar
            src={photo}
            alt={item.name || ""}
            size="lg"
            className="flex-shrink-0 group-hover:border-primary transition-all"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span
                className="text-xs font-bold px-2 py-0.5 rounded-full"
                style={{ backgroundColor: `${catColor}20`, color: catColor }}
              >
                {catLabel}
              </span>
            </div>
            <h4 className="text-white text-sm font-semibold line-clamp-1 group-hover:text-primary transition-colors">
              {item.name || ""}
            </h4>
            <p className="text-primary text-xs mb-0.5">
              {item.designation || ""}
            </p>
            <p className="text-muted text-xs">
              {item.organization || ""}
            </p>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
};

const TeamResult = ({ item, i }) => {
  const photo = resolvePhoto(item.photo);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: i * 0.05 }}
    >
      <Link to="/team">
        <motion.div
          whileHover={{ x: 4 }}
          className="flex gap-4 p-4 bg-card border border-border rounded-2xl group hover:border-primary/40 transition-all duration-300"
        >
          <Avatar
            src={photo}
            alt={item.name || ""}
            size="lg"
            className="flex-shrink-0 group-hover:border-primary transition-all"
          />
          <div className="flex-1 min-w-0">
            <div className="mb-1">
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-primary/20 text-primary">
                Team Member
              </span>
            </div>
            <h4 className="text-white text-sm font-semibold group-hover:text-primary transition-colors">
              {item.name || ""}
            </h4>
            <p className="text-muted text-xs">{item.role || ""}</p>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
};

// ── Section Wrapper ───────────────────────────────────────────

const ResultSection = ({ title, icon, count, children }) => {
  if (!count) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mb-10"
    >
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border">
        <span className="text-primary">{icon}</span>
        <h3 className="text-white font-heading font-bold text-lg">
          {title}
        </h3>
        <span className="ml-auto bg-primary/20 text-primary text-xs font-bold px-2.5 py-1 rounded-full">
          {count}
        </span>
      </div>
      <div className="flex flex-col gap-3">
        {children}
      </div>
    </motion.div>
  );
};

// ── Main Component ────────────────────────────────────────────

const SearchResults = ({ results, query, loading, hasSearched }) => {
  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!hasSearched) {
    return (
      <div className="text-center py-20">
        <p className="text-6xl mb-4">🔍</p>
        <p className="text-white font-heading font-bold text-xl mb-2">
          Start Searching
        </p>
        <p className="text-muted text-sm">
          Search across episodes, videos, blogs, shorts, guests and team
        </p>
        {/* Search hints */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
          {["Finance", "Health", "Politics", "Rakesh Sharma", "Bollywood", "Yoga"].map((hint) => (
            <span
              key={hint}
              className="px-3 py-1.5 bg-card border border-border rounded-full text-muted text-xs hover:text-primary hover:border-primary transition-colors cursor-pointer"
            >
              {hint}
            </span>
          ))}
        </div>
      </div>
    );
  }

  const totalResults =
    (results.episodes?.length || 0) +
    (results.videos?.length || 0) +
    (results.blogs?.length || 0) +
    (results.shorts?.length || 0) +
    (results.guests?.length || 0) +
    (results.team?.length || 0);

  if (totalResults === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-6xl mb-4">😕</p>
        <p className="text-white font-heading font-bold text-xl mb-2">
          No Results Found
        </p>
        <p className="text-muted text-sm max-w-md mx-auto">
          No results for "<span className="text-primary">{query}</span>".
          Try different keywords or check your spelling.
        </p>
        {/* Suggestions */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
          {["Finance", "Health", "Politics", "Entertainment"].map((s) => (
            <span
              key={s}
              className="px-3 py-1.5 bg-card border border-border rounded-full text-muted text-xs"
            >
              Try "{s}"
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6">
      {/* Results summary */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center justify-between mb-8 pb-4 border-b border-border"
      >
        <p className="text-muted text-sm">
          Found{" "}
          <span className="text-primary font-bold text-base">
            {totalResults}
          </span>{" "}
          results for{" "}
          <span className="text-white font-semibold">"{query}"</span>
        </p>

        {/* Result type pills */}
        <div className="hidden md:flex items-center gap-2">
          {results.episodes?.length > 0 && (
            <span className="text-xs px-2 py-1 bg-card border border-border rounded-full text-muted">
              {results.episodes.length} Episodes
            </span>
          )}
          {results.videos?.length > 0 && (
            <span className="text-xs px-2 py-1 bg-card border border-border rounded-full text-muted">
              {results.videos.length} Videos
            </span>
          )}
          {results.blogs?.length > 0 && (
            <span className="text-xs px-2 py-1 bg-card border border-border rounded-full text-muted">
              {results.blogs.length} Blogs
            </span>
          )}
          {results.shorts?.length > 0 && (
            <span className="text-xs px-2 py-1 bg-card border border-border rounded-full text-muted">
              {results.shorts.length} Shorts
            </span>
          )}
          {results.guests?.length > 0 && (
            <span className="text-xs px-2 py-1 bg-card border border-border rounded-full text-muted">
              {results.guests.length} Guests
            </span>
          )}
          {results.team?.length > 0 && (
            <span className="text-xs px-2 py-1 bg-card border border-border rounded-full text-muted">
              {results.team.length} Team
            </span>
          )}
        </div>
      </motion.div>

      {/* Episodes */}
      <ResultSection
        title="Episodes"
        icon={<FiHeadphones size={18} />}
        count={results.episodes?.length || 0}
      >
        {results.episodes?.map((item, i) => (
          <EpisodeResult key={item._id || i} item={item} i={i} />
        ))}
      </ResultSection>

      {/* Videos */}
      <ResultSection
        title="Videos"
        icon={<FiPlay size={18} />}
        count={results.videos?.length || 0}
      >
        {results.videos?.map((item, i) => (
          <VideoResult key={item._id || i} item={item} i={i} />
        ))}
      </ResultSection>

      {/* Blogs */}
      <ResultSection
        title="Blog Posts"
        icon={<FiFileText size={18} />}
        count={results.blogs?.length || 0}
      >
        {results.blogs?.map((item, i) => (
          <BlogResult key={item._id || i} item={item} i={i} />
        ))}
      </ResultSection>

      {/* Shorts */}
      <ResultSection
        title="Shorts & Reels"
        icon={<FiZap size={18} />}
        count={results.shorts?.length || 0}
      >
        {results.shorts?.map((item, i) => (
          <ShortResult key={item._id || i} item={item} i={i} />
        ))}
      </ResultSection>

      {/* Guests */}
      <ResultSection
        title="Guests"
        icon={<FiUsers size={18} />}
        count={results.guests?.length || 0}
      >
        {results.guests?.map((item, i) => (
          <GuestResult key={item._id || i} item={item} i={i} />
        ))}
      </ResultSection>

      {/* Team */}
      <ResultSection
        title="Team Members"
        icon={<FiUser size={18} />}
        count={results.team?.length || 0}
      >
        {results.team?.map((item, i) => (
          <TeamResult key={item._id || i} item={item} i={i} />
        ))}
      </ResultSection>
    </div>
  );
};

export default SearchResults;