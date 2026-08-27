// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import { FiLinkedin, FiTwitter, FiMic, FiInstagram } from "react-icons/fi";
// import { getCatColor, getCatLabel } from "@components/home/FeaturedEpisodes";
// import Avatar from "@components/ui/Avatar";

// const GuestCard = ({ guest }) => {
//   const catColor = getCatColor(guest.category);
//   const catLabel = getCatLabel(guest.category);

//   const photo = guest.photo?.url
//     || (typeof guest.photo === "string" ? guest.photo : "")
//     || "";

//   const episodeSlug = guest.episode?.slug || guest.episodeSlug || "";

//   return (
//     <motion.div
//       whileHover={{ y: -6 }}
//       transition={{ duration: 0.3 }}
//       className="bg-card border border-border rounded-2xl p-6 flex flex-col items-center text-center group hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300"
//     >
//       {/* Photo */}
//       <div className="relative mb-4">
//         <Avatar
//           src={photo}
//           alt={guest.name || ""}
//           size="2xl"
//           className="group-hover:border-primary transition-all duration-300"
//         />
//         <div
//           className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center border-2 border-dark"
//           style={{ backgroundColor: catColor }}
//         >
//           <FiMic size={12} className="text-dark" />
//         </div>
//       </div>

//       {/* Info */}
//       <h4 className="text-white font-heading font-bold text-lg mb-1 group-hover:text-primary transition-colors">
//         {guest.name || ""}
//       </h4>
//       <p className="text-primary text-xs font-semibold mb-1">
//         {guest.designation || ""}
//       </p>
//       <p className="text-muted text-xs mb-3">{guest.organization || ""}</p>

//       {/* Category */}
//       <span
//         className="text-xs font-bold px-3 py-1 rounded-full mb-4"
//         style={{
//           backgroundColor: `${catColor}20`,
//           color: catColor,
//           border: `1px solid ${catColor}40`,
//         }}
//       >
//         {catLabel}
//       </span>

//       {/* Bio */}
//       <p className="text-muted text-xs leading-relaxed mb-5 line-clamp-3">
//         {guest.bio || ""}
//       </p>

//       {/* Episode Link */}
//       {episodeSlug && (
//         <Link
//           to={`/episodes/${episodeSlug}`}
//           className="w-full flex items-center justify-center gap-2 bg-primary/10 border border-primary/30 text-primary text-xs font-semibold px-4 py-2.5 rounded-full hover:bg-primary hover:text-dark transition-all duration-200 mb-4"
//           onClick={(e) => e.stopPropagation()}
//         >
//           <FiMic size={13} />
//           Listen to Episode
//         </Link>
//       )}

//       {/* Social */}
//       <div className="flex items-center gap-3">
//         {guest.linkedin && (
//           <a
//             href={guest.linkedin}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="w-8 h-8 rounded-full bg-white/5 border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all"
//           >
//             <FiLinkedin size={14} />
//           </a>
//         )}
//         {guest.twitter && (
//           <a
//             href={guest.twitter}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="w-8 h-8 rounded-full bg-white/5 border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all"
//           >
//             <FiTwitter size={14} />
//           </a>
//         )}
//         {guest.instagram && (
//           <a
//             href={guest.instagram}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="w-8 h-8 rounded-full bg-white/5 border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all"
//           >
//             <FiInstagram size={16} />
//           </a>
//         )}
//       </div>
//     </motion.div>
//   );
// };

// export default GuestCard;



import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiLinkedin, FiTwitter, FiMic, FiArrowRight } from "react-icons/fi";
import Avatar from "@components/ui/Avatar";

const resolveCatColor = (cat) => {
  if (!cat) return "#F5C518";
  if (typeof cat === "object") return cat.color || "#F5C518";
  const map = { "health-lifestyle": "#10B981", finance: "#F5C518", politics: "#EF4444", "art-entertainment": "#8B5CF6" };
  return map[String(cat)] || "#F5C518";
};

const resolveCatLabel = (cat) => {
  if (!cat) return "";
  if (typeof cat === "object") return String(cat.name || "");
  const map = { "health-lifestyle": "Health & Lifestyle", finance: "Finance", politics: "Politics", "art-entertainment": "Art & Entertainment" };
  return map[String(cat)] || String(cat);
};

const GuestCard = ({ guest }) => {
  const catColor = resolveCatColor(guest.category);
  const catLabel = resolveCatLabel(guest.category);
  const photo = guest.photo?.url || (typeof guest.photo === "string" ? guest.photo : "") || "";
  const id = guest._id || guest.id || "";

  return (
    <Link to={`/guests/${id}`}>
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3 }}
        className="bg-card border border-border rounded-2xl p-6 flex flex-col items-center text-center group hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 cursor-pointer h-full"
      >
        {/* Photo */}
        <div className="relative mb-4">
          <Avatar
            src={photo}
            alt={guest.name || ""}
            size="2xl"
            className="group-hover:border-primary transition-all duration-300"
          />
          <div
            className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center border-2 border-dark"
            style={{ backgroundColor: catColor }}
          >
            <FiMic size={12} className="text-dark" />
          </div>
        </div>

        {/* Info */}
        <h4 className="text-white font-heading font-bold text-lg mb-1 group-hover:text-primary transition-colors">
          {String(guest.name || "")}
        </h4>
        <p className="text-primary text-xs font-semibold mb-1">
          {String(guest.designation || "")}
        </p>
        <p className="text-muted text-xs mb-3">
          {String(guest.organization || "")}
        </p>

        {/* Category */}
        <span
          className="text-xs font-bold px-3 py-1 rounded-full mb-4 inline-block"
          style={{
            backgroundColor: `${catColor}20`,
            color: catColor,
            border: `1px solid ${catColor}40`,
          }}
        >
          {catLabel}
        </span>

        {/* Bio */}
        <p className="text-muted text-xs leading-relaxed mb-5 line-clamp-3 flex-1">
          {String(guest.bio || "")}
        </p>

        {/* View Profile CTA */}
        <div className="w-full flex items-center justify-center gap-2 bg-primary/10 border border-primary/30 text-primary text-xs font-semibold px-4 py-2.5 rounded-full group-hover:bg-primary group-hover:text-dark transition-all duration-200 mb-4">
          <FiMic size={13} />
          View Profile
          <FiArrowRight size={13} />
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-3">
          {guest.linkedin && (
            <a
              href={String(guest.linkedin)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all"
              onClick={(e) => e.stopPropagation()}
            >
              <FiLinkedin size={14} />
            </a>
          )}
          {guest.twitter && (
            <a
              href={String(guest.twitter)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all"
              onClick={(e) => e.stopPropagation()}
            >
              <FiTwitter size={14} />
            </a>
          )}
        </div>
      </motion.div>
    </Link>
  );
};

export default GuestCard;